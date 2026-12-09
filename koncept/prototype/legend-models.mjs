import * as T from '../showcase/vendor/three/build/three.module.min.js';
import { GLTFLoader } from '../showcase/vendor/three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from '../showcase/vendor/three/addons/libs/meshopt_decoder.module.js';
import { clone as cloneSkinned } from '../showcase/vendor/three/addons/utils/SkeletonUtils.js';
import { fighters } from './roster-moves.mjs';
import { entryProfiles, entrancePose } from './card-entrances.mjs';

import { fitTextures, rest } from './device.mjs';
const legends = new Map();
const pending = new Map();
const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);

export const legendReady = id => legends.has(id);

// Full skeletons with recorded motions, per creature. Timings are in seconds of the recorded clip:
// "contact" is where the blow lands, the windows say which part of a long clip a short game moment plays.
// A creature listed here uses its full skeleton only when the file loads; otherwise the hand-made rig stays.
export const fullRigs = {
  askefroe: { yaw: -Math.PI / 2, attack: { contact: .625, end: 1.7 }, hit: [0, 1.29], hitWeight: .55, wake: [1.5, 3.9], wakeWeight: .45, fall: [0, 1.5], fallWeight: .5 },
};
// The other upright legends were given the same five recorded motions, so they share one set of timings.
// Nubbin (very large head) and Lunessa (floor-length gown) crumple under these motions and keep the hand-made rig.
for (const id of ['brazik', 'pipple', 'pebblo', 'agerly']) fullRigs[id] = { ...fullRigs.askefroe };
// Mossum and Tuffel were rebuilt from their card art and rigged the same way as Ashfrog.
for (const id of ['mossum', 'tuffel']) fullRigs[id] = { ...fullRigs.askefroe };
// Legendaries on the same five motions (punch lands at .625 s for all three). Bastior and Citadrel were rejected.
for (const id of ['calderon', 'yggrum', 'astralon']) fullRigs[id] = { ...fullRigs.askefroe };
// Same motions, punch at .625 s. Rejected: Marrowave (no limbs), Sylvara and Keystone (four-legged), Solette (jar stretches between the hands).
for (const id of ['coalossus', 'mirrow', 'colossum']) fullRigs[id] = { ...fullRigs.askefroe };
const fullLegends = new Map();
const wantFull = (() => {
  try { return new URLSearchParams(location.search).get('rig') ?? localStorage.getItem('animyth.rig') ?? 'full'; } catch { return 'full'; }
})() !== 'classic';

function loadLegend(id) {
  if (legendReady(id)) return Promise.resolve();
  if (!pending.has(id)) {
    pending.set(id,loader.loadAsync('assets/' + id + '-tripo.glb?v=roster-7').then(({scene})=>{
      if (!scene.getObjectByName('head')?.isBone || !scene.getObjectByName('fore_L')?.isBone) {
        throw new Error('Missing combat joints: ' + id);
      }
      legends.set(id,fitTextures(scene));
      if (!wantFull || !fullRigs[id]) return;
      return loader.loadAsync('assets/' + id + '-full.glb?v=full-6').then(full => {
        if (full.animations.some(clip => clip.name === 'idle') && full.animations.some(clip => clip.name === 'attack')) { fitTextures(full.scene); fullLegends.set(id, full); }
      }, () => {});
    }).finally(()=>pending.delete(id)));
  }
  return pending.get(id);
}

// Between battles: creatures that are not in the next one give their memory back.
export function restLegends(keep) {
  const staying = new Set(keep);
  for (const [id,scene] of legends) if (!staying.has(id)) rest(scene);
  for (const [id,full] of fullLegends) if (!staying.has(id)) rest(full.scene);
}

export function loadLegendModels(ids) {
  return Promise.all(ids.filter(id=>Object.hasOwn(fighters,id)).map(loadLegend));
}

