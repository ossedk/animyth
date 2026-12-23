import * as T from '../showcase/vendor/three/build/three.module.min.js';
import { EffectComposer } from '../showcase/vendor/three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from '../showcase/vendor/three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from '../showcase/vendor/three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from '../showcase/vendor/three/addons/postprocessing/OutputPass.js';
import { overview as arenaOverview } from './arena-overview.mjs';
import { falls as fallKinds, lives, stridesFor, wakeOf } from './legend-life.mjs';
import { buildLegendModel, warmCompanion, hasModel, legendReady, loadLegendModels, packedPictures, restLegends } from './legend-models.mjs';
import { hollowWarden, wardenStature } from './wardens.mjs';
import { handheld } from './device.mjs';
import { actorDetail } from './arena-lod.mjs';
import { score as combatScore, celebration } from './combat-score.mjs';
import { fighters } from './roster-moves.mjs';
import { readAnatomy, contactPoint, strikeOrigin, duelRow, reactionOf, bodyMass, impactAmounts, recoilAt, revealTimeline, duelView } from './clash-detail.mjs';
import { decidingBridge, heldAtOne } from './duel-finale.mjs';
import { legendLight } from './legend-light.mjs';
import { composeDuel, storyOf, stakesOf, shotOf, runningOrder, tableOf } from './duel-drama.mjs';
let warming = null, boardUp;
// Creatures wait for the board: on a slow connection the first picture must not share the line with them.
const boardReady = new Promise(done => { boardUp = done; });
setTimeout(() => boardUp(),15000);
import './live-card.mjs';
import { entryProfiles } from './card-entrances.mjs';
import { createVfx } from './combat-vfx.mjs';
import { relic } from './battle-relics.mjs';
import { createScars, scarOf } from './bridge-scars.mjs';
import { approved as encountersApproved, encounterOf } from './encounters.mjs';
import { createSignatureStage } from './signature-stage.mjs';
import { signatures, moveName as signatureName, materialOf } from './signature-moves.mjs';
import { placementFields } from './placement-fields.mjs';
import { approachAnchor, bankColor, buildMatchTerrain, places, cutStone, glowSprite, haloTexture, laneCenters, loadTripoTerrain, mesh, seat, shadowTexture, v } from './match-terrain.mjs';

const stage = document.getElementById('arenaStage');
let canvas = document.getElementById('arenaCanvas');
const status = document.getElementById('boardStatus');
const handPanel = document.querySelector('.player-panel');
const orbitButton = document.getElementById('orbitCamera');
const angleLabel = document.getElementById('cameraAngle');
const { cards, factions } = window.Animyth;
const { t, move } = window.AnimythLocale;
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const hasRig = legendReady;
const unitColor = id => fighters[id]?.hue ?? factions[cards[id].faction].color;
const clamp = x => T.MathUtils.clamp(x, 0, 1);
const smooth = x => T.MathUtils.smootherstep(clamp(x), 0, 1);
// All cues use arena time. Contact pauses are local to the struck body.
const realNow = () => performance.now() / 1000;
let speed = 1.25, clock = realNow(), lastReal = clock, slowUntil = 0, slowFactor = 1;
let manual = false;
// A tap during the clash hurries the duels along: the clock runs many times faster up to a mark (the end of this duel,
// or of the whole clash) and stops exactly there, so every blow, number and fall still happens, only quicker.
let rush = 1, rushUntil = 0;
function now() {
  if (manual) return clock;
  const real = realNow();
  if (rush > 1) slowUntil = 0;
  clock += (real - lastReal) * speed * rush * (real < slowUntil ? slowFactor : 1);
  if (rush > 1 && clock >= rushUntil) { clock = Math.max(rushUntil,clock-(real-lastReal)*speed*(rush-1)); rush = 1; }
  lastReal = real;
  return clock;
}
function slowMo(seconds, factor = .3) {
  if (reduce.matches || rush > 1) return;
  slowUntil = realNow() + seconds;
  slowFactor = factor;
}
// On slower machines the effects thin out so the frame rate holds.
let lite = handheld || (navigator.deviceMemory ?? 8) <= 4 || (navigator.hardwareConcurrency ?? 8) <= 4;
let lastFrame = 0;
// Sharpness follows the machine. The picture starts as sharp as the screen can show and steps down only while frames
// really run long; when they run easily again it steps back up, but never to a level that already proved too much.
// A phone stops at one and a half: every step up builds the whole picture's buffers anew, and on a phone browser
// that is the memory the page is thrown away for in the middle of a battle.
const sharpest = Math.min(window.devicePixelRatio || 1,handheld ? 1.5 : 2), softest = Math.min(sharpest,1);
let sharpness = lite ? Math.min(sharpest,1.5) : sharpest, ceiling = sharpest, frameCost = 16, settledAt = 0, retries = 2, trial = null, steady = false;
function sharpen(next) {
  sharpness = next; settledAt = lastFrame;
  renderer.setPixelRatio(sharpness); composer?.setPixelRatio(sharpness);
  resize();
  stage.dataset.sharpness = sharpness.toFixed(2);
}
function pace(timestamp) {
  if (!lastFrame) { settledAt = timestamp; return; }
  const gap = timestamp-lastFrame;
  // A single long gap is a loading hitch or a hidden tab, not the machine's pace.
  if (gap > 250) return;
  frameCost += (gap-frameCost)*.04;
  const waited = timestamp-settledAt;
  // A softer picture has to buy smoother frames. Where it does not (a screen or power mode that holds every page to
  // thirty frames, say) the cause is not the picture, so the sharpness goes back up and stays.
  if (trial && waited > 2500) {
    const { from, cost } = trial; trial = null;
    if (frameCost > cost*.88) { steady = true; ceiling = sharpest; sharpen(from); return; }
  }
  if (steady || trial) return;
  if (frameCost > 24 && waited > 1500) {
    if (sharpness > softest+.01) { trial = { from: sharpness, cost: frameCost }; ceiling = Math.max(softest,sharpness-.15); sharpen(Math.max(softest,sharpness-.25)); }
    // Already at the softest picture and still slow: thin the effects out too.
    else if (frameCost > 30) lite = true;
  } else if (frameCost < 17.6 && waited > 6000 && sharpness < ceiling-.01) sharpen(Math.min(ceiling,sharpness+.15));
  // A slow spell is often something else on the machine. After a long easy stretch the limit lifts again, twice at most.
  else if (frameCost < 17.6 && waited > 40000 && ceiling < sharpest-.01 && retries > 0) { retries -= 1; ceiling = Math.min(sharpest,ceiling+.3); }
}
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
const callHues = { guard: '#ffd76a', twin: '#ff9a4d', restore: '#7dffa8', gale: '#9fd8ff', crest: '#5fe6e0' };
const phaseHero = { awaken: 1740, call: 2300, clash: 1340, score: 510 };
// Pacing & drama: taps on the clash, pairs already seen this match, the final round's sweep and the match's ending.
let hurried = 0, sweepAt = 0, ending = null, meetingRound = 0, seenRound = 0, lastNoise = 0;
const meetings = new Map();
// Who has faced whom this match, on any bridge, and the duel worth seeing again when it is over.
const faced = new Map();
const storiesOpen = encountersApproved || new URLSearchParams(location.search).get('encounters') === '1';
let best = null, reel = null;
const endingTint = new T.Color();
const signaturePairs = [['ombi','tuffel'],['skifer','mossum']];
const signaturePair = hit => hit && signaturePairs.find(pair => pair.every(id => hit.ids.includes(id)));

// Both teams land together. Only ability effects need time before combat.
const abilityLength = { crash:3.2, storm:1.8, hush:1.7, fortify:1.6, bloom:1.6, emberdust:1.7, drain:1.5 };
function abilitySchedule(phase) {
  const shows = [
    ...phase.events.filter(event => event.type === 'play' && stanceAbilities.has(window.Animyth.bridgeCard(event.id,phase.state?.bridges).ability?.id)).map(play => ({ kind:window.Animyth.bridgeCard(play.id,phase.state?.bridges).ability.id, side:play.side, id:play.id, lane:play.lane })),
    ...phase.events.filter(event => event.type === 'ability'),
  ];
  return revealTimeline(phase,shows,abilityLength);
}

const angles = [
  { yaw:.88, label:'sideAngle' },
  { yaw:2.08, label:'rearAngle' },
  { yaw:3.47, label:'backAngle' },
  { yaw:4.96, label:'otherAngle' },
];
const sculptedActors = new Map();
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
let latest, wardenFraming = 0;
let width = 1, height = 1, dockTop = 1, hudBottom = 65;
const overviewYaw = arenaOverview.yaw;
let focus = 0, yaw = overviewYaw, aim = arenaOverview.lookDepth, shot = 0;
let cinematic = null, featuredSide = null;
let driven = 0;
let frame = 0;
let time = clockStart;
let recovery = null;
let orbit = -1;
let orbitYaw = 0;
let preferredLane = 0;
let drag = null;

function featured(phase) {
  return phase?.events.some(event => event.id && hasRig(event.id) || event.ids?.some(hasRig)) ?? false;
}

function duration(phase) {
  if (reduce.matches) return 80;
  // The deciding shot is the only one with extra time.
  return baseDuration(phase)/speed+(phase.decision ? 500 : 0);
}

function baseDuration(phase) {
  const duels = pairedClashes(phase);
  if (duels.length) return (overviewBeat(phase)+duels.reduce((sum,hit) => sum+duelPlan(hit,phase).length,0) + .55*authored)*1000;
  if (phase.name === 'reveal') return Math.max(phaseFallback.reveal,abilitySchedule(phase).end*1000);
  return (featured(phase) ? phaseHero : phaseFallback)[phase.name];
}

// A loaded file alone is insufficient. The shot must have two actors in their seats.
const stagedPair = hit => hit.ids.every((id,side) => pieces.get(side+'-'+id)?.rig);

const overviewBeat = phase => phase.events.some(hit=>!stagedPair(hit)) ? .79 : 0;

function pairedClashes(phase) {
  if (phase.name !== 'clash') return [];
  const hits = phase.events.filter(hit => stagedPair(hit) && hit.damage.some(Boolean));
  // The bridge you are looking at and the pairs with a history go first among equals. What matters most comes last.
  const eager = hit => signaturePair(hit) ? 0 : hit.lane===preferredLane ? 1 : 2;
  return runningOrder(hits.sort((a,b) => eager(a)-eager(b)),hit => weigh(hit,phase));
}

// Film the outer bridges from the channel. From the bank, the camera can
// start inside an arch or pass behind it as it follows a lunge or a winner.
// Use the same side for the preceding awakening and the whole exchange.
const bridgeSide = lane => lane === 2 ? -1 : 1;

function currentDuel() {
  if (!cinematic || time>=cinematic.until || reduce.matches) return null;
  return cinematic.duels.findLast(item => time>=item.start);
}

// Each attack stands on its own fighter's side of the plate, with the name of the one who does it.
function announceClash(hit) {
  const key = 'clash-'+(signaturePair(hit) ?? hit.ids).join('-')+'-'+hit.lane;
  if (stage.dataset.shot === key) return;
  stage.dataset.shot = key;
  delete stage.dataset.named;
  const plate = document.getElementById('cinemaLabel');
  const halves = hit.ids.map((id,side) => {
    const half = document.createElement('span'), who = document.createElement('b'), blow = document.createElement('i');
    half.className = 'blow'; half.dataset.side = side;
    who.textContent = cards[id].name;
    blow.textContent = !hit.damage[1-side] ? '' : hit.twin?.[side] ? 'Twin Strike' : move(id,'strike') || signatureName(id) || '';
    half.append(who,' ',blow);
    return half;
  });
  // Seen from the far side of the east bridge the two change places on the screen, and so do their names.
  if (width/height >= .85 && bridgeSide(hit.lane) < 0) halves.reverse();
  const between = document.createElement('span');
  between.className = 'between'; between.textContent = ' · ';
  plate.replaceChildren(halves[0],between,halves[1]);
  plate.removeAttribute('data-turn');
  stage.classList.add('cinematic');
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
  const plate = document.getElementById('cinemaLabel');
  plate.textContent = message; plate.removeAttribute('data-turn');
  stage.classList.toggle('cinematic',Boolean(message));
}

function playPhaseAudio(phase) {
  if (reduce.matches || !renderer || recovery || !featured(phase) || phase.name === 'reveal' || phase.name === 'score') return false;
  const events = phase.events.filter(event => !hasRig(event.id) && !event.ids?.some(hasRig));
  window.Animyth.soundscape?.play({ name: phase.name, events });
  return true;
}

// Hidden live plays can reach the board before their GLB. Use the existing portrait
// as a summoning seal while it arrives. Ready legends allocate no canvas at all.
function summoningSeal(id) {
  const { art, faction, portrait = {zoom:1,x:.5,y:.42} } = cards[id];
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 160;
  const ink = canvas.getContext('2d');
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  const seal = new T.Sprite(new T.SpriteMaterial({ map, depthWrite:false, toneMapped:false }));
  seal.name='portrait-seal';seal.userData.id=id;
  scene.add(seal);
  ink.translate(80,80);
  const gold = ink.createLinearGradient(0,-60,0,60);
  gold.addColorStop(0,'#ffecaf'); gold.addColorStop(.6,'#ad7234'); gold.addColorStop(1,'#ffda82');
  ink.shadowBlur = 14; ink.shadowColor = factions[faction].color;
  ink.beginPath(); ink.arc(0,0,59,0,2*Math.PI);
  ink.fillStyle = '#171422'; ink.fill();
  ink.strokeStyle = gold; ink.lineWidth = 4; ink.stroke();
  ink.shadowBlur = 0;
  ink.fillStyle = gold; ink.font = '56px serif'; ink.textAlign = 'center'; ink.fillText('✦',0,19);
  const image = new Image();
  image.onload = () => {
    if (!seal.parent) return;
    const size = Math.min(image.width,image.height)/portrait.zoom;
    ink.beginPath(); ink.arc(0,0,54,0,2*Math.PI); ink.clip();
    ink.drawImage(image,(image.width-size)*portrait.x,(image.height-size)*portrait.y,size,size,-54,-54,108,108);
    map.needsUpdate = true;
  };
  if (art) image.src = art.startsWith('data:') ? art : 'assets/'+art;
  return seal;
}

function clearSeal(piece) {
  if (!piece.seal) return;
  piece.seal.removeFromParent();
  piece.seal.material.map.dispose();
  piece.seal.material.dispose();
  piece.seal = null;
}

function acquireRig(id, side, warden = false) {
  window.Animyth.soundscape?.prepareStrike?.(id);
  const key = side + '-' + id + (warden ? '-warden' : '');
  if (!sculptedActors.has(key)) {
    const rig = buildLegendModel(id);
    rig.detail=actorDetail(rig.root);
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

// Deck geometry may arrive while a card is already being aimed.
function fitPlacementFields() {
  scars.lay();
  dropFields.sync(overlay,terrain);
  measureAnchors();
}

// Sizes change on rotation and when the fallback grid returns to a 3D board.
// Keep layout reads out of the animation loop.
function measureAnchors() {
  for (const entry of overlay) {
    const { element } = entry;
    entry.gutter = element.offsetWidth/2+8;
    entry.half = element.offsetHeight/2;
    // Reserve room above a plate for its projected damage or KO badge.
    const forecast = entry.kind === 'seat' && element.querySelector('.forecast-flag');
    entry.overhang = forecast ? Math.max(0,-forecast.offsetTop) : 0;
    if (entry.dropRow !== 0) continue;
    // Some labels gain an advantage line. A landscape phone puts the label below the target.
    const button = element.firstElementChild;
    const label = button.querySelector('.placement-label');
    entry.labelRise = Math.max(0,button.offsetHeight/2-label.offsetTop);
  }
}

function spawn(id, side, warden = false) {
  const rig = hasRig(id) ? acquireRig(id, side, warden) : null;
  const seal = rig ? null : summoningSeal(id);
  if (!rig && hasModel(id)) void loadLegendModels([id]).catch(()=>{});
  const contact = new T.Mesh(new T.PlaneGeometry(1.66,1.38), shadowMaterial.clone());
  contact.rotation.x = -Math.PI / 2;
  scene.add(contact);
  return { id, side, seal, rig, contact, wanted: v(0,0,0), home: v(0,0,0), current: v(0,0,0), unit: null, motion: null, hit: null };
}

// Keep the piece itself. Tracks, lane shifts, HUD anchors and ability effects
// all hold its identity. Never replay a phase or poll through a whole duel.
function attachRig(piece) {
  piece.rig = acquireRig(piece.id,piece.side,!!piece.unit.boss);
  piece.rig.root.visible = false;
  clearSeal(piece);
}

function listLegends() {
  stage.dataset.legends = [...pieces.values()].filter(piece => piece.rig).map(piece => piece.side + '-' + piece.id).join(' ');
}

function release(piece) {
  clearSeal(piece);
  piece.contact.removeFromParent();
  piece.contact.geometry.dispose();
  piece.contact.material.dispose();
  piece.warden?.dispose(); piece.warden = null; if (piece.rig) piece.rig.hollow = null;
  if (piece.rig) piece.rig.root.visible = false;
  if (piece.rig?.threshold) piece.rig.threshold.constant = 1000;
}

function progress(effect) {
  visuals.push({ start: time, transient:!!latest?.phase, ...effect });
}
const vfx = createVfx({ scene, camera, progress, heightAt:(x,z) => terrain.heightAt(x,z), still:() => reduce.matches, lite:() => lite });

const scars = createScars(scene,(x,z) => terrain.heightAt(x,z));
// A blow that felled someone, or came close to it, stays on the bridge for the rest of the match.
function scarBridge(piece,point,dealt,fallen,still = false) {
  if (dealt < 3 && !fallen) return;
  const turn = seedOf(piece.id+dealt+(latest?.view?.round ?? 0)), away = .34*Math.sqrt(turn);
  scars.add({ kind:scarOf[cards[piece.id].faction], lane:piece.lane, x:point.x+Math.cos(turn*47)*away, z:point.z+Math.sin(turn*47)*away, size:Math.min(1.75,1.0+dealt*.07+(fallen ? .18 : 0)), turn:turn*6.283, still });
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
    object.name = 'debris';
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
function flash(point, hue, size, seconds, intensity=1) {
  intensity*=glare;
  const strength=intensity;
  if(currentDuel())intensity*=.34;
  const object = glowSprite(glow,hue,size,.83);
  object.position.copy(point);
  scene.add(object);
  // The lights wait in the scene at zero strength: adding one mid-fight would make every surface rebuild its shader.
  const source = flashLights.reduce((dimmest,light) => light.intensity < dimmest.intensity ? light : dimmest);
  source.color.set(hue);
  source.position.copy(point);
  progress({ duration: seconds, render(p) {
    object.scale.setScalar(size * (.36 + .64 * p));
    object.material.opacity = .74 * intensity * (1 - p) ** 2;
    source.intensity = (currentDuel() ? 20 : 14) * strength * (1 - p) ** 2;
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
const leafInk = new T.MeshBasicMaterial({ color:0xffffff, side:T.DoubleSide, transparent:true, depthWrite:false, opacity:.67 });

function leafBurst(position, spread, golden = false) {
  if (reduce.matches) return;
  const count = 18;
  const close=Boolean(currentDuel());
  const leaves = new T.InstancedMesh(leafGeo,leafInk,count);
  const across=v().setFromMatrixColumn(camera.matrixWorld,0);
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
        if(close)drift.position.addScaledVector(across,(i%2 ? 1:-1)*(.36+.24*p));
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
  // The duel camera can face either way. Split the Bastion wall around the
  // silhouette in camera space rather than across the lens in world space.
  const close=Boolean(currentDuel()) || latest?.phase?.name==='awaken';
  if(close) {
    mat.map=terrain.stoneDetail;
    mat.color.setHex(0x75849a);
    mat.emissive.setHex(0xff9d42);
  }
  wall.position.copy(point);
  if(close) wall.rotation.y=Math.atan2(camera.matrixWorld.elements[8],camera.matrixWorld.elements[10]);
  else wall.position.z+=side ? .51 : -.51;
  scene.add(wall);
  for (let i = -2; i <= 2; i++) {
    if(close && !i) continue;
    const stone = mesh(wall,mat,slabs,close?Math.sign(i)*(.51+.25*Math.abs(i)):i*.34,0,close?-.2:Math.abs(i)*.068,false);
    if(close) {
      stone.rotation.set(.16*i,i*.66,-Math.sign(i)*.43);
      stone.scale.set(.64,.36+.42/Math.abs(i),.58);
    } else {
      stone.rotation.y = i*.22;
      stone.scale.set(1.0,.62 + Math.cos(i*.81)*.30,.85 + (i+2)*.057);
    }
  }
  progress({ duration: time, render(p) {
    wall.scale.y = Math.max(.02,smooth(p*5))*(close ? .67*(1-smooth((p-.51)/.49)) : 1);
    mat.emissiveIntensity=close ? .035+.53*(1-p)**4 : .12;
    mat.opacity = (close ? .46:.91) * Math.min(1,(1-p)*2.15);
  }, clear() { wall.removeFromParent(); mat.dispose(); } });
}

function noise(kind,id) {
  // A hurried clash keeps its falls and a few blows, not a pile of sounds on top of each other.
  if (rush > 1 && kind !== 'fall') { if (realNow()-lastNoise < .14) return; lastNoise = realNow(); }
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
  const close=Boolean(currentDuel()), soft=glare;
  if(close)size*=.68;
  const star = glowSprite(starTexture,hue,size,1);
  const core = glowSprite(starTexture,0xffffff,size*.5,1);
  star.material.rotation = Math.random()*Math.PI;
  core.material.rotation = star.material.rotation+.4;
  for (const sprite of [star,core]) { sprite.position.copy(point); sprite.renderOrder = 6; scene.add(sprite); }
  progress({ duration: seconds, render(p) {
    const open = 1-(1-p)**4;
    star.scale.setScalar(size*(.22+.78*open));
    core.scale.setScalar(size*.5*(.3+.7*open)*(1-p*.5));
    star.material.opacity = soft*(1-p)**1.6;
    core.material.opacity = soft*(close ? .42:1)*(1-p)**3;
  }, clear() { for (const sprite of [star,core]) { sprite.removeFromParent(); sprite.material.dispose(); } } });
  return star;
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
    material.opacity = (currentDuel() ? .65:1)*(1-p)**1.3;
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
  // Dark colours cover what is behind them like smoke, light ones glow through it like steam.
  const shade = new T.Color(hue), dark = shade.r+shade.g+shade.b < .9;
  vfx.plume(point,{ cool:shade.clone().multiplyScalar(.35), body:shade, hot:shade.clone().lerp(white,.35), ink:dark ? .78 : .30 },
    { count:count*2+2, reach:reach*1.5, rise:.75, life:seconds*.95, size:.62, gravity:-.25, drag:2.6, grow:[.5,1.6], rag:1.05, soft:.5, gain:dark ? .8 : .5, order:4 });
}

// A column of light standing on the stone.
function pillar(ground, hue, seconds) {
  const close = Boolean(currentDuel());
  vfx.column(ground,hue,{ tall:close ? 2.5 : 4.4, wide:close ? .85 : 1.15, seconds, gain:close ? .62 : .95 });
}

const scorchGeometry = new T.PlaneGeometry(1,1);
// What a blow leaves on the stone for a while.
function scorch(ground, hue, size) {
  vfx.brand(ground,hue,{ size:size*.95, seconds:1.5 });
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
  vfx.blade(point,hue,{ size:size*1.12, roll, seconds:seconds*1.25, side:sweep < 0 ? -1 : 1, turn:Math.min(1.4,Math.abs(sweep)), span:2.15+.3*Math.min(1.6,Math.abs(sweep)), gain:(currentDuel() ? 1.1 : 1.3)*glare });
}
function shockRing(point, hue, size, seconds = .34) {
  vfx.shock(point,hue,{ size, seconds:seconds*1.15, gain:(currentDuel() ? .85 : 1.15)*glare });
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
  if (stone) stone.name = 'debris';
  if (stone) { stone.visible=false; stone.scale.setScalar(size*3.2); stone.castShadow = false; }
  head.renderOrder = core.renderOrder = 7;
  scene.add(head,core,trail);
  if (stone) scene.add(stone);
  const begins = time+delay, at = v();
  // The tail burns or streams behind it; the points above only add its glitter.
  if (size >= .3) vfx.wake(u => { const e = u*u*(1.6-.6*u), swell = Math.sin(e*Math.PI); return from.clone().lerp(to,e).add(v(0,swell*arc,0)).addScaledVector(across,swell*bend+Math.sin(e*Math.PI*3)*wobble*(1-e)); },
    seconds,rock ? 'bastion' : hue,{ count:26, delay, size:size*.95, life:.32, gain:.9 });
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
    if (stone) { stone.visible=p<.89; stone.position.copy(at); stone.rotation.set(p*9,p*7,p*5); }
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
  const reach = to.clone().sub(from), many = few(34);
  vfx.fume(Array.from({ length:many }, (_,i) => ({ from:from.clone(), delay:i/many*seconds*.8, life:.34+Math.random()*.16, size:.42+Math.random()*.34,
    speed:reach.clone().multiplyScalar(3.1+Math.random()*.9).add(v((Math.random()-.5)*1.3,(Math.random()-.4)*1.1,(Math.random()-.5)*1.3)) })),
    { cool:new T.Color(hue).multiplyScalar(.3), body:hue, hot:new T.Color(echo).lerp(white,.45), ink:.2 },{ gravity:-.6, drag:1.2, grow:[.35,1.5], stretch:.05 });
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
  const close=Boolean(currentDuel());
  const rear=v().setFromMatrixColumn(camera.matrixWorld,2).setY(0).normalize();
  const [body,heat] = spikeLooks[faction] ?? spikeLooks.bastion;
  const material = new T.MeshStandardMaterial({ color:body, emissive:heat, emissiveIntensity:.9, roughness:.7, flatShading:true });
  const floor = terrain.heightAt(ground.x,ground.z);
  const thorns = Array.from({ length: 6 }, (_,i) => {
    const turn = i*1.05+Math.random()*.5, far = i ? .22+Math.random()*.36 : 0;
    const object = new T.Mesh(spikeGeometry,material);
    object.position.set(ground.x+Math.cos(turn)*far,floor-.02,ground.z+Math.sin(turn)*far);
    if(close)object.position.addScaledVector(rear,-.72);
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
      if(close)object.scale.multiplyScalar(.54);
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
// ───────── Pieces for the signature moves of the epic and legendary cards ─────────
// Each one removes itself when its time is up, thins out on slower machines and stays away under reduced motion.
const lift = (point,height) => point.clone().add(v(0,height,0));
const ringPoint = (center,radius,turn) => center.clone().add(v(Math.cos(turn)*radius,0,Math.sin(turn)*radius));
const pushed = (point,direction,far) => point.clone().addScaledVector(direction,far);
// Something that happens a beat later, on the arena's own clock, so slow motion and freezes carry it along.
let sceneEpoch = 0, showingCrossing = false;
function after(seconds, action) {
  const started = sceneEpoch;
  progress({duration:Math.max(.001,seconds),render(){},clear(){if(started===sceneEpoch && !this.cancelled)action();}});
}

// Drawn signs: each is painted once, the first time a legend needs it.
const emblems = {};
function emblem(kind) {
  if (emblems[kind]) return emblems[kind];
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const pen = canvas.getContext('2d');
  pen.translate(128,128);
  pen.strokeStyle = pen.fillStyle = '#fff'; pen.shadowColor = '#fff'; pen.shadowBlur = 9; pen.lineCap = pen.lineJoin = 'round';
  const ring = (radius,wide) => { pen.lineWidth = wide; pen.beginPath(); pen.arc(0,0,radius,0,Math.PI*2); pen.stroke(); };
  const spokes = (count,near,far,wide,turn = 0) => { pen.lineWidth = wide; for (let i = 0; i < count; i++) { const a = turn+i/count*Math.PI*2; pen.beginPath(); pen.moveTo(Math.cos(a)*near,Math.sin(a)*near); pen.lineTo(Math.cos(a)*far,Math.sin(a)*far); pen.stroke(); } };
  const polygon = (count,radius,turn = 0) => { pen.beginPath(); for (let i = 0; i < count; i++) { const a = turn+i/count*Math.PI*2; pen[i ? 'lineTo' : 'moveTo'](Math.cos(a)*radius,Math.sin(a)*radius); } pen.closePath(); };
  switch (kind) {
    case 'gear':
      pen.lineCap = 'butt'; ring(72,16); spokes(12,78,108,21); spokes(4,24,66,10,.4); ring(22,9);
      break;
    case 'rune':
      ring(112,5); ring(88,3); spokes(24,92,108,3);
      pen.lineWidth = 4; polygon(3,84,-Math.PI/2); pen.stroke(); polygon(3,84,Math.PI/2); pen.stroke(); ring(34,4);
      for (let i = 0; i < 6; i++) { pen.save(); pen.rotate(i/6*Math.PI*2+.52); pen.translate(0,-62); pen.lineWidth = 3.5; pen.beginPath(); pen.moveTo(-7,8); pen.lineTo(0,-9); pen.lineTo(7,8); pen.moveTo(-4,1); pen.lineTo(i%2 ? 9 : 4,1); pen.stroke(); pen.restore(); }
      break;
    case 'clock':
      ring(110,7); ring(96,2.5); spokes(12,78,92,7); spokes(60,86,92,2);
      pen.lineWidth = 8; pen.beginPath(); pen.moveTo(0,0); pen.lineTo(0,-70); pen.stroke();
      pen.lineWidth = 10; pen.beginPath(); pen.moveTo(0,0); pen.lineTo(42,14); pen.stroke();
      pen.beginPath(); pen.arc(0,0,10,0,Math.PI*2); pen.fill();
      break;
    case 'keyhole':
      ring(108,8); spokes(8,84,98,6,.39);
      pen.beginPath(); pen.arc(0,-24,30,0,Math.PI*2); pen.fill();
      pen.beginPath(); pen.moveTo(-15,-6); pen.lineTo(-29,62); pen.lineTo(29,62); pen.lineTo(15,-6); pen.closePath(); pen.fill();
      break;
    case 'snow':
      spokes(6,0,108,7); ring(18,5);
      for (let i = 0; i < 6; i++) { pen.save(); pen.rotate(i/6*Math.PI*2); pen.lineWidth = 5; for (const [far,long] of [[48,24],[78,18]]) { pen.beginPath(); pen.moveTo(far+long*.7,-long); pen.lineTo(far,0); pen.lineTo(far+long*.7,long); pen.stroke(); } pen.restore(); }
      break;
    case 'sun':
      pen.beginPath(); pen.arc(0,0,44,0,Math.PI*2); pen.fill(); ring(60,5);
      for (let i = 0; i < 16; i++) { pen.save(); pen.rotate(i/16*Math.PI*2); pen.beginPath(); pen.moveTo(70,-9); pen.lineTo(i%2 ? 98 : 122,0); pen.lineTo(70,9); pen.closePath(); pen.fill(); pen.restore(); }
      break;
    case 'moon':
      pen.beginPath(); pen.arc(0,0,96,0,Math.PI*2); pen.fill();
      pen.globalCompositeOperation = 'destination-out'; pen.shadowBlur = 0;
      pen.beginPath(); pen.arc(40,-14,82,0,Math.PI*2); pen.fill();
      pen.globalCompositeOperation = 'source-over'; pen.shadowBlur = 9;
      for (const [x,y,size] of [[58,-52,9],[88,20,6],[40,56,7]]) { pen.beginPath(); for (let i = 0; i < 8; i++) { const a = i/8*Math.PI*2, r = i%2 ? size*.35 : size; pen[i ? 'lineTo' : 'moveTo'](x+Math.cos(a)*r,y+Math.sin(a)*r); } pen.closePath(); pen.fill(); }
      break;
    case 'eye':
      pen.lineWidth = 8; pen.beginPath(); pen.moveTo(-116,0); pen.quadraticCurveTo(0,-98,116,0); pen.quadraticCurveTo(0,98,-116,0); pen.closePath(); pen.stroke();
      pen.lineWidth = 9; pen.beginPath(); pen.arc(0,0,40,0,Math.PI*2); pen.stroke();
      pen.beginPath(); pen.ellipse(0,0,10,33,0,0,Math.PI*2); pen.fill();
      spokes(7,64,84,4,Math.PI+.3);
      break;
    case 'rose':
      for (const [count,far,wide,long,turn] of [[8,70,24,42,0],[6,40,20,30,.4],[5,16,13,19,.9]]) for (let i = 0; i < count; i++) {
        pen.save(); pen.rotate(turn+i/count*Math.PI*2); pen.lineWidth = 5;
        pen.beginPath(); pen.ellipse(far,0,long,wide,0,0,Math.PI*2); pen.stroke();
        pen.globalAlpha = .1; pen.fill(); pen.restore();
      }
      break;
    case 'stars': {
      const sky = [[-86,-36],[-44,-74],[2,-30],[52,-64],[90,-8],[42,34],[-8,66],[-62,30]];
      pen.lineWidth = 2.5; pen.globalAlpha = .8; pen.beginPath(); sky.forEach(([x,y],i) => pen[i ? 'lineTo' : 'moveTo'](x,y)); pen.lineTo(sky[2][0],sky[2][1]); pen.stroke();
      pen.globalAlpha = 1;
      for (const [index,[x,y]] of sky.entries()) { const size = index%3 ? 11 : 17; pen.beginPath(); for (let i = 0; i < 8; i++) { const a = i/8*Math.PI*2, r = i%2 ? size*.3 : size; pen[i ? 'lineTo' : 'moveTo'](x+Math.cos(a)*r,y+Math.sin(a)*r); } pen.closePath(); pen.fill(); }
      pen.setLineDash([3,11]); ring(116,3);
      break;
    }
    case 'hex':
      pen.lineWidth = 9; polygon(6,112,Math.PI/6); pen.stroke();
      pen.lineWidth = 4; polygon(6,34,Math.PI/6); pen.stroke();
      for (let i = 0; i < 6; i++) { const a = i/6*Math.PI*2; pen.save(); pen.translate(Math.cos(a)*60,Math.sin(a)*60); polygon(6,34,Math.PI/6); pen.stroke(); pen.restore(); }
      break;
    case 'disc':
      pen.shadowBlur = 5; pen.beginPath(); pen.arc(0,0,100,0,Math.PI*2); pen.fill();
      break;
    case 'pane':
      pen.lineWidth = 7; pen.beginPath(); pen.ellipse(0,0,74,112,0,0,Math.PI*2); pen.stroke();
      pen.globalAlpha = .16; pen.fill(); pen.globalAlpha = .7; pen.lineWidth = 5;
      for (const [x,y,long] of [[-30,-46,34],[-6,-30,54],[22,-4,30]]) { pen.beginPath(); pen.moveTo(x-long*.5,y+long*.5); pen.lineTo(x+long*.5,y-long*.5); pen.stroke(); }
      break;
    case 'fangs':
      pen.lineWidth = 4; pen.globalAlpha = .7; pen.beginPath(); pen.arc(0,150,172,Math.PI*1.31,Math.PI*1.69); pen.stroke(); pen.globalAlpha = 1;
      for (let i = 0; i < 6; i++) {
        const a = Math.PI*(1.335+i*.066), long = i === 1 || i === 4 ? 96 : 52, wide = (i === 1 || i === 4 ? .02 : .015)*Math.PI, lean = (i-2.5)*5;
        const fromX = Math.cos(a-wide)*172, fromY = 150+Math.sin(a-wide)*172, toX = Math.cos(a+wide)*172, toY = 150+Math.sin(a+wide)*172;
        const tipX = Math.cos(a)*(172-long)-lean, tipY = 150+Math.sin(a)*(172-long);
        pen.beginPath(); pen.moveTo(fromX,fromY); pen.quadraticCurveTo(fromX-lean*.2,(fromY+tipY)*.5,tipX,tipY); pen.quadraticCurveTo(toX-lean*.6,(toY+tipY)*.5,toX,toY); pen.closePath(); pen.fill();
      }
      break;
    case 'wave': {
      const crest = x => -34-26*Math.sin(x*.049)-15*Math.sin(x*.113+1.1);
      const body = pen.createLinearGradient(0,-80,0,128);
      body.addColorStop(0,'#ffffffe0'); body.addColorStop(.28,'#ffffff78'); body.addColorStop(.8,'#ffffff2a'); body.addColorStop(1,'#ffffff00');
      pen.shadowBlur = 0; pen.fillStyle = body;
      pen.beginPath(); pen.moveTo(-128,128); for (let x = -128; x <= 128; x += 4) pen.lineTo(x,crest(x)*(1-(x/128)**6)+70*(x/128)**6); pen.lineTo(128,128); pen.closePath(); pen.fill();
      pen.shadowBlur = 12; pen.lineWidth = 8; pen.beginPath(); for (let x = -120; x <= 120; x += 4) pen[x === -120 ? 'moveTo' : 'lineTo'](x,crest(x)*(1-(x/128)**6)+70*(x/128)**6); pen.stroke();
      pen.globalAlpha = .35; pen.lineWidth = 3; for (let x = -100; x <= 100; x += 25) { pen.beginPath(); pen.moveTo(x,crest(x)+16); pen.quadraticCurveTo(x+9,40,x-4,104); pen.stroke(); }
      const sides = pen.createLinearGradient(-128,0,128,0);
      sides.addColorStop(0,'#fff0'); sides.addColorStop(.2,'#fff'); sides.addColorStop(.8,'#fff'); sides.addColorStop(1,'#fff0');
      pen.globalAlpha = 1; pen.shadowBlur = 0; pen.globalCompositeOperation = 'destination-in'; pen.fillStyle = sides; pen.fillRect(-128,-128,256,256);
      break;
    }
    // Signs for what an ability does: mend, guard, grow stronger, draw a card.
    case 'cross':
      pen.lineCap = 'round'; pen.lineWidth = 34; pen.beginPath(); pen.moveTo(0,-74); pen.lineTo(0,74); pen.moveTo(-74,0); pen.lineTo(74,0); pen.stroke(); ring(112,5);
      break;
    case 'shield':
      pen.lineWidth = 11; pen.beginPath(); pen.moveTo(0,-108); pen.lineTo(84,-76); pen.lineTo(84,6); pen.quadraticCurveTo(78,78,0,112); pen.quadraticCurveTo(-78,78,-84,6); pen.lineTo(-84,-76); pen.closePath(); pen.stroke();
      pen.globalAlpha = .28; pen.fill(); pen.globalAlpha = 1;
      pen.lineWidth = 7; pen.beginPath(); pen.moveTo(0,-64); pen.lineTo(0,66); pen.moveTo(-48,-22); pen.lineTo(48,-22); pen.stroke();
      break;
    case 'up':
      pen.lineWidth = 22; for (const y of [-22,40]) { pen.beginPath(); pen.moveTo(-70,y+36); pen.lineTo(0,y-36); pen.lineTo(70,y+36); pen.stroke(); }
      break;
    case 'card':
      pen.lineWidth = 9; pen.beginPath(); pen.roundRect(-66,-96,132,192,16); pen.stroke(); pen.globalAlpha = .3; pen.fill(); pen.globalAlpha = 1;
      pen.save(); pen.rotate(Math.PI/4); pen.lineWidth = 7; pen.strokeRect(-26,-26,52,52); pen.restore();
      break;
  }
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  return emblems[kind] = texture;
}
const beamTexture = (() => {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  const pen = canvas.getContext('2d');
  const across = pen.createLinearGradient(0,0,64,0);
  across.addColorStop(0,'#fff0'); across.addColorStop(.32,'#ffffff70'); across.addColorStop(.5,'#fff'); across.addColorStop(.68,'#ffffff70'); across.addColorStop(1,'#fff0');
  pen.fillStyle = across; pen.fillRect(0,0,64,64);
  const along = pen.createLinearGradient(0,0,0,64);
  along.addColorStop(0,'#fff0'); along.addColorStop(.12,'#fff'); along.addColorStop(.88,'#fff'); along.addColorStop(1,'#fff0');
  pen.globalCompositeOperation = 'destination-in'; pen.fillStyle = along; pen.fillRect(0,0,64,64);
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  return texture;
})();
const latticeTexture = (() => {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const pen = canvas.getContext('2d');
  pen.strokeStyle = '#fff'; pen.lineWidth = 3; pen.shadowColor = '#fff'; pen.shadowBlur = 4;
  for (let i = -4; i <= 8; i++) {
    pen.beginPath(); pen.moveTo(i*32,0); pen.lineTo(i*32+64,128); pen.stroke();
    pen.beginPath(); pen.moveTo(i*32,0); pen.lineTo(i*32-64,128); pen.stroke();
  }
  for (const y of [0,64,128]) { pen.beginPath(); pen.moveTo(0,y); pen.lineTo(128,y); pen.stroke(); }
  const texture = new T.CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = T.RepeatWrapping; texture.repeat.set(9,3);
  texture.colorSpace = T.SRGBColorSpace;
  return texture;
})();
const lightInk = (map,hue) => new T.MeshBasicMaterial({ map, color:hue, transparent:true, depthWrite:false, opacity:0, blending:T.AdditiveBlending, toneMapped:false, side:T.DoubleSide });

// A drawn sign: lying on the stone and turning, or standing in the air facing the eye.
const signGeometry = new T.PlaneGeometry(1,1);
function sigil(kind, point, hue, size, seconds, { flat = true, spin = 1, grow = .3, rise = 0, dark = false, on = null, orbit = 0 } = {}) {
  if (reduce.matches) return;
  let object;
  if (flat) {
    object = new T.Mesh(signGeometry,lightInk(emblem(kind),hue));
    object.material.polygonOffset = true; object.material.polygonOffsetFactor = -4;
    object.rotation.x = -Math.PI/2;
    object.position.set(point.x,terrain.heightAt(point.x,point.z)+.05,point.z);
  } else {
    object = glowSprite(emblem(kind),hue,size,0);
    if (dark) object.material.blending = T.NormalBlending;
    object.position.copy(point); object.renderOrder = dark ? 8 : 6;
  }
  // A sign that belongs to a fighter travels with it.
  const material = object.material, turn = flat && spin ? Math.random()*6.28 : 0, from = on?.current.clone();
  scene.add(object);
  progress({ duration: seconds, render(p) {
    const open = 1-(1-clamp(p/grow))**3, fade = 1-smooth((p-.72)/.28), wide = size*(.2+.8*open);
    object.scale.set(wide,wide,1);
    if (flat) object.rotation.z = turn+spin*p*seconds;
    else {
      material.rotation = spin*p*seconds;
      object.position.copy(point);
      if (on) object.position.add(on.current).sub(from);
      if (orbit) {
        object.position.x+=orbit*(Math.cos(2*Math.PI*p)-1);
        object.position.z+=orbit*Math.sin(2*Math.PI*p);
        object.position.y+=orbit*.48*Math.sin(Math.PI*p);
      }
      object.position.y += rise*p;
    }
    const opacity = !flat && currentDuel() ? (dark ? .84 : .60) : (dark ? 1 : .92);
    material.opacity = opacity*Math.min(1,open*1.4)*fade;
  }, clear() { object.removeFromParent(); material.dispose(); } });
}
// Lights that circle a point: moons, worlds, blades, a mane of flame. They can close in, fly apart or stand as an upright ring.
function circling(center, hue, count, radius, seconds, { map = glow, size = .3, close = 1, turns = 1, tilt = 0, rise = 0, face = false, upright = false, on = null } = {}) {
  if (reduce.matches) return;
  count = few(count);
  const lights = Array.from({ length: count }, () => { const sprite = glowSprite(map,hue,size,0); sprite.renderOrder = 6; scene.add(sprite); return sprite; });
  const first = Math.random()*6.28, from = on?.current.clone(), middle = center.clone();
  progress({ duration: seconds, render(p) {
    const far = radius*(1+(close-1)*p*p), fade = Math.min(1,p*8)*(1-p**3);
    if (on) middle.copy(center).add(on.current).sub(from);
    lights.forEach((sprite,i) => {
      const a = first+i/count*Math.PI*2+turns*Math.PI*2*p, x = Math.cos(a)*far, z = Math.sin(a)*far;
      if (upright) sprite.position.set(middle.x+x,middle.y+z,middle.z);
      else sprite.position.set(middle.x+x,middle.y+rise*p+z*tilt,middle.z+z);
      if (face) sprite.material.rotation = upright ? a+Math.PI/2 : -a;
      sprite.material.opacity = fade;
    });
  }, clear() { for (const sprite of lights) { sprite.removeFromParent(); sprite.material.dispose(); } } });
}
// Bands of light built once towards the eye: a ray, a bolt, a crack in the stone.
function ribbonGeometry(paths, width, flat, capped = false) {
  const positions = [], uvs = [], indices = [], side = v(), along = v(), up = v(0,1,0), eye = v();
  const longest = Math.max(...paths.map(path => path.length-1));
  for (let step = 0; step < longest; step++) for (const path of paths) {
    if (step >= path.length-1) continue;
    const a = path[step], b = path[step+1];
    along.subVectors(b,a);
    side.crossVectors(along,flat ? up : eye.subVectors(camera.position,a)).normalize().multiplyScalar(width*.5*(flat ? 1-.55*step/longest : 1));
    const base = positions.length/3;
    positions.push(a.x-side.x,a.y-side.y,a.z-side.z,a.x+side.x,a.y+side.y,a.z+side.z,b.x-side.x,b.y-side.y,b.z-side.z,b.x+side.x,b.y+side.y,b.z+side.z);
    uvs.push(0,capped ? 0 : .5,1,capped ? 0 : .5,0,capped ? 1 : .5,1,capped ? 1 : .5);
    indices.push(base,base+1,base+2,base+1,base+3,base+2);
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  geometry.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));
  geometry.setIndex(indices);
  return geometry;
}
function band(geometry, hue) {
  const object = new T.Mesh(geometry,lightInk(beamTexture,hue));
  object.frustumCulled = false; object.renderOrder = 6;
  scene.add(object);
  return object;
}
// One clean ray of light from here to there, with a white heart.
function beam(from, to, hue, width, seconds) {
  if (reduce.matches) return;
  const outer = band(ribbonGeometry([[from,to]],width,false,true),hue), inner = band(ribbonGeometry([[from,to]],width*.38,false,true),0xffffff);
  progress({ duration: seconds, render(p) {
    const lit = Math.min(1,p*9)*(1-p)**1.2*(.86+.14*Math.sin(p*70));
    outer.material.opacity = lit; inner.material.opacity = Math.min(1,p*9)*(1-p)**2;
  }, clear() { for (const object of [outer,inner]) { object.removeFromParent(); object.geometry.dispose(); object.material.dispose(); } } });
}
// Lightning, or antlers of light when it holds steady: a jagged path with forks.
function bolt(from, to, hue, seconds = .28, forks = 2, steady = false, on = null) {
  if (reduce.matches) return;
  const reachLength = from.distanceTo(to), steps = lite ? 6 : 9, shake = reachLength*.075;
  const main = Array.from({ length: steps+1 }, (_,i) => { const point = from.clone().lerp(to,i/steps); if (i && i < steps) point.add(v((Math.random()-.5)*shake*2,(Math.random()-.5)*shake,(Math.random()-.5)*shake)); return point; });
  const paths = [main];
  for (let fork = 0; fork < (lite ? Math.min(1,forks) : forks); fork++) {
    const root = main[2+Math.floor(Math.random()*(steps-3))], lean = v(Math.random()-.5,Math.random()*.5-.1,(Math.random()-.5)*.4).normalize();
    paths.push(Array.from({ length: 4 }, (_,i) => root.clone().addScaledVector(lean,i*reachLength*.11).add(i ? v((Math.random()-.5)*shake,(Math.random()-.5)*shake,0) : v())));
  }
  const outer = band(ribbonGeometry(paths,.2,false),hue), inner = band(ribbonGeometry(paths,.07,false),0xffffff);
  const total = outer.geometry.index.count, began = on?.current.clone();
  progress({ duration: seconds, render(p) {
    if (on) for (const object of [outer,inner]) object.position.copy(on.current).sub(began);
    const lit = steady ? Math.min(1,p*5)*(1-p**4) : (1-p)*(.55+.45*Math.sin(p*61));
    if (steady) for (const object of [outer,inner]) object.geometry.setDrawRange(0,Math.ceil(clamp(p*3.2)*total/6)*6);
    outer.material.opacity = lit; inner.material.opacity = lit;
  }, clear() { for (const object of [outer,inner]) { object.removeFromParent(); object.geometry.dispose(); object.material.dispose(); } } });
}
// Cracks that run out over the stone and glow from inside before they cool.
function fissures(ground, hue, count, reach, seconds = 1.8) {
  if (reduce.matches) return;
  count = few(count);
  const first = Math.random()*6.28;
  const paths = Array.from({ length: count }, (_,i) => {
    let turn = first+i/count*6.28+(Math.random()-.5)*.5, x = ground.x, z = ground.z;
    return Array.from({ length: 6 }, () => {
      const point = v(x,terrain.heightAt(x,z)+.05,z), stride = reach/5*(.7+Math.random()*.6);
      turn += (Math.random()-.5)*.95; x += Math.cos(turn)*stride; z += Math.sin(turn)*stride;
      return point;
    });
  });
  const seam = new T.Mesh(ribbonGeometry(paths,.34,true),vfx.seamInk(hue));
  seam.frustumCulled = false; seam.renderOrder = 2; seam.material.polygonOffset = true; seam.material.polygonOffsetFactor = -4;
  scene.add(seam);
  const total = seam.geometry.index.count;
  progress({ duration: seconds, render(p) {
    seam.geometry.setDrawRange(0,Math.ceil(clamp(p*seconds/.2)*total/6)*6);
    seam.material.uniforms.age.value = p;
  }, clear() { seam.removeFromParent(); seam.geometry.dispose(); seam.material.dispose(); } });
}
// Light or water that falls over a patch of the board: rain, snow, embers, seeds, stars.
function rain(center, hue, count, seconds, { radius = 1, height = 3, speed = 1, length = .32 } = {}) {
  if (reduce.matches) return;
  count = few(count);
  const drops = Array.from({ length: count }, () => { const turn = Math.random()*6.28, far = Math.sqrt(Math.random())*radius; return { x:center.x+Math.cos(turn)*far, z:center.z+Math.sin(turn)*far, phase:Math.random(), pace:.8+Math.random()*.5 }; });
  const tails = new T.BufferAttribute(new Float32Array(count*6),3), heads = new T.BufferAttribute(new Float32Array(count*3),3);
  const lineGeometry = new T.BufferGeometry().setAttribute('position',tails), pointGeometry = new T.BufferGeometry().setAttribute('position',heads);
  const lineMaterial = new T.LineBasicMaterial({ color:hue, transparent:true, depthWrite:false, blending:T.AdditiveBlending, toneMapped:false });
  const pointMaterial = sparksMaterial.clone();
  pointMaterial.color.set(hue); pointMaterial.size = .1;
  const lines = new T.LineSegments(lineGeometry,lineMaterial), points = new T.Points(pointGeometry,pointMaterial);
  lines.frustumCulled = points.frustumCulled = false;
  scene.add(lines,points);
  const cycles = Math.max(1,seconds*1.5*speed), floor = center.y+.06;
  progress({ duration: seconds, render(p) {
    drops.forEach((drop,i) => {
      const y = floor+height*(1-(p*cycles*drop.pace+drop.phase)%1);
      tails.setXYZ(i*2,drop.x,y+length*speed,drop.z); tails.setXYZ(i*2+1,drop.x,y,drop.z); heads.setXYZ(i,drop.x,y,drop.z);
    });
    tails.needsUpdate = heads.needsUpdate = true;
    lineMaterial.opacity = pointMaterial.opacity = Math.min(1,p*6)*(1-p**3);
  }, clear() { lines.removeFromParent(); points.removeFromParent(); lineGeometry.dispose(); pointGeometry.dispose(); lineMaterial.dispose(); pointMaterial.dispose(); } });
}
// Grains that turn about a point: a twister that climbs and widens, or a whirlpool that draws in and closes.
function vortex(center, hue, count, seconds, { radius = .8, height = 1.6, turns = 2, inward = false, size = .1, flare = 1.5 } = {}) {
  if (reduce.matches) return;
  count = few(count);
  const grains = Array.from({ length: count }, () => ({ turn: Math.random()*6.28, level: Math.random(), far: .5+Math.random()*.5 }));
  const attr = new T.BufferAttribute(new Float32Array(count*3),3);
  const geometry = new T.BufferGeometry().setAttribute('position',attr);
  const material = sparksMaterial.clone();
  material.color.set(hue); material.size = size;
  const object = new T.Points(geometry,material);
  object.frustumCulled = false;
  scene.add(object);
  progress({ duration: seconds, render(p) {
    grains.forEach((grain,i) => {
      const u = inward ? grain.level : (grain.level+p*1.3)%1;
      const far = inward ? radius*grain.far*(1-p)**1.4+.04 : radius*grain.far*(.3+(flare-.3)*u);
      const a = grain.turn+turns*6.28*(inward ? p*(1+p) : p+u*.5);
      attr.setXYZ(i,center.x+Math.cos(a)*far,center.y+height*u*(inward ? 1-p*.7 : 1),center.z+Math.sin(a)*far);
    });
    attr.needsUpdate = true;
    material.opacity = Math.min(1,p*8)*(inward ? 1-p**6 : 1-p**3);
  }, clear() { object.removeFromParent(); geometry.dispose(); material.dispose(); } });
}
// Slivers of glass, ice or light thrown out and tumbling.
const shardGeometry = new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([0,.17,0,-.05,-.08,0,.065,-.06,0],3));
function shards(point, hue, count, seconds, reach = 1.6) {
  if (reduce.matches) return;
  count = few(count);
  const material = new T.MeshBasicMaterial({ color:hue, side:T.DoubleSide, transparent:true, depthWrite:false, blending:T.AdditiveBlending, toneMapped:false });
  const object = new T.InstancedMesh(shardGeometry,material,count);
  object.frustumCulled = false;
  scene.add(object);
  const bits = Array.from({ length: count }, () => ({
    fly: v((Math.random()-.5)*2,.2+Math.random()*1.3,(Math.random()-.5)*2).multiplyScalar(reach*(.5+Math.random()*.6)),
    axis: v(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(), spin: 6+Math.random()*10, size: .8+Math.random()*1.3 }));
  const matrix = new T.Matrix4(), turn = new T.Quaternion(), scale = v(), at = v();
  progress({ duration: seconds, render(p) {
    const t = p*seconds;
    bits.forEach((bit,i) => {
      at.copy(point).addScaledVector(bit.fly,t); at.y = Math.max(.07,at.y-2.6*t*t);
      turn.setFromAxisAngle(bit.axis,bit.spin*t); scale.setScalar(bit.size*(1-p*.5));
      object.setMatrixAt(i,matrix.compose(at,turn,scale));
    });
    object.instanceMatrix.needsUpdate = true;
    material.opacity = (1-p)**.8;
  }, clear() { object.removeFromParent(); material.dispose(); object.dispose(); } });
}
// A wall of water that stands up, rolls from one place to another and falls where it arrives.
// The wall is bent like a breaking wave: its ends trail behind and its crest leans over the way it travels.
const standGeometry = new T.PlaneGeometry(1,1,14,4);
standGeometry.translate(0,.5,0);
for (let i = 0, spot = standGeometry.attributes.position; i < spot.count; i++) spot.setZ(i,-1.15*spot.getX(i)**2+.26*spot.getY(i)**2);
function tidalWall(from, to, hue, seconds, size = 1.8) {
  if (reduce.matches) return;
  const water = new T.Mesh(standGeometry,lightInk(emblem('wave'),hue)), foam = new T.Mesh(standGeometry,lightInk(emblem('wave'),0xffffff));
  const heading = Math.atan2(to.x-from.x,to.z-from.z), total = seconds+.28;
  for (const object of [water,foam]) { object.rotation.y = heading; object.renderOrder = 5; scene.add(object); }
  progress({ duration: total, render(p) {
    const t = p*total, travel = clamp(t/seconds), stand = smooth(t/(seconds*.45)), fall = smooth((t-seconds)/.28);
    const x = from.x+(to.x-from.x)*travel, z = from.z+(to.z-from.z)*travel, y = terrain.heightAt(x,z);
    const tall = size*(currentDuel() ? .39:.78)*stand*(1-fall)*(1+.06*Math.sin(t*14));
    water.position.set(x,y,z); foam.position.set(x,y+.02,z);
    water.scale.set(size*1.5*(1+.3*fall),Math.max(.001,tall),1); foam.scale.set(size*1.38*(1+.3*fall),Math.max(.001,tall*.86),1);
    water.material.opacity = (currentDuel() ? .44:.9)*stand*(1-fall); foam.material.opacity = .42*stand*(1-fall);
  }, clear() { for (const object of [water,foam]) { object.removeFromParent(); object.material.dispose(); } } });
}
// Roots that come up in a ring and arch shut over whoever stands inside.
function rootCage(ground, glowHue, seconds = 1.6, size = 1) {
  if (reduce.matches) return;
  const material = new T.MeshStandardMaterial({ color:0x3a2a18, emissive:glowHue, emissiveIntensity:.32, roughness:.85, flatShading:true });
  const cage = new T.Group(), count = lite ? 4 : 7, first = Math.random()*6.28;
  cage.position.set(ground.x,terrain.heightAt(ground.x,ground.z)-.02,ground.z);
  if(currentDuel()){
    cage.position.addScaledVector(v().setFromMatrixColumn(camera.matrixWorld,2).setY(0).normalize(),-size*.88);
    size*=.72;
  }
  const roots = Array.from({ length: count }, (_,i) => {
    const a = first+i/count*6.28, lean = a+.9, far = .62*size, tall = (1.35+Math.random()*.25)*size;
    const curve = new T.CatmullRomCurve3([
      v(Math.cos(a)*far,0,Math.sin(a)*far),
      v(Math.cos(a+.25)*far*1.22,tall*.38,Math.sin(a+.25)*far*1.22),
      v(Math.cos(lean)*far*.82,tall*.78,Math.sin(lean)*far*.82),
      v(Math.cos(lean+.5)*far*.16,tall,Math.sin(lean+.5)*far*.16)]);
    const geometry = new T.TubeGeometry(curve,12,(.085+Math.random()*.03)*size,5,false);
    // Thick where it leaves the ground, thin where it closes: every ring of the tube is drawn in towards its middle.
    for (let ring = 0, spot = geometry.attributes.position, middle = v(); ring <= 12; ring++) {
      curve.getPointAt(ring/12,middle);
      const thin = 1-.82*ring/12;
      for (let side = 0; side <= 5; side++) { const at = ring*6+side; spot.setXYZ(at,middle.x+(spot.getX(at)-middle.x)*thin,middle.y+(spot.getY(at)-middle.y)*thin,middle.z+(spot.getZ(at)-middle.z)*thin); }
    }
    const object = new T.Mesh(geometry,material);
    object.castShadow = false;
    cage.add(object);
    return { geometry, wait: i*.03 };
  });
  scene.add(cage);
  progress({ duration: seconds, render(p) {
    const t = p*seconds;
    for (const { geometry, wait } of roots) geometry.setDrawRange(0,Math.ceil(clamp((t-wait)/.2)**.7*12)*30);
    cage.scale.y = Math.max(.001,1-smooth((p-.72)/.28));
  }, clear() { cage.removeFromParent(); material.dispose(); for (const { geometry } of roots) geometry.dispose(); } });
}
// A sun gone dark: a black disc, a thin bright rim and a corona that breathes.
function eclipse(point, hue, size, seconds) {
  if (reduce.matches) return;
  const corona = glowSprite(glow,hue,size*2.3,0), rim = glowSprite(ringTexture,0xffffff,size*1.07,0), disc = glowSprite(emblem('disc'),0x05030a,size,0);
  disc.material.blending = T.NormalBlending;
  corona.renderOrder = 6; rim.renderOrder = 7; disc.renderOrder = 8;
  for (const sprite of [corona,rim,disc]) { sprite.position.copy(point); scene.add(sprite); }
  progress({ duration: seconds, render(p) {
    const open = 1-(1-clamp(p/.28))**3, fade = 1-smooth((p-.78)/.22);
    corona.scale.setScalar(size*(1.5+.9*open)*(1+.05*Math.sin(p*30))); rim.scale.setScalar(size*1.07*(.6+.4*open)); disc.scale.setScalar(size*(.6+.4*open));
    corona.material.opacity = .85*open*fade; rim.material.opacity = open*fade; disc.material.opacity = Math.min(1,open*1.5)*fade;
  }, clear() { for (const sprite of [corona,rim,disc]) { sprite.removeFromParent(); sprite.material.dispose(); } } });
}
// A ward: a half-sphere of latticed light over one fighter.
const domeGeometry = new T.SphereGeometry(1,24,10,0,Math.PI*2,0,Math.PI/2);
function dome(ground, hue, size, seconds) {
  if (reduce.matches) return;
  const object = new T.Mesh(domeGeometry,lightInk(latticeTexture,hue));
  object.position.set(ground.x,terrain.heightAt(ground.x,ground.z),ground.z);
  object.renderOrder = 5;
  scene.add(object);
  progress({ duration: seconds, render(p) {
    const open = 1-(1-clamp(p/.22))**3;
    object.scale.setScalar(size*(.3+.7*open)*(1+.06*Math.sin(open*Math.PI)));
    if(currentDuel())object.scale.y*=.4;
    object.rotation.y = p*seconds*.7;
    object.material.opacity = .7*open*(1-smooth((p-.7)/.3))*(.82+.18*Math.sin(p*38));
  }, clear() { object.removeFromParent(); object.material.dispose(); } });
}
// A cut block of stone that falls out of the sky, lands hard, sits and sinks away.
const blockGeometry = new T.CylinderGeometry(.47,.3,.62,4);
blockGeometry.rotateY(Math.PI/4);
function dropStone(ground, fall, size = 1, hue = 0x52728c) {
  if (reduce.matches) return;
  const material = new T.MeshStandardMaterial({ color:0x1d242b, emissive:hue, emissiveIntensity:.035, roughness:.95, flatShading:true });
  if(currentDuel()){
    // The gate drops on the far edge. The foreground is the defender's.
    ground=pushed(ground,v().setFromMatrixColumn(camera.matrixWorld,2).setY(0).normalize(),-.66);
    size*=.7;
  }
  const block = new T.Mesh(blockGeometry,material), tail = glowSprite(glow,hue,size*1.2,0);
  const floor = terrain.heightAt(ground.x,ground.z)+.31*size, total = fall+.24;
  block.castShadow = true;
  scene.add(block,tail);
  progress({ duration: total, render(p) {
    const t = p*total, drop = clamp(t/fall), rest = Math.max(0,t-fall);
    const squash = 1-.16*Math.exp(-rest*11)*Math.cos(rest*26)*(drop >= 1 ? 1 : 0), gone = smooth((rest-.04)/.18);
    block.position.set(ground.x,floor+5.2*(1-drop*drop)-.3*size*gone,ground.z);
    block.rotation.y = (1-drop)*2.4;
    block.scale.set(size*(2-squash)*(1-gone),Math.max(.001,size*squash*(1-gone)),size*(2-squash)*(1-gone));
    tail.position.copy(block.position).add(v(0,.5*size,0));
    tail.scale.set(size*.8,size*(1+2.4*drop),1);
    tail.material.opacity = .75*Math.min(1,drop*4)*(drop >= 1 ? Math.max(0,1-rest*6) : 1);
  }, clear() { block.removeFromParent(); tail.removeFromParent(); material.dispose(); tail.material.dispose(); } });
}
// Towers that rise in a ring, lit from inside, and sink back. Gives the tops of the towers, to fire from.
const towerGeometry = new T.CylinderGeometry(.15,.21,1,8);
towerGeometry.translate(0,.5,0);
const crenelGeometry = new T.CylinderGeometry(.25,.19,.2,8);
crenelGeometry.translate(0,1.06,0);
const merlonGeometry = new T.BoxGeometry(.1,.13,.1);
const towerCount = () => lite ? 4 : 6;
// In a close-up the castle rises round the far side only, so no tower and no stone it throws crosses a fighter.
const towerSpots = (ground,radius) => {
  const far = Math.atan2(ground.z-camera.position.z,ground.x-camera.position.x), count = towerCount();
  return Array.from({ length: count }, (_,i) => ringPoint(ground,radius,currentDuel() ? far+(i/(count-1)-.5)*3.5 : i/count*6.28+.52));
};
const towerTops = (ground,radius) => towerSpots(ground,radius).map(spot => v(spot.x,terrain.heightAt(spot.x,spot.z)+1.3,spot.z));
function ramparts(ground, hue, radius, seconds) {
  if (reduce.matches) return;
  const material = new T.MeshStandardMaterial({ color:0x2a333c, emissive:hue, emissiveIntensity:.04, roughness:.95, flatShading:true });
  const towers = towerSpots(ground,radius).map((spot,i) => {
    const tower = new T.Group(), lamp = glowSprite(glow,hue,.36,0);
    for (const geometry of [towerGeometry,crenelGeometry]) { const part = new T.Mesh(geometry,material); part.castShadow = false; tower.add(part); }
    for (let tooth = 0; tooth < 4; tooth++) { const part = new T.Mesh(merlonGeometry,material); part.castShadow = false; part.position.set(Math.cos(tooth*Math.PI/2)*.2,1.22,Math.sin(tooth*Math.PI/2)*.2); tower.add(part); }
    tower.position.set(spot.x,terrain.heightAt(spot.x,spot.z)-.02,spot.z);
    tower.rotation.y = i*1.3;
    scene.add(tower,lamp);
    return { tower, lamp, wait: i*.05, tall: 1+(i%2)*.14 };
  });
  progress({ duration: seconds, render(p) {
    const t = p*seconds, down = smooth((p-.8)/.2);
    for (const { tower, lamp, wait, tall } of towers) {
      const up = clamp((t-wait)/.16), high = tall*up*(1+.16*Math.sin(up*Math.PI))*(1-down);
      tower.scale.set(1,Math.max(.001,high*(currentDuel() ? .44:1)),1);
      lamp.position.copy(tower.position).add(v(0,.74*high,0));
      lamp.material.opacity = .85*up*(1-down)*(.8+.2*Math.sin(t*9+wait*40));
    }
  }, clear() { for (const { tower, lamp } of towers) { tower.removeFromParent(); lamp.removeFromParent(); lamp.material.dispose(); } material.dispose(); } });
}
// Two rows of teeth that snap shut on a point.
function jaws(point, hue, size, seconds = .3) {
  if (reduce.matches) return;
  const upper = glowSprite(emblem('fangs'),hue,size,0), lower = glowSprite(emblem('fangs'),hue,size,0);
  lower.material.rotation = Math.PI;
  for (const sprite of [upper,lower]) { sprite.renderOrder = 7; scene.add(sprite); }
  progress({ duration: seconds, render(p) {
    const shut = clamp(p/.4)**3, gap = size*(.6-.46*shut), lit = Math.min(1,p*12)*(1-smooth((p-.55)/.45));
    upper.position.copy(point).add(v(0,gap,0)); lower.position.copy(point).add(v(0,-gap,0));
    upper.material.opacity = lower.material.opacity = lit;
  }, clear() { for (const sprite of [upper,lower]) { sprite.removeFromParent(); sprite.material.dispose(); } } });
}
// Something that falls out of the sky onto a mark.
function comet(to, hue, seconds, { size = .7, lean = v(-1.2,4.6,-.6), rock = false, delay = 0 } = {}) {
  projectile(to.clone().add(lean),to,hue,seconds,{ arc:0, size, tail:24, rock, delay });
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
  if (id==='scoriax') kind='dash';
  else if (!staged && !grand[id] && !card.ability?.id?.startsWith('home_')) {
    if (card.archetype === 'rooted') kind = 'erupt';
    else if (card.archetype === 'serpent' && a < .56) kind = 'breath';
    else if (card.archetype === 'floater' && kind !== 'dive') kind = b < .45 ? 'volley' : 'cast';
    else if (kind === 'ram' && card.archetype === 'quad' && a < .42) kind = 'pounce';
    else if (kind === 'ram' && card.archetype === 'biped' && a < .5) kind = 'slam';
    else if (card.faction === 'veil' && (kind === 'dash' || kind === 'jab')) kind = 'blink';
  }
  const tint = new T.Color(unitColor(id)).offsetHSL((a-.5)*.07,0,(b-.5)*.08);
  const style = { kind, staged, ranged: rangedKinds.has(kind), side: a < .5 ? -1 : 1, roll: (b-.5)*2.2,
    // The element shapes the trail, the fighter sets its curvature and timing.
    arc: ({ember:.54,tide:-.23,grove:.35,veil:.83,bastion:-.46,lumen:.67}[card.faction] ?? .4)*(.75+.5*b),
    sweep: (a-.5)*1.45, wind: (.32+.18*b)/Math.max(.82,pace),
    combo: !staged && (kind === 'jab' || kind === 'dash') && pace >= 1.28,
    heavy: kind === 'ram' || kind === 'slam' || kind === 'roll', gap: meleeGap[kind] ?? .88,
    grade: { common:1, rare:1.1, epic:1.25, legendary:1.42 }[card.rarity] ?? 1,
    hue: tint.getHex(), echo: tint.clone().lerp(white,.55).getHex() };
  style.mass=bodyMass(fighter,style);
  styles.set(id,style);
  return style;
}
// A duel is written in real seconds and played on the arena clock, which runs a quarter faster than real time.
const authored = 1.25;
// The body's own attack animation is cut for an even pace. In a duel its three parts are stretched apart:
// the gathering, the blow itself, and the recovery.
function duelWarp(id,beats) {
  const style = fightStyle(id), ranged = style.ranged;
  const from = ranged ? .5 : style.heavy ? .36 : .46, hitAt = ranged ? .74 : .59;
  const total = beats.windUp+beats.travel+beats.after, a = beats.windUp/total, b = (beats.windUp+beats.travel)/total;
  return { a, b, from, hitAt, at:x => x < a ? x/a*from : x < b ? from+(x-a)/(b-a)*(hitAt-from) : hitAt+(x-b)/(1-b)*(1-hitAt) };
}
const stepIn = .48*authored, stepBack = .4*authored;
// Which course the duel takes, how long it may last and where it is seen from (duel-drama.mjs) is settled once per
// pair and kept, so the length the page waits for and the duel on the screen are the same.
const told = new WeakMap();
let lastStory = null, lastShot = null, tellings = 0;
const weigh = (hit,phase) => phase?.tell?.stakes ?? stakesOf(hit,hit.ids.map(id => cards[id].rarity),phase);
function duelPlan(hit,phase) {
  if (told.has(hit)) return told.get(hit);
  const stakes = weigh(hit,phase), story = phase?.tell?.story ?? storyOf(hit,lastStory);
  const looks = hit.ids.map(fightStyle);
  const telling = greeting => composeDuel(hit,looks,{ story, stakes, lean:seedOf(hit.ids.join()) < .5 ? -1 : 1, greeting });
  // A pair with a story never holds a duel past four and a half seconds: a long one meets as rivals do.
  let raw = telling(hit.greeting);
  if (hit.greeting === 'story' && raw.length > 4.5) raw = telling('rival');
  // The camera follows the blow that decides the exchange: the last one.
  const star = raw.order.at(-1) ?? 0;
  const shot = phase?.tell?.shot ?? shotOf(looks[star].kind,lastShot,tellings++);
  lastStory = story; lastShot = shot;
  const clockwise = at => at === undefined ? undefined : at*authored;
  const span = part => part && { ...part, at:part.at*authored, until:part.until*authored };
  const plan = { ...raw, shot, star, brief:Boolean(hit.brief), walk:clockwise(raw.walk), length:clockwise(raw.length), first:clockwise(raw.first), last:clockwise(raw.last),
    starts:Array.from(raw.starts,clockwise), contacts:Array.from(raw.contacts,clockwise), falls:Array.from(raw.falls,clockwise),
    beats:Array.from(raw.beats,beat => beat && { ...beat, seconds:(beat.windUp+beat.travel+beat.after)*authored }),
    lock:span(raw.lock), greet:span(raw.greet), kneel:span(raw.kneel), cheer:span(raw.cheer) };
  // The duels that matter open on the one with the most to lose.
  if (stakes === 'big' || stakes === 'deciding') plan.hero = hit.fallen[0] !== hit.fallen[1] ? Number(hit.fallen[1])
    : Number((cards[hit.ids[1]].cost ?? 0) > (cards[hit.ids[0]].cost ?? 0));
  told.set(hit,plan);
  return plan;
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
  sprite.name = 'duel-hearts';
  return { canvas, map, sprite, ink:canvas.getContext('2d') };
}
function drawLife(board,full,left,crack = 0) {
  const { ink, canvas } = board;
  ink.clearRect(0,0,canvas.width,canvas.height);
  ink.lineJoin = 'round';
  // Match the dark lacquer and fine gold rim of the permanent stat plates.
  const span=full>6 ? 272 : full*74+34;
  const rim=ink.createLinearGradient(0,12,0,116);
  rim.addColorStop(0,'#ffdea2');rim.addColorStop(.52,'#956533');rim.addColorStop(1,'#e1b977');
  const panel=ink.createLinearGradient(0,12,0,116);
  panel.addColorStop(0,'#32251ddd');panel.addColorStop(1,'#080c14e0');
  ink.beginPath();
  ink.roundRect((512-span)/2,14,span,100,50);
  ink.lineWidth=6;ink.strokeStyle='#120e0cba';ink.stroke();
  ink.fillStyle=panel;ink.fill();
  ink.lineWidth=3.5;ink.strokeStyle=rim;ink.stroke();
  const heart = (x,y,r,alive,breaking) => {
    heartPath(ink,x,y,r);
    ink.lineWidth = r*.34; ink.strokeStyle = '#1b0d10'; ink.stroke();
    if (alive && board.saved) {
      ink.fillStyle='#ffcb59'; ink.fill(); ink.lineWidth=4; ink.strokeStyle='#fff5c3'; ink.stroke();
    } else if (alive) {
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
// Added light swallows a pale body. A duel with one in it is lit with less of it, so the figure stays the brightest thing.
let glare = 1;
const glareOf = id => { const light = legendLight[id] ?? 0; return 1-.5*smooth((light-.30)/.28); };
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
  const walk = duelHud.duel.plan.walk ?? stepIn;
  const seen = smooth((age-walk*.5)/(walk*.5))*smooth(leaving/((duelHud.duel.plan.brief ? .18 : .3)*authored));
  for (const board of duelHud.boards) {
    const piece = board.piece;
    const beat = clamp((realNow()-board.pulse)/.42), clinging = kneeling(piece);
    // The last heart beats hard while its owner is down on one knee.
    const pop = 1+Math.max(.17*Math.sin(beat*Math.PI)*(1-beat),.15*clinging*Math.abs(Math.sin(time*7.5)));
    const gone = piece.hit?.fallen ? smooth((time-piece.hit.start-.5)/.4) : 0;
    // Keep counters with each fighter's stance. They must not swap sides or
    // cover the opponent's face when a large attacker crosses the screen.
    const portrait=width/height<.85;
    const under = portrait && piece.side===0;
    const tall = piece.rig?.anatomy?.height ?? 1.24;
    const screen=board.sprite.position.copy(piece.home);
    // Let the label travel part of a long lunge, never across its opponent.
    // In portrait, leave space below the near fighter's feet during recoil.
    if (!under) screen.lerp(piece.current,.36);
    screen.y+=under ? -.38 : tall+.17;
    const depth=-screen.applyMatrix4(camera.matrixWorldInverse).z;
    screen.applyMatrix4(camera.projectionMatrix);
    // On the east bridge the view is mirrored. Numbers go on the outside
    // of each pair. The heart bands leave the centre free for wings and ears.
    const side=portrait || duel.side>0 ? piece.side:1-piece.side;
    const px=(screen.x+1)*width/2;
    const slot=portrait ? px : side ? Math.max(px,width*.65):Math.min(px,width*.35);
    const row=board.row=duelRow(width,height,side,slot,(1-screen.y)*height/2,board.full,pop);
    row.z=screen.z;
    row.scale=2*Math.max(depth,.01)/(height*camera.projectionMatrix.elements[5]);
    const bar=row.scale*row.bar;
    board.sprite.scale.set(bar,bar/4,1);
    screen.set(2*row.x/width-1,1-2*row.y/height,row.z).unproject(camera);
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
function damageNumber(piece,dealt,heavy,gain=false) {
  if (!dealt || reduce.matches) return;
  const canvas = document.createElement('canvas');
  canvas.width = 256; canvas.height = 192;
  const ink = canvas.getContext('2d');
  ink.font = '900 150px Cinzel, Georgia, serif'; ink.textAlign = 'center'; ink.textBaseline = 'middle'; ink.lineJoin = 'round';
  const value=(gain ? '+' : '−')+dealt;
  ink.lineWidth = 26; ink.strokeStyle = gain?'#132414':'#2a0a08'; ink.strokeText(value,128,100,222);
  const fill = ink.createLinearGradient(0,30,0,170);
  fill.addColorStop(0,'#fff6c9'); fill.addColorStop(.5,gain?'#b6ff95':heavy ? '#ff9a3a' : '#ffd25a'); fill.addColorStop(1,gain?'#55e8b0':heavy ? '#ff4d2e' : '#ff8a2e');
  ink.fillStyle = fill; ink.fillText(value,128,100,222);
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  const sprite = new T.Sprite(new T.SpriteMaterial({ map, transparent:true, depthTest:false, depthWrite:false, toneMapped:false }));
  sprite.renderOrder = 41;
  sprite.name = gain?'ability-gain':'duel-damage';
  sprite.userData={id:piece.id,value};
  const phase=latest?.phase;
  const board = duelHud?.boards.find(item => item.piece === piece);
  // A second hit (Twin Strike) replaces the first number on this one fighter.
  if (board) board.damage=sprite;
  sprite.material.opacity = 0;
  sprite.visible=false;
  scene.add(sprite);
  const born = realNow(), bornAt = time, life = 1.15;
  progress({ duration: life*authored*1.6, render() {
    const age = Math.max((realNow()-born)/life,(time-bornAt)/(life*authored));
    sprite.visible=age<1 && phase===latest?.phase && (!board || (board.damage===sprite && duelHud?.boards.includes(board)));
    if (!sprite.visible) return;
    const settle = 1+.18*Math.sin(clamp(age/.25)*Math.PI);
    const rise = (1-clamp(age/.2))**3*.19 - smooth((age-.6)/.4)*.26;
    const row=board?.row;
    if (row) {
      sprite.position.set(2*row.dx/width-1,1-2*(row.y+row.number*rise)/height,row.z).unproject(camera);
      const wide=row.number*row.scale*settle*(heavy?1:.9);
      sprite.scale.set(wide,wide*.75,1);
    } else {
      // A piercing attack can also damage a reserve outside the close-up.
      const pos=sprite.position.copy(piece.home);
      pos.y+=(gain ? 1.66:1.28)-rise;
      const depth=-pos.applyMatrix4(camera.matrixWorldInverse).z;
      pos.applyMatrix4(camera.projectionMatrix);
      if (depth<=0 || Math.abs(pos.x)>1 || Math.abs(pos.y)>1) { sprite.visible=false; return; }
      pos.x=T.MathUtils.clamp(pos.x,-.82,.82);pos.y=T.MathUtils.clamp(pos.y,-.75,.75);pos.unproject(camera);
      const wide=2*depth/(height*camera.projectionMatrix.elements[5])*Math.min(54,width*.097,height*.104)*settle;
      sprite.scale.set(wide,wide*.75,1);
    }
    sprite.material.opacity = clamp(age/.045)*(1-smooth((age-.72)/.28));
  }, clear() {
    if(board?.damage===sprite) board.damage=null;
    sprite.removeFromParent(); map.dispose(); sprite.material.dispose();
  } });
}
// What the blow itself looks like where it lands.
// Replace the generic mark during close shots. Each accent leaves room for
// the damage number and the existing legendary finisher on the same beat.
function accentMark(piece,enemy,style,s,weight,spot) {
  const size=(.84+.41*weight)*s.span*(finishers[piece.id] ? .82 : 1);
  const color=style.hue, glint=style.echo, angle=s.angle+style.roll*.16;
  const cut=(tilt,length=1,hue=color)=>slash(spot,hue,size*length,tilt,.25,.69*s.side);
  switch(s.mark){
    case 'fork': cut(angle);cut(-angle,.76,glint);break;
    case 'fan': for(const a of [-.40,0,.40])cut(angle+a,a ? .8 : 1,a?color:glint);break;
    case 'corona': sigil('sun',spot,glint,size*.68,.33,{flat:false,spin:s.side*.5});shockRing(spot,color,size,.31);break;
    case 'cut': cut(angle,1.3);streaks(spot,glint,few(7),size,.25,.18);break;
    case 'comet': cut(angle,1.15,glint);vortex(spot,color,few(11),.33,{radius:.46,height:.54,turns:.65});break;
    case 'spray': ripple(enemy.home,color,size,.4);streaks(spot,glint,few(10),size,.39,.56);break;
    case 'drum': shockRing(spot,color,size,.32);shockRing(spot,glint,.62*size,.19);break;
    case 'quake': ripple(enemy.home,glint,size,.37);fissures(enemy.home,color,4,.65,1.12);break;
    case 'bubbles': circling(spot,glint,few(7),.12,.48,{close:4,rise:.55,turns:.55,size:.15});shockRing(spot,color,size,.27);break;
    case 'petals': sigil('rose',spot,glint,size,.36,{flat:false,spin:s.side*.6});motes(spot,color,few(8),.41,{spread:.57,rise:.93,gravity:1.9,size:.085});break;
  }
}
function strikeMark(piece, enemy, style, weight, point) {
  const size = (1.25+weight*.7)*style.grade;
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
  const mark = contactPoint(piece,enemy,style);
  const muzzle = strikeOrigin(piece,mark,style).lerp(mark,.065);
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
  vfx.plume(point,faction,{ hue, count:12+Math.round(weight*8), reach:.9+weight*.5, size:.42+weight*.16, life:.6 });
  switch (faction) {
    case 'ember':
      motes(point,0xffb347,18+Math.round(weight*16),1.5,{ spread:.5, rise:1.1, gravity:-.9, size:.085 });
      motes(point,0xff5a1f,10,1.0,{ spread:.9, rise:1.6, gravity:2.4, size:.12 });
      break;
    case 'tide':
      motes(point,0xbfefff,22+Math.round(weight*14),.8,{ spread:1.1, rise:2.3, gravity:7.5, size:.09 });
      ripple(ground,0xc8f4ff,1.5+weight*.6,.7);
      break;
    case 'grove':
      leafBurst(point,.8+weight*.5);
      motes(point,0xd9f59a,10,1.2,{ spread:.6, rise:.9, gravity:.6, size:.07 });
      break;
    case 'bastion':
      scatterStone(ground);
      vfx.skirt(ground,'bastion',{ count:12, reach:1.2+weight*.5 });
      break;
    case 'lumen':
      streaks(point,0xfff2c2,9,2.0+weight,.42,.5);
      pillar(ground,hue,.45);
      break;
    case 'veil':
      motes(point,0xd7b8ff,12,1.1,{ spread:.7, rise:.5, gravity:-.4, size:.075 });
      break;
  }
}

// Cool vapour rolls out to either side of the impact. A single batch also
// gives shadowfire a dark core on phones without requiring another render pass.
function vapour(point, dark) {
  vfx.plume(point,dark ? { cool:0x0b0618, body:0x2a1752, hot:0xb06cff, ink:.85 } : { cool:0x9fb6bd, body:0xdff2f4, hot:0xffffff, ink:.42 },
    { count:20, reach:1.1, rise:1.15, life:dark ? .72 : .85, size:.52, gravity:-.5, drag:2.4, grow:[.4,1.5], rag:1.1, soft:.5, gain:dark ? .9 : .42 });
}

// Contact materials replace the generic shower, never change the combat rules.
// Keep the two outlines legible while light moves away from the contact point.
function materialResponse(kind,point,ground,weight,hue,answer) {
  const size=.84+weight*.32;
  switch(kind) {
    case 'steam':
      vapour(point,false);
      motes(point,0xffbb60,12,.57,{spread:1.04,rise:1.65,gravity:5,size:.081});
      ripple(ground,0x77edec,1.44,.55);
      break;
    case 'cinders':
      leafBurst(point,size,true);
      motes(point,0xff742a,21,.92,{spread:.7,rise:1.3,gravity:.78,size:.13});
      scorch(ground,0xf56a33,.88);
      break;
    case 'spray':
      // Water shears off armour, then falls back onto the stone.
      shards(point,0xacf5ff,few(14),.52,1.2);
      motes(point,0xb0f9ff,24,.75,{spread:1.65,rise:1.75,gravity:7.8,size:.11});
      ripple(ground,0x79dffd,1.72,.57);
      break;
    case 'roots':
      fissures(ground,0x92cd51,5,1.06,1.06);
      leafBurst(ground.clone().add(v(0,.15,0)),.86);
      scatterStone(ground);
      break;
    case 'eclipse':
      sigil('moon',point,0xc098ff,1.12*size,.52,{flat:false,dark:true,spin:.6});
      slash(point,0xffeaaa,1.85*size,-.67,.43,.22);
      shards(point,0xffedb5,few(14),.54,1.16);
      break;
    case 'nightfire':
      vapour(point,true);
      vortex(point,0xab65ff,23,.65,{height:.9,radius:.4,turns:.8,size:.14});
      motes(point,0xff7c4a,10,.73,{rise:1.55,gravity:1.16,size:.087});
      break;
    case 'forge':
      fissures(ground,0xff7022,4,.85,.85);
      sparks(point,0xffae3e,few(22),1.25,.62);
      break;
    case 'prism':
      shards(point,0xffebae,few(16),.6,1.36);
      sigil('hex',point,0xffe89b,size,.38,{flat:false,spin:.6});
      break;
    case 'obsidian':
      shards(point,0xb792ea,few(16),.48,1.28);
      fissures(ground,0x9367e5,4,.84,.83);
      break;
    case 'sunrise':
      sigil('sun',point,answer,1.36*size,.38,{flat:false,spin:1.06});
      motes(point,0xffb450,16,.89,{rise:1.18,gravity:.45});
      break;
    case 'bloom':
      leafBurst(point,.84);
      sigil('rose',ground,0xffefad,1.7,.67,{spin:1.2});
      break;
    case 'dew':
      leafBurst(point,.86);
      motes(point,0xb4ffff,15,.74,{spread:.86,rise:1.65,gravity:6.5,size:.12});
      break;
    case 'nightfall':
      leafBurst(point,.78);
      vortex(ground,0xbc83ff,19,.78,{height:.92,radius:.7,turns:.66,size:.13});
      break;
    case 'glitter':
      sigil('stars',point,0xffefb5,1.18*size,.48,{flat:false,spin:.38});
      ripple(ground,0xa0e7ff,1.68,.7);
      break;
    case 'undertow':
      vortex(ground,0x879cff,26,.76,{inward:true,height:.72,radius:.89,turns:1.4});
      ripple(ground,answer,1.35,.61);
      break;
    default: elementImpact(kind,point,ground,weight,hue);
  }
}

function impact(piece,enemy,dealt,fallen,point,motion) {
  if (reduce.matches) return;
  scarBridge(piece,point,dealt,fallen);
  const hue=unitColor(piece.id), answer=unitColor(enemy.id);
  const weight=clamp((dealt+(fallen ? 2 : 0))/5);
  const faction=cards[piece.id].faction, rival=cards[enemy.id].faction;
  const quick=rush!==1 || motion.brief;
  const ground=point.clone();
  ground.y=terrain.heightAt(ground.x,ground.z)+.025;
  // Wardens already have a separate authored spectacle. Retain the material
  // response, keeping the white contact core smaller under that signature.
  const signature=finishers[piece.id] || grand[piece.id];
  const size=(.68+weight*.62)*(signature ? .72:1);
  const core=burst(point,hue,size,.17);
  core.name='duel-contact';
  core.userData.attacker=piece.id;
  if (motion.hit.guarded?.[enemy.side]){
    sigil('shield',point,0xffdd94,.91,.36,{flat:false,spin:0});
    shockRing(point,0xffd074,1.08,.32);
  }
  core.userData.reaction=reactionOf(faction,rival) ?? faction;
  if (quick) { ripple(ground,hue,1.03,.31); return; }
  const along=enemy.home.clone().sub(piece.home).setY(0).normalize();
  const across=v(along.z,0,-along.x);
  const scatter=pushed(ground,along,.26+weight*.27);
  scatter.y=terrain.heightAt(scatter.x,scatter.z)+.01;
  // Glancing light across the silhouette. Leave the white core at the
  // contact joint, carry the material response away along the actual strike.
  flash(pushed(point,across,.49*motion.styleSide),hue,size*.72,.19,.32);
  streaks(point,hue,4+Math.round(weight*3),.47+weight*.41,.24);
  if(!motion.together || motion.lead){
    materialResponse(core.userData.reaction,point,scatter,weight,hue,answer);
    switch(terrain.place){
      case 'ember': fissures(scatter,0xff9637,3,.54,.67);break;
      case 'bastion': scatterStone(scatter);break;
      case 'grove': leafBurst(scatter,.5);break;
      case 'tide': wetRing(scatter,.65);break;
      case 'lumen': for(const side of [-1,1])beam(point,pushed(scatter,across,side*.44),hue,.053,.27);break;
      case 'veil': sigil('moon',scatter,0x765490,.91,.52,{spin:-.4});break;
    }
  }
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

// Which way a blow drives the body it meets: down, up, round, or straight back.
const blowOf = ({ kind }) => kind === 'slam' || kind === 'dive' || kind === 'pounce' ? 'above' : kind === 'ram' || kind === 'erupt' ? 'below' : kind === 'sweep' || kind === 'roll' || kind === 'blink' ? 'round' : 'front';
// The second time a legend strikes in a match it comes from the other side.
const fought = new Map();
const handOf = (id,again = 0) => fightStyle(id).side*(again%2 ? -1 : 1);

function begin(piece,type,delay = 0,target = null, hit = null) {
  piece.motion = { type, start: time+delay, events: new Set(), target, hit };
}

function worldPoint(piece) {
  return piece.current.clone().add(v(0,.67,0));
}

function portalYaw(lane, side) {
  return (lane === 2 ? -.43 : .56) + (side ? -.19 : .06);
}

// Between duels your own legends stand half turned to the enemy: the face is still seen, and so is what they are there for.
const restTurn = 1.42;
// How far down a legend is: on one knee with its last heart, or swaying on a blow it will not survive.
function kneeling(piece) {
  if (reduce.matches) return 0;
  const { kneel, doom } = piece;
  const down = kneel ? smooth((time-kneel.at)/(.14*authored))*(1-smooth((time-kneel.until+.22*authored)/(.24*authored))) : 0;
  return Math.max(down,doom ? .6*smooth((time-doom.since-.1)/.3) : 0,piece.sag ?? 0);
}
function baseDirection(piece) {
  if (piece.row===0) {
    const other = frontFighter(1-piece.side,piece.lane);
    if (other) {
      const clash = currentDuel()?.hit.lane===piece.lane;
      const ready = piece.readyAt && time>=piece.readyAt;
      if (!clash && !ready && piece.side===0 && piece.id!=='mossum' && stage.dataset.callLane!==String(piece.lane)) return piece.lane===2 ? -restTurn : restTurn;
      if (clash || ready || piece.side===0) return Math.atan2(other.home.x-piece.home.x,other.home.z-piece.home.z);
    }
  }
  const bias = piece.lane === 0 ? .50 : piece.lane === 2 ? -.51 : .36;
  return piece.side === 0 ? bias : -bias;
}

const white = new T.Color(0xffffff);

function overviewStature() {
  const boost = width < 900 && width/height < .85 ? tune('stature',1.22)
    : height <= 540 && innerWidth <= 1024 ? .62 : .16;
  return 1 + boost * (1-shot);
}

// For a few frames the struck body is lit in the attacker's colour, so the eye finds who was hit even in a crowded clash.
const struckColor = new T.Color();
function struckLight(piece) {
  const rig = piece.rig, age = piece.hit ? time-piece.hit.start : Infinity;
  const glow = reduce.matches || age < 0 || age > .30 ? 0 : glare*Math.exp(-age*11)*(piece.hit.soft ? .06 : .13+.15*(piece.hit.power ?? .5));
  if (!glow && !rig.struck) return;
  if (!rig.skins) { const found = new Map(); rig.root.traverse(part => { for (const skin of [part.material].flat()) if (skin?.emissive && !found.has(skin)) found.set(skin,{ hue:skin.emissive.clone() }); }); rig.skins = found; }
  struckColor.set(piece.hit?.hue ?? 0xffffff).lerp(white,.25*Math.exp(-age*30));
  for (const [skin,own] of rig.skins) {
    // Not every pose sets its own glow again, so what was added last time is taken off first.
    if (skin.emissiveIntensity === own.lit) skin.emissiveIntensity = own.plain;
    skin.emissive.copy(own.hue); own.lit = undefined;
    if (glow) { own.plain = skin.emissiveIntensity; skin.emissive.lerp(struckColor,.9); own.lit = skin.emissiveIntensity += glow; }
  }
  rig.struck = glow > 0;
}
// The paws, or the head of a body that strikes with it, draw light behind them through the fast part of the blow.
const kickedDust = { cool:0x2b2622, body:0x85776a, hot:0xb8a898, ink:.42 };
function limbTrails(piece, motion, style) {
  const joints = piece.rig.anatomy, paws = piece.rig.strikingPaws ?? joints?.paws ?? [];
  const tips = (style.heavy || !paws.length ? [joints?.head] : paws.slice(0,lite ? 1 : 2)).filter(Boolean);
  for (const joint of tips) vfx.streamer(() => piece.motion === motion && motion.striking ? joint.getWorldPosition(v()) : null,cards[piece.id].faction,
    { hue:style.hue, wide:style.heavy ? .20 : .115, seconds:1.1, keep:.15 });
}
function applyRig(piece, point, mode, at, size = 1, direction = baseDirection(piece), leap = 0, lean = 0, bank = 0) {
  const rig = piece.rig;
  if (!rig) return;
  rig.root.visible = true;
  if(mode==='cheer' && !reduce.matches && combatScore[piece.id]){
    const joy=celebration(combatScore[piece.id],at);
    lean+=joy.pitch;bank+=joy.roll;direction+=joy.yaw;leap=joy.jump;
  }
  rig.root.position.copy(point).add(v(0,leap,0));
  let [sx,sy,sz] = piece.stretch ?? [1,1,1];
  let catchStep = 0;
  if (mode === 'idle' && !reduce.matches) {
    if(piece.greeting){
      const p=clamp((time-piece.greeting.start)/.7);
      const arc=Math.sin(Math.PI*p);
      if(piece.greeting.type==='leap'){
        rig.root.position.y+=.23*arc;
        bank+=Math.sin(2*Math.PI*p)*.075;
      }else{
        lean+=.24*arc*arc;
        sy*=1-.08*arc;
      }
      if(p>=1)delete piece.greeting;
    }
    // At rest the body breathes and shifts its weight, each fighter on its own beat.
    const beat = time*2.3+piece.home.x*3.1+piece.side*1.7;
    const breathe = Math.sin(beat);
    if (piece.row === 0 && frontFighter(1-piece.side,piece.lane)) lean += .045+.012*breathe;
  }
  const down = kneeling(piece);
  if (down) {
    const pant = Math.sin(time*8.5);
    sy *= 1-(.15+.02*pant)*down; sx *= 1+.05*down; sz *= 1+.05*down;
    lean += (.23+.03*pant)*down;
  }
  if (mode === 'idle' && piece.readyAt && time >= piece.readyAt && !piece.stance?.done && !reduce.matches) {
    // Next in line: low, forward and restless.
    const set = smooth((time-piece.readyAt)/.35);
    lean += .10*set; sy *= 1-(.045+.02*Math.abs(Math.sin(time*6.2)))*set;
  }
  if (piece.hit && !reduce.matches) {
    const age=time-piece.hit.start;
    const {mass}=fightStyle(piece.id);
    const reaction=recoilAt(age,mass,piece.hit.power??.5,piece.hit.soft);
    if(age>=0 && reaction.p<1){
      const {spring,skid}=reaction;
      catchStep=reaction.catchStep;
      // The centre of mass recoils while the toes and shadow stay on stone.
      sz*=1-.12*spring; sy*=1-.055*spring; sx*=1+.068*spring;
      lean-=spring*.085; bank+=catchStep*.07;
      if(piece.hit.from) {
        const away=point.clone().sub(piece.hit.from).setY(0).normalize();
        rig.root.position.addScaledVector(away,skid);
        const {x,z}=rig.root.position;
        rig.root.position.y+=terrain.heightAt(x,z)-terrain.heightAt(point.x,point.z);
      }
    }
  }
  // On an upright phone the whole board is as wide as a thumb is long, so in the overview creatures stand taller
  // than life, like pieces on a travel board. Close-ups bring them back to their true size.
  const stature = overviewStature();
  // A Warden is the Hollow's own: it gets its own rig (never shared with the same creature in the player's hand), stands half again as tall, and carries its darkness with it.
  if (piece.unit?.boss && !piece.warden) piece.warden = hollowWarden(scene,piece,{ lite, still: reduce.matches });
  rig.root.scale.set(sx,sy,sz).multiplyScalar(rig.scale * .82 * size * stature * (piece.warden ? wardenStature : 1));
  piece.warden?.update(time-clockStart,camera,rig.root.position,rig.root.visible ? 1 : 0);
  const previous = piece.heading ?? direction;
  const turn = Math.atan2(Math.sin(direction-previous),Math.cos(direction-previous));
  piece.heading = previous + turn*(reduce.matches ? 1 : .22);
  rig.root.rotation.set(lean,piece.heading+(piece.spin ?? 0),bank,'YXZ');
  piece.current.copy(rig.root.position);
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
  const source=piece.helper;
  if (source && (mode==='cheer'||mode==='wake')) {
    const delta=Math.atan2(source.x-point.x,source.z-point.z)-piece.heading;
    look+=T.MathUtils.clamp(Math.atan2(Math.sin(delta),Math.cos(delta)),-.84,.84)*Math.sin(Math.PI*at);
  }
  look+=catchStep*.29*(piece.side ? -1:1);
  piece.look = (piece.look ?? 0) + (look-(piece.look ?? 0))*(source ? .23:.11);
  const style = fightStyle(piece.id);
  const again = piece.motion?.again ?? 0, struckFor = piece.hit && !reduce.matches ? recoilAt(time-piece.hit.start,style.mass,piece.hit.power ?? .5,piece.hit.soft).p : 0;
  rig.pose({ calm:reduce.matches, t: reduce.matches ? 0 : time-clockStart, action: mode, progress: at, recoil, charged: Boolean(piece.unit.awake), facing: piece.side ? -1 : 1, look: piece.look, tilt,
    style: style.kind+(style.combo ? '+' : ''), hand: mode === 'attack' ? handOf(piece.id,again) : style.side, power: piece.hit?.power ?? .4,
    again, walk: piece.stepping, quiet: Boolean(piece.stance || piece.readyAt || piece.arriving), blow: piece.hit?.blow, blowSide: piece.hit?.turn, hurt: struckFor });
  rig.dissolve?.(mode === 'fall' && !reduce.matches ? piece.gone ?? 0 : 0,unitColor(piece.id));
  struckLight(piece);
  piece.contact.position.copy(rig.root.position);
  piece.contact.position.y=terrain.heightAt(piece.current.x,piece.current.z)+.031;
  piece.contact.scale.setScalar(size * stature);
  piece.contact.material.opacity = .75 * (1 - Math.min(.60,leap*1.58)) * (mode === 'fall' ? 1-(piece.gone ?? 0) : 1);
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
const footing = piece => v(piece.current.x,terrain.heightAt(piece.current.x,piece.current.z)+.02,piece.current.z);
const grand = {
  kazrith(from,to,hue) { pillar(footing(to),0xff7a2a,1); streaks(worldPoint(to),0xffb347,few(30),2.6,.6,.6); scorch(footing(to),hue,1.6); motes(worldPoint(to),0xffd27a,few(40),1.2,{ rise:1.7, spread:.8 }); },
  cindervale(from,to,hue) { leafBurst(worldPoint(to),1.8,true); motes(worldPoint(to),0xffe08a,few(34),1.4,{ rise:1.2, gravity:1.4, spread:.9 }); ripple(footing(to),0x9be37a,2,.7); trace(worldPoint(from),worldPoint(to),0xffe08a); },
  aegisaur(from,to,hue) { raiseStone(footing(to),from.side,.74); fissures(footing(to),0xffc56a,5,1.04,.94); ripple(footing(to),hue,1.74,.56); },
  prismane(from,to) { const heart = worldPoint(to); for (const [index,tint] of [0xff6b6b,0xffd166,0x7ae582,0x6fd6ff,0xb9a0ff].entries()) trace(heart.clone().add(v((index-2)*.5,2.4,-.3)),heart,tint); flash(heart,0xffffff,2.2,.5); streaks(heart,0xfff3c4,few(28),2.4,.5,.2); },
  lunessa(from,to) { const heart = worldPoint(to); wisps(heart,0xb9a0ff,few(26),1.2,1.5); burst(heart,0xe6dcff,2,.55); ripple(footing(to),0x6b4fd6,2.2,.8); pillar(footing(to),0xb9a0ff,.9); },
  bulo(from,to) { for (const size of [1.4,2.1,2.9]) ripple(footing(to),0x6fd6ff,size,.5+size*.12); motes(worldPoint(to),0xc9f1ff,few(44),1.1,{ rise:2.2, gravity:5, spread:1, size:.08 }); burst(worldPoint(to),0x9fe6ff,1.9,.45); },
};
// Signature moves of the epic and legendary cards: every one has a wind-up and an impact of its own, written from who the
// creature is. `c` holds both fighters, where they stand (`at`, `to`), their stones (`home`, `ground`), the way the blow
// travels (`dir`, `across`) and `lead`, the time left until the blow lands, so what is thrown in the wind-up arrives with it.
const F1 = 0xff7a2a, F2 = 0xffb347, F3 = 0xff3b14, F4 = 0xffe2a0;
const W1 = 0x4fd8ff, W2 = 0xbfefff, W3 = 0x1f8fd0, W4 = 0x7af5e0;
const G1 = 0x8fe05a, G2 = 0xffe08a, G3 = 0x3f9a3a, G4 = 0xff9ac8;
const V1 = 0xb07aff, V2 = 0xe6dcff, V3 = 0x6b3fd6, V4 = 0xff7ad9;
const B1 = 0xa9c4dc, B2 = 0xffc56a, B4 = 0x7fd0ff;
const L1 = 0xffe38a, L2 = 0xfff6d8, L3 = 0xffb52e, L4 = 0x9fd8ff;
const rainbow = [0xff6b6b,0xffd166,0x7ae582,0x6fd6ff,0xb9a0ff];
const finishers = {
  // ── Ember ──
  // Molten coil: a ring of lava circles the enemy and pulls tight.
  scoriax: {
    wind(c) { vortex(lift(c.ground,.14),F1,44,c.lead+.08,{ radius:1.25, height:.3, turns:1.5, inward:true, size:.13 }); fissures(c.home,F3,3,1,1.4); gather(c.at,F2,c.lead,.5);
      circling(lift(c.ground,.16),F1,10,1.2,c.lead+.05,{ close:.4, turns:1.2, size:.4 }); },
    hit(c) { circling(c.to,F2,9,.9,.32,{ close:.1, turns:.8, size:.4 }); fissures(c.ground,F1,7,1.2,2.2); pillar(c.ground,F3,.55); scorch(c.ground,F1,1.3); shockRing(c.to,F1,1.5,.3);
      motes(c.to,F4,26,1.1,{ rise:1.6, gravity:-.6, spread:.4 }); },
  },
  // Back-fire: the volcano on its back lobs three lava bombs that land one after another.
  vulkit: {
    wind(c) { const vent = lift(c.at,.5); burst(vent,F1,.9,.3); wisps(vent,0x6a5a52,4,.9,.5); motes(vent,F2,18,.8,{ rise:2.4, spread:.3, gravity:4 });
      [-.55,0,.5].forEach((far,i) => projectile(vent,lift(pushed(c.ground,c.across,far),.2),i === 1 ? F2 : F1,c.lead+i*.12,{ arc:2.3, bend:far*.6, size:.5, tail:20 })); },
    hit(c) { [-.55,0,.5].forEach((far,i) => after(i*.12,() => { const spot = pushed(c.ground,c.across,far);
        burst(lift(spot,.25),F2,1.2,.3); scorch(spot,F1,.8); scatterStone(spot); motes(lift(spot,.2),F1,12,.8,{ rise:1.8, spread:.5, gravity:5 }); jolt(.12,.1); }));
      wisps(c.to,0x6a5a52,5,1.2,.9); fissures(c.ground,F3,4,.9,1.8); },
  },
  // Furnace hammer: the fists go white-hot, and the blow sends a line of fire up through the enemy.
  coalossus: {
    wind(c) { gather(lift(c.at,.2),F4,c.lead,.75); fissures(c.home,F1,5,.8,1.2); flash(lift(c.at,.2),F1,1.3,c.lead); },
    hit(c) { fissures(c.ground,F1,9,1.5,2.4); scatterStone(c.ground); shockRing(c.to,F4,2,.36); jolt(.25,.2);
      [0,1,2,3].forEach(i => after(i*.07,() => { const spot = pushed(c.ground,c.dir,(i-.8)*.55); pillar(spot,i%2 ? F2 : F1,.6); scorch(spot,F3,.7); }));
      motes(c.to,F2,22,1.2,{ rise:1.5, spread:.7, gravity:1.5 }); },
  },
  // Pride roar: the mane flares out into a ring of fire, and the roar rolls over the enemy in three waves.
  ignarok: {
    wind(c) { circling(lift(c.at,.15),F1,12,.32,c.lead,{ close:2.8, turns:.5, size:.5, upright:true, on:c.me }); gather(lift(c.at,.1),F2,c.lead,.6); streaks(c.at,F2,10,1.2,c.lead,.2); },
    hit(c) { breath(c.at,c.to,F1,F2,.3); scorch(c.ground,F1,1.4);
      [0,1,2].forEach(i => after(i*.08,() => shockRing(c.at.clone().lerp(c.to,.3+i*.5),i ? F1 : F4,1.1+i*.75,.34)));
      motes(c.to,F2,20,1,{ rise:1.2, spread:.8, gravity:-.5 }); },
  },
  // Rebirth dive: a twister of flame lifts it, burning wings close on the enemy, and embers rain after.
  solfurn: {
    wind(c) { vortex(c.home,F1,60,c.lead+.2,{ radius:.5, height:2.2, turns:2.5, size:.13 }); motes(c.at,F4,16,c.lead,{ rise:2.2, gravity:-1, spread:.3, size:.07 }); },
    hit(c) { slash(c.to,F1,2.7,.5,.34,-1.2); slash(c.to,F2,2.7,Math.PI-.5,.34,1.2); pillar(c.ground,F2,.7); burst(c.to,F4,1.6,.4); scorch(c.ground,F1,1.2);
      rain(c.ground,F2,26,1.1,{ radius:1.1, height:2.6 }); },
  },
  // Warden of Ember: wings of fire open, the breath pours out, and the sky answers with falling fire.
  kazrith: {
    wind(c) { const chest = lift(c.at,.4); slash(chest,F1,3.3,.55,c.lead,-.9); slash(chest,F1,3.3,Math.PI-.55,c.lead,.9); gather(lift(c.at,.25),F4,c.lead,1.1);
      fissures(c.home,F1,8,1.3,1.8); vortex(c.home,F2,50,c.lead+.2,{ radius:.7, height:2.4, turns:1.5 }); },
    hit(c) { breath(lift(c.at,.2),c.to,F1,F4,.4); fissures(c.ground,F3,12,1.9,3); shockRing(c.to,F4,2.8,.42); rain(c.ground,F2,34,1.6,{ radius:1.5, height:3 });
      [0,1,2,3].forEach(i => { const spot = ringPoint(c.ground,.9,i*1.7+.4);
        comet(lift(spot,.1),i%2 ? F2 : F1,.34,{ size:.8, delay:.1+i*.11, lean:v(-1.4+i*.5,4.6,-.6) });
        after(.44+i*.11,() => { burst(lift(spot,.2),F2,1.3,.3); scorch(spot,F1,.8); scatterStone(spot); jolt(.14,.1); }); }); },
  },
  // The mountain wakes: its crown erupts, lightning walks in the ash, and the sky comes down as burning rock.
  calderon: {
    wind(c) { const crown = lift(c.at,.7); pillar(c.home,F3,c.lead+.3); wisps(crown,0x6a5a52,8,1.4,1.2); fissures(c.home,F1,9,1.4,2); streaks(crown,F2,18,2.2,.6,.9);
      for (let i = 0; i < 5; i++) projectile(crown,crown.clone().add(v((i-2)*.55,4.4,(i%2-.5)*.6)),i%2 ? F2 : F1,c.lead*.9,{ arc:0, size:.5, delay:i*.04, tail:16 }); },
    hit(c) { bolt(c.to.clone().add(v(-1.3,3.4,0)),c.to,F4,.3,2); after(.2,() => bolt(c.to.clone().add(v(1.1,3.2,.2)),lift(c.ground,.1),F2,.28,2));
      fissures(c.ground,F1,14,2.1,3.2); scorch(c.ground,F3,2.1); shockRing(c.to,F4,2.8,.42); wisps(c.to,0x6a5a52,8,1.6,1.3); jolt(.3,.25);
      for (let i = 0; i < 6; i++) { const spot = i ? ringPoint(c.ground,.75+.25*(i%2),i*1.26) : c.ground.clone();
        comet(lift(spot,.1),i%2 ? F2 : F1,.3,{ size:.9, delay:i*.1, lean:v((i-2.5)*.3,4.8,-.4) });
        after(.3+i*.1,() => { burst(lift(spot,.2),F2,1.4,.3); scorch(spot,F1,.9); scatterStone(spot); motes(lift(spot,.2),F1,10,.8,{ rise:1.8, spread:.5, gravity:5 }); jolt(.16,.12); }); } },
  },
  // ── Tide ──
  // Riptide lash: two ribbons of water whip round, one great lash lands, and the tide pulls life back to it.
  ondeel: {
    wind(c) { energyRibbon(c.at,c.to,W1,.9,.09,c.lead+.1,.8); energyRibbon(c.at,c.to,W2,.5,.06,c.lead+.1,-.8); motes(c.at,W2,14,c.lead,{ spread:.5, rise:1.2, gravity:4, size:.07 }); },
    hit(c) { slash(c.to,W1,3,.1,.3,1.6); motes(c.to,W2,30,.8,{ spread:1.2, rise:2, gravity:7, size:.08 }); ripple(c.ground,W1,1.9,.7);
      after(.12,() => { energyRibbon(c.to,c.at,W4,.7,.07,.5,.3); projectile(c.to,c.at,W4,.45,{ arc:.6, size:.3 }); projectile(c.to,c.at,W2,.5,{ arc:.9, bend:.4, size:.24, delay:.06 }); }); },
  },
  // Pearl cannon: a ward of water swells round the shell, the pearl charges, and fires one clean ray.
  pearlback: {
    wind(c) { dome(c.home,W4,.95,c.lead+.25); gather(lift(c.at,.2),W2,c.lead,.8); ripple(c.home,W1,1.6,c.lead); },
    hit(c) { beam(lift(c.at,.15),pushed(c.to,c.dir,2.2),W4,.5,.42); shockRing(c.to,W2,2,.36); burst(c.to,W2,1.5,.35); ripple(c.ground,W4,1.9,.7); ripple(c.ground,0xffffff,1.2,.5);
      motes(c.to,W2,26,1.5,{ spread:.7, rise:1.3, gravity:-1.2, size:.09 }); },
  },
  // Winter's seal: a snowflake freezes onto the stone under the enemy, then the ice comes up and shatters.
  glacielle: {
    wind(c) { sigil('snow',c.ground,W2,2.3,c.lead+.6,{ spin:.6 }); rain(c.ground,W2,22,c.lead+.3,{ radius:1, height:2.4, speed:.5, length:.1 }); wisps(c.to,0xd8f4ff,4,c.lead+.2,.7); },
    hit(c) { spikes(c.ground,'tide',1.3); shards(c.to,0xe8fbff,22,1,1.6); shockRing(c.to,0xffffff,2.2,.4); burst(c.to,W2,1.4,.3);
      motes(c.to,0xe8fbff,18,1.6,{ spread:.8, rise:.5, gravity:.3, size:.06 }); },
  },
  // Breaker: the sea stands up behind it and rolls over the enemy as one wall.
  marrowave: {
    wind(c) { tidalWall(pushed(c.home,c.dir,-.8),pushed(c.ground,c.dir,.3),W1,c.lead,2); ripple(c.home,W1,1.8,.6); motes(c.at,W2,16,c.lead,{ spread:.7, rise:1.6, gravity:5, size:.08 }); },
    hit(c) { motes(c.to,W2,44,1,{ spread:1.4, rise:2.6, gravity:7 }); ripple(c.ground,W2,2.4,.8); ripple(c.ground,W1,1.6,.6); wisps(c.to,0x8fdcff,5,.9,.9); shockRing(c.to,W2,1.8,.3);
      after(.22,() => rain(c.ground,W2,20,.8,{ radius:1.2, height:1.8 })); },
  },
  // Lure and jaws: one small light in the dark water, and then the deep closes its teeth.
  abyssoth: {
    wind(c) { const lure = lift(c.to,.75); flash(lure,W4,.9,c.lead); circling(lure,W4,3,.16,c.lead,{ turns:1.5, size:.22 }); gather(lure,W4,c.lead,.5); wisps(c.to,0x1f4f7a,6,c.lead+.3,.9); },
    hit(c) { jaws(c.to,W4,2.7,.34);
      after(.15,() => { burst(c.to,W2,1.7,.35); shockRing(c.to,W4,1.9,.34); motes(c.to,W2,22,1.4,{ spread:.6, rise:1.2, gravity:-1, size:.08 }); energyRibbon(c.to,c.at,W4,.5,.06,.5); jolt(.2,.2); }); },
  },
  // Maelstrom: twin spirals of water climb her, the tide circle opens under the enemy, and a geyser takes it.
  thalmora: {
    wind(c) { vortex(c.home,W1,60,c.lead+.3,{ radius:.6, height:2.4, turns:2 }); vortex(c.home,W4,40,c.lead+.3,{ radius:.9, height:1.8, turns:-1.6 });
      sigil('rune',c.ground,W4,2.8,c.lead+1.3,{ spin:-1.2 }); rain(c.ground,W2,24,c.lead+.6,{ radius:1.5, height:3 }); },
    hit(c) { pillar(c.ground,W2,1); vortex(c.ground,W1,80,1.2,{ radius:.5, height:3, turns:3, flare:2.2, size:.12 }); circling(c.to,W2,8,1.6,.4,{ close:.1, turns:1, size:.36 });
      motes(c.to,W2,50,1.1,{ spread:1.3, rise:3, gravity:7 }); for (const size of [1.5,2.3,3.1]) ripple(c.ground,size > 2 ? W1 : W2,size,.5+size*.12); shockRing(c.to,W2,2.6,.4);
      after(.3,() => { ripple(c.home,W4,1.6,.9); motes(c.at,W4,14,1.2,{ rise:1, gravity:-.5, spread:.4, size:.07 }); }); },
  },
  // The drowned bell: three tolls ring out over the water, the sea closes in from both ends, and rains back down.
  leviarch: {
    wind(c) { const bell = lift(c.at,.9); gather(bell,W2,c.lead,.6);
      [0,1,2].forEach(i => after(i*c.lead/3.2,() => { shockRing(bell,i === 2 ? W2 : W4,2.2+i*.7,.5); ripple(c.home,W1,1.6+i*.5,.6); jolt(.06,.05); }));
      tidalWall(pushed(c.ground,c.dir,-2.6),c.ground,W1,c.lead,2.3); tidalWall(pushed(c.ground,c.dir,2.2),c.ground,W3,c.lead,2); },
    hit(c) { pillar(c.ground,W2,1.1); motes(c.to,W2,60,1.3,{ spread:1.5, rise:3.4, gravity:7 }); for (const size of [1.6,2.5,3.3]) ripple(c.ground,size > 2 ? W3 : W2,size,.5+size*.12);
      shockRing(c.to,W2,2.6,.4); after(.12,() => shockRing(c.to,W4,3.4,.5)); scorch(c.ground,W3,1.8); wisps(c.to,0x8fdcff,7,1.2,1.2); jolt(.35,.3);
      after(.5,() => rain(c.ground,W2,40,1.4,{ radius:1.7, height:3.4 })); },
  },
  // ── Grove ──
  // Wing dust: the eye-spots on its wings flash, golden dust spirals out, and settles on the enemy.
  cindervale: {
    wind(c) { for (const far of [-.55,.55]) sigil('eye',lift(pushed(c.at,c.across,far),.2),G2,.95,c.lead+.1,{ flat:false, spin:0, on:c.me }); circling(c.at,G2,10,.3,c.lead,{ close:3.2, turns:1, size:.2, on:c.me }); },
    hit(c) { vortex(c.to,G2,50,.9,{ radius:1.3, height:1, turns:1.5, inward:true, size:.09 }); shockRing(c.to,G2,1.8,.36);
      after(.25,() => motes(c.to,0xfff3c4,20,1.4,{ rise:.5, gravity:.5, spread:.6, size:.06 })); },
  },
  // Thorn pounce: petals whirl round its paws, three claw strokes land, and a rose opens where the enemy stood.
  petalynx: {
    wind(c) { vortex(c.home,G4,40,c.lead+.2,{ radius:.7, height:.9, turns:2, size:.11 }); leafBurst(c.at,.5); },
    hit(c) { [0,1,2].forEach(i => after(i*.07,() => slash(c.to.clone().add(v((i-1)*.22,(1-i)*.12,0)),i === 1 ? 0xffffff : G4,1.9,-.9+i*.25,.2,.9)));
      sigil('rose',c.ground,G4,2.2,1.5,{ spin:.5 }); motes(c.to,G4,28,1.2,{ spread:.9, rise:1.4, gravity:2, size:.09 }); leafBurst(c.to,1.1); },
  },
  // Crown of the wood: antlers of light branch up from its head, and the charge tears a furrow of thorns through the enemy.
  verdantler: {
    wind(c) { const head = lift(c.at,.45); for (const lean of [-1,1]) bolt(head,head.clone().add(v(lean*.8,1.3,0)),G1,c.lead+.15,2,true,c.me); motes(head,G2,12,c.lead,{ rise:1.2, gravity:-.3, spread:.4, size:.07 }); },
    hit(c) { streaks(c.to,G1,16,2.2,.4,.1); leafBurst(c.to,1.3); shockRing(c.to,G2,1.8,.32); ripple(c.ground,G1,1.9,.7);
      [0,1,2,3].forEach(i => after(i*.06,() => spikes(pushed(c.ground,c.dir,(i-.5)*.5),'grove',.9))); },
  },
  // Rootbound: roots run under the stone, leaves start to fall, and a cage of roots closes over the enemy.
  oldbough: {
    wind(c) { groundRunner(c.home,c.ground,G3,c.lead,'grove'); rain(c.ground,G1,18,c.lead+.6,{ radius:1.2, height:2.6, speed:.5, length:.12 }); ripple(c.home,G3,1.7,.7); },
    hit(c) { rootCage(c.ground,0x2f5a1c,1.7,1); leafBurst(c.to,1.4); ripple(c.ground,G1,2,.8); scatterStone(c.ground); motes(c.to,G2,14,1.4,{ rise:.8, gravity:.4, spread:.7, size:.07 }); },
  },
  // Bloom lance: a flower opens under her, a lance of spring light leaves her antlers, and blossoms open round the enemy.
  sylvara: {
    wind(c) { sigil('rose',c.home,G2,2,c.lead+.4,{ spin:.4 }); gather(lift(c.at,.4),G1,c.lead,.7); motes(c.at,G2,12,c.lead+.2,{ rise:.9, gravity:-.2, spread:.6, size:.06 }); },
    hit(c) { beam(lift(c.at,.4),pushed(c.to,c.dir,1.6),G2,.26,.36); burst(c.to,G2,1.5,.35); ripple(c.ground,G1,1.8,.7); leafBurst(c.to,.9,true);
      [0,1,2].forEach(i => after(.08+i*.1,() => { const spot = ringPoint(c.ground,.85,i*2.1+.4); sigil('rose',spot,i === 1 ? G4 : G1,.95,1.3,{ spin:.8 }); motes(lift(spot,.1),G2,6,.9,{ rise:.9, gravity:.3, spread:.2, size:.06 }); })); },
  },
  // The first tree: seeds rise from its shell, a trunk of light stands up through the enemy, and a golden crown opens and sheds.
  heartwood: {
    wind(c) { sigil('rose',c.home,G1,2.8,c.lead+.8,{ spin:.3 }); motes(c.at,G2,30,c.lead+.3,{ rise:2, gravity:-.4, spread:.5, size:.08 }); vortex(c.home,G1,40,c.lead+.2,{ radius:.9, height:1.6, turns:1 }); },
    hit(c) { const crown = lift(c.ground,2.05); beam(c.ground,lift(c.ground,2.2),G1,.75,1.1); spikes(c.ground,'grove',1.5);
      circling(crown,G2,12,.3,1.1,{ close:4.2, turns:.4, size:.75, tilt:.25 }); circling(crown,G1,9,.2,1.1,{ close:4.4, turns:-.3, size:.6, rise:.25, tilt:.25 }); leafBurst(crown,2.2,true);
      shockRing(c.to,G2,2.4,.4); ripple(c.ground,G1,2.6,.8);
      after(.35,() => rain(c.ground,G2,34,1.5,{ radius:1.6, height:3, speed:.7, length:.14 })); after(.3,() => { ripple(c.home,G1,1.8,.9); ripple(c.home,0xffffff,1.1,.6); }); },
  },
  // World-root: the ground greens and cracks under its fists; the blow lands twice, and the second brings the roots up.
  yggrum: {
    wind(c) { fissures(c.home,G1,10,1.4,1.8); vortex(c.home,G1,50,c.lead+.2,{ radius:1, height:2, turns:1.2 }); gather(lift(c.at,.5),G2,c.lead,1); leafBurst(c.at,1.2); },
    hit(c) { fissures(c.ground,G1,12,1.8,3); scatterStone(c.ground); shockRing(c.to,G2,2.4,.38); spikes(c.ground,'grove',1.2); leafBurst(c.to,1.5);
      after(.3,() => { jolt(.5,.45); noise('slam',c.me.id); rootCage(c.ground,0x2f5a1c,1.9,1.35); ripple(c.ground,G1,3.1,.9); ripple(c.ground,0xffffff,2.2,.6); shockRing(c.to,G1,3.2,.45);
        scatterStone(c.ground); leafBurst(lift(c.to,.4),2,true); }); },
  },
  // ── Veil ──
  // Shroud: her veils unwind in two sweeping ribbons and wind themselves round the enemy as a ring of blades.
  vexara: {
    wind(c) { energyRibbon(c.at,c.to,V1,1.2,.1,c.lead+.15,1.1); energyRibbon(c.at,c.to,V4,.4,.07,c.lead+.15,-1.1); wisps(c.at,V3,5,c.lead+.2,.8); },
    hit(c) { circling(c.to,V1,8,.8,.7,{ map:slashTexture, size:1.1, turns:1.6, face:true, close:.55, tilt:.35 }); circling(c.to,V2,5,.5,.6,{ map:slashTexture, size:.8, turns:-1.2, face:true, tilt:-.3 });
      burst(c.to,V2,1.6,.4); wisps(c.to,V3,6,1,.9); },
  },
  // Broken mirror: a pane of glass stands up before the enemy, shows it its own face, and shatters into it.
  mirrow: {
    wind(c) { const pane = pushed(c.to,c.dir,-.45); sigil('pane',pane,V2,1.8,c.lead+.03,{ flat:false, spin:0, grow:.5 }); flash(pane,V2,1.2,c.lead*.6); },
    hit(c) { shards(c.to,V2,26,1,1.9); burst(c.to,0xffffff,1.9,.3); shockRing(c.to,V1,1.7,.3); slash(c.to,V2,2.2,2.2,.22);
      [0,1,2].forEach(i => after(i*.06,() => trace(c.to.clone().add(v((i-1)*1.3,1.5-.3*i,.4)),c.to,i%2 ? V4 : V2))); },
  },
  // Heavy dream: a moon hangs over the enemy, stars drift down, and sleep lands like a paw.
  somnol: {
    wind(c) { sigil('moon',lift(c.to,1.35),V2,1.1,c.lead+.9,{ flat:false, spin:0, rise:.25 }); rain(c.ground,V2,16,c.lead+.8,{ radius:1.1, height:2.4, speed:.35, length:.08 }); wisps(c.to,V1,4,c.lead+.3,.6); },
    hit(c) { [0,1].forEach(i => after(i*.16,() => shockRing(c.to,i ? V1 : V2,1.6+i*1.2,.6))); scorch(c.ground,V3,1.5); ripple(c.ground,V1,2.1,.9); sigil('stars',c.ground,V2,2,1.6,{ spin:.3 });
      motes(c.to,V2,22,1.8,{ rise:.7, gravity:-.3, spread:.5, size:.07 }); wisps(c.to,V3,6,1.4,.9); },
  },
  // Soul siphon: one eye opens above its hood, the fangs strike, and what they take flows back along the coil.
  revenor: {
    wind(c) { const hood = lift(c.at,.75); sigil('eye',hood,V4,1.3,c.lead+.2,{ flat:false, spin:0, on:c.me }); shockRing(hood,V1,1.6,c.lead); },
    hit(c) { for (const far of [-.22,.22]) slash(pushed(c.to,c.across,far),V2,2,Math.PI/2+far,.22,.5); burst(c.to,V4,1.4,.3); wisps(c.to,V3,5,1,.8);
      after(.14,() => { for (let i = 0; i < 4; i++) projectile(c.to,lift(c.at,.2),i%2 ? V4 : V1,.5,{ arc:.5+i*.25, bend:(i-1.5)*.5, size:.26, delay:i*.05 }); });
      after(.7,() => burst(lift(c.at,.2),V4,1,.3)); },
  },
  // Night wing: stars wheel round it as it glides, one wing sweeps the lane, and its echo sweeps back.
  noctilus: {
    wind(c) { circling(c.at,V2,10,1.5,c.lead+.2,{ map:starTexture, size:.3, turns:.6, tilt:.3 }); wisps(c.at,V3,5,c.lead+.2,1); },
    hit(c) { slash(c.to,V1,3.6,0,.32,2.2); streaks(c.to,V2,14,2,.4,.1);
      after(.2,() => { slash(c.to,V2,3.9,Math.PI,.34,-2.2); shockRing(c.to,V2,2.2,.36); motes(c.to,V2,24,1.2,{ spread:1.2, rise:.8, gravity:.6, size:.08 }); jolt(.2,.2); noise('impact',c.me.id); }); },
  },
  // Three heads: three eyes open in the dark, and each head takes its turn: left, right, then the crown.
  umbralisk: {
    wind(c) { [-1,1,0].forEach((far,i) => after(i*c.lead/4,() => sigil('eye',lift(pushed(c.at,c.across,far*.7),far ? .55 : .95),far ? V1 : V4,1,c.lead+.3,{ flat:false, spin:0, on:c.me })));
      wisps(c.at,V3,8,c.lead+.3,1.2); fissures(c.home,V3,6,1.2,1.6); },
    hit(c) { [-1,1,0].forEach((far,i) => after(i*.13,() => { trace(lift(pushed(c.at,c.across,far*.9),far ? .5 : 1),c.to,far ? V1 : V4); jaws(pushed(c.to,c.across,far*.25),far ? V1 : V4,far ? 1.7 : 2.7,.28);
        after(.12,() => { burst(c.to,V2,far ? 1.2 : 2.1,.3); jolt(far ? .14 : .4,far ? .12 : .4); if (!far) noise('impact',c.me.id); }); }));
      after(.42,() => { pillar(c.ground,V1,.9); shockRing(c.to,V1,2.8,.42); scorch(c.ground,V3,2); wisps(c.to,V3,8,1.4,1.2); motes(c.to,V2,24,1.4,{ rise:.8, gravity:-.4, spread:.8, size:.075 }); }); },
  },
  // Moonfall: a crescent rises behind the queen, her moths circle, and the moon comes down on the enemy.
  lunessa: {
    wind(c) { sigil('moon',lift(pushed(c.at,c.dir,-.3),.85),V2,1.5,c.lead+.3,{ flat:false, spin:0, rise:.3, on:c.me }); circling(lift(c.at,.2),V4,8,.9,c.lead+.3,{ turns:.8, size:.22, tilt:.5, on:c.me });
      sigil('stars',c.home,V1,2.4,c.lead+.6,{ spin:.3 }); projectile(lift(c.at,1.7),c.to,V2,c.lead,{ arc:1.5, size:.8, tail:26 }); },
    hit(c) { slash(c.to,V2,3.4,.9,.34,1.4); sigil('moon',lift(c.to,.2),V2,2,.5,{ flat:false, spin:0, grow:.2 }); sigil('rune',c.ground,V1,2.8,1.8,{ spin:-.8 });
      rain(c.ground,V2,30,1.4,{ radius:1.5, height:3, speed:.8 }); shockRing(c.to,V2,2.6,.42); motes(c.to,V4,18,1.5,{ rise:.9, gravity:-.3, spread:.9, size:.08 }); },
  },
  // Hush: the great eye opens over the board, everything leans toward it, its gaze comes down as one ray, and then the silence breaks.
  nihilune: {
    wind(c) { const sky = lift(c.to,1.12); sigil('eye',sky,V1,2.2,c.lead+.8,{ flat:false, spin:0, grow:.5 }); gather(sky,V4,c.lead,1.2);
      vortex(c.to,V2,60,c.lead,{ radius:1.8, height:1.4, turns:1.2, inward:true, size:.08 }); },
    hit(c) { const sky = lift(c.to,1.12), disc = pushed(c.to,v().setFromMatrixColumn(camera.matrixWorld,2),-1.08);
      beam(sky,c.ground,V1,.36,.48); sigil('disc',disc,0x150f32,1.47,.5,{ flat:false, dark:true, spin:0, grow:.6 }); scorch(c.ground,V3,2.2); wisps(c.to,V3,8,1.4,1.2);
      after(.34,() => { shockRing(c.to,V2,3.4,.5); streaks(c.to,V1,26,2.8,.5,.1); shards(c.to,V4,18,1,1.8); flash(c.to,V2,2.4,.4); jolt(.45,.4); noise('impact',c.me.id); }); },
  },
  // ── Bastion ──
  // Wall and fist: a wall stands up at its back, and the punch pins the enemy against a second one.
  tuffel: {
    wind(c) { raiseStone(c.home,c.dir.z < 0,c.lead+.5); scatterStone(c.home); sigil('keyhole',lift(c.at,.1),B2,.8,c.lead+.1,{ flat:false, spin:0, on:c.me }); gather(c.at,B2,c.lead,.5); },
    hit(c) { raiseStone(c.ground,c.dir.z > 0,1.1); shockRing(c.to,B1,1.9,.32); scatterStone(c.ground); streaks(c.to,B2,10,1.5,.35,.2); wisps(lift(c.ground,.25),0x9db4c8,5,.9,.9);
      after(.1,() => scatterStone(pushed(c.ground,c.dir,.4))); },
  },
  // Keystone: the missing block of an arch falls out of the sky and locks into place on the enemy.
  keystone: {
    wind(c) { dropStone(c.ground,c.lead,1,B4); sigil('keyhole',c.ground,B4,1.7,c.lead+.6,{ spin:0 }); ripple(c.home,B4,1.4,.6); },
    hit(c) { scatterStone(c.ground); shockRing(c.to,B1,2,.34); ripple(c.ground,B4,2,.7); pillar(c.ground,B4,.5); wisps(lift(c.ground,.25),0x9db4c8,5,.9,.9); jolt(.25,.2); },
  },
  // Overclock: its gears spin up, a clock face opens under the enemy, and three ticks land faster than one.
  gearling: {
    wind(c) { sigil('gear',lift(pushed(c.at,c.across,.5),.25),B2,1,c.lead+.1,{ flat:false, spin:7, on:c.me }); sigil('gear',lift(pushed(c.at,c.across,-.45),.55),B2,.7,c.lead+.1,{ flat:false, spin:-10, on:c.me });
      sigil('clock',c.ground,B2,2.3,c.lead+1,{ spin:5 }); },
    hit(c) { sigil('gear',c.to,0xffe2a8,2.2,.55,{ flat:false, spin:16, grow:.15 }); streaks(c.to,B2,14,1.9,.4,.2);
      [0,1,2].forEach(i => after(i*.09,() => { sparks(c.to,B2,few(20),1.3,.5); slash(c.to,B2,1.6,i*2.1,.16,1.2); jolt(.1,.08); })); },
  },
  // Rune ward: its runes light the ground, a ward closes over it, and four pillars of rune-light pin the enemy.
  wardstone: {
    wind(c) { sigil('rune',c.home,B4,2.2,c.lead+.6,{ spin:.8 }); dome(c.home,B4,.9,c.lead+.3); },
    hit(c) { sigil('rune',c.ground,B4,2.5,1.6,{ spin:-1 }); shockRing(c.to,B1,2,.36); burst(c.to,B4,1.4,.3); scatterStone(c.ground);
      [0,1,2,3].forEach(i => after(i*.06,() => pillar(ringPoint(c.ground,.7,i*Math.PI/2+.6),B4,.7))); },
  },
  // Aftershock: one stamp to warn, one blow to land, and a second wave that rolls on behind it.
  colossum: {
    wind(c) { scatterStone(c.home); ripple(c.home,B1,2,.6); jolt(.15,.1); gather(lift(c.at,.5),B4,c.lead,.8); fissures(c.home,B4,5,1,1.4); },
    hit(c) { fissures(c.ground,B4,9,1.5,2.4); scatterStone(c.ground); shockRing(c.to,B1,2,.34); groundRunner(c.ground,pushed(c.ground,c.dir,2.2),B4,.45,'bastion');
      after(.26,() => { jolt(.4,.35); noise('slam',c.me.id); ripple(c.ground,0xffffff,2.6,.6); ripple(c.ground,B4,3.2,.8); shockRing(c.to,B4,2.8,.4); scatterStone(pushed(c.ground,c.dir,.5)); }); },
  },
  // Shield wall: a great crest stands before the knight, banners of light rise at his sides, and the wall itself strikes.
  bastior: {
    wind(c) { sigil('hex',lift(pushed(c.at,c.dir,.45),.2),B4,2.1,c.lead+.05,{ flat:false, spin:0, grow:.6 }); dome(c.home,B4,1.15,c.lead+.3);
      for (const far of [-.9,.9]) pillar(pushed(c.home,c.across,far),B2,c.lead+.5); },
    hit(c) { sigil('hex',c.to,0xffffff,3.4,.4,{ flat:false, spin:0, grow:.25 }); shockRing(c.to,B4,2.8,.4); after(.1,() => shockRing(c.to,B1,3.6,.45)); streaks(c.to,B4,24,2.6,.5,.15);
      raiseStone(c.ground,c.dir.z > 0,1.2); scatterStone(c.ground); fissures(c.ground,B4,8,1.5,2.2); after(.2,() => { ripple(c.home,B2,2,.9); ripple(c.home,0xffffff,1.2,.6); }); },
  },
  // The lock: the keyhole on its frill burns, three horn-lights converge, and the ground locks shut round the enemy.
  aegisaur: {
    wind(c) { sigil('keyhole',lift(c.at,.45),B2,1.5,c.lead+.2,{ flat:false, spin:0, on:c.me }); fissures(c.home,B2,8,1.3,1.8); gather(lift(c.at,.3),B2,c.lead,1); },
    hit(c) { for (const far of [-.5,0,.5]) beam(lift(pushed(c.at,c.across,far),.3),pushed(c.to,c.dir,1.2),far ? B4 : B2,.2,.4);
      sigil('keyhole',c.ground,B2,2.1,1.12,{ spin:-1.5 }); shockRing(c.to,B2,1.78,.36); after(.25,() => { ripple(c.ground,B2,2.6,.7); scatterStone(c.ground); }); },
  },
  // Siege: its towers rise in a ring round the enemy, the gate comes down, and every wall looses at once.
  citadrel: {
    wind(c) { ramparts(c.ground,B2,1.25,c.lead+1.7); dropStone(c.ground,c.lead,1.3,B2); fissures(c.home,B2,6,1.1,1.6); },
    hit(c) { scatterStone(c.ground); fissures(c.ground,B2,12,1.9,3); shockRing(c.to,B1,3,.42); wisps(lift(c.ground,.3),0x9db4c8,8,1.2,1.3); jolt(.3,.25);
      towerTops(c.ground,1.25).forEach((top,i) => { projectile(top,lift(c.to,-.16),B2,.24,{ arc:.16, size:.3, rock:true, delay:i*.05, tail:10 });
        after(.24+i*.05,() => { burst(c.to,B2,.9,.25); sparks(c.to,B2,few(10),1,.4); jolt(.08,.06); }); }); },
  },
  // ── Lumen ──
  // Jar of dawn: she lifts the lid and fireflies climb out; then the whole jar of morning breaks over the enemy.
  solette: {
    wind(c) { const jar = lift(c.at,.1); motes(jar,L1,26,c.lead+.3,{ rise:1.6, gravity:-.5, spread:.35, size:.08 }); gather(jar,L2,c.lead,.6); flash(jar,L3,1.2,c.lead); },
    hit(c) { sigil('sun',c.to,L1,2.3,.55,{ flat:false, spin:1.5 }); circling(c.to,L2,12,.2,.6,{ close:7, turns:.3, size:.26 }); pillar(c.ground,L1,.6); burst(c.to,L2,1.7,.35);
      motes(c.to,L1,20,1.3,{ rise:1.2, gravity:2.2, spread:.9, size:.08 }); },
  },
  // Northern crown: curtains of aurora arc over the lane, and their light falls on the enemy as the ram lands.
  auroram: {
    wind(c) { for (const [tint,rise,bend] of [[0x7af5c0,1.9,.9],[0x6fd6ff,2.3,0],[0xb9a0ff,2,-.9]]) energyRibbon(c.home,c.ground,tint,rise,.16,c.lead+.6,bend);
      motes(c.at,0x7af5c0,12,c.lead+.2,{ rise:1.4, gravity:-.3, spread:.5, size:.07 }); },
    hit(c) { vortex(c.to,L4,44,.7,{ radius:.9, height:.2, turns:2, inward:true }); rain(c.ground,0x7af5c0,22,1.2,{ radius:1.2, height:3, speed:.8, length:.6 }); rain(c.ground,0xb9a0ff,16,1.2,{ radius:1.4, height:3, speed:.6, length:.6 });
      shockRing(c.to,L4,2,.36); ripple(c.ground,0x7af5c0,2,.8); burst(c.to,L2,1.4,.3); },
  },
  // Prism: the horn drinks one ray of white light and gives it back in every colour.
  prismane: {
    wind(c) { const horn = lift(c.at,.5); gather(horn,0xffffff,c.lead,1); beam(lift(c.at,3.4),horn,0xffffff,.22,c.lead+.05); },
    hit(c) { rainbow.forEach((tint,i) => { after(i*.05,() => shockRing(c.to,tint,1.2+i*.45,.4)); ripple(c.ground,tint,1.2+i*.35,.7); }); shards(c.to,0xffffff,20,.9,1.7); },
  },
  // Feather fan: a sun stands at her back, seven golden feathers fan out and find the enemy together; warmth is left behind.
  heliora: {
    wind(c) { const chest = lift(c.at,.3); sigil('sun',pushed(chest,c.dir,-.3),L3,2,c.lead+.3,{ flat:false, spin:.8 });
      for (let i = 0; i < 7; i++) projectile(chest,c.to,i%2 ? L1 : L3,c.lead,{ arc:.5+Math.abs(i-3)*.12, bend:(i-3)*.42, size:.26, tail:12 }); },
    hit(c) { for (let i = 0; i < 7; i++) after(i*.02,() => burst(c.to.clone().add(v((i-3)*.1,(i%3-1)*.14,0)),i%2 ? L1 : L2,.8,.25)); streaks(c.to,L1,12,1.8,.4,.3); leafBurst(c.to,1,true);
      after(.25,() => { ripple(c.home,L3,1.7,.9); motes(c.at,L1,14,1.2,{ rise:.9, gravity:-.4, spread:.4, size:.07 }); }); },
  },
  // Eclipse talon: the sun goes dark above the enemy, and the eagle falls out of it.
  zenithar: {
    wind(c) { const dark = lift(c.to,1.02); eclipse(dark,L3,1.05,c.lead+.6); streaks(dark,L1,10,1.3,c.lead,0); },
    hit(c) { beam(lift(c.to,1.02),c.ground,L1,.4,.36); slash(c.to,L2,2.6,.8,.24,1.1); slash(c.to,L1,2.6,Math.PI-.8,.24,-1.1); streaks(c.to,L1,18,2.2,.45,.2); shockRing(c.to,L3,2,.34); scorch(c.ground,L3,1.2); },
  },
  // Star-forged: a constellation draws itself behind him, worlds circle his fist, and a galaxy turns where the blow lands.
  astralon: {
    wind(c) { sigil('stars',lift(pushed(c.at,c.dir,-.4),1.1),L4,2.8,c.lead+.4,{ flat:false, spin:.15, grow:.7, on:c.me });
      circling(lift(c.at,.3),L1,3,.75,c.lead+.2,{ turns:1.2, size:.34, tilt:.4, on:c.me }); circling(lift(c.at,.3),L4,2,1.05,c.lead+.2,{ turns:-.9, size:.24, tilt:-.3, on:c.me }); gather(lift(c.at,.3),L4,c.lead,.9); },
    hit(c) { const plane = lift(c.ground,.5); vortex(plane,L4,90,1.1,{ radius:1.9, height:.15, turns:1.3, inward:true, size:.09 }); vortex(plane,0xb9a0ff,50,1.1,{ radius:1.5, height:.1, turns:1.6, inward:true });
      sigil('stars',c.ground,L4,3,1.8,{ spin:.6 }); burst(c.to,L2,2.2,.45); shockRing(c.to,L1,2.8,.42);
      [0,1,2].forEach(i => { const spot = ringPoint(c.ground,.7,i*2.1); comet(lift(spot,.2),i ? L4 : L1,.3,{ size:.6, delay:.08+i*.12, lean:v(-1+i,4.6,-.5) });
        after(.38+i*.12,() => { burst(lift(spot,.3),L2,1.4,.3); shockRing(lift(spot,.3),L4,1.4,.3); jolt(.14,.1); }); }); },
  },
  // Noon: the sun-wheel turns under the lion, the sun climbs to its height, and noon comes down as one column.
  solarch: {
    wind(c) { sigil('sun',c.home,L3,3,c.lead+.8,{ spin:1.2 }); sigil('sun',lift(c.to,.85),L1,1.3,c.lead+.2,{ flat:false, spin:.6, rise:.45, grow:.8 });
      circling(lift(c.at,.1),L1,10,.4,c.lead,{ close:2.5, upright:true, size:.3, turns:.3, on:c.me }); },
    hit(c) { beam(lift(c.to,3.2),c.ground,L1,1.3,.7); sigil('sun',c.ground,L1,3.2,1.6,{ spin:2 }); fissures(c.ground,L3,12,1.8,2.6); pillar(c.ground,L2,.9); streaks(c.to,L1,28,2.8,.5,.4);
      circling(c.to,L2,14,.3,.6,{ close:7, size:.3, turns:.2 }); scorch(c.ground,L3,1.9); },
  },
  // Nova storm: a halo opens over its head and wings of light spread; then light strikes four times and the star bursts.
  novaryn: {
    wind(c) { const chest = lift(c.at,.35); shockRing(lift(c.at,.75),L2,1.5,c.lead); slash(chest,L2,3,.5,c.lead,-.8); slash(chest,L2,3,Math.PI-.5,c.lead,.8);
      motes(c.at,L2,24,c.lead+.3,{ rise:1.8, gravity:-.6, spread:.6, size:.07 }); },
    hit(c) { [0,1,2,3].forEach(i => after(i*.09,() => { const last = i === 3, spot = last ? c.ground : ringPoint(c.ground,.8,i*2.1+.5);
        bolt(lift(spot,4).add(v((i-1.5)*.5,0,0)),lift(spot,.1),last ? 0xffffff : L1,.26,last ? 3 : 1); burst(lift(spot,.25),L2,last ? 2.2 : 1,.3); jolt(last ? .35 : .1,last ? .3 : .08); }));
      after(.3,() => { flash(c.to,L2,3,.5); [0,1,2].forEach(k => after(k*.07,() => shockRing(c.to,k%2 ? L1 : 0xffffff,2+k,.45))); streaks(c.to,L2,30,3,.55,.2);
        rain(c.ground,L1,30,1.3,{ radius:1.7, height:3.2 }); }); },
  },
};
// Two fighters who both charge meet between their stones. Aim at where the enemy will stand when the blow lands,
// and once it has landed, at where it does stand.
function finisherScene(piece, enemy, hue, lead) {
  const dir = v(enemy.home.x-piece.home.x,0,enemy.home.z-piece.home.z).normalize();
  const charging = lead > 0 && enemy.motion?.type === 'attack' && enemy.rig && !fightStyle(enemy.id).ranged;
  const ground = charging ? enemy.home.clone().lerp(piece.home,fightStyle(piece.id).ranged ? .52 : .27) : lead > 0 ? enemy.home.clone() : enemy.current.clone();
  ground.y = terrain.heightAt(ground.x,ground.z)+.02;
  return { me: piece, foe: enemy, hue, lead, at: worldPoint(piece), to: ground.clone().add(v(0,.67,0)), home: piece.home.clone(), ground, dir, across: v(dir.z,0,-dir.x) };
}
const signatureStage = createSignatureStage({ scene, camera, vfx, progress, heightAt:(x,z) => terrain.heightAt(x,z), lite:() => lite,
  tools:{ motes, streaks, leafBurst, fissures, ripple, shards, bolt, beam, circling, scatterStone, starTexture } });
// The same scene, for a fighter whose attack is written in signature-moves.mjs.
const realmMaterial = { ember:'spark', tide:'water', grove:'wood', bastion:'stone', veil:'paper', lumen:'glass' };
const signatureScene = (piece,motion,style,lead) => ({ ...finisherScene(piece,motion.target,unitColor(piece.id),lead), echo:style.echo, faction:cards[piece.id].faction,
  side:style.side || 1, scale:T.MathUtils.clamp(.62+.38*(piece.rig?.bulk ?? 1),.85,1.45), portion:motion.lead ? 1 : .6 });
// Sweep a pair of trails through world space. No new lights or texture uploads.
function echoStrike(piece,enemy,second) {
  if (reduce.matches || rush>1) return;
  const start = piece.home.clone().add(v(0,.68,0)), end = worldPoint(enemy);
  const mid = start.clone().lerp(end,.5);
  const dir = end.clone().sub(start).normalize(), normal = v(dir.z,0,-dir.x);
  const curves = [0,1].map(n => {
    const crest = mid.clone().addScaledVector(normal,(second?-.45:.45)+n*.16);
    crest.y += (second ? .26 : .64)+n*.24;
    return new T.QuadraticBezierCurve3(start,crest,end).getPoints(lite?10:20);
  });
  const halo=band(ribbonGeometry(curves,.21,false),0xff8a1b);
  const core=band(ribbonGeometry(curves,.051,false),0xfff0a2);
  const edges=halo.geometry.index.count;
  progress({duration:second ? .51 : .38,render(k){
    const first=Math.floor(smooth((k-.35)/.65)*edges/12)*12;
    const last=Math.ceil(smooth(k/.38)*edges/12)*12;
    for(const obj of [halo,core]){
      obj.material.opacity=(obj===halo ? .69 : 1)*(1-k*k);
      obj.geometry.setDrawRange(first,last-first);
    }
  },clear(){
    for(const obj of [halo,core]){obj.removeFromParent();obj.geometry.dispose();obj.material.dispose();}
  }});
  if (cards[piece.id].faction==='grove' && !second) leafBurst(start,.76);
}

function attack(piece,motion,p) {
  const enemy = motion.target;
  const id = piece.id;
  const style = fightStyle(id);
  const hue = unitColor(id);
  const ranged = style.ranged && Boolean(piece.rig);
  const hitAt = ranged ? .74 : .59;
  const twin = motion.hit.twin?.[piece.side] && motion.close && !reduce.matches;
  const firstContact = ranged ? .60 : .41;
  const separation = Math.max(.01,piece.home.distanceTo(enemy.home));
  // Against another melee attack each fighter covers half the gap.
  // A caster stays planted even if it is also receiving a blow.
  const share = motion.together && !fightStyle(enemy.id).ranged && !ranged ? .5 : 1;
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
  if ((style.combo || (twin && !ranged)) && motion.close && !motion.brief) {
    const first = smooth((p-.33)/.09), back = smooth((p-.43)/.06), second = smooth((p-.50)/.09);
    drive = first*.95-back*.15+second*.20;
  }
  const hold = Math.sin(clamp((p-hitAt)/.09)*Math.PI);
  const recover = smooth((p-hitAt-.09)/.30);
  const approach = (drive*(1+.06*hold) - move.pull*pull*(1-drive))*(1-recover);
  const displacement = reduce.matches ? 0 : Math.max(0,reach) * approach * share;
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
  const phrase=!reduce.matches && piece.rig ? combatScore[id] : null;
  // Travel in the fighter's local frame. Both feet return to the original
  // attack line on contact, including the earlier release of a projectile.
  const release=ranged ? .50 : hitAt;
  const peak=phrase ? phrase.peak*release/.59 : 0;
  const anticipation=phrase ? smooth((p-.025)/(peak-.025))*(1-smooth((p-peak)/(release-peak))) : 0;
  const follow=phrase ? Math.sin(Math.PI*clamp((p-hitAt)/.39)) : 0;
  if(phrase && style.kind!=='blink'){
    const side=phrase.step*(anticipation-.46*follow)*(motion.together ? .6 : 1);
    point.x+=Math.cos(bearing)*side;point.z-=Math.sin(bearing)*side;
  }
  let size = 1, aim = bearing;
  if (style.kind === 'blink' && motion.close && !reduce.matches) {
    // Gone from where it stood, back at the enemy's shoulder, and gone again before the answer comes.
    const out = smooth((p-.28)/.10)*(1-smooth((p-.46)/.07)), home = smooth((p-.70)/.08)*(1-smooth((p-.84)/.09));
    size = Math.max(.001,1-Math.max(out,home));
    if (p > .40 && p < .80) {
      point.copy(piece.home).lerp(enemy.home,Math.max(0,reach)*share);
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
    // A real follow-through and a second wind-up, both within the original duel time.
    const normalBeat = ranged ? (p < .5 ? p*1.18 : .59+(p-.5)*.82) : p;
    const beat = twin && !ranged && p<.59
      ? p<.41 ? .59*smooth(p/.41) : .59-.22*Math.sin(Math.PI*(p-.41)/.18)
      : normalBeat;
    const rise = ranged ? .22*smooth(p/.42)*(1-smooth((p-.5)/.12)) : 0;
    const leap = reduce.matches ? 0 : rise + (ranged ? 0 : Math.sin(clamp((p-.43)/.24)*Math.PI)*Math.max(fighters[id].leap,move.lift ? .16 : 0)*(move.lift ?? 1));
    // Out of the spin and square to the enemy a moment before the blow lands.
    const turnOver = smooth(launch/.74);
    piece.spin = reduce.matches || !move.spin || ranged ? 0 : Math.PI*2*turnOver*(style.staged ? (piece.side ? -1 : 1) : style.side);
    const lean = reduce.matches ? 0 : ranged ? -.16*smooth(p/.40)*(1-smooth((p-.47)/.06))+.2*Math.sin(clamp((p-.47)/.2)*Math.PI)
      : (move.pitch ?? 0)*flight - .10*pull*(1-launch) + (move.tumble ? Math.PI*2*turnOver : 0);
    const arc=phrase ? phrase.lift*anticipation**2*(style.kind==='slam'||style.kind==='dive' ? .4 : 1) : 0;
    const bank=phrase ? phrase.bank*(anticipation-.5*follow) : 0;
    applyRig(piece,point,'attack',beat,size,orientation,leap+arc,lean,bank);
  }
  // Under reduced motion the signature moves stay away and the blow lands as it always did.
  const fullFX = !reduce.matches && rush===1 && !motion.brief;
  motion.striking = !ranged && p > from+.02 && p < hitAt+.07;
  // The ground answers the push-off and the landing of the feet.
  trigger(motion,'push-off',fullFX && !ranged && motion.close && Boolean(piece.rig) && p>=from+.03,()=>
    vfx.skirt(piece.home,kickedDust,{ count:style.heavy ? 14 : 9, reach:style.heavy ? 1.3 : .9, size:style.heavy ? .62 : .46, life:.7, gain:.42, soft:.75, rag:.6 }));
  trigger(motion,'gather',motion.close && Boolean(piece.rig) && p>=.03,()=>noise('charge',id));
  trigger(motion,'swing',p>=(motion.warp && !ranged ? motion.warp.from-.03 : .24),()=>{
    if (piece.rig) noise('swing',id);
    // The one that leads the exchange calls out as it goes in, each in its own voice.
    if (piece.rig && motion.lead && fullFX) window.Animyth.soundscape?.cry?.(id,{ volume:.34, pan:(piece.lane-1)*.34+(piece.side ? .14 : -.14) });
    if (id !== 'tuffel' && id !== 'skifer' && !motion.close) trace(worldPoint(piece),worldPoint(enemy),hue);
    if (fullFX && !ranged && motion.close && piece.rig) limbTrails(piece,motion,style);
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
  trigger(motion,'echo',twin && p>=firstContact-.10,()=>echoStrike(piece,enemy,false));
  trigger(motion,'echo-back',twin && p>=hitAt-.09,()=>echoStrike(piece,enemy,true));
  trigger(motion,'echo-hit',twin && p>=firstContact,()=>{
    const amount=impactAmounts(motion.hit,enemy.side).first;
    if (amount) { woundHud(enemy,amount); damageNumber(enemy,amount,false); }
    enemy.hit={ start:time,fallen:false,hue,from:piece.home.clone(),soft:true,blow:blowOf(style),turn:motion.styleSide };
    slash(contactPoint(piece,enemy,style),0xffca51,1.08,-.7,.22,.48);
    noise('impact',id);

  });
  trigger(motion,'touch',!twin&&style.combo&&motion.close&&!motion.brief&&p>=.41,()=>{
    // The first touch of a two-beat attack: a flick, a flinch, no harm done yet.
    enemy.hit = { start: time, fallen: false, hue, from: piece.home.clone(), soft: true, blow:blowOf(style), turn:motion.styleSide };
    slash(contactPoint(piece,enemy,style),style.echo,.9*style.grade,style.roll-1.2,.18,.5);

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
  trigger(motion,'signature',p>=.49 && !motion.brief && !twin && !reduce.matches && rush===1,()=>{
    if (style.staged) { strikeEffect(piece,enemy); return; }
    // Preserve authored finishers. Smaller legends leave a single elemental
    // trail instead, following their stance rather than a screen-space swipe.
    if (!motion.close || finishers[id] || grand[id] || signatures[id] || !piece.rig) return;
    const target=contactPoint(piece,enemy,style), hand=strikeOrigin(piece,target,style);
    const anchor=piece.home.clone().add(v(0,.35,0));
    if (ranged) energyRibbon(anchor,hand,style.echo,style.arc,.035,style.wind,style.sweep);
    else energyRibbon(anchor,target,style.hue,style.arc,.047*style.grade,style.wind,style.sweep);
  });
  // When both strike at once only one hand-staged finisher plays, unless the other side brings a lighter signature.
  const leads = motion.lead || !finishers[enemy.id];
  const finisher = fullFX && leads ? finishers[id] : null, signed = fullFX && piece.rig ? signatures[id] : null, legend = cards[id].rarity === 'legendary';
  const timeLeft = () => {
    const span = piece.rig ? motion.seconds ?? (motion.close ? 1.5 : 1.14) : .73;
    return T.MathUtils.clamp(((motion.warp ? motion.warp.b : hitAt)-clamp((time-motion.start)/span))*span,.2,1.3);
  };
  trigger(motion,'own-attack',Boolean(signed)&&p>=.05,()=>{
    motion.signature = signatureStage.wind(id,signatureScene(piece,motion,style,timeLeft()));
    if (motion.lead) ripple(piece.home,hue,1.4,.5);
    window.Animyth.soundscape?.material?.(materialOf(id),'launch',{ lane:piece.lane, side:piece.side, weight:motion.lead ? .7 : .4, seed:seedOf(id) });
  });
  trigger(motion,'grand',p>=.30&&fullFX&&leads&&Boolean(finisher || grand[id]&&piece.rig),()=>{
    // Build the signature around the contact beat.
    if (!finisher || grand[id]) pillar(piece.home,hue,.9);
    ripple(piece.home,hue,finisher && legend ? 1.9 : 1.5,.6);
    if (!finisher) return;
    // Epic and legendary cards wind up in their own way; a legendary also takes the light and the camera for a breath.
    if (legend && !reduce.matches) { stage.dataset.awakening = ''; dimUntil = realNow()+1.05; jolt(.1,.5); ripple(piece.home,0xffffff,1.3,.45); }
    finisher.wind(finisherScene(piece,enemy,hue,timeLeft()));
  });
  trigger(motion,'contact',p>=hitAt,()=>contacts.push(()=>{
    const dealt = motion.hit.damage[enemy.side];
    const amounts=impactAmounts(motion.hit,enemy.side);
    const weight = clamp((dealt+(motion.hit.fallen[enemy.side] ? 2 : 0))/5);
    const falls = motion.hit.fallen[enemy.side];
    // One that is beaten may still have its answer to give, or a breath to stand in, before it goes down.
    const duel = cinematic?.duels.find(item => item.hit === motion.hit);
    const fallAt = falls && duel ? duel.start+duel.plan.falls[enemy.side] : time, later = fallAt > time+.02;
    enemy.hit = { start:time,fallen:falls && !later,hue,from:piece.home.clone(),power:clamp(dealt/4),landing:enemy.current.clone(),blow:blowOf(style),turn:motion.styleSide,thrown:duel?.plan.story === 'overpower' };
    if (later) enemy.doom = { at:fallAt, since:time, hue, from:piece.home.clone(), power:clamp(dealt/4), hit:motion.hit, blow:blowOf(style), turn:motion.styleSide };
    const contact=contactPoint(piece,enemy,style);
    if (grand[id] && piece.rig && fullFX && motion.lead) { grand[id](piece,enemy,hue); jolt(.45,.5); }
    if (finisher) {
      finisher.hit({...finisherScene(piece,enemy,hue,0),to:contact.clone()});
      jolt(legend ? .5 : .3,legend ? .6 : .35);
      if (legend) { flash(contact,hue,1.52,.3,.52);  }
    }
    if (motion.finale) {
      // The winner's colour continues into the count. Keep the centre of
      // the frame clear for the striking limb and the victim's recoil.
      if (!reduce.matches && rush === 1) {
        slowMo(.42,.26);
        jolt(.12,.55);
        const point = enemy.current.clone();
        point.y = terrain.heightAt(point.x,point.z);
        ripple(point,bankColor[piece.side],1.7,.58);
        motes(point,bankColor[piece.side],few(12),.76,{ spread:.85, rise:1.55, gravity:2, size:.07 });
      }
    }
    // The whole picture holds its breath on the blow, longer for a heavier one.
    if (fullFX && motion.close && !motion.finale) slowMo(.035+.045*weight+(falls && !later ? .05 : 0),.10);
    jolt(falls ? .23 : .09 + Math.min(dealt,5)*.021, falls ? .23 : .11);
    impact(piece,enemy,dealt,falls,contact,motion);
    lastStandLight(enemy,motion.hit);
    if (signed) signatureStage.land(id,motion.signature,contact,signatureScene(piece,motion,style,0),weight);
    else if (piece.rig && fullFX) {
      if(phrase && motion.close) accentMark(piece,enemy,style,phrase,weight,contact);
      else strikeMark(piece,enemy,style,weight,contact);
    }
    window.Animyth.soundscape?.impactLayer?.(clamp((dealt+(falls ? 2 : 0))/5));
    if (piece.rig && !reduce.matches) window.Animyth.soundscape?.material?.(signed ? materialOf(id) : realmMaterial[cards[id].faction],'contact',{ lane:piece.lane, side:piece.side, weight, seed:seedOf(id) });
    if (move.lift > 2.5) { jolt(.35); scatterStone(enemy.home); }
    const voiced=piece.rig && combatScore[id] && rush===1 && !motion.brief &&
      window.Animyth.soundscape?.signature?.(combatScore[id],piece.lane,weight,false,piece.side);
    if (piece.rig && !voiced) noise(twin || style.heavy || style.kind === 'erupt' ? 'slam' : 'impact',id);
    if (falls && !later) { if (enemy.rig) noise('fall',enemy.id); neighboursFeel(enemy); }
    if (duel?.plan.cheer?.side === piece.side) {
      const { at, until, mood } = duel.plan.cheer;
      piece.cheer = duel.start+at; piece.cheerFor = T.MathUtils.clamp(until-at,.5,1.15); piece.mood = mood;
    } else if (!duel && falls && !motion.hit.fallen[piece.side]) { piece.cheer = time+(1-hitAt)*(motion.seconds ?? 1.5)+.12; piece.cheerFor = 1; piece.mood = 'triumph'; }
    impactUi(motion.hit,enemy.side,later);
    if (motion.close) {
      const last=amounts.last;
      if (last>0) { woundHud(enemy,last); damageNumber(enemy,last,falls || last>=3); }
      if (amounts.saved) {
        const board=duelHud?.boards.find(item=>item.piece===enemy);
        if(board) { board.saved=true; board.pulse=realNow(); drawLife(board,board.full,1); }
        phaseLabel('Guard · 1 Health');
      }
      showCarry(motion.hit,piece.side,enemy,contact,true);
    }
  }));
}

// Only the recorded surplus travels to the reserve, after the front's own
// number has settled. This also runs when a pair is still in portrait mode.
function showCarry(hit,side,enemy,contact,close){
  const carry=hit.carry?.[side];
  const rear=carry && pieces.get(enemy.side+'-'+carry.id);
  if(!rear || !carry.damage)return;
  const phase=latest.phase;
  const duel=currentDuel();
  if(close && duel?.hit===hit)(duel.surplus??={at:time,targets:[]}).targets.push(rear);
  const active=()=>latest?.phase===phase && !reduce.matches && (!close || currentDuel()?.hit===hit);
  after(.17,()=>{
    if(!active())return;
    beam(contact,worldPoint(rear),0xffad43,.11,.29);
    after(.19,()=>{
      if(!active())return;
      ripple(rear.home,0xffc15e,1.08,.54);
      rear.hit={start:time,fallen:carry.fallen,from:enemy.home.clone(),power:.55};
      damageNumber(rear,carry.damage,carry.fallen);
      phaseLabel('Twin Strike · '+cards[carry.id].name+' −'+carry.damage);
    });
  });
}

// ── Abilities in the world ────────────────────────────────────────────────────────────────────────────────────
// Every ability has a moment of its own on the bridge. One effect per kind of ability, in the colour of the legend
// that used it, and larger the rarer the card. Each one answers three things at a glance: who did it (the light starts
// at the caster), to whom (it travels to the target) and whether it helped or hurt (help rises and glows warm or
// green; harm strikes, cracks and chills).
const abilityScale = { common:1, uncommon:1.08, rare:1.14, epic:1.26, legendary:1.5 };
const MEND = 0x9dffb0, GOLD = 0xffe2a0, FROST = 0xbfeaff, HURT = 0xff5a48, CHARGE = 0x7fdcff;
// Abilities that never send an event of their own: they show their stance once, as the legend takes its place.
const stanceAbilities = new Set(['bulwark','inspire','rod']);
const sidePieces = side => [...pieces.values()].filter(piece => piece.side === side);
// A card of light that leaves the legend and flies to its owner's hand.
function flyCard(from, side, hue, seconds = .85) {
  if (reduce.matches) return;
  const to = from.clone().add(v(side === 0 ? .5 : -.5,.9,side === 0 ? 4.4 : -3.6));
  const face = glowSprite(emblem('card'),hue,.1,0), shine = glowSprite(glow,hue,.1,0);
  for (const sprite of [shine,face]) { sprite.renderOrder = 7; scene.add(sprite); }
  progress({ duration: seconds, render(p) {
    const travel = smooth(clamp((p-.22)/.78)), open = 1-(1-clamp(p/.22))**3;
    const point = from.clone().lerp(to,travel);
    point.y += .55*open + Math.sin(Math.PI*travel)*.9;
    face.position.copy(point); shine.position.copy(point);
    face.scale.set(.62*open,.62*open,1); shine.scale.setScalar(1.15*open);
    face.material.rotation = Math.sin(p*9)*.16;
    face.material.opacity = Math.min(1,p*8)*(1-smooth((p-.82)/.18));
    shine.material.opacity = .45*face.material.opacity;
  }, clear() { for (const sprite of [shine,face]) { sprite.removeFromParent(); sprite.material.dispose(); } } });
  motes(lift(from,.3),hue,10,seconds,{ spread:.3, rise:1.2, gravity:-.3, size:.07 });
}
// A sign that rises over a legend's head and follows it: stronger, mended, guarded.
// Light alone washes out against pale stone and a bright sky, so the sign is inked in a deep shade of its colour first
// and lit on top of that.
const deep = hue => new T.Color(hue).multiplyScalar(.3).getHex();
function overhead(kind, piece, hue, size, seconds = 1.15) {
  if (reduce.matches) return;
  const point = lift(worldPoint(piece),.78), from = piece.current.clone();
  const ink = glowSprite(emblem(kind),deep(hue),size,0), light = glowSprite(emblem(kind),hue,size,0);
  ink.material.blending = T.NormalBlending; ink.renderOrder = 5; light.renderOrder = 6;
  for (const sprite of [ink,light]) scene.add(sprite);
  progress({ duration: seconds, render(p) {
    const open = 1-(1-clamp(p/.22))**3, fade = 1-smooth((p-.72)/.28), wide = size*(.2+.8*open);
    for (const sprite of [ink,light]) { sprite.position.copy(point).add(piece.current).sub(from); sprite.position.y += .55*p; }
    ink.scale.set(wide*1.12,wide*1.12,1); light.scale.set(wide,wide,1);
    light.material.opacity = .95*Math.min(1,open*1.4)*fade; ink.material.opacity = .8*Math.min(1,open*1.4)*fade;
  }, clear() { for (const sprite of [ink,light]) { sprite.removeFromParent(); sprite.material.dispose(); } } });
}
// What every helping ability ends in, on the one it helps.
function blessing(piece, hue, sign, size, tint = hue) {
  overhead(sign,piece,tint,.95*size);
  ripple(piece.home,tint,1.1*size,.8);
  motes(lift(piece.home,.15),tint,14,1.15,{ spread:.42, rise:1.5, gravity:-.5, size:.085 });
  flash(worldPoint(piece),hue,1.1*size,.45);
}
// What every harming ability ends in, on the one it hurts.
function wound(piece, hue, size, faction, fallen = false, dealt = 0) {
  const heart = worldPoint(piece);
  fallen = Boolean(piece.swept) || fallen;
  damageNumber(piece,dealt,fallen || dealt >= 3);
  burst(heart,hue,1.5*size,.3);
  shockRing(heart,hue,1.7*size,.36);
  sparks(heart,hue,few(18),1.05*size,.5);
  elementImpact(faction,heart,piece.home,.5*size,hue);
  scorch(piece.home,hue,.95*size);
  jolt(.22*size,.16*size);
  noise('impact',piece.id);
  if (fallen) { pillar(piece.home,0xffffff,.7); streaks(heart,HURT,14,1.6,.4); }
  if (piece.swept) fell(piece);
  // One that survives flinches from the blow.
  else if (!piece.motion && !piece.hit?.fallen) piece.hit = { start: time, fallen: false, from: piece.home.clone().add(v(0,0,piece.side === 0 ? -1 : 1)), soft: true };
}
// An ability that strikes as a card is played can fell its target before the round's fight. The battle has already
// taken that legend off the board by the time the reveal is shown, so the arena keeps it standing until the blow that
// felled it has landed: a strike must be seen to hit someone.
const harmful = new Set(['strike','drain','crash','storm','arc','home_scuttlejaw','home_flintail','home_dabbin','home_kilnbat']);
const aimedAtFoe = new Set(['chill','frostbite','maske','boelge','ambush']);
function depart(key, piece) {
  // Night Court: her first fall leaves a moon on the stone, so it is plain that something is not over.
  if (cards[piece.id]?.ability?.id === 'moonshade' && piece.unit && !piece.unit.shade && !piece.unit.boss && latest?.view.outcome === null) leaveMoonMark(key,piece.home,latest.view.round);
  release(piece);
  if (pieces.get(key) === piece) pieces.delete(key);
}
function fell(piece) {
  if (piece.hit?.fallen) return;
  const key = piece.side + '-' + piece.id;
  piece.hit = { start: time, fallen: true, from: piece.home.clone(), power: 1 };
  if (piece.rig) noise('fall',piece.id);
  after(1.15,() => { if (pieces.get(key) === piece && piece.swept) depart(key,piece); });
}
// The enemy legends at the front of each bridge as the ability met them: one it is about to fell still stands there.
const frontLine = side => [0,1,2].map(lane => sidePieces(side).filter(piece => piece.lane === lane && piece.row === 0).sort((a,b) => Number(Boolean(b.swept))-Number(Boolean(a.swept)))[0]).filter(Boolean);
// The face of a breaking wave: deep water at the foot, clear in the body, white foam along the crest.
let waveFace = null;
function waveTexture() {
  if (waveFace) return waveFace;
  const canvas = document.createElement('canvas');
  canvas.width = 256; canvas.height = 256;
  const pen = canvas.getContext('2d');
  const body = pen.createLinearGradient(0,256,0,0);
  body.addColorStop(0,'rgba(8,52,92,0)'); body.addColorStop(.12,'rgba(10,70,118,.86)'); body.addColorStop(.5,'rgba(28,132,176,.8)');
  body.addColorStop(.78,'rgba(120,214,232,.86)'); body.addColorStop(.9,'rgba(255,255,255,.98)'); body.addColorStop(1,'rgba(255,255,255,0)');
  pen.fillStyle = body; pen.fillRect(0,0,256,256);
  // Streaks of foam running down the face, and a ragged crest.
  for (let index = 0; index < 46; index++) {
    const x = (index*37.7)%256, top = 18+(index*53)%60, long = 50+(index*29)%120;
    const streak = pen.createLinearGradient(0,top,0,top+long);
    streak.addColorStop(0,'rgba(255,255,255,.75)'); streak.addColorStop(1,'rgba(255,255,255,0)');
    pen.fillStyle = streak; pen.fillRect(x,top,2+(index%3),long);
  }
  pen.globalCompositeOperation = 'destination-out';
  for (let index = 0; index < 20; index++) { pen.beginPath(); pen.arc(index*13.5+4,2+(index*7)%9,7+(index*5)%7,0,6.28); pen.fill(); }
  // The wall thins to nothing at both ends, so it has no hard edge.
  const ends = pen.createLinearGradient(0,0,256,0);
  ends.addColorStop(0,'rgba(0,0,0,1)'); ends.addColorStop(.16,'rgba(0,0,0,0)'); ends.addColorStop(.84,'rgba(0,0,0,0)'); ends.addColorStop(1,'rgba(0,0,0,1)');
  pen.fillStyle = ends; pen.fillRect(0,0,256,256);
  waveFace = new T.CanvasTexture(canvas);
  waveFace.colorSpace = T.SRGBColorSpace;
  return waveFace;
}
// A wall of water that rises, rolls from one point to another along a bridge and breaks. `marks` are moments
// (0–1 of the way) at which something stands in its path; `strike(index)` is called as the crest reaches each.
function tidalWave(from, to, hue, seconds, { width = 2.1, height = 1.5, marks = [], strike = () => {} } = {}) {
  if (reduce.matches) { marks.forEach((_,index) => strike(index)); return; }
  const columns = lite ? 10 : 18, rows = 8;
  const geometry = new T.PlaneGeometry(width,1,columns,rows);
  const shape = geometry.attributes.position;
  // The sheet leans back at the foot and curls forward at the top, as a wave about to break, and bows along the bridge.
  for (let index = 0; index < shape.count; index++) {
    const across = shape.getX(index)/(width/2), up = shape.getY(index)+.5;
    shape.setXYZ(index,shape.getX(index),up-.16*up**4,-.3*(1-up)**1.6+.62*up**2.6-.22*across*across);
  }
  geometry.computeVertexNormals();
  const water = new T.Mesh(geometry,new T.MeshBasicMaterial({ map:waveTexture(), color:new T.Color(hue).lerp(new T.Color(0xffffff),.2), transparent:true, opacity:0, depthWrite:false, side:T.DoubleSide, toneMapped:false }));
  const shine = new T.Mesh(geometry,lightInk(waveTexture(),hue));
  const crest = glowSprite(glow,0xe8fbff,1,0);
  const heading = Math.atan2(to.x-from.x,to.z-from.z);
  for (const object of [water,shine]) { object.rotation.y = heading; object.renderOrder = 6; scene.add(object); }
  crest.renderOrder = 7; scene.add(crest);
  const struck = new Set();
  let sprayed = 0;
  progress({ duration: seconds, render(p) {
    // It rises in place, rolls, then falls on its face.
    const roll = smooth(clamp((p-.2)/.66)), swell = 1-(1-clamp(p/.24))**3, fall = smooth((p-.84)/.16);
    const point = from.clone().lerp(to,roll);
    point.y = terrain.heightAt(point.x,point.z)-.04;
    const tall = height*swell*(1-.86*fall)*(1+.07*Math.sin(p*31));
    for (const object of [water,shine]) { object.position.copy(point); object.scale.set(1+.1*roll,tall,1+.5*roll+1.4*fall); }
    water.material.opacity = Math.min(1,p*7)*(1-fall)**1.3;
    shine.material.opacity = .2*water.material.opacity;
    crest.position.set(point.x,point.y+tall*.86,point.z); crest.scale.set(width*1.5,tall*.7,1);
    crest.material.opacity = .5*water.material.opacity;
    // Foam flies off the crest all the way down the bridge.
    if (p > .2 && p < .9 && roll*7 > sprayed) { sprayed++; motes(lift(point,tall*.85),0xeafcff,8,.8,{ spread:width*.36, rise:1.3, gravity:4.2, size:.085 }); }
    marks.forEach((mark,index) => { if (!struck.has(index) && roll >= mark) { struck.add(index); strike(index); } });
  }, clear() {
    marks.forEach((_,index) => { if (!struck.has(index)) strike(index); });
    for (const object of [water,shine]) { object.removeFromParent(); object.material.dispose(); }
    geometry.dispose(); crest.removeFromParent(); crest.material.dispose();
  } });
}
// What water leaves on stone: a dark wet patch with a thin bright rim that dries away.
function wetRing(ground, size) {
  scorch(ground,0x6fd0f0,size);
  ripple(ground,0xbfefff,size*1.25,1.1);
  after(.18,() => ripple(ground,0x6fd0f0,size*1.7,1.3));
}

// ── Night Court ───────────────────────────────────────────────────────────────────────────────────────────────
// Lunessa's first fall is only her shadow. Nothing in the battle says so, so the arena does: a faint moon stays on
// the stone where she fell, and when she is back on the board the mist gathers there and she steps out of it.
const moonMarks = new Map();
const MOON = 0xd9e4ff;
function leaveMoonMark(key, ground, round) {
  if (moonMarks.has(key)) return;
  const floor = terrain.heightAt(ground.x,ground.z);
  const dark = new T.Mesh(scorchGeometry,new T.MeshBasicMaterial({ map:shade, color:0x0a0f2a, transparent:true, depthWrite:false, opacity:0, polygonOffset:true, polygonOffsetFactor:-2 }));
  // Inked in night blue under its light, so it shows on pale stone as well as dark; a small moon hangs over it too,
  // where the eye is when the whole board is in view.
  const ink = new T.Mesh(signGeometry,new T.MeshBasicMaterial({ map:emblem('moon'), color:0x141c5c, transparent:true, depthWrite:false, opacity:0, polygonOffset:true, polygonOffsetFactor:-3 }));
  const moon = new T.Mesh(signGeometry,lightInk(emblem('moon'),MOON));
  moon.material.polygonOffset = true; moon.material.polygonOffsetFactor = -4;
  for (const [object,height,size] of [[dark,.03,1.9],[ink,.04,1.34],[moon,.05,1.2]]) {
    object.rotation.x = -Math.PI/2; object.position.set(ground.x,floor+height,ground.z); object.scale.setScalar(size); scene.add(object);
  }
  const hungInk = glowSprite(emblem('moon'),0x141c5c,.62,0), hung = glowSprite(emblem('moon'),MOON,.54,0);
  hungInk.material.blending = T.NormalBlending; hungInk.renderOrder = 5; hung.renderOrder = 6;
  for (const sprite of [hungInk,hung]) scene.add(sprite);
  const mark = { ground:ground.clone(), round, born:time, leaving:null };
  moonMarks.set(key,mark);
  // It breathes slowly for as long as a return is owed, and fades when she is back.
  const beat = () => progress({ duration: 3.2, transient:false, render(p) {
    const lit = clamp((time-mark.born)/.9)*(mark.leaving === null ? 1 : 1-clamp((time-mark.leaving)/.8));
    const breath = reduce.matches ? 0 : Math.sin(p*6.283);
    moon.material.opacity = lit*(.62+.2*breath);
    ink.material.opacity = lit*.8;
    dark.material.opacity = lit*.72;
    if (!reduce.matches) moon.rotation.z = ink.rotation.z = (time-mark.born)*.12;
    for (const sprite of [hungInk,hung]) sprite.position.set(ground.x,floor+.95+.06*breath,ground.z);
    hung.material.opacity = lit*(.8+.15*breath); hungInk.material.opacity = lit*.75;
  }, clear() {
    if (mark.leaving === null || time-mark.leaving < .8) { beat(); return; }
    for (const object of [dark,ink,moon,hungInk,hung]) { object.removeFromParent(); object.material.dispose(); }
  } });
  beat();
  if (!reduce.matches) { wisps(lift(ground,.3),MOON,6,1.6,.7); motes(lift(ground,.2),MOON,12,1.6,{ spread:.4, rise:.9, gravity:-.2, size:.07 }); }
}
function liftMoonMark(key) {
  const mark = moonMarks.get(key);
  if (!mark) return null;
  mark.leaving = time;
  moonMarks.delete(key);
  return mark;
}
// A legend arrives as a dark shape and fills in with its own colours.
function silhouette(piece, seconds) {
  const rig = piece.rig;
  if (!rig || reduce.matches) return;
  const inks = [];
  rig.root.traverse(object => { for (const material of [].concat(object.material ?? [])) if (material.color && !inks.some(ink => ink.material === material)) inks.push({ material, color:material.color.clone() }); });
  const night = new T.Color(0x05071a);
  progress({ duration: seconds, render(p) {
    const fill = smooth((p-.38)/.62);
    for (const ink of inks) ink.material.color.copy(night).lerp(ink.color,fill);
  }, clear() { for (const ink of inks) ink.material.color.copy(ink.color); } });
}
function shadeReturn(piece, from) {
  const ground = piece.home, at = lift(ground,.67);
  noise('guard',piece.id);
  if (reduce.matches) return;
  // If she comes back on another bridge, the moon she left crosses to her new stone first.
  if (from && from.distanceTo(ground) > .5) energyRibbon(lift(from,.2),lift(ground,.2),MOON,1.1,.09,.8);
  vortex(ground,MOON,26,1.9,{ radius:.95, height:1.5, turns:1.6, inward:true, size:.09 });
  wisps(at,MOON,8,1.9,.9);
  sigil('rune',ground,MOON,3,2.6,{ spin:-.5 });
  sigil('disc',lift(at,.95),MOON,2.3,2.5,{ flat:false, spin:0, grow:.35, on:piece });
  sigil('moon',lift(at,.95),0xffffff,1.5,2.5,{ flat:false, spin:0, grow:.45, on:piece });
  silhouette(piece,2.5);
  after(1.25,() => { pillar(ground,MOON,1.1); shockRing(at,MOON,2.6,.5); motes(at,MOON,18,1.3,{ spread:.5, rise:1.4, gravity:-.4, size:.08 }); jolt(.16,.18); });
}

// The links here are drawn from resolved abilities. Never infer a bonus from
// the presence of two cards, or inspect a plan to decide which path to light.
function railSpark(source,receiver,hue,mirror=false,faded=false) {
  const start=worldPoint(source), end=worldPoint(receiver);
  const dx=Math.sign(end.x-start.x), edge=source.home.clone();
  edge.x+=dx*1.04;
  edge.y=terrain.heightAt(edge.x,edge.z)+.48;
  const bend=receiver.home.clone();
  bend.x-=dx*1.02; bend.y+=.59;
  if(faded)end.copy(bend);
  const line=new T.CatmullRomCurve3([start,edge,bend,end]).getSpacedPoints(32);
  const glowPath=band(ribbonGeometry([line],faded ? .05:.13,false),hue);
  const star=glowSprite(starTexture,hue,faded ? .23:.49,0);
  star.name=faded?'missed-link':'reveal-link';
  star.userData={from:source.id,to:receiver.id,mirror};
  scene.add(star);
  progress({duration:.57,render(p){
    const t=32*p, i=Math.min(31,Math.floor(t)), first=Math.max(0,i-10);
    glowPath.geometry.setDrawRange(first*6,(i+1-first)*6);
    glowPath.material.opacity=(faded ? .38:.86)*Math.sin(Math.PI*p);
    star.position.copy(line[i]).lerp(line[i+1],t-i);
    star.material.rotation=(mirror?-1:1)*p*3.1;
    star.material.opacity=(faded ? .43:1)*Math.sin(Math.PI*p)**.32;
  },clear(){star.removeFromParent();star.material.dispose();glowPath.removeFromParent();glowPath.geometry.dispose();glowPath.material.dispose();}});
}

function answerSpark(me,event,source) {
  const mirror=event.kind==='reflect', hue=mirror ? 0xd5bcff : 0xffac41;
  const caster=source && pieces.get(event.side+'-'+source.id);
  const wounded=source?.changes?.find(change=>change.field==='life' && change.delta<0 &&
    Math.abs((pieces.get((1-event.side)+'-'+change.target)?.lane??-8)-event.lane)===1);
  const origin=mirror ? caster : (source && pieces.get((1-event.side)+'-'+(wounded?.target??source.target))) ?? caster;
  if(origin){
    railSpark(origin,me,hue,mirror);
    me.helper=(caster??origin).home.clone();
    if(mirror) me.answer={start:time,kind:'turn',toward:origin.home.clone(),span:.87};
  }
  const phase=latest?.phase;
  after(.57,()=>{
    if(latest?.phase!==phase||reduce.matches||!event.amount)return;
    const point=worldPoint(me);
    if(mirror && origin){
      sigil('pane',point,hue,.93,.4,{flat:false,spin:0});
      projectile(point,point.clone().lerp(worldPoint(origin),.56),hue,.31,{arc:.31,size:.28,bend:-.26});
    }else if(!mirror){
      me.answer={start:time,kind:'open',span:.66};
      for(const sign of [-1,1])slash(point,hue,.84,sign*.77,.29,sign*.61);
    }
    damageNumber(me,event.amount,false,true);
    ripple(me.home,hue,1.14,.47);
    noise('charge',me.id);
  });
}

// Drive the creature's own bones, without spawning a second attack event.
function answerPose(piece,reply) {
  const p=clamp((time-reply.start)/reply.span);
  if(p>=1||latest?.phase?.name!=='reveal'||reduce.matches){
    piece.answer=null;
    return false;
  }
  const toward=reply.toward;
  const aim=toward ? Math.atan2(toward.x-piece.home.x,toward.z-piece.home.z) : baseDirection(piece);
  if(reply.kind==='bite'){
    const reach=1-Math.min(1,1.06/Math.max(.01,piece.home.distanceTo(toward)));
    const drive=smooth((p-.14)/.32)*(1-smooth((p-.53)/.47));
    const point=piece.home.clone().lerp(toward,reach*drive);
    point.y=terrain.heightAt(point.x,point.z)+.02;
    applyRig(piece,point,'attack',p<.47 ? p/.47*.59 : .59+(p-.47)/.53*.41,1,aim);
  } else if(reply.kind==='open'){
    applyRig(piece,piece.home,'wake',p,1,aim,.16*Math.sin(Math.PI*p));
  } else {
    applyRig(piece,piece.home,'idle',0,1,aim,0,.06*Math.sin(Math.PI*p));
  }
  return true;
}

// The same signed changes used for the recap drive the direction and value
// of the new abilities. A hidden draw has no public target card to inspect.
// Two legends may know the same kind of ability, but each does it with its own thing.
function ownCast(event, me, targets, seconds) {
  if (!me?.rig || !hasRig(event.id)) return;
  const id = event.id, style = fightStyle(id), others = targets.filter(target => target && target !== me).slice(0,lite ? 2 : 4);
  const hear = (moment,weight) => window.Animyth.soundscape?.material?.(materialOf(id),moment,{ lane:me.lane, side:me.side, weight, seed:seedOf(id) });
  hear('launch',.4);
  if (!others.length) { signatureStage.call(id,worldPoint(me),unitColor(id)); return; }
  for (const target of others) {
    const scene = { ...finisherScene(me,target,unitColor(id),0), lead:seconds, echo:style.echo, faction:cards[id].faction, side:style.side || 1, scale:Math.min(2.2,1.4*overviewStature()), portion:.55 };
    const arrive = signatureStage.send(id,scene), phase = latest?.phase;
    after(seconds,() => { if (phase === latest?.phase && !reduce.matches) { arrive(); if (target === others[0]) hear('contact',.25); } });
  }
}
function homeAbility(event,me) {
  const phase=latest.phase, hue=unitColor(event.id);
  const foe=['home_scuttlejaw','home_flintail','home_dabbin','home_kilnbat','home_mortice','home_brinebud'].includes(event.kind);
  const seat=foe ? 1-event.side : event.side;
  const at=me ? worldPoint(me) : lift(terrainSeat(event.side,event.lane,0),.32);
  const changes=event.changes??[];
  const targets=event.target ? [event.target] : event.targets ?? [];
  const distinct=new Set([...targets,...changes.map(c=>c.target)]);
  if(me)ripple(me.home,hue,.87,.55);
  const reached=[];
  for(const id of distinct){
    const deltas=changes.filter(c=>c.target===id);
    const item=deltas.find(c=>['life','slow','buff','scorePower','base','attack','incomingPower'].includes(c.field));
    const destination=item?.field==='incomingPower';
    const side=(event.id==='kettlekit' && id!==event.target) || event.id==='sablefin' ? 1-seat : seat;
    const target=destination ? frontFighter(side,id) : pieces.get(side+'-'+id);
    if(!target)continue;
    const amount=item?.field==='slow' ? -item.delta:item?.delta;
    const harm=item?.field==='life' && amount<0;
    const tint=harm?HURT:item?.field==='life'?MEND:hue;
    const end=worldPoint(target);
    reached.push(target);
    if(me!==target){
      const incoming=event.id==='clapper'||event.id==='tovo';
      energyRibbon(incoming?end:at,incoming?at:end,tint,.35,.075,.39);
      if(amount>0 && !foe)target.helper=at.clone();
    }
    after(.32,()=>{
      if(latest?.phase!==phase || reduce.matches || pieces.get(side+'-'+target.id)!==target)return;
      if(harm){
        wound(target,tint,.68,cards[event.id].faction,item.after===0,-amount);
      } else {
        const mark=item?.field==='life'?'cross':amount>0?'up':item?.field==='slow'?'snow':'shield';
        const motion=event.id==='moonstitch'||event.id==='mortice'||deltas.some(c=>c.field==='lane'||c.field==='row');
        if(!motion)sigil(mark,lift(end,.53),tint,.73,.61,{flat:false,spin:0});
        if(amount)damageNumber(target,Math.abs(amount),false,amount>0);
        ripple(target.home,tint,.95,.51);
      }
    });
  }
  ownCast(event,me,reached,.32);
}

function abilityShow(event, wait = 0, source = null) {
  if (reduce.matches) return;
  const me = pieces.get(event.side + '-' + event.id);
  const phase=latest?.phase;
  if(event.kind?.startsWith('home_')){
    after(wait,()=>{ if(phase===latest?.phase && !reduce.matches)homeAbility(event,me); });
    return;
  }
  if (!me) {
    // Last Light comes from a legend that has already left the bridge: the light arrives on its heir out of the air.
    const heir = event.kind === 'lastlight' && pieces.get(event.side + '-' + event.target);
    if (heir) after(wait,() => { const hue = unitColor(event.id); comet(worldPoint(heir),hue,.55,{ size:.6 }); after(.55,() => { pillar(heir.home,hue,.9); blessing(heir,hue,'up',1,GOLD); }); });
    return;
  }
  const card = cards[event.id], faction = card.faction, hue = unitColor(event.id);
  const grand = card.rarity === 'legendary', size = abilityScale[card.rarity] ?? 1;
  const ally = event.target ? pieces.get(event.side + '-' + event.target) : null;
  const foe = event.target ? pieces.get((1-event.side) + '-' + event.target) : null;
  const fronts = frontLine(1-event.side);
  const forward = v(0,0,event.side === 0 ? -1 : 1);
  after(wait,() => {
    if(phase!==latest?.phase || reduce.matches)return;
    const at = worldPoint(me), ground = me.home;
    // The caster's own tell, the same for every ability: the stone under it lights in its colour.
    ripple(ground,hue,.95*size,.55);
    const meant = ['storm','hush'].includes(event.kind) ? fronts : event.kind === 'crash' ? [] : [event.target,...(event.targets ?? [])].filter(Boolean)
      .flatMap(id => (harmful.has(event.kind) || aimedAtFoe.has(event.kind) ? [pieces.get((1-event.side)+'-'+id)] : [pieces.get(event.side+'-'+id)]));
    ownCast(event,me,[...new Set(meant)],.46);
    if (grand) { sigil('rune',ground,hue,3.3,1.9,{ spin:.9 }); pillar(ground,hue,1); jolt(.28,.3); }
    switch (event.kind) {
      case 'exchange': {
        const [a,b] = (event.targets ?? []).map(id=>pieces.get(event.side+'-'+id));
        if (!a || !b) break;
        energyRibbon(worldPoint(a),worldPoint(b),hue,.64,.12,.8);
        energyRibbon(worldPoint(b),worldPoint(a),GOLD,.64,.09,.55);
        for (const piece of [a,b]) ripple(piece.home,hue,1.35,.76);
        noise('guard',me.id);
        break;
      }
      case 'drainHeal':
        blessing(me,hue,'cross',.8*size,MEND);
        break;
      case 'haven':
        if (ally && event.amount) {
          if (ally!==me) energyRibbon(at,worldPoint(ally),MEND,.45,.11,.7);
          after(.3,()=>blessing(ally,hue,'cross',size,MEND));
        }
        break;
      case 'gateblock':
        dome(ground,hue,size,1.1);
        if (foe) energyRibbon(at,worldPoint(foe),hue,.42,.09,.55);
        noise('guard',me.id);
        break;
      case 'spark':
      case 'reflect':
        answerSpark(me,event,source);
        break;
      case 'arc':
        if (!foe) break;
        bolt(at,worldPoint(foe),hue,.38,2);
        after(.21,()=>wound(foe,hue,size,faction,false,event.amount));
        break;
      case 'glimpse':
        sigil('stars',lift(at,1),hue,1.7*size,1.15,{flat:false,spin:-.26,grow:.3});
        gather(at,hue,.42,.9);
        break;
      case 'letter':
        if (ally) energyRibbon(at,worldPoint(ally),GOLD,.45,.09,.6);
        sigil('stars',lift(at,.7),GOLD,1.2*size,.84,{flat:false,spin:.2});
        break;
      // ── Guarding ──
      case 'mur': {
        // Wall: a slab of stone and a shield of light stand up in front of it.
        const wall = pushed(ground,forward,.78);
        raiseStone(wall,me.side,.72);
        sigil('shield',lift(wall,.95),hue,1.55*size,1.35,{ flat:false, spin:0, grow:.2 });
        shockRing(lift(wall,.6),hue,1.9*size,.4);
        noise('guard',me.id);
        break;
      }
      case 'bulwark':
        // Bulwark: a dome of latticed light closes over it and the ground takes a ward.
        dome(ground,hue,1.12*size,1.6);
        sigil('hex',ground,hue,1.9*size,1.6,{ spin:.5 });
        overhead('shield',me,hue,.85*size,1.3);
        noise('guard',me.id);
        break;
      case 'fortify':
        // Fortify: one great ward on the stone, and a dome over every legend on its side.
        sigil('hex',ground,hue,3.1*size,1.9,{ spin:.4 });
        shockRing(at,hue,4.2*size,.55);
        sidePieces(me.side).forEach((piece,index) => after(.12+index*.09,() => { dome(piece.home,hue,.86,1.3); blessing(piece,hue,'shield',.82*size); }));
        noise('guard',me.id);
        break;
      case 'bolster':
        // Bolster: plates of light pass to the ally and close around it.
        if (!ally) break;
        energyRibbon(at,worldPoint(ally),hue,.55,.13,.7);
        after(.38,() => { dome(ally.home,hue,.84*size,1.15); blessing(ally,hue,'shield',.9*size); noise('guard',ally.id); });
        break;
      // ── Mending ──
      case 'heling':
        // Healing: a green thread to the ally, and life rises through it.
        if (!ally) break;
        energyRibbon(at,worldPoint(ally),MEND,.5,.1,.7);
        after(.36,() => blessing(ally,hue,'cross',size,MEND));
        break;
      case 'emberdust':
        // Ember Dust: warm embers drift over to the weakest friend, wherever it stands, and settle on it.
        if (!ally) break;
        energyRibbon(at,worldPoint(ally),0xffb45a,1.5,.09,.9);
        after(.5,() => {
          rain(ally.home,0xffc46a,22,1.4,{ radius:.6, height:2.3, speed:.55, length:.1 });
          blessing(ally,0xffb45a,'cross',size,0xffd49a);
        });
        break;
      case 'bloom':
        // Bloom: a rose of light opens under it and every friend is mended at once.
        sigil('rose',ground,MEND,2.7*size,1.9,{ spin:.35 });
        leafBurst(at,1.25);
        sidePieces(me.side).filter(piece => piece !== me).forEach((piece,index) => after(.2+index*.1,() => blessing(piece,hue,'cross',.85*size,MEND)));
        break;
      // ── Growing stronger ──
      case 'rally':
        // Rally: a banner of light passes to the ally, and its strength rises.
        if (!ally) break;
        energyRibbon(at,worldPoint(ally),hue,.7,.17,.8);
        energyRibbon(at,worldPoint(ally),GOLD,.9,.06,.8,.2);
        after(.42,() => { blessing(ally,hue,'up',size,GOLD); streaks(worldPoint(ally),hue,10,1,.35,.9); });
        break;
      case 'gnist':
        // Spark: one spark hops to the weakest friend and catches.
        if (!ally) break;
        projectile(at,worldPoint(ally),0xffc86a,.48,{ arc:.95, size:.42, wobble:.2 });
        after(.48,() => { sparks(worldPoint(ally),0xffc86a,few(20),.9,.55); blessing(ally,hue,'up',.9*size,GOLD); });
        break;
      case 'gloedeboelge': {
        // Glow Wave: a ring of its realm's light rolls out, and every kin it reaches burns brighter.
        shockRing(at,hue,5*size,.6);
        ripple(ground,hue,2.6*size,.9);
        const kin = sidePieces(me.side).filter(piece => piece !== me && cards[piece.id].faction === faction);
        kin.forEach((piece,index) => {
          energyRibbon(at,worldPoint(piece),hue,.8,.1,.75);
          after(.34+index*.08,() => blessing(piece,hue,'up',.9*size,GOLD));
        });
        break;
      }
      case 'inspire': {
        // Inspire: a small sun turns under it and its light reaches the ally beside it.
        sigil('sun',ground,GOLD,2.2*size,1.9,{ spin:.6 });
        circling(at,hue,4,.8,1.5,{ size:.22, turns:1.4 });
        const beside = sidePieces(me.side).find(piece => piece !== me && piece.lane === me.lane);
        if (beside) { energyRibbon(at,worldPoint(beside),GOLD,.6,.09,.8); after(.4,() => blessing(beside,hue,'up',.8*size,GOLD)); }
        break;
      }
      case 'charge':
        // Charge: it sees the enemy ahead, gathers itself and flares.
        gather(at,hue,.42,.85);
        if (foe) sigil('fangs',lift(worldPoint(foe),.85),HURT,.9*size,1,{ flat:false, spin:0, grow:.2, on:foe });
        after(.42,() => { burst(at,hue,1.25*size,.3); streaks(at,hue,14,1.45*size,.4); overhead('up',me,hue,size); noise('charge',me.id); });
        break;
      case 'ambush':
        // Ambush: nothing stands against it, so it sinks into shadow and comes out sharper.
        wisps(at,0x2a2140,8,1.1,.9);
        sigil('eye',lift(at,1.05),hue,1.25*size,1.25,{ flat:false, spin:0, grow:.3, on:me });
        after(.5,() => { slash(pushed(at,forward,.5),hue,2.2*size,.5,.3,1.1); overhead('up',me,hue,.95*size); });
        break;
      case 'echo':
        // Echo: its own shape rings out twice and folds back into it.
        for (const [index,offset] of [-.62,.62].entries()) {
          const ghost = at.clone().add(v(offset,0,0));
          after(index*.14,() => { flash(ghost,hue,1.25*size,.5); energyRibbon(ghost,at,hue,.25,.12,.5); });
        }
        for (let index = 0; index < 3; index++) after(index*.16,() => shockRing(at,hue,(1.5+index*.75)*size,.5));
        after(.5,() => overhead('up',me,hue,size));
        break;
      case 'rod':
        // Root: it takes root where it stands, and will grow.
        sigil('rose',ground,0x8fe07a,1.8*size,1.7,{ spin:.25 });
        leafBurst(at,1.05);
        motes(lift(ground,.1),0xa9e884,16,1.3,{ spread:.45, rise:1.4, gravity:-.4, size:.08 });
        overhead('up',me,0xa9e884,.8*size,1.3);
        break;
      case 'lastlight':
        // Last Light: what it had passes to the friend still standing.
        if (!ally) break;
        comet(worldPoint(ally),hue,.55,{ size:.6*size, lean:ground.clone().sub(ally.home).setY(2.6) });
        after(.55,() => { pillar(ally.home,hue,.9); blessing(ally,hue,'up',size,GOLD); });
        break;
      // ── Cards and energy ──
      case 'stjernekort':
        // Star Map: the stars turn overhead and one of them comes down as a card.
        sigil('stars',lift(at,1.05),hue,1.9*size,1.3,{ flat:false, spin:.3, grow:.3 });
        after(.3,() => flyCard(at,me.side,GOLD));
        break;
      case 'tempo':
        // Tempo: a card of light leaves it for the hand.
        gather(at,GOLD,.3,.7);
        after(.26,() => flyCard(at,me.side,GOLD));
        break;
      case 'kindle':
        // Kindle: energy for the next round winds up out of the stone.
        vortex(ground,CHARGE,24,1.3,{ radius:.5, height:1.8, turns:2.2, size:.09 });
        pillar(ground,CHARGE,.9);
        after(.45,() => projectile(lift(at,.6),at.clone().add(v(me.side === 0 ? -2.6 : 2.6,1.1,me.side === 0 ? 4.2 : -3.4)),CHARGE,.7,{ arc:.9, size:.5 }));
        break;
      // ── Hindering ──
      case 'chill':
        // Chill: a breath of frost crosses the bridge and the enemy in front slows under a snow sign.
        if (!foe) break;
        projectile(at,worldPoint(foe),FROST,.42,{ arc:.22, size:.42 });
        after(.42,() => {
          sigil('snow',foe.home,FROST,1.9*size,1.6,{ spin:.5 });
          shards(worldPoint(foe),FROST,few(10),.7,.8);
          wisps(worldPoint(foe),FROST,6,1.1,.6);
          shockRing(worldPoint(foe),FROST,1.5*size,.4);
        });
        break;
      case 'frostbite':
        // Frostbite: ice bites up out of the stone around the enemy and snow falls on it.
        if (!foe) break;
        beam(at,worldPoint(foe),FROST,.11,.4);
        after(.2,() => {
          spikes(foe.home,'tide',1.25);
          sigil('snow',foe.home,FROST,2.3*size,1.8,{ spin:.4 });
          rain(foe.home,0xe6f6ff,20,1.4,{ radius:.7, height:2.2, speed:.5, length:.08 });
          shockRing(worldPoint(foe),FROST,1.9*size,.42);
          noise('impact',foe.id);
        });
        break;
      case 'hush':
        // Hush: a quiet rolls out over the whole far side, and every enemy in front goes still under a closing eye.
        sigil('moon',lift(at,1.15),hue,1.5*size,1.5,{ flat:false, spin:0, grow:.3 });
        shockRing(at,hue,6*size,.7);
        fronts.forEach((piece,index) => after(.3+index*.12,() => {
          sigil('eye',lift(worldPoint(piece),.85),hue,1.05*size,1.3,{ flat:false, spin:0, grow:.25, on:piece });
          wisps(worldPoint(piece),hue,6,1.2,.6);
          ripple(piece.home,hue,1.2,.8);
        }));
        break;
      case 'maske':
        // Mask: a mirror stands between them and it takes the enemy's strength for its own.
        if (!foe) break;
        sigil('pane',at.clone().lerp(worldPoint(foe),.5),hue,1.7*size,1.2,{ flat:false, spin:0, grow:.3 });
        after(.3,() => beam(worldPoint(foe),at,hue,.1,.45));
        after(.6,() => { flash(at,hue,1.5*size,.5); overhead('up',me,hue,.95*size); });
        break;
      case 'boelge':
        // Wave: a wall of water lifts the enemy in front and carries it to another bridge.
        if (!foe) break;
        if (event.destination == null) { dome(foe.home,GOLD,size,1); break; }
        sigil('wave',lift(worldPoint(foe),.1),hue,2.6*size,1.25,{ flat:false, spin:0, grow:.18, on:foe });
        energyRibbon(at,worldPoint(foe),hue,.4,.16,.6);
        motes(worldPoint(foe),0xbfefff,18,1.1,{ spread:.9, rise:1.7, gravity:3.2, size:.09 });
        ripple(foe.home,hue,1.5*size,.9);
        break;
      // ── Striking ──
      case 'strike':
        // Strike: it gathers, throws, and the enemy in front is hit before the fight begins.
        if (!foe) break;
        gather(at,hue,.3,.75);
        after(.28,() => projectile(at,worldPoint(foe),hue,.3,{ arc:.3, size:.55*size }));
        after(.58,() => wound(foe,hue,size,faction,false,event.amount));
        break;
      case 'drain':
        // Drain: the blow lands, and the life it took runs back along a red thread.
        if (!foe) break;
        wisps(at,0x3a1020,6,.8,.6);
        if(me.id==='scoriax' && me.rig) {
          me.answer={kind:'bite',start:time,span:.68,toward:foe.home.clone()};
          after(.30,()=>{ if(latest?.phase===phase)jaws(worldPoint(foe),hue,.93,.21); });
        } else projectile(at,worldPoint(foe),HURT,.32,{ arc:.25, size:.5*size, wobble:.12 });
        after(.32,() => {
          if(latest?.phase!==phase || !event.amount)return;
          wound(foe,HURT,.74*size,faction,false,event.amount);
          if(!latest.view.bridges)energyRibbon(worldPoint(foe),at,0xff6a8a,.6,.1,.8);
        });
        if (!latest?.view?.bridges) after(.85,() => blessing(me,hue,'cross',.8*size,MEND));
        break;
      case 'storm':
        // Storm: the sky opens over the far side and every enemy in front is struck, one after another.
        sigil('rune',lift(at,1.5),hue,2*size,1.5,{ flat:false, spin:1.2, grow:.3 });
        fronts.forEach((piece,index) => {
          const beat = .3+index*.16;
          after(beat,() => bolt(lift(worldPoint(piece),3.4),worldPoint(piece),hue,.3,2));
          after(beat+.06,() => { if (pieces.get(piece.side + '-' + piece.id) === piece) wound(piece,hue,.95*size,faction,false,event.amount); });
        });
        if (fronts.length) after(.3,() => rain(fronts[Math.floor(fronts.length/2)].home,hue,18,1.1,{ radius:2.4, height:3.2, speed:1.3 }));
        break;
      case 'crash': {
        // Tidal Crash: the sea stands up behind it, rolls the length of the bridge and breaks over everyone in its way.
        const struck = (event.targets ?? []).map(id => pieces.get((1-event.side) + '-' + id)).filter(Boolean).sort((a,b) => (a.row ?? 0)-(b.row ?? 0));
        if (!struck.length) break;
        const WATER = 0x58c8f0;
        const start = pushed(ground,forward,-1.05), end = pushed(struck.at(-1).home,forward,1.15), run = start.distanceTo(end);
        vortex(start,WATER,30,1.1,{ radius:1.05, height:1.9*size, turns:1.2, size:.1 });
        motes(lift(start,.1),0xdff6ff,26,1.1,{ spread:.9, rise:2.6, gravity:2.2, size:.09 });
        sigil('wave',lift(at,1.25),WATER,2.4*size,1.5,{ flat:false, spin:0, grow:.3, on:me });
        ripple(start,WATER,2.4,1);
        noise('charge',me.id);
        after(.5,() => tidalWave(start,end,WATER,1.7,{ width:2.7, height:2.25*size, marks:struck.map(piece => clamp((start.distanceTo(piece.home)-.25)/run)),
          strike(index) {
            const piece = struck[index];
            if (pieces.get(piece.side + '-' + piece.id) !== piece) return;
            const heart = worldPoint(piece);
            wound(piece,WATER,.95*size,'tide',false,event.amount);
            motes(heart,0xeafcff,26,1.2,{ spread:.9, rise:2.5, gravity:4.6, size:.1 });
            streaks(heart,0xdff6ff,12,1.5,.4,.7);
            wetRing(piece.home,1.25*size);
            pillar(piece.home,WATER,.95*size);
            burst(heart,0xdff6ff,2.1*size,.45);
            if (index === 0) { slowMo(.36,.3); jolt(.6,.7); }
          } }));
        // The sea does not come once: a second, lower swell follows the first and the backwash runs out behind it.
        after(.95,() => tidalWave(start,end,0x3aa6dc,1.55,{ width:2.5, height:1.25*size }));
        after(.2,() => tidalWave(pushed(ground,forward,-1.6),start,WATER,.75,{ width:2.9, height:1.5*size }));
        after(2.25,() => { wetRing(end,1.5*size); motes(lift(end,.3),0xeafcff,22,1.2,{ spread:1,rise:1.9,gravity:4.4,size:.09 }); });
        break;
      }
    }
  });
}

// What only this legend calls up when it wakes: its own thing, circling, rising or standing round it. The great ones fill the bridge.
function wakeThing(piece,heart,hue) {
  const great = cards[piece.id].rarity === 'legendary', { echo, side, grade } = fightStyle(piece.id);
  signatureStage.awaken(piece.id,{ ground:piece.home, heart, hue, side, great, tall:piece.rig?.anatomy?.height ?? 1.15, ...wakeOf(piece.id) });
  if (!great) return;
  vfx.shock(piece.home,cards[piece.id].faction,{ hue, size:2.6, seconds:.7, flat:true });
  vfx.column(piece.home,cards[piece.id].faction,{ hue, tall:3.1, wide:1.15, seconds:.95, gain:.6 });
  shockRing(heart,echo,2.0*grade/1.4,.45);
}
function awake(piece,motion,p) {
  const {id,home,rig}=piece, hue=unitColor(id);
  const mass=fightStyle(id).mass;
  // Plant, breathe in, then release through the spine. Weight changes the
  // spring in the recovery, while all towers, sparks and gifts agree on .53.
  const gather=smooth((p-.11)/.42)*(1-smooth((p-.53)/.12));
  const dt=Math.max(0,p-.53);
  const release=smooth(dt/.065)*Math.exp(-dt*(6+4*mass))*Math.cos(22*dt);
  const push=.045*gather-.09*release;
  if(rig){
    piece.stretch=[1+push,1-1.6*push,1+push];
    applyRig(piece,home,'wake',p,1,baseDirection(piece),0,gather*.09-release*.13);
  }else piece.seal.scale.multiplyScalar(1+Math.sin(Math.PI*p)*.09);
  trigger(motion,'charge',p>.11,()=>{
    ripple(home,hue,1.17,.73);
    if(!rig)return;
    noise('charge',id);
    const heart=worldPoint(piece);
    if(id==='ombi'){
      // Three flickering tongues pull in, then the glowing stone seams open.
      for(const sign of [-1,0,1]){
        const source=heart.clone().add(v(sign*.91,.65+.32*(1-Math.abs(sign)),.06));
        projectile(source,heart,sign ? 0xff7624:0xffce61,.49,{arc:.16,size:.36,wobble:.09,bend:sign*.18});
      }
    }else if(id==='tuffel'){
      const lock=pushed(heart,v().setFromMatrixColumn(camera.matrixWorld,2),.48);
      sigil('keyhole',lock,0xffcb74,1.03,.86,{flat:false,spin:0,on:piece,grow:.79});
    }else if(id==='leviarch'){
      wetRing(home,1.16);
      circling(home,0xb7faf4,6,.86,.54,{rise:.82,turns:.29,size:.13});
    }
  });
  trigger(motion,'dim',p>.05,()=>{ if (rig) { stage.dataset.awakening=''; dimUntil=realNow()+1.16; } });
  trigger(motion,'awake',p>.53,()=>{
    const heart=worldPoint(piece);
    if(rig){
      slowMo(.59,.17);
      jolt(.085+mass*.19,.22);
      if(id==='ombi')fissures(home,0xff9621,7,1.14,1.47);
      else if(id==='tuffel')raiseStone(home,piece.side);
      else if(id==='leviarch'){
        const bell=lift(heart,.84);
        shockRing(bell,0xace5ee,1.27,.39);
        after(.16,()=>shockRing(bell,0x90dcef,1.65,.42));
      }else if(id==='mossum')leafBurst(heart,1.15);
      else elementImpact(cards[id].faction,heart,home,.57,hue);
      const side=v().setFromMatrixColumn(camera.matrixWorld,0);
      flash(pushed(heart,side,.57),hue,.83,.36,.48);
      sparks(lift(home,.26),hue,few(22),1.18,.62);
      noise('awake',id);
    }
    ripple(home,hue,1.65,.63);
    if (rig) wakeThing(piece,heart,hue);
    for(const target of motion.neighbours)trace(heart,worldPoint(target),hue);
    for(const ability of motion.abilities)abilityShow(ability,.07);
  });
}

// The bridge is not empty: friends flinch when one of theirs goes down, and the other side lifts its head.
function neighboursFeel(fallen) {
  if (reduce.matches) return;
  const standing = frontFighter(1-fallen.side,fallen.lane), won = standing && !standing.hit?.fallen && !standing.doom;
  for (const piece of pieces.values()) {
    if (piece === fallen || piece === standing || piece.stance || piece.hit?.fallen || Math.abs(piece.lane-fallen.lane) > 1) continue;
    if (piece.side !== fallen.side && !won) continue;
    piece.feel = { glad:piece.side !== fallen.side, start:time+.06+.22*seedOf(piece.id) };
  }
}
// Two locked fighters lean into each other in the middle of the bridge until one of them gives.
function pressing(piece) {
  const duel = piece.stance && currentDuel(), lock = duel?.plan.lock;
  if (!lock || !duel.pieces.includes(piece) || duel.pieces.length !== 2) return null;
  const age = time-duel.start, rush = smooth((age-lock.at)/(.15*authored)), part = smooth((age-lock.until+.05*authored)/(.14*authored));
  const k = rush*(1-part);
  if (!(k > 0)) return null;
  const enemy = duel.pieces[1-duel.pieces.indexOf(piece)], style = fightStyle(piece.id);
  const separation = Math.max(.01,piece.home.distanceTo(enemy.home));
  const long = Math.max(0,(piece.rig?.nose ?? .5)-.5)*.8+Math.max(0,(enemy.rig?.nose ?? .5)-.5)*.5;
  const reach = style.ranged ? .10 : Math.max(0,1-(style.gap+(fighters[piece.id]?.scale ?? 1)*.12+long)/separation)*.5;
  // The line sways: first one gains a hand's breadth, then the other.
  const sway = Math.sin((age-lock.at)*9)*.035*(piece.side ? -1 : 1);
  return { k, enemy, at:.55*k+.012*Math.sin(time*46)*k, reach:(reach+sway)*k, lean:(style.ranged ? -.05 : .15)*k };
}
function pressPose(piece,press) {
  const point = piece.home.clone().lerp(press.enemy.home,press.reach);
  point.y = terrain.heightAt(point.x,point.z)+.02;
  applyRig(piece,point,'attack',Math.max(0,press.at),1,baseDirection(piece),0,press.lean,.02*Math.sin(time*39)*press.k);
}
function duelCue(duel,key,at,action) {
  if ((duel.cues ??= new Set()).has(key) || time < duel.start+at) return;
  duel.cues.add(key);
  if (rush === 1 && !reduce.matches && !document.hidden) action();
}
// What belongs to the pair rather than to one of them: the lock, whose turn it is, and the held breath before the last blow.
function directDuel(duel) {
  if (!duel || duel.pieces.length !== 2) return;
  const { plan, pieces:[a,b] } = duel, sound = window.Animyth.soundscape;
  if (time-duel.start > plan.walk*.5) stage.dataset.named = '';
  const turn = plan.order.filter(side => time >= duel.start+plan.starts[side]).at(-1);
  if (turn !== undefined) document.getElementById('cinemaLabel').dataset.turn = turn;
  if (plan.greet) {
    if (duel.hit.greeting === 'story' && plan.greet.until-plan.greet.at > .6*authored) duelCue(duel,'story',plan.greet.at-.10*authored,() => openStory(duel));
    else {
      // Rivals: they stop short, stamp, and what they are made of meets in the air between them before either has moved.
      duelCue(duel,'glare',plan.greet.at-.04*authored,() => {
        for (const piece of [a,b]) {
          const { hue, mass } = fightStyle(piece.id);
          piece.greet = { act:'glare', at:time, until:duel.start+plan.greet.until+.06*authored };
          vfx.skirt(piece.current,kickedDust,{ count:12, reach:.8+mass*.5, size:.42, life:.55, gain:.45, soft:.7, rag:.6 });
          vfx.column(piece.home,cards[piece.id].faction,{ hue, tall:1.7, wide:.8, seconds:.6, gain:.42 });
          energyRibbon(worldPoint(piece),worldPoint(a).lerp(worldPoint(b),.5),hue,.16,.06,.34);
          sound?.cry?.(piece.id,{ volume:.42, pan:(piece.lane-1)*.34+(piece.side ? .2 : -.2) });
        }
        jolt(.10,.05);
      });
      duelCue(duel,'clash-of-wills',plan.greet.at+.16*authored,() => {
        const spot = worldPoint(a).lerp(worldPoint(b),.5);
        burst(spot,fightStyle(a.id).hue,.8,.2); shockRing(spot,fightStyle(b.id).hue,1.15,.3); streaks(spot,fightStyle(b.id).echo,few(10),1.0,.26);
        sound?.unlock?.({ lane:a.lane }); jolt(.12,.10);
      });
    }
  }
  if (reel && plan.order.length) duelCue(duel,'reel',plan.last-.05*authored,() => slowMo(.42,.30));
  if (plan.lock) {
    const styles = [fightStyle(a.id),fightStyle(b.id)];
    const meet = () => worldPoint(a).lerp(worldPoint(b),.5);
    duelCue(duel,'meet',plan.lock.at+.14*authored,() => {
      const spot = meet();
      burst(spot,styles[0].hue,1.05,.24); shockRing(spot,styles[1].hue,1.2,.32);
      for (const piece of [a,b]) {
        const style = fightStyle(piece.id);
        if (style.ranged) beam(worldPoint(piece),spot,style.hue,.13,(plan.lock.until-plan.lock.at)*.9);
        sound?.material?.(materialOf(piece.id) ?? realmMaterial[cards[piece.id].faction],'contact',{ lane:piece.lane, side:piece.side, weight:.35, seed:seedOf(piece.id) });
      }
      sound?.lock?.({ lane:a.lane, seconds:(plan.lock.until-plan.lock.at)/authored-.1 });
      slowMo(.05,.12); jolt(.16,.16);
    });
    const beats = Math.max(1,Math.floor((plan.lock.until-plan.lock.at-.2*authored)/.13));
    for (let n = 0; n < beats; n++) duelCue(duel,'press-'+n,plan.lock.at+.24*authored+n*.13,() => {
      const spot = meet(), style = styles[n%2];
      sparks(spot,style.hue,few(9),.62,.3); streaks(spot,style.echo,4,.55,.18,.5);
      flash(spot,style.hue,.7,.16,.5); jolt(.05,0);
    });
    duelCue(duel,'part',plan.lock.until-.02,() => {
      const spot = meet(), lead = styles[plan.order[0] ?? 0];
      shockRing(spot,lead.hue,1.55,.36); streaks(spot,lead.echo,few(12),1.2,.28);
      const ground = spot.clone(); ground.y = terrain.heightAt(spot.x,spot.z)+.03;
      vfx.skirt(ground,kickedDust,{ count:12, reach:1.2, size:.5, life:.7, gain:.4, soft:.75, rag:.6 });
      sound?.unlock?.({ lane:a.lane });
      jolt(.2,.12);
    });
  }
  // A great blow gets a moment of silence in front of it, and brings the music back with it.
  if (plan.stakes === 'big') duelCue(duel,'breath',plan.last-.17*authored,() => sound?.hold?.(.24));
  if (plan.stakes === 'deciding') {
    duelCue(duel,'tension',plan.walk,() => sound?.tension?.((plan.last-plan.walk)/authored));
    // The world stops for a breath before the blow that settles the match.
    duelCue(duel,'breath',plan.last-.20*authored,() => { sound?.hold?.(.34); slowMo(.20,.3); });
  }
}
// What a pair with a shared story does before it fights (see encounters.mjs). Real objects, the legends' own bodies and the
// effects of the arena: everything is told in one second, on the arena's clock, so a tap hurries it like the rest.
function openStory(duel) {
  const entry = encounterOf(duel.hit.ids);
  if (!entry) return;
  const sound = window.Animyth.soundscape, who = Object.fromEntries(['a','b'].map((name,i) => [name,duel.pieces.find(piece => piece.id === entry.pair[i])]));
  const heart = (name,up = 0) => worldPoint(who[name]).add(v(0,up,0));
  const ground = (name,up = 0) => { const at = who[name].current.clone(); at.y = terrain.heightAt(at.x,at.z)+.02+up; return at; };
  const mid = heart('a').lerp(heart('b'),.5), floor = mid.clone(); floor.y = terrain.heightAt(mid.x,mid.z)+.02;
  const later = (at,action) => after(at*authored,() => { if (rush === 1 && currentDuel() === duel) action(); });
  const across = heart('b').sub(heart('a')).setY(0).normalize(), aside = v(across.z,0,-across.x);
  const k = { mid, floor, heart, ground, later, fx:{ streaks, motes, ripple, vortex, leafBurst, sigil, shockRing, beam, jolt },
    act(name,act,at,seconds) { who[name].greets = [...(who[name].greets ?? []).filter(item => item.until > time),{ act, at:time+at*authored, until:time+(at+seconds)*authored }]; },
    hit(kind,name,at = 0) { const piece = who[name]; const ring = () => sound?.material?.(kind,'contact',{ lane:piece.lane, side:piece.side, weight:.35, seed:seedOf(piece.id) }); at ? later(at,ring) : ring(); },
    arch(from,to,hue,at,tall,seconds) { later(at,() => { const start = heart(from), end = heart(to); energyRibbon(start,end,hue,tall,.055,seconds*authored); }); },
    line(from,hue,at,seconds) { later(at,() => {
      for (let i = -4; i <= 4; i++) after((i+4)/9*seconds*authored,() => { const spot = floor.clone().addScaledVector(aside,i*.17); spot.y = terrain.heightAt(spot.x,spot.z)+.02; vfx.brand(spot,'veil',{ hue, size:.42, seconds:1.3 }); motes(spot,0x8f7bd6,3,.5,{ spread:.12, rise:.5, gravity:.6, size:.05 }); });
    }); },
    prop(kind,{ from, to, at = 0, seconds = .5, arc = .5, hops = 1, size = .4, spin = 0, lift = 0, low = false, aside:step = 0, swing = 0, glow:lit, point = false, thread, reach = 1 }) { later(at,() => {
      const place = name => name === 'mid' ? (low || hops > 1 ? floor.clone().add(v(0,size*.5,0)) : mid.clone()) : low ? ground(name,size*.5) : heart(name,.1);
      const start = place(from), end = place(from === to ? to : to).lerp(place(from),1-reach).addScaledVector(aside,step), things = relic(kind,1), object = new T.Group(), before = start.clone(), aim = v(0,0,0), up = v(0,1,0);
      things.setMatrixAt(0,new T.Matrix4()); things.instanceMatrix.needsUpdate = true; things.frustumCulled = false; things.name = 'story-thing';
      object.add(things); scene.add(object);
      progress({ duration:(seconds+.22)*authored, render(p) {
        const q = clamp(p*(seconds+.22)/seconds), go = smooth(q), stay = 1-smooth((p*(seconds+.22)-seconds)/.22), seen = smooth(q/.14)*stay;
        object.position.copy(start).lerp(end,go); object.position.y += lift+arc*Math.abs(Math.sin(Math.PI*hops*go));
        if (point) { aim.copy(object.position).sub(before); if (aim.lengthSq() > 1e-7) object.quaternion.setFromUnitVectors(up,aim.normalize()); }
        else { object.rotation.set(0,Math.atan2(camera.position.x-object.position.x,camera.position.z-object.position.z),swing ? swing*Math.sin(q*Math.PI*3.4) : -spin*go); }
        if (thread && p < 1 && before.distanceTo(object.position) > .05) beam(before.clone(),object.position.clone(),thread,.05,.7);
        before.copy(object.position); object.scale.setScalar(Math.max(.0001,size*seen));
        if (lit && Math.random() < .5) motes(object.position.clone(),lit,1,.5,{ spread:.1, rise:.3, gravity:-.2, size:.07 });
      }, clear() { object.removeFromParent(); things.dispose(); } });
    }); } };
  entry.open(k);
}
// The way from its place to the middle of the bridge, in the legend's own gait: whole strides, so it stands square when it
// gets there. `there` runs 0 to 1, and back again when it backs away from the fight.
function walkOn(piece,there,distance) {
  const edge = smooth(there/.16)*(1-smooth((there-.86)/.14));
  const strides = stridesFor(piece.id,distance,(piece.rig?.anatomy?.height ?? 1.1)*overviewStature()), at = there*strides;
  const life = piece.unit?.life ?? 1, full = Math.max(1,cards[piece.id]?.life ?? life);
  piece.stepping = { k:edge, at, lap:there, limp:life < full && life <= full*.5 ? 1 : life < full ? .4 : 0 };
  const foot = Math.floor(at*2+.02);
  if (foot !== piece.foot && edge > .05 && rush === 1) footfall(piece,foot);
  piece.foot = foot;
}
// What a step leaves behind: dust under a heavy foot, light under one that floats, and a sound made of the body and the stone.
function footfall(piece,foot) {
  const { gait } = lives[piece.id] ?? {}, { mass, hue } = fightStyle(piece.id), airy = gait === 'float' || gait === 'flutter' || gait === 'swim';
  if ((gait === 'hop' || gait === 'boot' || airy || gait === 'slither') && foot%2) return;
  window.Animyth.soundscape?.step?.({ gait, body:materialOf(piece.id) ?? realmMaterial[cards[piece.id].faction], place:terrain.place, weight:mass, lane:piece.lane, side:piece.side, seed:seedOf(piece.id), foot });
  if (lite && !piece.stance) return;
  if (airy) motes(piece.current,hue,4,.5,{ spread:.25, rise:.25, gravity:-.1, size:.05 });
  else if (mass > .45 || gait === 'roll') {
    vfx.skirt(piece.current,kickedDust,{ count:4+Math.round(mass*5), reach:.32+mass*.4, size:.24+mass*.2, life:.45, gain:.3, soft:.7, rag:.6 });
    if (mass > .7 && piece.stance) jolt(.03+mass*.03,0);
  }
}
// Each body goes down as what it is made of. The light that flies home afterwards is the same for all.
function fallAway(piece,heart) {
  const { fall } = lives[piece.id] ?? {}, faction = cards[piece.id].faction, hue = unitColor(piece.id), ground = piece.current.clone(), mass = fightStyle(piece.id).mass;
  const dust = (reach,count = 14) => vfx.skirt(ground,kickedDust,{ count, reach, size:.5, life:.8, gain:.45, soft:.75, rag:.6 });
  switch (fall) {
    case 'crumble': scatterStone(ground); dust(1.1+mass*.5); vfx.plume(heart,kickedDust,{ count:9, reach:.6, rise:.3, life:.8, size:.5, gravity:1.4, gain:.35 }); jolt(.1+mass*.14,.05); break;
    case 'topple': motes(heart,hue,18,1.1,{ spread:.6, rise:.8, gravity:.5, size:.07 }); break;
    case 'scatter': leafBurst(heart,1.1,faction === 'lumen' || faction === 'ember'); vortex(ground,hue,20,1.0,{ radius:.5, height:1.7, turns:1.1, size:.07 }); break;
    case 'drift': motes(heart,new T.Color(hue).lerp(white,.45).getHex(),24,1.9,{ spread:.6, rise:.9, gravity:.55, size:.12 }); break;
    case 'snuff': sparks(heart,hue,few(26),1.1,.6); wisps(heart,0x2a2422,5,1.1,.5); motes(ground,0xffb35c,18,1.5,{ spread:.4, rise:1.3, gravity:-.35, size:.06 }); break;
    case 'pour': wetRing(ground,1.35); motes(lift(heart,.1),hue,24,.8,{ spread:.55, rise:1.5, gravity:5.5, size:.08 }); after(.18,() => wetRing(ground,.85)); break;
    case 'shadow': vortex(ground,hue,26,.75,{ radius:.95, height:1.3, turns:.8, inward:true, size:.09 }); wisps(ground,0x1d1330,6,1.0,.6); break;
    case 'shatter': shards(heart,hue,24,.95,1.5); shards(heart,0xffffff,8,.8,1.1); shockRing(heart,hue,.9,.22); jolt(.12,.04); break;
    case 'curl': motes(heart,hue,16,1.8,{ spread:.35, rise:.6, gravity:-.25, size:.07 }); ripple(ground,hue,1.0,.9); break;
    case 'deflate': wisps(heart,new T.Color(hue).lerp(white,.4).getHex(),6,1.2,.55); dust(.75,8); break;
  }
}
function updatePiece(piece) {
  piece.home.lerp(piece.wanted, reduce.matches ? 1 : .22);
  piece.stepping = null;
  const stance = piece.stance;
  if (stance && !reduce.matches) {
    // Out to the middle of the bridge for the duel, and home again when it is over.
    const out = smooth((time-stance.start)/stance.walk), back = smooth((time-stance.out)/stance.back);
    const there = out*(1-back);
    piece.home.copy(piece.wanted).lerp(stance.mark,there);
    piece.home.y = terrain.heightAt(piece.home.x,piece.home.z)+.018;
    walkOn(piece,there,piece.wanted.distanceTo(stance.mark));
    if (back >= 1) piece.stance = null;
  } else if (stance) piece.stance = null;
  else if (piece.arriving && !reduce.matches) {
    // Newly played: it comes in from its own bank the way it always walks.
    const p = (time-piece.arriving)/(.62*authored), from = seat(piece.side,piece.lane,1), way = smooth(p);
    if (p >= 1) piece.arriving = 0;
    else {
      const behind = piece.wanted.clone().sub(from).setY(0), far = Math.min(.85,behind.length() || .85);
      if (behind.lengthSq() < .01) behind.set(0,0,piece.side ? 1 : -1);
      piece.home.copy(piece.wanted).addScaledVector(behind.normalize(),-far*(1-way));
      piece.home.y = terrain.heightAt(piece.home.x,piece.home.z)+.018;
      walkOn(piece,way,far);
    }
  }
  piece.current.copy(piece.home);
  piece.stretch = null;
  piece.spin = 0;
  if (!piece.rig && !piece.motion && latest?.phase?.name!=='clash' && !piece.hit?.fallen && hasRig(piece.id)) {
    attachRig(piece);
    listLegends();
  }
  if(reduce.matches){
    piece.motion=piece.hit=piece.answer=piece.cheer=null;
    piece.look=0;
  }
  if (piece.doom && time >= piece.doom.at && (!piece.motion || piece.motion.type !== 'attack' || piece.motion.events.has('contact'))) {
    const { at, hue, from, power, hit, blow, turn } = piece.doom;
    piece.doom = null; piece.motion = null;
    piece.hit = { start:at, fallen:true, hue, from, power, blow, turn, landing:(piece.rig?.root.position ?? piece.home).clone() };
    impactUi(hit,piece.side);
    if (piece.rig) noise('fall',piece.id);
    neighboursFeel(piece);
  }
  const { seal, contact, rig, motion } = piece;
  if(rig && piece.answer && !motion && !piece.hit?.fallen && answerPose(piece,piece.answer))return;
  const active=motion && time>=motion.start;
  piece.sag = 0;
  const press = rig && !active && !piece.hit?.fallen ? pressing(piece) : null;
  if (press) { pressPose(piece,press); return; }
  const ageHit=piece.hit ? time-piece.hit.start : Infinity;
  const reaction=ageHit<1 ? recoilAt(ageHit,fightStyle(piece.id).mass,piece.hit.power??.5,piece.hit.soft) : null;
  if(rig && active && !reduce.matches && reaction && ageHit<reaction.hold && motion.events.has('contact')){
    piece.current.copy(rig.root.position);
    return;
  }
  if(active && piece.hit?.fallen && motion.events.has('contact'))piece.motion=null;
  if (rig && (!active || !piece.motion)) {
    const seen = reaction?.p ?? 0;
    const down = piece.hit?.fallen ? smooth((ageHit-(reaction?.hold??0))/(piece.stance ? .98 : .62)) : 0;
    // Whoever has just felled its opponent gets a moment to be pleased about it.
    const glad = piece.cheer && !piece.hit?.fallen && !reduce.matches ? (time-piece.cheer)/(piece.cheerFor ?? 1) : -1;
    const answering = glad > 0 && glad < 1 && !(seen > 0 && seen < 1);
    // Proud from the first moment, relieved after a long breath, or bent double before the head comes up.
    const late = piece.mood === 'spent' ? .46 : piece.mood === 'relief' ? .2 : 0;
    if (answering && late) piece.sag = piece.mood === 'spent' ? 1-smooth((glad-late+.12)/.26) : .45*Math.sin(Math.PI*clamp(glad/.42));
    const cheering = answering && glad >= late, joy = (glad-late)/(1-late), hop = piece.mood === 'spent' ? .4 : piece.mood === 'relief' ? .7 : 1;
    const feel = piece.feel && !piece.hit && !piece.stance && time >= piece.feel.start ? piece.feel : null, felt = feel ? (time-feel.start)/.95 : 0;
    if (felt >= 1) piece.feel = null;
    // What passes between two who know each other, before the first blow.
    const greeting = !piece.hit && !cheering ? piece.greets?.find(item => time >= item.at && time < item.until) : null, met = greeting ? clamp((time-greeting.at)/(greeting.until-greeting.at)) : 0;
    const glaring = piece.greet && time < piece.greet.until ? Math.sin(Math.PI*clamp((time-piece.greet.at)/(piece.greet.until-piece.greet.at)))**.6 : 0;
    if (greeting) {
      const hop = greeting.act === 'cheer' ? Math.abs(Math.sin(met*Math.PI*2))*.14 : 0;
      applyRig(piece,piece.home,greeting.act,met,1,undefined,hop);
      return;
    }
    const action = piece.hit?.fallen ? 'fall' : seen > 0 && seen < 1 ? 'hit' : cheering ? 'cheer' : feel && felt < 1 ? (feel.glad ? 'cheer' : 'hit') : 'idle';
    // A defeated legend comes apart as what it is made of, instead of lying on the stone.
    const way = fallKinds[lives[piece.id]?.fall]?.gone ?? .45, fade = action === 'fall' && !reduce.matches ? smooth((down-way)/(1-way)) : 0;
    piece.gone = fade;
    if (action === 'fall' && !piece.hit.landed && lives[piece.id]?.fall === 'topple' && down > .5 && !reduce.matches) {
      piece.hit.landed = true;
      const { mass } = fightStyle(piece.id);
      vfx.skirt(piece.current,kickedDust,{ count:16, reach:1.1+mass*.6, size:.55, life:.8, gain:.5, soft:.75, rag:.6 });
      jolt(.12+mass*.2,.06);
      window.Animyth.soundscape?.step?.({ gait:'heavy', body:materialOf(piece.id) ?? realmMaterial[cards[piece.id].faction], place:terrain.place, weight:1, lane:piece.lane, side:piece.side, seed:seedOf(piece.id), foot:0 });
    }
    if (fade > 0 && !piece.hit.released) {
      piece.hit.released = true;
      const hue = unitColor(piece.id), heart = worldPoint(piece);
      fallAway(piece,heart);
      if (piece.stance) homeward(piece,heart,hue);
    }
    // When the match is over the legends answer it: the winners cheer to the camera, the others bow and rest.
    const pose = action === 'idle' ? endingPose(piece) : null;
    let ground=action==='fall' && piece.hit.landing ? piece.hit.landing.clone().lerp(piece.home,smooth(down)*.46) : piece.home, flung = 0;
    if (action === 'fall' && piece.hit.thrown && piece.hit.from) {
      // Overpowered: off its feet and away, not down where it stood.
      const far = 1-(1-clamp(down*1.35))**2;
      ground = piece.hit.landing.clone().addScaledVector(piece.hit.landing.clone().sub(piece.hit.from).setY(0).normalize(),.95*far);
      ground.y = terrain.heightAt(ground.x,ground.z)+.018;
      flung = .52*Math.sin(Math.PI*clamp(down*1.35));
    }
    const glee = cheering ? Math.abs(Math.sin(joy*Math.PI*2))*.34*(1-joy*.45)*hop : feel?.glad && felt < 1 ? Math.abs(Math.sin(felt*Math.PI*2))*.17 : 0;
    applyRig(piece,ground,pose?.action ?? action,pose ? pose.at : action === 'fall' ? down : cheering ? joy : feel && felt < 1 ? felt : seen,1,pose?.direction,glee+flung+(pose?.leap ?? 0),(pose?.lean ?? 0)+.20*glaring-(feel && !feel.glad && felt < 1 ? .13*Math.sin(Math.PI*felt) : 0));
    if (cheering && !piece.cheered) {
      piece.cheered = true;
      const hue = fightStyle(piece.id).hue;
      ripple(piece.home,hue,1.4,.6);
      vfx.column(piece.home,cards[piece.id].faction,{ hue, tall:2.1, wide:.9, seconds:.8, gain:.5 });
      motes(worldPoint(piece),fightStyle(piece.id).echo,26,1.1,{ spread:.7, rise:1.8, gravity:2.2, size:.09 });
      streaks(worldPoint(piece),hue,few(10),1.4,.4,.6);
      if(combatScore[piece.id] && rush===1) window.Animyth.soundscape?.signature?.(combatScore[piece.id],piece.lane,.4,true);
      else noise('awake',piece.id);
      if (piece.stance) { window.Animyth.soundscape?.cry?.(piece.id,{ volume:.7 }); woundHud(piece,0,true); }
    }
  } else if(!rig) {
    seal.visible = true;
    seal.position.copy(piece.home);
    seal.position.y += .76;
    seal.scale.setScalar(1.48 + (reduce.matches ? 0 : .065 * Math.sin(time*5)));
    contact.position.copy(piece.home).add(v(0,.013,0));
    contact.scale.setScalar(.77);
    contact.visible = true;
  }
  if (!active || !piece.motion) return;
  const age = time - motion.start;
  const d = motion.seconds ?? (rig ? 1.28 : .70);
  const linear = reduce.matches ? 1 : clamp(age/d);
  // A slow frame can cross the whole contact interval. Sample the contact
  // pose before progressing to recovery on the next frame.
  const p = motion.warp && !motion.events.has('contact') && linear>=motion.warp.b-1e-8
    ? motion.warp.hitAt : motion.warp ? motion.warp.at(linear) : linear;
  if (motion.type==='attack') attack(piece,motion,p);
  if (motion.type==='wake') awake(piece,motion,p);
  if (p>=1) piece.motion = null;
}

// The presentation follows the actual sequence of Calls, including skipped
// and simultaneous plays. Emit from the caster's bank, not the camera.
let activeCall = null;
function cast(event) {
  if (!renderer || recovery || latest?.phase?.name!=='call' || reduce.matches) return;
  activeCall=event;
  for(const extra of event.effects??[])abilityShow(extra,.12);
  const {kind,lane,side}=event;
  const owner=kind==='gale'?1-side:side;
  const hue=callHues[kind];
  const origin=terrainSeat(side,lane,1).add(v(0,.74,0));
  const targets=(event.ids??[]).map(id=>pieces.get(owner+'-'+id)).filter(Boolean);
  if (kind==='crest') {
    const center=terrainSeat(side,lane,0);
    sigil('rune',center,hue,2.1,1.35);
    ripple(center,hue,2.6,.9);
  }
  for(const piece of targets){
    const target=worldPoint(piece);
    beam(origin,target,hue,.17,.48);
    ripple(piece.home,hue,1.34,.87);
    switch(kind) {
      case 'guard': dome(piece.home,hue,1.04,1.18); break;
      case 'gale': wisps(target,hue,few(7),.85,.85); break;
      case 'restore': motes(piece.home,hue,few(26),1.25,{spread:.57,rise:1.9,gravity:.25}); break;
      case 'twin':
        for(const sign of [-1,1]) slash(target,hue,1.3,sign*.77,.68,.78);
        sigil('rune',piece.home,hue,1.95,1.23);
        break;
    }
  }
}

// These flourishes use the existing effects pool, never the rule state or phase timer.
function welcomePartner(piece,book,linked) {
  if(!book || reduce.matches)return;
  if(book.greeting)piece.greeting={type:book.greeting,start:time};
  const mark=window.Animyth.studio?.marks[book.motif];
  if(!mark)return;
  const home=piece.home, tint=mark[2], emblemName={spark:'stars',leaf:'rose',prism:'hex'}[book.motif]??book.motif;
  const point=home.clone().add(v(.43,.64,0));
  sigil(emblemName,point,tint,.64,.76,{flat:false,spin:0,rise:.43,on:piece});
  if(linked){
    ripple(home,tint,1.22,.72);
    if(!piece.side)document.querySelector('.team-you .team-emblem')?.animate?.(
      [{filter:'none'},{filter:'drop-shadow(0 0 9px '+tint+') brightness(1.35)'},{filter:'none'}],
      {duration:660,easing:'ease-out'});
  }
  if(piece.id==='forgepup'){
    for(const beat of [0,.23])after(beat,()=>motes(home,'#ffb45c',6,.4,{spread:.26,rise:.83,size:.044}));
  }else if(piece.id==='mossum'){
    sigil('rose',home,'#bde887',1.45,.82,{spin:.32,grow:.63});
  }else if(piece.id==='wispin'){
    sigil('stars',point,tint,.38,.88,{flat:false,spin:2,on:piece,orbit:.56});
  }
}

function processPhase(phase,score) {
  let actor = null;
  let featuredLane = null;
  let duels = [];
  phaseLabel('');
  for (const piece of pieces.values()) { piece.doom = piece.kneel = piece.feel = piece.greet = piece.greets = null; piece.readyAt = 0; piece.sag = 0; }
  if(reduce.matches){
    cinematic=null;
    delete stage.dataset.shot;
    if(phase.name==='clash')for(const hit of phase.events)for(const side of [0,1]) {
      impactUi(hit,side);
      const [struck,by] = [side,1-side].map(s => pieces.get(s+'-'+hit.ids[s]));
      if (struck && by && hit.damage[side]) scarBridge(by,struck.home,hit.damage[side],hit.fallen[side],true);
    }
    return;
  }
  if (phase.name === 'reveal') {
    for(const piece of pieces.values())piece.helper=null;
    const own=window.Animyth.collection?.read();
    // Reveal a rival's cosmetic only when the server has returned the played copy.
    for (const event of phase.events) {
      if (event.type !== 'play') continue;
      const piece = pieces.get(event.side + '-' + event.id);
      if (!piece) continue;
      const hue = unitColor(piece.id), rare = ['epic','legendary'].includes(cards[piece.id].rarity);
      const book=event.side?window.Animyth.rivalRun?.copies?.[piece.id]?.keepsake:own?.books?.[piece.id];
      welcomePartner(piece,book,event.side?book?.linked:own?.pair===piece.id);
      if (event.protectedId) {
        const friend = pieces.get(event.side+'-' + event.protectedId);
        if (friend) {
          phaseLabel(t('relayCue',{card:cards[piece.id].name,friend:cards[friend.id].name}));
          const from=worldPoint(friend), to=worldPoint(piece);
          energyRibbon(from,to,0xffdb94,.57,.055,.31);
          ripple(friend.home,unitColor(friend.id),1.18,.49);
          motes(to,hue,14,.62,{spread:.32,rise:.87,gravity:.2,size:.05});
          window.Animyth.soundscape?.storyCue?.('reply');
        }
      }
      ripple(piece.home,hue,event.side ? 1.45 : .95,.48);
      if (event.side || rare) {
        sigil('rune',piece.home,hue,rare ? 2.45 : 1.85,.64,{ spin:.38 });
        motes(piece.home,hue,rare ? 22 : 12,.59,{ spread:.58,rise:1.55,gravity:.2,size:.06 });
      }
    }
    const schedule = abilitySchedule(phase);
    for (const {event,wait,source} of schedule.list) abilityShow(event,wait,source);
    // A real later bite or gain passes the bridge that answered too early.
    // No target flares up and no number is added.
    const plays=phase.events.filter(e=>e.type==='play');
    if(latest.view.bridges)for(const [i,play] of plays.entries()){
      if(play.id==='pyrrit' && plays.slice(i+1).some(later=>later.id==='scoriax' && later.side===play.side)){
        const bite=schedule.list.find(({event:e})=>e.side===play.side && e.id==='scoriax' &&
          e.kind==='drain' && e.amount>0 && Math.abs(e.lane-play.lane)===1);
        const moth=pieces.get(play.side+'-pyrrit');
        const wounded=bite && pieces.get((1-play.side)+'-'+bite.event.target);
        if(moth && wounded && !schedule.list.some(({event})=>event.side===play.side && event.id==='pyrrit')){
          after(bite.wait+.4,()=>{
            if(latest?.phase===phase && !reduce.matches)railSpark(wounded,moth,0xddb987,false,true);
          });
        }
      }
      if(play.id!=='mirrow')continue;
      if(schedule.list.some(({event})=>event.side===play.side && event.kind==='reflect'))continue;
      const spark=schedule.list.find(({event})=>event.kind==='spark' && event.amount>0 && event.side===play.side && Math.abs(event.lane-play.lane)===1);
      const mirror=pieces.get(play.side+'-mirrow');
      const moth=spark && pieces.get(play.side+'-'+spark.event.id);
      if(mirror && moth)after(spark.wait+.63,()=>{
        if(latest?.phase===phase && !reduce.matches)railSpark(moth,mirror,0xddb987,true,true);
      });
    }
    // Whatever was kept standing for a blow and never met it leaves when the abilities are done.
    after(schedule.end+.2,() => { for (const [key,piece] of pieces) if (piece.swept === phase && !piece.hit?.fallen) depart(key,piece); });
    for (const ability of phase.events.filter(event => event.type === 'ability')) {
      const piece = pieces.get(ability.side + '-' + ability.id);
      if (!piece) continue;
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
    const wakes=phase.events.filter(item=>item.type==='wake');
    const pending=new Set(phase.events.filter(item=>item.type==='ability'));
    for (const event of wakes) {
      const piece = pieces.get(event.side + '-' + event.id);
      if (!piece) continue;
      begin(piece,'wake',.025);
      piece.motion.abilities=[...pending].filter(e=>e.id===event.id && e.side===event.side);
      for(const ability of piece.motion.abilities)pending.delete(ability);
      piece.motion.neighbours=piece.motion.abilities.filter(e=>e.target && !e.kind.startsWith('home_'))
        .map(ability=>pieces.get(event.side+'-'+ability.target)).filter(Boolean);
      if (piece.rig && (!actor || piece.lane===preferredLane)) actor = piece;
    }
    for(const ability of pending)abilityShow(ability,.77);
    // Keep both ends of a transfer, and simultaneous wakes, on screen.
    if(wakes.length>1 || phase.events.some(e=>['archonel','kilnbat','moonstitch','moorla'].includes(e.id)))actor=null;
    if (actor) {
      const name = cards[actor.id].name, ability = move(actor.id,'wake');
      phaseLabel(ability ? name + ' · ' + ability : t('awake', {card:name}));
    }
  } else if (phase.name === 'clash') {
    // The rules resolve all lanes together. The camera visits each active duel in turn.
    let opens = time+overviewBeat(phase);
    hurried = 0;
    markMeetings(phase);
    duels = pairedClashes(phase).map((hit,index) => {
      const plan = duelPlan(hit,phase), duel = { hit, plan, reverse:Boolean(phase.tell?.reverse), side:bridgeSide(hit.lane), start:opens, length:plan.length,
        pieces:hit.ids.map((id,side)=>pieces.get(side+'-'+id)).filter(Boolean) };
      opens += plan.length;
      if (duel.pieces.length === 2) {
        // They meet in the middle of the bridge, close enough to fill the frame and far enough apart for a lunge.
        const [a,b] = duel.pieces.map(piece => piece.wanted), middle = a.clone().lerp(b,.5), along = b.clone().sub(a).setY(0).normalize();
        const apart = .92+((fighters[hit.ids[0]]?.scale ?? 1)+(fighters[hit.ids[1]]?.scale ?? 1))*.2;
        duel.middle = middle;
        duel.pieces.forEach((piece,side) => {
          // A custom lens scale (Leviarch) says nothing about the pose.
          if (piece.rig && !piece.rig.anatomy) {
            const size = new T.Box3().setFromObject(piece.rig.root).getSize(v(0,0,0));
            // Phone overview enlarges pawns. Exclude that temporary magnification
            // from the duel lens so a small fighter still fills its close-up.
            const magnification=piece.rig.root.scale.y/(piece.rig.scale*.82*(piece.warden?wardenStature:1));
            piece.rig.anatomy = readAnatomy(piece.rig.root,size.y/Math.max(1,magnification));
            piece.rig.bulk ??= T.MathUtils.clamp(Math.max(size.x,size.y,size.z)/(1.25*Math.max(1,magnification)),1,2.2) || 1;
          }
          const mark = middle.clone().addScaledVector(along,(side ? 1 : -1)*apart);
          // After the first duel the camera cuts straight to the next pair, and finds them already on their way out.
          const early = index ? .24*authored : 0;
          piece.readyAt = index ? duel.start-1.3*authored : duel.start;
          piece.stance = { mark, start:duel.start-early, walk:plan.walk+early, out:duel.start+plan.length-.15*authored, back:stepBack };
          piece.cheer = null; piece.cheered = false;
          if (plan.kneel?.side === side) piece.kneel = { at:duel.start+plan.kneel.at, until:duel.start+plan.kneel.until };
        });
        duel.glare = Math.min(...duel.pieces.map(piece => glareOf(piece.id)));
        duel.middle.y = terrain.heightAt(middle.x,middle.z);
      }
      return duel;
    });
    if (!reel) for (const duel of duels) rememberBest(duel,phase);
    const heroes = duels[0]?.hit;
    if (heroes) {
      featuredLane = heroes.lane;
    }
    for (const hit of phase.events) {
      const fighters = hit.ids.map((id,side) => pieces.get(side + '-' + id));
      // A stalled connection never gets a close-up of an empty seat or a
      // placeholder attack. Resolve this lane from above, with damage visible.
      if (!stagedPair(hit)) {
        for(const extra of hit.effects??[])abilityShow(extra,.04);
        for (const [side,piece] of fighters.entries()) {
          impactUi(hit,side);
          if (piece && hit.damage[side]) {
            piece.hit = { start:time, fallen:hit.fallen[side], power:clamp(hit.damage[side]/4) };
            const attacker=fighters[1-side];
            if (attacker) scarBridge(attacker,piece.home,hit.damage[side],hit.fallen[side]);
            const amounts=impactAmounts(hit,side);
            damageNumber(piece,amounts.lost,hit.fallen[side]);
            if(amounts.saved)overhead('shield',piece,0xffdd94,.65,.6);
            const contact=worldPoint(piece);
            showCarry(hit,1-side,piece,contact,false);
            if(attacker && combatScore[attacker.id]){
              accentMark(attacker,piece,fightStyle(attacker.id),combatScore[attacker.id],clamp(hit.damage[side]/5),contact);
            }
            burst(contact,unitColor(hit.ids[1-side]),.82,.31);
          }
        }
        continue;
      }
      const duel=duels.find(item=>item.hit===hit);
      // An ability may prevent the last point of damage, leaving no attack
      // callback on that side. Cue the actual public event independently.
      const delay=duel?.plan.order.length ? duel.start-time+duel.plan.last : 0;
      for(const effect of hit.effects??[])abilityShow(effect,delay+.04);
      for (const [side,piece] of fighters.entries()) {
        const enemy = fighters[1-side];
        if (!hit.damage[1-side]) impactUi(hit,1-side);
        if (!hit.damage[1-side]) {
          // A complete block has no attack beat. Show the shield when this
          // pair meets, without faking a hit or delaying the next lane.
          after(duel ? duel.start-time+(duel.plan.order.length ? duel.plan.first-.06 : duel.plan.walk) : .04,()=>{
            if (latest?.phase!==phase || rush!==1 || reduce.matches || (duel && currentDuel()!==duel)) return;
            sigil('shield',worldPoint(enemy),0xffdd94,.86,.48,{flat:false,spin:0});
          });
          continue;
        }
        const delay=duel.start-time+duel.plan.starts[side];
        begin(piece,'attack',delay,enemy,hit);
        piece.motion.close=true;
        piece.motion.seconds = duel.plan.beats[side].seconds;
        piece.motion.warp=duelWarp(piece.id,duel.plan.beats[side]);
        piece.motion.beats=duel.plan.beats[side];
        // One blow at a time: each fighter has the bridge, the light and its whole signature to itself.
        piece.motion.together=false;
        piece.motion.lead=true;
        const veteran=side+'-'+piece.id;
        piece.motion.again=fought.get(veteran) ?? 0;
        fought.set(veteran,piece.motion.again+1);
        piece.motion.styleSide=handOf(piece.id,piece.motion.again);
        piece.motion.brief=duel.plan.brief;
        piece.motion.finale = Boolean(phase.decision?.strike && phase.decision.lane === hit.lane && phase.decision.side === side);
      }
    }
  } else if (phase.name === 'score') {
    for (const [lane,outcome] of (score?.lanes ?? []).entries()) {
      const x = laneCenters[lane];
      if (outcome.winner) ripple(v(x,terrain.heightAt(x,0)+.04,0),bankColor[outcome.winner===1?0:1],1.28,.63);
    }
    // Last Light is the one ability that fires after the fight.
    for (const ability of phase.events.filter(event => event.type === 'ability')) abilityShow(ability,.15);
  }
  const meeting = featuredLane === null ? 0 : (seat(0,featuredLane,0).z+seat(1,featuredLane,0).z)*.5;
  if (duels.length && duels[0].start<=time) announceClash(duels[0].hit);
  else delete stage.dataset.shot;
  cinematic = actor || featuredLane !== null ? {
    lane: actor?.lane ?? featuredLane,
    depth: actor ? actor.home.z : meeting,
    phase: phase.name,
    duels,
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

// Borrow the actual rig and keep its materials. The shared floor seal marks
// uncommitted units without compiling a second character shader.
const ghosts = new Map();
const ghostGlow = new T.MeshBasicMaterial({ map:ringTexture, color:0xffbb33, transparent:true,
  opacity:1, depthWrite:false, toneMapped:false });
const ghostFloor = new T.PlaneGeometry(2.5,2.5);
function clearGhosts() {
  for (const { rig, floor } of ghosts.values()) {
    rig.root.visible = false;
    floor.removeFromParent();
  }
  ghosts.clear();
}

function previewWave(view, lane) {
  const cyan = 0x27f1fd;
  const paint = (color, opacity) => new T.MeshBasicMaterial({
    color, opacity, transparent:true, side:T.DoubleSide, depthWrite:false, toneMapped:false,
  });
  planPreview ??= new T.Group();
  scene.add(planPreview);
  const destination = Animyth.battle.waveDestination(view.sides[1].board,lane,view.sides[0].board);
  if (destination === undefined) return;
  const start = terrainSeat(1,lane,0).add(v(0,.62,0));
  const end = terrainSeat(1,destination,0).add(v(0,.15,0));
  const curve = new T.QuadraticBezierCurve3(start,start.clone().lerp(end,.5).add(v(0,1.08,-.35)),end);
  mesh(planPreview,paint(cyan,.21),new T.TubeGeometry(curve,32,.057,6,false),0,0,0,false);
  mesh(planPreview,paint(cyan,.89),new T.TubeGeometry(curve,32,.021,6,false),0,0,0,false);
  const arrow = mesh(planPreview,paint(cyan,.87),new T.ConeGeometry(.115,.30,4),end.x,end.y,end.z,false);
  arrow.quaternion.setFromUnitVectors(v(0,1,0),curve.getTangent(1));
}

function drawPlan(view, plans) {
  if (planPreview) {
    planPreview.removeFromParent();
    planPreview.traverse(object => {
      object.geometry?.dispose();
      object.material?.dispose();
    });
    planPreview = null;
  }
  if (!plans?.length) return;
  const rows = view.sides[0].board.map(units => units.length);
  for (const {id,lane,cover} of plans) {
    if (id === 'bulo') previewWave(view,lane);
    const row = cover ? 0 : rows[lane]++, point = terrainSeat(0,lane,row);
    if (!hasRig(id)) {
      // A slow connection still gets an immediate, undoable marker.
      planPreview ??= new T.Group();
      scene.add(planPreview);
      const seal = mesh(planPreview, new T.MeshBasicMaterial({map:sealedCardTexture(id),toneMapped:false}),
        new T.PlaneGeometry(.82,1.18),point.x,point.y+.024,point.z,false);
      seal.rotation.set(-Math.PI/2,0,portalYaw(lane,0));
      const request = latest;
      if (hasModel(id)) void loadLegendModels([id]).then(() => {
        if (latest === request && !recovery && hasRig(id)) sync(view,undefined,request.score,plans);
      }).catch(() => {});
      continue;
    }
    const rig = acquireRig(id,0);
    const floor = mesh(scene,ghostGlow,ghostFloor,point.x,point.y+.035,point.z,false);
    floor.rotation.x = -Math.PI/2;
    rig.root.visible = true;
    rig.root.position.copy(point);
    const rival=frontFighter(1,lane);
    const bearing=rival?Math.atan2(rival.home.x-point.x,rival.home.z-point.z):[.48,.29,-.48][lane];
    rig.root.rotation.set(0,bearing,0);
    rig.pose({t:0,recoil:0,action:'idle',progress:0,charged:false,facing:1,look:0,tilt:0,hand:1,power:.4,style:fightStyle(id).kind});
    ghosts.set(id,{rig,floor});
  }
}

function sync(view, phase, score, planned = null) {
  if(phase!==latest?.phase){
    activeCall=null;
    if(phase?.name==='clash'){
      hideDuelHud();
      cinematic=null;
    }
    // A new decision has no lingering dust or delayed hits from the last.
    if(!phase && latest?.phase)for(const effect of visuals)if(effect.transient)effect.cancelled=true;
  }
  const hasWarden = view.sides[1].board.some(row => row.some(unit => unit.boss));
  latest = { view, phase, score, planned, hasWarden };
  dealLights?.remove();
  dealLights = null;
  // A new match: the pairs seen so far are forgotten and the ending's light goes out.
  if (view.round < seenRound) { meetings.clear(); fought.clear(); faced.clear(); best = null; scars.clear(); for (const key of [...moonMarks.keys()]) liftMoonMark(key); }
  seenRound = view.round;
  if (view.outcome === null && !phase) ending = null;
  if (!renderer || recovery) return;
  clearGhosts();
  time = now();
  const keys = new Set();
  for (const [side,team] of view.sides.entries()) for (const [lane,list] of team.board.entries()) for (const [row,unit] of list.entries()) {
    const key = side + '-' + unit.id;
    keys.add(key);
    if (!pieces.has(key)) {
      const piece = spawn(unit.id,side,!!unit.boss);
      if (phase?.name === 'reveal' && !unit.shade) piece.arriving = time+.02;
      piece.home.copy(terrainSeat(side,lane,row));
      piece.current.copy(piece.home);
      if (piece.rig) piece.rig.root.visible = false;
      pieces.set(key,piece);
    }
    const piece = pieces.get(key);
    // Night Court: she is back, as a shade. The moon she left lifts and she steps out of the mist on her stone.
    if (unit.shade && !piece.unit && moonMarks.has(key)) shadeReturn(piece,liftMoonMark(key)?.ground);
    piece.unit = unit;
    // The loader may have finished during an awakening or Call, or since
    // the last rendered frame. Attach before setting up this phase's shots.
    if (!phase && piece.hit?.fallen && unit.life>0) piece.hit=null;
    if (!piece.rig && hasRig(unit.id) && (phase!==lastPhase || phase?.name!=='clash')) attachRig(piece);
    piece.lane = lane;
    // Keep an already-deployed ally, its shadow and its HUD in the same seat
    // while the player previews the volunteer in front.
    piece.row = side===0 && planned?.some(p=>p.cover && p.lane===lane) ? 1 : row;
    piece.wanted.copy(terrainSeat(side,lane,piece.row));
  }
  // A moon whose queen found no room to return does not wait for ever.
  for (const [key,mark] of moonMarks) if (view.round > mark.round+1) liftMoonMark(key);
  for (const [key,piece] of pieces) if (!keys.has(key)) {
    // Felled by an ability played this round: it stands until that blow is shown (see `fell`).
    if ((phase?.name === 'reveal'||phase?.name === 'awaken') && !reduce.matches && !recovery && piece.unit && (piece.swept ?? phase) === phase
      && phase.events.some(event => event.type === 'ability' && harmful.has(event.kind) && event.side !== piece.side)) { piece.swept = phase; continue; }
    depart(key,piece);
  }

  overlay = [...stage.querySelectorAll('[data-anchor]')].map(element => {
    const [kind,a,b,c] = element.dataset.anchor.split('-');
    const isDrop = kind === 'drop';
    const point = isDrop ? v(0,0,0)
      : kind === 'seat' ? terrainSeat(Number(a),Number(b),Number(c)).add(v(0,.05,a === '0' ? .43 : .37))
      : approachAnchor(Number(a),[-.02,.12,.46][Number(a)]);
    if (kind === 'lane') point.y = terrain.heightAt(point.x,point.z)+.065;
    const clearance = isDrop ? 61 : kind === 'lane' ? 27 : a === '0' ? 79 : 0;
    // Reserve the rear button just like a second creature's plate. Keep it between the front stats
    // and lane name, even on a short screen. Front targets stay pinned to the terrain inlay.
    const rear = isDrop && b === '1';
    return { element, point, clearance, kind, far:kind === 'seat' && a !== '0', dropLane:isDrop ? Number(a) : null, dropRow:isDrop ? Number(b) : null,
      piece:pieces.get(element.dataset.pawn),
      own:kind === 'seat' && a === '0' ? Number(b) : kind === 'lane' || rear ? Number(a) : null,
      foe:kind === 'seat' && a !== '0' ? Number(b) : null, rank:kind === 'lane' ? -1 : rear ? 1 : Number(c) };
  });
  fitPlacementFields();
  stage.dataset.phase = phase?.name ?? 'idle';
  listLegends();
  orbitButton.disabled = Boolean(phase) || view.outcome !== null || !currentPair();
  if (orbitButton.disabled) resetOrbit();
  stage.toggleAttribute('data-plan',Boolean(planned?.length));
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
  if (!renderer || recovery) return;
  const dims = stage.getBoundingClientRect();
  if (!dims.width || !dims.height) return;
  width = dims.width;
  height = dims.height;
  renderer.setSize(width,height,false);
  composer?.setSize(width,height);
  measureAnchors();
  measureDock();
  projectOverlay();
}

function measureDock() {
  if (showingCrossing) { hudBottom=42; dockTop=height-45; return; }
  const panel = handPanel.getBoundingClientRect();
  const top = document.getElementById('rounds')?.getBoundingClientRect().bottom || 65;
  hudBottom = Math.max(50,Math.min(top, height*.22));
  dockTop = panel.left > width * .7 ? height : panel.top;
}

function focusedLane() {
  if (orbit>=0) return currentPair()?.[0].lane;
  if (!cinematic || time>=cinematic.until || reduce.matches) return;
  const duel = currentDuel();
  return duel?.hit.lane;
}

function projectOverlay(lane = focusedLane()) {
  const placed = [];
  for (const entry of overlay) {
    const { element,point,clearance,piece,gutter } = entry;
    // In a duel only the two who fight keep their plates; a supporter behind the camera would be pinned to the screen's edge.
    // They stay alone until the round is counted, so no plate flickers back while the camera pulls away.
    const fighting = currentDuel() ?? (lane === undefined && stage.dataset.phase === 'clash' && !reduce.matches && time>=cinematic?.duels[0]?.start ? cinematic?.duels.at(-1) : null);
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
    const drop = !upright ? (lane === undefined && entry.kind === 'seat' ? Math.min(20,height*.034) : 0) : entry.kind === 'lane' ? tune('label',70) : entry.kind === 'seat' ? (entry.far ? tune('farplate',24) : tune('plate',30)) : 0;
    // Leave the rear legend visible below the front plate when two
    // friendly creatures share a bridge on the portrait board.
    const paired = upright && entry.rank === 0 && entry.own !== null &&
      overlay.some(other => other.own === entry.own && other.rank === 1 && other.half);
    const projected = (1-helper.y)*height*.5+drop-(paired ? 16 : 0);
    const y = clearance && lane===undefined ? Math.min(projected,dockTop-clearance) : projected;
    placed.push({ entry, x, y });
  }
  // An upright phone shows the three lane plaques on one line at the foot of the bridges (design/mobile-ux).
  if (lane === undefined && ((width <= 700 && width < height) || (height <= 540 && innerWidth <= 1024))) {
    // The whole plaque (name, trait and score) stays above the hand on a short screen.
    const floor = dockTop - 43;
    for (const item of placed) {
      if (item.entry.kind === 'lane') {
        item.y = floor;
        item.x = width * (item.entry.own + .5) / 3;
      } else if (item.entry.kind === 'drop' && item.entry.rank === 1) {
        // Keep adjacent rear targets in their own touch columns, including beside the landscape hand.
        const centre = width * (item.entry.own + .5) / 3;
        const travel = Math.max(0,width/6-item.entry.gutter+4);
        item.x = T.MathUtils.clamp(item.x,centre-travel,centre+travel);
      }
    }
  }
  // In the overview your own plates in one lane are stacked from the lane's name upward, so none lies on top of another.
  if (lane === undefined) for (const index of [0,1,2]) {
    const column = placed.filter(item => item.entry.own === index && item.entry.half).sort((a,b) => (a.entry.rank < 0 ? -1 : b.entry.rank < 0 ? 1 : b.entry.rank-a.entry.rank));
    let ceiling = Infinity;
    for (const item of column) {
      if (item.entry.kind === 'drop') {
        const front = column.find(other => other.entry.rank === 0);
        if (front) item.y = Math.max(item.y,front.y+front.entry.half+item.entry.half+6);
      }
      if (item.entry.rank >= 0) item.y = Math.min(item.y,ceiling-item.entry.half-3);
      ceiling = Math.min(ceiling,item.y-item.entry.half-item.entry.overhang);
    }
    // The same for the other side: the plate of the one standing behind is lifted clear of the one in front.
    const far = placed.filter(item => item.entry.foe === index && item.entry.half).sort((a,b) => a.entry.rank-b.entry.rank);
    const target = placed.find(item => item.entry.dropLane === index && item.entry.dropRow === 0);
    let roof = target?.entry.labelRise ? target.y-target.entry.labelRise-5 : Infinity;
    for (const item of far) {
      item.y = Math.min(item.y,roof-item.entry.half-3);
      roof = Math.min(roof,item.y-item.entry.half-item.entry.overhang);
    }
  }
  // The plate is moved by its own left and top, and only when it has moved. Writing the place as an inherited
  // custom property every frame made Safari restyle everything inside every plate and keep the old styles:
  // a phone's page grew 15 MB a second through a battle until iOS closed it.
  for (const { entry,x,y } of placed) {
    const left = x.toFixed(1)+'px', top = y.toFixed(1)+'px', style = entry.element.style;
    if (style.left !== left) style.left = left;
    if (style.top !== top) style.top = top;
  }
}

const tuneQuery = new URLSearchParams(location.search);
const tune = (key,value) => tuneQuery.has(key) ? Number(tuneQuery.get(key)) : value;
let lastCamera = 0;
// Ashbridge's answering knock. The very same rig stands on its real seat.
// The camera frames the space between the controls (including safe areas),
// rather than assuming a particular phone height or landscape orientation.
let greeting;
function greet(id, frameElement) {
  greeting?.observer.disconnect();
  greeting = null;
  if (!frameElement || !['ombi','mossum','rillik'].includes(id)) return;
  const shot = greeting = {id,element:frameElement,needsFit:true};
  shot.observer=new ResizeObserver(()=>{shot.needsFit=true;});
  shot.observer.observe(frameElement);
  shot.observer.observe(stage);
  warmCompanion(id)?.catch(()=>{});
}
function meetCompanion() {
  const shot=greeting;
  if (!shot.element.isConnected) { greet(null); return; }
  const piece=pieces.get('0-'+shot.id);
  if (!piece?.rig || shot.id!==shot.element.dataset.starterId) { shot.piece=null; return; }
  if (shot.needsFit) {
    const bounds=stage.getBoundingClientRect(), box=shot.element.getBoundingClientRect();
    if (!box.height || !bounds.height) return;
    shot.cy=(box.top-bounds.top+box.height*.52)/bounds.height;
    shot.cx=(box.left-bounds.left+box.width*.5)/bounds.width;
    shot.room= Math.min(box.height*.79,box.width*.69)/bounds.height;
    shot.needsFit=false;
    shot.piece=null;
  }
  if (shot.piece!==piece) {
    shot.piece=piece;
    piece.heading=.15;
    applyRig(piece,piece.home,'idle',0,1,.15);
    const size=new T.Box3().setFromObject(piece.rig.root);
    shot.body=Math.max(.56,size.max.y-piece.home.y);
    shot.start=realNow();
    shot.sounded=false;
  }
  const p=reduce.matches?1:clamp((realNow()-shot.start)/1.28);
  const reach=3.56+.86*shot.body+.48*(1-smooth(p));
  const yaw=.07-.21*(1-smooth(p));
  const target=center.copy(piece.home);
  target.y+=.49*shot.body;
  camera.position.copy(target).add(v(Math.sin(yaw)*reach,.61+reach*.158,Math.cos(yaw)*reach));
  camera.lookAt(target);
  camera.fov=T.MathUtils.radToDeg(2*Math.atan(shot.body/(2*camera.position.distanceTo(target)*Math.max(.06,shot.room))));
  camera.setViewOffset(width,height,(.5-shot.cx)*width,(.5-shot.cy)*height,width,height);
  shot.progress=p;
}
function knockBack(piece) {
  const shot=greeting, p=shot.progress;
  const bounce=(a,b)=>Math.sin(Math.PI*clamp((p-a)/(b-a)));
  const listen=bounce(.02,.34),land=bounce(.60,.78);
  let leap=0, bow=.11*listen, roll=0, yaw=.16;
  if (piece.id==='ombi') {
    // A small crouch, a spring and a curious second step.
    leap=.17*bounce(.3,.61)+.055*bounce(.72,.89);
    bow+=.14*land-.16*bounce(.29,.50);
    yaw+=.30*listen-.25*bounce(.34,.88);
  } else if (piece.id==='mossum') {
    // Lean on the staff, then answer with the end of it.
    yaw+=.43*bounce(.13,.74);
    roll=-.068*bounce(.22,.77);
    bow+=.15*land-.10*bounce(.36,.58);
  } else {
    // Rillik skates in a crescent, turning to face the player.
    yaw-=.89*bounce(.12,.77);
    roll=.15*bounce(.25,.68)-.09*bounce(.60,.88);
    leap=.094*bounce(.31,.61);
  }
  applyRig(piece,piece.home,'idle',0,1,yaw,leap,bow,roll);
  if (!shot.sounded && p>=.60 && !reduce.matches) {
    shot.sounded=true;
    const origin=piece.home.clone().add(v(0,.034,.18)), hue=unitColor(piece.id);
    ripple(origin,hue,1.63,.67);
    if (piece.id==='ombi') sparks(origin,hue,21,.89,.73);
    if (piece.id==='mossum') leafBurst(origin,.64);
    if (piece.id==='rillik') motes(origin,hue,21,.73,{spread:.55,rise:1.55,gravity:1.8,size:.062});
    if (!shot.element.closest('[inert]')) window.Animyth.soundscape?.storyCue?.(
      {ombi:'cinder',mossum:'timber',rillik:'drop'}[piece.id]);
  }
}


// How each of the four places differs from the plain view of a duel: [turn, height, distance, width of the frame].
const duelShots = {
  low:[.05,.81,.96,1], follow:[.10,1,1,.95], wide:[.17,1.04,1.05,1.12], shoulder:[-.30,.92,.95,.97],
};
let filmed = null, dusk = 0;
// Where the replay is seen from: the first new angle with nothing at all between the camera and the two of them. Rays are
// cast against the arena as it is built, rock and arches included. This happens once, before the replay begins.
const seeing = new T.Raycaster();
function clearView(duel,usual,[yaw,rise,reach]) {
  const solid = [], home = duel.side;
  scene.traverseVisible(object => { if (object.isMesh && !object.isSkinnedMesh && !object.material.transparent && object.material.depthWrite !== false) solid.push(object); });
  const own = new Set(); for (const piece of pieces.values()) piece.rig?.root.traverse(object => own.add(object));
  const walls = solid.filter(object => !own.has(object)), lens = v(0,0,0), mark = v(0,0,0), way = v(0,0,0);
  const across = v(0,0,0);
  for (const [side,turn,lift,near] of [[-1,yaw,rise*.9,reach],[-1,yaw*.7,rise*1.15,reach],[1,yaw*.52,rise*.82,reach*.92],[1,yaw*1.42,rise*.95,reach*.95],[-1,yaw*.45,rise*1.45,reach],[1,yaw*.6,rise*1.3,reach]]) {
    lens.set(duel.middle.x+home*side*Math.sin(turn)*near,duel.middle.y+lift,duel.middle.z+Math.cos(turn)*near);
    across.set(Math.cos(turn),0,-home*side*Math.sin(turn));
    const open = duel.pieces.every(piece => [piece.stance.mark,duel.middle].every(spot => [.25,.7,1.3].every(up => [-.45,.45].every(aside => {
      mark.copy(spot).addScaledVector(across,aside); mark.y = duel.middle.y+up;
      way.copy(mark).sub(lens); const far = way.length();
      seeing.set(lens,way.normalize()); seeing.near = 0; seeing.far = far-.35;
      return !seeing.intersectObjects(walls,false).length;
    }))));
    if (open) { duel.side = home*side; return { yaw:turn, rise:lift, reach:near, wide:false }; }
  }
  return usual;
}
function viewCamera() {
  const aspect = width/height;
  const narrow = width < 900 || aspect < .85;
  const observed = orbit<0 ? null : currentPair();
  const duel = currentDuel();
  const focusNow = !reduce.matches && cinematic && cinematic.until>time && (cinematic.phase!=='clash' || duel);
  const close = observed || duel;
  const duelists = !observed && duel ? duel.pieces : [];
  const bridgeDuel = duel?.hit.lane===1;
  const age = focusNow ? time-(duel?.start ?? cinematic.began) : 0;
  const lane = observed ? observed[0].lane : duel?.hit.lane ?? cinematic?.lane;
  const target = focusNow ? 1 : 0;
  // Easing is written per 60th of a second and scaled by real frame time, so a slow device keeps up with the action.
  const cameraNow = realNow(), frames = T.MathUtils.clamp((cameraNow-lastCamera)*60,.25,12);
  lastCamera = cameraNow;
  const perFrame = reduce.matches ? 1 : duel ? .145 : narrow ? .13 : .092;
  // From one duel to the next the camera cuts. Travelling there would show an empty bridge first.
  const cutting = Boolean(duel && filmed && duel !== filmed && cinematic?.duels.includes(filmed));
  filmed = duel;
  if (cutting) trauma *= .3;
  const response = cutting ? 1 : 1-Math.pow(1-perFrame,frames);
  // The match is over: the camera leans in on the board and drifts slowly round it. The last round opens with a sweep.
  const endAge = ending ? realNow()-ending.real : 0;
  const endK = ending && !reduce.matches && !observed && !duel ? smooth(endAge/1.8) : 0;
  const sweepK = sweepAt && !reduce.matches && !observed && !duel ? Math.sin(Math.PI*clamp((realNow()-sweepAt)/2.4)) : 0;
  shot += ((observed ? 1 : Math.max(target,.5*endK))-shot)*response;
  if (duel) announceClash(duel.hit);
  // When one of them is left standing, the camera goes to it for its moment.
  const gladOne = duelists.find(piece => piece.cheer && !piece.hit?.fallen && time >= piece.cheer-.2) ?? null;
  // Leave the falling legend and its last hit in the narrow portrait frame.
  // First the one that goes down has its moment, whole and in frame.
  const mourned = gladOne && duelists.some(piece => piece !== gladOne && piece.hit?.fallen) ? .28 : 0;
  const gladness = gladOne ? smooth((time-gladOne.cheer+.2-mourned)/.5)*(aspect < .85 ? .65 : mourned ? .85 : 1) : 0;
  // The duel is watched from one place: behind and beside your own legend, looking down the bridge at its opponent.
  const duelTarget = duelists.length === 2 && duel.middle ? duel.middle.clone() : null;
  // A single continuous camera move. Follow the midpoint of the fighters
  // leading into contact, then give the defender space to recover.
  let approach=0;
  if(duelTarget && focusNow && !duel.plan.brief && rush===1){
    for(const side of duel.plan.order){
      const beat=duel.plan.beats[side];
      const dt=age-duel.plan.starts[side]-(beat.windUp+beat.travel)*authored;
      approach=Math.max(approach,smooth((dt+.65)/.64)*(1-smooth((dt-.075)/.6)));
    }
    const a=duelists[0].current,b=duelists[1].current;
    if(a&&b){
      const trail=duel.plan.shot==='follow' ? .92 : .66;
      duelTarget.x+=((a.x+b.x)*.5-duelTarget.x)*approach*trail;
      duelTarget.z+=((a.z+b.z)*.5-duelTarget.z)*approach*trail;
    }
  }
  // A real carry gets the reserve into the frame for the second arc.
  // If both sides have surplus, hold the midpoint and open up both ends.
  const carryAge=duel?.surplus ? time-duel.surplus.at : 0;
  const carry=duelTarget && duel.surplus ? smooth((carryAge-.045)/.33)*(1-smooth((carryAge-.82)/.45)) : 0;
  const both=duel?.surplus?.targets.length===2;
  if(carry && !both)duelTarget.lerp(duel.surplus.targets[0].home,.34*carry).setY(duel.middle.y);
  if (duelTarget && gladOne) duelTarget.lerp(gladOne.current,.92*gladness*(1-carry)).setY(duel.middle.y);
  // The ones that matter open on a face: the legend with the most to lose, before the two of them share the frame.
  const hero = duelTarget && duel.plan.hero !== undefined && rush === 1 ? duelists[duel.plan.hero] : null;
  const opening = hero ? 1-smooth((age-.24*authored)/(.34*authored)) : 0;
  if (opening) duelTarget.lerp(hero.current,.8*opening).setY(duel.middle.y);
  const walkedIn = duelTarget ? smooth((time-duel.start)/((duel.plan.walk ?? stepIn)*1.15)) : 1;
  const focusX = duelTarget?.x ?? (observed || focusNow ? laneCenters[lane]*(narrow ? .99 : .94) : 0);
  focus += (focusX-focus)*response;
  const upright = narrow && aspect < .85;
  // A wide screen sees the two more from the side, an upright one more from behind: either way both fit, as large as they can.
  const wideScreen = clamp((aspect-1)/.8);
  let duelYaw = tune('dyaw',upright ? .54 : .81+.32*wideScreen);
  // Big bodies need a wider frame and a camera that stands further back.
  const bulk = duelTarget ? Math.max(1,...duelists.map(piece => piece.rig?.bulk ?? 1)) : 1;
  // Clear the bridge rails and the front rank on the neighbouring bridge.
  const rise = terrain.place === 'tide' ? 5.95 : upright ? 5.12 : terrain.place === 'veil' ? 5.1 : 3.85;
  let duelRise = tune('drise',rise)*(.75+.25*bulk), duelReach = tune('dreach',upright ? 7.7 : 7.6)*(.75+.25*bulk);
  const [turned,lifted,back,framed] = duelTarget ? duelShots[duel.plan.shot] ?? duelShots.follow : duelShots.follow;
  // On the outer bridges the railing stands close to the camera, so the low view must clear it.
  const raised = duelTarget && Math.abs(duel.middle.x) > .5 ? Math.max(.9,lifted) : lifted;
  if(duelTarget){
    // On an upright phone the board is seen steeply from behind, so the camera has less room to come round.
    duelYaw+=turned*(upright ? .45 : 1); duelRise*=upright ? 1+(raised-1)*.5 : raised; duelReach*=back;
    if(duel.survey!==terrain.survey || duel.aspect!==aspect){
      const other=[];
      for(const piece of pieces.values()) {
        if(duelists.includes(piece))continue;
        const {x,y,z}=piece.wanted;
        other.push({x,y:y+(piece.rig?.anatomy?.height??1.26),z,r:.46*(piece.rig?.bulk??1)});
      }
      duel.view=duelView(duel,upright,duelYaw,duelRise,duelReach,terrain,other);
      if(duel.reverse)duel.view=clearView(duel,duel.view,[duelYaw,duelRise,duelReach]);
      duel.aspect=aspect;
      duel.survey=terrain.survey;
    }
    ({yaw:duelYaw,rise:duelRise,reach:duelReach}=duel.view);
  }
  const sweep = close && !observed ? smooth(age/(duel?.length ?? 2.62)) : 0;
  const shotYaw = observed ? orbitYaw
    : duelTarget ? duelYaw*duel.side
    : close ? (bridgeDuel ? -1.39-.16*sweep : lane===2 ? -1.01-.32*sweep : .80+.69*sweep)
    : focusNow && cinematic.phase==='clash' ? (lane === 2 ? -.53 : .58)
    : focusNow ? bridgeSide(lane)*.56 : (upright && width <= 700 ? tune('oyaw',.028) : overviewYaw)+endK*(.24+.028*Math.min(14,endAge))+sweepK*.42;
  yaw += Math.atan2(Math.sin(shotYaw-yaw),Math.cos(shotYaw-yaw))*response;
  const realT = realNow(), shakeStep = Math.min(.1,realT-lastShake);
  lastShake = realT;
  trauma = Math.max(0,trauma-shakeStep*1.7);
  punch = Math.max(0,punch-shakeStep*3.4);
  const tremor = reduce.matches ? 0 : trauma*trauma*(duel ? .28:1);
  aim += ((observed ? .02 : duelTarget?.z ?? (focusNow ? cinematic.depth : (narrow ? (aspect < .85 ? (width <= 700 ? tune('z',-.45) : .6) : .60) : arenaOverview.lookDepth)*(1-.4*endK)+seat(0,1,0).z*.4*endK))-aim)*response;
  // On tablet-shaped screens the hand covers more of the lower board, so the overview steps back until the whole field sits between the scoreboard and the hand.
  const squarish = narrow ? 0 : clamp((1.72-aspect)/.36);
  // An upright phone looks straight up the three bridges, close enough that they fill the width (see design/mobile-ux).
  const sideDock = innerWidth > innerHeight && height <= 540 && innerWidth <= 1024;
  const overview = sideDock ? Math.max(15.8,aspect*11.8) : (narrow ? (aspect < .85 ? (width <= 700 ? tune('w',13.68) : 15.1) : 13.45) : aspect > 2.05 ? 16.3 : arenaOverview.fieldWidth)*(1+.30*squarish);
  const push = 0;
  const separation = duelTarget ? duelists[0].current.clone().sub(duelists[1].current) : null;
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
  const duelWidth = duelTarget ? (duel.view.wide ? overview : Math.max(tune('dw',upright ? 3.29 : 4.12),tune('dh',upright ? 2.82 : 3.74-.55*wideScreen)*aspect)*(.64+.36*bulk)*framed*(1-.30*opening)*(1+.4*(1-walkedIn)*(1-opening))*(1-.32*gladness-tune('dpush',.17)/bulk*approach)*(1+carry*(both ? 1.19:.64))) : 0;
  const cut = duelTarget ? duelWidth : close ? combatWidth : (narrow ? 6.70 : 8.00);
  // Tall Wardens need room above their ears on wide screens. Fade the correction out for
  // close-ups and as the Warden leaves, keeping the plates projected by the same camera.
  wardenFraming += ((latest?.hasWarden ? 1 : 0) - wardenFraming) * response;
  const room = narrow && !sideDock ? 0 : wardenFraming * (1-shot);
  const extraWidth = sideDock ? .035 : Math.max(0, aspect * 9.35 / overview - 1);
  const viewWidth = (overview - shot*(overview-cut))*(1-(duel ? .017:.055)*punch*punch)*(1-.1*sweepK)*(1+room*extraWidth);
  const viewHeight = viewWidth/aspect;
  const sway = reduce.matches || duel ? 0 : Math.sin((time-clockStart)*.29)*.09;
  const atX = focus;
  const atZ = aim;
  // Upright phones look down on the board more steeply so it fills the open part of the screen; close-ups come back down to eye level.
  const overviewHeight = narrow ? (aspect < .85 ? tune('h',14.2) : 9.75) : arenaOverview.elevation;
  const closeHeight = (narrow ? 9.75 : arenaOverview.elevation)-(close ? (narrow ? 5.15+push*.48 : 2.08+push*1.0) : (narrow ? 3.45 : 1.98));
  const cameraHeight = overviewHeight+shot*((duelTarget ? duelTarget.y+duelRise : closeHeight)-overviewHeight);
  const cameraDistance = duelTarget ? duelReach+(1-shot)*(arenaOverview.distance-duelReach) : bridgeDuel ? 6.12+(1-shot)*5.68 : arenaOverview.distance;
  camera.position.set(atX + Math.sin(yaw)*cameraDistance + sway+(Math.sin(realT*61)+Math.sin(realT*97.3+1.3))*.05*tremor,
    cameraHeight+(bridgeDuel && !duelTarget ? .35*shot : 0)+(Math.sin(realT*73+2.1)+Math.sin(realT*113.7))*.055*tremor,atZ + Math.cos(yaw)*cameraDistance);
  center.set(atX,duelTarget ? (narrow ? .58 : arenaOverview.lookHeight)*(1-shot)+shot*(duelTarget.y+tune('dlook',.9)) : (narrow ? .58 : arenaOverview.lookHeight)+shot*.48,atZ);
  camera.aspect = aspect;
  camera.fov = T.MathUtils.radToDeg(2*Math.atan(viewHeight/(2*camera.position.distanceTo(center))));
  camera.lookAt(center);
  // A mild lens shift uses the reference's composition at the overview angle.
  const overviewShift = narrow ? 0 : 1-shot;
  // Upright phones: the hand covers the lower part of the screen, so the board is lifted into the open part above it.
  const lift = sideDock ? -.065*(1-shot) : narrow && aspect < .85 ? tune('lift',Math.max(.018,(height-dockTop-hudBottom)/height*.48))*(1-shot) : 0;
  camera.setViewOffset(width,height,width*arenaOverview.shiftX*overviewShift,height*(arenaOverview.shiftY*overviewShift+lift-room*(sideDock ? .012 : .031)),width,height);
  if (greeting) meetCompanion();
  camera.updateMatrixWorld();
  const keyDirection = yaw+.4;
  const mark = center.x;
  portraitKey.position.set(mark+Math.sin(keyDirection)*3.7,3.8,center.z+Math.cos(keyDirection)*4.4);
  portraitKey.target.position.set(mark,.93,center.z+.18);
  // Light coral and pale legends lose their silhouettes when impact light
  // stacks with the close-up key. Ease both adjustments with the camera.
  const reef = terrain.place === 'tide';
  const pale = ['grove','lumen','veil','bastion'].includes(terrain.place);
  portraitKey.intensity = 24+(pale||reef ? 16 : 31)*shot;
  portraitRim.position.set(mark-Math.sin(keyDirection)*3.3,3.4,center.z-Math.cos(keyDirection)*3.4);
  portraitRim.target.position.set(mark,1.12,center.z-.28);
  portraitRim.intensity = 8+29*shot;
  if (greeting?.piece) {
    portraitKey.intensity=53;
    portraitRim.intensity=32;
  }
  const awayFromSun = clamp(.5-.5*(Math.sin(yaw)*-.863+Math.cos(yaw)*.505));
  shotFill.position.set(center.x+Math.sin(yaw)*8,6.5,center.z+Math.cos(yaw)*8);
  shotFill.target.position.copy(center);
  shotFill.intensity = shot*tune('fill',1.6)*awayFromSun;
  // The ending's light: warm and golden on a win, soft dusk on a loss, a gentle glow on a draw.
  const warmth = ending && !reduce.matches ? smooth(endAge/.9) : 0;
  shotFill.color.setHex(0xffe9cf);
  if (warmth) {
    const win = ending.outcome === 1, loss = ending.outcome === -1;
    portraitKey.intensity += warmth*(win ? 46 : loss ? 14 : 26);
    shotFill.color.lerp(endingTint.setHex(win ? 0xffc27a : loss ? 0xe3d3ff : 0xffe0a8),warmth);
    shotFill.intensity += warmth*(win ? 1.7 : loss ? .8 : 1.1);
  }
  const dim = reef ? .29 : !duel ? 0 : pale ? .20 : .09;
  // The last round is fought in failing light, unless it is already settled.
  const table = latest?.phase?.table, late = table?.final && !table.settled && latest.phase.name === 'clash' ? 1 : 0;
  dusk += (late-dusk)*Math.min(1,response);
  portraitRim.intensity *= 1+.35*dusk;
  renderer.toneMappingExposure = (1.28-.12*dusk-dim*shot+warmth*(ending?.outcome === 1 ? .14 : ending?.outcome === -1 ? -.05 : .06))*(places[terrain.place]?.expose ?? 1);
}

function animate(timestamp) {
  frame = requestAnimationFrame(animate);
  draw(timestamp);
}
function draw(timestamp) {
  // The world globe covers the whole screen while it is open; drawing the arena under it would only cost frames.
  if (!renderer || (document.hidden && !driven) || (!showingCrossing && document.body.classList.contains('world-open'))) return;
  if (!showingCrossing && !driven && !latest?.phase && document.querySelector(handheld ? 'dialog[open]' : '.rival-portrait[open],.sanctuary[open]')) return;
  if (checkOnReturn) {
    checkOnReturn = false;
    if (renderer.getContext().isContextLost()) loseDisplay();
  }
  if (recovery) {
    if (!document.hidden && timestamp >= recovery.at) recoverDisplay(timestamp);
    return;
  }
  drawBoard(timestamp);
}
// Read both posed skeletons before resolving either attack, so contact,
// the life change and its sound land in the same frame on both clients.
const contacts=[];
const lensFrustum=new T.Frustum(),lensMatrix=new T.Matrix4(), bounds=new T.Sphere();
// Skinned meshes disable automatic culling because their bind-pose bounds
// are unreliable. Cull only distant spectators, never either of the fronts.
function spectatorVisible(piece) {
  bounds.center.copy(piece.current);
  bounds.center.y+=.74;
  bounds.radius=1.48*(piece.rig?.bulk ?? 1)*(piece.warden ? wardenStature:1);
  return lensFrustum.intersectsSphere(bounds);
}
reduce.addEventListener?.('change',()=>{
  if(!reduce.matches)return;
  cinematic=null;
  hideDuelHud();
  trauma=punch=slowUntil=dimUntil=0;
  delete stage.dataset.shot;
  delete stage.dataset.awakening;
  phaseLabel('');
  for(const item of visuals)if(item.transient)item.cancelled=true;
  if(latest?.phase?.name==='clash')for(const hit of latest.phase.events)for(const side of [0,1])impactUi(hit,side);
});
function drawBoard(timestamp) {
  pace(timestamp);
  lastFrame = timestamp;
  time = now();
  glare = currentDuel()?.glare ?? 1;
  if (dimUntil && realNow() > dimUntil) { dimUntil = 0; delete stage.dataset.awakening; }
  viewCamera();
  updateDuelHud();
  const lane = focusedLane(), duel=currentDuel();
  if(duel)lensFrustum.setFromProjectionMatrix(lensMatrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
  for (const piece of pieces.values()) {
    if (greeting?.piece===piece) knockBack(piece);
    else updatePiece(piece);
    if(piece.rig?.detail){
      const featured=duel ? duel.pieces.includes(piece) : (orbit>=0 && lane===piece.lane) ||
        piece.motion?.type==='wake' || piece.answer || (piece.warden && piece.row===0);
      piece.rig.detail(featured,greeting?.piece===piece);
    }
    const visible = lane===undefined || (duel ? duel.pieces.includes(piece) || spectatorVisible(piece) : piece.lane===lane);
    if (!visible) {
      if (piece.rig) piece.rig.root.visible = false;
      piece.contact.visible = false;
      if (piece.seal) piece.seal.visible = false;
    }
  }
  for (const contact of contacts)contact();
  contacts.length=0;
  directDuel(duel);
  for (const {rig,floor} of ghosts.values()) {
    rig.detail?.(false);
    rig.root.visible = floor.visible = lane === undefined;
    rig.root.scale.setScalar(rig.scale * .96 * overviewStature());
  }
  for (let index = visuals.length-1; index>=0; index--) {
    const item = visuals[index];
    const p = item.cancelled ? 1 : clamp((time-item.start)/item.duration);
    if(!item.cancelled)item.render(p);
    if (p>=1) {
      visuals.splice(index,1);
      item.clear();
    }
  }

  const view = latest?.view;
  const round = clamp(((view?.round??1)-1)/Math.max(1,(view?.rounds??6)-1));
  const aimed = Animyth.placement?.aimedLane() ?? null;
  dropFields.update(time,reduce.matches,aimed);
  const active = activeCall;
  const planned = stage.dataset.callLane;
  // A placement has its own gold outline. Reserve the full bridge rails for Calls.
  // The bridge that settles the match glows while it is fought over.
  const settling = duel?.plan.stakes === 'deciding' ? duel.hit.lane : undefined;
  const route = active?.lane ?? settling ?? (planned !== undefined && !dropFields.active ? Number(planned) : undefined);
  terrain.guide(route,settling !== undefined && !active ? 0xffc76f : callHues[active?.kind ?? stage.dataset.callKind] ?? 0xffc76f,reduce.matches?0:time*3.1,settling !== undefined && !active ? .26+.06*Math.sin(time*4) : 1);
  terrain.update(time-clockStart,reduce.matches,round,shot,lite);
  scars.update(reduce.matches ? 1 : 1/60);
  projectOverlay(lane);
  renderer.info.reset();
  if (!composer || width < 790 || reduce.matches) renderer.render(scene,camera);
  else composer.render();
  reel?.draw?.();
  if (!stage.dataset.live) stage.dataset.live = '1';
  if (greeting?.piece && greeting.id===greeting.element.dataset.starterId && !greeting.element.hasAttribute('data-alive')) greeting.element.setAttribute('data-alive','');
}

// A suspended browser can deliver the loss event hours before it lets us draw again.
// Run recovery in the existing frame loop, only when the battle is on screen.
let checkOnReturn = false, restoreExtension;
function wakeDisplay() {
  if (document.hidden) return;
  checkOnReturn = true;
  lastFrame = 0;
  if (recovery?.at === Infinity) { recovery.rebuilds = 0; recovery.at = 0; }
}
function loseDisplay(event) {
  event?.preventDefault();
  if (recovery) return;
  recovery = { at:0, step:'native', rebuilds:0 };
  // Keep the DOM board playable, even during a close-up or a rotation.
  for (const node of stage.querySelectorAll('[data-off-camera]')) node.removeAttribute('data-off-camera');
  stage.classList.remove('cinematic');
  delete stage.dataset.renderer;
  stage.dataset.live = '1';
  document.body.classList.add('arena-offline');
  orbitButton.disabled = true;
  resetOrbit();
  status.textContent = t('flatBoard');
  // Three registers GPU cleanup on each geometry, including the temporary
  // seals shown while a creature loads. Detach these bindings while this
  // context is lost, before a later disposal can delete buffers in a new
  // context. BufferGeometry.dispose() leaves the CPU vertex data intact.
  const geometries = new Set();
  scene.traverse(object => {
    if (object.geometry) geometries.add(object.geometry);
  });
  for (const geometry of geometries) geometry.dispose();
}
function displayRestored() {
  // Three has reset its GL state. Wait for a visible frame before re-uploading textures.
  if (recovery) { recovery.at = 0; recovery.step = 'native'; }
}
function disposeDisplay(device,effects) {
  for (const pass of effects?.passes ?? []) pass.dispose();
  effects?.dispose();
  device.dispose();
}
function installDisplay(target) {
  const next = makeDisplay(target);
  if (next.renderer.getContext().isContextLost()) {
    disposeDisplay(next.renderer,next.composer);
    throw Error('Graphics context unavailable');
  }
  if (target !== canvas) {
    canvas.removeEventListener('webglcontextlost',loseDisplay);
    canvas.removeEventListener('webglcontextrestored',displayRestored);
    canvas.replaceWith(target);
    disposeDisplay(renderer,composer);
    canvas = target;
  }
  ({ renderer, composer } = next);
  // The extension cannot be looked up once the context has been lost.
  restoreExtension = renderer.getContext().getExtension('WEBGL_lose_context');
  canvas.addEventListener('webglcontextlost',loseDisplay);
  canvas.addEventListener('webglcontextrestored',displayRestored);
}
function recoverDisplay(timestamp) {
  const job = recovery;
  const lost = renderer.getContext().isContextLost();
  if (lost && job.step === 'native') {
    job.step = 'request';
    job.at = timestamp + 350;
    return;
  }
  if (lost && job.step === 'request' && restoreExtension) {
    job.step = 'replace';
    job.at = timestamp + 1500;
    try { restoreExtension.restoreContext(); } catch { /* replace a stuck canvas below */ }
    return;
  }
  try {
    if (lost || job.step === 'replace') {
      // Reuse the terrain, models and camera. Keep the old display available
      // for a late native restoration if the browser refuses a new context.
      job.rebuilds++;
      const target = canvas.cloneNode(false);
      target.width = target.height = 1;
      installDisplay(target);
    }
    recovery = null;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFSoftShadowMap;
    lastFrame = 0;
    resize();
    // The fallback board remains playable. Use its latest plan without replaying
    // an attack, scoring again or creating a second animation loop.
    if (latest) {
      lastPhase = latest.phase;
      sync(latest.view,latest.phase,latest.score,latest.planned);
    }
    drawBoard(timestamp);
    if (!renderer.info.render.triangles || renderer.getContext().isContextLost()) throw Error('No arena frame');
  } catch (error) {
    // Limit allocations during memory pressure. A fresh foreground event or
    // a late native restoration can unlock another attempt.
    recovery = job;
    job.step = 'replace';
    job.at = job.rebuilds >= 2 ? Infinity : timestamp + (job.rebuilds ? 4000 : 350);
    console.warn('Arena display unavailable. Keeping the current battle.',error);
    return;
  }
  document.body.classList.remove('arena-offline');
  stage.dataset.renderer = 'ready';
  measureAnchors();
  measureDock();
  projectOverlay();
  status.textContent = t('frontFight');
  if (window.Animyth.bodies) void window.Animyth.arena.warm(window.Animyth.bodies);
}

function makeDisplay(target) {
  const renderer = new T.WebGLRenderer({ canvas: target, antialias: true, alpha: false, powerPreference: 'high-performance' });
  let composer;
  try {
    renderer.setPixelRatio(sharpness);
    renderer.localClippingEnabled = true;
    renderer.info.autoReset = false;
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;
    renderer.shadowMap.enabled = true;
    packedPictures(renderer);
    if (greeting) warmCompanion(greeting.id)?.catch(()=>{});
    renderer.shadowMap.type = T.PCFSoftShadowMap;
    // The picture goes through the glow pass, where the canvas's own edge smoothing does not reach. The pass draws
    // into a multisampled target instead, so every edge of a creature is smoothed before the glow is added.
    // Handhelds render directly, including after rotating to landscape.
    // Avoid allocating multisampled HDR buffers or a bloom chain on those devices.
    if (!handheld) {
      const samples = Math.min(4,renderer.capabilities.maxSamples ?? 0);
      composer = new EffectComposer(renderer,new T.WebGLRenderTarget(1,1,{ type: T.HalfFloatType, samples }));
      composer.setPixelRatio(sharpness);
      composer.addPass(new RenderPass(scene,camera));
      composer.addPass(new UnrealBloomPass(new T.Vector2(320,180),.23,.46,.96));
      composer.addPass(new OutputPass());
    }
    return { renderer, composer };
  } catch (error) {
    disposeDisplay(renderer,composer);
    throw error;
  }
}

async function initializeArena() {
  try {
    // Only the board is needed for the first picture. Creatures are fetched for the battle that is set up (see warm).
    const source = await loadTripoTerrain();
    installDisplay(canvas);
    stage.dataset.sharpness = sharpness.toFixed(2);
    terrain = buildMatchTerrain(scene,glow,source,fitPlacementFields);
    terrain.setPlace(wantedPlace ?? window.Animyth.place ?? 'ember');
    boardUp();
    // The first battle was set up before this script arrived; fetch its hands now.
    if (window.Animyth.bodies) setTimeout(() => void window.Animyth.arena.warm(window.Animyth.bodies),0);
    document.body.classList.remove('arena-offline');
    document.body.classList.add('battle-live');
    stage.dataset.renderer = 'ready';
    document.addEventListener('visibilitychange',wakeDisplay);
    document.addEventListener('resume',wakeDisplay);
    window.addEventListener('pageshow',wakeDisplay);
    window.addEventListener('focus',wakeDisplay);
    new ResizeObserver(resize).observe(stage);
    new ResizeObserver(measureDock).observe(handPanel);
    resize();
    if (latest) sync(latest.view,latest.phase,latest.score,latest.planned);
    try {
      // Every effect is shown once far under the board and its shaders built now, so none is built in the middle of a fight.
      const deep = v(0,-60,0), deeper = v(1.5,-60,0);
      vfx.warm(deep); signatureStage.warm(deep); scars.warm();
      ripple(deep,0xffffff,1,.1); flash(deep,0xffffff,1,.1); sparks(deep,0xffffff,4,1,.1); burst(deep,0xffffff,1,.1); streaks(deep,0xffffff,4,1,.1);
      motes(deep,0xffffff,4,.1); pillar(deep,0xffffff,.1); energyRibbon(deep,deeper,0xffffff,.2,.04,.1); slash(deep,0xffffff,1,0,.1); shockRing(deep,0xffffff,1,.1);
      gather(deep,0xffffff,.1); projectile(deep,deeper,0xffffff,.1,{ rock:true }); spikes(deep,'grove',.1); scatterStone(deep); leafBurst(deep,.5); trace(deep,deeper,0xffffff);
      renderer.compile(scene,camera);
    } catch(error) { console.warn('Effects could not be prepared ahead.',error); }
    if (handheld) await source.ready;
    frame = requestAnimationFrame(animate);
  } catch(error) {
    boardUp();
    renderer?.dispose();
    renderer = undefined;
    if (handheld) document.body.classList.add('battle-live','arena-offline');
    if (frame) cancelAnimationFrame(frame);
    status.textContent = t('flatBoard');
    console.warn('The 3D arena could not start.',error);
  }
}
// ── Pacing & drama ──────────────────────────────────────────────────────────────────────────────────────────────
// Two low beats under a survivor. The light stays at the fighter's feet,
// never over the last heart and never on an overkill or a simultaneous KO.
function lastStandLight(piece, hit) {
  if (reduce.matches || rush !== 1 || !piece.stance || !heldAtOne(hit,piece.side)) return;
  const ground = piece.current.clone();
  ground.y = terrain.heightAt(ground.x,ground.z);
  const guard = hit.guarded?.[piece.side];
  const epoch = latest.phase;
  window.Animyth.soundscape?.lastHeart?.({ lane:piece.lane, guard:Boolean(guard) });
  ripple(ground,guard ? 0xffcb71 : 0xf45339,.85,.39);
  after(.22,() => {
    if (latest?.phase === epoch && !reduce.matches && rush === 1) ripple(ground,guard ? 0xffe6a3 : 0xff9a64,1.14,.46);
  });
}

// The duel worth seeing twice: what was at stake first, then who fell and how hard the blows were. A later one wins a tie.
function rememberBest(duel,phase) {
  const { hit, plan } = duel;
  if (duel.pieces.length !== 2 || plan.brief || !plan.order.length) return;
  const grand = hit.ids.filter(id => cards[id].rarity === 'legendary').length;
  const weight = ['small','normal','big','deciding'].indexOf(plan.stakes)*10+hit.fallen.filter(Boolean).length*6+grand*4
    +[0,1].filter(side => heldAtOne(hit,side)).length*5+Math.min(8,hit.damage[0]+hit.damage[1])*.6+(hit.greeting ? 3 : 0);
  if (best && weight < best.weight) return;
  best = { weight, hit:structuredClone(hit), view:structuredClone(latest.view), decision:phase.decision && structuredClone(phase.decision), table:phase.table && structuredClone(phase.table),
    story:plan.story, shot:plan.shot, round:latest.view.round, scars:scars.keep() };
}
// Films the replay straight from the picture as it is drawn, with the names of the two and the game's own under it. The
// file is made on the device and goes nowhere.
function record(title) {
  const kinds = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/mp4','video/webm;codecs=vp9,opus','video/webm'];
  const type = globalThis.MediaRecorder && HTMLCanvasElement.prototype.captureStream ? kinds.find(kind => MediaRecorder.isTypeSupported(kind)) : null;
  if (!type) return null;
  const film = document.createElement('canvas'), pen = film.getContext('2d',{ alpha:false });
  const scale = Math.min(1,(handheld ? 720 : 1280)/Math.max(canvas.width,canvas.height)*(canvas.height > canvas.width ? 1.4 : 1));
  film.width = Math.round(canvas.width*scale/2)*2; film.height = Math.round(canvas.height*scale/2)*2;
  const small = Math.min(film.width,film.height), sound = window.Animyth.soundscape?.tap?.();
  let recorder = null, settle, rolling, since = 0; const parts = [], ready = new Promise(resolve => { settle = resolve; });
  // A recorder needs a moment before it films. Stopped before that, it leaves an empty file.
  const started = new Promise(resolve => { rolling = resolve; });
  const fail = () => { rolling(); settle(null); };
  return { ready, started,
    draw() {
      if (!recorder) return;
      pen.drawImage(canvas,0,0,film.width,film.height);
      const shade = pen.createLinearGradient(0,film.height*.82,0,film.height);
      shade.addColorStop(0,'#05080e00'); shade.addColorStop(1,'#05080ed0');
      pen.fillStyle = shade; pen.fillRect(0,film.height*.82,film.width,film.height*.18);
      pen.textAlign = 'center'; pen.fillStyle = '#ffe9bd'; pen.font = `700 ${Math.round(small*.048)}px Cinzel, Georgia, serif`;
      pen.fillText(title,film.width/2,film.height-small*.085,film.width*.92);
      pen.fillStyle = '#e8ba74'; pen.font = `700 ${Math.round(small*.026)}px Cinzel, Georgia, serif`; pen.fillText('ANIMYTH',film.width/2,film.height-small*.038);
    },
    start() {
      try {
        const stream = film.captureStream(handheld ? 30 : 60);
        for (const track of sound?.stream.getAudioTracks() ?? []) stream.addTrack(track);
        recorder = new MediaRecorder(stream,{ mimeType:type, videoBitsPerSecond:handheld ? 5e6 : 9e6 });
        recorder.ondataavailable = event => { if (event.data.size) parts.push(event.data); };
        recorder.onstart = () => { since = performance.now(); rolling(); };
        recorder.onstop = () => { for (const track of stream.getTracks()) track.stop(); sound?.close(); settle(parts.length ? new Blob(parts,{ type:type.split(';')[0] }) : null); };
        recorder.onerror = () => { sound?.close(); fail(); };
        recorder.start(400);
      } catch { recorder = null; sound?.close(); fail(); }
    },
    end(played) {
      // Too little was filmed to be worth keeping, or the replay never began: there is no clip.
      if (!played || !since || performance.now()-since < 1500) fail();
      else setTimeout(fail,5000);
      if (recorder?.state === 'recording') recorder.stop(); else { sound?.close(); fail(); }
    } };
}

// Which pairs have already met in which lane this match. A second meeting where nobody falls is told short.
function markMeetings(phase) {
  const round = latest?.view?.round ?? 0;
  if (round <= meetingRound) { meetings.clear(); faced.clear(); }
  meetingRound = round;
  for (const hit of phase.events) {
    if (!stagedPair(hit)) continue;
    const key = hit.lane+':'+hit.ids.join('|'), dealt = hit.damage.some(Boolean);
    if (hit.brief === undefined) hit.brief = hit.lane !== phase.decision?.lane && !hit.twin && !hit.guarded && dealt && !hit.fallen.some(Boolean) && meetings.has(key) && meetings.get(key) < round;
    if (dealt && !meetings.has(key)) meetings.set(key,round);
    // They have met before, on this bridge or another: this time they know each other.
    const pair = hit.ids.join('|');
    if (hit.greeting === undefined) hit.greeting = hit.brief || !dealt ? null : faced.has(pair) && faced.get(pair) < round ? 'rival' : !faced.has(pair) && storiesOpen && encounterOf(hit.ids) ? 'story' : null;
    if (dealt && !faced.has(pair)) faced.set(pair,round);
  }
}
// The first tap plays the rest of this duel quickly; the next one hurries through every duel left in the clash.
function hurry() {
  if (reduce.matches || !cinematic?.duels.length) return false;
  const at = now();
  if (at >= cinematic.until) return false;
  hurried += 1;
  const duel = cinematic.duels.findLast(item => at >= item.start) ?? cinematic.duels[0];
  const thisOne = hurried === 1 && duel !== cinematic.duels.at(-1);
  rushUntil = thisOne ? duel.start+duel.length : cinematic.until;
  rush = thisOne ? 7 : 12;
  slowUntil = 0;
  return true;
}
// Where a point of the board is on the page, for the parts of a moment that are drawn over it.
function pagePoint(point, lane) {
  const box = stage.getBoundingClientRect();
  if (point && renderer && !recovery && width > 1) {
    helper.copy(point).project(camera);
    if (Math.abs(helper.x) <= 1.2 && Math.abs(helper.y) <= 1.2) return { x: box.left+(helper.x+1)*width*.5, y: box.top+(1-helper.y)*height*.5 };
  }
  const label = stage.querySelector('[data-anchor^="lane-'+lane+'"]')?.getBoundingClientRect();
  if (label?.width) return { x: label.left+label.width/2, y: label.top-20 };
  return { x: box.left+box.width*(.25+.25*lane), y: box.top+box.height*.5 };
}
function pagePop(className, text, at, seconds = 1.3) {
  const element = document.createElement('div');
  element.className = className;
  element.setAttribute('aria-hidden','true');
  element.innerHTML = text;
  element.style.left = at.x.toFixed(1)+'px';
  element.style.top = at.y.toFixed(1)+'px';
  document.body.append(element);
  if (className==='lane-taken' || className==='lane-tie') {
    // Side lanes project very close to the glass on an upright phone.
    // Keep the text (and a little room for the flourish) inside the viewport.
    const inset=Math.min(innerWidth*.48, (element.firstElementChild ?? element).offsetWidth*.53+12);
    element.style.left=T.MathUtils.clamp(at.x,inset,innerWidth-inset)+'px';
  }
  setTimeout(() => element.remove(),seconds*1000);
  return element;
}
// The count: lane by lane, a point flies from whoever won it to their score, which counts up as it lands.
// A lane that changed hands since last round says so. Tapping lands everything at once.
function celebrateTurn(highlight) {
  const {kind,heroes,after,deficit,name}=highlight;
  const [actor,friend]=heroes.map(id=>cards[id]);
  const banner = document.createElement('aside');
  banner.className='turn-honour';
  banner.dataset.kind=kind;
  banner.setAttribute('role','status');
  const label = kind==='comeback' ? t('leadTurn') : kind==='relay' ? t('pairStand') : t('pairGain');
  const why = kind==='comeback' ? t('leadFrom',{deficit,a:after[0],b:after[1]})
    : t(kind==='relay'?'relaySaved':'pairWon',{friend:friend.name,card:actor.name,lane:name});
  const medal = card=>card ? `<img alt="" src="assets/${card.art}" style="--shine:${factions[card.faction].color}">` : '';
  banner.innerHTML=`${medal(actor)}<div><b>${label}</b><span>${why}</span></div>${medal(friend)}`;
  document.body.append(banner);
  if (!reduce.matches && renderer && !recovery) {
    const actors=heroes.map(id=>pieces.get('0-'+id)).filter(p=>p?.rig && p.unit?.life>0 && !p.hit?.fallen);
    for (const [i,piece] of actors.entries()) {
      piece.cheer=time+i*.13;
      ripple(piece.wanted,unitColor(piece.id),1.46,.75);
    }
    if (kind==='together' && actors.length===2) {
      energyRibbon(worldPoint(actors[0]),worldPoint(actors[1]),0xffdb94,.55,.06,.64);
    }
    window.Animyth.soundscape?.storyCue?.(kind==='comeback'?'kindle':'reply');
  }
  return banner;
}

// A tapered glint follows the same curve as the point. Transforms and
// opacity run on the compositor, without a second canvas or per-frame reads.
function bridgeLight(parent, path, duration, tint, delay = 0) {
  const light = document.createElement('i');
  light.className = 'bridge-light';
  light.setAttribute('aria-hidden','true');
  light.style.cssText = `position:fixed;pointer-events:none;z-index:60;top:0;left:0;width:92px;height:24px;
    transform-origin:82px 12px;opacity:0;background:
    radial-gradient(ellipse 4px 11px at 82px 12px,#fffce0,transparent),
    radial-gradient(ellipse 10px 4px at 82px 12px,#fff,transparent),
    radial-gradient(ellipse 47px 2px at 47px 12px,#fffad7,${tint}99 72%,transparent),
    radial-gradient(ellipse 70px 12px at 72px 12px,${tint}b8,transparent)`;
  parent.append(light);
  let angle = 0;
  const frames = path.map(({x,y},i) => {
    const a=path[Math.max(0,i-1)], b=path[Math.min(path.length-1,i+1)];
    // Keep the tip facing forward across the -π/π boundary on the east lane.
    const turn=Math.atan2(b.y-a.y,b.x-a.x)-angle;
    angle += Math.atan2(Math.sin(turn),Math.cos(turn));
    const k=i/(path.length-1);
    const length=Math.min(1.05,Math.hypot(b.x-a.x,b.y-a.y)/80);
    return {transform:`translate(${x-82}px,${y-12}px) rotate(${angle}rad) scaleX(${.32+length})`,opacity:Math.min(1,k*6,(1-k)*7)};
  });
  const animation = light.animate(frames,{duration,delay});
  animation.onfinish = () => light.remove();
  return light;
}

let dealLights = null;
function lightFreshHand() {
  const cards = [...document.querySelectorAll('#hand button[data-card]')];
  if (!cards.length || document.hidden || !renderer || recovery || !terrain) return;
  const layer = document.createElement('div');
  layer.setAttribute('aria-hidden','true');
  layer.style.cssText = 'position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:54';
  const boxes = cards.map(card => card.getBoundingClientRect()).filter(box => box.width && box.left < innerWidth && box.right > 0);
  if (!boxes.length) return;
  const bridges = laneCenters.map((_,lane) => pagePoint(terrainSeat(0,lane,0).lerp(terrainSeat(1,lane,0),.5),lane));
  dealLights = layer;
  document.body.append(layer);
  boxes.forEach((box,i) => {
    const lane = Math.round(2*i/Math.max(1,boxes.length-1));
    const from = bridges[lane];
    const to = {x:box.left+box.width*.5,y:box.top+box.height*.16};
    const path = Array.from({length:15},(_,j) => {
      const k=j/14, p=k*k;
      const bend=(i < boxes.length/2 ? -1 : 1)*Math.sin(Math.PI*k)*Math.min(34,box.width*.36);
      return {x:from.x+(to.x-from.x)*p+bend,y:from.y+(to.y-from.y)*p};
    });
    bridgeLight(layer,path,585,i%2 ? '#ffbc55' : '#81e8ef',i*40);
  });
  setTimeout(() => { layer.remove(); if (dealLights===layer) dealLights=null; },650+boxes.length*40);
}

function scoreMoment({ lanes = [], before = [0,0], after = before, taken = [], highlight, decision } = {}) {
  const shown = [...before];
  const boards = [document.getElementById('playerScore'),document.getElementById('botScore')];
  const paint = () => boards.forEach((board,side) => { if (board) board.textContent = shown[side]; });
  const sound = window.Animyth.soundscape;
  const timers = [], flights = [], pops = [];
  let finished = false, settle;
  const done = new Promise(resolve => { settle = resolve; });
  const finish = () => {
    if (finished) return;
    finished = true;
    timers.forEach(clearTimeout);
    flights.forEach(flight => flight.remove());
    pops.forEach(pop => pop.remove());
    shown.splice(0,2,...after);
    paint();
    settle();
  };
  paint();
  // Let the score itself tell the player they have turned the match.
  // Never announce a final score while the tally is still behind.
  const reversal = highlight?.kind==='comeback' && !reduce.matches && lanes.length;
  if (highlight && !reversal) pops.push(celebrateTurn(highlight));
  if (reduce.matches || !lanes.length) {
    shown.splice(0,2,...after); paint();
    timers.push(setTimeout(finish,reduce.matches ? (highlight ? 1550 : 420) : 0));
    return { done, finish };
  }
  const gap = 400, flight = 640;
  const bump = side => {
    const board = boards[side];
    if (!board) return;
    board.classList.remove('score-bump'); void board.offsetWidth; board.classList.add('score-bump');
    board.dataset.bumpSide = side;
    const box = board.getBoundingClientRect();
    pops.push(pagePop('score-burst',`<i></i><i></i>`,{ x: box.left+box.width/2, y: box.top+box.height/2 },.8));
  };
  // Hold a deciding lane for the final count, even if it had no opposing fighter.
  const counted = lanes.map((outcome,lane) => ({ outcome, lane })).filter(({ outcome }) => outcome.winner || outcome.totals?.some(Boolean));
  if (decision) counted.sort((a,b) => Number(a.lane===decision.lane)-Number(b.lane===decision.lane));
  counted.forEach(({ outcome, lane },turn) => timers.push(setTimeout(() => {
    const side = outcome.winner === 1 ? 0 : outcome.winner === -1 ? 1 : null, pan = (lane-1)*.5;
    const live = Boolean(renderer && !recovery && terrain);
    const ground = !live ? null : side === null ? terrainSeat(0,lane,0).lerp(terrainSeat(1,lane,0),.5) : terrainSeat(side,lane,0);
    const from = pagePoint(ground?.clone().add(v(0,.7,0)),lane);
    if (side === null) {
      if (live) { ripple(ground,0xf3e6c8,1.1,.6); motes(ground.clone().add(v(0,.3,0)),0xf3e6c8,10,.8,{ spread:.4, rise:.7, gravity:.4, size:.07 }); }
      pops.push(pagePop('lane-tie',t('laneTiedPop'),from,1.2));
      sound?.laneScore?.('tie',pan);
      return;
    }
    const hue = bankColor[side];
    if (live) {
      pillar(ground,hue,1.0);
      ripple(ground,0xffffff,1.6,.5);
      ripple(ground,hue,1.25,.8);
      motes(ground.clone().add(v(0,.5,0)),hue,22,1.1,{ spread:.5, rise:2.2, gravity:2.6, size:.09 });
    }
    if (taken[lane]) {
      const flourish = pagePop('lane-taken',`<b>${t('laneTaken')}</b>`,{ x: from.x, y: from.y-72 },1.4);
      flourish.dataset.side = side;
      pops.push(flourish);
      sound?.laneScore?.('taken',pan,side);
      if (live) { shockRing(ground.clone().add(v(0,.2,0)),hue,2.2,.45); streaks(ground.clone().add(v(0,.6,0)),hue,few(14),1.6,.45); }
    }
    sound?.laneScore?.(side === 0 ? 'win' : 'lose',pan);
    const board = boards[side]?.getBoundingClientRect();
    const to = board ? { x: board.left+board.width/2, y: board.top+board.height/2 } : { x: from.x, y: 30 };
    const token = document.createElement('div');
    token.className = 'score-token';
    token.dataset.side = side;
    token.setAttribute('aria-hidden','true');
    token.innerHTML = `<b>+${outcome.value}</b>`;
    token.style.left = token.style.top = '0px';
    document.body.append(token);
    flights.push(token);
    // An arc that rises before it falls into the score, quick at the end like something caught.
    const bend = { x: from.x+(to.x-from.x)*.3, y: Math.max(24,Math.min(from.y,to.y)-Math.max(60,Math.abs(to.x-from.x)*.18)) };
    const frames = [], path = [];
    for (let index = 0; index <= 14; index++) {
      const k = index/14, e = k*k*(3-2*k)*.35+k*k*.65, a = 1-e;
      const x = a*a*from.x+2*a*e*bend.x+e*e*to.x, y = a*a*from.y+2*a*e*bend.y+e*e*to.y;
      if (lane === decision?.lane) path.push({x,y});
      const size = k < .16 ? .4+k/.16*.95 : 1.35-(k-.16)/.84*.75;
      frames.push({ transform: `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%) scale(${size.toFixed(3)})`, opacity: k > .94 ? .4 : 1 });
    }
    if (path.length) flights.push(bridgeLight(document.body,path,flight,side ? '#85d6ff' : '#ffbd50'));
    const flightAnimation = token.animate(frames,{ duration: flight, easing: 'linear', fill: 'forwards' });
    flightAnimation.onfinish = () => {
      token.remove();
      if (finished) return;
      shown[side] += outcome.value;
      paint();
      bump(side);
      sound?.tally?.(side);
      if (reversal && shown.every((n,i)=>n===after[i])) pops.push(celebrateTurn(highlight));
    };
  },120+turn*gap)));
  const lastLanding=120+(counted.length-1)*gap+flight;
  const hold=reversal ? 1350 : 380;
  timers.push(setTimeout(finish,Math.max(highlight ? 1550 : 0,counted.length ? lastLanding+hold : 260)));
  return { done, finish };
}
// A small banner at the start of each round says what a lane is worth now. The last round gets a big one,
// a sweep of the camera and the music rising.
function roundCall({ round = 1, rounds = 6, worth = 1, ceiling = 0, lead = 0 } = {}) {
  document.querySelector('.round-call')?.remove();
  if (round === 7 && rounds === 9 && !reduce.matches) lightFreshHand();
  const final = round >= rounds;
  const call = document.createElement('div');
  call.className = 'round-call';
  call.setAttribute('role','status');
  if (final) call.dataset.final = '';
  call.innerHTML = round>6
    ? `<small>Overtime ${round-6} / 3</small><strong>First lead wins</strong><em>${final?'Tied bridges? Total Power decides.':round===7?'Fresh hand · One Wake':'One point per bridge'}</em>`
    : final
    ? `<small>${t('finalRoundKicker')}</small><strong>${t('finalRoundWorth',{ value: worth })}</strong><em>${lead < 0 ? (-lead+1 > ceiling ? t('finalBrave') : t(-lead+1 === 1 ? 'finalNeedOne' : 'finalNeed',{ points: -lead+1 })) : lead > 0 ? t('finalHold') : t('finalEven')}</em>`
    : `<small>${t('roundCallKicker',{ round, count: rounds })}</small><strong>${t('roundCallWorth',{ value: worth })}</strong>`
      // Round five deals two cards to each side (never in a lesson: lessons do not call this before the last round).
      + (round === 5 ? `<em style="font:italic 600 15px/1.2 var(--display);color:#f3e6c8;letter-spacing:.03em;text-shadow:0 1px 3px #000">${t('roundCallTwoCards') === 'roundCallTwoCards' ? 'Two cards this round' : t('roundCallTwoCards')}</em>` : '');
  document.body.append(call);
  setTimeout(() => call.remove(),reduce.matches ? 2200 : final ? 3300 : 2100);
  if (final) {
    sweepAt = realNow();
    window.Animyth.soundscape?.finalRound?.();
    if (renderer && !recovery && !reduce.matches) for (const lane of [0,1,2]) after(.15+lane*.12,() => {
      const ground = terrainSeat(0,lane,0).lerp(terrainSeat(1,lane,0),.5);
      ripple(ground,0xffd27a,2.0,.9); ripple(ground,0xffffff,1.3,.5);
    });
  } else window.Animyth.soundscape?.roundCue?.(round);
}
// How a legend stands once the match is decided.
function endingPose(piece) {
  if (!ending || reduce.matches || !piece.rig) return null;
  const age = time-ending.at-((piece.lane ?? 0)*.14+(piece.row ?? 0)*.22);
  if (age < 0) return null;
  const toCamera = Math.atan2(camera.position.x-piece.home.x,camera.position.z-piece.home.z);
  if (ending.outcome === 1 && piece.side === 0) {
    // Three cheers, facing the player, then a proud rest.
    const cycle = age/1.15;
    if (cycle >= 3) return { action: 'idle', at: 0, direction: toCamera, lean: -.06 };
    const p = clamp((cycle%1)/.88);
    return { action: p < 1 ? 'cheer' : 'idle', at: p, direction: toCamera, leap: Math.abs(Math.sin(p*Math.PI*2))*.3*(1-p*.45) };
  }
  if (ending.outcome === -1 && piece.side === 0) {
    // They turn to the player and bow: a good fight, and a rest.
    const bow = smooth(age/1.4);
    return { action: 'idle', at: 0, direction: toCamera, lean: .34*bow, leap: -.025*bow };
  }
  if (ending.outcome === 0) {
    // A draw: both sides bow to each other and straighten up again.
    const bow = smooth(age/1.1)*(1-smooth((age-2.6)/1.2));
    return { action: 'idle', at: 0, lean: .24*bow };
  }
  return null;
}
// The match is decided: the arena answers before the summary opens. Resolves when the scene has had its breath.
function finale(outcome) {
  ending = { outcome, at: time, real: realNow() };
  const breath = new Promise(done => setTimeout(done,reduce.matches ? 300 : 1500));
  if (!renderer || recovery || reduce.matches) return breath;
  phaseLabel('');
  delete stage.dataset.shot;
  const mine = [...pieces.values()].filter(piece => piece.side === 0 && piece.home);
  const grounds = mine.length ? mine.map(piece => piece.home.clone()) : [0,1,2].map(lane => terrainSeat(0,lane,0));
  if (outcome === 1) {
    // Gold light under every winner, then confetti and embers falling over the whole of your side.
    mine.forEach((piece,index) => after(.12+index*.14,() => {
      const hue = unitColor(piece.id);
      pillar(piece.home,0xffd27a,1.5);
      ripple(piece.home,0xffd27a,1.9,.9);
      ripple(piece.home,hue,1.35,.75);
      burst(worldPoint(piece),0xffe7b0,1.4,.35);
      motes(worldPoint(piece),0xffe2a0,30,2.2,{ spread:.8, rise:3.2, gravity:2.6, size:.1 });
      if (index === 0) window.Animyth.soundscape?.cry?.(piece.id,{ volume:.75 });
    }));
    for (let wave = 0; wave < 5; wave++) after(.35+wave*.6,() => {
      for (const ground of grounds) {
        const top = ground.clone().add(v((Math.random()-.5)*.9,2.7+Math.random()*.6,(Math.random()-.5)*.9));
        for (const hue of [0xffd27a,0xff9a4d,0xfff3d6,bankColor[0]]) motes(top,hue,10,2.8,{ spread:1.2, rise:.5, gravity:.9, size:.16 });
      }
      for (const ground of grounds) motes(ground.clone().add(v(0,.2,0)),0xffb35c,10,2.2,{ spread:.7, rise:.9, gravity:-.35, size:.1 });
    });
    jolt(.15,.35);
  } else if (outcome === -1) {
    // No fireworks for the other side: your legends rest in a soft light, and a few warm sparks drift up from them.
    mine.forEach((piece,index) => after(.5+index*.22,() => {
      ripple(piece.home,0xe3d3ff,1.15,1.5);
      motes(worldPoint(piece),0xffd9a8,12,3.4,{ spread:.45, rise:.45, gravity:-.22, size:.07 });
    }));
    for (let wave = 0; wave < 3; wave++) after(1.2+wave*.9,() => {
      for (const ground of grounds) motes(ground.clone().add(v(0,.3,0)),0xf6e2c2,5,3.2,{ spread:.6, rise:.35, gravity:-.2, size:.06 });
    });
  } else {
    // A draw: a ring of gold under every legend on the board, both sides alike.
    [...pieces.values()].filter(piece => piece.home).forEach((piece,index) => after(.2+index*.08,() => {
      ripple(piece.home,0xffe0a8,1.4,1.1);
      motes(worldPoint(piece),0xffe0a8,12,2.4,{ spread:.5, rise:1.2, gravity:-.1, size:.08 });
    }));
  }
  return breath;
}

// The preview borrows this renderer only while the result or library is idle.
// Clear pending choreography before restoring the original board, even on Escape.
function clearCrossing() {
  if (!showingCrossing) return;
  sceneEpoch++;
  cinematic = lastPhase = ending = activeCall = featuredSide = null;
  slowUntil = dimUntil = hurried = meetingRound = seenRound = 0;
  delete stage.dataset.awakening;
  scars.clear(); faced.clear();
  for (const effect of visuals.splice(0)) effect.clear();
  for (const key of [...moonMarks.keys()]) liftMoonMark(key);
  clearGhosts();
  for (const piece of pieces.values()) release(piece);
  pieces.clear();
  meetings.clear();
  resetOrbit();
  phaseLabel('');
}
window.Animyth.arena = {
  greet,
  // A delayed resize or hand refresh under a modal cannot replace its board.
  sync(...args) { if (!showingCrossing) sync(...args); },
  crossingBoard(view,phase,score) { if(showingCrossing)sync(view,phase,score,[]); },
  cast,
  endCrossing:clearCrossing,
  // In the bridge exercise the camera stays wide so the cause and the
  // destination remain on screen together. All cues use the existing effects.
  crossingCue(event) {
    if (!renderer || recovery || !showingCrossing || reduce.matches) return;
    if (event.kind === 'boelge') {
      abilityShow(event);
      const project = lane => {
        const point = terrainSeat(1,lane,0).add(v(0,.35,0)).project(camera);
        return [(1+point.x)*50,(1-point.y)*50];
      };
      return [project(event.lane),project(event.destination)];
    }
    if (event.type === 'hit') {
      const me = pieces.get('0-'+event.ids[0]), foe = pieces.get('1-'+event.ids[1]);
      if(me && foe) {
        const hit = me.home.clone().lerp(foe.home,.5);
        ripple(hit,0xf6c67b,.8,.28);
        sparks(hit,0xffd791,8,.6,.22);
      }
    } else if (event.type === 'held') {
      const point = terrainSeat(0,event.lane,0);
      ripple(point,GOLD,1.3,.46);
      sigil('rune',point,GOLD,1.65,.43,{spin:.18});
    }
  },
  beginCrossing(place) {
    const saved = {latest, wantedPlace, seenRound, meetingRound, meetings:new Map(meetings), faced:new Map(faced), fought:new Map(fought), best, scars:scars.keep()};
    showingCrossing = true;
    clearCrossing();
    this.setPlace(place);
    resize();
    return () => {
      clearCrossing();
      showingCrossing = false;
      latest = saved.latest;
      seenRound = saved.seenRound;
      meetingRound = saved.meetingRound;
      for (const [k,v] of saved.meetings) meetings.set(k,v);
      for (const [k,v] of saved.faced) faced.set(k,v);
      fought.clear(); for (const [k,v] of saved.fought) fought.set(k,v);
      best = saved.best; scars.restore(saved.scars);
      this.setPlace(saved.wantedPlace ?? window.Animyth.place ?? 'ember');
      resize();
      if (latest) sync(latest.view,null,latest.score,latest.planned);
    };
  },
  // Tap to skip a showpiece: time jumps past it and the board lights up again.
  skip() {
    // In the clash a tap hurries the duels instead (see hurry), so no blow is jumped over half-drawn.
    if (cinematic?.phase === 'clash' && cinematic.duels.length && now() < cinematic.until) return;
    clock += 1.6; slowUntil = 0; dimUntil = 0; delete stage.dataset.awakening;
  },
  hurry,
  decidingBridge,
  // The best duel of the match, if one was fought where it could be seen: who, on which bridge and in which round.
  bestDuel: () => best && !reduce.matches && renderer && !recovery ? { ids:best.hit.ids, lane:best.hit.lane, round:best.round } : null,
  // Plays it once more from the other side, with the last blow slowed. Call beginCrossing first and its answer afterwards.
  // `film` records the picture and the sound of it while it plays; `ready` then holds a file, or null where that is not possible.
  replayBest({ film = false, title = '' } = {}) {
    if (!best || !showingCrossing) return null;
    const shown = structuredClone({ view:best.view, hit:best.hit, decision:best.decision, table:best.table });
    delete shown.hit.brief; shown.hit.brief = false; shown.hit.greeting = best.hit.greeting ?? null;
    const phase = { name:'clash', events:[shown.hit], decision:shown.decision, table:shown.table, tell:{ story:best.story, shot:best.shot === 'low' ? 'follow' : 'low', reverse:true } };
    let over = false, finish, begun = false;
    const done = new Promise(resolve => { finish = resolve; });
    const take = film ? record(title) : null;
    reel = { draw:() => take?.draw() };
    scars.restore(best.scars);
    sync(shown.view,null);
    const stop = () => { if (over) return; over = true; clearTimeout(opening); clearInterval(watch); reel = null; take?.end(begun); finish(); };
    // The duel waits for the camera to roll, but never long enough to be felt as a fault.
    const opening = setTimeout(async () => {
      if (over) return;
      if (take) { take.start(); await Promise.race([take.started,new Promise(resolve => setTimeout(resolve,1200))]); }
      if (over) return;
      begun = true; sync(shown.view,phase);
    },260);
    const watch = setInterval(() => { if (begun && (!cinematic?.duels.length || now() >= cinematic.until+.05)) stop(); },60);
    return { done, stop, ready:take?.ready ?? Promise.resolve(null) };
  },
  tableOf,
  scoreMoment,
  roundCall,
  finale,
  resetOrbit,
  preferLane,
  placeAt(lane) {
    const point = dropFields.land(lane,now());
    if (!renderer || !point || reduce.matches) return;
    sparks(point.clone().add(v(0,.09,0)),0xffc36c,24,1.05,.59);
    flash(point.clone().add(v(0,.075,0)),0xffbd67,1.47,.38);
  },
  async prepare(ids) {
    // Start the tiny impact files alongside the incoming creatures, never
    // stall a turn on audio or warm the whole roster during a preview.
    if(ids.length<=6)for(const id of ids)window.Animyth.soundscape?.prepareStrike?.(id);
    await boardReady;
    if (!renderer || recovery) return;
    const loads = await Promise.allSettled([...new Set(ids.filter(Boolean))].map(id=>loadLegendModels([id])));
    for (const load of loads) if (load.status==='rejected') console.warn('Could not load a combat model.',load.reason);
  },
  async prepareClash(phase) {
    if (!renderer || recovery || document.hidden || reduce.matches) return;
    // Reveal, awaken and Call have already been loading the revealed plays.
    // Only the two front fighters on each active bridge can hold the camera.
    // One shared bound for the whole round, including retries of failed loads.
    const missing = new Set(phase.events.filter(hit=>hit.damage.some(Boolean))
      .flatMap(hit=>hit.ids).filter(id=>!hasRig(id) && hasModel(id)));
    if (!missing.size) return;
    let timer;
    try {
      await Promise.race([
        Promise.allSettled([...missing].map(id=>loadLegendModels([id]))),
        new Promise(done=>{ timer = setTimeout(done,1300); }),
      ]);
    } finally { clearTimeout(timer); }
  },
  duration: phase => renderer && !recovery ? duration(phase) : phaseFallback[phase.name],
  // Developer aid: stand two legends on a lane and play their duel, to look at one pairing without playing up to it.
  async rehearse(a,b,{ lane = 1, damage = [2,2], fallen = [false,false], neighbours = [], reserves = [], lifeBefore, tell, decision, table, greeting, reverse } = {}) {
    await this.prepare([a,b,...neighbours.flat(2),...reserves.flat()]);
    const sides = [a,b].map((fighter,side) => ({
      board:[0,1,2].map(index => (index === lane ? [fighter,...(reserves[side]??[])] : neighbours[side]?.[index] ?? [])
        .map(id => ({ id, awake:false, life:3, power:2 })))
    }));
    const view = { round:1, rounds:4, outcome:null, sides };
    sync(view);
    await new Promise(done => setTimeout(done,700));
    const phase = { name:'clash', events:[{ lane, ids:[a,b], damage, fallen, ...(greeting !== undefined ? { greeting } : {}), ...(lifeBefore ? { lifeBefore } : {}) }], tell:reverse ? { ...tell, reverse } : tell, decision, table };
    sync(view,phase);
    return { seconds: duration(phase)/1000, plan: duelPlan(phase.events[0],phase), styles: [a,b].map(id => fightStyle(id).kind) };
  },
  style: id => fightStyle(id),
  // Developer aid: one legend alone, seen from the side, through every beat of an action. Rows are actions.
  async poses(id,actions = ['attack','hit','fall','cheer','idle'],{ frames = 8, classic = false, turn = Math.PI/2, from = 0, to = 1 } = {}) {
    await this.prepare([id]);
    if (classic) await loadLegendModels([id],{classic:true});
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
      const gone = fallKinds[lives[id]?.fall]?.gone ?? .45;
      rig.dissolve?.(action === 'fall' ? smooth((progress-gone)/(1-gone)) : 0,style.hue);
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
  async film(a,b,{ frames = 12, cols = 4, from = .3, to = null, crop = 1, onFrame, onDraw, current=false, ...options } = {}) {
    // Capture an already synced public phase (including multi-bridge reveals)
    // without replacing the board or loading an extra pair.
    const told = current ? {plan:{length:duration(latest.phase)*speed/1000}} : await this.rehearse(a,b,options);
    const sightRay = onFrame && new T.Raycaster();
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
        for (let pass = 0; pass < 5; pass++) {
          clock = begin+at-(4-pass)*.004;
          lastCamera = realNow()-.1;
          const before=performance.now();
          draw(before);
          onDraw?.(performance.now()-before);
        }
        onFrame?.({ camera, scene, duel:currentDuel(), sightRay, at });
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
    if(!cinematic?.duels.length)return new Promise(done=>setTimeout(done,reduce.matches ? 0:790/speed));
    return new Promise(done => {
      const check = () => !cinematic?.duels.length || now() >= cinematic.until ? done() : setTimeout(check,50);
      check();
    });
  },
  tier: () => lite ? 'light' : 'full',
  marks: () => scars.keep(),
  // Developer aid: which angle a replay chose, and how long it took to find.
  replayAngle: () => { const duel = currentDuel(); return duel?.view && { side:duel.side*bridgeSide(duel.hit.lane), yaw:duel.view.yaw, wide:duel.view.wide }; },
  // Numbers for the performance budget: draw calls and triangles of the last frame.
  stats: () => renderer ? { calls: renderer.info.render.calls, triangles: renderer.info.render.triangles, textures: renderer.info.memory.textures, geometries: renderer.info.memory.geometries, tier: lite ? 'light' : 'full' } : null,
  // Developer aid for the performance budget: what the scene is made of, grouped by its top-level parts.
  // Which realm the arena stands in. Asked for before the arena is built, it is applied the moment it stands.
  // A place's rule made visible: a ring of the place's light rises under every legend standing on the board.
  bloom(hue = 0xb9f08a) { if (renderer && !recovery) for (const piece of pieces.values()) if (piece.home) { ripple(piece.home,hue,1.25,.9); ripple(piece.home,0xffffff,.7,.5); } },
  placeReady:()=>terrain?.ready,
  setPlace(id) { wantedPlace = id; terrain?.setPlace(id); return places[id]?.name ?? places.ember.name; },
  // Called when a battle is set up: every creature that is not in it gives its graphics memory back.
  rest(keep) {
    // The figures that stood on the board in earlier battles go first: each holds its own skeleton and materials and
    // keeps its creature's pictures alive for as long as it is kept.
    clearGhosts();
    warming = null;
    // At a match boundary no previous piece may keep a rig or a Warden effect.
    for (const piece of pieces.values()) release(piece);
    pieces.clear();
    const staying = new Set(keep);
    for (const [key,rig] of sculptedActors) {
      if (staying.has(key.split('-')[1])) continue;
      rig.root.removeFromParent();
      rig.root.traverse(object => {
        object.skeleton?.dispose();
        for (const material of [].concat(object.material ?? [])) {
          for (const key of ['map','normalMap','emissiveMap','roughnessMap','metalnessMap','aoMap']) material[key]?.dispose();
          material.dispose();
        }
      });
      sculptedActors.delete(key);
    }
    for (const [id,face] of sealedCards) {
      if (staying.has(id)) continue;
      face.dispose();
      if (face.image?.getContext) face.image.width = face.image.height = 0;
      sealedCards.delete(id);
    }
    restLegends(keep);
  },
  // Fetches a battle's creatures one after another, in the order given (the hand first), so the first card played
  // already has its body. One at a time keeps a phone's connection free for whatever the player does meanwhile.
  async warm(ids) {
    const round = warming = Symbol('warm');
    await boardReady;
    if (!renderer || recovery) return;
    for (const id of new Set(ids)) {
      if (round !== warming || recovery || (handheld && document.body.classList.contains('world-open'))) return;
      if (hasRig(id)) continue;
      try { await loadLegendModels([id]); window.Animyth.trail?.mark('model',id); } catch (error) { console.warn('Could not load a combat model.',error); window.Animyth.trail?.mark('model-failed',id); }
    }
  },
  // For rehearsing one ability's effect on the legends standing on the board: { kind, side, id, target }.
  // A rehearsal hook for the workshop: it does nothing on the public site.
  ability(event, wait = 0) { if (!['localhost','127.0.0.1'].includes(location.hostname)) return; if (event.kind === 'shade') { const piece = pieces.get(event.side + '-' + event.id); if (piece) shadeReturn(piece,null); } else if (event.kind === 'moonmark') { const piece = pieces.get(event.side + '-' + event.id); if (piece) leaveMoonMark('test-' + event.id,piece.home,latest?.view.round ?? 1); } else abilityShow(event,wait); return { pieces:[...pieces.keys()], visuals:visuals.length }; },
  // What the board holds in graphics memory right now, in megabytes: pictures (with their smaller copies), meshes,
  // and the largest pictures by name. A measure for the workshop; it changes nothing.
  memory() {
    const pictures = new Map(), meshes = new Map();
    scene?.traverse(object => {
      const geo = object.geometry;
      if (geo && !meshes.has(geo.uuid)) meshes.set(geo.uuid,[...Object.values(geo.attributes),geo.index].reduce((sum,a) => sum+(a?.array?.byteLength ?? 0),0));
      for (const material of [].concat(object.material ?? [])) for (const [key,value] of Object.entries(material)) {
        const image = value?.isTexture ? value.image : null;
        if (!image?.width || pictures.has(value.source.uuid)) continue;
        let top = object; while (top.parent && top.parent !== scene) top = top.parent;
        pictures.set(value.source.uuid,{ name:(top.name || top.type)+'/'+key, size:image.width+'x'+image.height, mb:image.width*image.height*(value.isCompressedTexture ? 4/3 : 4*(value.generateMipmaps ? 4/3 : 1))/1048576 });
      }
    });
    const size = renderer?.getDrawingBufferSize(new T.Vector2());
    const sum = list => Math.round([...list].reduce((a,b) => a+b,0)*10)/10;
    return { figures: sculptedActors.size, pictures: pictures.size, pictureMb: sum([...pictures.values()].map(p => p.mb)), meshMb: sum([...meshes.values()].map(b => b/1048576)), buffer: size ? size.x+'x'+size.y : null,
      largest: [...pictures.values()].sort((a,b) => b.mb-a.mb).slice(0,14).map(p => p.name+' '+p.size) };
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
