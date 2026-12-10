import * as T from '../showcase/vendor/three/build/three.module.min.js';
import { EffectComposer } from '../showcase/vendor/three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from '../showcase/vendor/three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from '../showcase/vendor/three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from '../showcase/vendor/three/addons/postprocessing/OutputPass.js';
import { overview as arenaOverview } from './arena-overview.mjs';
import { buildLegendModel, legendReady, loadLegendModels, restLegends } from './legend-models.mjs';
import { handheld } from './device.mjs';
import { fighters } from './roster-moves.mjs';
let warming = null, boardUp;
// Creatures wait for the board: on a slow connection the first picture must not share the line with them.
const boardReady = new Promise(done => { boardUp = done; });
setTimeout(() => boardUp(),15000);
import './live-card.mjs';
import { entryProfiles } from './card-entrances.mjs';
import { placementFields } from './placement-fields.mjs';
import { approachAnchor, bankColor, buildMatchTerrain, places, cutStone, glowSprite, haloTexture, laneCenters, loadTripoTerrain, mesh, polygon, seat, shadowTexture, v } from './match-terrain.mjs';

const stage = document.getElementById('arenaStage');
const canvas = document.getElementById('arenaCanvas');
const status = document.getElementById('boardStatus');
const handPanel = document.querySelector('.player-panel');
const orbitButton = document.getElementById('orbitCamera');
const angleLabel = document.getElementById('cameraAngle');
const { cards, factions } = window.Animyth;
const { t, move, card: cardText } = window.AnimythLocale;
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const hasRig = legendReady;
const unitColor = id => fighters[id]?.hue ?? factions[cards[id].faction].color;
const clamp = x => T.MathUtils.clamp(x, 0, 1);
const smooth = x => T.MathUtils.smootherstep(clamp(x), 0, 1);
// The arena runs on its own clock so battles can be sped up and frozen for a few frames on impact.
const realNow = () => performance.now() / 1000;
let speed = 1.25, clock = realNow(), lastReal = clock, frozenUntil = 0, slowUntil = 0, slowFactor = 1;
let manual = false;
function now() {
  if (manual) return clock;
  const real = realNow();
  if (real >= frozenUntil) clock += (real - lastReal) * speed * (real < slowUntil ? slowFactor : 1);
  lastReal = real;
  return clock;
}
function hitStop(seconds) {
  if (!reduce.matches) frozenUntil = Math.max(frozenUntil,realNow() + seconds);
}
function slowMo(seconds, factor = .3) {
  if (reduce.matches) return;
  slowUntil = realNow() + seconds;
  slowFactor = factor;
}
// On slower machines the effects thin out so the frame rate holds.
let lite = handheld || (navigator.deviceMemory ?? 8) <= 4 || (navigator.hardwareConcurrency ?? 8) <= 4;
let slowFrames = 0, lastFrame = 0;
const few = count => lite ? Math.ceil(count*.5) : count;
// Camera trauma: each blow adds some, it drains over time, and the shake grows with its square.
let trauma = 0, punch = 0, lastShake = realNow();
let dimUntil = 0;
function jolt(amount, zoom = amount * .6) {
  if (reduce.matches) return;
  trauma = Math.min(1, trauma + amount);
  punch = Math.min(1, punch + zoom);
}
const clockStart = now();
const phaseFallback = { reveal: 580, awaken: 820, call: 2300, clash: 820, score: 510 };
const callHues = { guard: '#ffd76a', twin: '#ff9a4d', restore: '#7dffa8', gale: '#9fd8ff' };
const phaseHero = { reveal: 1850, awaken: 1480, call: 2300, clash: 1340, score: 510 };
let lastRound = false;
const signaturePairs = [['ombi','tuffel'],['skifer','mossum']];
const signaturePair = hit => hit && signaturePairs.find(pair => pair.every(id => hit.ids.includes(id)));

function cardArrivals(phase) {
  let offset = 0;
  const entering = phase.events.filter(event => event.type === 'play' && Object.hasOwn(entryProfiles,event.id) && hasRig(event.id));
  return entering.map(event => {
    const current = offset;
    // With several cards in one round the entrances overlap, so the reveal stays short.
    offset += entering.length > 2 ? 1.15 : entryProfiles[event.id].seconds - .15;
    return { event, offset:current };
  });
}

const angles = [
  { yaw:.88, label:'sideAngle' },
  { yaw:2.08, label:'rearAngle' },
  { yaw:3.47, label:'backAngle' },
  { yaw:4.96, label:'otherAngle' },
];
const sculptedActors = new Map();
const portraits = new Map();
const sealedCards = new Map();
const pieces = new Map();
const visuals = [];
const scene = new T.Scene();
const dropFields = placementFields(scene);
const camera = new T.PerspectiveCamera(42,1,.12,100);
const portraitKey = new T.SpotLight(0xffe6c6,0,12.0,.62,.75,2);
const portraitRim = new T.SpotLight(0xb9c8df,0,12.0,.73,.77,2);
// The sun stands in the west. A close-up shot from the east looks at the shadow side of everything, so a soft light
// from behind the camera comes up with the shot, as much as the camera has turned away from the sun.
const shotFill = new T.DirectionalLight(0xffe9cf,0);
scene.add(portraitKey,portraitKey.target,portraitRim,portraitRim.target,shotFill,shotFill.target);
const helper = v(0, 0, 0);
const center = v(0, 0, 0);
const glow = haloTexture();
const shade = shadowTexture();
const shadowMaterial = new T.MeshBasicMaterial({ map: shade, transparent: true, opacity: .73, depthWrite: false });
const brass = new T.MeshStandardMaterial({ color: 0x85694d, metalness: .69, roughness: .48 });
const backdrop = new T.MeshStandardMaterial({ color: 0x2d2828, metalness: .2, roughness: .78 });
const portalBack = cutStone(polygon(.68,.095,6), .076, .035);
const slabs = cutStone([[-.21,-.19],[.15,-.21],[.23,-.09],[.19,.18],[-.16,.19],[-.24,.11]], .71, .052);
const debrisGeometry = new T.IcosahedronGeometry(.10,0);
const debrisMaterial = new T.MeshStandardMaterial({ color:0x647681, roughness:.88, metalness:.16 });
const rippleGeometry = new T.RingGeometry(.69,1,80);
const sparksMaterial = new T.PointsMaterial({ size: .10, map: glow, transparent: true, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false });
let renderer;
let composer;
let terrain, wantedPlace;
let overlay = [];
let lastPhase;
let planPreview;
let latest;
let width = 1, height = 1, dockTop = 1;
const overviewYaw = arenaOverview.yaw;
let focus = 0, yaw = overviewYaw, aim = arenaOverview.lookDepth, shot = 0;
let cinematic = null, featuredSide = null;
let driven = 0;
let frame = 0;
let time = clockStart;
let restored = false;
let orbit = -1;
let orbitYaw = 0;
let preferredLane = 0;
let drag = null;

function featured(phase) {
  return phase?.events.some(event => event.id && hasRig(event.id) || event.ids?.some(hasRig)) ?? false;
}

function duration(phase) {
  if (reduce.matches) return 80;
  // Freezes and slow motion stop the arena clock, so they are added in real time.
  const held = pairedClashes(phase).reduce((sum,hit) => sum+(hit.fallen.some(Boolean) ? 620 : 0)+hit.damage.filter(Boolean).length*150,0);
  return baseDuration(phase) / speed + held + (phase.name === 'clash' ? phase.events.length * 60 : 0);
}

function baseDuration(phase) {
  const duels = pairedClashes(phase);
  if (duels.length) return (duels.reduce((sum,hit) => sum+duelPlan(hit).length,0) + .55*authored)*1000;
  if (phase.name === 'reveal') {
    const last = cardArrivals(phase).at(-1);
    if (last) return (last.offset + entryProfiles[last.event.id].seconds + .23) * 1000;
  }
  return (featured(phase) ? phaseHero : phaseFallback)[phase.name];
}

function pairedClashes(phase) {
  if (phase.name !== 'clash') return [];
  function priority(hit) {
    const signature = signaturePairs.indexOf(signaturePair(hit));
    if (signature >= 0) return signature;
    return hit.lane===preferredLane ? 2 : 3;
  }
  return phase.events.filter(hit => hit.ids.every(hasRig) && hit.damage.some(Boolean))
    .sort((a,b)=>priority(a)-priority(b));
}

function currentDuel() {
  if (!cinematic || time>=cinematic.until || reduce.matches) return null;
  return cinematic.duels.findLast(item => time>=item.start);
}

function announceClash(hit) {
  const key = 'clash-'+(signaturePair(hit) ?? hit.ids).join('-');
  if (stage.dataset.shot === key) return;
  stage.dataset.shot = key;
  phaseLabel(hit.ids.filter(hasRig).map(id => move(id,'strike')).join(' · '));
}

function frontFighter(side,lane) {
  return [...pieces.values()].find(piece => piece.side===side && piece.lane===lane && piece.row===0);
}

function currentPair() {
  const preferred = frontFighter(0,preferredLane);
  const candidates = [preferred, ...pieces.values()];
  for (const piece of candidates) {
    if (!piece?.rig || piece.side!==0 || piece.row!==0) continue;
    const opposing = frontFighter(1,piece.lane);
    if (opposing?.rig) return [piece,opposing];
  }
  return null;
}

function preferLane(lane) {
  if (lane === preferredLane) return;
  preferredLane = lane;
  resetOrbit();
}

function resetOrbit() {
  orbit = -1;
  orbitYaw = 0;
  drag = null;
  stage.removeAttribute('data-orbit');
  orbitButton.setAttribute('aria-pressed','false');
  angleLabel.textContent = '';
}

orbitButton.addEventListener('click',()=>{
  if (!currentPair()) return;
  orbit += 1;
  if (orbit >= angles.length) {
    resetOrbit();
    return;
  }
  stage.dataset.orbit = String(orbit+1);
  orbitYaw = angles[orbit].yaw;
  orbitButton.setAttribute('aria-pressed','true');
  const names = new Intl.ListFormat(document.documentElement.lang).format(currentPair().map(piece => cards[piece.id].name));
  angleLabel.textContent = t(angles[orbit].label) + ' · ' + names;
});

stage.addEventListener('pointerdown',event=>{
  if (orbit<0 || event.button!==0 || event.target.closest('button')) return;
  drag = { pointer:event.pointerId, x:event.clientX };
  stage.setPointerCapture(event.pointerId);
});
stage.addEventListener('pointermove',event=>{
  if (drag?.pointer !== event.pointerId) return;
  const delta = event.clientX-drag.x;
  if (delta===0) return;
  orbitYaw -= delta*.014;
  drag.x = event.clientX;
  angleLabel.textContent = t('freeAngle');
});
stage.addEventListener('lostpointercapture',()=>{ drag = null; });

function phaseLabel(message) {
  document.getElementById('cinemaLabel').textContent = message;
  stage.classList.toggle('cinematic',Boolean(message));
}

function playPhaseAudio(phase) {
  if (!renderer || restored || !featured(phase) || phase.name === 'score') return false;
  const events = phase.events.filter(event => !hasRig(event.id) && !event.ids?.some(hasRig));
  window.Animyth.soundscape?.play({ name: phase.name, events });
  return true;
}

function loadImage(filename) {
  return new Promise(resolve => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    image.src = 'assets/' + filename;
  });
}

function cardTexture(id) {
  if (portraits.has(id)) return portraits.get(id);
  const card = cards[id];
  const canvas = document.createElement('canvas');
  canvas.width = 528;
  canvas.height = 792;
  const ctx = canvas.getContext('2d');
  ctx.scale(1.5,1.5);
  ctx.fillStyle = '#171616';
  ctx.fillRect(0,0,352,528);
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  portraits.set(id, map);
  const hue = factions[card.faction].color;
  const frame = loadImage(card.faction === 'ember' ? 'duel-frame-ombi.webp' : 'duel-frame-tuffel.webp');
  Promise.all([frame,loadImage(card.art)]).then(([edge, art]) => {
    if (edge) ctx.drawImage(edge,0,0,352,528);
    else {
      ctx.fillStyle = '#332d28';
      ctx.fillRect(5,5,342,518);
      ctx.strokeStyle = hue;
      ctx.lineWidth = 2.8;
      ctx.strokeRect(10,10,332,508);
      ctx.strokeStyle = '#171614';
      ctx.strokeRect(17,17,318,493);
    }
    ctx.save();
    const cut = [23,78,306,293];
    ctx.beginPath();
    ctx.moveTo(40,78); ctx.lineTo(312,78); ctx.lineTo(329,94); ctx.lineTo(329,350);
    ctx.lineTo(312,367); ctx.lineTo(40,367); ctx.lineTo(23,350); ctx.lineTo(23,96);
    ctx.closePath();
    ctx.clip();
    if (art) {
      const { x, y, zoom } = card.portrait;
      const aspect = cut[2] / cut[3];
      const sampleWidth = Math.min(art.width, art.height * aspect) / zoom;
      const sampleHeight = sampleWidth / aspect;
      ctx.drawImage(art,(art.width-sampleWidth)*x,(art.height-sampleHeight)*y,sampleWidth,sampleHeight,...cut);
    }
    const tint = ctx.createLinearGradient(0,76,0,373);
    tint.addColorStop(0,'#1a131145');
    tint.addColorStop(.21,'#06050400');
    tint.addColorStop(.82,'#06050400');
    tint.addColorStop(1,'#0e0a09b8');
    ctx.fillStyle = tint;
    ctx.fillRect(...cut);
    ctx.restore();
    const medallion = (x,y,w,h,corner) => {
      ctx.beginPath();
      ctx.moveTo(x+corner,y); ctx.lineTo(x+w-corner,y); ctx.lineTo(x+w,y+corner);
      ctx.lineTo(x+w,y+h-corner); ctx.lineTo(x+w-corner,y+h); ctx.lineTo(x+corner,y+h);
      ctx.lineTo(x,y+h-corner); ctx.lineTo(x,y+corner); ctx.closePath();
      ctx.fillStyle = '#241e1b';
      ctx.strokeStyle = '#a38063';
      ctx.lineWidth = 1.7;
      ctx.fill();
      ctx.stroke();
    };
    medallion(26,21,49,48,8);
    medallion(271,412,49,68,8);
    ctx.fillStyle = '#f3e5d0';
    ctx.font = 'bold 41px Georgia';
    ctx.textAlign = 'center';
    ctx.fillText(card.cost,50,59);
    ctx.fillText(card.power,296,461);
    ctx.textAlign = 'left';
    ctx.font = 'bold 34px Georgia';
    ctx.fillText(card.name.toUpperCase(),85,57,222);
    ctx.fillStyle = hue;
    ctx.font = 'bold 13px system-ui';
    ctx.fillText(factions[card.faction].name.toUpperCase(),41,410);
    ctx.fillStyle = '#f3e5d0';
    ctx.font = 'bold 24px Georgia';
    const ability = cardText(id).ability;
    ctx.fillText((ability?.name ?? t('baseCard')).toLocaleUpperCase(document.documentElement.lang),40,441,221);
    if (ability) {
      ctx.font = '14px Georgia';
      const words = ability.text.split(' ');
      let line = '', y = 461;
      for (const word of words) {
        if (ctx.measureText(line + ' ' + word).width > 220) {
          ctx.fillText(line,40,y);
          line = '';
          y += 16;
        }
        line = line ? line + ' ' + word : word;
      }
      if (line && y < 514) ctx.fillText(line,40,y);
    }
    map.needsUpdate = true;
  });
  return map;
}

const frontGeometry = new T.PlaneGeometry(1.37,2.06);
const rearGeometry = new T.BoxGeometry(1.38,2.08,.12);
const thinTrim = new T.BoxGeometry(1.405,2.102,.045);
function gateMaterial(material, hue, pattern) {
  const opening = { value:0 };
  const flow = { value:0 };
  material.onBeforeCompile = shader => {
    shader.uniforms.gateOpening = opening;
    shader.uniforms.gateFlow = flow;
    shader.uniforms.gateColor = { value:new T.Color(hue) };
    shader.uniforms.gatePattern = { value:pattern };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>','#include <common>\nvarying vec2 gateUV;')
      .replace('#include <uv_vertex>','#include <uv_vertex>\ngateUV = uv;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>',`#include <common>
varying vec2 gateUV;
uniform float gateOpening;
uniform float gateFlow;
uniform vec3 gateColor;
uniform int gatePattern;`)
      .replace('#include <map_fragment>',`#include <map_fragment>
vec2 well = (gateUV - vec2(.50,.579)) / vec2(.42,.266);
float shape = length(well / vec2(1.0,1.19));
float windowMask = (1.0-smoothstep(.88,1.0,abs(well.x))) * (1.0-smoothstep(.87,1.0,abs(well.y)));
float time = gateFlow;
float rip = abs(well.x + .028 * sin(well.y*17.0 + time*18.0) + .018 * sin(well.y*31.0 - time*11.0));
float radius = gateOpening * .89;
float voidMask = (1.0-smoothstep(radius*.75,radius+.06,shape)) * windowMask * smoothstep(.10,.43,gateOpening);
float seam = exp(-24.0*rip) * exp(-pow(abs(well.y)*1.2,4.0)) * (1.0-smoothstep(.24,.69,gateOpening));
float edge = exp(-22.0*abs(shape-radius+.022*sin(atan(well.y,well.x)*8.0-time*8.0))) * smoothstep(.16,.42,gateOpening);
float filament = .5+.5*sin(shape*52.0-time*13.0 + atan(well.y,well.x)*4.0);
if (gatePattern == 1) {
  vec2 stone = well + vec2(.036*sin(well.y*22.0),.026*sin(well.x*19.0));
  float fracture = min(abs(stone.x+.39*stone.y),min(abs(stone.y-.19-.80*stone.x),abs(stone.y+.32+.41*stone.x)));
  float edges = exp(-48.0*fracture);
  seam = max(seam*.37, edges * smoothstep(.10,.31,gateOpening));
  filament = max(edges*.82, filament*.36);
}
if (gatePattern == 2) {
  vec2 stem = well;
  float branches = abs(stem.x + .26*sin(stem.y*3.4+time*2.7)) - .19 - .10*sin(stem.y*13.5);
  float exposed = smoothstep(-1.0, -.26 + gateOpening, -stem.y);
  float vein = exp(-32.0*abs(branches))*exposed;
  seam = max(seam*.29,vein*.86);
  filament = max(filament*.42,vein);
}
float ray = atan(well.y,well.x);
if (gatePattern == 3) {
  float cinder = .5+.5*sin(well.y*32.0+time*19.0+4.0*sin(well.x*7.0));
  seam = max(seam*.38,pow(cinder,13.0)*exp(-9.0*abs(well.x))*.89);
  filament = max(filament*.42,pow(cinder,10.0));
}
if (gatePattern == 4) {
  float surf = abs(well.y + .27*sin(well.x*4.6-time*6.0) + .24*cos(well.x*3.3+time*5.2));
  seam = max(seam*.16,exp(-22.0*surf)*.83);
  filament = .5+.5*sin(well.y*38.0+sin(well.x*7.0+time*9.0)*3.2);
}
if (gatePattern == 5) {
  float shard = abs(abs(well.x)-.27-.13*sin(well.y*9.0+time*2.7));
  seam = max(seam*.18,exp(-36.0*shard));
  filament = max(filament*.37,pow(.5+.5*sin(ray*4.0+shape*29.0-time*8.0),11.0));
}
if (gatePattern == 6) {
  float swell = abs(sin(log(max(.10,shape))*6.2 + ray*1.9 - time*12.0));
  seam *= .13;
  filament = 1.0-smoothstep(.03,.24,swell);
  edge += exp(-42.0*abs(shape-radius*.66))*.45;
}
if (gatePattern == 7) {
  float starlight = pow(max(0.0,cos(ray*5.0+time*.55)),13.0)*smoothstep(.17,.48,gateOpening);
  seam = max(seam*.2,starlight*.97*(1.0-smoothstep(.48,1.10,shape)));
  filament = max(filament*.21,starlight);
}
if (gatePattern == 8) {
  float wood = abs(well.x + .21*sin(well.y*3.15 + time*.7) + .028*sin(well.y*23.0));
  float root = exp(-37.0*abs(wood - .32 * (1.0-smoothstep(-.35,.5,well.y))));
  seam = max(seam*.08,root*.94);
  filament = root;
}
if (gatePattern == 9) {
  float crossing = min(abs(well.x-well.y*.78+.11*sin(well.y*13.0+time*4.2)),
    abs(well.x+well.y*.61+.09*cos(well.y*15.0-time*5.1)));
  seam = max(seam*.19,exp(-34.0*crossing)*.94);
  filament = max(filament*.27,pow(.5+.5*sin(ray*5.0+shape*13.0-time*8.0),15.0));
}
if (gatePattern == 10) {
  float crown = abs(well.y - .16 - .44*abs(well.x) + .08*sin(well.x*28.0+time*19.0));
  float crack = exp(-28.0*crown);
  seam = max(seam*.45,crack);
  filament = max(pow(.5+.5*sin(well.y*38.0+well.x*12.0-time*21.0),11.0)*.71,crack*.82);
}
vec3 depth = gateColor*(.058+pow(filament,8.0)*.20)+vec3(.014,.019,.027);
diffuseColor.rgb = mix(diffuseColor.rgb,depth,voidMask*.94);
diffuseColor.rgb += (gateColor*(seam*1.6+edge*.69) + vec3(1.,.79,.52)*seam*.38) * windowMask * gateOpening;`);
  };
  material.customProgramCacheKey = () => 'animyth-solid-card-threshold';
  return { opening, flow };
}