function shadeTripo(material,id,heat,breath) {
  if (material.map) material.map.anisotropy = 8;
  if (material.normalMap) material.normalScale.set(.82,.82);
  material.roughness = .86;
  material.metalness = .08;
  if (fighters[id].profile && id!=='kazrith') {
    material.roughness = .73;
    material.metalness = ['revling','bulo','vexara'].includes(id) ? .17 : .055;
    if (id==='agerly') material.color.set(0xa6b86c);
    material.emissive.set(fighters[id].hue);
    material.emissiveIntensity = .015;
    return;
  }
  material.onBeforeCompile = shader => {
    shader.uniforms.animythHeat = heat;
    shader.uniforms.animythBreath = breath;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>','#include <common>\nvarying vec3 vBindStone;\nuniform float animythBreath;')
      .replace('#include <begin_vertex>',`#include <begin_vertex>
vBindStone = position;
${id==='ombi' || id==='tuffel' ? `
vec3 ribs = position - ${id==='ombi' ? 'vec3(0.,.70,-.06)' : 'vec3(0.,.83,-.12)'};
float ribVolume = 1.0-smoothstep(.22,1.0,length(ribs / vec3(.63,.42,.71)));
transformed += vec3(ribs.x*.095, .035 + ribs.y*.063, ribs.z*.057) * ribVolume * animythBreath;
` : ''}`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>','#include <common>\nuniform float animythHeat;\nvarying vec3 vBindStone;')
      .replace('#include <color_fragment>',`#include <color_fragment>
vec3 pigments = diffuseColor.rgb;
float warmMineral = smoothstep(.047,.235,pigments.r - max(pigments.g,pigments.b));
float ember = 0.0;
float iris = 0.0;
vec3 eyeGlow = vec3(0.0);
${id==='ombi' ? `
float crown = smoothstep(1.09,1.66,vBindStone.y)*smoothstep(.20,.64,vBindStone.z);
float wick = smoothstep(.72,1.14,vBindStone.y)*(1.0-smoothstep(-1.43,-1.03,vBindStone.z));
ember = warmMineral*(.12 + max(crown,wick)*.94);
float nearEye = step(-.28,vBindStone.x);
vec2 eyeCenter = mix(vec2(-.458,.78),vec2(-.039,.739),nearEye);
vec2 eyeWidth = mix(vec2(.060,.062),vec2(.090,.076),nearEye);
vec2 eye = (vBindStone.xy-eyeCenter)/eyeWidth;
eye.y -= eye.x*mix(-.25,.25,nearEye);
float eyeRadius = length(eye);
float visibleEye = smoothstep(mix(.92,1.102,nearEye),mix(.986,1.146,nearEye),vBindStone.z);
iris = (1.0-smoothstep(.70,1.02,eyeRadius))*visibleEye;
float irisSpokes = sin(atan(eye.y,eye.x)*30.0 + .6*sin(eyeRadius*17.0));
float pupil = 1.0-smoothstep(.36,.51,length((eye-vec2(.14,.11))*vec2(1.04,.83)));
float amber = exp(-pow((eyeRadius-.69)*3.1,2.0))*(.61+irisSpokes*.20)*(.75-eye.y*.23);
float glint = 1.0-smoothstep(.045,.15,length(eye-vec2(.33,.51)));
float bounce = 1.0-smoothstep(.066,.14,length(eye-vec2(-.26,-.44)));
vec3 eyeColor = mix(vec3(.075,.014,.006)+vec3(.90,.37,.038)*amber,vec3(.006,.003,.002),pupil);
eyeGlow = (eyeColor*.24+vec3(1.,.79,.49)*(glint*.78+bounce*.12))*iris;
float muzzle = (1.0-smoothstep(.0,.28,distance(vBindStone.xy,vec2(-.20,.62))))*smoothstep(.91,1.13,vBindStone.z);
vec3 stone = pigments*mix(vec3(.39,.36,.33),vec3(.88,.56,.37),warmMineral);
stone = mix(stone,pigments*vec3(.73,.59,.48),muzzle*.72);
diffuseColor.rgb = mix(stone,eyeColor,iris*.88);
` : id==='kazrith' ? `
float flame = smoothstep(.08,.27,pigments.r-pigments.g);
diffuseColor.rgb = pigments*mix(vec3(.43,.39,.39),vec3(.95,.55,.31),flame);
ember = flame*.78;
` : id==='skifer' || id==='mossum' ? `
float green = smoothstep(.015,.14,pigments.g-pigments.b);
vec3 coolTint = ${id==='skifer' ? 'vec3(.72,.79,.86)' : 'vec3(.92,.92,.75)'};
vec3 leafTint = ${id==='skifer' ? 'vec3(.75,.91,.42)' : 'vec3(.91,1.14,.42)'};
diffuseColor.rgb = pigments*mix(coolTint,leafTint,green);
ember = warmMineral*smoothstep(.30,.66,vBindStone.z)*smoothstep(.57,.84,vBindStone.y)*.18;
` : `
float lichen = smoothstep(.003,.084,pigments.g-pigments.b);
diffuseColor.rgb = pigments*mix(vec3(.56,.64,.78),vec3(.74,.87,.42),lichen);
float chestAndEyes = smoothstep(.26,.64,vBindStone.z)*smoothstep(.43,1.24,vBindStone.y);
ember = warmMineral*chestAndEyes*.62;
`}`)
      .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor,.24,iris);
`)
      .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
totalEmissiveRadiance += eyeGlow+vec3(1.,.251,.024)*ember*(.46 + animythHeat*.48);
`);
  };
  material.customProgramCacheKey = () => 'animyth-tripo-finish-'+id;
}

