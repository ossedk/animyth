// The living card: a legendary (or Premium) legend stands inside its card as its real 3D self.
// It breathes, follows the pointer with its head, and leans out over the frame.
// One small renderer is shared; it only runs while a living card is on screen.
import * as T from '../showcase/vendor/three/build/three.module.min.js';
import { buildLegendModel, loadLegendModels } from './legend-models.mjs';
import { fighters } from './roster-moves.mjs';

// The canvas is larger than the card so the legend can reach past the frame: fractions of the card's size.
const SPILL = { side: .42, top: .2 };
// Where the legend stands and how tall it is, as fractions of the card's height.
const FLOOR = .13, TALL = .72, WIDE = 1.2, CUT = .058;
// Legends sculpted looking to one side are turned so they meet the viewer's eye.
const FACE = {};
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let renderer, scene, camera, rim, canvas, frame = 0;
let current = null; // { host, id, rig, start, flourish, look, lean }

function setup() {
  canvas = document.createElement('canvas');
  canvas.className = 'live-legend';
  canvas.setAttribute('aria-hidden', 'true');
  renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;
  scene = new T.Scene();
  scene.add(new T.HemisphereLight(0xe6efff, 0x3a2a1e, 1.0));
  const key = new T.DirectionalLight(0xfff0d8, 2.0); key.position.set(1.6, 3.2, 4); scene.add(key);
  rim = new T.DirectionalLight(0xffffff, 2.2); rim.position.set(-2.5, 2.2, -3); scene.add(rim);
  const under = new T.PointLight(0xffffff, 0, 6); under.position.set(0, .15, 1.2); scene.add(under); rim.userData.under = under;
  camera = new T.PerspectiveCamera(22, 1, .1, 60);
}

function fit() {
  if (!current) return;
  const box = current.host.getBoundingClientRect();
  if (!box.width) return;
  const width = box.width * (1 + SPILL.side * 2), height = box.height * (1 + SPILL.top);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(width, height, false);
  // One world unit is one card height. The camera looks straight at the card; y = 0 is the card's bottom edge.
  const view = 1 + SPILL.top, distance = view / 2 / Math.tan(T.MathUtils.degToRad(camera.fov / 2));
  camera.aspect = width / height;
  camera.position.set(0, view / 2, distance);
  camera.lookAt(0, view / 2, 0);
  camera.updateProjectionMatrix();
  if (reduced.matches && current.drawn) renderer.render(scene, camera);
}

function draw(now) {
  frame = 0;
  const live = current;
  if (!live || !live.host.isConnected) return clear();
  if (live.host.offsetParent !== null || live.host.getClientRects().length) {
    const t = now / 1000 - live.start;
    live.look += (live.aim.x - live.look) * .08;
    live.lean += (live.aim.y - live.lean) * .08;
    // A flourish now and then, and whenever the card is pressed.
    if (!reduced.matches && t > live.next) { live.flourish = t; live.next = t + 9 + Math.random() * 5; }
    const since = t - live.flourish, showing = since >= 0 && since < 2.2;
    live.rig.pose({ t, action: showing ? 'wake' : 'idle', progress: showing ? since / 2.2 : 0, charged: showing, facing: 1, recoil: 0,
      look: live.look * .5, tilt: live.look * -.06 });
    live.turn.rotation.y = live.face + live.look * .34;
    live.turn.rotation.x = .07 + live.lean * .09;
    renderer.render(scene, camera);
  }
  if (!reduced.matches || !live.drawn) frame = requestAnimationFrame(draw);
  live.drawn = true;
}

function clear() {
  cancelAnimationFrame(frame); frame = 0;
  if (!current) return;
  scene.remove(current.turn);
  current.turn.traverse(node => {
    if (node.isMesh) for (const material of [].concat(node.material)) material.dispose();
    if (node.isSkinnedMesh) node.skeleton.dispose();
  });
  current.host.classList.remove('is-alive');
  current.host.removeEventListener('pointermove', current.move);
  current.host.removeEventListener('pointerleave', current.leave);
  current.host.removeEventListener('pointerdown', current.press);
  current.sizes.disconnect();
  canvas.remove();
  current = null;
}

