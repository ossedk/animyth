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
  const unit=Math.min(w*(portrait ? .046:.036), h*.031, 26);
  const number=unit*3.06, gap=unit*.4, gutter=unit*.84;
  const bar=unit*6.9*pop;
  const half=bar*(full>6 ? .275 : .074*full+.043);
  const left=side===0;
  const room=number+gap;
  const cx=bound(x,gutter+half+(left?room:0),w-gutter-half-(left?0:room));
  const cy=bound(y,portrait ? (left?h*.78:h*.17) : h*.135,portrait ? (left?h*.806:h*.228) : h*.215);
  return {x:cx,y:cy,bar,half,number,dx:cx+(left?-1:1)*(half+gap+number*.5)};
}

// Mass comes from the rig and the stance. A large whale and a tiny moth can
// spend different amounts of the same beat gathering, moving and recovering.
export function bodyMass(fighter={},style={}) {
  const scale=fighter.scale??1, pace=fighter.pace??1;
  return bound(.36+(scale-1)*1.6+(1-pace)*.68+(style.heavy ? .20:0)-(fighter.hover??0),0,1);
}

export function strikeBeat(style,mass,brief,decisive) {
  const impact=brief ? .35:decisive ? .56:.45;
  const travel=style.ranged ? .23+.055*mass : .13+.12*mass;
  const after=brief ? .46:decisive ? .89:.75;
  return {windUp:impact-travel,travel,after};
}

// Clamp to life actually lost, including overkill and a saved last heart.
// Only the engine knows whether a second target took any excess damage.
export function impactAmounts(hit,side) {
  const raw=hit.damage[side], before=hit.lifeBefore?.[side]??raw+1;
  const saved=Boolean(hit.guarded?.[side] && raw>=before && before>0);
  const lost=Math.min(raw,Math.max(0,before-Number(saved)));
  const first=hit.twin?.[1-side] ? Math.min(Math.floor(raw*.5),lost) : 0;
  return {first,last:lost-first,lost,saved};
}

// A short pause on the defender alone. A heavy body compresses where it
// stands. A light one skids, catches itself and checks the attacker's side.
export function recoilAt(age,mass,power,soft=false) {
  const force=soft ? .35:.55+.45*power;
  const hold=soft ? .025:.063+.035*mass;
  const p=bound((age-hold)/(.58+.12*mass),0,1);
  const tap=bound(age/hold,0,1);
  const release=(1-p)**2;
  const skid=force*(.40-.34*mass)*Math.sin(Math.min(1,p*5)*Math.PI/2)*release;
  const spring=tap*force*Math.cos(p*13)*Math.exp(-5*p)*release;
  const catchStep=Math.sin(Math.PI*bound((p-.2)/.75,0,1))**2*force*(1-mass);
  return {hold,p,skid,spring,catchStep};
}

// Resolve links only from public, already-revealed events. Legacy recordings
// lack event IDs, so require a matching source on a neighbouring bridge.
export function revealLinks(phase) {
  const links=new Map(), prior=[];
  for(const event of phase.events){
    if(event.type!=='ability')continue;
    if((event.kind==='spark'||event.kind==='reflect') && event.amount>0) {
      const spark=event.kind==='spark';
      const source=prior.findLast(candidate=>{
        if(candidate.side!==event.side)return false;
        if(event.cause!=null)return candidate.eventId===event.cause;
        if(!spark)return candidate.id===event.target && candidate.amount>0 &&
          ['spark','rally','ambush','charge'].includes(candidate.kind);
        return (Math.abs(candidate.lane-event.lane)===1 || candidate.kind==='storm')
          && ['strike','arc','drain','crash','storm'].includes(candidate.kind)
          && !candidate.fallen && candidate.amount>0;
      });
      if(source) links.set(event,source);
    }
    prior.push(event);
  }
  return links;
}

// Do not allow the next spark to overtake the blow that made it possible.
// All values are in arena seconds so tap-to-hurry and speed changes agree.
export function revealTimeline(phase,shows,lengths={}) {
  const links=revealLinks(phase);
  const starts=new Map();
  const contact={drain:.34,strike:.58,arc:.21,storm:.70,crash:2.2,spark:.57,reflect:.57};
  let end=0;
  const list=shows.map((event,index)=>{
    const source=links.get(event);
    const earliest=source ? (starts.get(source)??0)+(contact[source.kind]??.45)+.06 : 0;
    const wait=Math.max(.12+index*.18,earliest);
    starts.set(event,wait);
    end=Math.max(end,wait+(lengths[event.kind]??(links.has(event)?1.46:1.15)));
    return {event,wait,source};
  });
  return {list,end};
}

// Test both lanes of approach (feet, chest and eye height) against the deck,
// rails and neighbours. Select once per shot, never orbit during the blow.
export function duelView(duel,portrait,yaw,rise,reach,terrain,bystanders) {
  const anchors=[];
  for(const piece of duel.pieces){
    const h=piece.rig.anatomy.height;
    for(const k of [0,.5,1]){
      const mark=piece.stance.mark.clone().lerp(duel.middle,k*.82);
      mark.y=terrain.heightAt(mark.x,mark.z);
      for(const lift of [.14,.48,.8])anchors.push(mark.clone().setY(mark.y+h*lift));
    }
  }
  const lens=duel.middle.clone();
  const options=[[yaw,rise],[yaw+.13,rise+.9],[yaw-.14,rise+1.35],[yaw,rise+2.4]];
  for(const [angle,elevation] of options){
    lens.set(duel.middle.x+duel.side*Math.sin(angle)*reach,duel.middle.y+elevation,duel.middle.z+Math.cos(angle)*reach);
    const clear=anchors.every(point=>{
      const dx=lens.x-point.x,dy=lens.y-point.y,dz=lens.z-point.z;
      for(const body of bystanders){
        const t=((body.x-point.x)*dx+(body.z-point.z)*dz)/(dx*dx+dz*dz);
        if(t>0 && t<1 && point.y+t*dy<body.y && (point.x+t*dx-body.x)**2+(point.z+t*dz-body.z)**2<body.r**2)return false;
      }
      for(let d=.21;d<reach*.84;d+=.09){
        const t=d/reach;
        if(terrain.sightHeight(point.x+dx*t,point.z+dz*t)>point.y+dy*t)return false;
      }
      return true;
    });
    if(clear)return {yaw:angle,rise:elevation,reach,wide:false};
  }
  return {yaw:portrait ? .08:.18,rise:11,reach:12,wide:true};
}
