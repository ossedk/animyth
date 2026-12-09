import * as T from '../showcase/vendor/three/build/three.module.min.js';
import { EffectComposer } from '../showcase/vendor/three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from '../showcase/vendor/three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from '../showcase/vendor/three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from '../showcase/vendor/three/addons/postprocessing/OutputPass.js';
import { buildLegend } from './duel-rigs.mjs';

const ids = ['ombi', 'tuffel'];
const color = { ombi: 0xff7c39, tuffel: 0x99d5ff };
const place = { ombi: [-1.84, 0.02, 0.33], tuffel: [1.84, 0.02, 0.05] };
const cardPlace = { ombi: [-2.30, 0.07, -1.60], tuffel: [2.26, 0.07, -1.56] };
const face = { ombi: .97, tuffel: -.91 };
const v = (x, y, z) => new T.Vector3(x, y, z);
const clamp = p => T.MathUtils.clamp(p, 0, 1);
const smoother = p => T.MathUtils.smootherstep(clamp(p), 0, 1);
const sign = id => id === 'ombi' ? 1 : -1;
const rival = id => id === 'ombi' ? 'tuffel' : 'ombi';
const MOTION = { intro: 2420, attack: 1320, wake: 1480, guard: 580, result: 1060 };

function flatShape(width, height, bevel = .13) {
  const x = width / 2;
  const y = height / 2;
  const outline = new T.Shape();
  for (const [index, point] of [[-x + bevel,-y],[x - bevel,-y],[x,-y + bevel],[x,y - bevel],[x - bevel,y],[-x + bevel,y],[-x,y - bevel],[-x,-y + bevel]].entries()) {
    if (index === 0) outline.moveTo(...point);
    else outline.lineTo(...point);
  }
  outline.closePath();
  return outline;
}

function extrude(shape, thickness, rounding, direction) {
  const geom = new T.ExtrudeGeometry(shape, { depth: thickness, steps: 1, bevelSize: rounding, bevelThickness: rounding * .65, bevelSegments: 2 });
  if (direction === 'floor') geom.rotateX(-Math.PI / 2);
  return geom;
}

function smoothDisc(width, depth, thickness, sides = 48) {
  const shape = new T.Shape();
  for (let i = 0; i < sides; i++) {
    const angle = i * Math.PI * 2 / sides;
    const point = [Math.cos(angle) * width, Math.sin(angle) * depth];
    if (i === 0) shape.moveTo(...point);
    else shape.lineTo(...point);
  }
  shape.closePath();
  return extrude(shape, thickness, .04, 'floor');
}

function mesh(parent, material, geometry, x, y, z, cast = true) {
  const object = new T.Mesh(geometry, material);
  object.position.set(x, y, z);
  object.castShadow = cast;
  object.receiveShadow = true;
  parent.add(object);
  return object;
}

function glowMap() {
  const image = document.createElement('canvas');
  image.width = image.height = 96;
  const ctx = image.getContext('2d');
  const spread = ctx.createRadialGradient(48, 48, 1, 48, 48, 48);
  spread.addColorStop(0, '#fff');
  spread.addColorStop(.21, '#ffffffe5');
  spread.addColorStop(.49, '#ffffff49');
  spread.addColorStop(1, '#fff0');
  ctx.fillStyle = spread;
  ctx.fillRect(0, 0, 96, 96);
  return new T.CanvasTexture(image);
}

function decalMap() {
  const image = document.createElement('canvas');
  image.width = image.height = 96;
  const ctx = image.getContext('2d');
  const spread = ctx.createRadialGradient(48, 48, 3, 48, 48, 48);
  spread.addColorStop(0, '#090a0ae4');
  spread.addColorStop(.48, '#0009');
  spread.addColorStop(1, '#0000');
  ctx.fillStyle = spread;
  ctx.fillRect(0, 0, 96, 96);
  return new T.CanvasTexture(image);
}

function loadingImage(filename) {
  return new Promise(resolve => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    image.src = 'assets/' + filename;
  });
}

function drawMark(ctx, id, x, y, factor) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(factor, factor);
  ctx.lineWidth = 3.2;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  if (id === 'tuffel') {
    ctx.moveTo(0, -17); ctx.lineTo(15, -10); ctx.lineTo(13, 9); ctx.lineTo(0, 19);
    ctx.lineTo(-13, 9); ctx.lineTo(-15, -10); ctx.closePath();
    ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -9); ctx.lineTo(0, 10); ctx.moveTo(-7, -2); ctx.lineTo(7, -2);
  } else {
    ctx.moveTo(0,-18); ctx.bezierCurveTo(13,-6,16,2,12,10); ctx.bezierCurveTo(6,23,-12,19,-13,7);
    ctx.bezierCurveTo(-15,-2,-4,-3,0,-18);
    ctx.moveTo(0,15); ctx.quadraticCurveTo(-6,7,3,1); ctx.quadraticCurveTo(4,9,7,12);
  }
  ctx.stroke();
  ctx.restore();
}

