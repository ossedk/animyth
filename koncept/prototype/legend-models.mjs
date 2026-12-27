import * as T from '../showcase/vendor/three/build/three.module.min.js';
import { embody } from './legend-body.mjs';
import { GLTFLoader } from '../showcase/vendor/three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from '../showcase/vendor/three/addons/libs/meshopt_decoder.module.js';
import { clone as cloneSkinned } from '../showcase/vendor/three/addons/utils/SkeletonUtils.js';
import { strikes, setStrike } from './strike-keys.mjs';
import { bellWhale } from './leviarch.mjs';
import { score, gestureAt, celebration } from './combat-score.mjs';
import { fighters } from './roster-moves.mjs';
import { homeMoves } from './way-home-moves.mjs';
import { bindHomeRig,animateHomeRig } from './way-home-rig.mjs';
import { actorDetail } from './arena-lod.mjs';
import { entryProfiles, entrancePose } from './card-entrances.mjs';

import { KTX2Loader } from '../showcase/vendor/three/addons/loaders/KTX2Loader.js';
import { fitTextures, handheld, rest } from './device.mjs';
import { faceForward } from './model-turns.mjs';
const legends = new Map();
const pending = new Map();
const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);

export const legendReady = id => legends.has(id) || fullLegends.has(id);

// A phone reads each creature's pictures in the form its graphics card keeps them (the .k1.glb beside every model,
// written by tools/compress-textures.mjs): a quarter of the graphics memory, and no unpacked copy held by the page.
// The sizes are the ones a phone already showed. Other screens keep the full-size pictures.
let packed = false;
export function packedPictures(renderer) {
  if (!handheld || packed) return;
  try { loader.setKTX2Loader(new KTX2Loader().setWorkerLimit(2).setTranscoderPath('vendor/basis/').detectSupport(renderer)); packed = true; }
  catch (error) { console.warn('Packed pictures are not available here.',error); }
}
const fetchModel = (name,canPack=true) => {
  const url = path => window.Animyth?.portal?.asset?.(path) ?? path;
  const full = () => loader.loadAsync(url(name));
  return packed && canPack ? loader.loadAsync(url(name.replace('.glb?v=','.k1.glb?v=k1-'))).catch(full) : full();
};

// Full skeletons with recorded motions, per creature. Timings are in seconds of the recorded clip:
// "contact" is where the blow lands, the windows say which part of a long clip a short game moment plays.
// A creature listed here uses its full skeleton only when the file loads; otherwise the hand-made rig stays.
export const fullRigs = {
  askefroe: { yaw: -Math.PI / 2, attack: { contact: .625, end: 1.7 }, hit: [0, 1.29], hitWeight: .55, wake: [1.5, 3.9], wakeWeight: .45, fall: [0, 1.5], fallWeight: .5 },
};
// The other upright legends were given the same five recorded motions, so they share one set of timings.
// Nubbin (very large head) and Lunessa (floor-length gown) crumple under these motions and keep the hand-made rig.
for (const id of ['brazik', 'pipple', 'pebblo', 'agerly']) fullRigs[id] = { ...fullRigs.askefroe };
// Rillik and Glintfin were rebuilt from new card art in December 2026 and given the same five motions.
for (const id of ['rillik', 'glintfin']) fullRigs[id] = { ...fullRigs.askefroe };
// Mossum and Tuffel were rebuilt from their card art and rigged the same way as Ashfrog.
for (const id of ['mossum', 'tuffel']) fullRigs[id] = { ...fullRigs.askefroe };
// Legendaries on the same five motions (punch lands at .625 s for all three). Bastior and Citadrel were rejected.
for (const id of ['calderon', 'yggrum', 'astralon']) fullRigs[id] = { ...fullRigs.askefroe };
// Same motions, punch at .625 s. Rejected: Marrowave (no limbs), Sylvara and Keystone (four-legged), Solette (jar stretches between the hands).
for (const id of ['coalossus', 'mirrow', 'colossum']) fullRigs[id] = { ...fullRigs.askefroe };
const fullLegends = new Map();
// Legends whose models were made again (new card art, December 2026): their files carry a new version stamp.
const renewed = new Set(['rillik', 'plumm', 'brontik', 'skifer', 'agerly', 'cindervale', 'glintfin',
  // The face on the back of the head was painted over (tools/plain-back.mjs).
  'gearling', 'budlow', 'veilet', 'umbrette']);
// Legends that stand on a real skeleton (shoulders, elbows, wrists, hips, knees, hocks, a spine, a neck, a tail),
// rigged by the model service and moved here by hand-keyed motion instead of recorded clips.
const wantFull = (() => {
  try { return new URLSearchParams(location.search).get('rig') ?? localStorage.getItem('animyth.rig') ?? 'full'; } catch { return 'full'; }
})() !== 'classic';

// Canonical stance heights measured from the shipped Tripo models. The
// artist's scale is identical for packed and ordinary textures. Recheck with
// tools/rig-load-check.mjs when replacing a body. The other three named
// "full" candidates already have everything in the original GLB.
export const stanceHeight = Object.freeze({
  askefroe:1.34, brazik:1.30, pipple:1.36, pebblo:1.10001, agerly:1.59, rillik:1.43,
  glintfin:1.35, mossum:1.38, tuffel:1.52, coalossus:1.45, mirrow:1.45, colossum:1.45,
});
async function fetchLegend(id, classic) {
  if (!classic && wantFull && stanceHeight[id]) {
    const full = await fetchModel('assets/' + id + '-full.glb?v=' + (renewed.has(id) ? 'full-7' : 'full-6')).catch(()=>null);
    if (full?.animations.some(clip => clip.name === 'idle') && full.animations.some(clip => clip.name === 'attack')) {
      fitTextures(full.scene);
      fullLegends.set(id,full);
      return actorDetail(full.scene,true);
    }
    if (full) rest(full.scene);
  }
  // Also the independent fallback for a missing or incomplete animated file.
  const home=Object.hasOwn(homeMoves,id);
  const {scene} = await fetchModel('assets/' + id + '-tripo.glb?v=' + (home ? 'home-1' : id === 'leviarch' ? 'leviarch-tide-1' : id === 'kazrith' ? 'roster-10' : renewed.has(id) ? 'roster-11' : 'roster-9'),!home);
  if(home) {
    legends.set(id,fitTextures(bindHomeRig(id,scene)));
    return actorDetail(legends.get(id),true);
  }
  faceForward(id,scene,T.Group);
  if (!scene.userData.bones && !(id==='leviarch' && scene.getObjectByName('tripoTail_1')?.isBone) &&
      (!scene.getObjectByName('head')?.isBone || !scene.getObjectByName('fore_L')?.isBone)) {
    throw new Error('Missing combat joints: ' + id);
  }
  legends.set(id,fitTextures(scene));
  return actorDetail(scene,true);
}
// Portrait-only cards have a combat score but no model to request yet.
export function hasModel(id) {
  return Object.hasOwn(fighters,id) && (!Object.hasOwn(homeMoves,id) || Boolean(globalThis.AnimythHomeAssets?.[id]?.model));
}
// A dropped connection would cost a creature its body, so a failed fetch is tried twice more before it counts as a
// fault. The pause also keeps a page that is closing, which aborts all its requests at once, from reporting them.
async function fetchSteadily(id,classic) {
  for (const wait of [400,1600]) {
    try { return await fetchLegend(id,classic); }
    catch { await new Promise(done => setTimeout(done,wait)); }
  }
  return fetchLegend(id,classic);
}
function loadLegend(id, classic = false) {
  if (!hasModel(id)) return Promise.resolve();
  if (classic ? legends.has(id) : legendReady(id)) return Promise.resolve();
  if (pending.has(id)) return classic ? pending.get(id).then(()=>loadLegend(id,true)) : pending.get(id);
  pending.set(id,fetchSteadily(id,classic).finally(()=>pending.delete(id)));
  return pending.get(id);
}