function makePortal(id) {
  const group = new T.Group();
  scene.add(group);
  const trim = mesh(group, brass, thinTrim,0,1.076,.023);
  const rear = mesh(group, backdrop, rearGeometry,0,1.072,-.02);
  const frontMat = new T.MeshBasicMaterial({ map: cardTexture(id), toneMapped: false, transparent: true });
  const gate = entryProfiles[id] ? gateMaterial(frontMat,unitColor(id),entryProfiles[id].pattern) : null;
  const front = mesh(group, frontMat, frontGeometry,0,1.075,.061,false);
  front.receiveShadow = false;
  const base = mesh(group, backdrop, portalBack,0,.033,.02);
  const glowFace = glowSprite(glow,unitColor(id),1.82,.14);
  glowFace.position.set(0,1.08,.111);
  glowFace.scale.y = 2.34;
  group.add(glowFace);
  return { group, front, glowFace, rear, trim, base, gate };
}

function acquireRig(id, side) {
  const key = side + '-' + id;
  if (!sculptedActors.has(key)) {
    const rig = buildLegendModel(id);
    scene.add(rig.root);
    sculptedActors.set(key, rig);
  }
  return sculptedActors.get(key);
}

function terrainSeat(side,lane,row) {
  const point=seat(side,lane,row);
  point.y=terrain.heightAt(point.x,point.z)+.018;
  return point;
}

function placementPoint(lane,row) {
  const point = terrainSeat(0,lane,row);
  if (row === 0) {
    point.x += [-.02,.23,-.26][lane];
    point.z -= [.79,.52,.79][lane];
    point.y = terrain.heightAt(point.x,point.z)+.018;
  }
  return point.add(v(0,.064,0));
}

function spawn(id, side) {
  const card = makePortal(id);
  const rig = hasRig(id) ? acquireRig(id, side) : null;
  const contact = new T.Mesh(new T.PlaneGeometry(1.66,1.38), shadowMaterial.clone());
  contact.rotation.x = -Math.PI / 2;
  scene.add(contact);
  return { id, side, card, rig, contact, wanted: v(0,0,0), home: v(0,0,0), current: v(0,0,0), unit: null, motion: null, hit: null };
}

function release(piece) {
  piece.card.group.removeFromParent();
  piece.card.front.material.dispose();
  piece.card.glowFace.material.dispose();
  piece.contact.removeFromParent();
  piece.contact.geometry.dispose();
  piece.contact.material.dispose();
  if (piece.rig) piece.rig.root.visible = false;
  if (piece.rig?.threshold) piece.rig.threshold.constant = 1000;
}

function progress(effect) {
  visuals.push({ start: time, ...effect });
}

function ripple(position, hue, size = 1.4, until = .75) {
  const uniforms = { hue:{value:new T.Color(hue)}, opacity:{value:.67}, age:{value:0} };
  const material = new T.ShaderMaterial({
    uniforms, transparent:true, depthWrite:false, blending:T.AdditiveBlending, side:T.DoubleSide,
    vertexShader:`
      varying vec2 floorUV;
      void main() {
        floorUV = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
      }
    `,
    fragmentShader:`
      uniform vec3 hue;
      uniform float opacity;
      uniform float age;
      varying vec2 floorUV;
      void main() {
        float radius = length(floorUV);
        float angle = atan(floorUV.y, floorUV.x);
        float filament = .884 + sin(11.0*angle+age*.9)*.020 + cos(angle*27.0-age*1.1)*.008;
        float core = exp(-65.0 * abs(radius-filament));
        float glow = exp(-16.0 * abs(radius-filament))*.26;
        float edge = smoothstep(.69,.78,radius)*(1.0-smoothstep(.945,1.0,radius));
        float uneven = .51+.29*sin(angle*7.0-age*3.0)+.20*cos(angle*15.0+age*5.0);
        gl_FragColor = vec4(hue,opacity * (core+glow) * edge * uneven);
      }
    `,
  });
  const object = mesh(scene,material,rippleGeometry,position.x,Math.max(.055,position.y+.041),position.z,false);
  object.receiveShadow = false;
  object.rotation.x = -Math.PI / 2;
  progress({ duration: until, render(p) {
    object.scale.setScalar(.095 + (1 - (1-p)**2.4) * size);
    uniforms.opacity.value = .89 * (1-p)**1.20;
    uniforms.age.value = p;
  }, clear() { object.removeFromParent(); material.dispose(); } });
}

function scatterStone(position) {
  if (reduce.matches) return;
  const material = debrisMaterial.clone();
  material.transparent = true;
  const chips = Array.from({length:9},(_,i)=>{
    const angle = i*2.39;
    const speed = .68 + Math.random()*.83;
    const object = mesh(scene,material,debrisGeometry,position.x,.08,position.z,false);
    object.scale.setScalar(.38+Math.random()*.62);
    return {object,x:Math.cos(angle)*speed,z:Math.sin(angle)*speed,apex:.24+Math.random()*.53};
  });
  progress({ duration:.76, render(p) {
    for (const {object,x,z,apex} of chips) {
      object.position.set(position.x+x*p,.075+Math.max(0,4*p*(.86-p)*apex),position.z+z*p);
      object.rotation.set(p*8+x,p*5+z,p*9);
    }
    material.opacity = Math.min(1,(1-p)*4);
  }, clear() {
    for (const {object} of chips) object.removeFromParent();
    material.dispose();
  } });
}

const flashLights = [0,1].map(() => { const light = new T.PointLight(0xffffff,0,4.2,1.7); scene.add(light); return light; });
// A fallen legend is not gone: its light gathers and flies back to its card at its own end of the bridge.
function homeward(piece, from, hue) {
  const orb = glowSprite(glow,0xffffff,.5,.95), halo = glowSprite(glow,hue,1.1,.6);
  const to = piece.wanted.clone().add(v(0,1.7,piece.side ? -1.6 : 1.6));
  const bend = from.clone().lerp(to,.5).add(v(0,1.5,0));
  scene.add(orb,halo);
  let shed = 0;
  progress({ duration: 1.05*authored, render(p) {
    const k = smooth(p), a = from.clone().lerp(bend,k), b = bend.clone().lerp(to,k);
    orb.position.copy(a.lerp(b,k));
    halo.position.copy(orb.position);
    const swell = Math.sin(clamp(p/.2)*Math.PI/2)*(1-smooth((p-.82)/.18));
    orb.scale.setScalar(.5*swell); halo.scale.setScalar(1.25*swell);
    orb.material.opacity = .95*swell; halo.material.opacity = .55*swell;
    if (p-shed > .07 && p < .9) { shed = p; motes(orb.position.clone(),hue,3,.55,{ spread:.12, rise:.1, gravity:.5, size:.07 }); }
  }, clear() { orb.removeFromParent(); halo.removeFromParent(); orb.material.dispose(); halo.material.dispose();
    burst(to,hue,.8,.3); } });
}
function flash(point, hue, size, seconds) {
  const object = glowSprite(glow,hue,size,.83);
  object.position.copy(point);
  scene.add(object);
  // The lights wait in the scene at zero strength: adding one mid-fight would make every surface rebuild its shader.
  const source = flashLights.reduce((dimmest,light) => light.intensity < dimmest.intensity ? light : dimmest);
  source.color.set(hue);
  source.position.copy(point);
  progress({ duration: seconds, render(p) {
    object.scale.setScalar(size * (.36 + .64 * p));
    object.material.opacity = .74 * (1 - p) ** 2;
    source.intensity = 14 * (1 - p) ** 2;
  }, clear() { object.removeFromParent(); source.intensity = 0; object.material.dispose(); } });
}

function sparks(point, hue, count, reach, seconds) {
  if (reduce.matches) return;
  const velocities = Array.from({ length: count }, () =>
    v((Math.random()-.5)*reach*1.65,.27+Math.random()*reach,(Math.random()-.5)*reach*1.48));
  const attr = new T.BufferAttribute(new Float32Array(count * 3),3);
  const geometry = new T.BufferGeometry().setAttribute('position',attr);
  const material = sparksMaterial.clone();
  material.color.set(hue);
  const object = new T.Points(geometry,material);
  object.frustumCulled = false;
  scene.add(object);
  progress({ duration: seconds, render(p) {
    velocities.forEach((speed,i) => attr.setXYZ(i,point.x+speed.x*p,Math.max(.06,point.y+speed.y*p-1.6*p*p),point.z+speed.z*p));
    attr.needsUpdate = true;
    material.opacity = .94 * (1 - p) ** .8;
  }, clear() { object.removeFromParent(); geometry.dispose(); material.dispose(); } });
}

const leafShape = new T.Shape();
leafShape.moveTo(-.056,0);
leafShape.quadraticCurveTo(-.03,.040,.066,.015);
leafShape.quadraticCurveTo(.019,-.044,-.056,0);
const leafGeo = new T.ShapeGeometry(leafShape,5);
const leafInk = new T.MeshBasicMaterial({ color:0xffffff, side:T.DoubleSide });

function leafBurst(position, spread, golden = false) {
  if (reduce.matches) return;
  const count = 18;
  const leaves = new T.InstancedMesh(leafGeo,leafInk,count);
  const palette = (golden ? [0xffe6a3,0xe89b41,0xe9bf59,0xffdb79] : [0xa1c95d,0xc0ad4a,0x577d39,0xb7d17c]).map(color=>new T.Color(color));
  const flights = Array.from({length:count},(_,i)=> {
    leaves.setColorAt(i,palette[i%palette.length]);
    return T.MathUtils.randFloat(.38,1.10);
  });
  const drift = new T.Object3D();
  leaves.frustumCulled = false;
  scene.add(leaves);
  progress({
    duration:.83,
    render(p) {
      for (let i=0;i<count;i++) {
        const angle = i*2.39996+p*1.6;
        const motion = (1-Math.pow(1-p,2))*flights[i]*spread;
        drift.position.copy(position).add(v(Math.cos(angle)*motion,Math.sin(p*Math.PI)*flights[i]*.52-p*.43,Math.sin(angle)*motion));
        drift.rotation.set(angle+p*4, i+p*8, angle-p*3);
        drift.scale.setScalar((.8+flights[i]*.53)*(1-smooth((p-.64)/.36)));
        drift.updateMatrix();
        leaves.setMatrixAt(i,drift.matrix);
      }
      leaves.instanceMatrix.needsUpdate = true;
    },
    clear() { leaves.removeFromParent(); leaves.dispose(); },
  });
}

function energyRibbon(start,end,hue,rise,width,seconds,bend=0) {
  if (reduce.matches) return;
  const midpoint = start.clone().lerp(end,.49).add(v(bend,rise,0));
  const curve = new T.QuadraticBezierCurve3(start,midpoint,end);
  const material = new T.ShaderMaterial({
    uniforms:{ ink:{value:new T.Color(hue)}, travel:{value:0} },
    transparent:true, depthWrite:false, blending:T.AdditiveBlending, toneMapped:false,
    vertexShader:`
      varying vec2 fiber;
      void main() {
        fiber = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
      }
    `,
    fragmentShader:`
      uniform vec3 ink;
      uniform float travel;
      varying vec2 fiber;
      void main() {
        float head = min(1.07,travel*2.05);
        float tail = smoothstep(head-.61,head-.19,fiber.x);
        float run = 1.0-smoothstep(head-.07,head+.11,fiber.x);
        float band = .51+.49*sin(fiber.y*18.85+fiber.x*23.0);
        gl_FragColor = vec4(ink*(.76+band*.66),tail*run*(1.0-travel)*(.27+band*.68));
      }
    `,
  });
  const tube = new T.Mesh(new T.TubeGeometry(curve,24,width,7,false),material);
  scene.add(tube);
  progress({ duration:seconds, render(p) { material.uniforms.travel.value = p; },
    clear() { tube.removeFromParent(); tube.geometry.dispose(); material.dispose(); } });
}

function crossingEffect(piece, position, across, forward) {
  const { motion,accent,echo } = entryProfiles[piece.id];
  const lateral = offset => position.clone().addScaledVector(across,offset);
  const ahead = offset => position.clone().addScaledVector(forward,offset);
  switch (motion) {
    case 'hop':
      sparks(position,accent,37,1.13,.61);
      energyRibbon(lateral(-.35),ahead(.77),echo,.65,.025,.62);
      break;
    case 'swim':
      energyRibbon(lateral(-.66),ahead(1.06),accent,.16,.054,.77,-.32);
      energyRibbon(lateral(.72),ahead(.84),echo,-.20,.039,.86,.27);
      break;
    case 'unfurl':
      energyRibbon(lateral(-.58),lateral(.59),echo,.75,.052,.74,.36);
      sparks(position,accent,18,.64,.90);
      break;
    case 'roll':
      energyRibbon(lateral(-.61),lateral(.66),accent,-.56,.079,.81,.21);
      ripple(piece.home,echo,1.17,.73);
      break;
    case 'glide':
      energyRibbon(lateral(-.86),ahead(.88),accent,.49,.032,.87);
      energyRibbon(lateral(.84),ahead(.88),echo,.49,.032,.86);
      sparks(position,accent,42,1.03,.82);
      break;
    case 'root':
      energyRibbon(piece.home.clone(),position,echo,.32,.034,.79,-.56);
      energyRibbon(ahead(.37).setY(piece.home.y+.045),position,accent,.19,.027,.91,.41);
      leafBurst(position,.72);
      break;
    case 'veil':
      energyRibbon(lateral(-.82),lateral(.75),echo,.28,.039,.82,.39);
      energyRibbon(ahead(.53),lateral(-.57),accent,-.34,.027,.71,-.25);
      break;
    case 'stomp':
      energyRibbon(lateral(-.98),lateral(.91),accent,.92,.075,.68);
      sparks(position,echo,48,1.53,.81);
      scatterStone(piece.home);
      break;
  }
}

function trace(start, end, hue) {
  if (reduce.matches) return;
  const curve = new T.QuadraticBezierCurve3(start,start.clone().lerp(end,.5).add(v(0,.60,0)),end);
  const geometry = new T.BufferGeometry().setFromPoints(curve.getPoints(25));
  const material = new T.LineBasicMaterial({ color: hue, transparent: true, opacity: 1, depthWrite: false, blending: T.AdditiveBlending });
  const line = new T.Line(geometry,material);
  const tail = glowSprite(glow,hue,.45,.91);
  scene.add(line,tail);
  progress({ duration: .54, render(p) {
    const travel = clamp(p * 1.7);
    const head = Math.max(1,Math.floor(travel * 25));
    geometry.setDrawRange(Math.max(0,head-7),Math.min(7,head)+1);
    curve.getPoint(travel, tail.position);
    material.opacity = Math.min(1,(1-p)*2.1);
    tail.material.opacity = material.opacity;
  }, clear() { line.removeFromParent(); tail.removeFromParent(); geometry.dispose(); material.dispose(); tail.material.dispose(); } });
}

function raiseStone(point, side, time = .82) {
  if (reduce.matches) return;
  const wall = new T.Group();
  const mat = new T.MeshStandardMaterial({ color: 0x45535d, emissive: 0x52728c, emissiveIntensity: .12, transparent: true, depthWrite: false, roughness: .72 });
  wall.position.copy(point).add(v(0,0,side ? .51 : -.51));
  scene.add(wall);
  for (let i = -2; i <= 2; i++) {
    const stone = mesh(wall,mat,slabs,i*.34,0,Math.abs(i)*.068,false);
    stone.rotation.y = i*.22;
    stone.scale.set(1.0,.62 + Math.cos(i*.81)*.30,.85 + (i+2)*.057);
  }
  progress({ duration: time, render(p) {
    wall.scale.y = Math.max(.02,smooth(p*3.8));
    mat.opacity = .91 * Math.min(1,(1-p)*2.15);
  }, clear() { wall.removeFromParent(); mat.dispose(); } });
}

function noise(kind,id) {
  window.Animyth.soundscape?.duelCue?.(kind,id);
}

const starTexture = (() => {
  const image = document.createElement('canvas');
  image.width = image.height = 128;
  const ctx = image.getContext('2d');
  ctx.translate(64,64);
  for (let i = 0; i < 10; i++) {
    const long = i % 2 === 0, reach = long ? 62 : 36, half = long ? 5.5 : 4;
    ctx.rotate(Math.PI/5 + (i % 3)*.07);
    const g = ctx.createLinearGradient(0,0,reach,0);
    g.addColorStop(0,'#fff'); g.addColorStop(.35,'#ffffffb0'); g.addColorStop(1,'#fff0');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(0,-half); ctx.lineTo(reach,0); ctx.lineTo(0,half); ctx.closePath(); ctx.fill();
  }
  const core = ctx.createRadialGradient(0,0,0,0,0,26);
  core.addColorStop(0,'#fff'); core.addColorStop(.5,'#ffffffd0'); core.addColorStop(1,'#fff0');
  ctx.fillStyle = core; ctx.beginPath(); ctx.arc(0,0,26,0,Math.PI*2); ctx.fill();
  return new T.CanvasTexture(image);
})();

// The bright, hard-edged heart of an impact: a white core inside a coloured star that snaps open and is gone.
function burst(point, hue, size, seconds) {
  const star = glowSprite(starTexture,hue,size,1);
  const core = glowSprite(starTexture,0xffffff,size*.5,1);
  star.material.rotation = Math.random()*Math.PI;
  core.material.rotation = star.material.rotation+.4;
  for (const sprite of [star,core]) { sprite.position.copy(point); sprite.renderOrder = 6; scene.add(sprite); }
  progress({ duration: seconds, render(p) {
    const open = 1-(1-p)**4;
    star.scale.setScalar(size*(.22+.78*open));
    core.scale.setScalar(size*.5*(.3+.7*open)*(1-p*.5));
    star.material.opacity = (1-p)**1.6;
    core.material.opacity = (1-p)**3;
  }, clear() { for (const sprite of [star,core]) { sprite.removeFromParent(); sprite.material.dispose(); } } });
}