const pulse = (p, at, width) => {
  const x = Math.min(1,Math.abs(p-at)/width);
  return (1-x*x)**2;
};

// Attack poses in three beats: a wind-up that is held, a strike that snaps past its mark, and a slow release.
const unit = x => Math.min(1,Math.max(0,x));
const ease = x => { const t = unit(x); return t*t*(3-2*t); };
const windUp = p => ease(p/.28)*(1-ease((p-.44)/.07));
const strikeSnap = p => {
  const snap = unit((p-.47)/.11);
  return snap*snap*(3-2*snap)*(1+.28*Math.sin(unit((p-.58)/.10)*Math.PI))*(1-ease((p-.68)/.26));
};

function modelJoint(model,name) {
  const joint = model.getObjectByName(name);
  if (!joint) throw new Error('Missing combat joint: ' + name);
  return joint;
}

export function buildLegendModel(id, { classic = false } = {}) {
  const model = cloneSkinned(legends.get(id));
  const ownMaterials = new Map();
  const heat = { value: 0 };
  const breath = { value: 0 };
  const entrance = entryProfiles[id];
  const threshold = entrance ? new T.Plane(new T.Vector3(0,0,1),1000) : null;
  model.traverse(object => {
    if (!object.isMesh) return;
    if (!ownMaterials.has(object.material)) {
      const material = object.material.clone();
      shadeTripo(material,id,heat,breath);
      if (threshold) {
        material.clippingPlanes = [threshold];
        material.clipShadows = true;
      }
      ownMaterials.set(object.material,material);
    }
    object.material = ownMaterials.get(object.material);
    object.castShadow = true;
    object.receiveShadow = true;
  });
  if (fullLegends.has(id) && !classic) return fullRig(id, model, heat, breath, threshold);
  const root = new T.Group();
  root.add(model);
  const isStone = id === 'tuffel';
  const pelvis = modelJoint(model,'body');
  const head = modelJoint(model,'head');
  const fore = ['L','R'].map(name=>modelJoint(model,'fore_'+name));
  const paws = ['L','R'].map(name=>modelJoint(model,'paw_'+name));
  const hind = ['L','R'].map(name=>modelJoint(model,'hind_'+name));
  if (fighters[id].profile) return rosterRig(id,root,threshold,model,pelvis,head,fore,hind,ownMaterials,heat);
  const tail = id!=='ombi' ? [] : Array.from({length:6},(_,i)=>modelJoint(model,'tail_'+i));
  const headHeight = head.position.y;
  const hipHeight = pelvis.position.y;

  if (id==='skifer') return stoneShellRig(root,threshold,pelvis,head,fore,paws,hind,heat);
  if (id==='mossum') return branchRig(root,threshold,pelvis,head,fore,hind,modelJoint(model,'mantle'),heat);

  return {
    root,
    threshold,
    scale: isStone ? 1.06 : 1.07,
    pose({ t, action, progress:p, charged, facing, recoil=0, look=0, tilt=0 }) {
      const enter = action === 'enter' ? Math.sin(Math.PI*p) : 0;
      const swing = action === 'attack';
      const wind = swing ? windUp(p) : 0;
      const strike = swing ? strikeSnap(p) : 0;
      const flare = action === 'wake' ? pulse(p,.57,.53) : 0;
      const hit = action === 'hit' ? Math.sin(p*Math.PI) : recoil;
      const falls = action === 'fall' ? p : 0;
      const cycle = ((t + .62) % (isStone ? 4.9 : 3.8)) / (isStone ? 4.9 : 3.8);
      breath.value = t === 0 ? 0 : T.MathUtils.smoothstep(cycle, 0, .39) * (1 - T.MathUtils.smoothstep(cycle, .39, .96));
      const inhale = breath.value;
      const gaitPhase = p * (isStone ? 7.65 : 9.4);
      const lead = action === 'enter' ? pulse(p, .33, .24) : 0;

      pelvis.position.y = hipHeight + enter*Math.abs(Math.sin(gaitPhase))*(isStone ? .053 : .092)
        + wind*.09+flare*.13 - strike*(isStone ? .13 : -.04) - falls*.55;
      pelvis.rotation.set((isStone ? .108 : .040)-wind*.13+strike*(isStone ? .26 : .13)-flare*.17-hit*.10-falls*.15,
        -facing*wind*.13+facing*strike*.16+hit*.07, -facing*hit*.14-falls*.91);
      head.position.y = headHeight+flare*.02;
      head.rotation.set(.013-inhale*.018-lead*.12+strike*.088-flare*.19,Math.sin(t*1.12)*.043+facing*(strike*.10-hit*.10)+look,
        (isStone ? -.091 : -.023)+hit*.07+wind*.046+tilt);
      fore.forEach((limb,index)=>{
        const side = index===0 ? -1 : 1;
        const gait = enter*Math.sin(gaitPhase+index*Math.PI);
        const load = index===0 ? wind : wind*.52;
        const prowl = index===0 ? lead*(isStone ? .48 : .69) : -lead*.19;
        limb.rotation.set((index===0 ? -.232 : -.098)-gait*.52-prowl-load*(isStone ? 1.53 : .83)+strike*(isStone ? .21 : -.69)*(index===0 ? 1 : .35)-flare*.27,
          (isStone ? -.06 : -.13)*side+side*(strike*.10-load*.13),side*(.08+wind*.19-flare*.07));
        paws[index].rotation.set(gait*.31+load*.34+strike*(isStone ? -.17 : .40),side*load*.08,0);
        hind[index].rotation.set(gait*.47+wind*.25-strike*.22,isStone ? side*.04 : 0,side*(.012+flare*.11));
      });
      tail.forEach((joint,index)=>{
        joint.rotation.y = Math.sin(t*3.1-index*.60)*(.062+strike*.10)+wind*.083;
        joint.rotation.x = Math.cos(t*2.2-index*.53)*.039+flare*.079-strike*.066;
      });
      heat.value = .46+flare*1.63+Number(charged)*.42+strike*.32;
    },
  };
}

