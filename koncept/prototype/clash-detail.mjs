// The same materials meet in either order. The attacker's palette and approach
// vector are applied separately. These cues never modify power or damage.
const reactions = {
  'ember:tide':'steam', 'ember:grove':'cinders', 'bastion:tide':'spray',
  'bastion:grove':'roots', 'lumen:veil':'eclipse', 'ember:veil':'nightfire',
  'bastion:ember':'forge', 'bastion:lumen':'prism', 'bastion:veil':'obsidian',
  'ember:lumen':'sunrise', 'grove:lumen':'bloom', 'grove:tide':'dew',
  'grove:veil':'nightfall', 'lumen:tide':'glitter', 'tide:veil':'undertow',
};
export function reactionOf(a,b) {
  return reactions[a < b ? a+':'+b : b+':'+a];
}

const bound = (x,lo,hi) => Math.min(hi,Math.max(lo,x));

// Cache references once per rig. Joint positions are sampled at the impact,
// after posing. Never walk the scene or recompute skinned bounds every frame.
export function readAnatomy(root, height) {
  const anatomy = { height:bound(height || 1.16,.5,2.4), paws:[] };
  root.traverse(node => {
    const n = node.name;
    if (!n) return;
    if (/^(head|Head)$|Head_\d+$/i.test(n)) anatomy.head = node;
    if (/^(Spine0[12]|body|chest)$|Spine_[012]$/i.test(n)) anatomy.chest = node;
    if (/^(?:[LR]_(?:Hand|Wrist)|paw_[LR])$/i.test(n)) anatomy.paws.push(node);
    if (/^(?:shield|buckler|breastplate)$/i.test(n)) anatomy.guard = node;
  });
  return anatomy;
}

export function strikeOrigin(piece, target, style) {
  const rig=piece.rig, joints=rig?.anatomy;
  const from=piece.current.clone();
  from.y+=(joints?.height ?? 1.12)*.6;
  if (!joints) return from;
  if (rig.mouth && (style.kind==='breath' || style.kind==='dash')) return rig.mouth(from,from.clone());
  if (joints.head) joints.head.getWorldPosition(from);
  const paws=rig.strikingPaws ?? joints.paws;
  if (!style.ranged && !style.heavy && paws.length) {
    // Whichever hand actually reaches the target, also for mirrored rigs.
    let nearest=Infinity;
    const paw=from.clone();
    for (const joint of paws) {
      joint.getWorldPosition(paw);
      const distance=paw.distanceToSquared(target);
      if (distance<nearest && paw.y > piece.current.y+.12) { nearest=distance; from.copy(paw); }
    }
  }
  return from;
}

export function contactPoint(piece, enemy, style) {
  const rig=enemy.rig, joints=rig?.anatomy;
  const base=enemy.current, h=joints?.height ?? 1.12;
  const target=base.clone();
  target.y+=h*.54;
  const joint=joints?.guard ?? joints?.chest ?? joints?.head;
  if (joint) {
    const posed=joint.getWorldPosition(target.clone());
    if (posed.distanceToSquared(base) < h*h*1.6) target.lerp(posed,joints.guard ? .92 : .6);
  }
  const tip=strikeOrigin(piece,target,style);
  // Project the leading paw or jaw onto the near side of the defender.
  // Limit travel so lengthy tails and ranged attacks cannot pull the FX away.
  const approach=tip.clone().sub(target);
  approach.y=0;
  target.add(approach.clampLength(0,Math.min(.33,h*.24)));
  if (!style.ranged) target.y+=(tip.y-target.y)*.45;
  target.y=bound(target.y,base.y+h*.24,base.y+h*.78);
  return target;
}

// Pixel layout of the duel overlays. Reserve the number's place before a hit
// so hearts don't slide sideways at impact. In portrait frame the exchange
// between the two health rows. Keep readable margins through camera zoom.
export function duelRow(w,h,side,x,y,full,pop=1) {
  const portrait=w/h<.85;
  const unit=Math.min(w*.05, h*.031, 26);
  const number=unit*3.06, gap=unit*.4, gutter=unit*.84;
  const bar=unit*6.9*pop;
  const half=bar*(full>6 ? .275 : .074*full+.043);
  const left=side===0;
  const room=number+gap;
  const cx=bound(x,gutter+half+(left?room:0),w-gutter-half-(left?0:room));
  const cy=bound(y,portrait?(left?h*.53:h*.17):h*.105,portrait?(left?h*.818:h*.45):h*.81);
  return {x:cx,y:cy,bar,half,number,dx:cx+(left?-1:1)*(half+gap+number*.5)};
}