// Fast radial lines that outrun the eye for a few frames.
function streaks(point, hue, count, reach, seconds, lift = .35) {
  if (reduce.matches) return;
  count = few(count);
  const rays = Array.from({ length: count }, () => {
    const turn = Math.random()*Math.PI*2, tilt = (Math.random()-.5+lift)*1.3;
    return v(Math.cos(turn)*Math.cos(tilt),Math.sin(tilt),Math.sin(turn)*Math.cos(tilt)).multiplyScalar(reach*(.55+Math.random()*.6));
  });
  const attr = new T.BufferAttribute(new Float32Array(count*6),3);
  const geometry = new T.BufferGeometry().setAttribute('position',attr);
  const material = new T.LineBasicMaterial({ color:hue, transparent:true, depthWrite:false, blending:T.AdditiveBlending, toneMapped:false });
  const object = new T.LineSegments(geometry,material);
  object.frustumCulled = false;
  scene.add(object);
  progress({ duration: seconds, render(p) {
    const head = 1-(1-p)**3, tail = 1-(1-Math.max(0,p-.22))**3;
    rays.forEach((ray,i) => {
      attr.setXYZ(i*2,point.x+ray.x*tail,point.y+ray.y*tail,point.z+ray.z*tail);
      attr.setXYZ(i*2+1,point.x+ray.x*head,point.y+ray.y*head,point.z+ray.z*head);
    });
    attr.needsUpdate = true;
    material.opacity = (1-p)**1.3;
  }, clear() { object.removeFromParent(); geometry.dispose(); material.dispose(); } });
}

// Small glowing particles with their own gravity: embers rise, droplets arc and fall.
function motes(point, hue, count, seconds, { spread = .6, rise = 1, gravity = 3, size = .1 } = {}) {
  if (reduce.matches) return;
  count = few(count);
  const speeds = Array.from({ length: count }, () =>
    v((Math.random()-.5)*spread*2,rise*(.4+Math.random()*.6),(Math.random()-.5)*spread*2));
  const wander = speeds.map(() => Math.random()*6.28);
  const attr = new T.BufferAttribute(new Float32Array(count*3),3);
  const geometry = new T.BufferGeometry().setAttribute('position',attr);
  const material = sparksMaterial.clone();
  material.color.set(hue);
  material.size = size;
  const object = new T.Points(geometry,material);
  object.frustumCulled = false;
  scene.add(object);
  progress({ duration: seconds, render(p) {
    const t = p*seconds;
    speeds.forEach((speed,i) => attr.setXYZ(i,
      point.x+speed.x*t+Math.sin(wander[i]+t*5)*.03,
      Math.max(.06,point.y+speed.y*t-.5*gravity*t*t),
      point.z+speed.z*t+Math.cos(wander[i]+t*4)*.03));
    attr.needsUpdate = true;
    material.opacity = Math.min(1,p*12)*(1-p)**1.1;
  }, clear() { object.removeFromParent(); geometry.dispose(); material.dispose(); } });
}

// Soft drifting puffs for shadow and steam.
function wisps(point, hue, count, seconds, reach = .7) {
  if (reduce.matches || lite) return;
  const puffs = Array.from({ length: count }, (_,i) => {
    const sprite = glowSprite(glow,hue,.5,.0);
    const turn = i/count*Math.PI*2+Math.random();
    scene.add(sprite);
    return { sprite, drift: v(Math.cos(turn)*reach,.35+Math.random()*.5,Math.sin(turn)*reach), size: .45+Math.random()*.4 };
  });
  progress({ duration: seconds, render(p) {
    const ease = 1-(1-p)**2;
    for (const { sprite, drift, size } of puffs) {
      sprite.position.copy(point).addScaledVector(drift,ease);
      sprite.scale.setScalar(size*(.5+ease));
      sprite.material.opacity = .5*Math.sin(Math.min(1,p*5)*Math.PI/2)*(1-p);
    }
  }, clear() { for (const { sprite } of puffs) { sprite.removeFromParent(); sprite.material.dispose(); } } });
}

// A column of light standing on the stone.
function pillar(ground, hue, seconds) {
  if (reduce.matches) return;
  const beam = glowSprite(glow,hue,1,.0);
  const core = glowSprite(glow,0xffffff,1,.0);
  for (const sprite of [beam,core]) scene.add(sprite);
  progress({ duration: seconds, render(p) {
    const rise = 1-(1-Math.min(1,p*3.2))**3, fade = (1-p)**1.4;
    beam.scale.set(1.1-.5*p,5.6*rise,1); core.scale.set(.34-.2*p,5.2*rise,1);
    beam.position.copy(ground).add(v(0,2.5*rise,0)); core.position.copy(beam.position);
    beam.material.opacity = .62*fade; core.material.opacity = .8*fade;
  }, clear() { for (const sprite of [beam,core]) { sprite.removeFromParent(); sprite.material.dispose(); } } });
}

// What a blow leaves on the stone for a while.
const scorchGeometry = new T.PlaneGeometry(1,1);
function scorch(ground, hue, size) {
  const dark = new T.Mesh(scorchGeometry,new T.MeshBasicMaterial({ map:shade, transparent:true, depthWrite:false, opacity:0, polygonOffset:true, polygonOffsetFactor:-2 }));
  const heat = new T.Mesh(scorchGeometry,new T.MeshBasicMaterial({ map:glow, color:hue, transparent:true, depthWrite:false, opacity:0, blending:T.AdditiveBlending, toneMapped:false, polygonOffset:true, polygonOffsetFactor:-3 }));
  for (const object of [dark,heat]) {
    object.rotation.x = -Math.PI/2;
    object.rotation.z = Math.random()*6.28;
    object.position.set(ground.x,terrain.heightAt(ground.x,ground.z)+.03,ground.z);
    scene.add(object);
  }
  dark.scale.setScalar(size*1.5); heat.scale.setScalar(size*1.1);
  progress({ duration: 7, render(p) {
    dark.material.opacity = .62*Math.min(1,p*40)*(1-smooth((p-.6)/.4));
    heat.material.opacity = .5*(1-clamp(p/.3))**2;
  }, clear() { for (const object of [dark,heat]) { object.removeFromParent(); object.material.dispose(); } } });
}


// A crescent of light where a blade, claw or tail cuts the air.
const slashTexture = (() => {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const pen = canvas.getContext('2d');
  pen.translate(128,128);
  pen.shadowColor = '#fff'; pen.shadowBlur = 16; pen.fillStyle = '#fff';
  pen.beginPath();
  pen.arc(0,44,104,Math.PI*1.16,Math.PI*1.84);
  pen.arc(0,70,118,Math.PI*1.79,Math.PI*1.21,true);
  pen.closePath(); pen.fill();
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  return texture;
})();
const ringTexture = (() => {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const pen = canvas.getContext('2d');
  pen.shadowColor = '#fff'; pen.shadowBlur = 14; pen.strokeStyle = '#fff'; pen.lineWidth = 9;
  pen.beginPath(); pen.arc(128,128,96,0,Math.PI*2); pen.stroke();
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  return texture;
})();
function slash(point, hue, size, roll, seconds = .26, sweep = .8) {
  if (reduce.matches) return;
  const arc = glowSprite(slashTexture,hue,size,1), core = glowSprite(slashTexture,0xffffff,size*.84,1);
  for (const sprite of [arc,core]) { sprite.position.copy(point); sprite.renderOrder = 7; scene.add(sprite); }
  progress({ duration: seconds, render(p) {
    const open = 1-(1-p)**3;
    arc.scale.setScalar(size*(.55+.62*open)); core.scale.setScalar(size*.84*(.55+.55*open));
    arc.material.rotation = core.material.rotation = roll+sweep*(open-.5);
    arc.material.opacity = (1-p)**1.5; core.material.opacity = (1-p)**3;
  }, clear() { for (const sprite of [arc,core]) { sprite.removeFromParent(); sprite.material.dispose(); } } });
}
function shockRing(point, hue, size, seconds = .34) {
  if (reduce.matches) return;
  const ring = glowSprite(ringTexture,hue,size,1), core = glowSprite(ringTexture,0xffffff,size,1);
  for (const sprite of [ring,core]) { sprite.position.copy(point); sprite.renderOrder = 7; scene.add(sprite); }
  progress({ duration: seconds, render(p) {
    const open = 1-(1-p)**3;
    ring.scale.setScalar(size*(.2+.8*open)); core.scale.setScalar(size*(.14+.7*open));
    ring.material.opacity = (1-p)**1.4; core.material.opacity = .8*(1-p)**3;
  }, clear() { for (const sprite of [ring,core]) { sprite.removeFromParent(); sprite.material.dispose(); } } });
}
// Light drawn in from all sides before something is thrown.
function gather(point, hue, seconds, reach = .9) {
  if (reduce.matches) return;
  const count = few(22);
  const from = Array.from({ length: count }, (_,i) => { const turn = i*2.4, lift = (Math.random()-.3)*reach; return v(Math.cos(turn)*reach,lift,Math.sin(turn)*reach); });
  const attr = new T.BufferAttribute(new Float32Array(count*3),3);
  const geometry = new T.BufferGeometry().setAttribute('position',attr);
  const material = sparksMaterial.clone();
  material.color.set(hue); material.size = .085;
  const object = new T.Points(geometry,material);
  object.frustumCulled = false;
  const heart = glowSprite(glow,hue,.3,0);
  scene.add(object,heart);
  progress({ duration: seconds, render(p) {
    from.forEach((offset,i) => { const near = 1-((p*1.6+i/count)%1)**.7; attr.setXYZ(i,point.x+offset.x*near,point.y+offset.y*near,point.z+offset.z*near); });
    attr.needsUpdate = true;
    material.opacity = Math.min(1,p*6)*(1-p**4);
    heart.position.copy(point); heart.scale.setScalar(.25+.75*p); heart.material.opacity = .85*p*(1-p**6);
  }, clear() { object.removeFromParent(); heart.removeFromParent(); geometry.dispose(); material.dispose(); heart.material.dispose(); } });
}
// Something thrown: a bright head, a tail that follows its path, and for stone an actual rock.
const shardMaterial = new T.MeshStandardMaterial({ color:0x8d98a6, roughness:.86, metalness:.12, flatShading:true });
function projectile(from, to, hue, seconds, { arc = .5, bend = 0, wobble = 0, size = .5, delay = 0, rock = false, tail = 18 } = {}) {
  if (reduce.matches) return;
  const head = glowSprite(glow,hue,size,0), core = glowSprite(starTexture,0xffffff,size*.75,0);
  const across = v(to.z-from.z,0,-(to.x-from.x)).normalize();
  const attr = new T.BufferAttribute(new Float32Array(tail*3),3);
  const geometry = new T.BufferGeometry().setAttribute('position',attr);
  const material = sparksMaterial.clone();
  material.color.set(hue); material.size = size*.36; material.opacity = 0;
  const trail = new T.Points(geometry,material);
  trail.frustumCulled = false;
  const stone = rock ? new T.Mesh(debrisGeometry,shardMaterial) : null;
  if (stone) { stone.scale.setScalar(size*3.2); stone.castShadow = false; }
  head.renderOrder = core.renderOrder = 7;
  scene.add(head,core,trail);
  if (stone) scene.add(stone);
  const begins = time+delay, at = v();
  let flying = false;
  progress({ start: begins, duration: seconds, render(p) {
    if (time < begins) return;
    const e = p*p*(1.6-.6*p), swell = Math.sin(e*Math.PI);
    at.copy(from).lerp(to,e);
    at.y += swell*arc;
    at.addScaledVector(across,swell*bend+Math.sin(e*Math.PI*3)*wobble*(1-e));
    if (!flying) { flying = true; for (let i = 0; i < tail; i++) attr.setXYZ(i,at.x,at.y,at.z); }
    attr.array.copyWithin(3,0,(tail-1)*3);
    attr.setXYZ(0,at.x,at.y,at.z);
    attr.needsUpdate = true;
    head.position.copy(at); core.position.copy(at);
    core.material.rotation += .35;
    head.scale.setScalar(size*(1+.25*swell)); core.scale.setScalar(size*.75*(.8+.4*swell));
    head.material.opacity = .95; core.material.opacity = rock ? .35 : .9; material.opacity = .85;
    if (stone) { stone.position.copy(at); stone.rotation.set(p*9,p*7,p*5); }
  }, clear() {
    for (const object of [head,core,trail,stone]) object?.removeFromParent();
    geometry.dispose(); material.dispose(); head.material.dispose(); core.material.dispose();
  } });
}
// A breath: a widening stream that keeps pouring until it lands.
function breath(from, to, hue, echo, seconds) {
  if (reduce.matches) return;
  const count = few(70);
  const grains = Array.from({ length: count }, () => ({ phase: Math.random(), side: (Math.random()-.5)*2, lift: (Math.random()-.5)*2 }));
  const across = v(to.z-from.z,0,-(to.x-from.x)).normalize();
  const attr = new T.BufferAttribute(new Float32Array(count*3),3);
  const geometry = new T.BufferGeometry().setAttribute('position',attr);
  const material = sparksMaterial.clone();
  material.color.set(hue); material.size = .22;
  const object = new T.Points(geometry,material);
  object.frustumCulled = false;
  scene.add(object);
  energyRibbon(from,to,echo,.12,.12,seconds+.25,.12);
  energyRibbon(from,to,hue,.05,.08,seconds+.2,-.14);
  energyRibbon(from,to,0xffffff,.08,.035,seconds+.15);
  burst(from,hue,1.1,seconds+.2);
  progress({ duration: seconds+.25, render(p) {
    const front = Math.min(1,p*(seconds+.25)/seconds);
    grains.forEach((grain,i) => {
      const along = ((p*2.4+grain.phase)%1)*front, wide = .06+.34*along;
      attr.setXYZ(i,from.x+(to.x-from.x)*along+across.x*grain.side*wide,from.y+(to.y-from.y)*along+grain.lift*wide*.7,from.z+(to.z-from.z)*along+across.z*grain.side*wide);
    });
    attr.needsUpdate = true;
    material.opacity = Math.min(1,p*8)*(1-smooth((p-.8)/.2));
  }, clear() { object.removeFromParent(); geometry.dispose(); material.dispose(); } });
}
// Roots, rock or crystal that break up through the stone under a fighter and sink back.
const spikeGeometry = new T.ConeGeometry(.15,1,5);
spikeGeometry.translate(0,.5,0);
const spikeLooks = { grove:[0x4d3a22,0x2f5a1c], bastion:[0x7f8c99,0x1c2a36], ember:[0x3a2018,0xb8380c], tide:[0x9fdcf2,0x1f6f93], lumen:[0xf3e3b0,0xa87a14], veil:[0x3a2a5c,0x4a2aa0] };
function spikes(ground, faction, seconds = 1.15) {
  if (reduce.matches) return;
  const [body,heat] = spikeLooks[faction] ?? spikeLooks.bastion;
  const material = new T.MeshStandardMaterial({ color:body, emissive:heat, emissiveIntensity:.9, roughness:.7, flatShading:true });
  const floor = terrain.heightAt(ground.x,ground.z);
  const thorns = Array.from({ length: 6 }, (_,i) => {
    const turn = i*1.05+Math.random()*.5, far = i ? .22+Math.random()*.36 : 0;
    const object = new T.Mesh(spikeGeometry,material);
    object.position.set(ground.x+Math.cos(turn)*far,floor-.02,ground.z+Math.sin(turn)*far);
    object.rotation.set(Math.sin(turn)*far*.9,turn,-Math.cos(turn)*far*.9);
    object.castShadow = false;
    scene.add(object);
    return { object, tall: i ? .55+Math.random()*.5 : 1.25, wait: i*.035 };
  });
  progress({ duration: seconds, render(p) {
    const t = p*seconds;
    for (const { object, tall, wait } of thorns) {
      const up = clamp((t-wait)/.11), spring = 1+.22*Math.sin(up*Math.PI);
      const down = smooth((p-.62)/.38);
      object.scale.set(1+.3*(1-up),Math.max(.001,tall*up*spring*(1-down)),1+.3*(1-up));
    }
  }, clear() { for (const { object } of thorns) object.removeFromParent(); material.dispose(); } });
}
// Something travelling under the stone: the ground breaks in a line towards its mark.
function groundRunner(from, to, hue, seconds, faction) {
  if (reduce.matches) return;
  const steps = 5;
  let done = 0;
  progress({ duration: seconds, render(p) {
    while (done < steps && p >= done/steps) {
      const spot = from.clone().lerp(to,(done+.5)/steps);
      spot.y = terrain.heightAt(spot.x,spot.z)+.04;
      ripple(spot,hue,.5+.08*done,.4);
      if (faction === 'grove') leafBurst(spot.clone().add(v(0,.2,0)),.35);
      else if (done%2 === 0) scatterStone(spot);
      done += 1;
    }
  }, clear() {} });
}

