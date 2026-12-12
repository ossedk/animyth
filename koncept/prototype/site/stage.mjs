// The 3D stage on a legend's page: the same model and the same living rig the game uses, alone on a lit plinth.
import * as T from '../../showcase/vendor/three/build/three.module.min.js';
import { loadLegendModels, buildLegendModel } from '../legend-models.mjs';

function dot() {
  const canvas = document.createElement('canvas'); canvas.width = canvas.height = 64;
  const pen = canvas.getContext('2d'), light = pen.createRadialGradient(32, 32, 0, 32, 32, 32);
  light.addColorStop(0, '#fff'); light.addColorStop(.3, 'rgba(255,255,255,.7)'); light.addColorStop(1, 'rgba(255,255,255,0)');
  pen.fillStyle = light; pen.fillRect(0, 0, 64, 64);
  return new T.CanvasTexture(canvas);
}

function breath(scene, reach, renderer) {
  const count = 900, spots = new Float32Array(count * 3), lives = new Float32Array(count).fill(1), sizes = new Float32Array(count);
  const speeds = Array.from({ length: count }, () => new T.Vector3()), spans = new Float32Array(count).fill(1), kinds = new Float32Array(count);
  const shape = new T.BufferGeometry();
  shape.setAttribute('position', new T.BufferAttribute(spots, 3)); shape.setAttribute('life', new T.BufferAttribute(lives, 1));
  shape.setAttribute('size', new T.BufferAttribute(sizes, 1)); shape.setAttribute('kind', new T.BufferAttribute(kinds, 1));
  const flames = new T.Points(shape, new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending,
    uniforms: { map: { value: dot() }, tall: { value: 600 } },
    vertexShader: `attribute float life; attribute float size; attribute float kind; uniform float tall; varying float age; varying float spark;
      void main(){ age = life; spark = kind; vec4 seen = modelViewMatrix * vec4(position, 1.);
        float grow = kind > .5 ? 1. - life * .6 : .55 + 2.0 * life;
        gl_PointSize = life >= 1. ? 0. : size * grow * tall / -seen.z; gl_Position = projectionMatrix * seen; }`,
    fragmentShader: `uniform sampler2D map; varying float age; varying float spark;
      void main(){ float soft = texture2D(map, gl_PointCoord).a;
        vec3 heat = mix(vec3(1., .88, .5), vec3(1., .56, .1), smoothstep(0., .2, age));
        heat = mix(heat, vec3(.95, .2, .03), smoothstep(.2, .6, age)); heat = mix(heat, vec3(.22, .03, .01), smoothstep(.55, 1., age));
        float fade = smoothstep(0., .025, age) * pow(1. - age, spark > .5 ? .6 : 1.2);
        gl_FragColor = vec4(heat * (spark > .5 ? 1.6 : 1.), soft * fade * (spark > .5 ? 1. : .42)); }` }));
  flames.frustumCulled = false; scene.add(flames);
  const glow = new T.PointLight(0xff8a2a, 0, reach * 6, 1.6); scene.add(glow);
  let next = 0, owed = 0;
  const side = new T.Vector3(), over = new T.Vector3(), lift = new T.Vector3(0, 1, 0);
  const born = (at, way, speed, spread, span, size, kind) => {
    const n = next; next = (next + 1) % count;
    side.crossVectors(way, lift).normalize(); over.crossVectors(side, way);
    const around = Math.random() * 6.283, wide = Math.sqrt(Math.random()) * spread;
    speeds[n].copy(way).addScaledVector(side, Math.cos(around) * wide).addScaledVector(over, Math.sin(around) * wide).multiplyScalar(speed);
    spots[n * 3] = at.x; spots[n * 3 + 1] = at.y; spots[n * 3 + 2] = at.z;
    lives[n] = 0; spans[n] = span; sizes[n] = size; kinds[n] = kind;
  };
  return { update(dt, at, way, pouring, drawing) {
    flames.material.uniforms.tall.value = renderer.domElement.height * 1.87;
    owed += dt * (pouring * 760 + drawing * 30);
    while (owed >= 1) { owed -= 1;
      if (pouring) {
        const ember = Math.random() < .16;
        born(at, way, reach * (ember ? 2.4 + Math.random() * 2.6 : 2.5 + Math.random() * 1.2), ember ? .36 : .12, ember ? .7 + Math.random() * .5 : .42 + Math.random() * .26, reach * (ember ? .012 : .05 + Math.random() * .035), ember ? 1 : 0);
      } else born(at, way, reach * .12, 1.4, .3 + Math.random() * .2, reach * .03, 1);
    }
    for (let n = 0; n < count; n++) {
      if (lives[n] >= 1) continue;
      lives[n] = Math.min(1, lives[n] + dt / spans[n]);
      const drag = kinds[n] > .5 ? .6 : 2.6; speeds[n].multiplyScalar(Math.max(0, 1 - drag * dt)); speeds[n].y += reach * (kinds[n] > .5 ? -.9 : 1.5) * dt * lives[n];
      spots[n * 3] += speeds[n].x * dt; spots[n * 3 + 1] += speeds[n].y * dt; spots[n * 3 + 2] += speeds[n].z * dt;
    }
    shape.attributes.position.needsUpdate = shape.attributes.life.needsUpdate = shape.attributes.size.needsUpdate = shape.attributes.kind.needsUpdate = true;
    glow.position.copy(at).addScaledVector(way, reach * .5);
    glow.intensity += ((pouring * 34 + drawing * 5) * (.85 + .15 * Math.sin(performance.now() * .06)) - glow.intensity) * Math.min(1, dt * 14);
  } };
}