// A creature on its full skeleton: recorded motions are scrubbed by the same action and progress
// the hand-made rigs get, so battle timing, lunges and camera work stay exactly as they are.
function fullRig(id, classic, heat, breath, threshold) {
  const source = fullLegends.get(id), tune = fullRigs[id];
  const model = cloneSkinned(source.scene);
  const materials = new Map();
  model.traverse(object => {
    if (!object.isMesh) return;
    if (!materials.has(object.material)) {
      const material = object.material.clone();
      shadeTripo(material, id, heat, breath);
      if (threshold) { material.clippingPlanes = [threshold]; material.clipShadows = true; }
      materials.set(object.material, material);
    }
    object.material = materials.get(object.material);
    object.castShadow = true; object.receiveShadow = true; object.frustumCulled = false;
  });
  // Stand it exactly where the hand-made model stands: same height, feet on the ground, centred.
  const was = new T.Box3().setFromObject(classic), now = new T.Box3().setFromObject(model);
  const fit = new T.Group();
  fit.rotation.y = tune.yaw ?? 0;
  fit.add(model);
  const size = (was.max.y - was.min.y) / (now.max.y - now.min.y);
  fit.scale.setScalar(size);
  const centre = now.getCenter(new T.Vector3());
  model.position.set(-centre.x, -now.min.y, -centre.z);
  const root = new T.Group(), tip = new T.Group();
  tip.add(fit); root.add(tip);

  const mixer = new T.AnimationMixer(model);
  const clips = {};
  for (const clip of source.animations) {
    // The game moves the creature itself; a recorded step forward would add a second lunge.
    const still = clip.clone();
    const hips = still.tracks.find(track => track.name.endsWith('.position'));
    if (hips) for (let i = 0; i < hips.values.length; i += 3) { hips.values[i] = hips.values[0]; hips.values[i + 2] = hips.values[2]; }
    // The sculpt stands in its own crouch, not a neutral pose. Playing a recorded motion outright would bend
    // it twice, so each motion is added on top of the sculpted stance as the change from its own first frame.
    T.AnimationUtils.makeClipAdditive(still, 0, still, 24);
    const action = mixer.clipAction(still);
    action.blendMode = T.AdditiveAnimationBlendMode;
    action.play(); action.setEffectiveWeight(0); action.paused = true;
    clips[clip.name] = { action, length: clip.duration, weight: 0 };
  }
  clips.idle.weight = 1;
  const head = model.getObjectByName('Head') ?? model.getObjectByName('head');
  // The four first legends carry their size in their hand-made rigs, not in the roster.
  const scale = fighters[id].scale ?? (id === 'tuffel' ? 1.06 : 1.07);
  let last = 0;

  return {
    root, threshold, scale, full: true,
    pose({ t, action, progress: p = 0, charged, recoil = 0, look = 0, tilt = 0 }) {
      const dt = Math.min(.1, Math.max(0, t - last)); last = t;
      let name = 'idle', time = t % clips.idle.length;
      if (action === 'attack' && clips.attack) {
        const { contact, end } = tune.attack, hitAt = .53;
        name = 'attack';
        time = p < hitAt ? contact * (p / hitAt) ** 1.35 : contact + (end - contact) * ((p - hitAt) / (1 - hitAt));
      } else if (action === 'hit' && clips.hit) { name = 'hit'; time = tune.hit[0] + (tune.hit[1] - tune.hit[0]) * p; }
      else if (action === 'wake' && clips.wake) { name = 'wake'; time = tune.wake[0] + (tune.wake[1] - tune.wake[0]) * p; }
      else if (action === 'fall' && clips.fall) { name = 'fall'; time = tune.fall[0] + (tune.fall[1] - tune.fall[0]) * p; }
      // Blend between motions over about a tenth of a second; a recoil from a blow leans into the hit clip.
      const ease = t === 0 ? 1 : 1 - Math.exp(-dt * 16);
      for (const [key, clip] of Object.entries(clips)) {
        let target = Number(key === name) * (tune[key + 'Weight'] ?? 1);
        if (recoil && clips.hit && name === 'attack') target = key === 'hit' ? recoil * .6 : key === 'attack' ? 1 - recoil * .6 : 0;
        clip.weight += (target - clip.weight) * ease;
        clip.action.setEffectiveWeight(clip.weight);
        if (key === name) clip.action.time = Math.min(clip.length - .001, Math.max(0, time));
        else if (key === 'hit' && recoil) clip.action.time = tune.hit[0] + (tune.hit[1] - tune.hit[0]) * .3;
        else if (key === 'idle') clip.action.time = t % clip.length;
      }
      mixer.update(0);
      if (head) { head.rotation.y += look; head.rotation.z += tilt; }
      const strike = action === 'attack' ? strikeSnap(p) : 0, flare = action === 'wake' ? pulse(p, .57, .45) : 0;
      // The same glow, rise and collapse the hand-made rig gives, so nothing is lost in the change.
      const falls = action === 'fall' ? p : 0;
      fit.position.y = flare * .12 * size - falls * .38 * size;
      fit.rotation.set(0, tune.yaw ?? 0, 0);
      tip.rotation.z = falls * .76;
      heat.value = .29 + flare * 1.12 + strike * .35 + Number(charged) * .17;
      for (const material of materials.values()) material.emissiveIntensity = .015 + flare * .15 + strike * .033 + Number(charged) * .026;
    },
  };
}