// How each legend fights. The body type and its attack profile choose the move, the realm chooses what it is made of,
// and the legend's own name turns the angle, the side it comes from and its colour, so no two fight quite alike.
const rangedKinds = new Set(['cast','volley','breath','erupt']);
const meleeGap = { jab:.9, dash:.86, ram:.78, sweep:.94, roll:.74, dive:.76, slam:.84, blink:.86, pounce:.8, core:.88 };
const seedOf = (id,salt = '') => { let hash = 2166136261; for (const letter of id+salt) hash = Math.imul(hash^letter.charCodeAt(0),16777619); return (hash>>>0)/4294967296; };
const styles = new Map();
function fightStyle(id) {
  if (styles.has(id)) return styles.get(id);
  const card = cards[id], fighter = fighters[id] ?? {}, a = seedOf(id), b = seedOf(id,'*');
  const staged = Boolean(entryProfiles[id]?.motion && !entryProfiles[id].auto);
  const pace = fighter.pace ?? 1;
  let kind = fighter.profile ?? 'core';
  if (!staged && !grand[id]) {
    if (card.archetype === 'rooted') kind = 'erupt';
    else if (card.archetype === 'serpent' && a < .56) kind = 'breath';
    else if (card.archetype === 'floater' && kind !== 'dive') kind = b < .45 ? 'volley' : 'cast';
    else if (kind === 'ram' && card.archetype === 'quad' && a < .42) kind = 'pounce';
    else if (kind === 'ram' && card.archetype === 'biped' && a < .5) kind = 'slam';
    else if (card.faction === 'veil' && (kind === 'dash' || kind === 'jab')) kind = 'blink';
  }
  const tint = new T.Color(unitColor(id)).offsetHSL((a-.5)*.07,0,(b-.5)*.08);
  const style = { kind, staged, ranged: rangedKinds.has(kind), side: a < .5 ? -1 : 1, roll: (b-.5)*2.2,
    combo: !staged && (kind === 'jab' || kind === 'dash') && pace >= 1.28,
    heavy: kind === 'ram' || kind === 'slam' || kind === 'roll', gap: meleeGap[kind] ?? .88,
    grade: { common:1, rare:1.1, epic:1.25, legendary:1.42 }[card.rarity] ?? 1,
    hue: tint.getHex(), echo: tint.clone().lerp(white,.55).getHex() };
  styles.set(id,style);
  return style;
}
// A duel is written in real seconds and played on the arena clock, which runs a quarter faster than real time.
const authored = 1.25;
// The beats of one blow. A child needs a long wind-up to see who is about to strike, a fast blow to feel it,
// and a held reaction to read what it did.
const blowBeats = (id,heavy) => {
  const style = fightStyle(id);
  const windUp = (heavy ? .72 : .58)+(style.heavy ? .06 : 0), travel = style.ranged ? .34 : .14, after = heavy ? 1.0 : .85;
  return { windUp, travel, after, seconds:(windUp+travel+after)*authored };
};
// The body's own attack animation is cut for an even pace. In a duel its three parts are stretched apart:
// the gathering, the blow itself, and the recovery.
function duelWarp(id,beats) {
  const style = fightStyle(id), ranged = style.ranged;
  const from = ranged ? .5 : style.heavy ? .36 : .46, hitAt = ranged ? .74 : .59;
  const total = beats.windUp+beats.travel+beats.after, a = beats.windUp/total, b = (beats.windUp+beats.travel)/total;
  return { a, b, from, hitAt, at:x => x < a ? x/a*from : x < b ? from+(x-a)/(b-a)*(hitAt-from) : hitAt+(x-b)/(1-b)*(1-hitAt) };
}
const attackSeconds = (id,close) => !hasRig(id) ? .73 : fightStyle(id).ranged ? 1.7 : close ? 1.5 : 1.14;
const hitMoment = id => hasRig(id) && fightStyle(id).ranged ? .74 : .59;
const stepIn = .62*authored, stepBack = .5*authored;
// A duel is an exchange, not a collision: one strikes, the other answers. Whoever is about to fall strikes first,
// so the blow that ends it comes last. Otherwise the quicker legend leads.
function duelPlan(hit) {
  const order = [0,1].filter(side => hit.damage[1-side] > 0);
  if (order.length === 2) {
    const pace = side => fighters[hit.ids[side]]?.pace ?? 1;
    const first = hit.fallen[0] !== hit.fallen[1] ? (hit.fallen[0] ? 0 : 1) : pace(1) > pace(0) ? 1 : 0;
    if (first === 1) order.reverse();
  }
  // Both fall: they strike in the same breath, one clash instead of two turns.
  const together = hit.fallen[0] && hit.fallen[1] && order.length === 2;
  const starts = [], beats = [];
  // First both step out to meet in the middle of the bridge.
  let at = stepIn+.1*authored, end = at;
  for (const side of order) {
    const beat = blowBeats(hit.ids[side],hit.fallen[1-side]);
    beats[side] = beat;
    starts[side] = at;
    end = Math.max(end,at+beat.seconds);
    if (!together) at += beat.seconds;
  }
  // Someone falls: it sinks down, turns to light and the one left standing gets its moment.
  const falls = hit.fallen.some(Boolean);
  const triumph = hit.fallen[0] !== hit.fallen[1] && hit.ids.every(hasRig);
  const outcome = (falls ? (triumph ? 1.4 : 1.1) : .2)*authored;
  return { order, starts, beats, together, close:end, length:end+outcome };
}
// Life is shown where the child is already looking: hearts over each fighter's head. A blow breaks them one by one,
// and the number of the blow hangs in the air long enough to be read.
function heartPath(ink,x,y,r) {
  ink.beginPath();
  ink.moveTo(x,y+r*.9);
  ink.bezierCurveTo(x-r*1.5,y-r*.05,x-r*.75,y-r*1.15,x,y-r*.42);
  ink.bezierCurveTo(x+r*.75,y-r*1.15,x+r*1.5,y-r*.05,x,y+r*.9);
  ink.closePath();
}
function lifeBoard() {
  const canvas = document.createElement('canvas');
  canvas.width = 512; canvas.height = 128;
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  const sprite = new T.Sprite(new T.SpriteMaterial({ map, transparent:true, depthTest:false, depthWrite:false, toneMapped:false }));
  sprite.renderOrder = 40;
  return { canvas, map, sprite, ink:canvas.getContext('2d') };
}
function drawLife(board,full,left,crack = 0) {
  const { ink, canvas } = board;
  ink.clearRect(0,0,canvas.width,canvas.height);
  ink.lineJoin = 'round';
  const heart = (x,y,r,alive,breaking) => {
    heartPath(ink,x,y,r);
    ink.lineWidth = r*.34; ink.strokeStyle = '#1b0d10'; ink.stroke();
    if (alive) {
      const fill = ink.createLinearGradient(0,y-r,0,y+r);
      fill.addColorStop(0,'#ff8a8f'); fill.addColorStop(.55,'#f0344b'); fill.addColorStop(1,'#b3152f');
      ink.fillStyle = fill; ink.fill();
      ink.fillStyle = '#ffffffcc'; ink.beginPath(); ink.ellipse(x-r*.42,y-r*.34,r*.2,r*.13,-.6,0,Math.PI*2); ink.fill();
    } else { ink.fillStyle = breaking ? '#fff4d6' : '#2b2430'; ink.fill(); }
  };
  if (full <= 6) {
    // Few enough to see at a glance without counting.
    const r = 30, gap = 74, x0 = canvas.width/2-(full-1)*gap/2;
    for (let index = 0; index < full; index++) heart(x0+index*gap,64,r,index < left,index >= left && index < left+crack);
  } else {
    heart(190,64,38,left > 0,crack > 0 && left === 0);
    ink.font = '900 84px Cinzel, Georgia, serif'; ink.textAlign = 'left'; ink.textBaseline = 'middle';
    ink.lineWidth = 14; ink.strokeStyle = '#1b0d10'; ink.strokeText(String(left),250,70);
    ink.fillStyle = crack ? '#fff4d6' : '#ffffff'; ink.fillText(String(left),250,70);
  }
  board.map.needsUpdate = true;
}
let duelHud = null;
function showDuelHud(duel) {
  hideDuelHud();
  if (!duel || duel.pieces.length !== 2 || reduce.matches) return;
  const before = duel.hit.lifeBefore ?? duel.pieces.map((piece,side) => (piece.unit?.life ?? 0)+duel.hit.damage[side]);
  duelHud = { duel, boards:duel.pieces.map((piece,side) => {
    const board = lifeBoard();
    board.full = Math.max(1,before[side]); board.left = before[side]; board.piece = piece; board.pulse = -9;
    drawLife(board,board.full,board.left);
    scene.add(board.sprite);
    return board;
  }) };
}
function hideDuelHud() {
  if (!duelHud) return;
  for (const board of duelHud.boards) { board.sprite.removeFromParent(); board.map.dispose(); board.sprite.material.dispose(); }
  duelHud = null;
}
function updateDuelHud() {
  const duel = currentDuel();
  if (duel !== (duelHud?.duel ?? null)) showDuelHud(duel);
  if (!duelHud) return;
  const age = time-duelHud.duel.start, leaving = duelHud.duel.start+duelHud.duel.length-time;
  const seen = smooth((age-stepIn*.5)/(stepIn*.5))*smooth(leaving/(.3*authored));
  for (const board of duelHud.boards) {
    const piece = board.piece, tall = .92+.7*(piece.rig?.bulk ?? 1);
    const beat = clamp((realNow()-board.pulse)/.45), pop = 1+.32*Math.sin(beat*Math.PI)*(1-beat);
    const gone = piece.hit?.fallen ? smooth((time-piece.hit.start-.5)/.4) : 0;
    board.sprite.position.copy(piece.current).add(v(0,tall,0));
    // On an upright phone the two stand one above the other on the screen, so your own legend carries its hearts at its side.
    if (width/height < .85 && piece.side === 0) {
      const right = v(camera.matrixWorld.elements[0],0,camera.matrixWorld.elements[2]).normalize();
      board.sprite.position.copy(piece.current).addScaledVector(right,(duelHud.duel.side ?? 1)*(.55+.4*(piece.rig?.bulk ?? 1))).add(v(0,.75,0));
    }
    // The same size on the screen for the near fighter and the far one.
    const reach = camera.position.distanceTo(board.sprite.position), wide = reach*Math.tan(T.MathUtils.degToRad(camera.fov)/2)*(width < 700 ? .5 : .56);
    board.sprite.scale.set(wide*pop,wide*pop/4,1);
    board.sprite.material.opacity = seen*(1-gone);
    if (board.crackUntil && realNow() > board.crackUntil) { board.crackUntil = 0; drawLife(board,board.full,board.left); }
  }
}
function woundHud(piece,dealt,glad = false) {
  const board = duelHud?.boards.find(item => item.piece === piece);
  if (board && glad) { board.pulse = realNow(); return; }
  if (!board || !dealt) return;
  const lost = Math.min(board.left,dealt);
  board.left -= lost;
  board.pulse = realNow();
  board.crackUntil = realNow()+.3;
  drawLife(board,board.full,board.left,lost);
}
// "−3", big, where the blow landed. It jumps up, hangs there for a second and drifts away.
function damageNumber(piece,dealt,heavy) {
  if (!dealt || reduce.matches) return;
  const canvas = document.createElement('canvas');
  canvas.width = 256; canvas.height = 192;
  const ink = canvas.getContext('2d');
  ink.font = '900 150px Cinzel, Georgia, serif'; ink.textAlign = 'center'; ink.textBaseline = 'middle'; ink.lineJoin = 'round';
  ink.lineWidth = 26; ink.strokeStyle = '#2a0a08'; ink.strokeText('\u2212'+dealt,128,100);
  const fill = ink.createLinearGradient(0,30,0,170);
  fill.addColorStop(0,'#fff6c9'); fill.addColorStop(.5,heavy ? '#ff9a3a' : '#ffd25a'); fill.addColorStop(1,heavy ? '#ff4d2e' : '#ff8a2e');
  ink.fillStyle = fill; ink.fillText('\u2212'+dealt,128,100);
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  const sprite = new T.Sprite(new T.SpriteMaterial({ map, transparent:true, depthTest:false, depthWrite:false, toneMapped:false }));
  sprite.renderOrder = 41;
  const phone = width/height < .85;
  const from = piece.home.clone().add(v(0,phone ? .3+.2*(piece.rig?.bulk ?? 1) : .55+.3*(piece.rig?.bulk ?? 1),0));
  // Off to the side of the body, away from the camera's line to the hearts.
  const aside = v(camera.matrixWorld.elements[0],0,camera.matrixWorld.elements[2]).normalize().multiplyScalar((piece.side ? -1 : 1)*(duelHud?.duel.side ?? 1)*-.7);
  // On a phone the foe's hearts sit over its head and yours at your side, so the number lands on the body instead, clear of both.
  if (phone) aside.set(0,0,0);
  scene.add(sprite);
  const born = realNow(), bornAt = time, life = 1.35;
  progress({ duration: life*authored*1.6, render() {
    const age = Math.max((realNow()-born)/life,(time-bornAt)/(life*authored));
    const jump = 1-Math.pow(1-clamp(age/.16),3), settle = 1+.5*Math.sin(clamp(age/.22)*Math.PI)*(1-clamp(age/.22));
    sprite.position.copy(from).addScaledVector(aside,jump).add(v(0,(phone ? .22 : .5)*jump+.25*smooth((age-.75)/.25),0));
    const reach = camera.position.distanceTo(sprite.position), wide = reach*Math.tan(T.MathUtils.degToRad(camera.fov)/2)*(width < 700 ? .3 : .3)*(heavy ? 1.15 : 1);
    sprite.scale.set(wide*settle,wide*settle*.75,1);
    sprite.material.opacity = clamp(age/.05)*(1-smooth((age-.8)/.2));
    sprite.visible = age < 1;
  }, clear() { sprite.removeFromParent(); map.dispose(); sprite.material.dispose(); } });
}
// What the blow itself looks like where it lands.
function strikeMark(piece, enemy, style, weight) {
  const heart = worldPoint(enemy), size = (1.25+weight*.7)*style.grade;
  const point = heart.clone().lerp(worldPoint(piece),style.ranged ? .08 : .22);
  switch (style.kind) {
    case 'jab':
      streaks(point,style.echo,few(12),1.5*style.grade,.26,.15);
      slash(point,style.hue,size*.8,style.roll+1.57,.2,.3);
      break;
    case 'dash': case 'blink':
      slash(point,style.hue,size,style.roll+.8,.24);
      slash(point,style.echo,size*.92,style.roll-.8,.3,-.8);
      break;
    case 'pounce':
      for (const offset of [-.16,0,.16]) slash(point.clone().add(v(0,offset,0)),offset ? style.hue : style.echo,size*.9,style.roll+.5,.24,.5);
      break;
    case 'sweep':
      slash(point,style.hue,size*1.35,style.roll*.25,.32,1.5*style.side);
      shockRing(point,style.echo,size*.9,.3);
      break;
    case 'ram': case 'roll':
      shockRing(point,style.hue,size*1.25,.34);
      shockRing(point,0xffffff,size*.8,.24);
      motes(enemy.home.clone().add(v(0,.12,0)),0xd8cfc0,14,.7,{ spread:.7, rise:.7, gravity:2.2, size:.12 });
      break;
    case 'slam': case 'dive':
      ripple(enemy.home,style.hue,1.5*style.grade,.5);
      ripple(enemy.home,0xffffff,2.1*style.grade,.42);
      shockRing(point,style.echo,size,.3);
      scatterStone(enemy.home);
      break;
    case 'erupt':
      spikes(enemy.home,cards[piece.id].faction);
      pillar(enemy.home,style.hue,.5);
      break;
    case 'cast': case 'volley': case 'breath':
      shockRing(point,style.hue,size*1.1,.36);
      streaks(point,style.echo,few(14),1.6*style.grade,.32,.4);
      break;
    default:
      slash(point,style.hue,size,style.roll,.26);
  }
  if (style.grade > 1.2) { slash(point,0xffffff,size*1.5,style.roll+2.2,.36,-1.1); streaks(point,style.hue,few(16),2.2,.4,.3); }
}
// What leaves the attacker when it throws, breathes or sends something through the ground.
function loose(piece, enemy, style, seconds) {
  const faction = cards[piece.id].faction;
  const muzzle = worldPoint(piece).add(v(0,.18,0)).lerp(worldPoint(enemy),.12), mark = worldPoint(enemy);
  flash(muzzle,style.hue,.8*style.grade,.25);
  if (style.kind === 'breath') return breath(muzzle,mark,style.hue,style.echo,seconds);
  if (style.kind === 'erupt') {
    ripple(piece.home,style.hue,1.3,.5);
    return groundRunner(piece.home,enemy.home,style.hue,seconds,faction);
  }
  const shape = { ember:{ arc:.42 }, tide:{ arc:.95 }, grove:{ arc:.3, bend:.55*style.side }, bastion:{ arc:.7, rock:true },
    lumen:{ arc:.04 }, veil:{ arc:.2, wobble:.42 } }[faction] ?? {};
  if (style.kind === 'volley') {
    for (const [index,turn] of [-1,1,0].entries()) projectile(muzzle,mark,index === 2 ? style.hue : style.echo,seconds-index*.07-(2-index)*.02,
      { ...shape, bend:(shape.bend ?? 0)+turn*.6, size:.34, delay:index*.07, tail:12 });
    return;
  }
  projectile(muzzle,mark,style.hue,seconds,{ ...shape, size:.5*style.grade });
  if (faction === 'lumen') energyRibbon(muzzle,mark,style.echo,.04,.03,seconds+.1);
}

// Each element answers a blow in its own material.
function elementImpact(faction, point, ground, weight, hue) {
  switch (faction) {
    case 'ember':
      motes(point,0xffb347,18+Math.round(weight*16),1.5,{ spread:.5, rise:1.1, gravity:-.9, size:.085 });
      motes(point,0xff5a1f,10,1.0,{ spread:.9, rise:1.6, gravity:2.4, size:.12 });
      break;
    case 'tide':
      motes(point,0xbfefff,22+Math.round(weight*14),.8,{ spread:1.1, rise:2.3, gravity:7.5, size:.09 });
      ripple(ground,0xc8f4ff,1.5+weight*.6,.7);
      wisps(point,0x8fdcff,3,.6,.5);
      break;
    case 'grove':
      leafBurst(point,.8+weight*.5);
      motes(point,0xd9f59a,10,1.2,{ spread:.6, rise:.9, gravity:.6, size:.07 });
      break;
    case 'bastion':
      scatterStone(ground);
      wisps(point.clone().setY(ground.y+.25),0x9db4c8,4,.75,.9);
      break;
    case 'lumen':
      streaks(point,0xfff2c2,9,2.0+weight,.42,.5);
      pillar(ground,hue,.45);
      break;
    case 'veil':
      wisps(point,0x7a4fd6,6,1.0,.85);
      motes(point,0xd7b8ff,12,1.1,{ spread:.7, rise:.5, gravity:-.4, size:.075 });
      break;
  }
}

// One clash, layered: a hard white core, fast streaks, a ground ring, the element's own debris and a mark that stays.
function impact(piece, enemy, dealt, fallen, near = .3) {
  const hue = unitColor(piece.id);
  const weight = clamp((dealt+(fallen ? 2 : 0))/5);
  const point = worldPoint(enemy).lerp(worldPoint(piece),near);
  burst(point,hue,1.0+weight*1.1,.2+weight*.08);
  flash(point,hue,1.0+weight*.5,.3);
  streaks(point,hue,10+Math.round(weight*10),1.1+weight*.9,.3);
  sparks(point,hue,14+Math.round(weight*14),1.06,.61);
  ripple(enemy.home,hue,.84+weight*.6,.55);
  if (weight > .5) ripple(enemy.home,0xffffff,1.3+weight*.5,.38);
  elementImpact(cards[piece.id].faction,point,enemy.home,weight,hue);
  scorch(enemy.home,hue,.7+weight*.5);
}

function impactUi(hit, side, standing = false) {
  const unit = stage.querySelector('[data-pawn="' + side + '-' + hit.ids[side] + '"]');
  if (!unit) return;
  const current = unit.querySelector('[data-hp]');
  if (current) current.textContent = current.dataset.hp;
  const flag = unit.querySelector('.damage-flag');
  if (flag) flag.hidden = false;
  unit.classList.toggle('unit-hit',hit.damage[side] > 0);
  unit.classList.toggle('unit-lost',hit.fallen[side] && !standing);
}

function trigger(segment,key,durationReached,action) {
  if (!durationReached || segment.events.has(key)) return;
  segment.events.add(key);
  action();
}

function begin(piece,type,delay = 0,target = null, hit = null) {
  piece.motion = { type, start: time+delay, events: new Set(), target, hit };
}

function worldPoint(piece) {
  return piece.current.clone().add(v(0,.67,0));
}

function entry(piece, motion, p) {
  const edge = piece.side === 0 ? 1 : -1;
  const origin = piece.home.clone().add(v(-.53,0,edge*.94));
  origin.y = terrain.heightAt(origin.x,origin.z)+.025;
  const release = smooth((p-.16)/.65);
  const position = origin.clone().lerp(piece.home,release);
  position.x += Math.sin(release*Math.PI)*.23;
  position.z += (1-release)*.14;
  position.y = terrain.heightAt(position.x,position.z)+.023;
  piece.card.group.position.copy(origin);
  piece.card.group.rotation.y = yaw*.72+.18;
  piece.card.group.scale.setScalar(1.10-.25*release);
  piece.card.glowFace.material.opacity = .24 + .48 * Math.sin(Math.PI*p);
  piece.card.front.material.color.setScalar(1 - release*.40);
  piece.card.group.visible = p < .935;
  if (p > .16) {
    const size = .35 + .65 * smooth((p-.16)/.55);
    const strideHeight = .105;
    const stride = reduce.matches ? 0 : Math.max(0,Math.sin(release*Math.PI*4))*strideHeight;
    applyRig(piece,position,'enter',clamp((p-.16)/.76),size, .72+edge*.20,stride+(1-size)*.24);
  }
  trigger(motion,'portal',p>.11,()=>{
    flash(origin.clone().add(v(0,.84,.18)),unitColor(piece.id),1.25,.47);
    noise('portal',piece.id);
  });
  trigger(motion,'steps',p>.52,()=>noise('land',piece.id));
  trigger(motion,'land',p>.79,()=>{
    ripple(piece.home,unitColor(piece.id),.95,.58);
    sparks(piece.home,unitColor(piece.id),19,.89,.64);
    noise('land',piece.id);
    arrival(piece);
  });
}

function portalYaw(lane, side) {
  return (lane === 2 ? -.43 : .56) + (side ? -.19 : .06);
}

function prepareEntrance(piece) {
  const angle = portalYaw(piece.lane,piece.side);
  const forward = v(Math.sin(angle),0,Math.cos(angle));
  const across = v(forward.z,0,-forward.x);
  const origin = piece.home.clone().addScaledVector(forward,-.97).addScaledVector(across,piece.side ? .46 : -.36);
  origin.y = terrain.heightAt(origin.x,origin.z)+.037;
  return { angle, forward, across, origin, profile:entryProfiles[piece.id] };
}