export async function mount({ canvas, id, root, hue = '#e7b96f', calm = false }) {
  // The game asks for its files from its own folder; from here they are a few folders up.
  T.DefaultLoadingManager.setURLModifier(url => url.startsWith('assets/') ? root + url : url);
  await loadLegendModels([id]);
  const rig = buildLegendModel(id);
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.outputColorSpace = T.SRGBColorSpace; renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;
  const scene = new T.Scene(), tone = new T.Color(hue);
  scene.add(new T.HemisphereLight(0xfff4e0, 0x20242e, 2.6));
  const key = new T.DirectionalLight(0xfff0d8, 4.2); key.position.set(2.4, 4.5, 3.2); key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: .5, far: 14 }); key.shadow.bias = -.0004; scene.add(key);
  const rim = new T.DirectionalLight(tone, 5); rim.position.set(-3, 2.2, -3.4); scene.add(rim);
  const fill = new T.PointLight(tone, 6, 8, 1.6); fill.position.set(0, .3, 1.6); scene.add(fill);

  const turn = new T.Group(); scene.add(turn);
  turn.add(rig.root);
  rig.root.scale.multiplyScalar(rig.scale ?? 1);
  rig.pose({ t: 0, action: 'idle', progress: 0, charged: false, facing: 1, recoil: 0 });
  rig.root.updateMatrixWorld(true);
  const box = new T.Box3().setFromObject(rig.root), size = box.getSize(new T.Vector3()), middle = box.getCenter(new T.Vector3());
  rig.root.position.x -= middle.x; rig.root.position.z -= middle.z; rig.root.position.y -= box.min.y;
  const reach = Math.max(size.x, size.z, size.y * .8);

  // The plinth: a disc of stone with a ring of the realm's light, and a soft pool of light under the legend.
  const plinth = new T.Mesh(new T.CylinderGeometry(reach * .72, reach * .8, reach * .09, 64), new T.MeshStandardMaterial({ color: 0x14171e, roughness: .55, metalness: .45 }));
  plinth.position.y = -reach * .045; plinth.receiveShadow = true; turn.add(plinth);
  const ring = new T.Mesh(new T.TorusGeometry(reach * .74, reach * .01, 12, 96), new T.MeshBasicMaterial({ color: tone })); ring.rotation.x = Math.PI / 2; ring.position.y = .002; turn.add(ring);
  const pool = new T.Mesh(new T.CircleGeometry(reach * 2.6, 48), new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { tone: { value: tone } },
    vertexShader: 'varying vec2 at; void main(){ at = uv - .5; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: 'uniform vec3 tone; varying vec2 at; void main(){ float d = length(at) * 2.; gl_FragColor = vec4(tone, smoothstep(1., .1, d) * .34); }' }));
  pool.rotation.x = -Math.PI / 2; pool.position.y = -reach * .09; scene.add(pool);
  // Sparks rise around the plinth.
  const count = 70, spots = new Float32Array(count * 3), seeds = Array.from({ length: count }, () => [Math.random() * 6.28, .5 + Math.random() * 1.1, Math.random()]);
  const sparks = new T.Points(new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(spots, 3)), new T.PointsMaterial({ color: tone, size: reach * .06, map: dot(), transparent: true, opacity: .8, blending: T.AdditiveBlending, depthWrite: false }));
  scene.add(sparks);

  const camera = new T.PerspectiveCamera(30, 1, .1, 60), aim = new T.Vector3(0, size.y * .48, 0);
  const frame = () => {
    const wide = canvas.clientWidth, tall = canvas.clientHeight; if (!wide || !tall) return;
    renderer.setSize(wide, tall, false); camera.aspect = wide / tall;
    const half = Math.tan(camera.fov * Math.PI / 360), need = Math.max(size.y * .62 / half, reach * (camera.aspect < 1 ? .56 : .78) / (half * camera.aspect));
    camera.position.set(0, size.y * .62, need * 1.18); camera.lookAt(aim); camera.updateProjectionMatrix();
  };
  frame(); new ResizeObserver(frame).observe(canvas);

  // Drag to turn; it keeps a little of the spin when you let go.
  let angle = id==='leviarch' ? -1.32 : -.5, spin = calm ? 0 : .25, grabbed = null;
  canvas.addEventListener('pointerdown', event => { grabbed = event.clientX; spin = 0; canvas.setPointerCapture(event.pointerId); });
  canvas.addEventListener('pointermove', event => { if (grabbed === null) return; const by = (event.clientX - grabbed) * .011; angle += by; spin = by * 30; grabbed = event.clientX; });
  for (const kind of ['pointerup', 'pointercancel']) canvas.addEventListener(kind, () => { grabbed = null; });

  // A legend that breathes fire does it here too: the breath pours from its jaws, lights the plinth and dies away as smoke.
  const fire = rig.mouth ? breath(scene, reach, renderer) : null;
  const jaws = new T.Vector3(), way = new T.Vector3();
  let move = null, shown = true, last = performance.now(), clock = 0, rise = 0;
  new IntersectionObserver(([entry]) => { shown = entry.isIntersecting; }).observe(canvas);
  const lengths = { cheer: 1.5, attack: fire ? 2.3 : 1.15, hit: .8 };
  renderer.setAnimationLoop(now => {
    const dt = Math.min(.05, (now - last) / 1000); last = now; if (!shown) return;
    clock += dt; rise = Math.min(1, rise + dt / 1.1);
    if (grabbed === null) { angle += spin * dt; spin += ((calm ? 0 : .25) - spin) * dt * .8; }
    turn.rotation.y = angle;
    let action = 'idle', progress = 0;
    if (move) { progress = (clock - move.at) / lengths[move.name]; if (progress >= 1) move = null; else action = move.name; }
    try { rig.pose({ t: calm ? 0 : clock, calm, action, progress: move ? progress : 0, charged: false, facing: 1, recoil: 0, power: .7 }); } catch { move = null; }
    // Stepping out of the card: it rises and grows into place.
    const ease = 1 - Math.pow(1 - rise, 3); turn.scale.setScalar(.6 + .4 * ease); turn.position.y = (1 - ease) * -size.y * .5;
    for (let n = 0; n < count; n++) { const [around, far, start] = seeds[n], lift = (clock * .12 + start) % 1; spots[n * 3] = Math.cos(around + clock * .2) * reach * far; spots[n * 3 + 1] = lift * size.y * 1.5; spots[n * 3 + 2] = Math.sin(around + clock * .2) * reach * far; }
    sparks.geometry.attributes.position.needsUpdate = true; sparks.material.opacity = .8 * ease;
    if (fire) {
      const pouring = action === 'attack' ? Math.min(1, Math.max(0, (progress - .585) / .03)) * Math.min(1, Math.max(0, (.83 - progress) / .05)) : 0;
      const drawing = action === 'attack' ? Math.min(1, Math.max(0, (progress - .3) / .2)) * (progress < .585 ? 1 : 0) : 0;
      scene.updateMatrixWorld(true); rig.mouth(jaws, way);
      way.y = Math.max(way.y, -.16); way.normalize();
      fire.update(dt, jaws, way, pouring, drawing);
    }
    renderer.render(scene, camera);
  });
  // A new move waits until a breath is spent. "blow" is how many seconds into a strike it lands, for the sound.
  return { blow: lengths.attack * .59, breathes: Boolean(fire), act(name) { if (!lengths[name] || (fire && move?.name === 'attack'))return false; move={name,at:clock};return true; } };
}