function cardFaceMaterial(id) {
  const graphic = document.createElement('canvas');
  graphic.width = 512;
  graphic.height = 768;
  const ctx = graphic.getContext('2d');
  const texture = new T.CanvasTexture(graphic);
  texture.colorSpace = T.SRGBColorSpace;
  texture.anisotropy = 4;
  const paint = async () => {
    const [frame, art] = await Promise.all([loadingImage('duel-frame-' + id + '.webp'), loadingImage(id === 'ombi' ? 'duel-ombi-art.webp' : 'tuffel.webp')]);
    const accent = id === 'ombi' ? '#e28c4c' : '#a9c8e3';
    const { width, height } = graphic;
    ctx.fillStyle = '#141415';
    ctx.fillRect(0, 0, width, height);
    if (frame) ctx.drawImage(frame, 0, 0, width, height);
    const x = 33, y = 116, w = 446, h = 426;
    if (art) {
      const sample = art.width * .90;
      const crop = sample / w * h;
      ctx.drawImage(art, (art.width - sample) / 2, Math.max(0, (art.height - crop) * .44), sample, crop, x, y, w, h);
    }
    const shade = ctx.createLinearGradient(0, y, 0, y + h);
    shade.addColorStop(0, '#09080788');
    shade.addColorStop(.25, '#09080700');
    shade.addColorStop(.78, '#09080700');
    shade.addColorStop(1, '#060605dd');
    ctx.fillStyle = shade; ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = accent; ctx.lineWidth = 2.4; ctx.strokeRect(x, y, w, h);
    ctx.fillStyle = '#141311e0'; ctx.fillRect(22, 23, 468, 78);
    ctx.fillStyle = '#121110f4'; ctx.fillRect(28, 561, 455, 161);
    ctx.strokeStyle = '#986d4f'; ctx.strokeRect(25, 27, 52, 65);
    ctx.fillStyle = '#f6e8cd'; ctx.font = 'bold 42px Georgia'; ctx.fillText(id === 'ombi' ? '1' : '3', 37, 75);
    ctx.font = 'bold 50px Georgia'; ctx.fillText(id.toUpperCase(), 92, 75);
    ctx.strokeStyle = accent; drawMark(ctx, id, 450, 56, 1.15);
    ctx.fillStyle = accent; ctx.font = '600 19px sans-serif'; ctx.fillText(id === 'ombi' ? 'E M B E R   /   O P V Å G N I N G' : 'B A S T I O N   /   P A S S I V', 47, 597);
    ctx.fillStyle = '#f2dfbc'; ctx.font = 'bold 48px Georgia'; ctx.fillText(id === 'ombi' ? 'GNIST' : 'MUR', 43, 649);
    ctx.font = '24px Georgia'; ctx.fillText(id === 'ombi' ? 'En gnist styrker din nabo.' : 'Fjenders kraft svækkes.', 47, 685);
    ctx.font = 'bold 36px Georgia'; ctx.fillText(id === 'ombi' ? '2' : '3', 445, 697);
    texture.needsUpdate = true;
  };
  return { material: new T.MeshBasicMaterial({ map: texture, toneMapped: false }), paint: paint() };
}

function portal(scene, id, glow) {
  const root = new T.Group();
  scene.add(root);
  root.position.set(...cardPlace[id]);
  root.rotation.y = -sign(id) * .15;
  const outline = flatShape(1.75, 2.59, .15);
  const gold = new T.MeshStandardMaterial({ color: id === 'ombi' ? 0x805034 : 0x7f9bae, roughness: .36, metalness: .72 });
  const basalt = new T.MeshStandardMaterial({ color: 0x2a292b, roughness: .82, metalness: .22 });
  mesh(root, basalt, extrude(outline, .16, .055), 0, 1.42, -.055);
  mesh(root, gold, extrude(flatShape(1.65, 2.49, .15), .024, .023), 0, 1.42, .105);
  const { material } = cardFaceMaterial(id);
  const front = mesh(root, material, new T.PlaneGeometry(1.65, 2.48), 0, 1.42, .157, false);
  front.receiveShadow = false;
  const wash = new T.Sprite(new T.SpriteMaterial({
    map: glow, color: color[id], transparent: true, opacity: .14, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false,
  }));
  wash.position.set(0, 1.25, .31); wash.scale.set(1.58, 2.6, 1);
  root.add(wash);
  return { root, wash, front };
}