function signatureEntry(piece,motion,p) {
  const { angle,forward,across,origin,profile } = motion.entrance;
  const { card,rig,home } = piece;
  const slate = piece.id === 'skifer';
  const grove = piece.id === 'mossum';
  const heavy = piece.id === 'tuffel' || slate || profile.motion==='stomp';
  const shaped = profile.motion;
  if (reduce.matches) {
    card.group.visible = false;
    applyRig(piece,home,'idle',0);
    return;
  }
  const stand = smooth(p/(slate ? .33 : .30));
  const emerge = smooth((p-profile.crossing)/(slate ? .58 : .54));
  const vanish = smooth((p-.76)/.22);
  const aperture = smooth((p-.16)/.27)*(1-smooth((p-.71)/.27));
  card.group.position.copy(home).lerp(origin,stand);
  card.group.rotation.set(-1.43*(1-stand) + Math.sin(p*(grove ? 13 : 19))*.025*(1-stand),
    angle+(grove ? -.35 : .24)*vanish,(grove ? .085 : -.04)*Math.sin(stand*Math.PI)-.17*vanish);
  card.group.scale.setScalar(.85+.26*stand-.91*vanish);
  card.group.visible = p<.975;
  card.base.visible = false;
  card.gate.opening.value = aperture;
  card.gate.flow.value = time-motion.start;
  card.glowFace.material.opacity = .08 + aperture*.30;
  const glowPoint = origin.clone().add(v(0,.92,0)).addScaledVector(forward,.14);
  const hue = unitColor(piece.id);

  if (p>=profile.crossing) {
    const walk = origin.clone().addScaledVector(forward,-profile.reach).lerp(home,emerge);
    const arc = Math.sin(emerge*Math.PI);
    walk.addScaledVector(across,arc*profile.sway);
    if (shaped === 'swim') walk.addScaledVector(across,Math.sin(emerge*Math.PI*2)*arc*.31);
    if (shaped === 'veil') walk.addScaledVector(across,-Math.sin(emerge*Math.PI*2)*arc*.32);
    walk.y = terrain.heightAt(walk.x,walk.z)+.023;
    // The clipping threshold lies in the card face until the shoulders have passed through.
    const edge = origin.clone().addScaledVector(forward,.105-2.0*smooth((p-.59)/.22));
    rig.threshold.setFromNormalAndCoplanarPoint(forward,edge);
    const turn = smooth((p-.70)/.27);
    const rest = baseDirection(piece);
    const direction = angle+Math.atan2(Math.sin(rest-angle),Math.cos(rest-angle))*turn;
    const stride = Math.max(0,Math.sin(emerge*Math.PI*(profile.beats ?? (heavy ? 2 : 3))))*profile.stride;
    const bank = shaped ? arc*profile.bank : 0;
    const lean = shaped === 'roll' ? arc*.65 : shaped === 'glide' ? -arc*.29 : arc*.11*Number(Boolean(shaped));
    applyRig(piece,walk,'enter',clamp((p-profile.crossing)/.63),1,direction,stride+arc*(profile.trail ?? 0),lean,bank);
  }

  trigger(motion,'inscription',p>.11,()=>{
    ripple(home,hue,.76,.55);
    noise(slate || grove || shaped ? 'entrance-charge' : 'charge',piece.id);
  });
  trigger(motion,'split',p>.32,()=>{
    flash(glowPoint,hue,slate ? .86 : .98,.44);
    if (shaped) crossingEffect(piece,glowPoint,across,forward);
    else if (grove) leafBurst(glowPoint,1.12);
    else sparks(glowPoint,hue,heavy ? 23 : 36,.91,.72);
    noise(slate || grove || shaped ? 'entrance-open' : 'portal',piece.id);
  });
  trigger(motion,'first-foot',p>(slate ? .66 : .60),()=>{
    const plant = piece.current.clone().addScaledVector(forward,.46);
    plant.y = terrain.heightAt(plant.x,plant.z)+.028;
    ripple(plant,hue,heavy ? .90 : .63,.48);
    if (slate || shaped==='stomp') scatterStone(plant);
    else if (grove || shaped==='root' || shaped==='glide') leafBurst(plant,.68,Boolean(shaped==='glide'));
    else sparks(plant,hue,heavy ? 11 : 17,.73,.59);
    if (shaped==='hop' || shaped==='swim') ripple(plant,profile.echo,.59,.55);
    noise(slate || grove || shaped ? 'entrance-step' : 'land',piece.id);
  });
  trigger(motion,'settled',p>.84,()=>{
    ripple(home,hue,heavy ? 1.15 : .88,.58);
    if (grove || shaped==='root') leafBurst(home.clone().add(v(0,.35,0)),1.02);
    else if (heavy) scatterStone(home);
    else sparks(home,profile.accent ?? hue,25,shaped==='unfurl' || shaped==='veil' ? .74 : 1.15,.70);
    noise(slate || grove || shaped ? 'entrance-settle' : 'land',piece.id);
    arrival(piece);
  });
  if (p>=1) rig.threshold.constant = 1000;
}

function baseDirection(piece) {
  if (piece.row===0) {
    const other = frontFighter(1-piece.side,piece.lane);
    if (other) {
      const clash = currentDuel()?.hit.lane===piece.lane;
      if (!clash && piece.side===0 && piece.id!=='mossum') return piece.lane===2 ? -.91 : 1.04;
      if (clash || piece.side===0) return Math.atan2(other.home.x-piece.home.x,other.home.z-piece.home.z);
    }
  }
  const bias = piece.lane === 0 ? .50 : piece.lane === 2 ? -.51 : .36;
  return piece.side === 0 ? bias : -bias;
}

// A struck fighter turns white-hot for a few frames.
const white = new T.Color(0xffffff);
function glint(rig, amount) {
  if (!rig.skin) {
    rig.skin = [];
    rig.root.traverse(object => {
      for (const material of [].concat(object.material ?? [])) {
        if (material.emissive && !rig.skin.some(item => item.material === material)) rig.skin.push({ material, color: material.emissive.clone(), strength: material.emissiveIntensity });
      }
    });
  }
  if (!amount && !rig.glaring) return;
  rig.glaring = amount > 0;
  for (const { material, color, strength } of rig.skin) {
    material.emissive.copy(color).lerp(white,amount);
    material.emissiveIntensity = strength + amount*1.5;
  }
}

function applyRig(piece, point, mode, at, size = 1, direction = baseDirection(piece), leap = 0, lean = 0, bank = 0) {
  const rig = piece.rig;
  if (!rig) return;
  rig.root.visible = true;
  rig.root.position.copy(point).add(v(0,leap,0));
  let [sx,sy,sz] = piece.stretch ?? [1,1,1];
  let glare = 0;
  if (mode === 'idle' && !reduce.matches) {
    // At rest the body breathes and shifts its weight, each fighter on its own beat.
    const beat = time*2.3+piece.home.x*3.1+piece.side*1.7;
    const breathe = Math.sin(beat), shift = Math.sin(beat*.41);
    sy *= 1+.014*breathe; sx *= 1-.007*breathe; sz *= 1-.007*breathe;
    bank += shift*.018;
    if (piece.row === 0 && frontFighter(1-piece.side,piece.lane)) lean += .045+.012*breathe;
  }
  if (piece.hit && !reduce.matches) {
    const seen = (time-piece.hit.start)/.5;
    if (seen >= 0 && seen < 1) {
      // The blow squashes the body, which springs back past its rest shape.
      const force = piece.hit.soft ? .4 : 1;
      const spring = Math.exp(-6*seen)*Math.cos(17*seen)*force;
      sz *= 1-.20*spring; sy *= 1+.11*spring; sx *= 1+.07*spring;
      glare = (1-clamp(seen/.17))*force;
      if (piece.hit.from) {
        const away = point.clone().sub(piece.hit.from).setY(0).normalize();
        // Heavier blows shove the body further back along the bridge before it steps in again.
        rig.root.position.addScaledVector(away,(piece.hit.soft ? .07 : .18+.34*(piece.hit.power ?? 0))*Math.exp(-5.5*seen)*Math.sin(Math.min(1,seen*9)*Math.PI/2));
      }
      // During the freeze the struck fighter shudders in place.
      if (realNow() < frozenUntil) {
        const real = realNow();
        rig.root.position.x += Math.sin(real*211)*.022;
        rig.root.position.z += Math.cos(real*173)*.018;
      }
    }
  }
  glint(rig,glare);
  // On an upright phone the whole board is as wide as a thumb is long, so in the overview creatures stand taller
  // than life, like pieces on a travel board. Close-ups bring them back to their true size.
  const stature = width < 900 && width/height < .85 ? 1+tune('stature',.5)*(1-shot) : 1;
  rig.root.scale.set(sx,sy,sz).multiplyScalar(rig.scale * .82 * size * stature);
  const previous = piece.heading ?? direction;
  const turn = Math.atan2(Math.sin(direction-previous),Math.cos(direction-previous));
  piece.heading = previous + turn*(reduce.matches ? 1 : .22);
  rig.root.rotation.set(lean,piece.heading+(piece.spin ?? 0),bank,'YXZ');
  piece.current.copy(point).add(v(0,leap,0));
  const recoil = mode === 'attack' && piece.hit && !reduce.matches ? Math.sin(clamp((time-piece.hit.start)/.27)*Math.PI) : 0;
  // At rest the head follows the fighter across the lane, and now and then tilts as if listening.
  let look = 0, tilt = 0;
  if (mode === 'idle' && !reduce.matches) {
    const foe = frontFighter(1-piece.side,piece.lane) ?? currentPair()?.find(other => other.side !== piece.side);
    if (foe && foe !== piece) {
      const bearing = Math.atan2(foe.current.x-point.x,foe.current.z-point.z);
      look = T.MathUtils.clamp(Math.atan2(Math.sin(bearing-piece.heading),Math.cos(bearing-piece.heading)),-.55,.55);
    }
    const curious = Math.sin(time*.37+piece.home.x*5.3+piece.side*2.1);
    tilt = curious > .93 ? (curious-.93)*2.4 : 0;
  }
  piece.look = (piece.look ?? 0) + (look-(piece.look ?? 0))*.08;
  const style = fightStyle(piece.id);
  rig.pose({ t: reduce.matches ? 0 : time-clockStart, action: mode, progress: at, recoil, charged: piece.unit.awake, facing: piece.side ? -1 : 1, look: piece.look, tilt,
    style: style.kind+(style.combo ? '+' : ''), hand: style.side, power: piece.hit?.power ?? .4 });
  piece.contact.position.copy(point).add(v(0,.016,0));
  piece.contact.scale.setScalar(size);
  piece.contact.material.opacity = .75 * (1 - Math.min(.60,leap*1.58));
  piece.contact.visible = true;
}

function strikeEffect(piece, enemy) {
  const { motion,accent,echo } = entryProfiles[piece.id];
  const start = worldPoint(piece);
  const end = worldPoint(enemy);
  const ribbon = (from,to,rise,width,seconds,bend=0,hue=accent) =>
    energyRibbon(from,to,hue,rise,width,seconds,bend);
  switch (motion) {
    case 'hop':
      ribbon(start,end,.23,.041,.44,.17);
      ribbon(start,end,.46,.026,.55,-.24,echo);
      sparks(start,echo,26,.76,.47);
      break;
    case 'swim':
      ribbon(start,end,-.64,.073,.58,-.34);
      ribbon(start,end,-.27,.028,.65,.36,echo);
      break;
    case 'unfurl':
      ribbon(start,end,1.03,.064,.66,.54);
      sparks(end,echo,29,.92,.72);
      break;
    case 'roll':
      ribbon(start,end,-.48,.093,.65);
      ripple(piece.current,echo,1.27,.60);
      ripple(enemy.current,accent,1.49,.72);
      break;
    case 'glide':
      ribbon(start,end,1.15,.048,.58,-.32);
      ribbon(start,end,.78,.027,.69,.32,echo);
      leafBurst(end,.79,true);
      break;
    case 'root':
      ribbon(piece.current.clone(),end,-.33,.047,.69,.51);
      ribbon(piece.current.clone(),end,-.22,.037,.77,-.49,echo);
      leafBurst(end,1.09);
      break;
    case 'veil':
      ribbon(start,end,.62,.050,.60,-.72);
      ribbon(start,end,.12,.038,.66,.72,echo);
      flash(start,echo,.65,.30);
      break;
    case 'stomp':
      ribbon(start,end,.58,.087,.59);
      ripple(piece.current,echo,1.84,.77);
      scatterStone(piece.current);
      sparks(start,accent,43,1.42,.71);
      jolt(.55);
      break;
  }
  noise('strike-accent',piece.id);
}

const attackMoves = {
  core:  { pull:.17 },
  jab:   { pull:.09 },
  dash:  { pull:.14, side:.36 },
  ram:   { pull:.30, pitch:.34 },
  sweep: { pull:.15, side:-.30, spin:true },
  roll:  { pull:.20, tumble:true },
  dive:  { pull:.12, lift:2.3, pitch:.70 },
  blink: { pull:.10 },
  pounce: { pull:.24, lift:1.5, pitch:.52 },
  slam:  { pull:.22, lift:2.7, pitch:.38 },
};

// Signature blows of the six Wardens: one more layer on top of the body's own attack, in the realm's element.
const grand = {
  kazrith(from,to,hue) { pillar(to.home,0xff7a2a,1); streaks(worldPoint(to),0xffb347,few(30),2.6,.6,.6); scorch(to.home,hue,1.6); motes(worldPoint(to),0xffd27a,few(40),1.2,{ rise:1.7, spread:.8 }); },
  cindervale(from,to,hue) { leafBurst(worldPoint(to),1.8,true); motes(worldPoint(to),0xffe08a,few(34),1.4,{ rise:1.2, gravity:1.4, spread:.9 }); ripple(to.home,0x9be37a,2,.7); trace(worldPoint(from),worldPoint(to),0xffe08a); },
  aegisaur(from,to,hue) { raiseStone(to.home,from.side); scatterStone(to.home); ripple(to.home,hue,2.2,.7); ripple(to.home,0xffffff,1.5,.5); jolt(.4); },
  prismane(from,to) { const heart = worldPoint(to); for (const [index,tint] of [0xff6b6b,0xffd166,0x7ae582,0x6fd6ff,0xb9a0ff].entries()) trace(heart.clone().add(v((index-2)*.5,2.4,-.3)),heart,tint); flash(heart,0xffffff,2.2,.5); streaks(heart,0xfff3c4,few(28),2.4,.5,.2); },
  lunessa(from,to) { const heart = worldPoint(to); wisps(heart,0xb9a0ff,few(26),1.2,1.5); burst(heart,0xe6dcff,2,.55); ripple(to.home,0x6b4fd6,2.2,.8); pillar(to.home,0xb9a0ff,.9); },
  bulo(from,to) { for (const size of [1.4,2.1,2.9]) ripple(to.home,0x6fd6ff,size,.5+size*.12); motes(worldPoint(to),0xc9f1ff,few(44),1.1,{ rise:2.2, gravity:5, spread:1, size:.08 }); burst(worldPoint(to),0x9fe6ff,1.9,.45); },
};
// Rarer legends arrive with more ceremony. Commons simply step out of the card.
function arrival(piece) {
  const rarity = cards[piece.id].rarity, hue = unitColor(piece.id);
  if (rarity === 'legendary') {
    if (!reduce.matches) { stage.dataset.awakening = ''; dimUntil = realNow()+1.1; }
    slowMo(.3,.35); jolt(.5,.6);
    pillar(piece.home,hue,1.2); burst(worldPoint(piece),hue,2.3,.5); streaks(worldPoint(piece),hue,few(24),2.2,.55);
    ripple(piece.home,0xffffff,2.2,.55); elementImpact(cards[piece.id].faction,worldPoint(piece),piece.home,1,hue);
  } else if (rarity === 'epic') {
    jolt(.25,.3); pillar(piece.home,hue,.9); ripple(piece.home,hue,1.7,.6); streaks(worldPoint(piece),hue,few(12),1.5,.45);
  } else if (rarity === 'rare') ripple(piece.home,hue,1.35,.55);
}