function stoneShellRig(root, threshold, shell, head, fore, paws, hind, heat) {
  const restY = shell.position.y;
  return {
    root, threshold,
    scale: 1.15,
    pose({t,action,progress:p,recoil}) {
      const wind = action==='attack' ? windUp(p) : 0;
      const charge = action==='attack' ? strikeSnap(p) : 0;
      const glow = action==='wake' ? pulse(p,.55,.44) : 0;
      const step = action==='enter' ? Math.sin(Math.PI*p) : 0;
      const hit = action==='hit' ? Math.sin(p*Math.PI) : recoil;
      const fall = action==='fall' ? p : 0;
      const breath = Math.sin(t*2.7)*.011;
      heat.value = .4+glow*.84+charge*.19;
      shell.position.y = restY+breath+step*.033-wind*.097+charge*.034+glow*.043-fall*.19;
      shell.rotation.set(wind*.122-charge*.185+hit*.115,Math.sin(t*1.1)*.025,breath*.40+hit*.12-fall*.67);
      head.rotation.set(wind*.15-charge*.12-glow*.21,Math.sin(t*1.5)*.045,0);
      for (let i=0;i<2;i++) {
        const gait = step*Math.sin(p*27+i*Math.PI);
        fore[i].rotation.set(-gait*.20+wind*.20-charge*.39,0,(i ? .07 : -.07)*glow);
        paws[i].rotation.x = gait*.16-wind*.16+charge*.28;
        hind[i].rotation.x = gait*.24-wind*.21+charge*.15;
      }
    },
  };
}