function stoneMaterials(texture) {
  const material = (color, roughness, metalness) => new T.MeshStandardMaterial({ color, map: texture, roughness, metalness });
  return {
    obsidian: material(0x65594f, .86, .16),
    slate: material(0x8e8380, .8, .16),
    silver: material(0x85969c, .73, .21),
    basalt: material(0x574952, .9, .04),
    ruled: material(0xaaa19b, .8, .11),
    bronze: new T.MeshStandardMaterial({ color: 0x745a42, roughness: .55, metalness: .61 }),
    hot: new T.MeshStandardMaterial({ color: 0xca7548, emissive: 0xf55c19, emissiveIntensity: .65, roughness: .68 }),
    cold: new T.MeshStandardMaterial({ color: 0x89b0be, emissive: 0x517bbb, emissiveIntensity: .73, roughness: .58 }),
  };
}

function environment(scene, glow) {
  scene.background = new T.Color(0x101722);
  new T.TextureLoader().load('assets/duel-chamber.webp', texture => {
    texture.colorSpace = T.SRGBColorSpace;
    scene.background = texture;
    scene.backgroundIntensity = .48;
  });
  scene.fog = new T.FogExp2(0x121a27, .046);
  const tex = new T.TextureLoader().load('assets/arena-stone.webp');
  tex.colorSpace = T.SRGBColorSpace;
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  tex.repeat.set(.82, .82);
  tex.anisotropy = 4;
  const m = stoneMaterials(tex);

  const hemi = new T.HemisphereLight(0xc3def6, 0x625057, 2.40);
  scene.add(hemi);
  const main = new T.DirectionalLight(0xffe6ce, 3.45);
  main.position.set(-4.3, 6.7, 5);
  main.castShadow = true;
  Object.assign(main.shadow.camera, { left: -7.3, right: 7.3, top: 5.3, bottom: -5.3, near: .1, far: 28 });
  main.shadow.mapSize.set(1024, 1024);
  main.shadow.bias = -.00035;
  main.shadow.normalBias = .045;
  scene.add(main);
  const stencil = new T.DirectionalLight(0xb9dcff, 2.12);
  stencil.position.set(2, 4, -7);
  scene.add(stencil);
  const fill = new T.DirectionalLight(0xfde5cb, .68);
  fill.position.set(.5, 2, 6);
  scene.add(fill);
  const groundShadow = new T.MeshBasicMaterial({ map: decalMap(), transparent: true, opacity: .73, depthWrite: false });
  const base = mesh(scene, groundShadow, new T.PlaneGeometry(24, 17), 0, -1.03, 0, false);
  base.rotation.x = -Math.PI / 2;
  base.renderOrder = -1;
  mesh(scene, m.obsidian, smoothDisc(6.48, 4.12, .39), 0, -.92, .09);
  mesh(scene, m.bronze, smoothDisc(6.25, 3.86, .085), 0, -.53, .09);
  mesh(scene, m.slate, smoothDisc(5.96, 3.68, .33), 0, -.40, .09);
  mesh(scene, m.ruled, smoothDisc(5.65, 3.34, .05), 0, -.09, .09);
  const ring = new T.RingGeometry(1, 1.017, 80);
  const brass = mesh(scene, m.bronze, ring, 0, -.011, .06, false);
  brass.rotation.x = -Math.PI / 2;
  brass.scale.set(5.44, 3.21, 1);
  const inner = mesh(scene, m.bronze, ring, 0, -.008, .06, false);
  inner.rotation.x = -Math.PI / 2;
  inner.scale.set(3.55, 2.48, 1);
  const fracture = new T.MeshStandardMaterial({ color: 0x463539, emissive: 0x59271d, emissiveIntensity: .42, roughness: .8 });
  const seams = [
    [[-4.9,1.4],[-3.92,1.22],[-3.43,1.34],[-2.8,1.04],[-2.21,1.2],[-1.88,.96]],
    [[-4.2,-1.7],[-3.63,-1.3],[-3.17,-1.5],[-2.57,-1.25],[-2.14,-1.16]],
    [[-3.1,2.4],[-2.71,2.2],[-1.93,2.28],[-1.53,2.01],[-.64,2.13]],
    [[2.3,1.95],[2.67,1.64],[3.32,1.61],[3.60,1.43],[4.47,1.49]],
    [[1.63,-2.61],[2.14,-2.31],[2.35,-2.07],[2.9,-2.18],[3.37,-1.96]],
  ];
  for (const cut of seams) {
    const curve = new T.CatmullRomCurve3(cut.map(([x,z]) => v(x,-.011,z)));
    mesh(scene, fracture, new T.TubeGeometry(curve,cut.length*2,.020,4,false), 0, 0, 0, false);
  }
  const central = mesh(scene, m.bronze, new T.RingGeometry(.74, .79, 10), 0, -.006, .21, false);
  central.rotation.x = -Math.PI / 2;
  central.rotation.z = Math.PI / 10;
  const motifs = new T.Group();
  scene.add(motifs);
  const wedge = extrude(flatShape(.30, .047, .019), .008, .009, 'floor');
  for (let slot = 0; slot < 22; slot++) {
    const phi = slot * Math.PI * 2 / 22;
    const x = Math.cos(phi) * 5.22, z = Math.sin(phi) * 2.99;
    mesh(motifs, slot % 5 === 0 ? (x < 0 ? m.hot : m.cold) : m.bronze, wedge, x, .001, z, false).rotation.y = -phi;
  }
  const plinth = extrude(flatShape(2.12, .92, .15), .16, .055, 'floor');
  for (const [idx, id] of ids.entries()) {
    const [x,,z] = cardPlace[id];
    mesh(scene, m.obsidian, plinth, x, -.03, z);
    mesh(scene, m.bronze, extrude(flatShape(2.14, 1.05, .17), .026, .019, 'floor'), x, -.03, z);
    const glyphs = mesh(scene, idx ? m.cold : m.hot, new T.RingGeometry(.51, .55, 8), x, .17, z, false);
    glyphs.rotation.x = -Math.PI / 2;
    const patch = mesh(scene, idx ? m.cold : m.hot, extrude(flatShape(.63, .024, .007), .006, .005, 'floor'), x, .14, z + .35, false);
    patch.rotation.y = -sign(id) * .15;
  }

  const beam = extrude(flatShape(.87, .87, .11), .18, .04, 'floor');
  const shaft = new T.CylinderGeometry(.42, .55, 3.6, 8);
  const cap = new T.CylinderGeometry(.64, .48, .23, 8);
  const sparks = [];
  for (const [x, z, cold] of [[-5.3,-1.7,false],[5.3,-1.7,true],[-6.3,-5.7,false],[6.3,-5.7,true],[-4.5,-8.7,false],[4.5,-8.7,true],[-3.2,-11.1,false],[3.2,-11.1,true]]) {
    mesh(scene, m.obsidian, beam, x, -.72, z);
    mesh(scene, m.bronze, cap, x, -.42, z);
    mesh(scene, cold ? m.silver : m.basalt, shaft, x, 1.4, z);
    mesh(scene, m.bronze, cap, x, 3.21, z);
    mesh(scene, cold ? m.silver : m.slate, beam, x, 3.46, z);
    const top = mesh(scene, m.bronze, new T.OctahedronGeometry(.19), x, .70, z + .48, false);
    top.rotation.y = .3;
    const spark = mesh(scene, cold ? m.cold : m.hot, new T.OctahedronGeometry(.116), x, .95, z + .51, false);
    const bloom = new T.Sprite(new T.SpriteMaterial({ map: glow, color: cold ? 0x6bb2f1 : 0xff7e38, transparent: true, opacity: .27, depthWrite: false, blending: T.AdditiveBlending }));
    bloom.position.copy(spark.position); bloom.scale.setScalar(1.5);
    scene.add(bloom);
    const lamp = new T.PointLight(cold ? 0x71a4ed : 0xff7533, 10, 4.6, 1.4);
    lamp.position.set(x, .92, z + .68);
    scene.add(lamp);
    sparks.push({ spark, bloom, lamp, phase: x * 2 + z });
  }

  const archStone = extrude(flatShape(1.0, .75, .10), .89, .048);
  for (const [row, distance] of [-7,-11,-15].entries()) {
    const width = 4.92 - row * .68;
    for (let index = 0; index <= 16; index++) {
      const alpha = index / 16 * Math.PI;
      const arch = mesh(scene, index % 3 ? m.obsidian : m.slate, archStone,
        Math.cos(alpha) * width, 1.51 + Math.sin(alpha) * width * .74, distance, false);
      arch.rotation.z = alpha - Math.PI / 2;
    }
  }

  const rubble = new T.IcosahedronGeometry(.72, 0);
  for (let index = 0; index < 43; index++) {
    const direction = index % 2 ? 1 : -1, band = Math.floor(index / 2);
    const x = direction * (5.6 + Math.sin(index * 17) * 1.4);
    const z = 2.8 - band * .63;
    const rock = mesh(scene, index % 3 ? m.obsidian : m.slate, rubble, x, -.70 + Math.cos(index * 13) * .14, z, false);
    rock.rotation.set(index * .64, index * .07, index * .33);
    rock.scale.set(.4 + Math.sin(index) * .18, .27 + Math.cos(index * .53) * .14, .63 + Math.sin(index * .21) * .19);
  }
  return { sparks, materials: m };
}