function attack(piece,motion,p) {
  const enemy = motion.target;
  const id = piece.id;
  const style = fightStyle(id);
  const hue = unitColor(id);
  const ranged = style.ranged && Boolean(piece.rig);
  const hitAt = ranged ? .74 : .59;
  const separation = Math.max(.01,piece.home.distanceTo(enemy.home));
  // In a duel only one of them moves at a time, so the attacker crosses the bridge and stops a body's width short.
  const long = Math.max(0,(piece.rig?.nose ?? .5)-.5)*.8+Math.max(0,(enemy.rig?.nose ?? .5)-.5)*.5;
  const reach = ranged ? .07 : motion.close ? 1-(style.gap*(style.staged ? 1.12 : 1)+(fighters[id]?.scale ?? 1)*.12+long)/separation
    : id === 'ombi' ? .40 : id === 'tuffel' ? .11 : (fighters[id]?.reach ?? .24)*.81;
  // Each body type attacks its own way: a straight jab, a curving dash, a low ram, a spinning sweep, a tumble, a dive, a slam from above.
  const move = attackMoves[style.kind] ?? attackMoves[fighters[id]?.profile] ?? attackMoves.core;
  // Anticipation, a fast launch, a held contact pose with a little overshoot, then recovery. Heavy bodies start their charge earlier.
  const from = ranged ? .40 : style.heavy ? .36 : .46;
  const pull = smooth(p/.30);
  const launch = clamp((p-from)/(hitAt-.59+.59-from));
  let drive = launch*launch*(3-2*launch)*launch;
  // Quick fighters land a light first touch, draw back half a step and then strike for real.
  if (style.combo && motion.close) {
    const first = smooth((p-.33)/.09), back = smooth((p-.43)/.06), second = smooth((p-.50)/.09);
    drive = first*.95-back*.15+second*.20;
  }
  const hold = Math.sin(clamp((p-hitAt)/.09)*Math.PI);
  const recover = smooth((p-hitAt-.09)/.30);
  const approach = (drive*(1+.06*hold) - move.pull*pull*(1-drive))*(1-recover);
  const displacement = reduce.matches ? 0 : reach * approach * (motion.together ? .52 : 1);
  const flight = Math.sin(launch*Math.PI);
  piece.stretch = reduce.matches ? null : [
    1+.07*pull*(1-launch)-.09*flight+.05*hold,
    1-.12*pull*(1-launch)-.07*flight+.07*hold,
    1+.05*pull*(1-launch)+.24*flight-.15*hold];
  const point = piece.home.clone().lerp(enemy.home,displacement);
  const bearing = Math.atan2(enemy.home.x-piece.home.x,enemy.home.z-piece.home.z);
  if (id === 'ombi' && !reduce.matches) {
    point.x += Math.cos(bearing)*approach*.27;
    point.z -= Math.sin(bearing)*approach*.27;
  }
  if (move.side && !reduce.matches) {
    // The curve of a dash or a sweep comes from the legend's own side.
    const curve = Math.sin(clamp((p-.40)/.22)*Math.PI)*move.side*(style.staged ? (piece.side ? -1 : 1) : style.side);
    point.x += Math.cos(bearing)*curve;
    point.z -= Math.sin(bearing)*curve;
  }
  let size = 1, aim = bearing;
  if (style.kind === 'blink' && motion.close && !reduce.matches) {
    // Gone from where it stood, back at the enemy's shoulder, and gone again before the answer comes.
    const out = smooth((p-.28)/.10)*(1-smooth((p-.46)/.07)), home = smooth((p-.70)/.08)*(1-smooth((p-.84)/.09));
    size = Math.max(.001,1-Math.max(out,home));
    if (p > .40 && p < .80) {
      point.copy(piece.home).lerp(enemy.home,reach);
      point.x += Math.cos(bearing)*.42*style.side;
      point.z -= Math.sin(bearing)*.42*style.side;
      aim = Math.atan2(enemy.home.x-point.x,enemy.home.z-point.z);
    } else point.copy(piece.home);
  }
  point.y = terrain.heightAt(point.x,point.z)+.023;
  const rest = baseDirection(piece);
  const aimAtEnemy = smooth(p/.30)*(1-smooth((p-hitAt-.08)/.33));
  const delta = Math.atan2(Math.sin(aim-rest),Math.cos(aim-rest));
  const orientation = rest + delta*aimAtEnemy;
  if (piece.rig) {
    // The body's own attack animation snaps at .59 of its length; a thrower lets go there and the blow lands later.
    const beat = ranged ? (p < .5 ? p*1.18 : .59+(p-.5)*.82) : p;
    const rise = ranged ? .22*smooth(p/.42)*(1-smooth((p-.5)/.12)) : 0;
    const leap = reduce.matches ? 0 : rise + (ranged ? 0 : Math.sin(clamp((p-.43)/.24)*Math.PI)*Math.max(fighters[id].leap,move.lift ? .16 : 0)*(move.lift ?? 1));
    const turnOver = smooth(launch);
    piece.spin = reduce.matches || !move.spin || ranged ? 0 : Math.PI*2*turnOver*(style.staged ? (piece.side ? -1 : 1) : style.side);
    const lean = reduce.matches ? 0 : ranged ? -.16*smooth(p/.40)*(1-smooth((p-.47)/.06))+.2*Math.sin(clamp((p-.47)/.2)*Math.PI)
      : (move.pitch ?? 0)*flight - .10*pull*(1-launch) + (move.tumble ? Math.PI*2*turnOver : 0);
    applyRig(piece,point,'attack',beat,size,orientation,leap,lean);
  } else {
    piece.card.group.position.copy(point);
    piece.card.group.rotation.x = .03 + approach*.46 * (piece.side ? 1 : -1);
  }
  trigger(motion,'gather',motion.close && Boolean(piece.rig) && p>=.03,()=>noise('charge',id));
  trigger(motion,'swing',p>=(motion.warp && !ranged ? motion.warp.from-.03 : .24),()=>{
    if (piece.rig) noise('swing',id);
    if (id !== 'tuffel' && id !== 'skifer' && !motion.close) trace(worldPoint(piece),worldPoint(enemy),hue);
    if (ranged) gather(worldPoint(piece).add(v(0,.2,0)),style.hue,motion.beats ? motion.beats.windUp*.5*authored : (.5-.24)*motion.seconds);
  });
  trigger(motion,'loose',ranged&&p>=.5,()=>{
    loose(piece,enemy,style,motion.beats ? motion.beats.travel*authored : (hitAt-.5)*motion.seconds);
    noise('strike-accent',id);
  });
  trigger(motion,'vanish',style.kind==='blink'&&motion.close&&p>=.30,()=>{
    wisps(worldPoint(piece),style.hue,5,.6,.6);
    burst(worldPoint(piece),style.echo,.9,.25);
  });
  trigger(motion,'appear',style.kind==='blink'&&motion.close&&p>=.46,()=>{
    burst(worldPoint(piece),style.hue,1.1,.25);
    motes(worldPoint(piece),style.echo,14,.6,{ spread:.5, rise:.6, gravity:-.4, size:.08 });
  });
  trigger(motion,'touch',style.combo&&motion.close&&p>=.41,()=>{
    // The first touch of a two-beat attack: a flick, a flinch, no harm done yet.
    enemy.hit = { start: time, fallen: false, from: piece.home.clone(), soft: true };
    slash(worldPoint(enemy).lerp(worldPoint(piece),.25),style.echo,.9*style.grade,style.roll-1.2,.18,.5);
    hitStop(.03);
    noise('swing',id);
  });
  trigger(motion,'slam',p>=.56&&id==='tuffel',()=>{
    ripple(point,hue,1.77,.63);
    ripple(point,0xc0e6ff,2.12,.70);
    sparks(point,hue,31,1.52,.72);
    scatterStone(point);
    jolt(.55);
    noise('slam',id);
  });
  trigger(motion,'shale',p>=.53&&id==='skifer',()=>{
    ripple(point,hue,1.22,.45);
    scatterStone(point);
    noise('slam',id);
  });
  trigger(motion,'branches',p>=.42&&id==='mossum',()=>{
    const impact = point.clone().lerp(enemy.current,.45).add(v(0,.64,0));
    leafBurst(impact,1.04);
  });
  trigger(motion,'signature',p>=.49&&style.staged,()=>strikeEffect(piece,enemy));
  trigger(motion,'grand',p>=.30&&Boolean(grand[id])&&piece.rig,()=>{
    // A Warden gathers itself: the board dims and time slows before the blow.
    slowMo(.34,.4);
    pillar(piece.home,hue,.9);
    ripple(piece.home,hue,1.5,.6);
  });
  trigger(motion,'contact',p>=hitAt,()=>{
    const dealt = motion.hit.damage[enemy.side];
    const weight = clamp((dealt+(motion.hit.fallen[enemy.side] ? 2 : 0))/5);
    // A fighter that still owes its own blow takes this one standing, and falls once it has answered.
    const owes = motion.close && enemy.motion?.type === 'attack' && enemy.motion.target === piece && !enemy.motion.events.has('contact');
    const falls = motion.hit.fallen[enemy.side] && !owes;
    enemy.hit = { start: time, fallen: falls, from: piece.home.clone(), power: clamp(dealt/4) };
    if (motion.hit.fallen[enemy.side] && owes) enemy.doomed = { from: piece.home.clone(), hit: motion.hit };
    if (grand[id] && piece.rig) { grand[id](piece,enemy,hue); jolt(.45,.5); }
    if (motion.finale) {
      // The decisive blow: a long breath of slow motion, a hard push in, and the light drains from the board.
      slowMo(.95,.18);
      jolt(.9,1);
      burst(worldPoint(enemy),0xffffff,2.2,.45);
      streaks(worldPoint(enemy),hue,few(26),2.4,.55);
      ripple(enemy.home,0xffffff,2.6,.6);
    }
    // Both fighters freeze for a few frames on contact; heavier blows hold longer and shake the camera.
    hitStop(motion.close ? (falls ? .25 : dealt >= 3 ? .17 : .12) : falls ? .13 : dealt >= 3 ? .09 : .06);
    // The blow that ends it gets a breath of slow motion once the freeze lets go.
    if (motion.close && falls && !motion.finale) slowMo(.25+.32,.3);
    jolt(falls ? .8 : .22 + dealt*.13, falls ? .9 : .25 + dealt*.12);
    impact(piece,enemy,dealt,falls,ranged ? .08 : .3);
    if (piece.rig && !reduce.matches) strikeMark(piece,enemy,style,weight);
    window.Animyth.soundscape?.impactLayer?.(clamp((dealt+(falls ? 2 : 0))/5));
    if (move.lift > 2.5) { jolt(.35); scatterStone(enemy.home); }
    if (piece.rig) noise(style.heavy || style.kind === 'erupt' ? 'slam' : 'impact',id);
    if (enemy.rig && falls) noise('fall',enemy.id);
    if (motion.hit.fallen[enemy.side] && !motion.hit.fallen[piece.side]) piece.cheer = time+(motion.beats ? .55*authored : (1-hitAt)*(motion.seconds ?? 1.5)+.12);
    impactUi(motion.hit,enemy.side,owes);
    if (motion.close) { woundHud(enemy,dealt); damageNumber(enemy,dealt,motion.hit.fallen[enemy.side] || dealt >= 3); }
  });
}

function awake(piece,motion,p) {
  const hue = unitColor(piece.id);
  if (piece.rig) applyRig(piece,piece.home,'wake',p);
  else piece.card.glowFace.material.opacity = .1 + Math.sin(Math.PI*p)*.52;
  trigger(motion,'charge',p>.11,()=>{
    ripple(piece.home,hue,1.17,.73);
    if (piece.rig) noise('charge',piece.id);
  });
  trigger(motion,'dim',p>.05,()=>{ if (!reduce.matches) { stage.dataset.awakening = ''; dimUntil = realNow()+1.25; } });
  if (!reduce.matches && p > .11 && p < .53) {
    // Gathering power: the body swells and trembles before it breaks loose.
    const gather = smooth((p-.11)/.42);
    piece.stretch = [1+.05*gather,1-.07*gather,1+.05*gather];
    applyRig(piece,piece.home.clone().add(v(Math.sin(time*83)*.012*gather,0,0)),'wake',p);
  } else if (!reduce.matches && p >= .53) {
    const release = Math.exp(-7*(p-.53))*Math.cos(28*(p-.53));
    piece.stretch = [1-.10*release,1+.22*release,1-.10*release];
    applyRig(piece,piece.home,'wake',p);
  }
  trigger(motion,'awake',p>.53,()=>{
    const heart = worldPoint(piece);
    slowMo(.42,.22);
    jolt(.7,1);
    burst(heart,hue,2.6,.5);
    pillar(piece.home,hue,1.1);
    streaks(heart,hue,22,2.2,.5);
    elementImpact(cards[piece.id].faction,heart,piece.home,1,hue);
    ripple(piece.home,0xffffff,2.3,.5);
    ripple(piece.home,hue,1.65,.69);
    flash(heart,hue,1.75,.65);
    sparks(heart,hue,37,1.36,.74);
    if (piece.id==='tuffel') raiseStone(piece.home,piece.side);
    if (piece.id==='mossum') leafBurst(worldPoint(piece),1.42);
    if (piece.rig) noise('awake',piece.id);
    for (const target of motion.neighbours ?? []) trace(worldPoint(piece),worldPoint(target),hue);
  });
}

function updatePiece(piece) {
  piece.home.lerp(piece.wanted, reduce.matches ? 1 : .22);
  piece.stride = 0;
  const stance = piece.stance;
  if (stance && !reduce.matches) {
    // Out to the middle of the bridge for the duel, and home again when it is over.
    const out = smooth((time-stance.start)/stance.walk), back = smooth((time-stance.out)/stance.back);
    const there = out*(1-back);
    piece.home.copy(piece.wanted).lerp(stance.mark,there);
    piece.home.y = terrain.heightAt(piece.home.x,piece.home.z)+.018;
    const moving = out < 1 ? out : back > 0 && back < 1 ? back : 0;
    piece.stride = moving ? Math.abs(Math.sin(moving*Math.PI*3))*Math.sin(moving*Math.PI) : 0;
    if (back >= 1) piece.stance = null;
  } else if (stance) piece.stance = null;
  piece.current.copy(piece.home);
  piece.stretch = null;
  piece.spin = 0;
  const { card, contact, rig, motion, unit } = piece;
  card.group.position.copy(piece.home);
  card.group.scale.setScalar(rig ? 1 : .70);
  card.group.rotation.set(.025, piece.side === 0 ? .10 : -.095, 0);
  card.glowFace.material.opacity = unit.awake ? .22 : .057;
  card.front.material.color.setScalar(1);
  card.group.visible = !rig;
  if (rig?.threshold && !motion?.entrance) rig.threshold.constant = 1000;
  if (rig && motion?.type === 'enter') {
    card.group.visible = time >= motion.start;
    rig.root.visible = false;
    contact.visible = false;
  } else if (rig) {
    const seen = piece.hit ? clamp((time-piece.hit.start)/.48) : 0;
    const down = piece.hit?.fallen ? smooth((time-piece.hit.start)/(piece.stance ? 1.05 : .47)) : 0;
    // Whoever has just felled its opponent gets a moment to be pleased about it.
    const glad = piece.cheer && !piece.hit?.fallen && !piece.doomed && !reduce.matches ? (time-piece.cheer)/1.0 : -1;
    const cheering = glad > 0 && glad < 1 && !(seen > 0 && seen < 1);
    const action = piece.hit?.fallen ? 'fall' : seen > 0 && seen < 1 ? 'hit' : cheering ? 'cheer' : 'idle';
    // A defeated legend folds back into light instead of lying on the stone.
    const fade = action === 'fall' && !reduce.matches ? smooth((down-.45)/.55) : 0;
    if (fade > 0 && !piece.hit.released) {
      piece.hit.released = true;
      const hue = unitColor(piece.id), heart = worldPoint(piece);
      burst(heart,hue,1.5,.42);
      motes(heart,hue,34,1.25,{ spread:.55, rise:1.5, gravity:-.5 });
      motes(heart,0xffffff,12,.9,{ spread:.3, rise:2.1, gravity:-.8, size:.07 });
      if (piece.stance) homeward(piece,heart,hue);
    }
    applyRig(piece,piece.home,action,action === 'fall' ? down : cheering ? glad : seen,1-fade,undefined,fade*.5+piece.stride*.11+(cheering ? Math.abs(Math.sin(glad*Math.PI*2))*.34*(1-glad*.45) : 0));
    if (cheering && !piece.cheered) {
      piece.cheered = true;
      const hue = fightStyle(piece.id).hue;
      ripple(piece.home,hue,1.4,.6);
      motes(worldPoint(piece),fightStyle(piece.id).echo,26,1.1,{ spread:.7, rise:1.8, gravity:2.2, size:.09 });
      streaks(worldPoint(piece),hue,few(10),1.4,.4,.6);
      noise('awake',piece.id);
      if (piece.stance) { window.Animyth.soundscape?.cry?.(piece.id,{ volume:.7 }); woundHud(piece,0,true); }
    }
  } else {
    contact.position.copy(piece.home).add(v(0,.013,0));
    contact.scale.setScalar(.77);
    contact.visible = true;
  }
  if (!motion || time < motion.start) return;
  const age = time - motion.start;
  const d = motion.type==='enter' ? (motion.entrance ? motion.entrance.profile.seconds : 1.63) : motion.type==='attack' ? (rig ? motion.seconds ?? (motion.close ? 1.50 : 1.14) : .73) : rig ? 1.28 : .70;
  const linear = reduce.matches ? 1 : clamp(age/d);
  const p = motion.warp && linear < 1 ? motion.warp.at(linear) : linear;
  if (motion.entrance) signatureEntry(piece,motion,p);
  else if (motion.type==='enter') entry(piece,motion,p);
  if (motion.type==='attack') attack(piece,motion,p);
  if (motion.type==='wake') awake(piece,motion,p);
  if (p>=1) {
    piece.motion = null;
    // It was struck down before its own blow; now that the blow is given, it falls.
    if (piece.doomed) {
      piece.hit = { start: time, fallen: true, from: piece.doomed.from, power: 1 };
      impactUi(piece.doomed.hit,piece.side);
      if (piece.rig) noise('fall',piece.id);
      piece.doomed = null;
    }
  }
}

function processPhase(phase,score) {
  let actor = null;
  let featuredLane = null;
  let duels = [];
  let arrivals = [];
  phaseLabel('');
  if (phase.name === 'reveal') {
    const arrivalsInOrder = cardArrivals(phase);
    for (const event of phase.events.filter(item => item.type === 'play')) {
      const piece = pieces.get(event.side + '-' + event.id);
      if (!piece) continue;
      if (piece.rig) {
        const arrival = arrivalsInOrder.find(item => item.event === event);
        begin(piece,'enter',reduce.matches ? 0 : arrival?.offset ?? event.side*.09);
        if (arrival) {
          piece.motion.entrance = prepareEntrance(piece);
          arrivals.push({ piece, entrance:piece.motion.entrance, start:piece.motion.start });
        }
        if (!actor || piece.lane===preferredLane) actor = piece;
      } else {
        ripple(piece.home,unitColor(piece.id),.68,.54);
        sparks(worldPoint(piece),unitColor(piece.id),12,.59,.55);
      }
    }
    if (actor) phaseLabel(t('stepsOut', { card: cards[arrivals[0]?.piece.id ?? actor.id].name }));
    for (const ability of phase.events.filter(event => event.type === 'ability')) {
      const piece = pieces.get(ability.side + '-' + ability.id);
      if (!piece) continue;
      if (ability.id === 'tuffel') {
        const entrance = piece.motion?.entrance;
        const delay = entrance ? piece.motion.start-time+2.10 : .89;
        progress({ duration:delay, render() {}, clear() {
          const wall = entrance ? piece.home.clone().addScaledVector(entrance.across,1.04) : piece.home;
          raiseStone(wall,piece.side,.72);
          noise('guard',piece.id);
        } });
      }
      if (ability.id === 'bulo') ripple(piece.home,unitColor(piece.id),1.22,.72);
      if (ability.id === 'brontik') ripple(piece.home,unitColor(piece.id),1.25,.78);
      if (ability.id === 'rillik' || ability.id === 'cindervale') {
        const ally = pieces.get(ability.side + '-' + ability.target);
        if (ally) {
          progress({ duration:1.17, render() {}, clear() {
            const hue = unitColor(piece.id);
            trace(worldPoint(piece),worldPoint(ally),hue);
            ripple(ally.home,hue,1.16,.65);
          } });
        }
      }
    }
  } else if (phase.name === 'awaken') {
    for (const event of phase.events.filter(item => item.type === 'wake')) {
      const piece = pieces.get(event.side + '-' + event.id);
      if (!piece) continue;
      begin(piece,'wake',.025);
      piece.motion.neighbours = phase.events.filter(ability => ability.id === event.id && ability.side === event.side && ability.target)
        .map(ability => pieces.get(event.side + '-' + ability.target)).filter(Boolean);
      if (piece.rig && (!actor || piece.lane===preferredLane)) actor = piece;
    }
    if (actor) phaseLabel(cards[actor.id].name + ' · ' + move(actor.id,'wake'));
  } else if (phase.name === 'call') {
    // A Call lands on the legends it touches: rings of its light spread from under each of them.
    for (const [index, event] of phase.events.entries()) {
      const owner = event.kind === 'gale' ? 1 - event.side : event.side;
      for (const id of event.ids ?? []) {
        const piece = pieces.get(owner + '-' + id);
        if (!piece) continue;
        for (const [size, until] of [[1.1, 1.1], [1.7, 1.6], [2.3, 2.1]]) ripple(piece.home, callHues[event.kind], size, until + index * 2.3);
      }
    }
  } else if (phase.name === 'clash') {
    // The rules resolve all lanes together. The camera visits each active duel in turn.
    let opens = time;
    duels = (reduce.matches ? [] : pairedClashes(phase)).map(hit => {
      const plan = duelPlan(hit), duel = { hit, plan, start:opens, length:plan.length,
        pieces:hit.ids.map((id,side)=>pieces.get(side+'-'+id)).filter(Boolean) };
      opens += plan.length;
      if (duel.pieces.length === 2) {
        // They meet in the middle of the bridge, close enough to fill the frame and far enough apart for a lunge.
        const [a,b] = duel.pieces.map(piece => piece.wanted), middle = a.clone().lerp(b,.5), along = b.clone().sub(a).setY(0).normalize();
        const apart = .92+((fighters[hit.ids[0]]?.scale ?? 1)+(fighters[hit.ids[1]]?.scale ?? 1))*.2;
        duel.middle = middle;
        duel.pieces.forEach((piece,side) => {
          if (piece.rig && !piece.rig.bulk) {
            const size = new T.Box3().setFromObject(piece.rig.root).getSize(v(0,0,0));
            piece.rig.bulk = T.MathUtils.clamp(Math.max(size.x,size.y,size.z)/1.25,1,2.2) || 1;
          }
          const mark = middle.clone().addScaledVector(along,(side ? 1 : -1)*apart);
          piece.stance = { mark, start:duel.start, walk:stepIn, out:duel.start+plan.length-.15*authored, back:stepBack };
        });
        duel.middle.y = terrain.heightAt(middle.x,middle.z);
      }
      return duel;
    });
    const heroes = duels[0]?.hit ?? phase.events.find(hit => hit.ids.some(hasRig));
    if (heroes) {
      featuredLane = heroes.lane;
      phaseLabel(heroes.ids.filter(hasRig).map(id => move(id,'strike')).join(' · '));
    }
    for (const hit of phase.events) {
      const fighters = hit.ids.map((id,side) => pieces.get(side + '-' + id));
      for (const [side,piece] of fighters.entries()) {
        const enemy = fighters[1-side];
        if (reduce.matches || !hit.damage[1-side]) impactUi(hit,1-side);
        if (!piece || !enemy || !hit.damage[1-side]) continue;
        const duel = duels.find(item => item.hit===hit);
        const delay = reduce.matches ? 0 : (duel ? duel.start-time+duel.plan.starts[side] : 0) + (piece.rig && piece.id==='ombi' ? .04 : 0);
        begin(piece,'attack',delay,enemy,hit);
        piece.motion.close = Boolean(duel);
        piece.motion.seconds = duel ? duel.plan.beats[side].seconds : attackSeconds(piece.id,false);
        piece.motion.warp = duel && piece.rig ? duelWarp(piece.id,duel.plan.beats[side]) : null;
        piece.motion.beats = duel ? duel.plan.beats[side] : null;
        piece.motion.together = Boolean(duel?.plan.together);
        piece.doomed = null; piece.cheer = null; piece.cheered = false;
        // The last blow of the last duel of the last round gets the finishing-blow camera.
        piece.motion.finale = lastRound && Boolean(duel) && duel === duels.at(-1) && side === duel.plan.order.at(-1);
      }
    }
  } else if (phase.name === 'score') {
    for (const [lane,outcome] of (score?.lanes ?? []).entries()) {
      const x = laneCenters[lane];
      if (outcome.winner) ripple(v(x,terrain.heightAt(x,0)+.04,0),bankColor[outcome.winner===1?0:1],1.28,.63);
    }
  }
  arrivals = arrivals.sort((a,b)=>a.start-b.start);
  const meeting = featuredLane === null ? 0 : (seat(0,featuredLane,0).z+seat(1,featuredLane,0).z)*.5;
  if (duels.length && !reduce.matches) announceClash(duels[0].hit);
  else if (!arrivals.length) delete stage.dataset.shot;
  cinematic = actor || featuredLane !== null ? {
    lane: actor?.lane ?? featuredLane,
    depth: actor ? actor.home.z + (phase.name==='reveal' ? (actor.side ? -.31 : .31) : 0) : meeting,
    phase: phase.name,
    duels,
    arrivals,
    began: time,
    until: duels.length ? duels.at(-1).start+duels.at(-1).length+.25 : time + duration(phase)/1000*speed - .20,
  } : null;
}