function branchRig(root, threshold, chest, head, arms, boots, mantle, heat) {
  const restY = chest.position.y;
  return {
    root, threshold,
    scale: 1.07,
    pose({t,action,progress:p,recoil,facing}) {
      const step = action==='enter' ? Math.sin(Math.PI*p) : 0;
      const partVines = action==='enter' ? pulse(p,.31,.28) : 0;
      const settle = action==='enter' ? pulse(p,.71,.22) : 0;
      const draw = action==='attack' ? windUp(p) : 0;
      const cross = action==='attack' ? strikeSnap(p) : 0;
      const flare = action==='wake' ? pulse(p,.56,.45) : 0;
      const hit = action==='hit' ? Math.sin(p*Math.PI) : recoil;
      const fall = action==='fall' ? p : 0;
      const breath = Math.sin(t*2.2)*.012;
      heat.value = .42+flare*.85+cross*.17;
      chest.position.y = restY+step*Math.abs(Math.sin(p*13))*.092-settle*.055-draw*.054+cross*.051+flare*.12-fall*.51;
      chest.rotation.set(draw*.08-cross*.17-flare*.19+hit*.14-partVines*.14+settle*.14,
        facing*(draw*.49-cross*.58)+step*Math.cos(p*13)*.145,
        facing*(draw*.15-cross*.11+hit*.10)-fall*.68);
      head.rotation.set(breath*1.2-draw*.077+cross*.12-flare*.13-partVines*.10,
        facing*(cross*.27-draw*.22)+Math.sin(t*1.4)*.06,hit*.095);
      mantle.rotation.set(Math.sin(t*3.2)*.049+partVines*.33+step*.12+cross*.25+flare*.18,
        Math.sin(t*2.1)*.052+facing*draw*.14-facing*cross*.17,
        Math.cos(t*2.3)*.035+cross*.10);
      for (const [i,boot] of boots.entries()) {
        const side = i ? 1 : -1;
        const gait = step*Math.sin(p*13+i*Math.PI);
        boot.rotation.set(gait*.51+draw*.12-cross*(i ? .20 : -.17),-facing*(draw*.22-cross*.21),flare*side*.055);
        arms[i].rotation.set(-partVines*.42-gait*.39-draw*.31+cross*(i ? -.23 : -.58),
          side*(partVines*.34+cross*.31),side*(partVines*.43+draw*.19-flare*.06));
      }
    },
  };
}