// Between battles: creatures that are not in the next one give their memory back.
export function restLegends(keep) {
  const staying = new Set(keep);
  for (const [id,scene] of legends) if (!staying.has(id)) rest(scene);
  for (const [id,full] of fullLegends) if (!staying.has(id)) rest(full.scene);
  // They are also forgotten: a long session meets every creature in the game, and each one kept is its pictures
  // (sixteen megabytes apiece at full size) and meshes held in the page's memory. One that comes back is fetched
  // again from the browser's own store.
  for (const map of [legends,fullLegends]) for (const id of [...map.keys()]) if (!staying.has(id)) map.delete(id);
}

// Begin the chosen rig while the desktop terrain is being decoded.
// On phones wait for the renderer to select compressed textures first.
export function warmCompanion(id) {
  if (!handheld || packed) return loadLegend(id);
}
export function loadLegendModels(ids, {classic=false}={}) {
  return Promise.all(ids.filter(hasModel).map(id=>loadLegend(id,classic)));
}

// Kazrith's eyes are painted here, not in its picture: the sculpt has only a pale socket where each one sits.
// An eye is given by its middle, its two corners and its upper lid, measured on the model at rest.
const kazrithEyes = [
  { mid:[.4479,.5142,.0133], inner:[.4508,.5074,-.0049], outer:[.4393,.5195,.029], lid:[.4518,.5264,.0138], tall:.0118 },
  { mid:[.4194,.515,-.0757], inner:[.4323,.509,-.0635], outer:[.4057,.5189,-.0811], lid:[.4208,.5241,-.0774], tall:.0105 },
];
const kazrithEye = ({ mid, inner, outer, lid, tall }) => {
  const sub = (a,b) => a.map((n,i) => n-b[i]), dot = (a,b) => a.reduce((sum,n,i) => sum+n*b[i],0), unit = a => a.map(n => n/Math.hypot(...a));
  const cross = (a,b) => [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const along = unit(sub(outer,inner)), wide = Math.hypot(...sub(outer,inner))/2;
  const raw = sub(lid,mid), up = unit(raw.map((n,i) => n-along[i]*dot(raw,along))), out = cross(along,up);
  const v = a => 'vec3('+a.map(n => n.toFixed(5)).join(',')+')';
  return `{
vec3 fromEye = vBindStone-${v(mid)};
vec2 eye = vec2(dot(fromEye,${v(along)})/${wide.toFixed(5)},dot(fromEye,${v(up)})/${tall.toFixed(5)});
float onEye = 1.0-smoothstep(.014,.024,abs(dot(fromEye,${v(out)})));
float almond = length(vec2(eye.x,eye.y*(1.0+.75*eye.x*eye.x)));
float open = (1.0-smoothstep(.86,1.0,almond))*onEye;
float socket = (1.0-smoothstep(.95,1.75,almond))*onEye;
vec2 round = vec2(eye.x*${(wide/tall).toFixed(4)},eye.y);
float ring = length(round);
float slit = 1.0-smoothstep(.72,1.0,length(round/vec2(.17+.05*animythHeat,.86)));
float spokes = sin(atan(round.y,round.x)*26.0+sin(ring*13.0)*.8);
vec3 fire = mix(vec3(1.,.66,.10),vec3(.96,.30,.02),smoothstep(.16,.70,ring));
fire = mix(fire,vec3(.26,.03,.004),smoothstep(.66,1.08,ring))*(.9+.1*spokes);
vec3 eyeColor = mix(fire,vec3(.006,.003,.002),slit);
eyeColor *= mix(.3,1.,smoothstep(1.,.72,almond))*mix(.62,1.,smoothstep(1.05,.2,eye.y));
float glint = (1.0-smoothstep(.09,.24,length(round-vec2(-.36,.40))))+.4*(1.0-smoothstep(.04,.13,length(round-vec2(.36,-.38))));
diffuseColor.rgb = mix(diffuseColor.rgb*mix(1.,.2,socket),eyeColor,open);
ember *= 1.0-socket;
iris = max(iris,open);
eyeGlow += (eyeColor*(.34+.6*animythHeat)*(1.0-slit)+vec3(1.,.95,.84)*glint*1.5)*open;
}
`;
};

function shadeTripo(material,id,heat,breath) {
  if (material.map) material.map.anisotropy = handheld ? 4 : 16;
  if (material.normalMap) material.normalScale.set(.82,.82);
  material.roughness = .86;
  material.metalness = .08;
  if (fighters[id].profile && id!=='kazrith') {
    const card=globalThis.Animyth?.cards?.[id];
    const metal=card?.faction==='bastion' || /armour|bronze|brass|copper|metal|iron/i.test(card?.look??'');
    const scales=card?.faction==='tide'||card?.archetype==='serpent'||['revling','bulo','vexara'].includes(id);
    const fur=/fox|pup|cat|mouse|kitten|lynx|rabbit|bear|fur|lion|wolf|otter|moth/i.test(card?.look??'');
    material.roughness=metal ? .59:scales ? .48:fur ? .88:.73;
    material.metalness=metal ? .30:scales ? .12:fur ? .01:.045;
    // Keep baked roughness detail. Chromatic glints in the dark eye paint
    // catch a small, tight highlight, while cloth and fur keep a broad one.
    material.onBeforeCompile=shader=>{
      shader.uniforms.animythHeat=heat;
      shader.fragmentShader=shader.fragmentShader
        .replace('#include <common>','#include <common>\nuniform float animythHeat;')
        .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
          vec3 dye = diffuseColor.rgb;
          float bright = max(max(dye.r,dye.g),dye.b);
          float accent = smoothstep(.13,.5,bright-min(min(dye.r,dye.g),dye.b));
          float gloss = accent*smoothstep(.15,.55,bright);
          roughnessFactor = mix(max(.28,roughnessFactor),.26,gloss*.66);`)
        .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
          totalEmissiveRadiance += dye * (gloss * (.025 + .13 * animythHeat));`);
    };
    material.customProgramCacheKey=()=> 'animyth-tripo-pigment';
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
${kazrithEyes.map(kazrithEye).join('')}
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
function cheerWeight(id,action,p) {
  if (action!=='cheer') return 0;
  const beat=Math.max(0,Math.sin(Math.PI*p))**.6;
  return score[id] ? beat*.52+celebration(score[id],p).arms*.48 : beat;
}
const unit = x => Math.min(1,Math.max(0,x));
const ease = x => { const t = unit(x); return t*t*(3-2*t); };
const windUp = p => ease(p/.28)*(1-ease((p-.44)/.07));
const strikeSnap = p => {
  const snap = unit((p-.47)/.11);
  return snap*snap*(3-2*snap)*(1+.28*Math.sin(unit((p-.58)/.10)*Math.PI))*(1-ease((p-.68)/.26));
};


// Hand-keyed attack motions for the shared skeleton. Each move is a set of channels keyed over the length of the
// attack; a key marked 's' snaps into its value the way a blow lands, the rest ease in and out. Contact is at .59.
// Channels: y lift, bx pitch (nose down), by turn, hx/hy head, fa/fb striking and other forelimb (negative reaches
// forward), fs forelimbs or wings out, hd hind legs, ty/tx tail, mn mantle, run a gallop, shake a tremble.
const track = keys => p => {
  if (p <= keys[0][0]) return keys[0][1]*(keys[0][0] ? p/keys[0][0] : 1);
  for (let i = 1; i < keys.length; i++) if (p <= keys[i][0]) {
    const [a,from] = keys[i-1], [b,to,how] = keys[i], t = (p-a)/(b-a);
    return from+(to-from)*(how === 's' ? t*t*t : t*t*(3-2*t));
  }
  return keys.at(-1)[1]*(1-unit((p-keys.at(-1)[0])/Math.max(.001,1-keys.at(-1)[0])));
};
const channels = ['y','bx','by','hx','hy','fa','fb','fs','hd','ty','tx','mn','run','shake'];
const move = sheet => Object.fromEntries(channels.map(name => [name,sheet[name] ? track(sheet[name]) : null]));
const jab = {
  y:[[.3,-.05],[.5,-.06],[.59,.02,'s'],[.72,0]], bx:[[.3,-.06],[.5,-.08],[.59,.22,'s'],[.66,.14],[.86,0]],
  by:[[.3,.32],[.5,.36],[.59,-.42,'s'],[.68,-.30],[.9,0]], hx:[[.3,-.08],[.59,.12,'s'],[.82,0]], hy:[[.3,-.2],[.59,.2,'s'],[.86,0]],
  fa:[[.3,.62],[.5,.7],[.59,-1.0,'s'],[.64,-.85],[.8,-.1]], fb:[[.3,-.25],[.59,.35,'s'],[.86,0]],
  hd:[[.3,-.14],[.59,.2,'s'],[.86,0]], ty:[[.3,-.2],[.59,.4,'s'],[.9,0]],
};
const moves = {
  core: move(jab), jab: move(jab),
  // Two beats: the leading limb flicks out, the other one lands the blow.
  'jab+': move({ ...jab,
    by:[[.3,.3],[.42,-.32,'s'],[.5,-.1],[.59,.42,'s'],[.7,.3],[.9,0]],
    fa:[[.2,.5],[.33,.62],[.42,-.9,'s'],[.48,-.2],[.59,.35],[.85,0]],
    fb:[[.33,-.2],[.42,.3],[.5,.66],[.59,-1.0,'s'],[.66,-.8],[.86,0]] }),
  dash: move({
    y:[[.3,-.08],[.46,-.1],[.59,-.02],[.8,0]], bx:[[.3,.1],[.46,.3],[.59,.12,'s'],[.7,.2],[.9,0]],
    by:[[.3,.25],[.5,.3],[.59,-.55,'s'],[.7,-.4],[.92,0]], hx:[[.46,-.2],[.59,.05],[.9,0]],
    fa:[[.5,.5],[.59,-.9,'s'],[.7,-.5],[.9,0]], fb:[[.5,.3],[.59,-.6,'s'],[.9,0]], fs:[[.5,.35],[.59,-.15,'s'],[.86,0]],
    hd:[[.3,-.2],[.59,.25,'s'],[.86,0]], ty:[[.46,-.3],[.59,.5,'s'],[.9,0]], run:[[.44,0],[.48,1],[.55,1],[.59,0]] }),
  ram: move({
    y:[[.2,-.06],[.34,-.13],[.5,-.09],[.59,-.02],[.66,.03],[.86,0]],
    bx:[[.2,-.12],[.34,-.26],[.44,-.1],[.59,.38,'s'],[.64,.26],[.72,-.1],[.9,0]],
    hx:[[.34,.3],[.5,.34],[.59,-.2,'s'],[.72,.15],[.9,0]], fa:[[.5,.2],[.59,-.4,'s'],[.8,0]], fb:[[.5,.2],[.59,-.4,'s'],[.8,0]],
    hd:[[.34,-.3],[.59,.42,'s'],[.8,0]], tx:[[.34,.3],[.59,-.2],[.9,0]], run:[[.36,0],[.42,1],[.55,1],[.59,0]] }),
  pounce: move({
    y:[[.15,-.05],[.32,-.15],[.44,-.16],[.5,.04],[.59,-.06,'s'],[.7,-.1],[.9,0]],
    bx:[[.32,-.3],[.44,-.34],[.52,-.42],[.59,.32,'s'],[.66,.2],[.9,0]], hx:[[.32,.2],[.52,.3],[.59,-.25,'s'],[.9,0]],
    fa:[[.32,.3],[.44,.35],[.52,-1.0],[.59,-.35,'s'],[.66,.1],[.9,0]], fb:[[.32,.26],[.44,.3],[.52,-.9],[.59,-.3,'s'],[.66,.1],[.9,0]],
    fs:[[.52,.3],[.59,-.1,'s'],[.9,0]], hd:[[.32,-.45],[.44,-.5],[.52,.7],[.59,.2],[.9,0]], tx:[[.32,-.3],[.52,.4],[.9,0]] }),
  slam: move({
    y:[[.3,.08],[.48,.12],[.59,-.14,'s'],[.68,-.1],[.9,0]], bx:[[.3,-.26],[.48,-.34],[.59,.3,'s'],[.68,.22],[.9,0]],
    hx:[[.3,-.25],[.59,.3,'s'],[.9,0]], fa:[[.3,-1.0],[.48,-1.25],[.59,.5,'s'],[.68,.35],[.9,0]],
    fb:[[.3,-1.0],[.48,-1.25],[.59,.5,'s'],[.68,.35],[.9,0]], fs:[[.3,.5],[.48,.7],[.59,-.3,'s'],[.9,0]],
    hd:[[.3,-.1],[.59,.15],[.9,0]], mn:[[.48,.3],[.59,.5],[.9,0]] }),
  sweep: move({
    y:[[.3,-.05],[.59,.02],[.8,0]], bx:[[.3,.05],[.59,.15],[.9,0]], by:[[.3,.6],[.46,.7],[.59,-.5,'s'],[.7,-.3],[.9,0]],
    hy:[[.3,-.4],[.59,.3],[.9,0]], fa:[[.3,.4],[.59,-.7,'s'],[.9,0]], fs:[[.3,.2],[.5,.7],[.59,.85,'s'],[.75,.3],[.9,0]],
    ty:[[.3,-.5],[.59,.9,'s'],[.72,.5],[.92,0]], mn:[[.3,.1],[.59,.5],[.9,0]] }),
  roll: move({
    y:[[.3,-.08],[.6,-.08],[.85,0]], hx:[[.3,.5],[.6,.5],[.82,0]], fa:[[.3,.6],[.6,.6],[.85,0]], fb:[[.3,.6],[.6,.6],[.85,0]],
    hd:[[.3,-.5],[.6,-.5],[.85,0]], tx:[[.3,.4],[.6,.4],[.85,0]] }),
  blink: move({
    y:[[.2,-.1],[.3,-.14],[.46,-.05],[.59,.02],[.8,0]], bx:[[.3,.3],[.46,.1],[.59,.2,'s'],[.8,0]],
    by:[[.46,.5],[.59,-.55,'s'],[.7,-.4],[.84,0]], hx:[[.3,.35],[.46,0],[.59,.1],[.84,0]],
    fa:[[.3,.3],[.46,.7],[.59,-1.0,'s'],[.66,-.8],[.82,0]], fs:[[.3,-.2],[.46,.4],[.59,-.2,'s'],[.84,0]],
    ty:[[.46,-.4],[.59,.6,'s'],[.85,0]] }),
  // Wings rise, fold for the stoop and flare open on the blow.
  dive: move({
    y:[[.3,.1],[.44,.14],[.59,-.08,'s'],[.7,0]], bx:[[.3,-.25],[.44,-.3],[.52,.3],[.59,.42,'s'],[.66,.12],[.8,-.1],[.95,0]],
    hx:[[.44,-.15],[.52,.25],[.59,.1],[.9,0]], fs:[[.3,.7],[.44,.8],[.5,-.55],[.59,-.6],[.64,.7],[.8,.2],[.95,0]],
    hd:[[.44,.2],[.59,-.6,'s'],[.76,0]], tx:[[.5,-.3],[.59,.2],[.9,0]] }),
  // A throw lets go at .59 and holds its follow-through while the bolt flies.
  cast: move({
    y:[[.2,.03],[.42,.1],[.5,.12],[.59,-.03,'s'],[.76,-.02],[.95,0]], bx:[[.42,-.22],[.5,-.26],[.59,.3,'s'],[.76,.24],[.95,0]],
    by:[[.42,.35],[.5,.4],[.59,-.35,'s'],[.76,-.25],[.95,0]], hx:[[.42,-.2],[.59,.15,'s'],[.76,.1],[.95,0]],
    fa:[[.42,.55],[.5,.7],[.59,-1.05,'s'],[.76,-.9],[.95,0]], fb:[[.42,-.3],[.59,.3,'s'],[.76,.2],[.95,0]],
    fs:[[.42,.5],[.5,.6],[.59,-.1,'s'],[.76,0]], mn:[[.42,.3],[.59,.5],[.95,0]], ty:[[.5,-.3],[.59,.4,'s'],[.95,0]] }),
  volley: move({
    y:[[.38,.1],[.66,.04],[.95,0]], bx:[[.42,-.15],[.59,.18,'s'],[.8,.14],[.95,0]],
    by:[[.42,.3],[.59,-.3,'s'],[.624,.3,'s'],[.657,-.35,'s'],[.8,-.2],[.95,0]],
    fa:[[.42,.6],[.59,-.95,'s'],[.62,-.3],[.657,-.95,'s'],[.8,-.6],[.95,0]], fb:[[.5,.5],[.624,-.95,'s'],[.66,-.3],[.8,0]],
    fs:[[.42,.5],[.59,.1],[.624,.4],[.657,-.1],[.95,0]], ty:[[.5,-.2],[.657,.4],[.95,0]] }),
  // The head rears back, comes down and holds while the breath pours out.
  breath: move({
    y:[[.2,.04],[.42,.1],[.5,.12],[.59,.02,'s'],[.85,.02]], bx:[[.42,-.3],[.5,-.36],[.59,.28,'s'],[.85,.24]],
    hx:[[.42,-.45],[.5,-.5],[.59,.32,'s'],[.85,.26]], fa:[[.42,.3],[.59,-.3,'s'],[.85,-.25]], fb:[[.42,.3],[.59,-.3,'s'],[.85,-.25]],
    fs:[[.42,.4],[.59,.6,'s'],[.85,.5]], tx:[[.42,.3],[.59,-.2],[.9,0]], mn:[[.42,.4],[.59,.6],[.85,.5]],
    shake:[[.59,0],[.62,1],[.82,1],[.88,0]] }),
  // Both limbs go up and are driven into the ground; the body holds there while the stone breaks.
  erupt: move({
    y:[[.2,.03],[.42,.09],[.5,.1],[.59,-.16,'s'],[.8,-.14]], bx:[[.42,-.2],[.5,-.24],[.59,.3,'s'],[.8,.26]],
    hx:[[.42,-.2],[.59,.35,'s'],[.8,.3]], fa:[[.42,-.9],[.5,-1.05],[.59,.45,'s'],[.8,.4]], fb:[[.42,-.9],[.5,-1.05],[.59,.45,'s'],[.8,.4]],
    fs:[[.42,.5],[.59,.15,'s'],[.9,0]], mn:[[.42,.3],[.59,.6],[.8,.4]], shake:[[.59,0],[.61,1],[.76,.6],[.82,0]] }),
};
// Where a legend's breath leaves its jaws, measured from its last neck joint on the model at rest.
const muzzles = { kazrith: [-.132, .045, .05] };
// A legend with a move of its own uses it whatever style the match hands it.
const signature = {
  // Kazrith coils low, rears to its full height with its wings thrown wide and its head drawn back, then drives its
  // whole body down and forward and holds there, jaws low, while the fire pours out. The tail lashes behind the blow.
  kazrith: move({
    y:[[.1,-.07],[.2,-.12],[.36,.1],[.5,.16],[.59,-.13,'s'],[.84,-.11],[.96,0]],
    bx:[[.1,.1],[.2,.16],[.36,-.36],[.5,-.5],[.59,.34,'s'],[.66,.24],[.84,.22],[.96,0]],
    by:[[.2,.18],[.5,.26],[.59,-.2,'s'],[.72,.08],[.84,-.06],[.96,0]],
    hx:[[.1,.2],[.2,.3],[.36,-.4],[.5,-.62],[.59,.2,'s'],[.66,.02],[.84,-.02],[.96,0]],
    hy:[[.36,-.16],[.5,-.2],[.59,.1,'s'],[.7,-.12],[.8,.12],[.96,0]],
    fa:[[.2,.2],[.36,.75],[.5,.95],[.59,-.7,'s'],[.66,-.5],[.84,-.42],[.96,0]],
    fb:[[.2,.2],[.36,.6],[.5,.8],[.59,-.55,'s'],[.66,-.4],[.84,-.34],[.96,0]],
    fs:[[.1,-.2],[.2,-.3],[.36,.8],[.5,1.15],[.59,.5,'s'],[.66,.95],[.84,.8],[.96,0]],
    hd:[[.2,-.3],[.36,.1],[.5,.2],[.59,-.25,'s'],[.84,-.2],[.96,0]],
    ty:[[.2,-.3],[.5,-.6],[.59,.9,'s'],[.7,.4],[.8,.6],[.96,0]], tx:[[.36,.35],[.5,.5],[.59,-.3,'s'],[.84,-.2],[.96,0]],
    shake:[[.59,0],[.62,1],[.82,1],[.88,0]] }),
};
// A blow lands in a tenth of the reaction and rings out over the rest.
const struck = p => Math.min(1,p/.1)*Math.exp(-3.4*Math.max(0,p-.1))*(1-ease((p-.7)/.3));

function modelJoint(model,name) {
  const joint = model.getObjectByName(name);
  if (!joint) throw new Error('Missing combat joint: ' + name);
  return joint;
}

export function buildLegendModel(id, options) {
  const rig=makeRig(id,options), keys=strikes[id];
  if(!keys)return rig;
  // Independent transforms keep board placement and each rig's animation intact.
  const root=new T.Group(), performanceRoot=new T.Group(), body=embody(id,rig,fighters[id]);
  root.add(body.root);body.root.add(performanceRoot);performanceRoot.add(rig.root);
  return {...rig,root,dissolve:body.dissolve,pose(state){
    if(state.action==='attack' && !state.calm)setStrike(performanceRoot.rotation,keys,state.progress??0);
    else performanceRoot.rotation.set(0,0,0);
    body.release();
    rig.pose(body.prepare(state));
    body.apply();
  }};
}

function makeRig(id, { classic = false } = {}) {
  const ownMaterials = new Map();
  const heat = { value: 0 };
  const breath = { value: 0 };
  const entrance = entryProfiles[id];
  const threshold = entrance ? new T.Plane(new T.Vector3(0,0,1),1000) : null;
  if (fullLegends.has(id) && !classic) return fullRig(id,heat,breath,threshold);
  const model = cloneSkinned(legends.get(id));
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
  if(model.userData.home)return animateHomeRig(id,model,threshold,heat);
  if(id==='leviarch' && model.getObjectByName('tripoTail_1'))return bellWhale(model,ownMaterials,threshold);
  if (model.userData.bones) {
    const boned = boneRig(id, model, heat, ownMaterials);
    if (boned) return { ...boned, threshold };
    const still = new T.Group(); still.add(model);
    return { root: still, threshold, scale: fighters[id]?.scale ?? 1, full: true, pose() {} };
  }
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
function fullRig(id, heat, breath, threshold) {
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
  const now = new T.Box3().setFromObject(model);
  const fit = new T.Group();
  fit.rotation.y = tune.yaw ?? 0;
  fit.add(model);
  const size = stanceHeight[id] / (now.max.y - now.min.y);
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
        const { contact, end } = tune.attack, hitAt = .59;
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
      const phrase = action==='attack' && score[id] ? gestureAt(score[id],p) : null;
      if (head) { head.rotation.y += look+(phrase?.hy??0); head.rotation.z += tilt; head.rotation.x+=phrase?.hx??0; }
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


// A creature on a real skeleton. The bones are sorted into what they are (spine, neck, the four legs joint by
// joint, tail, ears and other loose ends) from their names and where they sit, and then moved by the same keyed
// moves the simple skeleton uses, spread over every joint: legs fold at elbow, knee and hock, the spine arches,
// the neck carries the head, the tail follows late.
function boneRig(id, model, heat, materials) {
  model.traverse(object => { if (object.isMesh) object.frustumCulled = false; });
  const bones = [];
  model.traverse(object => { if (object.isBone) bones.push(object); });
  const at = bone => bone.getWorldPosition(new T.Vector3());
  const chainOf = pattern => bones.filter(bone => pattern.test(bone.name)).sort((a, b) => a.name.localeCompare(b.name, 'en', { numeric: true }));
  // Two skeletons come from the service. Four-legged ones name chains (Spine_0, 0_Left_Limb_2); two-legged ones are
  // a fixed human-like set (Waist, L_Thigh, R_Forearm). Both are read into the same parts, so one set of motions drives both:
  // an arm is a front leg that carries no weight, a human leg bends like a hind leg.
  const named = name => bones.find(bone => bone.name === name);
  const human = Boolean(named('L_Thigh') && named('R_Thigh'));
  const pick = names => names.map(named).filter(Boolean);
  const spine = human ? pick(['Waist', 'Spine01', 'Spine02']) : chainOf(/Spine_\d+$/);
  const neck = human ? pick(['NeckTwist01', 'NeckTwist02', 'Head']) : chainOf(/Head_\d+$/), tail = chainOf(/Tail_\d+$/);
  const hipsAt = at(spine[0] ?? bones[0]);
  const up = new T.Vector3(0, 1, 0);
  // The file is already turned to face +Z, as every model in the game does. The heading is never measured:
  // a sculpt with its head turned or its legs mid-stride would only mislead.
  const fwd = new T.Vector3(0, 0, 1);
  const right = new T.Vector3().crossVectors(up, fwd);
  const groups = new Map();
  for (const bone of bones) {
    const found = bone.name.match(/(\d+)_(Left|Right)_Limb_(\d+)$/);
    if (!found) continue;
    const key = found[1] + found[2];
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(bone);
  }
  const legs = [...groups.values()].map(chain => {
    chain.sort((a, b) => a.name.localeCompare(b.name, 'en', { numeric: true }));
    const top = at(chain[0]), foot = at(chain.at(-1));
    return { chain, along: top.clone().sub(hipsAt).dot(fwd), side: Math.sign(foot.clone().sub(hipsAt).dot(right)) || 1, length: Math.max(.01, top.y - foot.y) };
  });
  // The rig names its pairs: the pair set further forward is the front one, and left and right are measured within a pair,
  // so a creature sculpted mid-stride or sitting back on its haunches is still read correctly.
  const pairs = new Map();
  for (const leg of legs) { const pair = leg.chain[0].name.match(/(\d+)_(?:Left|Right)_Limb/)[1]; pairs.set(pair, [...(pairs.get(pair) ?? []), leg]); }
  if (human) for (const [arm, parts] of [[true, ['Upperarm', 'Forearm', 'Hand']], [false, ['Thigh', 'Calf', 'Foot']]]) {
    const pair = ['L_', 'R_'].map(letter => pick(parts.map(part => letter + part))).filter(chain => chain.length >= 2).map(chain => {
      const top = at(chain[0]), end = at(chain.at(-1));
      return { chain, arm, along: arm ? 1 : 0, side: 1, length: Math.max(.01, arm ? top.distanceTo(end) : top.y - end.y) };
    });
    pairs.set(arm ? 'arms' : 'legs', pair); legs.push(...pair);
  }
  const ordered = [...pairs.values()].sort((a, b) => b.reduce((sum, leg) => sum + leg.along, 0) / b.length - a.reduce((sum, leg) => sum + leg.along, 0) / a.length);
  for (const [index, pair] of ordered.entries()) {
    const across = leg => at(leg.chain.at(-1)).dot(right);
    pair.sort((a, b) => across(a) - across(b));
    for (const [place, leg] of pair.entries()) { leg.front = index === 0; leg.side = pair.length === 2 ? (place ? 1 : -1) : leg.side; }
  }
  // Only whole pairs are moved: a creature with one leg rigged and its twin left out would limp. A sitting or squat
  // sculpt often has just its front pair, and that is enough, as long as there is a spine and a neck to carry the rest.
  const every = legs.flatMap(leg => leg.chain);
  legs.splice(0, legs.length, ...ordered.filter(pair => pair.length === 2 && pair.every(leg => leg.chain.length >= 2)).flat());
  // On a flyer a pair that reaches out to the sides is a pair of wings; a pair that hangs down is its legs.
  const flyer = model.userData.kind === 'avian', wings = [];
  if (flyer) for (const leg of [...legs]) {
    const top = at(leg.chain[0]), end = at(leg.chain.at(-1));
    if (Math.abs(end.clone().sub(top).dot(right)) > Math.abs(end.y - top.y) * .8) { wings.push(leg); legs.splice(legs.indexOf(leg), 1); }
  }
  for (const leg of legs) if (flyer) leg.front = false;
  if (!spine.length || !(flyer ? wings.length || neck.length : legs.length && neck.length)) return null;
  const sorted = new Set([...spine, ...neck, ...tail, ...every]);
  // Ears, tufts, horns: whatever hangs off the head or body and is none of the above.
  const under = (bone, pattern) => { for (let above = bone.parent; above && above !== model; above = above.parent) if (pattern.test(above.name)) return true; return false; };
  const loose = bones.filter(bone => !sorted.has(bone) && /bone_\d+$/.test(bone.name) && under(bone,/Head_\d+$/) && !under(bone,/Limb_\d+$/) && !bone.children.some(child => sorted.has(child)));
  // A walker with wings on its back (marked in the file): each wing is an arm of unnamed joints off the spine that ends
  // in a hand of fingers with the membrane between them. Shoulder and elbow raise and sweep the wing, the fingers open it.
  const mantle = [];
  if (model.userData.wings && !flyer) for (const root of bones) {
    if (!/^bone_\d+$/.test(root.name) || !spine.includes(root.parent)) continue;
    const below = []; root.traverse(bone => { if (bone !== root) below.push(bone); });
    if (below.length < 4 || below.some(bone => sorted.has(bone))) continue;
    const arm = [root];
    while (arm.at(-1).children.length === 1) arm.push(arm.at(-1).children[0]);
    const fingers = arm.at(-1).children.filter(bone => bone.isBone).sort((x, y) => at(y.children[0] ?? y).z - at(x.children[0] ?? x).z);
    if (arm.length < 2 || fingers.length < 2) continue;
    mantle.push({ arm, fingers, side: Math.sign(at(arm.at(-1)).dot(right)) || 1 });
  }
  const entrance = mantle.length ? entryProfiles[id] : null;
  // Its feet, and how high each one's last joint rides when it stands, so a heavy move can be kept on top of the ground.
  const spot = new T.Vector3(), soles = legs.filter(leg=>!leg.arm && !flyer).map(leg=>leg.chain.at(-1));
  const height = bone => model.worldToLocal(bone.getWorldPosition(spot)).y;
  model.updateWorldMatrix(true, true);
  const standing = soles.map(height);
  const rest = new Map(bones.map(bone => [bone, { q: bone.quaternion.clone(), w: bone.getWorldQuaternion(new T.Quaternion()) }]));

  const now = new T.Box3().setFromObject(model);
  const fit = new T.Group();
  fit.add(model);
  const size = model.userData.height / (now.max.y - now.min.y);
  fit.scale.setScalar(size);
  const centre = now.getCenter(new T.Vector3());
  model.position.set(-centre.x, -now.min.y, -centre.z);
  const ground = model.position.y;
  const root = new T.Group(), tip = new T.Group();
  tip.add(fit); root.add(tip);

  const { scale = 1.05, pace = 1, hover = 0 } = fighters[id];
  const spin = new T.Quaternion(), inverse = new T.Quaternion(), pitched = new Map();
  // Turn a bone about an axis of the creature (not of the bone), on top of what it already has this frame.
  const turn = (bone, axis, angle) => {
    if (!bone || !angle) return;
    const { w } = rest.get(bone);
    spin.setFromAxisAngle(axis, angle);
    bone.quaternion.multiply(inverse.copy(w).invert()).multiply(spin).multiply(w);
  };
  const pitch = (bone, angle) => { if (bone) { turn(bone, right, angle); pitched.set(bone, (pitched.get(bone) ?? 0) + angle); } };
  const carried = bone => { let sum = 0; for (let above = bone.parent; above && above !== model; above = above.parent) sum += pitched.get(above) ?? 0; return sum; };
  const seed = [...id].reduce((sum, letter) => sum + letter.charCodeAt(0), 0);

  return {
    root, scale, full: true, bones: true,
    // Limb numbers vary between Tripo rigs. Use the same anatomical front
    // pair as the animation, excluding wings and walking-only hind feet.
    strikingPaws: legs.filter(leg=>leg.front).map(leg=>leg.chain.at(-1)),
    // The open jaws and the way they point, in the world, for a breath to pour from. Read after the pose is set.
    mouth: muzzles[id] && neck.length ? (at, toward) => {
      const head = neck.at(-1); head.updateWorldMatrix(true, false);
      head.localToWorld(at.fromArray(muzzles[id])); toward.setFromMatrixPosition(head.matrixWorld);
      toward.subVectors(at, toward).normalize(); return at;
    } : null,
    parts: { spine, neck, tail, legs, wings, mantle },
    // How far the muzzle reaches ahead of where the creature stands, so an attacker stops before it runs its target through.
    nose: (now.max.z - now.min.z) * .5 * size,
    about: { forward: fwd.toArray().map(n => +n.toFixed(2)), legs: legs.map(leg => (leg.front ? 'F' : 'H')+(leg.side < 0 ? 'L' : 'R')+leg.chain.length+':'+leg.length.toFixed(2)), spine: spine.length, neck: neck.length, tail: tail.length, loose: loose.length, size: +size.toFixed(3) },
    pose({ t, action, progress: p = 0, charged, recoil = 0, look = 0, tilt = 0, style = null, hand = 1, power = .4, facing = 1 }) {
      for (const [bone, { q }] of rest) bone.quaternion.copy(q);
      pitched.clear();
      const keyed = action === 'attack' ? signature[id] ?? moves[style] ?? moves.core : null;
      const phrase = keyed && score[id] ? gestureAt(score[id],p) : null;
      const k = (name, when = p) => (keyed?.[name]?.(when) ?? 0)+(phrase?.[name] ?? 0);
      const strike = action === 'attack' ? strikeSnap(p) : 0;
      const flare = action === 'wake' ? pulse(p, .57, .45) : 0;
      const step = action === 'enter' ? Math.sin(Math.PI * p) : 0;
      const fall = action === 'fall' ? p : 0;
      const stagger = fall ? Math.sin(Math.PI * Math.min(1, p * 1.7)) : 0;
      const hit = action === 'hit' ? struck(p) * (.75 + .9 * power) : recoil;
      const cheer = cheerWeight(id,action,p);
      const breathe = Math.sin(t * 2.7 * pace), shift = Math.sin(t * .83 + seed);
      const shake = k('shake') * Math.sin(p * 190);
      const run = k('run') + step, gait = action === 'attack' ? p * 58 : p * 24 * pace;
      const still = action === 'idle' ? 1 : 0;
      // A staged walk out of the card (crouch, bank, stamping beat, wings opening), where the legend has one.
      const arrival = entrance && step ? entrancePose(entrance, p, facing) : null;

      // The body: how high it rides, and how the spine arches and turns.
      // A body with legs the skeleton cannot fold stays up: it would only sink into the ground if it ducked.
      const duck = flyer ? 1 : legs.length < 4 ? .15 : 1;
      const aloft = flyer ? (hover + Math.sin(t * 2.1 * pace) * .035) * (1 - fall) : 0;
      const lift = aloft + Math.max(0, k('y')) + Math.min(0, k('y')) * duck + flare * .1 - fall * .3 - hit * .03 * duck + cheer * .04 + run * Math.abs(Math.sin(gait)) * .03 + breathe * .006;
      const crouch = flyer ? 0 : (Math.max(0, -k('y')) + hit * .06) * duck + fall * .25 + still * (.012 + .008 * breathe) * duck + (arrival?.fold ?? 0) * .4;
      model.position.y = ground + lift / size;
      const arch = k('bx') - flare * .14 - hit * .22 - stagger * .28 - cheer * .34 + run * Math.sin(gait * 2) * .07 + shake * .012 + (arrival?.fold ?? 0) * .8;
      const twist = hand * k('by') + still * shift * .03 + (arrival?.turn ?? 0) * .41;
      pitch(spine[0], arch * .55); pitch(spine[1] ?? spine[0], arch * .45 + breathe * .012);
      turn(spine[0], up, twist * .4); turn(spine[1] ?? spine[0], up, twist * .6);
      turn(spine[0], fwd, hand * hit * .1 + still * shift * .015);

      // The neck shares the head's movement out over its joints and keeps the head from following the body blindly.
      const nod = k('hx') - flare * .19 - hit * .36 + fall * .5 - cheer * .2 - arch * .45 + breathe * .015 - (arrival?.head ?? 0);
      const turnHead = hand * k('hy') + look + shake * .05 - hand * hit * .12 + still * Math.sin(t * 1.41 * pace) * .05 - (arrival?.turn ?? 0) * .34;
      for (const [index, bone] of neck.entries()) {
        const share = 1 / neck.length, late = k('hx', p - .02 * index) - k('hx');
        pitch(bone, (nod + late) * share); turn(bone, up, turnHead * share);
        if (index === neck.length - 1) turn(bone, fwd, tilt + hit * .14);
      }

      // Legs: swing from the shoulder or hip, fold at the joints below, and stay under the body when it tips.
      for (const leg of legs) {
        const { chain, side, front, length } = leg;
        const leads = (side < 0) === (hand === 1);
        const beat = gait + (front ? 0 : Math.PI * .6) + (side < 0 ? 0 : Math.PI);
        const gallop = run * Math.sin(beat) * .5, tuck = run * Math.max(0, Math.cos(beat)) * .5;
        const arm = front ? k(leads ? 'fa' : 'fb') : 0, kick = front ? 0 : k('hd');
        // An arm is free of the ground, so it swings wider than a foreleg, throws the blow itself, and goes up in triumph.
        const swing = leg.arm ? arm * 1.5 + gallop * .8 - strike * (leads ? 1.25 : .3) - cheer * 2.3 + hit * .5 + fall * .5
          : front ? arm * .8 + gallop - cheer * .9 + hit * .2 + fall * .3 : kick * .85 - gallop + hit * .1 - fall * .25;
        // When a winged walker throws its chest down, its forelegs fold under it instead of going through the ground.
        const dive = mantle.length && front ? Math.max(0, Math.sin(arch)) * Math.max(0, leg.along) * size * 2.6 : 0;
        const depth = leg.arm ? 0 : Math.min(.92, (crouch + dive) / (1.15 * length * size));
        const fold = Math.acos(1 - depth) * .9 + tuck * (leg.arm ? .5 : 1) + fall * .7 + (leg.arm ? Math.max(0, arm) * 1.1 + cheer * .25 - strike * .3 : front ? Math.max(0, arm) * .55 + cheer * .5 : Math.max(0, -kick) * .5)
          + (still && leg === legs[seed % Math.max(1, legs.length)] ? Math.max(0, Math.sin(t * .31 + seed) - .93) * 5 : 0);
        const zig = front ? 1 : -1;
        pitch(chain[0], swing - carried(chain[0]) * .88 + zig * fold * .5);
        turn(chain[0], fwd, -side * (k('fs') * (front ? .32 : .08) + flare * .12 + fall * .3 + hit * .1));
        if (chain.length > 2) { pitch(chain[1], -zig * fold); pitch(chain[2], zig * fold * .5 - (front ? arm * .15 : 0)); }
        else if (chain[1]) pitch(chain[1], -zig * fold * .7);
      }

      // Wings beat all the time a flyer is aloft: the stroke runs out along the wing joint after joint, so the tip trails
      // the shoulder. They sweep back before a blow and snap forward with it, spread high in triumph, and fold when it falls.
      for (const wing of wings) {
        const { chain, side } = wing, joints = Math.min(chain.length, 4);
        const rate = 6.4 * pace * (1 + run * .6 + cheer * .5), reach = k('fa') * .5 - strike * .55 + hit * .35;
        for (let index = 0; index < joints; index++) {
          const share = index === 0 ? .5 : .5 / (joints - 1);
          const beat = Math.sin(t * rate - index * .55) * (.42 + run * .2 + cheer * .25) * (1 - fall);
          turn(chain[index], fwd, side * ((beat + cheer * .5 - fall * 1.1 - hit * .3) * share));
          turn(chain[index], up, side * reach * share);
        }
      }

      // Wings on a walker's back are never still: they breathe with it and now and then shake out. They rise and open as it
      // gathers itself, beat down and forward with the blow, flare wide when it wakes, are thrown back by a hit, and sink
      // folded when it falls. The fingers trail the arm, so the membrane arrives a moment after the shoulder.
      for (const { arm, fingers, side } of mantle) {
        const sway = Math.sin(t * 1.7 * pace + side * .3), rustle = Math.max(0, Math.sin(t * .43 + seed + side) - .9) * 10 * Math.sin(t * 17);
        const gather = when => Math.max(0, k('fs', when)) + Math.max(0, -k('fa', when)) * .35, open = arrival?.open ?? 0;
        const blow = action === 'attack' ? strikeSnap(p) : 0, late = action === 'attack' ? strikeSnap(p - .05) : 0;
        const raise = sway * .06 + rustle * .04 + gather(p) * .4 - blow * .55 + flare * .4 - hit * .2 - fall * .8 + cheer * (.3 + .12 * Math.sin(t * 11)) + open * .3 + (arrival?.rhythm ?? 0) * .16 + run * Math.sin(gait) * .08;
        const sweep = gather(p) * .22 - blow * .4 + hit * .42 + fall * .3 - flare * .1 - open * .12 + still * shift * .03;
        const spread = Math.sin(t * 1.7 * pace + side * .3 - .7) * .09 + rustle * .06 + gather(p - .04) * .32 + late * .3 + flare * .5 - hit * .12 - fall * .6 + cheer * .3 + open * .3;
        turn(arm[0], fwd, side * raise * .6); turn(arm[1], fwd, side * raise * .4); turn(arm[0], up, side * sweep);
        for (const [index, finger] of fingers.entries()) turn(finger, fwd, side * spread * (.75 + .25 * index / (fingers.length - 1)));
      }

      // The tail follows the body a moment late, joint after joint, and wags when it is pleased.
      for (const [index, bone] of tail.entries()) {
        const late = p - .03 * (index + 1), reach = (index + 1) / tail.length;
        turn(bone, up, Math.sin(t * (3.2 + cheer * 9) * pace - index * .62) * (.07 + cheer * .22 + still * .03) + hand * k('ty', late) * (.25 + reach * .3) - twist * .3 + shake * .05 + (arrival?.rhythm ?? 0) * .12 * reach);
        pitch(bone, k('tx', late) * .35 + hit * .14 * reach - fall * .2 - arch * .25 * (index === 0 ? 1 : 0) + breathe * .012);
      }
      // Ears and tufts lag behind every sudden movement.
      for (const [index, bone] of loose.entries()) {
        const flick = Math.max(0, Math.sin(t * .9 + index * 2.3 + seed) - .96) * 9;
        pitch(bone, hit * .45 + strike * .28 - cheer * .2 + flick * .25 + Math.sin(t * 2.1 + index) * .02);
      }

      if (soles.length && !fall && (mantle.length || action==='attack' || action==='hit')) {
        model.updateWorldMatrix(true, true);
        let under = 0;
        for (const [index, bone] of soles.entries()) under = Math.max(under, standing[index] - height(bone) - lift / size);
        model.position.y += under;
      }
      tip.rotation.z = fall * .76;
      heat.value = .29 + flare * 1.12 + strike * .35 + Number(charged) * .17 + cheer * .25;
      for (const material of materials.values()) material.emissiveIntensity = .015 + flare * .15 + strike * .033 + Number(charged) * .026;
    },
  };
}

function stoneShellRig(root, threshold, shell, head, fore, paws, hind, heat) {
  const restY = shell.position.y;
  return {
    root, threshold,
    scale: 1.15,
    pose({t,action,progress:p,recoil=0}) {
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
      head.rotation.set(wind*.15-charge*.12-glow*.21-cheerWeight('skifer',action,p)*.33,Math.sin(t*1.5)*.045,0);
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
    pose({t,action,progress:p,recoil=0,facing}) {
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
    pose({ t, action, progress:p, facing, recoil=0, charged, look=0, tilt=0, style=null, hand=facing, power=.4 }) {
      const keyed = action === 'attack' ? moves[style] ?? moves[profile] ?? moves.core : null;
      const phrase = keyed && score[id] ? gestureAt(score[id],p) : null;
      const k = name => (keyed?.[name]?.(p) ?? 0)+(phrase?.[name] ?? 0);
      // The keyed move carries the whole attack; the old wind-up and snap only remain for the glow.
      const strike = action === 'attack' ? strikeSnap(p) : 0;
      const flare = action === 'wake' ? pulse(p,.57,.45) : 0;
      const step = action === 'enter' ? Math.sin(Math.PI*p) : 0;
      const arrival = step && entrance ? entrancePose(entrance,p,facing) : null;
      const fall = action === 'fall' ? p : 0;
      const stagger = fall ? Math.sin(Math.PI*Math.min(1,p*1.7)) : 0;
      const hit = action === 'hit' ? struck(p)*(.75+.9*power) : recoil;
      const cheer = cheerWeight(id,action,p);
      const breath = Math.sin(t*2.7*pace);
      const shake = k('shake')*Math.sin(p*190);
      const run = k('run');
      heat.value = .29+flare*1.12+strike*.35+Number(charged)*.17+cheer*.25;
      const bounce = hover ? (hover+breath*.033)*(1-fall) : Math.abs(Math.sin(p*22*pace))*step*.064;
      body.position.y = restY+bounce+breath*.011-(arrival?.fold ?? 0)*.62+k('y')+flare*.12-fall*.38-hit*.03
        +run*Math.abs(Math.sin(p*58))*.035+shake*.006;
      body.rotation.set(k('bx')-flare*.14-hit*.24-stagger*.3-cheer*.2+(arrival?.fold ?? 0)*1.24+shake*.012,
        hand*k('by')+(arrival?.turn ?? 0)*.41+facing*hit*.12,
        facing*(breath*.022+strike*(profile==='roll' ? .49 : 0))+fall*.76+(arrival?.rhythm ?? 0)*.12+hand*hit*.1);
      head.rotation.set(k('hx')-flare*.19-hit*.34+fall*.5-cheer*.28-(arrival?.head ?? 0),
        Math.sin(t*1.41*pace)*.046*(keyed ? 0 : 1)+hand*k('hy')-facing*hit*.14-(arrival?.turn ?? 0)*.34+look+shake*.05,hit*.16+tilt);
      for (let i=0;i<2;i++) {
        const side = i===0 ? -1 : 1;
        const gait = arrival ? arrival.rhythm*side : Math.sin(p*24*pace+i*Math.PI)*step;
        const flap = Math.sin(t*5.7*pace+side*.4)*(hover ? .14 : .052)*(keyed ? .4 : 1);
        const opening = (arrival?.open ?? 0) + (id==='pyrrit' ? flare*1.35 : 0);
        const leads = (i===0) === (hand===1);
        const arm = k(leads ? 'fa' : 'fb'), gallop = run*Math.sin(p*58+i*Math.PI)*.5;
        if (isWinged) {
          const spread = opening * (entrance?.motion === 'roll' ? -.59 : .34 + gait*.74);
          fore[i].rotation.set(arm*.25-opening*.17+fall*.2,
            side*(opening*.30-arm*.12),side*(flap+spread+k('fs')-arm*.3+flare*.46+hit*.4+fall*.5+cheer*.8));
        } else {
          const lead = (i===0) === (facing===1) ? 1 : .40;
          fore[i].rotation.set(-gait*.54-opening*.78*lead+arm+gallop-flare*.37+fall*.4-cheer*1.1+hit*.25,
            side*(opening*.26-arm*.14),side*(opening*.34+k('fs')*.6+flare*.40+hit*.32+fall*.45+cheer*.3));
          fore[i].rotation.x *= limb;   // short or thick legs swing less, or the skin stretches
        }
        hind[i].rotation.set(gait*.38+k('hd')-gallop*.8-fall*.3+hit*.12,0,side*(.04+flare*.12+fall*.2));
      }
      if (mantle) mantle.rotation.set(breath*.055+k('mn')+hit*.25+(arrival?.open ?? 0)*.28,
        hand*k('by')*-.5+(arrival?.turn ?? 0)*.61,flare*.18);
      for (const [i,joint] of tail.entries()) {
        joint.rotation.y = Math.sin(t*(3.24+cheer*9)*pace-i*.61)*(.10+cheer*.2)+hand*k('ty')*(.5+i*.25)+shake*.1+(arrival?.rhythm ?? 0)*.36*(i+1)/3;
        joint.rotation.x = breath*.043+flare*.14+k('tx')+hit*.2-fall*.3;
      }
      for (const material of artMaterials) material.emissiveIntensity = .015+flare*.15+strike*.033+Number(charged)*.026;
    },
  };
}