function sealedCardTexture(id) {
  if (sealedCards.has(id)) return sealedCards.get(id);
  const surface = document.createElement('canvas');
  surface.width = 200;
  surface.height = 300;
  const ink = surface.getContext('2d');
  const hue = factions[cards[id].faction].color;
  const bronze = ink.createLinearGradient(0,0,180,270);
  bronze.addColorStop(0,'#705a3c');
  bronze.addColorStop(.24,'#171b21');
  bronze.addColorStop(.74,'#131822');
  bronze.addColorStop(1,'#695137');
  ink.fillStyle = bronze;
  ink.fillRect(0,0,200,300);
  for (const [margin,width,color] of [[4,7,'#705130'],[10,3,'#f1bc72'],[20,2,hue]]) {
    ink.lineWidth = width;
    ink.strokeStyle = color;
    ink.beginPath();
    ink.roundRect(margin,margin,200-margin*2,300-margin*2,9);
    ink.stroke();
  }
  ink.save();
  ink.translate(100,150);
  for (const angle of [0,Math.PI/4]) {
    ink.save();
    ink.rotate(angle);
    ink.strokeStyle = hue;
    ink.lineWidth = 2;
    ink.strokeRect(-33,-33,66,66);
    ink.restore();
  }
  ink.strokeStyle = '#ffdda3';
  ink.lineWidth = 4;
  ink.beginPath();
  ink.moveTo(0,-29); ink.quadraticCurveTo(22,-6,0,26); ink.quadraticCurveTo(-30,9,0,-29);
  ink.moveTo(0,-10); ink.quadraticCurveTo(10,4,0,21); ink.quadraticCurveTo(-12,10,0,-10);
  ink.stroke();
  ink.restore();
  const texture = new T.CanvasTexture(surface);
  texture.colorSpace = T.SRGBColorSpace;
  sealedCards.set(id,texture);
  return texture;
}

function drawPlan(view, planned) {
  if (planPreview) {
    planPreview.removeFromParent();
    planPreview.traverse(object => {
      object.geometry?.dispose();
      if (object.material?.map !== glow && !object.userData.sharedMap) object.material?.map?.dispose();
      object.material?.dispose();
    });
    planPreview = null;
  }
  if (!planned || !entryProfiles[planned.id] && planned.id !== 'bulo') return;
  const { id,lane } = planned;
  const local = placementPoint(lane,view.sides[0].board[lane].length);
  const cyan = 0x27f1fd;
  planPreview = new T.Group();
  scene.add(planPreview);
  const paint = (color, opacity) => new T.MeshBasicMaterial({
    color, opacity, transparent:true, side:T.DoubleSide, depthWrite:false, toneMapped:false,
  });
  if (entryProfiles[id]) {
    const seal = mesh(planPreview, new T.MeshBasicMaterial({ map:sealedCardTexture(id), toneMapped:false }),
      new T.PlaneGeometry(.69,1.04),local.x,local.y+.011,local.z,false);
    seal.rotation.set(-Math.PI/2,0,portalYaw(lane,0));
    seal.userData.sharedMap = true;
  }
  if (id !== 'bulo') return;
  const seal = document.createElement('canvas');
  seal.width = seal.height = 96;
  const ink = seal.getContext('2d');
  ink.strokeStyle = '#9ffff4';
  ink.lineWidth = 6;
  ink.lineCap = 'round';
  ink.beginPath();
  ink.moveTo(10,55);
  ink.bezierCurveTo(32,61,24,24,50,24);
  ink.bezierCurveTo(70,24,62,54,86,52);
  ink.moveTo(10,71);
  ink.bezierCurveTo(30,77,30,58,47,63);
  ink.bezierCurveTo(63,68,70,78,87,68);
  ink.stroke();
  const map = new T.CanvasTexture(seal);
  map.colorSpace = T.SRGBColorSpace;
  const glyph = mesh(planPreview,new T.MeshBasicMaterial({
    map, transparent:true, depthWrite:false, toneMapped:false,
  }), new T.PlaneGeometry(.79,.71),local.x,local.y+.057,local.z,false);
  glyph.rotation.x = -Math.PI/2;
  const destination = Animyth.battle.waveDestination(view.sides[1].board,lane);
  if (destination === undefined) return;
  const start = terrainSeat(1,lane,0).add(v(0,.62,0));
  const end = terrainSeat(1,destination,0).add(v(0,.15,0));
  const curve = new T.QuadraticBezierCurve3(start,start.clone().lerp(end,.5).add(v(0,1.08,-.35)),end);
  mesh(planPreview,paint(cyan,.21),new T.TubeGeometry(curve,32,.057,6,false),0,0,0,false);
  mesh(planPreview,paint(cyan,.89),new T.TubeGeometry(curve,32,.021,6,false),0,0,0,false);
  const arrow = mesh(planPreview,paint(cyan,.87),new T.ConeGeometry(.115,.30,4),end.x,end.y,end.z,false);
  arrow.quaternion.setFromUnitVectors(v(0,1,0),curve.getTangent(1));
}

function sync(view, phase, score, planned = null) {
  latest = { view, phase, score, planned };
  lastRound = view.round >= (view.rounds ?? 6);
  if (!renderer) return;
  time = now();
  const keys = new Set();
  for (const [side,team] of view.sides.entries()) for (const [lane,list] of team.board.entries()) for (const [row,unit] of list.entries()) {
    const key = side + '-' + unit.id;
    keys.add(key);
    if (!pieces.has(key)) {
      const piece = spawn(unit.id,side);
      piece.home.copy(terrainSeat(side,lane,row));
      if (piece.rig) piece.rig.root.visible = false;
      pieces.set(key,piece);
      // A legend that is on the board before its model has arrived (a Warden at the start of a match)
      // stands as its card first, then steps out of it as soon as the model is here.
      if (!piece.rig && Object.hasOwn(fighters,unit.id)) void loadLegendModels([unit.id]).then(function upgrade() {
        const old = pieces.get(key);
        if (!old || old.rig || old !== piece) return;
        if (old.motion || latest.phase) { setTimeout(upgrade,900); return; }
        release(old);
        pieces.delete(key);
        sync(latest.view,latest.phase,latest.score,latest.planned);
        const fresh = pieces.get(key);
        if (!fresh?.rig) return;
        begin(fresh,'enter',.1);
        if (entryProfiles[fresh.id]) fresh.motion.entrance = prepareEntrance(fresh);
      }).catch(()=>{});
    }
    const piece = pieces.get(key);
    piece.unit = unit;
    piece.lane = lane;
    piece.row = row;
    piece.wanted.copy(terrainSeat(side,lane,row));
  }
  for (const [key,piece] of pieces) if (!keys.has(key)) {
    release(piece);
    pieces.delete(key);
  }

  overlay = [...stage.querySelectorAll('[data-anchor]')].map(element => {
    const [kind,a,b,c] = element.dataset.anchor.split('-');
    const isDrop = kind === 'drop';
    const point = isDrop ? placementPoint(Number(a),Number(b))
      : kind === 'seat' ? terrainSeat(Number(a),Number(b),Number(c)).add(v(0,.05,a === '0' ? .43 : .37))
      : approachAnchor(Number(a),[-.02,.12,.46][Number(a)]);
    if (kind === 'lane') point.y = terrain.heightAt(point.x,point.z)+.065;
    const clearance = isDrop ? 61 : kind === 'lane' ? 27 : a === '0' ? 79 : 0;
    return { element, point, clearance, kind, far:kind === 'seat' && a !== '0', dropLane:isDrop ? Number(a) : null,
      piece:pieces.get(element.dataset.pawn), gutter:element.offsetWidth/2+8, half:element.offsetHeight/2,
      own:kind === 'seat' && a === '0' ? Number(b) : kind === 'lane' ? Number(a) : null, rank:kind === 'lane' ? -1 : Number(c) };
  });
  dropFields.sync(overlay);
  stage.dataset.phase = phase?.name ?? 'idle';
  stage.dataset.legends = [...pieces.values()].filter(piece => piece.rig).map(piece => piece.side + '-' + piece.id).join(' ');
  orbitButton.disabled = Boolean(phase) || view.outcome !== null || !currentPair();
  if (orbitButton.disabled) resetOrbit();
  stage.toggleAttribute('data-plan',Boolean(planned));
  if (!phase || phase.name === 'score') {
    phaseLabel('');
    delete stage.dataset.shot;
  }
  if (phase && phase !== lastPhase) processPhase(phase,score);
  lastPhase = phase;
  drawPlan(view,planned);
  projectOverlay();
}

function resize() {
  const dims = stage.getBoundingClientRect();
  if (!dims.width || !dims.height) return;
  width = dims.width;
  height = dims.height;
  renderer.setSize(width,height,false);
  composer.setSize(width,height);
  measureDock();
  projectOverlay();
}

function measureDock() {
  dockTop = handPanel.getBoundingClientRect().top;
}

function focusedLane() {
  if (orbit>=0) return currentPair()?.[0].lane;
  if (!cinematic || time>=cinematic.until || reduce.matches) return;
  const duel = currentDuel();
  if (duel) return duel.hit.lane;
  return cinematic.arrivals.findLast(item => time>=item.start)?.piece.lane;
}

function projectOverlay(lane = focusedLane()) {
  const placed = [];
  for (const entry of overlay) {
    const { element,point,clearance,piece,gutter } = entry;
    // In a duel only the two who fight keep their plates; a supporter behind the camera would be pinned to the screen's edge.
    // They stay alone until the round is counted, so no plate flickers back while the camera pulls away.
    const fighting = currentDuel() ?? (lane === undefined && stage.dataset.phase === 'clash' && !reduce.matches ? cinematic?.duels.at(-1) : null);
    const onCamera = !piece || (fighting ? fighting.pieces.includes(piece) : lane === undefined || piece.lane === lane);
    element.toggleAttribute('data-off-camera',!onCamera);
    if (!onCamera) continue;
    helper.copy(point);
    if (lane !== undefined && piece?.rig) helper.copy(piece.current).add(v(0,.05,.33));
    // On an upright phone the camera looks steeply down on a duel, so a plate at the feet would lie on the fighters.
    // There it stands beside the body, on the side away from your legend's hearts.
    const besideDuel = fighting && piece?.rig && lane !== undefined && width/height < .85;
    let shift = 0;
    if (besideDuel) {
      const away = -(fighting.side ?? 1), bulk = piece.rig.bulk ?? 1;
      const right = v(camera.matrixWorld.elements[0],0,camera.matrixWorld.elements[2]).normalize();
      helper.copy(piece.current).addScaledVector(right,away*(.3+.22*bulk)).add(v(0,.42,0));
      shift = away*(gutter-4);
    }
    helper.project(camera);
    const x = T.MathUtils.clamp((helper.x+1)*width*.5+shift,gutter,width-gutter);
    // An upright phone looks almost straight down, so a plate pinned at a creature's feet would lie on top of it.
    // There the lane names and plates move down the screen into the open strip above the hand.
    const upright = lane === undefined && width < 900 && width/height < .85;
    const drop = !upright ? 0 : entry.kind === 'lane' ? tune('label',30) : entry.kind === 'seat' ? (entry.far ? tune('farplate',24) : tune('plate',30)) : 0;
    const projected = (1-helper.y)*height*.5+drop;
    const y = clearance && lane===undefined ? Math.min(projected,dockTop-clearance) : projected;
    placed.push({ entry, x, y });
  }
  // In the overview your own plates in one lane are stacked from the lane's name upward, so none lies on top of another.
  if (lane === undefined) for (const index of [0,1,2]) {
    const column = placed.filter(item => item.entry.own === index && item.entry.half).sort((a,b) => (a.entry.rank < 0 ? -1 : b.entry.rank < 0 ? 1 : b.entry.rank-a.entry.rank));
    let ceiling = Infinity;
    for (const item of column) {
      if (item.entry.rank >= 0) item.y = Math.min(item.y,ceiling-item.entry.half-3);
      ceiling = Math.min(ceiling,item.y-item.entry.half);
    }
  }
  for (const { entry,x,y } of placed) {
    entry.element.style.setProperty('--pin-x', x.toFixed(1)+'px');
    entry.element.style.setProperty('--pin-y', y.toFixed(1)+'px');
  }
}

const tuneQuery = new URLSearchParams(location.search);
const tune = (key,value) => tuneQuery.has(key) ? Number(tuneQuery.get(key)) : value;
let lastCamera = 0;
// Which side of the bridge the duel is watched from. Each arena has its own towers and rocks, so the camera
// looks from both sides once and takes the one with a clear view of both fighters.
const sightRay = new T.Raycaster();
function duelSide(duel,angle,reach,rise) {
  if (duel.side) return duel.side;
  const mine = new Set(duel.pieces.flatMap(piece => [piece.rig?.root,piece.card.group,piece.contact]).filter(Boolean));
  const own = object => { for (let at = object; at; at = at.parent) if (mine.has(at)) return true; return false; };
  const blocked = sign => {
    const eye = v(duel.middle.x+Math.sin(angle*sign)*reach,duel.middle.y+rise,duel.middle.z+Math.cos(angle*sign)*reach);
    let count = 0;
    for (const piece of duel.pieces) for (const lift of [.25,.9]) {
      const mark = piece.stance.mark.clone().add(v(0,lift,0)), way = mark.clone().sub(eye);
      sightRay.set(eye,way.clone().normalize());
      sightRay.far = way.length()-.35;
      sightRay.camera = camera;
      count += sightRay.intersectObjects(scene.children,true).filter(hit => hit.object.isMesh && hit.object.visible
        && !hit.object.material?.transparent && !own(hit.object)).length ? 1 : 0;
    }
    return count;
  };
  // Outside the board first on the side bridges, where nothing stands between; the middle bridge takes either.
  const first = duel.hit.lane === 0 ? -1 : 1;
  let pick = first;
  try { const a = blocked(first); if (a && blocked(-first) < a) pick = -first; } catch { /* a view is still chosen */ }
  return duel.side = pick;
}
function viewCamera() {
  const aspect = width/height;
  const narrow = width < 900 || aspect < .85;
  const observed = orbit<0 ? null : currentPair();
  const focusNow = !reduce.matches && cinematic && cinematic.until>time;
  const arrival = focusNow && cinematic.arrivals.findLast(item => time >= item.start);
  const duel = currentDuel();
  const close = observed || duel;
  const duelists = !observed && duel ? duel.pieces : [];
  const bridgeDuel = duel?.hit.lane===1;
  const tallArrival = arrival && (arrival.piece.lane===1 || arrival.piece.id==='kazrith');
  const age = focusNow ? time-(duel?.start ?? cinematic.began) : 0;
  const lane = observed ? observed[0].lane : arrival ? arrival.piece.lane : duel?.hit.lane ?? cinematic?.lane;
  const target = focusNow ? 1 : 0;
  // Easing is written per 60th of a second and scaled by real frame time, so a slow device keeps up with the action.
  const cameraNow = realNow(), frames = T.MathUtils.clamp((cameraNow-lastCamera)*60,.25,12);
  lastCamera = cameraNow;
  const perFrame = reduce.matches ? 1 : arrival ? .15 : narrow ? .13 : .092;
  const response = 1-Math.pow(1-perFrame,frames);
  shot += ((observed ? 1 : target)-shot)*response;
  if (arrival) {
    const key = 'entry-'+arrival.piece.id;
    if (stage.dataset.shot !== key) {
      stage.dataset.shot = key;
      phaseLabel(t('stepsOut', { card:cards[arrival.piece.id].name }));
    }
  }
  if (duel) announceClash(duel.hit);
  const entranceTarget = arrival
    ? arrival.entrance.origin.clone().lerp(arrival.piece.home,.52+.29*smooth((time-arrival.start-.97)/.69))
    : null;
  // When one of them is left standing, the camera goes to it for its moment.
  const victor = null;
  const gladOne = duelists.find(piece => piece.cheer && !piece.hit?.fallen && !piece.doomed && time >= piece.cheer-.2) ?? null;
  const gladness = gladOne ? smooth((time-gladOne.cheer+.2)/.5) : 0;
  // The duel is watched from one place: behind and beside your own legend, looking down the bridge at its opponent.
  const duelTarget = duelists.length === 2 && duel.middle ? duel.middle.clone() : null;
  if (duelTarget && gladOne) duelTarget.lerp(gladOne.current,.45*gladness).setY(duel.middle.y);
  const walkedIn = duelTarget ? smooth((time-duel.start)/(stepIn*1.15)) : 1;
  const focusX = entranceTarget?.x ?? duelTarget?.x ?? (observed || focusNow ? laneCenters[lane]*(narrow ? .99 : .94) : 0);
  focus += (focusX-focus)*response;
  const upright = narrow && aspect < .85;
  // A wide screen sees the two more from the side, an upright one more from behind: either way both fit, as large as they can.
  const wideScreen = clamp((aspect-1)/.8);
  const duelYaw = tune('dyaw',upright ? .36 : .70+.28*wideScreen);
  // Big bodies need a wider frame and a camera that stands further back.
  const bulk = duelTarget ? Math.max(1,...duelists.map(piece => piece.rig?.bulk ?? 1)) : 1;
  const duelRise = tune('drise',upright ? 6.6 : 5.0-.75*wideScreen)*(.75+.25*bulk), duelReach = tune('dreach',upright ? 8.4 : 9.0)*(.75+.25*bulk);
  const sweep = close && !observed ? smooth(age/(duel?.length ?? 2.62)) : 0;
  const shotYaw = observed ? orbitYaw : arrival ? arrival.entrance.angle-.25+.30*smooth((time-arrival.start)/1.9)
    : duelTarget ? duelYaw*duelSide(duel,duelYaw,duelReach,duelRise)
    : close ? (bridgeDuel ? -1.39-.16*sweep : lane===2 ? -1.01-.32*sweep : .80+.69*sweep)
    : focusNow && cinematic.phase==='clash' ? (lane === 2 ? -.53 : .58)
    : focusNow ? .56 : overviewYaw;
  yaw += Math.atan2(Math.sin(shotYaw-yaw),Math.cos(shotYaw-yaw))*response;
  const realT = realNow(), shakeStep = Math.min(.1,realT-lastShake);
  lastShake = realT;
  trauma = Math.max(0,trauma-shakeStep*1.7);
  punch = Math.max(0,punch-shakeStep*3.4);
  const tremor = reduce.matches ? 0 : trauma*trauma;
  aim += ((observed ? .02 : entranceTarget?.z ?? duelTarget?.z ?? (focusNow ? cinematic.depth : narrow ? (aspect < .85 ? tune('z',-1.1) : .60) : arenaOverview.lookDepth))-aim)*response;
  // On tablet-shaped screens the hand covers more of the lower board, so the overview steps back until the whole field sits between the scoreboard and the hand.
  const squarish = narrow ? 0 : clamp((1.72-aspect)/.36);
  const overview = (narrow ? (aspect < .85 ? tune('w',15.1) : 13.45) : aspect > 2.05 ? 16.3 : arenaOverview.fieldWidth)*(1+.30*squarish);
  const push = 0;
  const separation = duelTarget && !victor ? duelists[0].current.clone().sub(duelists[1].current) : null;
  const projectedSpan = separation ? Math.abs(separation.x*Math.cos(yaw)-separation.z*Math.sin(yaw)) : 0;
  // Before and after the blow the frame holds everyone in the lane, so a supporter is never cut in half at the edge.
  let laneSpan = 0;
  if (duelTarget) for (const piece of pieces.values()) {
    if (piece.lane !== duel.hit.lane) continue;
    const at = piece.current ?? piece.home;
    laneSpan = Math.max(laneSpan,Math.abs((at.x-duelTarget.x)*Math.cos(yaw)-(at.z-duelTarget.z)*Math.sin(yaw)));
  }
  const combatWidth = Math.max(narrow ? 5.85-2.25*push : 6.75-2.3*push, projectedSpan+(narrow ? 2.3 : 3.0),
    (1-push)*(laneSpan*2+(narrow ? 1.5 : 1.9)));
  // Wide enough for both of them on a wide screen, tall enough for both on an upright one.
  const duelWidth = duelTarget ? Math.max(tune('dw',upright ? 3.1 : 4.0),tune('dh',upright ? 2.6 : 3.9-.6*wideScreen)*aspect)*(.62+.38*bulk)*(1+.42*(1-walkedIn))*(1-.16*gladness) : 0;
  const cut = arrival ? (narrow ? 4.65 : 5.5) : duelTarget ? duelWidth : close ? combatWidth : (narrow ? 6.70 : 8.00);
  const viewWidth = (overview - shot*(overview-cut))*(1-.055*punch*punch);
  const viewHeight = viewWidth/aspect;
  const sway = reduce.matches ? 0 : Math.sin((time-clockStart)*.29)*.09;
  const atX = focus;
  const atZ = aim;
  // Upright phones look down on the board more steeply so it fills the open part of the screen; close-ups come back down to eye level.
  const overviewHeight = narrow ? (aspect < .85 ? tune('h',15.5) : 9.75) : arenaOverview.elevation;
  const closeHeight = (narrow ? 9.75 : arenaOverview.elevation)-(arrival ? (narrow ? 6.0 : 2.74)
    : close ? (narrow ? 5.15+push*.48 : 2.08+push*1.0) : (narrow ? 3.45 : 1.98));
  const cameraHeight = overviewHeight+shot*((duelTarget ? duelTarget.y+duelRise : closeHeight)-overviewHeight);
  const cameraDistance = duelTarget ? duelReach+(1-shot)*(arenaOverview.distance-duelReach) : bridgeDuel ? 6.12+(1-shot)*5.68 : arenaOverview.distance;
  camera.position.set(atX + Math.sin(yaw)*cameraDistance + sway+(Math.sin(realT*61)+Math.sin(realT*97.3+1.3))*.05*tremor,
    cameraHeight+(bridgeDuel && !duelTarget ? .35*shot : 0)+(Math.sin(realT*73+2.1)+Math.sin(realT*113.7))*.055*tremor,atZ + Math.cos(yaw)*cameraDistance);
  center.set(atX,duelTarget ? (narrow ? .58 : arenaOverview.lookHeight)*(1-shot)+shot*(duelTarget.y+tune('dlook',.9)) : (narrow ? .58 : arenaOverview.lookHeight)+shot*(tallArrival ? .90 : arrival ? .61 : .48),atZ);
  camera.aspect = aspect;
  camera.fov = T.MathUtils.radToDeg(2*Math.atan(viewHeight/(2*camera.position.distanceTo(center))));
  camera.lookAt(center);
  // A mild lens shift uses the reference's composition at the overview angle.
  const overviewShift = narrow ? 0 : 1-shot;
  // Upright phones: the hand covers the lower part of the screen, so the board is lifted into the open part above it.
  const lift = narrow && aspect < .85 ? tune('lift',.035)*(1-shot) : 0;
  camera.setViewOffset(width,height,width*arenaOverview.shiftX*overviewShift,height*(arenaOverview.shiftY*overviewShift+lift),width,height);
  camera.updateMatrixWorld();
  const keyDirection = yaw+.4;
  const mark = center.x;
  portraitKey.position.set(mark+Math.sin(keyDirection)*3.7,3.8,center.z+Math.cos(keyDirection)*4.4);
  portraitKey.target.position.set(mark,.93,center.z+.18);
  portraitKey.intensity = 24+60*shot;
  portraitRim.position.set(mark-Math.sin(keyDirection)*3.3,3.4,center.z-Math.cos(keyDirection)*3.4);
  portraitRim.target.position.set(mark,1.12,center.z-.28);
  portraitRim.intensity = 8+30*shot;
  const awayFromSun = clamp(.5-.5*(Math.sin(yaw)*-.863+Math.cos(yaw)*.505));
  shotFill.position.set(center.x+Math.sin(yaw)*8,6.5,center.z+Math.cos(yaw)*8);
  shotFill.target.position.copy(center);
  shotFill.intensity = shot*tune('fill',2.1)*awayFromSun;
}