function rosterRig(id,root,threshold,model,body,head,fore,hind,materials,heat) {
  const { profile, scale, pace, hover=0, limb=1 } = fighters[id];
  const restY = body.position.y;
  const mantle = model.getObjectByName('mantle');
  const tail = Array.from({length:3},(_,index)=>model.getObjectByName('tail_'+index)).filter(Boolean);
  const isWinged = ['roll','dive','slam'].includes(profile);
  const sweeping = profile === 'sweep';
  const heavy = ['slam','roll','ram'].includes(profile);
  const artMaterials = [...materials.values()];
  const entrance = entryProfiles[id];

  return {
    root, threshold, scale,
    pose({ t, action, progress:p, facing, recoil=0, charged, look=0, tilt=0 }) {
      const wind = action === 'attack' ? windUp(p) : 0;
      const strike = action === 'attack' ? strikeSnap(p) : 0;
      const flare = action === 'wake' ? pulse(p,.57,.45) : 0;
      const step = action === 'enter' ? Math.sin(Math.PI*p) : 0;
      const arrival = step && entrance ? entrancePose(entrance,p,facing) : null;
      const fall = action === 'fall' ? p : 0;
      const hit = action === 'hit' ? Math.sin(Math.PI*p) : recoil;
      const breath = Math.sin(t*2.7*pace);
      heat.value = .29+flare*1.12+strike*.35+Number(charged)*.17;
      const bounce = hover ? (hover+breath*.033)*(1-fall) : Math.abs(Math.sin(p*22*pace))*step*.064;
      body.position.y = restY+bounce+breath*.011-(arrival?.fold ?? 0)*.62-wind*(heavy ? .10 : .045)+flare*.12-fall*.38;
      body.rotation.set(wind*(heavy ? -.24 : .095)+strike*(profile==='ram' ? .60 : profile==='dive' ? .4 : .20)
        -flare*.14+hit*.16+(arrival?.fold ?? 0)*1.24,
        facing*(wind*.20-strike*(sweeping ? .64 : .28))+(arrival?.turn ?? 0)*.41,
        facing*(breath*.022+strike*(profile==='roll' ? .49 : .12))+fall*.76+(arrival?.rhythm ?? 0)*.12);
      head.rotation.set(-wind*.12+strike*(profile==='ram' ? -.28 : .13)-flare*.19-(arrival?.head ?? 0),
        Math.sin(t*1.41*pace)*.046+facing*(strike*.17-hit*.10)-(arrival?.turn ?? 0)*.34+look,hit*.12+tilt);
      for (let i=0;i<2;i++) {
        const side = i===0 ? -1 : 1;
        const gait = arrival ? arrival.rhythm*side : Math.sin(p*24*pace+i*Math.PI)*step;
        const flap = Math.sin(t*5.7*pace+side*.4)*(hover ? .14 : .052);
        const opening = arrival?.open ?? 0;
        if (isWinged) {
          const spread = opening * (entrance?.motion === 'roll' ? -.59 : .34 + gait*.74);
          fore[i].rotation.set(wind*.14-strike*.20-opening*.17,
            side*(strike*.28+opening*.30),side*(flap+spread+wind*.26-strike*.45+flare*.46));
        } else {
          const lead = (i===0) === (facing===1) ? 1 : .40;
          fore[i].rotation.set(-gait*.54-opening*.78*lead+wind*.43*lead-strike*.78*lead-flare*.37,
            side*(strike*.22+opening*.26),side*(opening*.34+wind*.12+flare*.40));
          fore[i].rotation.x *= limb;   // short or thick legs swing less, or the skin stretches
        }
        hind[i].rotation.set(gait*.38-wind*.16+strike*.13,0,side*(.04+flare*.12));
      }
      if (mantle) mantle.rotation.set(breath*.055+strike*.31+(arrival?.open ?? 0)*.28,
        wind*.24-strike*.32+(arrival?.turn ?? 0)*.61,flare*.18);
      for (const [i,joint] of tail.entries()) {
        joint.rotation.y = Math.sin(t*3.24*pace-i*.61)*.10+facing*strike*.29+(arrival?.rhythm ?? 0)*.36*(i+1)/3;
        joint.rotation.x = breath*.043+flare*.14-strike*.065;
      }
      for (const material of artMaterials) material.emissiveIntensity = .015+flare*.15+strike*.033+Number(charged)*.026;
    },
  };
}