export function createDuelWorld(canvas) {
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(36, 1, .1, 62);
  const renderer = new T.WebGLRenderer({ canvas, alpha: false, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.55));
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.17;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = matchMedia('(max-width: 700px)');
  const composer = new EffectComposer(renderer);
  const bloomPass = new UnrealBloomPass(new T.Vector2(320,180), .38, .52, .94);
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(bloomPass);
  composer.addPass(new OutputPass());
  const glow = glowMap();
  const shade = decalMap();
  const world = environment(scene, glow);
  const initially = performance.now();
  const effects = [];
  let action = null;
  let entered = false;
  let current = 0;
  let defeated = null;
  let width = 1;
  let height = 1;
  let stopped = false;
  let focus = 0;
  let tremor = 0;
  let yaw = 0;
  let desiredYaw = 0;
  let touch = null;
  const actors = Object.fromEntries(ids.map(id => {
    const model = buildLegend(id);
    model.root.visible = false;
    scene.add(model.root);
    const shadow = new T.Mesh(new T.PlaneGeometry(1.92,1.51), new T.MeshBasicMaterial({
      map: shade, transparent: true, opacity: .61, depthWrite: false, color: id === 'ombi' ? 0xb0866d : 0x7f9bbc,
    }));
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = .013;
    shadow.visible = false;
    scene.add(shadow);
    const illumination = new T.PointLight(color[id], 2.1, 2.65, 1.7);
    scene.add(illumination);
    return [id, { ...model, portal: portal(scene, id, glow), shadow, illumination, charged: false }];
  }));

  const dustCount = mobile.matches ? 45 : 85;
  const dustCoords = new Float32Array(dustCount * 3);
  const drift = Array.from({ length: dustCount }, (_, index) => v(Math.sin(index * 91) * 8, (index % 17) * .16, Math.sin(index * 51) * 7 - 2));
  const dustGeom = new T.BufferGeometry();
  dustGeom.setAttribute('position', new T.BufferAttribute(dustCoords, 3));
  const dust = new T.Points(dustGeom, new T.PointsMaterial({ size: .095, map: glow, color: 0xf4b783, opacity: .77,
    transparent: true, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false }));
  dust.frustumCulled = false;
  scene.add(dust);

  function resize() {
    const { clientWidth, clientHeight } = canvas.parentElement;
    if (!clientWidth || !clientHeight) return;
    if (width === clientWidth && height === clientHeight) return;
    width = clientWidth;
    height = clientHeight;
    camera.aspect = width / height;
    camera.fov = camera.aspect < 1.15 ? 47 : camera.aspect < 1.55 ? 43 : 37;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    composer.setSize(width, height);
  }
  new ResizeObserver(resize).observe(canvas.parentElement);
  resize();

  function effect(duration, update, remove) {
    effects.push({ duration, update, remove, start: current });
  }

  function ripple(point, hue, size = 1.5, duration = .62) {
    const geo = new T.RingGeometry(.81, 1, 58);
    const mat = new T.MeshBasicMaterial({ color: hue, transparent: true, opacity: .92, side: T.DoubleSide,
      depthWrite: false, blending: T.AdditiveBlending, toneMapped: false });
    const ring = mesh(scene, mat, geo, point.x, .024, point.z, false);
    ring.rotation.x = -Math.PI / 2;
    effect(duration, p => {
      ring.scale.setScalar(.078 + smoother(p) * size);
      mat.opacity = .64 * (1 - p);
    }, () => { ring.removeFromParent(); geo.dispose(); mat.dispose(); });
  }

  function throwSparks(point, hue, count = 30, energy = 1.6, duration = .86) {
    if (reduced.matches) return;
    const distribution = Array.from({ length: count }, () =>
      v((Math.random() - .5) * energy * 1.8, .32 + Math.random() * energy, (Math.random() - .5) * energy * 1.8));
    const data = new Float32Array(count * 3);
    const geo = new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(data, 3));
    const mat = new T.PointsMaterial({ color: hue, map: glow, size: .14, depthWrite: false, transparent: true,
      blending: T.AdditiveBlending, toneMapped: false });
    const twinkles = new T.Points(geo, mat);
    twinkles.frustumCulled = false;
    scene.add(twinkles);
    effect(duration, p => {
      distribution.forEach((speed, i) => {
        const y = Math.max(.035, point.y + speed.y * p - 1.62 * p ** 2);
        geo.attributes.position.setXYZ(i, point.x + speed.x * p, y, point.z + speed.z * p);
      });
      geo.attributes.position.needsUpdate = true;
      mat.opacity = .89 * Math.pow(1 - p, .6);
    }, () => { twinkles.removeFromParent(); geo.dispose(); mat.dispose(); });
  }

  function flash(point, hue, duration, diameter) {
    const light = new T.PointLight(hue, 11, 4, 1.55);
    light.position.copy(point);
    scene.add(light);
    const flare = new T.Sprite(new T.SpriteMaterial({ map: glow, color: hue, opacity: .78, transparent: true, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false }));
    flare.position.copy(point);
    scene.add(flare);
    effect(duration, p => {
      const amount = (1 - p) ** 2;
      flare.scale.setScalar(diameter * (.39 + .61 * p));
      flare.material.opacity = .59 * amount;
      light.intensity = 12 * amount;
    }, () => { light.removeFromParent(); flare.removeFromParent(); flare.material.dispose(); });
  }

  function bolt(start, end, hue) {
    const center = start.clone().lerp(end, .5).add(v(0,.37,0));
    const points = new T.QuadraticBezierCurve3(start, center, end).getPoints(18);
    const geometry = new T.BufferGeometry().setFromPoints(points);
    const material = new T.LineBasicMaterial({ color: hue, transparent: true, blending: T.AdditiveBlending, depthWrite: false });
    const trace = new T.Line(geometry, material);
    scene.add(trace);
    effect(.47, p => {
      const boundary = Math.min(points.length, 2 + Math.floor(p * 40));
      const first = Math.max(0, boundary - 8);
      geometry.setDrawRange(first, boundary - first);
      material.opacity = (1 - p) * .95;
    }, () => { trace.removeFromParent(); geometry.dispose(); material.dispose(); });
  }

  function pillars(point, maximum = .67) {
    const geometry = extrude(flatShape(.28,.26,.042), maximum, .035, 'floor');
    const material = new T.MeshStandardMaterial({ color: 0x87a5c3, emissive: 0x537a9a, emissiveIntensity: .65, roughness: .72,
      transparent: true, depthWrite: false });
    const barrier = new T.Group();
    scene.add(barrier);
    const { x, z } = point;
    for (let shard = -2; shard <= 2; shard++) {
      const post = mesh(barrier, material, geometry, x - Math.abs(shard) * .097, .02, z + shard * .26, false);
      post.rotation.y = shard * .27;
      post.scale.y = .76 + Math.cos(shard) * .31;
    }
    effect(.89, p => {
      barrier.scale.y = Math.max(.045, smoother(p * 3.5));
      material.opacity = p < .55 ? .90 : (1 - p) * 2;
    }, () => { barrier.removeFromParent(); geometry.dispose(); material.dispose(); });
  }

  function setPose(id, base, mode, progress = 0, size = 1, direction = face[id], raise = 0) {
    const actor = actors[id];
    actor.root.visible = true;
    actor.root.position.copy(base).add(v(0,raise,0));
    actor.root.rotation.y = direction;
    actor.root.scale.setScalar(actor.scale * size);
    actor.shadow.visible = size > .21;
    actor.shadow.position.x = base.x;
    actor.shadow.position.z = base.z;
    actor.shadow.scale.setScalar(size * (1 + raise * .12));
    actor.shadow.material.opacity = .76 * Math.max(.09, 1 - raise * 1.4);
    actor.illumination.position.copy(actor.root.position).add(v(0,.79,.53));
    actor.illumination.intensity = actor.charged ? 5.6 : 1.42;
    actor.pose({ t: current, action: mode, progress, charged: actor.charged, facing: sign(id) });
  }

  function triggerOnce(segment, name, reached, run) {
    if (!reached || segment.events.has(name)) return;
    segment.events.add(name);
    run();
  }

  function entry(segment, fraction) {
    for (const [index, id] of ids.entries()) {
      const actor = actors[id];
      const p = clamp((fraction - index * .17 - .10) / .64);
      const flashReady = fraction > index * .17 + .078;
      const portalHit = v(...cardPlace[id]).add(v(0,1.26,.24));
      triggerOnce(segment, id + 'portal', flashReady, () => {
        flash(portalHit, color[id], .67, 1.88);
        throwSparks(portalHit, color[id], 30, 1.46, .78);
        segment.notify?.('portal', id);
      });
      actor.portal.wash.material.opacity = .08 + Math.sin(p * Math.PI) * .69;
      actor.portal.front.material.color.setScalar(1 - p * .41);
      if (p === 0) continue;
      const where = v(...cardPlace[id]).lerp(v(...place[id]), smoother(p));
      where.y = p < .53 ? (1 - p / .53) * .23 : .02;
      const size = .19 + Math.min(1, smoother(p * 1.9)) * .81;
      const step = reduced.matches ? 0 : Math.max(0, Math.sin(p * Math.PI * 3)) * .10;
      setPose(id, where, 'enter', p, size, face[id] * smoother(p), step);
      triggerOnce(segment, id + 'land', p > .66, () => {
        ripple(v(...place[id]), color[id], .89, .55);
        throwSparks(v(...place[id]), color[id], 14, .63, .58);
        segment.notify?.('land', id);
      });
    }
  }

  function strike(segment, p) {
    const id = segment.id;
    const enemy = rival(id);
    const source = v(...place[id]);
    const target = v(...place[enemy]);
    const speed = reduced.matches ? 0 : id === 'ombi' ? 0.71 : .18;
    const t = p < .40 ? smoother((p - .14) / .26) : 1 - smoother((p - .53) / .44);
    const leap = id === 'ombi' && !reduced.matches ? Math.sin(clamp((p - .14) / .48) * Math.PI) * .43 : 0;
    setPose(id, source.clone().lerp(target, t * speed), 'attack', p, 1, face[id] + sign(id) * t * .17, leap);
    const contact = id === 'ombi' ? .42 : .60;
    const hurt = clamp((p - contact) / .42);
    if (p >= contact) setPose(enemy, target.add(v(sign(id) * Math.sin(hurt * Math.PI) * .24,0,0)), 'hit', hurt);
    triggerOnce(segment, 'swing', p >= .22, () => {
      segment.notify?.('swing', id);
      if (id !== 'ombi') return;
      bolt(source.clone().add(v(0,.82,.39)), target.clone().add(v(0,1.12,.15)), color[id]);
    });
    triggerOnce(segment, 'ground', p >= .52 && id === 'tuffel', () => {
      ripple(source, color[id], 3.32, .56);
      ripple(source, 0xd3eaff, 2.83, .67);
      throwSparks(source, color[id], 34, 1.69, .79);
      tremor = current + .30;
      segment.notify?.('slam', id);
    });
    triggerOnce(segment, 'impact', p >= contact, () => {
      const origin = v(...place[enemy]);
      flash(origin.clone().add(v(0,.78,.26)), color[id], .42, segment.guarded ? 1.21 : 1.65);
      throwSparks(origin.clone().add(v(0,.53,.23)), color[id], segment.guarded ? 22 : 33, 1.45, .68);
      ripple(origin, color[id], .87);
      if (segment.guarded && !reduced.matches) pillars(origin, .44);
      segment.notify?.('impact', id);
    });
  }

  function awakening(segment, p) {
    const { id } = segment;
    const point = v(...place[id]);
    const actor = actors[id];
    setPose(id, point, 'wake', p);
    actor.illumination.intensity += Math.sin(Math.PI * p) * 12;
    triggerOnce(segment, 'charge', p >= .08, () => {
      ripple(point, color[id], 1.6, .82);
      segment.notify?.('charge', id);
    });
    triggerOnce(segment, 'awake', p >= .53, () => {
      actor.charged = true;
      ripple(point, color[id], 2.05, .71);
      flash(point.clone().add(v(0,.91,.2)), color[id], .59, 2.19);
      throwSparks(point.clone().add(v(0,.64,.04)), color[id], 47, 2.1, .89);
      if (id === 'tuffel') pillars(point);
      else bolt(point.clone().add(v(0,.63,.1)), point.clone().add(v(.27,2.1,.13)), 0xffa354);
      segment.notify?.('awake', id);
    });
  }

  function guarding(segment, p) {
    const { id } = segment;
    setPose(id, v(...place[id]), 'guard', p);
    triggerOnce(segment, 'guard', p > .23, () => {
      ripple(v(...place[id]), color[id], 1.37, .65);
      if (id === 'tuffel') pillars(v(...place[id]), .54);
      segment.notify?.('guard', id);
    });
  }

  function ending(segment, p) {
    if (!segment.id) return;
    setPose(segment.id, v(...place[segment.id]), 'fall', reduced.matches ? 1 : smoother(p));
    triggerOnce(segment, 'end', p > .58, () => {
      const origin = v(...place[segment.id]);
      throwSparks(origin, color[segment.id], 20, .92, .62);
      ripple(origin, color[segment.id], 1.29, .66);
      segment.notify?.('fall', segment.id);
    });
  }

  function tick(now) {
    requestAnimationFrame(tick);
    if (stopped) return;
    current = (now - initially) * .001;
    const still = reduced.matches;
    const breathe = still ? 0 : Math.sin(current * .37) * .10;
    const start = still || !action ? 0 : clamp((now - action.start) / action.duration);
    const shift = action?.type === 'wake' ? Math.sin(start * Math.PI) * sign(action.id) * -.48 : 0;
    const magnify = aboveStage(camera.aspect);
    const targetFocus = !still && (entered || action?.type === 'intro') ? .69 : 0;
    focus = focus * .935 + targetFocus * .065;
    const shake = still ? 0 : Math.max(0, tremor - current) / .30;
    yaw = still ? desiredYaw : yaw * .90 + desiredYaw * .10;
    const distance = 9.40 + magnify - focus;
    camera.position.set(Math.sin(yaw) * distance + shift + breathe + Math.sin(current * 86) * shake * .061,
      3.18 + magnify * .23 - focus * .31 + Math.cos(current * 63) * shake * .068, Math.cos(yaw) * distance);
    camera.lookAt(shift * .47, 1.13 + magnify * .012, -.095);

    for (const id of ids) {
      const actor = actors[id];
      actor.portal.root.position.y = cardPlace[id][1] + (still ? 0 : Math.sin(current * 1.73 + sign(id)) * .041);
      actor.portal.wash.material.opacity = .08 + (still ? 0 : Math.sin(current * 2.21) * .029);
      if (entered) setPose(id, v(...place[id]), defeated === id ? 'fall' : 'idle', defeated === id ? 1 : 0);
    }
    if (action) {
      const p = clamp((now - action.start) / action.duration);
      if (action.type === 'intro') entry(action, p);
      if (action.type === 'attack') strike(action, p);
      if (action.type === 'wake') awakening(action, p);
      if (action.type === 'guard') guarding(action, p);
      if (action.type === 'result') ending(action, p);
      if (p >= 1) {
        if (action.type === 'intro') entered = true;
        if (action.type === 'result') defeated = action.id;
        action.done();
        action = null;
      }
    }

    dust.visible = !still;
    if (!still) {
      drift.forEach((origin, i) => {
        const time = current * (.033 + i % 4 * .021);
        dustGeom.attributes.position.setXYZ(i, origin.x + .21 * Math.sin(time + i), (origin.y + time * .61) % 3.96, origin.z + .17 * Math.cos(time));
      });
      dustGeom.attributes.position.needsUpdate = true;
      for (const { spark, bloom, lamp, phase } of world.sparks) {
        lamp.intensity = 10.1 + Math.sin(current * 5.1 + phase) * 1.31;
        bloom.material.opacity = .31 + Math.cos(current * 3.9 + phase) * .055;
        spark.rotation.y = current * .38;
      }
    }
    for (let i = effects.length - 1; i >= 0; i--) {
      const item = effects[i], p = clamp((current - item.start) / item.duration);
      item.update(p);
      if (p < 1) continue;
      effects.splice(i, 1);
      item.remove();
    }
    if (mobile.matches || reduced.matches) renderer.render(scene, camera);
    else composer.render();
  }

  function aboveStage(aspect) {
    return Math.max(0, 1.62 - aspect) * 4.06;
  }

  canvas.addEventListener('pointerdown', event => {
    if (event.button !== 0 || !event.isPrimary) return;
    touch = { id: event.pointerId, x: event.clientX, yaw: desiredYaw };
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove', event => {
    if (touch?.id !== event.pointerId) return;
    desiredYaw = T.MathUtils.clamp(touch.yaw + (touch.x - event.clientX) * .0035, -.43, .43);
  });
  canvas.addEventListener('lostpointercapture', () => { touch = null; });
  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    stopped = true;
    if (action) {
      action.done();
      action = null;
    }
    canvas.dispatchEvent(new Event('arena-unavailable'));
  });
  canvas.addEventListener('webglcontextrestored', () => {
    stopped = false;
    canvas.dispatchEvent(new Event('arena-restored'));
  });
  requestAnimationFrame(tick);
  return {
    run(type, id, options = {}) {
      return new Promise(resolve => {
        if (action) action.done();
        action = { type, id, duration: reduced.matches ? Math.min(350, MOTION[type]) : MOTION[type],
          start: performance.now(), done: resolve, events: new Set(), ...options };
        if (stopped) {
          options.notify?.(type === 'attack' ? 'impact' : type === 'wake' ? 'awake' : type, id);
          action = null;
          resolve();
        }
      });
    },
    reset() {
      if (action) action.done();
      action = null;
      entered = false;
      defeated = null;
      desiredYaw = 0;
      for (const effect of effects.splice(0)) effect.remove();
      for (const id of ids) {
        const actor = actors[id];
        actor.root.visible = false;
        actor.shadow.visible = false;
        actor.charged = false;
        actor.portal.front.material.color.setScalar(1);
        actor.illumination.intensity = 0;
      }
    },
  };
}