function animate(timestamp) {
  frame = requestAnimationFrame(animate);
  draw(timestamp);
}
function draw(timestamp) {
  // The world globe covers the whole screen while it is open; drawing the arena under it would only cost frames.
  if (!renderer || restored || (document.hidden && !driven) || document.body.classList.contains('world-open')) return;
  // Twenty slow frames in a row switch the lighter effects on for the rest of the session.
  if (!lite && lastFrame) {
    const gap = timestamp-lastFrame;
    slowFrames = gap > 30 && gap < 1500 ? slowFrames+1 : gap >= 1500 ? slowFrames : 0;
    if (slowFrames >= 20) { lite = true; renderer.setPixelRatio(1); resize(); }
  }
  lastFrame = timestamp;
  time = now();
  if (dimUntil && realNow() > dimUntil) { dimUntil = 0; delete stage.dataset.awakening; }
  viewCamera();
  updateDuelHud();
  const lane = focusedLane();
  for (const piece of pieces.values()) {
    updatePiece(piece);
    const visible = lane===undefined || piece.lane===lane || Boolean(currentDuel());
    if (!visible) {
      if (piece.rig) piece.rig.root.visible = false;
      piece.contact.visible = false;
      piece.card.group.visible = false;
    }
  }
  for (let index = visuals.length-1; index>=0; index--) {
    const item = visuals[index];
    const p = clamp((time-item.start)/item.duration);
    item.render(p);
    if (p>=1) {
      visuals.splice(index,1);
      item.clear();
    }
  }
  dropFields.update(time,reduce.matches,Animyth.placement?.aimedLane() ?? null);
  terrain.update(time-clockStart,reduce.matches);
  projectOverlay(lane);
  renderer.info.reset();
  if (width < 790 || reduce.matches) renderer.render(scene,camera);
  else composer.render();
  if (!stage.dataset.live) stage.dataset.live = '1';
}

async function initializeArena() {
  try {
    // Only the board is needed for the first picture. Creatures are fetched for the battle that is set up (see warm).
    const source = await loadTripoTerrain();
    renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1,1.35));
    renderer.localClippingEnabled = true;
    renderer.info.autoReset = false;
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFShadowMap;
    composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene,camera));
    composer.addPass(new UnrealBloomPass(new T.Vector2(320,180),.29,.50,.92));
    composer.addPass(new OutputPass());
    terrain = buildMatchTerrain(scene,glow,source);
    terrain.setPlace(wantedPlace ?? window.Animyth.place ?? 'ember');
    boardUp();
    // The first battle was set up before this script arrived; fetch its hands now.
    if (window.Animyth.bodies) setTimeout(() => void window.Animyth.arena.warm(window.Animyth.bodies),0);
    document.body.classList.add('battle-live');
    stage.dataset.renderer = 'ready';
    canvas.addEventListener('webglcontextlost',event=>{
      event.preventDefault();
      restored = true;
      delete stage.dataset.renderer;
      document.body.classList.remove('battle-live');
      orbitButton.disabled = true;
      resetOrbit();
      status.textContent = t('flatBoard');
    });
    canvas.addEventListener('webglcontextrestored',()=>{
      restored = false;
      document.body.classList.add('battle-live');
      stage.dataset.renderer = 'ready';
      status.textContent = t('frontFight');
      if (latest) sync(latest.view,undefined,latest.score,latest.planned);
      resize();
    });
    new ResizeObserver(resize).observe(stage);
    new ResizeObserver(measureDock).observe(handPanel);
    resize();
    if (latest) sync(latest.view,latest.phase,latest.score,latest.planned);
    try {
      // Every effect is shown once far under the board and its shaders built now, so none is built in the middle of a fight.
      const deep = v(0,-60,0), deeper = v(1.5,-60,0);
      ripple(deep,0xffffff,1,.1); flash(deep,0xffffff,1,.1); sparks(deep,0xffffff,4,1,.1); burst(deep,0xffffff,1,.1); streaks(deep,0xffffff,4,1,.1);
      motes(deep,0xffffff,4,.1); pillar(deep,0xffffff,.1); energyRibbon(deep,deeper,0xffffff,.2,.04,.1); slash(deep,0xffffff,1,0,.1); shockRing(deep,0xffffff,1,.1);
      gather(deep,0xffffff,.1); projectile(deep,deeper,0xffffff,.1,{ rock:true }); spikes(deep,'grove',.1); scatterStone(deep); leafBurst(deep,.5); trace(deep,deeper,0xffffff);
      renderer.compile(scene,camera);
    } catch(error) { console.warn('Effects could not be prepared ahead.',error); }
    frame = requestAnimationFrame(animate);
  } catch(error) {
    renderer = undefined;
    if (frame) cancelAnimationFrame(frame);
    status.textContent = t('flatBoard');
    console.warn('The 3D arena could not start.',error);
  }
}
window.Animyth.arena = {
  sync,
  // Tap to skip a showpiece: time jumps past it and the board lights up again.
  skip() { clock += 1.6; slowUntil = 0; frozenUntil = 0; dimUntil = 0; delete stage.dataset.awakening; },
  resetOrbit,
  preferLane,
  placeAt(lane) {
    const point = dropFields.land(lane,now());
    if (!renderer || !point || reduce.matches) return;
    sparks(point.clone().add(v(0,.09,0)),0xffc36c,24,1.05,.59);
    flash(point.clone().add(v(0,.075,0)),0xffbd67,1.47,.38);
  },
  async prepare(ids) {
    const loads = await Promise.allSettled([...new Set(ids.filter(Boolean))].map(id=>loadLegendModels([id])));
    for (const load of loads) if (load.status==='rejected') console.warn('Could not load a combat model.',load.reason);
  },
  duration: phase => renderer && !restored ? duration(phase) : phaseFallback[phase.name],
  // Developer aid: stand two legends on a lane and play their duel, to look at one pairing without playing up to it.
  async rehearse(a,b,{ lane = 1, damage = [2,2], fallen = [false,false] } = {}) {
    await this.prepare([a,b]);
    const board = id => [0,1,2].map(index => index === lane ? [{ id, awake:false, life:3, power:2 }] : []);
    const view = { round:1, rounds:4, outcome:null, sides:[{ board:board(a) },{ board:board(b) }] };
    sync(view);
    await new Promise(done => setTimeout(done,700));
    const phase = { name:'clash', events:[{ lane, ids:[a,b], damage, fallen }] };
    sync(view,phase);
    return { seconds: duration(phase)/1000, plan: duelPlan(phase.events[0]), styles: [a,b].map(id => fightStyle(id).kind) };
  },
  style: id => fightStyle(id),
  // Developer aid: one legend alone, seen from the side, through every beat of an action. Rows are actions.
  async poses(id,actions = ['attack','hit','fall','cheer','idle'],{ frames = 8, classic = false, turn = Math.PI/2, from = 0, to = 1 } = {}) {
    await this.prepare([id]);
    const rig = buildLegendModel(id,{ classic }), studio = new T.Scene();
    studio.background = new T.Color(0x2a2f3a);
    studio.add(new T.HemisphereLight(0xffffff,0x8a8f99,6));
    const sun = new T.DirectionalLight(0xffffff,7); sun.position.set(2,4,3); studio.add(sun);
    studio.add(rig.root);
    rig.root.rotation.y = turn;
    const lens = new T.OrthographicCamera(-1.5,1.5,1.55,-.45,.1,30);
    lens.position.set(0,.6,8); lens.lookAt(0,.6,0);
    const cell = 240, sheet = document.createElement('canvas');
    sheet.width = cell*frames; sheet.height = cell*actions.length;
    const pen = sheet.getContext('2d'), style = fightStyle(id), kind = style.kind+(style.combo ? '+' : '');
    const target = new T.WebGLRenderTarget(cell*2,cell*2), pixels = new Uint8Array(cell*cell*16), image = pen.createImageData(cell*2,cell*2);
    const stamp = document.createElement('canvas'); stamp.width = stamp.height = cell*2;
    for (const [row,action] of actions.entries()) for (let index = 0; index < frames; index++) {
      const progress = action === 'idle' ? 0 : from+(to-from)*index/(frames-1);
      rig.pose({ t: action === 'idle' ? index*.9 : 1, action, progress, charged:false, facing:1, style:kind, hand:style.side, power:.7 });
      renderer.setRenderTarget(target); renderer.render(studio,lens);
      renderer.readRenderTargetPixels(target,0,0,cell*2,cell*2,pixels); renderer.setRenderTarget(null);
      for (let y = 0; y < cell*2; y++) image.data.set(pixels.subarray((cell*2-1-y)*cell*8,(cell*2-y)*cell*8),y*cell*8);
      stamp.getContext('2d').putImageData(image,0,0);
      pen.drawImage(stamp,index*cell,row*cell,cell,cell);
      pen.fillStyle = '#fff'; pen.font = '12px sans-serif'; pen.fillText(action+' '+progress.toFixed(2),index*cell+5,row*cell+14);
    }
    target.dispose();
    document.getElementById('filmSheet')?.remove();
    const shown = new Image();
    shown.id = 'filmSheet'; shown.src = sheet.toDataURL('image/jpeg',.9);
    shown.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;object-fit:contain;background:#000;z-index:99999';
    shown.onclick = () => shown.remove();
    document.body.append(shown);
    return { kind, bones: Boolean(rig.bones), about: rig.about };
  },
  // Developer aid: a contact sheet of one duel, frame by frame, laid over the page until it is clicked.
  async film(a,b,{ frames = 12, cols = 4, from = .3, to = null, crop = 1, ...options } = {}) {
    const told = await this.rehearse(a,b,options);
    const begin = now(), end = to ?? told.plan.length+.5;
    const cell = [Math.round(width/cols),Math.round(height/cols)];
    const sheet = document.createElement('canvas');
    sheet.width = cell[0]*cols; sheet.height = cell[1]*Math.ceil(frames/cols);
    const pen = sheet.getContext('2d');
    manual = true;
    try {
      for (let index = 0; index < frames; index++) {
        const at = from+(end-from)*index/(frames-1);
        // A few passes per frame let the camera, which eases by real time, catch up with the jump.
        for (let pass = 0; pass < 5; pass++) { clock = begin+at-(4-pass)*.004; lastCamera = realNow()-.1; draw(performance.now()); }
        pen.drawImage(canvas,canvas.width*(1-crop)/2,canvas.height*(1-crop)*.62,canvas.width*crop,canvas.height*crop,(index%cols)*cell[0],Math.floor(index/cols)*cell[1],cell[0],cell[1]);
        pen.fillStyle = '#fff'; pen.font = '14px sans-serif'; pen.fillText(at.toFixed(2),(index%cols)*cell[0]+6,Math.floor(index/cols)*cell[1]+16);
      }
    } finally { manual = false; lastReal = realNow(); }
    document.getElementById('filmSheet')?.remove();
    const shown = new Image();
    shown.id = 'filmSheet'; shown.src = sheet.toDataURL('image/jpeg',.85);
    shown.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;object-fit:contain;background:#000;z-index:99999';
    shown.onclick = () => shown.remove();
    document.body.append(shown);
    return told;
  },
  setSpeed(value) { speed = 1.25 * value; },
  // A picture of the arena as it is this instant, for tests that cannot rely on the screen being shown.
  snap(wide = 240) {
    draw(performance.now());
    const shot = document.createElement('canvas');
    shot.width = wide; shot.height = Math.round(wide*height/width);
    shot.getContext('2d').drawImage(canvas,0,0,shot.width,shot.height);
    return shot.toDataURL('image/jpeg',.7);
  },
  // For testing in a window that is not on screen: draws on a timer, since a hidden page gets no animation frames.
  drive(on = true) { clearInterval(driven); driven = on ? setInterval(() => draw(performance.now()),16) : 0; return Boolean(driven); },
  // Resolves when the duels of this phase have played to their end on the arena's own clock, freezes and slow motion included.
  settled() {
    return new Promise(done => {
      const check = () => !cinematic?.duels.length || now() >= cinematic.until ? done() : setTimeout(check,50);
      check();
    });
  },
  tier: () => lite ? 'light' : 'full',
  // Numbers for the performance budget: draw calls and triangles of the last frame.
  stats: () => renderer ? { calls: renderer.info.render.calls, triangles: renderer.info.render.triangles, textures: renderer.info.memory.textures, geometries: renderer.info.memory.geometries, tier: lite ? 'light' : 'full' } : null,
  // Developer aid for the performance budget: what the scene is made of, grouped by its top-level parts.
  // Which realm the arena stands in. Asked for before the arena is built, it is applied the moment it stands.
  // A place's rule made visible: a ring of the place's light rises under every legend standing on the board.
  bloom(hue = 0xb9f08a) { if (renderer && !restored) for (const piece of pieces.values()) if (piece.home) { ripple(piece.home,hue,1.25,.9); ripple(piece.home,0xffffff,.7,.5); } },
  setPlace(id) { wantedPlace = id; terrain?.setPlace(id); return places[id]?.name ?? places.ember.name; },
  // Called when a battle is set up: every creature that is not in it gives its graphics memory back.
  rest(keep) { restLegends(keep); },
  // Fetches a battle's creatures one after another, in the order given (the hand first), so the first card played
  // already has its body. One at a time keeps a phone's connection free for whatever the player does meanwhile.
  async warm(ids) {
    const round = warming = Symbol('warm');
    await boardReady;
    for (const id of new Set(ids)) {
      if (round !== warming) return;
      try { await loadLegendModels([id]); window.Animyth.trail?.mark('model',id); } catch (error) { console.warn('Could not load a combat model.',error); window.Animyth.trail?.mark('model-failed',id); }
    }
  },
  census() {
    const groups = {};
    scene?.traverseVisible(object => {
      if (!object.isMesh && !object.isPoints && !object.isSprite && !object.isLine) return;
      let top = object; while (top.parent && top.parent !== scene) top = top.parent;
      let path = object, names = []; while (path && path !== scene && names.length < 3) { if (path.name) names.unshift(path.name); path = path.parent; }
      const key = (top.name || top.type) + ' / ' + (names[0] ?? '');
      const row = groups[key] ??= { meshes: 0, shadow: 0, tris: 0, materials: new Set(), geometries: new Set(), instanced: 0 };
      const geo = object.geometry, tris = geo ? (geo.index ? geo.index.count : geo.attributes.position?.count ?? 0) / 3 : 0;
      row.meshes++; if (object.castShadow) row.shadow++; row.tris += tris * (object.isInstancedMesh ? object.count : 1);
      if (object.isInstancedMesh) row.instanced++;
      for (const m of [].concat(object.material ?? [])) row.materials.add(m.uuid); if (geo) row.geometries.add(geo.uuid);
    });
    return Object.entries(groups).map(([name, r]) => ({ name, meshes: r.meshes, shadow: r.shadow, tris: Math.round(r.tris), materials: r.materials.size, geometries: r.geometries.size, instanced: r.instanced })).sort((a, b) => b.meshes - a.meshes);
  },
  audio: playPhaseAudio,
};
void initializeArena();