async function mount(host, id) {
  if ((current?.host === host && current.id === id) || mount.pending === host) return;
  clear();
  if (!Object.hasOwn(fighters,id)) return;
  const ticket = mount.ticket = Symbol();
  mount.pending = host;
  try { await loadLegendModels([id]); } catch { return; }
  finally { if (mount.pending === host) mount.pending = null; }
  if (mount.ticket !== ticket || !host.isConnected) return;
  if (!renderer) { try { setup(); } catch { return; } }
  const rig = buildLegendModel(id);
  if (rig.threshold) rig.threshold.constant = 1000;
  rig.pose({ t: 0, action: 'idle', progress: 0, charged: false, facing: 1, recoil: 0 });
  rig.root.scale.setScalar(1);
  rig.root.updateMatrixWorld(true);
  const size = new T.Box3().setFromObject(rig.root).getSize(new T.Vector3());
  // Card units: the card is 1 tall and 2/3 wide.
  const scale = Math.min(TALL / size.y, (2 / 3) * WIDE / Math.max(size.x, .01));
  rig.root.scale.setScalar(scale);
  const turn = new T.Group();
  turn.position.set(0, FLOOR, 0);
  turn.add(rig.root);
  scene.add(turn);
  const hue = new T.Color(fighters[id].hue ?? 0xffc98a);
  rim.color.copy(hue).lerp(new T.Color(0xffffff), .25);
  rim.userData.under.color.copy(hue); rim.userData.under.intensity = .7;
  const live = current = { host, id, rig, turn, start: performance.now() / 1000, flourish: -9, next: 7, face: host.hasAttribute('data-figure') ? -.32 : FACE[id] ?? 0, look: 0, lean: 0, aim: { x: 0, y: 0 }, drawn: false };
  live.move = event => {
    const box = host.getBoundingClientRect();
    live.aim.x = Math.max(-1, Math.min(1, ((event.clientX - box.left) / box.width - .5) * 2));
    live.aim.y = Math.max(-1, Math.min(1, ((event.clientY - box.top) / box.height - .5) * 2));
    host.style.setProperty('--tilt-x', live.aim.x.toFixed(3)); host.style.setProperty('--tilt-y', live.aim.y.toFixed(3));
  };
  live.leave = () => { live.aim.x = live.aim.y = 0; host.style.setProperty('--tilt-x', 0); host.style.setProperty('--tilt-y', 0); };
  live.press = () => { live.flourish = performance.now() / 1000 - live.start; };
  host.addEventListener('pointermove', live.move);
  host.addEventListener('pointerleave', live.leave);
  host.addEventListener('pointerdown', live.press);
  canvas.style.cssText = `left:${-SPILL.side * 100}%;right:${-SPILL.side * 100}%;top:${-SPILL.top * 100}%;bottom:0;` +
    `clip-path:inset(0 0 ${(CUT / (1 + SPILL.top) * 100).toFixed(2)}% 0)`;
  host.append(canvas);
  live.sizes = new ResizeObserver(fit); live.sizes.observe(host);
  fit();
  host.classList.add('is-alive');
  frame = requestAnimationFrame(draw);
}

// A profile figure takes priority over an album underneath it. Other data-live attributes belong to PvP and the stage.
function scan() {
  const host = document.querySelector('[data-figure]') ?? document.querySelector('.atlas-figure[data-live]');
  if (host) mount(host, host.dataset.figure || host.dataset.live); else if (current && !current.host.isConnected) clear();
}
new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
window.addEventListener('animyth:live-card', scan);
scan();
window.Animyth.liveCard = { mount, clear, peek: () => current };
