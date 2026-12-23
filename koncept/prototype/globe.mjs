// The world of Kalyra: an explorable globe that opens the game.
// Bundled to globe.bundle.js; exposes window.Animyth.world = { open, close }.
import * as T from '../showcase/vendor/three/build/three.module.min.js';
import { GLTFLoader } from '../showcase/vendor/three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from '../showcase/vendor/three/addons/libs/meshopt_decoder.module.js';
import { handheld } from './device.mjs';
import { faceForward } from './model-turns.mjs';
import { islands, locations, reached, crossing, paint } from './world-life.mjs';

const { cards, factions, playable } = window.Animyth;
const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;

// u,v are positions on assets/world/surface.webp (0..1 from the left, 0..1 from the top).
const realmSpecs = [
  { id: 'ember', u: .136, v: .543, mark: [.075, .47], size: .25, line: 'Forges that never cool, rivers that glow after dark.' },
  { id: 'tide', u: .325, v: .536, mark: [.282, .555], size: .2, line: 'A shallow sea of reefs, lanterns and one hungry whirlpool.' },
  { id: 'grove', u: .443, v: .514, mark: [.414, .53], size: .27, line: 'Trees older than the map, with villages in their branches.' },
  { id: 'bastion', u: .607, v: .486, mark: [.607, .414], size: .24, line: 'Walls built by those who decided nothing else would fall.' },
  { id: 'lumen', u: .743, v: .514, mark: [.779, .457], size: .24, line: 'Dunes of pale gold where the crystals sing at noon.' },
  { id: 'veil', u: .9, v: .514, mark: [.896, .526], size: .22, line: 'Moonlit lakes under a mist that remembers your name.' },
];

const DISPLACE = .045;
const onSphere = (u, v, r = 1) => {
  const phi = u * Math.PI * 2, theta = v * Math.PI;
  return new T.Vector3(-Math.cos(phi) * Math.sin(theta), Math.cos(theta), Math.sin(phi) * Math.sin(theta)).multiplyScalar(r);
};

const noise = `
float hash(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float vnoise(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
  return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fbm(vec3 p){ float a=.5, s=0.; for(int i=0;i<5;i++){ s+=a*vnoise(p); p=p*2.03+vec3(1.7,9.2,3.1); a*=.5; } return s; }`;

function surfaceMaterial(map, data, light, life) {
  return new T.ShaderMaterial({
    uniforms: { uMap: { value: map }, uData: { value: data }, uTime: { value: 0 }, uLight: { value: light }, uLife:{value:life},
      uTexel: { value: new T.Vector2(1 / 2048, 1 / 1024) }, uDisp: { value: DISPLACE } },
    vertexShader: `
      uniform sampler2D uData; uniform float uDisp;
      varying vec2 vUv; varying vec3 vN, vT, vB, vW;
      float height(vec2 uv){ vec4 d=texture2D(uData,uv); return d.r*(.3+.7*d.g); }
      void main(){
        vUv=uv;
        vec3 t=normalize(cross(vec3(0.,1.,0.),normal)+vec3(1e-5,0.,0.)), b=cross(normal,t);
        mat3 m=mat3(modelMatrix);
        vN=normalize(m*normal); vT=normalize(m*t); vB=normalize(m*b);
        vec4 w=modelMatrix*vec4(position*(1.+uDisp*height(uv)),1.);
        vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w;
      }`,
    fragmentShader: `
      uniform sampler2D uMap, uData, uLife; uniform float uTime, uDisp; uniform vec3 uLight; uniform vec2 uTexel;
      varying vec2 vUv; varying vec3 vN, vT, vB, vW;
      ${noise}
      float height(vec2 uv){ vec4 d=texture2D(uData,uv); return d.r*(.3+.7*d.g); }
      void main(){
        vec3 col=texture2D(uMap,vUv).rgb; vec4 d=texture2D(uData,vUv);
        float land=smoothstep(.42,.6,d.r), water=1.-land;
        float e=2.2;
        float dx=height(vUv+vec2(uTexel.x*e,0.))-height(vUv-vec2(uTexel.x*e,0.));
        float dy=height(vUv+vec2(0.,uTexel.y*e))-height(vUv-vec2(0.,uTexel.y*e));
        vec3 N=normalize(vN), V=normalize(cameraPosition-vW);
        vec3 n=normalize(N-(vT*dx+vB*dy)*7.5*land);
        // Gentle swell on open water.
        float swell=fbm(vec3(vUv*vec2(96.,48.),uTime*.11));
        n=normalize(n+(vT*(swell-.5)+vB*(fbm(vec3(vUv.yx*vec2(60.,110.),uTime*.09))-.5))*.16*water);
        float diff=dot(n,uLight);
        float lit=smoothstep(-.55,.85,diff);
        vec3 c=col*mix(.34,1.22,lit);
        c+=col*col*.35*pow(max(diff,0.),2.)*land;                       // sunlit richness on land
        float spec=pow(max(dot(reflect(-uLight,n),V),0.),46.);
        c+=vec3(1.,.93,.78)*spec*.55*water;
        float shore=smoothstep(.1,.34,d.r)*(1.-smoothstep(.34,.5,d.r));
        c+=vec3(.75,.95,.95)*shore*(.12+.16*(.5+.5*sin(d.r*52.-uTime*1.7+swell*6.)));
        // Lava and crystal light keep glowing on their own.
        float lava=smoothstep(.3,.62,col.r-col.b)*smoothstep(.5,.9,col.r)*(1.-smoothstep(.62,.8,col.g/max(col.r,.01)));
        c+=col*lava*(.55+.45*sin(uTime*1.6+vUv.x*90.+vUv.y*70.))*1.25;
        // The Hollow drains the land. Warmth travels outwards from the exact
        // places that the player restored. Tide carries its lanterns on water.
        vec4 bloom=texture2D(uLife,vec2(vUv.x,(vUv.y-.25)*2.));
        float bank=max(land,1.-smoothstep(.049,.1,length((vUv-vec2(.302,.482))*vec2(1.0,.62))));
        float awake=smoothstep(.03,.93,bloom.a+.12*(swell-.5));
        float luma=dot(c,vec3(.21,.72,.07));
        vec3 hush=mix(c,vec3(.52,.67,.91)*luma,.72)*.66;
        c=mix(c,hush,bank*(1.-awake));
        float tideGlow=.74+.26*sin(uTime*1.8+vUv.x*92.-vUv.y*49.);
        // Keep the dunes and reef textured even in direct sun. Only the ink
        // of a leaf or lantern can cross the emissive threshold, not its halo.
        float ink=smoothstep(.89,.99,bloom.a)*smoothstep(.80,.97,max(bloom.r,max(bloom.g,bloom.b)));
        vec3 pigment=bloom.rgb*bloom.rgb;
        c=c/(1.+c*.49*awake)+awake*pigment*(.075+.08*tideGlow);
        c=mix(c,pigment*(.56+.32*tideGlow),ink*.8)+ink*.09*pigment;
        float fres=pow(1.-max(dot(N,V),0.),2.6);
        c+=vec3(.45,.74,1.)*fres*.3+vec3(1.,.84,.55)*pow(fres,6.)*.35;
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`,
  });
}

function cloudMaterial(light) {
  return new T.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { uTime: { value: 0 }, uLight: { value: light } },
    vertexShader: `varying vec3 vP, vN, vW; void main(){ vP=position; vN=normalize(mat3(modelMatrix)*normal);
      vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `uniform float uTime; uniform vec3 uLight; varying vec3 vP, vN, vW;
      ${noise}
      void main(){
        vec3 p=vP*2.6+vec3(uTime*.012,0.,uTime*.007);
        float n=fbm(p)+.32*fbm(p*3.1+4.);
        float a=smoothstep(.74,.9,n)*(1.-smoothstep(.55,.95,abs(vP.y)));
        float lit=smoothstep(-.4,.8,dot(normalize(vN),uLight));
        float edge=pow(1.-max(dot(normalize(vN),normalize(cameraPosition-vW)),0.),2.);
        gl_FragColor=vec4(mix(vec3(.5,.56,.68),vec3(1.,.98,.94),lit)+edge*.12,a*.8);
        #include <colorspace_fragment>
      }`,
  });
}

function atmosphereMaterial() {
  return new T.ShaderMaterial({
    side: T.BackSide, transparent: true, depthWrite: false, blending: T.AdditiveBlending,
    vertexShader: `varying vec3 vN; void main(){ vN=normalize(normalMatrix*normal); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `varying vec3 vN; void main(){ float i=pow(clamp(.74+vN.z,0.,1.),4.4);
      gl_FragColor=vec4(mix(vec3(.4,.7,1.),vec3(1.,.9,.62),i)*i*.62,1.); }`,
  });
}

function canvasTexture(size, draw) {
  const canvas = document.createElement('canvas'); canvas.width = canvas.height = size;
  draw(canvas.getContext('2d'), size);
  const texture = new T.CanvasTexture(canvas); texture.colorSpace = T.SRGBColorSpace; return texture;
}
const dotTexture = () => canvasTexture(64, (g, s) => {
  const fill = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  fill.addColorStop(0, '#fff'); fill.addColorStop(.25, '#ffe9a8'); fill.addColorStop(1, '#ffb84000');
  g.fillStyle = fill; g.fillRect(0, 0, s, s);
});
const haloTexture = () => canvasTexture(512, (g, s) => {
  const c = s / 2, fill = g.createRadialGradient(c, c, 0, c, c, c);
  fill.addColorStop(0, '#fff6d8'); fill.addColorStop(.55, '#fff0c8ee'); fill.addColorStop(.6, '#ffe2a070'); fill.addColorStop(.68, '#ffd98a26');
  fill.addColorStop(.705, '#fff3cfa0'); fill.addColorStop(.73, '#ffd98a20'); fill.addColorStop(1, '#ffd98a00');
  g.fillStyle = fill; g.fillRect(0, 0, s, s);
});

function motes(texture) {
  const count = 620, position = new Float32Array(count * 3), phase = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    // Two bright arcs, like a broken ring.
    const arc = i % 2 ? Math.PI : 0, angle = arc + (Math.random() - .5) * 2.1 + (Math.random() - .5) * .6;
    const radius = 1.62 + Math.random() * .34 + Math.pow(Math.random(), 3) * .4;
    position.set([Math.cos(angle) * radius, (Math.random() - .5) * .16 * radius, Math.sin(angle) * radius], i * 3);
    phase[i] = Math.random() * 6.28;
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position', new T.BufferAttribute(position, 3));
  geometry.setAttribute('phase', new T.BufferAttribute(phase, 1));
  const material = new T.ShaderMaterial({
    transparent: true, depthWrite: false, blending: T.AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uMap: { value: texture }, uScale: { value: 1 } },
    vertexShader: `attribute float phase; uniform float uTime, uScale; varying float vA;
      void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); vA=.45+.55*sin(uTime*1.8+phase);
        gl_PointSize=uScale*(9.+7.*fract(phase*3.7))/-mv.z; gl_Position=projectionMatrix*mv; }`,
    fragmentShader: `uniform sampler2D uMap; varying float vA; void main(){ gl_FragColor=texture2D(uMap,gl_PointCoord)*vec4(1.,.86,.5,vA); }`,
  });
  return new T.Points(geometry, material);
}

// Water spilling off the Tide sea, as in the concept painting.
function falls(texture, anchors) {
  const per = 150, count = anchors.length * per, position = new Float32Array(count * 3), seed = new Float32Array(count);
  for (let i = 0; i < count; i++) seed[i] = Math.random();
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position', new T.BufferAttribute(position, 3));
  geometry.setAttribute('seed', new T.BufferAttribute(seed, 1));
  const material = new T.ShaderMaterial({
    transparent: true, depthWrite: false, blending: T.AdditiveBlending,
    uniforms: { uMap: { value: texture }, uScale: { value: 1 } },
    vertexShader: `attribute float seed; uniform float uScale; varying float vA;
      void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); vA=seed; gl_PointSize=uScale*(5.+8.*seed)/-mv.z; gl_Position=projectionMatrix*mv; }`,
    fragmentShader: `uniform sampler2D uMap; varying float vA; void main(){ float a=texture2D(uMap,gl_PointCoord).a; gl_FragColor=vec4(.62,.9,1.,a*.34*(.4+vA)); }`,
  });
  const points = new T.Points(geometry, material); points.frustumCulled = false;
  const world = new T.Vector3();
  points.userData.update = (globe, time) => {
    anchors.forEach((anchor, index) => {
      world.copy(anchor).applyMatrix4(globe.matrixWorld);
      const facing = world.clone().normalize().z;
      for (let i = 0; i < per; i++) {
        const k = index * per + i, age = (time * (.16 + seed[k] * .1) + seed[k] * 7.) % 1;
        const spread = (seed[k] - .5) * .09;
        position[k * 3] = world.x + spread + Math.sin(age * 9 + seed[k] * 20) * .008;
        position[k * 3 + 1] = facing > -.15 ? world.y - age * age * 1.05 : 99;
        position[k * 3 + 2] = world.z + .02;
      }
    });
    geometry.attributes.position.needsUpdate = true;
  };
  return points;
}

function homeAvailable() {
  const A = window.Animyth;
  return A.wayHomeEnabled && A.campaign?.ended() && !resume && !A.ui.pending?.() &&
    !A.homeChapters?.invited() && !A.echo?.landing && !A.rivalRun;
}

// Keep the same destinations on the planet, the painted map and the compact
// fallback. Play still starts a free battle after Haven.
function havenActions(destination, progress) {
  const A = window.Animyth;
  const haven = document.createElement('button');
  haven.type = 'button'; haven.className = 'ch-haven';
  haven.innerHTML = A.chronicle.crest('light') + ' Haven';
  haven.setAttribute('aria-label','Haven · Open the completed story');
  haven.onclick = () => A.chronicle.library('ending');
  destination.replaceChildren(haven);
  if (!homeAvailable()) return;
  const next = document.createElement('button');
  const verb = progress?.wayHome?.companion ? 'Revisit' : 'Continue';
  next.type = 'button';
  next.setAttribute('data-home-continue', '');
  next.setAttribute('aria-haspopup', 'dialog');
  next.setAttribute('aria-label', verb + ' The Way Home');
  next.innerHTML = `<img alt="" src="assets/thumbs/tovo.webp"><span><small>${verb}</small> The Way Home</span>`;
  destination.prepend(next);
}

function build(root) {
  // All runtime references belong to this particular WebGL scene.
  const realms = realmSpecs.map(spec => ({ ...spec }));
  const folder = handheld ? 'assets/world/mini/' : 'assets/world/';
  root.innerHTML = `
    <canvas class="world-canvas" aria-hidden="true"></canvas>
    <div class="world-shade" aria-hidden="true"></div>
    <header class="world-title"><p>The World of</p><h1>Kalyra</h1><button class="world-index quiet" type="button" aria-expanded="false">Realms ▾</button></header>
    <div class="world-labels"></div>
    <aside class="world-realm" hidden></aside>
    <aside class="world-journey" aria-label="Your journey"></aside>
    <div class="world-actions opening-actions">
      <p class="world-hint">Drag to turn the world · Scroll to fly closer · Choose a realm</p>
      <span class="destination"></span>
      <button type="button" class="primary world-play">Play</button>
    </div>`;
  const canvas = root.querySelector('canvas'), life = new AbortController();
  let renderer;
  try {
    renderer = new T.WebGLRenderer({ canvas, antialias: !handheld, alpha: true, powerPreference: handheld ? 'default' : 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, handheld ? (window.Animyth.arena ? 1 : 1.5) : 2));
    renderer.setClearColor(0x000000, 0);
  } catch { root.dataset.still = 'true'; }
  // The same realm buttons, collection and campaign remain usable without WebGL.
  function showStill() {
    if (life.signal.aborted) return;
    root.dataset.still = 'true';
    drawStill();
    window.Animyth.stage?.revealWorld();
  }
  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    showStill();
    cancelAnimationFrame(frame);
  }, { signal: life.signal });
  canvas.addEventListener('webglcontextrestored', () => {
    delete root.dataset.still;
    if (state.focused) populate(state.focused);
    resize();
    if (running) tick();
  }, { signal: life.signal });
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(32, 1, .1, 60);
  const light = new T.Vector3(-.55, .62, .56).normalize();

  const pivot = new T.Group(), globe = new T.Group();
  pivot.add(globe); scene.add(pivot);
  scene.add(new T.HemisphereLight(0xeaf2ff, 0x6a5a48, 2.3));
  const sun = new T.DirectionalLight(0xfff0d0, 2.6); sun.position.copy(light).multiplyScalar(6); scene.add(sun);

  const textures = new T.TextureLoader();
  const map = renderer ? textures.load(folder+'surface.webp?v=1', undefined, undefined, showStill) : new T.Texture(); map.colorSpace = T.SRGBColorSpace; map.anisotropy = 8; map.wrapS = T.RepeatWrapping;
  const data = renderer ? textures.load(folder+'surface-data.png?v=1', undefined, undefined, showStill) : new T.Texture(); data.wrapS = T.RepeatWrapping;
  const atlas = document.createElement('canvas');
  atlas.width = handheld ? 1024 : 2048; atlas.height = atlas.width/4;
  const ink = atlas.getContext('2d');
  const lifeTexture = new T.CanvasTexture(atlas);
  lifeTexture.generateMipmaps = false; lifeTexture.minFilter = T.LinearFilter;
  const surface = surfaceMaterial(map, data, light, lifeTexture);
  globe.add(new T.Mesh(new T.SphereGeometry(1, handheld ? 192 : 384, handheld ? 96 : 192), surface));
  const clouds = new T.Mesh(new T.SphereGeometry(1.075, 96, 48), cloudMaterial(light)); pivot.add(clouds);
  pivot.add(new T.Mesh(new T.SphereGeometry(1.19, 64, 32), atmosphereMaterial()));
  const halo = new T.Sprite(new T.SpriteMaterial({ map: haloTexture(), transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: .9 }));
  halo.scale.setScalar(4.75); halo.position.z = -1.4; scene.add(halo);
  const dot = dotTexture();
  const ring = motes(dot); ring.rotation.set(.34, 0, -.22); scene.add(ring);
  const tide = realms[1];
  const spill = falls(dot, [[.262, .6], [.3, .615], [.345, .6]].map(([u, v]) => onSphere(u, v, 1.012))); scene.add(spill);

  // Landmarks stand on the surface once their models arrive.
  T.DefaultLoadingManager.onLoad = () => window.dispatchEvent(new Event('animyth:world-ready'));
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  for (const realm of realms) {
    realm.point = onSphere(realm.u, realm.v);
    realm.anchor = onSphere(realm.mark[0], realm.mark[1], 1 + DISPLACE * .55);
    if (renderer) loader.loadAsync(`assets/world/${realm.id}.glb?v=4`).then(({ scene: model }) => {
      if (life.signal.aborted) { disposeModel(model); return; }
      const box = new T.Box3().setFromObject(model), size = box.getSize(new T.Vector3());
      const holder = new T.Group();
      model.position.set(-(box.min.x + box.max.x) / 2, -box.min.y - size.y * .16, -(box.min.z + box.max.z) / 2);
      holder.add(model);
      holder.scale.setScalar(realm.size / Math.max(size.x, size.y, size.z));
      holder.position.copy(realm.anchor);
      // Stand on the surface, front turned south so it faces the viewer when the realm is visited.
      const up = realm.anchor.clone().normalize(), south = new T.Vector3(0, -1, 0).addScaledVector(up, up.y).normalize();
      holder.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(south, up, new T.Vector3().crossVectors(south, up)));
      model.traverse(node => { if (node.isMesh) { node.material.roughness = Math.max(node.material.roughness ?? .8, .7); node.material.metalness = Math.min(node.material.metalness ?? 0, .15); } });
      globe.add(holder); realm.model = holder;
      lightLandmark(realm,realm.shown ?? 0);
    }).catch(() => {});
  }

  // Creatures live around their realm's landmark: the player's own in colour, the rest as shadows.
  const terrain = () => new Promise(resolve => {
    const image = new Image();
    image.onload = () => {
      if (life.signal.aborted) return;
      const c = document.createElement('canvas'), w = c.width = image.width, h = c.height = image.height;
      const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(image, 0, 0);
      const px = g.getImageData(0, 0, w, h).data;
      c.width = c.height = 0;
      resolve(p => {
        const u = ((Math.atan2(p.z, -p.x) / (Math.PI * 2)) % 1 + 1) % 1, v = Math.acos(T.MathUtils.clamp(p.y, -1, 1)) / Math.PI;
        const i = (Math.min(h - 1, Math.floor(v * h)) * w + Math.floor(u * w) % w) * 4;
        return { u, land: px[i + 2] > 128 && px[i] > 150, height: px[i] / 255 * (.3 + .7 * px[i + 1] / 255) };
      });
    };
    image.src = folder+'surface-data.png?v=1';
  });
  let sampleTerrain;
  function disposeModel(model) {
    const seen = new Set();
    function dispose(resource) {
      if (!resource || seen.has(resource)) return;
      seen.add(resource);
      if (resource.isTexture) resource.image?.close?.();
      resource.dispose();
    }
    model.traverse(object => {
      dispose(object.skeleton);
      dispose(object.geometry);
      for (const material of [].concat(object.material ?? [])) {
        for (const value of Object.values(material)) if (value?.isTexture) dispose(value);
        for (const uniform of Object.values(material.uniforms ?? {})) if (uniform?.value?.isTexture) dispose(uniform.value);
        dispose(material);
      }
    });
  }
  const creatures = [];
  // The six new portraits also have new miniature and full-size models.
  const refreshedModels = new Set(['rillik','plumm','brontik','skifer','agerly','cindervale']);
  const repaintedModels = new Set(['gearling','budlow','veilet','umbrette']); // no face on the back (tools/plain-back.mjs)
  function clearFigures() {
    for (const entry of creatures) {
      entry.tag.remove();
      if (!entry.holder) continue;
      entry.holder.removeFromParent();
      for (const [node, material] of entry.skins) node.material = material;
      disposeModel(entry.holder);
    }
    creatures.length = 0;
    for (const realm of realms) realm.populated = false;
  }
  const shadow = new T.MeshStandardMaterial({ color: 0x07090d, roughness: 1, metalness: 0 });
  const southOf = up => new T.Vector3(0, -1, 0).addScaledVector(up, up.y).normalize();
  function populate(realm) {
    if (!renderer || root.dataset.still || realm.populated) return;
    if (handheld) clearFigures();
    realm.populated = true;
    const generation = realm.generation = Symbol();
    const ids = playable.filter(id => cards[id].faction === realm.id).slice(0, 5);
    (sampleTerrain ??= terrain()).then(sample => {
      if (life.signal.aborted || !realm.populated || generation !== realm.generation) return;
      const up = realm.anchor.clone().normalize(), south = southOf(up), east = new T.Vector3().crossVectors(south, up);
      const spots = [];
      for (let s = -.03; s <= .27; s += .011) for (let e = -.3; e <= .3; e += .011) {
        if (Math.hypot(s, e) < realm.size * .4) continue;
        const p = up.clone().addScaledVector(south, s).addScaledVector(east, e).normalize();
        spots.push({ s, e, p, ...sample(p) });
      }
      const taken = [];
      ids.forEach((id, index) => {
        const want = { s: .17 - Math.abs(index - 2) * .02 + (index % 2) * .045, e: (index - 2) * .115 };
        const spot = spots.filter(o => taken.every(t => Math.hypot(o.s - t.s, o.e - t.e) > .095))
          .map(o => [o, Math.hypot(o.s - want.s, o.e - want.e) + (o.land ? 0 : .2)]).sort((a, b) => a[1] - b[1])[0]?.[0];
        if (!spot) return;
        taken.push(spot);
        const entry = { id, realm, index, grow: 0, hopAt: -9, top: new T.Vector3(), u: spot.u };
        const tag = document.createElement('button');
        tag.type = 'button'; tag.className = 'world-tag'; tag.style.setProperty('--faction', factions[realm.id].color);
        tag.addEventListener('click', () => inspect(id));
        labels.append(tag); entry.tag = tag;
        creatures.push(entry);
        const refreshed = refreshedModels.has(id);
        const modelUrl = handheld ? `${folder}${id}.glb?v=${refreshed ? 2 : 1}`
          : `assets/${id}-tripo.glb?v=${refreshed || repaintedModels.has(id) ? 'roster-11' : id === 'kazrith' ? 'roster-10' : 'roster-9'}`;
        loader.loadAsync(window.Animyth?.portal?.asset?.(modelUrl) ?? modelUrl).then(({ scene: model }) => {
          if (life.signal.aborted || !realm.populated || generation !== realm.generation) { disposeModel(model); return; }
          faceForward(id, model, T.Group);
          const box = new T.Box3().setFromObject(model), size = box.getSize(new T.Vector3());
          const body = new T.Group(), holder = new T.Group();
          model.position.set(-(box.min.x + box.max.x) / 2, -box.min.y, -(box.min.z + box.max.z) / 2);
          body.add(model); holder.add(body);
          const stand = spot.p, front = southOf(stand);
          holder.position.copy(stand).multiplyScalar(1 + DISPLACE * spot.height + .001);
          holder.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3().crossVectors(stand, front), stand, front));
          const proxy = new T.Mesh(new T.SphereGeometry(Math.max(size.x, size.y, size.z) * .58, 10, 8), new T.MeshBasicMaterial({ visible: false }));
          proxy.position.y = size.y / 2; proxy.userData.creature = entry; holder.add(proxy);
          const skins = [];
          model.traverse(node => { if (!node.isMesh) return; node.frustumCulled = false;
            node.material.roughness = Math.max(node.material.roughness ?? .8, .72); node.material.metalness = Math.min(node.material.metalness ?? 0, .12);
            skins.push([node, node.material]); });
          Object.assign(entry, { holder, body, proxy, skins, tall: size.y, unit: .098 / Math.max(size.x, size.y, size.z), head: model.getObjectByName('head') });
          entry.headTurn = entry.head?.rotation.y ?? 0;
          holder.visible = false; dress(entry); globe.add(holder);
        }).catch(() => {});
      });
      dressRealm(realm);
    });
  }
  function dress(entry) {
    entry.found = Boolean(owned()[entry.id]);
    entry.tag.innerHTML = entry.found ? icon(factions[entry.realm.id].mark) + cards[entry.id].name : '?';
    entry.tag.setAttribute('aria-label', entry.found ? cards[entry.id].name : 'Undiscovered legend ' + (entry.index + 1));
    entry.tag.toggleAttribute('data-unknown', !entry.found);
    for (const [node, material] of entry.skins ?? []) node.material = entry.found ? material : shadow;
  }
  const dressRealm = realm => creatures.filter(entry => entry.realm === realm).forEach(dress);

  // Realm labels follow their continents.
  const index = root.querySelector('.world-index');
  function showRealms(show) {
    root.toggleAttribute('data-map',show);
    index.setAttribute('aria-expanded',String(show));
  }
  index.addEventListener('click', () => showRealms(!root.hasAttribute('data-map')));
  const labels = root.querySelector('.world-labels');
  // The seventh light is a keepsake at sea, independent of the six playable routes.
  const harbour = onSphere(.306, .451, 1.03), lantern = document.createElement('span');
  lantern.className = 'ch-harbour';
  lantern.setAttribute('aria-hidden','true');
  lantern.innerHTML = window.Animyth.chronicle.crest('light');
  lantern.hidden = true;
  labels.append(lantern);
  let labelTick = 0, panelBox = null, heroBox = null;
  for (const realm of realms) {
    const faction = factions[realm.id];
    const button = document.createElement('button');
    button.type = 'button'; button.className = 'world-label'; button.style.setProperty('--faction', faction.color);
    button.innerHTML = `${icon(faction.mark)}<span>${faction.name}</span><small></small>`;
    button.dataset.realm = realm.id;
    button.addEventListener('click', () => focus(realm));
    labels.append(button); realm.label = button;
  }
  // Legends found since the globe was last open fly to their realm, one after another.
  function homecoming() {
    let seen = [];
    try { seen = JSON.parse(localStorage.getItem('animyth.globe.seen')) ?? []; } catch {}
    const have = Object.keys(owned()), fresh = have.filter(id => !seen.includes(id));
    try { localStorage.setItem('animyth.globe.seen', JSON.stringify(have)); } catch {}
    if (!seen.length && have.length > 6) return;   // an old save: nothing to announce
    if (!fresh.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const from = root.querySelector('.world-play')?.getBoundingClientRect();
    if (!from) return;
    fresh.slice(0, 10).forEach((id, index) => setTimeout(() => {
      const realm = realms.find(item => item.id === cards[id].faction), to = realm?.label.getBoundingClientRect();
      if (life.signal.aborted || !to || !root.isConnected || root.hidden) return;
      const card = document.createElement('img');
      card.className = 'world-homecoming'; card.alt = ''; card.src = `assets/${cards[id].art}`;
      card.style.setProperty('--faction', factions[realm.id].color);
      root.append(card);
      const start = [from.left + from.width / 2 - 28, from.top - 40], end = [to.left + to.width / 2 - 28, to.top + to.height / 2 - 28];
      const mid = [(start[0] + end[0]) / 2, Math.min(start[1], end[1]) - 120];
      card.animate([
        { transform: `translate(${start[0]}px,${start[1]}px) scale(.5) rotate(-8deg)`, opacity: 0 },
        { transform: `translate(${mid[0]}px,${mid[1]}px) scale(1.25) rotate(4deg)`, opacity: 1, offset: .45 },
        { transform: `translate(${end[0]}px,${end[1]}px) scale(.35) rotate(0deg)`, opacity: .9 },
      ], { duration: 1150, easing: 'cubic-bezier(.3,.1,.2,1)' }).finished.then(() => {
        card.remove();
        realm.label.animate([{ scale: 1 }, { scale: 1.22 }, { scale: 1 }], { duration: 420, easing: 'ease-out' });
        window.Animyth.soundscape?.cue?.('card-land', { volume: .35 });
      }, () => card.remove());
    }, 700 + index * 260));
  }

  // The campaign path: one marker per step, walking from the southern shore up to the Warden.
  const campaign = window.Animyth.campaign;
  const trails = {
    ember: [[.185, .6], [.16, .617], [.14, .588], [.166, .558], [.1, .576], [.064, .546], [.079, .502]],
    grove: [[.5, .555], [.484, .58], [.466, .56], [.45, .585], [.432, .565], [.412, .575], [.405, .545]],
    bastion: [[.66, .58], [.64, .555], [.657, .53], [.64, .515], [.645, .475], [.622, .455], [.612, .43]],
    lumen: [[.7, .58], [.722, .59], [.74, .565], [.765, .575], [.775, .54], [.76, .505], [.772, .475]],
    veil: [[.84, .45], [.862, .462], [.885, .47], [.91, .482], [.935, .495], [.93, .52], [.908, .53]],
    // Tide is a sea realm: its path is a line of lantern boats across the reef.
    tide: [[.392, .585], [.372, .565], [.352, .585], [.335, .565], [.318, .59], [.3, .575], [.288, .552]],
  };
  const lines = [];
  const steps = [];
  for (const realm of realms) {
    const path = campaign?.paths[realm.id]; if (!path) continue;
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    line.setAttribute('class', 'world-path'); line.setAttribute('aria-hidden', 'true');
    line.innerHTML = '<polyline class="ahead"/><polyline class="walked"/>';
    labels.append(line); lines.push({ realm, line, ahead: line.children[0], walked: line.children[1] });
    path.forEach((node, index) => {
      const [u, v] = trails[realm.id][index];
      const mark = document.createElement('button');
      mark.type = 'button'; mark.className = 'world-step'; mark.dataset.kind = node.kind;
      mark.style.setProperty('--faction', factions[realm.id].color);
      mark.innerHTML = `<i></i><span>${node.name}</span>`;
      mark.addEventListener('click', () => focus(realm, false, mark.dataset.state === 'done' ? index+1 : undefined));
      labels.append(mark);
      steps.push({ realm, index, mark, point: onSphere(u, v, 1.028) });
    });
  }
  // A healed realm glows: warm light over its landmark and motes that keep rising. Nothing is taken away.
  const glows = [];
  function heal(realm) {
    if (realm.glow) return;
    const up = realm.anchor.clone().normalize(), holder = new T.Group();
    holder.position.copy(realm.anchor); holder.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), up);
    const tint = new T.Color(factions[realm.id].color).lerp(new T.Color(0xffc35a), .55);
    const light = new T.Sprite(new T.SpriteMaterial({ map: dot, color: tint, transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: .55 }));
    light.scale.setScalar(realm.size * 2.1); light.position.y = realm.size * .45; holder.add(light);
    const count = handheld ? 48 : 150, seeds = new Float32Array(count * 4), spots = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) { seeds[i * 4] = Math.random() * Math.PI * 2; seeds[i * 4 + 1] = .25 + Math.random() * .85; seeds[i * 4 + 2] = Math.random(); seeds[i * 4 + 3] = .5 + Math.random(); }
    const geometry = new T.BufferGeometry(); geometry.setAttribute('position', new T.BufferAttribute(spots, 3));
    const sparks = new T.Points(geometry, new T.PointsMaterial({ map: dot, color: tint.clone().lerp(new T.Color(0xffffff), .35), size: .026, transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: .95 }));
    sparks.frustumCulled = false; holder.add(sparks);
    globe.add(holder);
    realm.glow = { holder, light, sparks, seeds, born: clock.elapsedTime };
    glows.push(realm);
    realm.label.toggleAttribute('data-healed', true);
    const seal = document.createElement('i');
    seal.className = 'ch-landmark';
    seal.innerHTML = window.Animyth.chronicle.crest(realm.id);
    realm.label.prepend(seal);
    realm.wide = null;
  }

  const state = { dive: null, shift: 0, yaw: 0, pitch: .18, distance: 9, spin: 0, lift: 0, dragging: false, focused: null,
    target: { yaw: null, pitch: .18, distance: 4.45 } };
  const facing = realm => Math.PI / 2 - realm.u * Math.PI * 2;
  // Open on the realm the player is travelling through.
  const here = realms.find(realm => realm.id === campaign?.node()?.realm);
  state.yaw = here ? facing(here) - .2 : facing(realms[2]) + .9;
  const panel = root.querySelector('.world-realm');
  const { t } = window.AnimythLocale;
  const painting = document.createElement('canvas');
  painting.width=painting.height=440;
  painting.className='world-painting'; painting.setAttribute('aria-hidden','true');
  root.querySelector('.world-shade').after(painting);
  const sceneNote = document.createElement('span');
  sceneNote.className='world-beacon'; sceneNote.hidden=true; sceneNote.setAttribute('aria-hidden','true');
  labels.append(sceneNote);
  const staticMap = new Image();
  staticMap.onload=()=>{if(!life.signal.aborted) drawStill();};
  function drawStill() {
    if (!state.survey || !root.dataset.still) return;
    if (!staticMap.src) staticMap.src=folder+'surface.webp?v=1';
    if (!staticMap.naturalWidth) return;
    const ctx=painting.getContext('2d'), [x,y]=islands[state.focused.id].centre;
    const scale=staticMap.naturalWidth/2048, a=atlas.width/2048;
    ctx.fillStyle='#061322'; ctx.fillRect(0,0,440,440);
    ctx.globalAlpha=.48+.45*state.at/7;
    ctx.drawImage(staticMap,(x-220)*scale,(y-220)*scale,440*scale,440*scale,0,0,440,440);
    ctx.globalCompositeOperation='screen';ctx.globalAlpha=.82;
    ctx.drawImage(atlas,(x-220)*a,(y-476)*a,440*a,440*a,0,0,440,440);
    ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;
  }
  function lightLandmark(realm,shown) {
    const life=shown/7;
    realm.model?.traverse(mesh=>{
      if(!mesh.isMesh || !mesh.material?.color)return;
      const m=mesh.material;
      mesh.userData.restoredColour??=m.color.clone();
      m.color.copy(mesh.userData.restoredColour).multiplyScalar(.38+.69*life);
      if(m.emissive) {
        mesh.userData.restoredGlow??=m.emissive.clone();
        m.emissive.copy(mesh.userData.restoredGlow).add(new T.Color(islands[realm.id].tint).multiplyScalar(.08*life));
      }
    });
  }
  let paintingKey='';
  function updateLand() {
    const saved=campaign.progress(),id=state.survey ? state.focused.id : '';
    const key=realms.map(r=>{
      const n=r.id===id?state.at:reached(saved,r.id);
      if(n!==r.shown) {
        r.shown=n;
        lightLandmark(r,n);
      }
      if(r.glow)r.glow.holder.visible=n===7;
      return n+crossing(saved,r.id,n);
    }).join('/')+saved.tideRoute;
    if(key!==paintingKey) {
      paint(ink,saved,id,state.at);
      lifeTexture.needsUpdate=true;
      paintingKey=key;
    }
    drawStill();
  }

  function owned() { try { return window.Animyth.collection.read().cards; } catch { return {}; } }

  // The journey panel: where the player stands and the next thing within reach.
  const ranks = [[0, 'New Awakener'], [1, 'Spark-Bearer'], [3, 'Kindler'], [6, 'Lantern-Keeper'], [10, 'Realm-Walker'], [16, 'Warden of Kalyra'], [25, 'Legend-Waker']];
  const journey = root.querySelector('.world-journey');
  const destination = root.querySelector('.destination');
  // Two small pictures the icon sheet does not have: a quest scroll and a save mark.
  const glyph = {
    quests: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><path d="m8.5 9 1.4 1.4L12.4 8M14.5 9.2h2M8.5 14.2l1.4 1.4 2.5-2.4M14.5 14.4h2"/></svg>',
    save: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 18.5a4.5 4.5 0 0 1-.6-8.96 5.8 5.8 0 0 1 11.2 1.1A4 4 0 0 1 17 18.5z"/><path d="M12 15.5v-5m-2.2 2.1L12 10.4l2.2 2.2"/></svg>',
  };
  // The hero's own card heads the panel. It is kept between refreshes, so the living picture is not rebuilt each time.
  const heroButton = document.createElement('button'); heroButton.type = 'button'; heroButton.className = 'world-hero';
  heroButton.addEventListener('click', () => window.Animyth.awakener?.show?.());
  let heroFace = '';
  function heroTile(hero, pal) {
    const name = window.Animyth.awakener.nameOf(hero), face = [hero.portrait, hero.depth, hero.blink, name, pal].join('|');
    heroButton.toggleAttribute('data-awake', Boolean(hero.awakened));
    if (face !== heroFace) {
      heroFace = face;
      heroButton.innerHTML = `<span class="world-hero-card">${window.Animyth.awakener.card(hero, { tilt: true })}</span>${pal ? `<img class="world-hero-pal" alt="" title="With ${cards[pal].name}" src="assets/${cards[pal].art}">` : ''}`;
      heroButton.setAttribute('aria-label', `${name}, your Awakener${pal ? `, with ${cards[pal].name}` : ''}. Open your hero page`);
    }
    return heroButton;
  }
  const bar = (part, whole) => `<span class="world-bar"><i style="width:${Math.round(Math.min(1, part / whole) * 100)}%"></i></span>`;
  function refresh(first) {
    labelTick = 0;
    const book = window.Animyth.collection; let progress = {};
    try { progress = book.read(); } catch {}
    const have = progress.cards ?? {}, wins = progress.wins ?? 0, total = Object.keys(cards).length, found = Object.keys(have).length;
    for (const realm of realms) {
      const list = Object.keys(cards).filter(id => cards[id].faction === realm.id);
      realm.label.querySelector('small').textContent = `${list.filter(id => have[id]).length}/${list.length}`;
    }
    const at = ranks.findLast(([need]) => wins >= need), next = ranks.find(([need]) => need > wins);
    const pal = progress.favorite ?? window.Animyth.intro?.companion?.() ?? (have.ombi ? 'ombi' : Object.keys(have)[0]);
    const per = book?.marksPerPack ?? 3, marks = progress.marks ?? 0, packs = book?.waiting?.() ?? progress.packs ?? 0;
    const now = campaign?.node(), saved = campaign?.progress() ?? {};
    for (const step of steps) {
      const done = saved[step.realm.id] ?? 0;
      step.mark.dataset.state = step.index < done ? 'done' : now && now.realm === step.realm.id && step.index === done ? 'now' : 'locked';
      // Realms further along the road keep their paths hidden until the player gets there.
      step.mark.hidden = campaign.order.indexOf(step.realm.id) > campaign.order.indexOf(now?.realm ?? campaign.order.at(-1));
      step.width = null;
      step.mark.title = step.mark.dataset.state === 'locked' ? 'Still ahead' : campaign.paths[step.realm.id][step.index].name;
    }
    for (const realm of realms) {
      const done=reached(saved,realm.id);
      if(done===7)heal(realm);
      realm.label.toggleAttribute('data-healed',done===7);
      if(realm.glow)realm.label.querySelector('.ch-landmark').hidden=done!==7;
      realm.label.setAttribute('aria-label',t('realmLook',{name:factions[realm.id].name,count:done}));
    }
    if(state.survey)seeLand(reached(saved,state.focused.id));
    else updateLand();
    root.dataset.next = now?.kind === 'story' ? 'Continue' : 'Play';
    for (const realm of realms) realm.label.toggleAttribute('data-route', realm.id === now?.realm);
    destination.textContent = now ? (now.ending ? 'The Seventh Realm' : factions[now.realm].name + ' · ' + now.name) : 'Free battle';
    lantern.hidden = !saved.ended;
    if (saved.ended) havenActions(destination, progress);
    const rival = now ? '' : window.Animyth.keepers?.[Math.min(wins, (window.Animyth.keepers?.length ?? 1) - 1)]?.name;
    const fresh = !(progress.matches > 0);
    let hero = null;
    try { hero = window.Animyth.awakener?.showing?.() ?? null; } catch {}
    const activeTile = document.activeElement?.closest('.world-tile')?.dataset.journeyTile;
    journey.innerHTML = `
      <div class="world-rank${hero ? ' has-hero' : ''}">
        ${hero ? '<i class="world-hero-slot"></i>' : pal ? `<img alt="" src="assets/${cards[pal].art}">` : ''}
        <div><small>${hero ? window.Animyth.awakener.nameOf(hero) : pal ? `With ${cards[pal].name}` : 'Awakener'}</small><strong>${at[1]}</strong>
        ${next ? `${bar(wins - at[0], next[0] - at[0])}<span>${next[0] - wins} ${next[0] - wins === 1 ? 'win' : 'wins'} to ${next[1]}</span>` : '<span>Highest rank reached</span>'}</div>
      </div>
      ${progress.firstGift && !hero ? `<button type="button" class="quiet first-creator">${icon('spark')} Create my Awakener</button>` : ''}
      <ul class="world-tiles" aria-label="Your journey">
        <li class="world-shortcut">
          <button type="button" class="world-tile" data-journey-tile="legends" data-book-open aria-haspopup="dialog" aria-label="Legends awake, ${found} of ${total}. Open Legends">
            ${icon('stack')}<span class="world-count"><b>${found}</b><small>/${total}</small></span><span>Legends awake</span>${bar(found, total)}
          </button>
        </li>
        ${campaign ? `<li class="world-tile">${icon('globe')}<p><b>${campaign.healedCount()}</b><small>/${realms.length}</small></p><span>Realms healed</span><span class="world-trail realms">${campaign.order.map(id => `<i class="${campaign.healed(id) ? 'on' : now?.realm === id ? 'now' : ''}" style="--faction:${factions[id].color}" title="${factions[id].name}"></i>`).join('')}</span></li>` : ''}
        <li class="world-shortcut">
          <button type="button" class="world-tile${packs ? ' is-ready' : ''}" data-journey-tile="packs" aria-haspopup="dialog">
            ${icon('pack')}${packs ? `<span class="world-count"><b>${packs}</b></span><span>${packs === 1 ? 'Pack waiting' : 'Packs waiting'}</span><em>View packs</em>`
              : `<span class="world-count world-marks" role="img" aria-label="${marks} of ${per} marks">${Array.from({ length: per }, (_, i) => `<i${i < marks ? ' class="on"' : ''}></i>`).join('')}</span><span>Next pack</span><em>${fresh ? 'First battle earns one' : 'A win earns one'}</em>`}
          </button>
        </li>
      </ul>
      ${now && !now.ending ? `<div class="world-next"><small>${factions[now.realm].name} path · ${now.index} of ${now.total}</small><strong>${now.name}</strong><span class="world-trail">${Array.from({ length: now.total }, (_, i) => `<i${i < now.index ? ' class="on"' : i === now.index ? ' class="now"' : ''}></i>`).join('')}</span></div>` : rival ? `<div class="world-next"><small>Next rival</small><strong>${rival}</strong></div>` : ''}
      <button type="button" class="quiet journey-toggle" aria-expanded="${root.hasAttribute('data-profile')}">Profile</button>
      <nav class="world-dock" aria-label="More to do">
        <button type="button" class="world-act" data-book-open>${icon('stack')}<span>Legends</span></button>
        <button type="button" class="world-act" data-today>${glyph.quests}<span>Quests</span></button>
        ${window.Animyth.rival?.ready?.() ? `<button type="button" class="world-act is-rival" data-rival>${icon('sword')}<span>Rivals</span></button>` : ''}
        ${window.Animyth.portal?.active ? '' : `<button type="button" class="world-act${window.Animyth.save?.on?.() ? ' is-on' : ''}" data-save>${glyph.save}<span>${window.Animyth.save?.on?.() ? 'Saved' : 'Save'}</span></button>`}
      </nav>`;
    if (hero) journey.querySelector('.world-hero-slot').replaceWith(heroTile(hero, pal));
    const nextStep=journey.querySelector('.world-next');
    if(nextStep && now && !now.ending) {
      const link=document.createElement('button');
      link.type='button';link.className='world-next world-track';
      link.innerHTML=nextStep.innerHTML+'<em>'+t('realmReveal')+' ›</em>';
      link.onclick=()=>focus(realms.find(realm=>realm.id===now.realm));
      nextStep.replaceWith(link);
    }
    placeHero(hero, now);
    root.toggleAttribute('data-first', fresh);
    if (first) root.querySelector('.world-play')?.focus({ preventScroll: true });
    else if (activeTile) journey.querySelector(`[data-journey-tile="${activeTile}"]`)?.focus({ preventScroll: true });
  }
  journey.addEventListener('click', event => {
    if (event.target.closest('.first-creator')) window.Animyth.awakener.show();
    const button = event.target.closest('.journey-toggle');
    if (button) {
      button.setAttribute('aria-expanded', String(root.toggleAttribute('data-profile')));
      journey.scrollTop = 0;
    }
    if (event.target.closest('[data-book-open]')) window.Animyth.book.show('album');
    if (event.target.closest('[data-journey-tile="packs"]')) {
      const { collection, ui, book } = window.Animyth;
      if (collection.waiting()) ui.openPacks();
      else book.show('guide', { section:'packs' });
    }
  });
  // The story plays again from the game menu (the burger at the top right).
  document.getElementById('openStory')?.addEventListener('click', () => {
    if (!window.Animyth.intro?.replay || document.body.classList.contains('intro-open')) return;
    root.inert = true;
    window.Animyth.intro.replay(() => {
      root.inert = false;
      document.getElementById('battleMenu')?.focus({ preventScroll: true });
    });
  });
  // The scrubber changes only this view. The battle and the next step always
  // come from the actual journey, even while looking back at a sleeping land.
  function seeLand(position) {
    const {id}=state.focused, saved=campaign.progress(), step=campaign.node();
    const done=reached(saved,id), at=state.at=Math.max(0,Math.min(done,position));
    const key=id[0].toUpperCase()+id.slice(1);
    const current=step?.realm===id && !step.ending;
    const reading=panel.querySelector('.world-reading');
    const slider=panel.querySelector('[data-world-time]');
    slider.max=done;slider.value=at;
    slider.setAttribute('aria-valuetext',t('realmPast',{name:factions[id].name,count:at}));
    slider.style.setProperty('--extent',at/Math.max(1,done)*100+'%');
    panel.querySelector('.world-memory').hidden=!done;
    panel.querySelector('[data-world-before]').setAttribute('aria-pressed',String(at===0));
    panel.querySelector('[data-world-now]').setAttribute('aria-pressed',String(at===done));
    reading.querySelector('small').textContent=at===0?t('realmSleeping'):at===7?t('realmHealed'):
      t('realmStep',{count:at})+' · '+campaign.paths[id][at-1].name;
    let note=t('realm'+key).split('|')[at];
    if(id==='tide' && at===2 && ['reef','channel'].includes(saved.tideRoute))
      note+=' '+t('realmTideChoice',{way:t(saved.tideRoute==='reef'?'realmReef':'realmChannel')});
    const route=crossing(saved,id,at);
    if(route) note+=' '+t(route==='bridges'?'realmBridge':'realmCard',{name:cards[campaign.wardens[id]].name});
    reading.querySelector('p').textContent=note;
    const clue=panel.querySelector('.world-objective');
    clue.hidden=done===7;
    if(current) {
      const task={story:'realmStory',rival:'realmRival',warden:'realmBoss'}[step.kind]??'realmNext';
      clue.textContent=t(task,{name:step.name,place:t('realmPlaces'+key).split('|')[step.index]});
    } else if(done<7){
      const prior=campaign.order[campaign.order.indexOf(id)-1];
      clue.textContent=prior?t('realmWaiting',{name:factions[prior].name}):'';
    }
    // The last real location and the same colour on the globe identify the
    // consequence of the step shown in the caption.
    const [x,y]=locations(id,saved)[Math.max(0,at-1)];
    state.beacon=onSphere(x/2048,y/1024,1.04);
    sceneNote.style.setProperty('--faction',islands[id].tint);
    sceneNote.hidden=at===0;
    updateLand();
  }
  function focus(realm, wild=false, position) {
    root.removeAttribute('data-profile');
    showRealms(false);
    window.Animyth.trail?.mark('realm',realm.id);
    state.focused = realm; state.inspected = null; state.survey=!wild;
    root.toggleAttribute('data-survey',!wild);
    journey.inert=true;
    labels.inert=!wild;
    window.Animyth.soundscape?.start?.(); window.Animyth.soundscape?.ambience?.(realm.id);
    populate(realm); dressRealm(realm);
    const [cx,cy]=islands[realm.id].centre;
    const turn = Math.PI / 2 - (wild ? realm.u * .2 + realm.mark[0] * .8 : cx/2048) * Math.PI * 2;
    state.target.yaw = state.yaw + Math.atan2(Math.sin(turn - state.yaw), Math.cos(turn - state.yaw));
    // Look across the realm from above its southern shore, so landmarks stand up against the sky.
    state.target.pitch = wild ? (.5 - realm.mark[1]) * Math.PI - 1 : (.5-cy/1024)*Math.PI-.21;
    state.target.distance = 2.5;
    for (const other of realms) other.label.toggleAttribute('data-current', other === realm);
    const faction = factions[realm.id], have = owned();
    const list = Object.keys(cards).filter(id => cards[id].faction === realm.id)
      .sort((a, b) => Boolean(have[b]) - Boolean(have[a]) || playable.includes(b) - playable.includes(a));
    const found = list.filter(id => have[id]).length;
    panel.style.setProperty('--faction', faction.color);
    panel.innerHTML = `
      <button type="button" class="close world-back" aria-label="${t('realmBack')}">${icon('close')}</button>
      <p class="world-realm-kicker">Realm of</p>
      <h2>${icon(faction.mark)}${faction.name}</h2>
      ${!wild?`<div class="world-reading" role="status" aria-atomic="true"><small></small><p></p></div>
        <div class="world-memory">
          <button type="button" data-world-before>${t('realmBefore')}</button>
          <input type="range" min="0" step="1" data-world-time aria-label="${t('realmReveal')}">
          <button type="button" data-world-now>${t('realmNow')}</button>
        </div>
        <p class="world-objective"></p>`:''}
      ${campaign.healed(realm.id)
        ? `<button type="button" class="ch-visit">${window.Animyth.chronicle.crest(realm.id)}<span>${window.Animyth.chronicle.landmark(realm.id)} <b>Revisit ›</b></span></button>`
        : wild?`<p class="world-realm-line">${realm.line}</p>`:''}
      <button type="button" class="world-wild">${icon(wild?'globe':'stack')}${wild?t('realmMap'):t('realmWild',{found,all:list.length})} ›</button>
      ${wild?`
      <p class="world-realm-count"><strong>${found}</strong> of ${list.length} creatures found</p>
      <div class="world-creatures">${list.map(id => `<button type="button" data-creature="${id}" class="${have[id] ? 'found' : 'unknown'}" title="${have[id] ? cards[id].name : 'Not found yet'}">
        <img alt="" loading="lazy" src="assets/${cards[id].art}"><span>${have[id] ? cards[id].name : '???'}</span></button>`).join('')}</div>`:''}`;
    panel.hidden = false;
    panel.querySelector('.world-back').addEventListener('click', overview);
    panel.querySelector('.ch-visit')?.addEventListener('click', () => {
      window.Animyth.soundscape?.storyCue?.(({ember:'hammer',grove:'door',bastion:'knock',lumen:'rainbow',veil:'count',tide:'bell'})[realm.id]);
      window.Animyth.chronicle.library(realm.id + '-6');
    });
    panel.querySelector('.world-creatures')?.addEventListener('click', event => { const id = event.target.closest('[data-creature]')?.dataset.creature; if (id) inspect(id); });
    panel.querySelector('.world-wild').onclick=()=>focus(realm,!wild);
    if(!wild){
      panel.querySelector('[data-world-time]').oninput=e=>seeLand(Number(e.target.value));
      panel.querySelector('[data-world-before]').onclick=()=>seeLand(0);
      panel.querySelector('[data-world-now]').onclick=()=>seeLand(7);
      seeLand(position??7);
    } else { sceneNote.hidden=true; updateLand(); }
    root.toggleAttribute('data-focused', true);
    panel.scrollTop=0;
    panel.querySelector('.world-back').focus({preventScroll:true});
    window.Animyth.soundscape?.cry?.(list.find(id => have[id]) ?? list[0]);
  }
  // A closer look at one creature: who it is, what it does, or that it is still to be found.
  function inspect(id) {
    const card = cards[id], realm = realms.find(item => item.id === card.faction), faction = factions[card.faction];
    if (state.focused !== realm || state.survey) focus(realm,true);
    const entry = creatures.find(item => item.id === id), found = Boolean(owned()[id]);
    state.inspected = id;
    if (entry) {
      entry.hopAt = clock.elapsedTime;
      const turn = Math.PI / 2 - entry.u * Math.PI * 2;
      state.target.yaw = state.yaw + Math.atan2(Math.sin(turn - state.yaw), Math.cos(turn - state.yaw));
      state.target.distance = 2.35;
    }
    for (const item of creatures) item.tag.toggleAttribute('data-current', item.id === id);
    let about = {}; try { about = window.AnimythLocale.card(id) ?? {}; } catch {}
    const rarity = window.Animyth.rarities[card.rarity];
    panel.style.setProperty('--faction', faction.color);
    panel.innerHTML = `
      <button type="button" class="close world-back" aria-label="Back to the realm of ${faction.name}">${icon('arrow')}</button>
      <p class="world-realm-kicker" style="color:${found ? rarity.color : ''}">${found ? rarity.name : 'Undiscovered'} · ${faction.name}</p>
      <h2>${icon(faction.mark)}${found ? card.name : '???'}</h2>
      <div class="world-portrait ${found ? 'found' : 'unknown'}"><img alt="" src="assets/${card.art}"></div>
      ${found ? `<p class="world-stats"><span title="Energy cost">${icon('bolt')}${card.cost}</span><span title="Strength">${icon('sword')}${card.power}</span><span title="Life">${icon('heart')}${card.life}</span></p>
      ${about.ability ? `<p class="world-ability"><strong>${about.ability.name}</strong>${about.ability.text}</p>` : ''}
      ${about.lore ? `<p class="world-realm-line">${about.lore}</p>` : ''}`
      : `<p class="world-realm-line">A shape in the ${faction.name} wilds that no keeper has named yet. Win battles to earn packs and find it.</p>`}`;
    panel.hidden = false;
    panel.querySelector('.world-back').addEventListener('click', () => focus(realm,true));
    if (found) window.Animyth.soundscape?.cry?.(id);
  }
  function overview() {
    showRealms(false);
    const back=state.focused;
    state.survey=false; sceneNote.hidden=true;root.removeAttribute('data-survey');
    journey.inert=labels.inert=false;
    if(back)updateLand();
    state.focused = null; state.inspected = null; window.Animyth.soundscape?.ambience?.(null); state.target.yaw = null; state.target.pitch = .18; state.target.distance = 4.45;
    panel.hidden = true; root.removeAttribute('data-focused');
    for (const realm of realms) realm.label.removeAttribute('data-current');
    if(back && state.dive===null)(root.dataset.still?back.label:index).focus({preventScroll:true});
  }

  // Input: drag with inertia, wheel and pinch zoom, tap to pick a realm.
  const pointers = new Map(); let moved = 0, pinch = 0;
  canvas.addEventListener('pointerdown', event => {
    canvas.setPointerCapture(event.pointerId); pointers.set(event.pointerId, event); moved = 0; state.dragging = true; state.spin = 0;
    root.toggleAttribute('data-touched', true);
  });
  canvas.addEventListener('pointermove', event => {
    const last = pointers.get(event.pointerId); if (!last) return;
    pointers.set(event.pointerId, event);
    if (pointers.size === 2) {
      moved = 6;
      const [a, b] = [...pointers.values()], gap = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
      if (pinch) state.target.distance = T.MathUtils.clamp(state.target.distance * pinch / gap, 2.35, 5.4);
      pinch = gap; return;
    }
    const dx = event.clientX - last.clientX, dy = event.clientY - last.clientY, grip = state.distance / 4.2 * .0052;
    moved += Math.abs(dx) + Math.abs(dy);
    if (moved > 5 && state.target.yaw !== null) { state.target.yaw = null; }
    state.yaw += dx * grip; state.spin = dx * grip;
    state.target.pitch = T.MathUtils.clamp(state.target.pitch + dy * grip, -.95, .95); state.pitch = state.target.pitch;
  });
  const release = event => {
    pointers.delete(event.pointerId); pinch = 0; state.dragging = pointers.size > 0;
    if (event.type === 'pointerup' && moved < 6) {
      if (root.hasAttribute('data-map')) showRealms(false);
      else pick(event);
    }
  };
  canvas.addEventListener('pointerup', release); canvas.addEventListener('pointercancel', release);
  canvas.addEventListener('wheel', event => {
    event.preventDefault();
    state.target.distance = T.MathUtils.clamp(state.target.distance * Math.exp(event.deltaY * .0011), 2.35, 5.4);
    root.toggleAttribute('data-touched', true);
  }, { passive: false });
  root.addEventListener('keydown', event => {
    if(event.target.matches('[data-world-time]') && event.key!=='Escape')return;
    if (event.key === 'Escape' && root.hasAttribute('data-map')) { showRealms(false); index.focus(); return; }
    if (event.key === 'Escape' && state.focused) { state.inspected ? focus(state.focused,true) : overview(); event.stopPropagation(); }
    if (event.key === 'ArrowLeft') state.spin = .03; if (event.key === 'ArrowRight') state.spin = -.03;
  }, { signal: life.signal });

  const ray = new T.Raycaster(), unit = new T.Sphere(new T.Vector3(), 1.02), hit = new T.Vector3();
  function pick(event) {
    const box = canvas.getBoundingClientRect();
    ray.setFromCamera(new T.Vector2((event.clientX - box.left) / box.width * 2 - 1, -((event.clientY - box.top) / box.height) * 2 + 1), camera);
    const tapped = ray.intersectObjects(creatures.filter(entry => entry.proxy && entry.grow > .6).map(entry => entry.proxy), false)[0];
    if (tapped) { inspect(tapped.object.userData.creature.id); return; }
    ray.ray.origin.sub(pivot.position);
    if (!ray.ray.intersectSphere(unit, hit)) { if (state.focused) overview(); return; }
    globe.worldToLocal(hit.add(pivot.position)).normalize();
    const near = realms.map(realm => [realm, realm.point.angleTo(hit)]).sort((a, b) => a[1] - b[1])[0];
    if (near[1] < .42) focus(near[0]); else if (state.focused) overview();
  }

  // Measure only on resize, never while the globe rotates. The panel is pinned to the bottom
  // on portrait phones and to the right in landscape.
  const visibleTags = [];
  const orderTags = (a,b) => a.tagX - b.tagX || a.index - b.index;
  let realmBounds = null;
  const panelWatcher = new ResizeObserver(() => {
    realmBounds = panel.hidden ? null : panel.getBoundingClientRect();
  });
  panelWatcher.observe(panel);
  function resize() {
    realmBounds = panel.hidden ? null : panel.getBoundingClientRect();
    const width = root.clientWidth, height = root.clientHeight;
    if (!renderer || !width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height; camera.updateProjectionMatrix();
    const scale = renderer.getPixelRatio() * height / 330;
    ring.material.uniforms.uScale.value = scale; spill.material.uniforms.uScale.value = scale;
  }
  const watcher = new ResizeObserver(resize); watcher.observe(root);

  // The player's own hero stands where their road has brought them: the painted card, softly lit, over a beacon on the ground.
  const figure = { at: new T.Vector3(), goal: new T.Vector3(), on: false, ready: false, named: false, rise: 30, side: 0, lift: 0, face: '', shown: 0, lit: -9 };
  const plate = document.createElement('canvas'); plate.width = 360; plate.height = 540;
  const plateTexture = new T.CanvasTexture(plate); plateTexture.colorSpace = T.SRGBColorSpace; plateTexture.anisotropy = 8;
  const heroCard = new T.Sprite(new T.SpriteMaterial({ map: plateTexture, transparent: true, depthWrite: false, toneMapped: false, opacity: 0 }));
  heroCard.center.set(.5, 0); heroCard.renderOrder = 7; heroCard.visible = false; scene.add(heroCard);
  const heroLight = new T.Sprite(new T.SpriteMaterial({ map: dot, transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: 0 }));
  heroLight.renderOrder = 6; heroLight.visible = false; scene.add(heroLight);
  const heroGround = new T.Group(); heroGround.visible = false; globe.add(heroGround);
  const pool = new T.Mesh(new T.CircleGeometry(1, 40), new T.MeshBasicMaterial({ map: dot, transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: 0, side: T.DoubleSide }));
  const ping = new T.Mesh(new T.RingGeometry(.9, 1, 64), new T.MeshBasicMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: 0, side: T.DoubleSide }));
  pool.renderOrder = ping.renderOrder = 5; heroGround.add(pool, ping);
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let calm=motion.matches;
  motion.addEventListener('change',()=>{calm=motion.matches;},{signal:life.signal});
  function paintHero(hero) {
    const tint = factions[hero.realm]?.color ?? '#f3c672';
    const draw = image => {
      if (life.signal.aborted || figure.face !== hero.portrait) return;
      const g = plate.getContext('2d'), w = plate.width, h = plate.height, edge = 15, box = [edge, edge, w - edge * 2, h - edge * 2];
      g.clearRect(0, 0, w, h);
      const gold = g.createLinearGradient(0, 0, w, h);
      for (const [stop, colour] of [[0, '#fff3c8'], [.3, '#dba24c'], [.55, '#6f4518'], [.8, '#c98f3c'], [1, '#ffe7a8']]) gold.addColorStop(stop, colour);
      g.fillStyle = gold; g.beginPath(); g.roundRect(0, 0, w, h, 34); g.fill();
      g.fillStyle = '#07090d'; g.beginPath(); g.roundRect(edge - 5, edge - 5, w - (edge - 5) * 2, h - (edge - 5) * 2, 27); g.fill();
      g.save(); g.beginPath(); g.roundRect(...box, 21); g.clip();
      const scale = Math.max(box[2] / image.naturalWidth, box[3] / image.naturalHeight), wide = image.naturalWidth * scale, tall = image.naturalHeight * scale;
      g.drawImage(image, box[0] + (box[2] - wide) * .5, box[1] + (box[3] - tall) * .28, wide, tall);
      // Light falls from above and the feet sink into the realm's own colour.
      const sheen = g.createLinearGradient(0, box[1], 0, box[1] + box[3]);
      for (const [stop, colour] of [[0, '#fff6dc3d'], [.26, '#fff6dc00'], [.74, '#05070a00'], [1, '#05070a8c']]) sheen.addColorStop(stop, colour);
      g.fillStyle = sheen; g.fillRect(...box);
      const foot = g.createRadialGradient(w / 2, h - edge, 0, w / 2, h - edge, w * .5); foot.addColorStop(0, tint); foot.addColorStop(1, '#0000');
      g.globalAlpha = .26; g.globalCompositeOperation = 'lighter'; g.fillStyle = foot; g.fillRect(...box); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
      g.restore();
      g.strokeStyle = '#ffe9b0'; g.globalAlpha = .55; g.lineWidth = 2; g.beginPath(); g.roundRect(edge + 1, edge + 1, box[2] - 2, box[3] - 2, 20); g.stroke(); g.globalAlpha = 1;
      // The realm's gem, set into the foot of the frame.
      g.save(); g.translate(w / 2, h - edge + 1); g.rotate(Math.PI / 4);
      g.fillStyle = '#07090d'; g.fillRect(-17, -17, 34, 34); g.fillStyle = gold; g.fillRect(-14, -14, 28, 28);
      const gem = g.createLinearGradient(-10, -10, 10, 10); gem.addColorStop(0, '#fff'); gem.addColorStop(.35, tint); gem.addColorStop(1, '#0b0e13'); g.fillStyle = gem; g.fillRect(-9.5, -9.5, 19, 19);
      g.restore();
      plateTexture.needsUpdate = true; figure.ready = true; figure.lit = clock.elapsedTime;
    };
    const image = new Image(); image.crossOrigin = 'anonymous'; image.decoding = 'async';
    image.onload = () => draw(image);
    // A picture that cannot be fetched falls back to the hero's plain portrait, which is always at hand.
    image.onerror = () => { if (hero.plain && !image.dataset.plain) { image.dataset.plain = '1'; image.src = hero.plain; } };
    image.src = hero.portrait;
  }
  function placeHero(hero, now) {
    if (!hero?.portrait) { figure.on = false; return; }
    if (figure.face !== hero.portrait) { figure.face = hero.portrait; paintHero(hero); }
    const home = realms.find(realm => realm.id === (now?.realm ?? campaign?.order.at(-1))) ?? realms[0];
    const own = steps.filter(step => step.realm === home), here = own.find(step => step.mark.dataset.state === 'now') ?? own.at(-1);
    // Over the step they are on: the step's name sits under the card like a plinth.
    const best = (here?.point ?? home.point).clone().normalize();
    figure.named = here?.mark.dataset.state === 'now';
    figure.goal.copy(best); if (!figure.on) figure.at.copy(best); figure.on = true;
    const glow = new T.Color(factions[home.id].color).lerp(new T.Color(0xffd27a), .45);
    pool.material.color.copy(glow); ping.material.color.copy(glow).lerp(new T.Color(0xffffff), .35); heroLight.material.color.copy(glow);
  }
  const heroSpot = new T.Vector3(), heroUp = new T.Vector3(), heroEye = new T.Vector3();
  function standHero(delta, time) {
    if (!figure.on || !figure.ready) { heroCard.visible = heroLight.visible = heroGround.visible = false; return; }
    // When the road moves on, the hero walks over the surface to the new place.
    figure.at.lerp(figure.goal, 1 - Math.exp(-delta * 2.4)).normalize();
    heroUp.copy(figure.at).transformDirection(globe.matrixWorld);
    heroSpot.copy(figure.at).multiplyScalar(1 + DISPLACE + .008).applyMatrix4(globe.matrixWorld);
    heroEye.copy(camera.position).sub(heroSpot).normalize();
    // One screen pixel at the hero's depth, so the card keeps clear of the step's name and never gets too small to know.
    const pixel = 2 * Math.tan(camera.fov * Math.PI / 360) * camera.position.distanceTo(heroSpot) / Math.max(1, root.clientHeight);
    const front = heroUp.dot(heroEye), tall = T.MathUtils.clamp(.2, 78 * pixel, 150 * pixel);
    figure.rise += ((figure.named ? 30 : 12) - figure.rise) * (1 - Math.exp(-delta * 4));
    // Round the far side the hero is gone, and the dive into battle leaves them behind.
    const want = state.dive !== null ? 0 : T.MathUtils.smoothstep(front, 0, .24) * (1 - T.MathUtils.smoothstep(figure.lift, 150, 210));
    figure.shown += (want - figure.shown) * (1 - Math.exp(-delta * 8));
    heroCard.visible = heroLight.visible = heroGround.visible = figure.shown > .01;
    if (!heroCard.visible) return;
    const bob = calm ? 0 : Math.sin(time * 1.25) * .011, fresh = Math.max(0, 1 - (time - figure.lit) / 1.1);
    // Held a little towards the eye, so the round of the world never cuts into the card; it still sinks behind the horizon.
    // A realm's name is never lain across: the card steps aside from it.
    heroUp.copy(heroSpot).project(camera);
    const across = (heroUp.x + 1) / 2 * root.clientWidth, high = tall / pixel, half = high / 3;
    // Where the road runs in under the journey panel, the hero stands up over its edge instead of hiding behind it.
    const ground = (1 - heroUp.y) / 2 * root.clientHeight - figure.rise;
    const edge = panelBox && across > panelBox.left - half && across < panelBox.right + half && ground - high < panelBox.bottom
      ? (heroBox && across > heroBox.left - half - 6 && across < heroBox.right + half + 6 ? Math.min(heroBox.top, panelBox.top) : panelBox.top) - 8 : Infinity;
    const lift = Math.max(0, ground - edge), foot = ground - lift;
    figure.lift += (lift - figure.lift) * (1 - Math.exp(-delta * 5));
    let push = 0;
    for (const realm of realms) {
      if (!realm.at || realm.at[2] < .2) continue;
      const reach = (realm.wide ?? 110) / 2 + half + 10, gap = across - realm.at[0];
      if (Math.abs(gap) < reach && realm.at[1] > foot - high - 16 && realm.at[1] < foot + 16 && reach - Math.abs(gap) > Math.abs(push)) push = (gap >= 0 ? 1 : -1) * (reach - Math.abs(gap));
    }
    figure.side += (push - figure.side) * (1 - Math.exp(-delta * 5));
    // Being nearer the eye would make it look bigger than it is, so everything is drawn that much smaller.
    const reach = camera.position.distanceTo(heroSpot), near = (reach - .3) / reach;
    heroCard.position.copy(heroSpot).addScaledVector(heroEye, .3).addScaledVector(camera.up, ((figure.rise + figure.lift) * pixel + bob) * near); heroCard.position.x += figure.side * pixel * near;
    figure.x = across + figure.side;
    figure.foot = ground - figure.lift - bob / pixel;
    figure.half = half;
    figure.high = high;
    heroCard.scale.set(tall * near * 2 / 3, tall * near, 1); heroCard.material.opacity = figure.shown;
    heroLight.position.copy(heroCard.position).addScaledVector(camera.up, tall * near * .5).addScaledVector(heroEye, -.02);
    heroLight.scale.setScalar(tall * (2.5 + fresh * 1.6)); heroLight.material.opacity = (.34 + (calm ? 0 : Math.sin(time * 1.25 + 1) * .05) + fresh * .4) * figure.shown;
    heroGround.position.copy(figure.at).multiplyScalar(1 + DISPLACE + .006); heroGround.quaternion.setFromUnitVectors(heroEye.set(0, 0, 1), figure.at);
    const beat = calm ? .5 : (time * .42) % 1, wide = tall * .46;
    pool.scale.setScalar(wide); pool.material.opacity = (.8 + (calm ? 0 : Math.sin(time * 1.25) * -.12)) * figure.shown;
    ping.scale.setScalar(wide * (.35 + beat * 1.25)); ping.material.opacity = (calm ? .35 : (1 - beat) ** 1.6 * .85) * figure.shown;
  }

  const eye = new T.Vector3();
  const clock = new T.Clock(), projected = new T.Vector3(), normal = new T.Vector3();
  let running = false, frame = 0;
  let lastDraw = 0, painted = false;
  function tick(stamp = performance.now()) {
    if (!running || root.dataset.still) return;
    frame = requestAnimationFrame(tick);
    if (document.hidden || document.body.classList.contains('intro-open') || (painted && document.querySelector('dialog[open]'))) return;
    if (handheld && !state.dragging && state.dive === null && stamp - lastDraw < 32) return;
    lastDraw = stamp;
    const delta = Math.min(clock.getDelta(), .05), time = calm?0:clock.elapsedTime, ease = calm?1:1-Math.exp(-delta*3.2);
    // Fit the painted island into the free space beside or above its caption.
    // During a rewind the camera stays put, so the two views line up.
    const survey=state.survey && realmBounds;
    let mapShift=0,mapLift=0;
    if(survey){
      const width=root.clientWidth,height=root.clientHeight;
      const side=realmBounds.left>width*.5;
      const roomX=side?realmBounds.left:width, roomY=(side?height-74:realmBounds.top)-56;
      const focal=height*.5/Math.tan(camera.fov*Math.PI/360);
      const pixel=Math.max(1.34/roomX,1.12/Math.max(1,roomY));
      state.target.distance=1+focal*pixel;
      mapShift=(roomX-width)*pixel*.5;
      mapLift=((height-roomY)*.5-56)*pixel-.19;
    }
    if (state.dive !== null) {
      // The dive into battle: swing over the realm where the next battle lies, then fall through the clouds.
      const fall = time - state.dive > .75, home = realms.find(realm => realm.id === state.next) ?? realms[0], turn = Math.PI / 2 - home.u * Math.PI * 2;
      state.target.yaw = state.yaw + Math.atan2(Math.sin(turn - state.yaw), Math.cos(turn - state.yaw));
      state.target.pitch = (.5 - home.v) * Math.PI - .12;
      state.target.distance = fall ? 1.16 : 2.5;
      state.distance += (state.target.distance - state.distance) * (1 - Math.exp(-delta * (fall ? 5.5 : 3)));
      state.yaw += (state.target.yaw - state.yaw) * (1 - Math.exp(-delta * 6)); state.pitch += (state.target.pitch - state.pitch) * (1 - Math.exp(-delta * 4));
    }
    if (state.target.yaw !== null) state.yaw += (state.target.yaw - state.yaw) * ease;
    else if (!state.dragging) { state.yaw += state.spin; state.spin = calm?0:state.spin+((state.focused ? 0 : -.0011) - state.spin) * (1 - Math.exp(-delta * 1.6)); }
    state.pitch += (state.target.pitch - state.pitch) * ease;
    state.distance += (state.target.distance - state.distance) * (calm?1:1 - Math.exp(-delta * 2.1));
    // On narrow screens the panel sits below the globe, so the realm rides higher to stay in view.
    state.lift += ((state.dive !== null ? 0 : survey?mapLift:state.focused ? (camera.aspect > 1.25 ? -.74 : -.42) : -.06) - state.lift) * ease;
    const wide = camera.aspect > 1.25;
    const sidePanel = wide && root.clientWidth <= 1024 && root.clientHeight <= 540;
    state.shift += ((survey?mapShift:sidePanel && state.dive === null ? -.68 : state.focused && wide ? -.34 : 0) - state.shift) * ease;
    pivot.position.set(state.shift, state.lift, 0);
    if (state.dragging && !state.focused) root.dataset.turned = String(state.yaw);
    globe.rotation.y = state.yaw; pivot.rotation.x = state.pitch;
    clouds.rotation.y = state.yaw * .96 + time * .006;
    camera.position.set(0, 0, state.distance); camera.lookAt(0, 0, 0);
    halo.position.set(pivot.position.x, pivot.position.y, -1.4);
    ring.position.copy(pivot.position); ring.rotation.y = time * .05;
    surface.uniforms.uTime.value = clouds.material.uniforms.uTime.value = ring.material.uniforms.uTime.value = time;
    pivot.updateMatrixWorld(true);
    spill.userData.update(globe, time);
    if (!(labelTick++ % 45)) { panelBox = root.querySelector('.world-journey')?.getBoundingClientRect() ?? null; heroBox = heroButton.isConnected ? heroButton.getBoundingClientRect() : null; }
    for (const realm of realms) {
      projected.copy(realm.point).multiplyScalar(1.035).applyMatrix4(globe.matrixWorld);
      normal.copy(projected).sub(pivot.position).normalize();
      const front = normal.dot(eye.copy(camera.position).sub(projected).normalize());
      projected.project(camera);
      const wide = root.clientWidth, x = (projected.x + 1) / 2 * wide, y = (1 - projected.y) / 2 * root.clientHeight;
      realm.label.style.transform = `translate(-50%,-50%) translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
      // A label never hangs half off the screen or slides in under the journey panel: it fades out before it gets there.
      const half = (realm.wide ??= realm.label.offsetWidth || 110) / 2, room = Math.min(x, wide - x) - half;
      const below = panelBox && x > panelBox.left - half && x < panelBox.right + half && y < panelBox.bottom + 14 ? panelBox.top - y : 99;
      // Nor does it lie across the hero's card, which stands a little out of the panel.
      const under = heroBox && x > heroBox.left - half && x < heroBox.right + half && y < heroBox.bottom ? Math.min(below, heroBox.top - y) : below;
      const shown = T.MathUtils.smoothstep(front, .12, .4) * T.MathUtils.smoothstep(room, -half * .5, 6) * T.MathUtils.smoothstep(under, 4, 26);
      realm.label.style.opacity = shown.toFixed(2); realm.at = [x, y, shown];
      realm.label.style.pointerEvents = front > .25 && shown > .5 ? 'auto' : 'none';
    }
    if (!lantern.hidden) {
      projected.copy(harbour).applyMatrix4(globe.matrixWorld);
      normal.copy(projected).sub(pivot.position).normalize();
      const front = normal.dot(eye.copy(camera.position).sub(projected).normalize());
      projected.project(camera);
      const x = (1 + projected.x) * .5 * root.clientWidth, y = (1 - projected.y) * .5 * root.clientHeight;
      lantern.style.transform = `translate(-50%,-50%) translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
      lantern.style.opacity = T.MathUtils.smoothstep(front, .15, .55).toFixed(2);
    }
    if(state.survey) {
      heroCard.visible=heroLight.visible=heroGround.visible=false;
      if(!sceneNote.hidden){
        projected.copy(state.beacon).applyMatrix4(globe.matrixWorld);
        normal.copy(projected).sub(pivot.position).normalize();
        const front=normal.dot(eye.copy(camera.position).sub(projected).normalize());
        projected.project(camera);
        sceneNote.style.opacity=T.MathUtils.smoothstep(front,.14,.5);
        sceneNote.style.transform=`translate(-50%,-50%) translate(${((1+projected.x)*.5*root.clientWidth).toFixed(1)}px,${((1-projected.y)*.5*root.clientHeight).toFixed(1)}px)`;
      }
    }else standHero(calm?10:delta, time);
    for (const step of steps) {
      if (step.mark.hidden) continue;
      projected.copy(step.point).applyMatrix4(globe.matrixWorld);
      normal.copy(projected).sub(pivot.position).normalize();
      const front = normal.dot(eye.copy(camera.position).sub(projected).normalize());
      projected.project(camera);
      const x = (projected.x + 1) / 2 * root.clientWidth, y = (1 - projected.y) / 2 * root.clientHeight;
      // Road markers are HTML overlays. Do not paint or hit-test through
      // the Awakener when their projected positions overlap.
      const behind = heroCard.visible && figure.shown > .45 &&
        Math.abs(x - figure.x) < figure.half + 8 && y < figure.foot + 8 && y > figure.foot - figure.high - 8;
      const name = step.realm.at;
      const underLabel = name?.[2] > .45 && Math.abs(x - name[0]) < (step.realm.wide || 110)/2 + 8;
      let labelY = y, labelX = x;
      if (step.mark.dataset.state === 'now') {
        const half = (step.width ??= step.mark.offsetWidth || 140) / 2 + 6;
        labelX = T.MathUtils.clamp(x,half,root.clientWidth-half);
        const limit = panelBox && panelBox.top>0 && labelX+half>panelBox.left && labelX-half<panelBox.right
          ? panelBox.top - 28 : root.clientHeight - 28;
        if (underLabel && Math.abs(y-name[1]) < 44)
          labelY = name[1] + (name[1]+44 <= limit && y>=name[1] ? 44 : -44);
        labelY = Math.min(labelY,limit);
      }
      step.mark.style.transform = `translate(-50%,-50%) translate(${labelX.toFixed(1)}px,${labelY.toFixed(1)}px)`;
      step.mark.style.opacity = behind ? '0' : T.MathUtils.smoothstep(front, .12, .4).toFixed(2);
      step.mark.style.pointerEvents = front > .25 && !behind ? 'auto' : 'none';
      step.mark.toggleAttribute('data-near', state.focused === step.realm);
      step.at = `${x.toFixed(1)},${y.toFixed(1)}`;
      step.front = front;
    }
    for (const item of lines) {
      const own = steps.filter(step => step.realm === item.realm), done = own.filter(step => step.mark.dataset.state === 'done').length;
      item.line.hidden = own[0].mark.hidden;
      if (own[0].mark.hidden) { item.line.style.opacity = '0'; continue; }
      item.ahead.setAttribute('points', own.map(step => step.at).join(' '));
      item.walked.setAttribute('points', own.slice(0, done + 1).map(step => step.at).join(' '));
      item.line.style.opacity = own[0].mark.hidden || (state.focused && state.focused !== item.realm) ? '0' : T.MathUtils.smoothstep(Math.min(...own.map(step => step.front)), .1, .35).toFixed(2);
    }
    for (const realm of glows) {
      const { light, sparks, seeds, born } = realm.glow, rise = T.MathUtils.clamp((time - born) / 2.2,0,1), at = sparks.geometry.attributes.position;
      if (!realm.glow.holder.visible)continue;
      sparks.visible=!calm;
      const brightness=state.survey?.22:.50;
      if (calm) { light.material.opacity = brightness; continue; }
      light.material.opacity = (brightness + Math.sin(time * 1.3) * .06) * rise;
      light.scale.setScalar(realm.size * (1.9 + Math.sin(time * .9) * .15) * (.4 + rise * .6));
      for (let i = 0; i < at.count; i++) {
        const life = (time * .11 * seeds[i * 4 + 3] + seeds[i * 4 + 2]) % 1, angle = seeds[i * 4] + time * .25 * seeds[i * 4 + 3], reach = realm.size * seeds[i * 4 + 1] * (.5 + life * .5);
        at.setXYZ(i, Math.cos(angle) * reach, life * realm.size * 1.5, Math.sin(angle) * reach);
      }
      at.needsUpdate = true;
      sparks.material.opacity = .9 * rise;
    }
    // Five labels have a stable order even if the models finish loading out of order.
    visibleTags.length = 0;
    const mapWidth = root.clientWidth, mapHeight = root.clientHeight;
    const compact = mapWidth <= 760 || mapHeight <= 540;
    const tagRight = realmBounds && realmBounds.left > mapWidth * .5 ? realmBounds.left : mapWidth;
    const tagBottom = realmBounds && tagRight === mapWidth ? realmBounds.top : mapHeight;
    for (const entry of creatures) {
      const shown = state.focused === entry.realm && !state.survey;
      entry.grow += ((shown ? 1 : 0) - entry.grow) * (calm?1:1 - Math.exp(-delta * 5));
      const hideTag = !shown || !entry.holder || entry.grow < .5;
      if (entry.tag.hidden !== hideTag) entry.tag.hidden = hideTag;
      if (!entry.holder) continue;
      entry.holder.visible = entry.grow > .02;
      if (!entry.holder.visible) continue;
      const hop = calm ? 1 : T.MathUtils.clamp((time - entry.hopAt) / .55, 0, 1), beat = calm ? 0 : time * 2.1 + entry.index * 1.7;
      entry.holder.scale.setScalar(entry.unit * entry.grow * (state.inspected === entry.id ? 1.22 : 1));
      entry.body.position.y = entry.tall * (Math.sin(hop * Math.PI) * .42 + (entry.found ? Math.max(0, Math.sin(beat)) ** 6 * .09 : 0));
      entry.body.rotation.y = Math.sin(beat * .37) * .28 + Math.sin(hop * Math.PI * 2) * .5;
      entry.body.scale.y = 1 + Math.sin(beat * 1.3) * .018;
      if (entry.head && entry.found) entry.head.rotation.y = entry.headTurn + Math.sin(beat * .53) * .22;
      entry.holder.updateMatrixWorld(true);
      entry.top.set(0, entry.tall * (entry.index % 2 ? 1.75 : 1.3), 0).applyMatrix4(entry.holder.matrixWorld).project(camera);
      const active = state.inspected === entry.id;
      const half = compact && !active ? 19 : 64;
      const fromLeft = (entry.top.x + 1) * .5 * mapWidth;
      const x = T.MathUtils.clamp(fromLeft, half, tagRight - half);
      const y = T.MathUtils.clamp((1 - entry.top.y) * .5 * mapHeight, 84, Math.max(84, tagBottom - 8));
      entry.tagX = x; entry.tagY = y; entry.half = half;
      if (compact && !hideTag) visibleTags.push(entry);
      if (!compact) entry.tag.style.transform = `translate(-50%,-100%) translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
    }
    if (compact && state.focused) {
      // Keep neighbouring markers distinct even at the edge of the viewport.
      const tags = visibleTags.sort(orderTags);
      let left = 0, right = tagRight;
      for (const item of tags) {
        item.tagX = Math.max(left + item.half, item.tagX);
        left = item.tagX + item.half;
      }
      for (let i = tags.length - 1; i >= 0; i--) {
        const item = tags[i];
        item.tagX = Math.min(right - item.half, item.tagX);
        right = item.tagX - item.half;
        item.tag.style.transform = `translate(-50%,-100%) translate(${item.tagX.toFixed(1)}px,${item.tagY.toFixed(1)}px)`;
      }
    }
    renderer.render(scene, camera);
    // Reveal the textured planet without waiting for every island model to download.
    if (!painted && map.image && data.image) {
      painted = true;
      window.Animyth.stage?.revealWorld();
    }
  }

  return {
    start() { if (running) return; running = true; clock.start(); resize(); tick(); },
    stop() { running = false; cancelAnimationFrame(frame); },
    // Gives everything back to the graphics card: on a phone the globe and a battle do not fit in memory together.
    // The world is built again, from the browser's cache, the next time it is opened.
    destroy() {
      running = false; cancelAnimationFrame(frame); life.abort(); watcher.disconnect(); panelWatcher.disconnect();
      // The hero's living card lets go of its own picture memory too.
      heroButton.replaceChildren(); heroFace = '';
      clearFigures();
      disposeModel(scene);
      shadow.dispose();
      plate.width = plate.height = 0;
      atlas.width=atlas.height=painting.width=painting.height=0;
      canvas.dataset.freed = '1';
      renderer?.dispose();
      renderer?.forceContextLoss();
      canvas.width = canvas.height = 1;
    },
    overview, refresh,
    // Where the hero stands on screen, for the checks that look at this page.
    hero() { const at = heroCard.position.clone().project(camera); return { on: figure.on, ready: figure.ready, shown: +figure.shown.toFixed(2), x: Math.round((at.x + 1) / 2 * root.clientWidth), y: Math.round((1 - at.y) / 2 * root.clientHeight), tall: Math.round(heroCard.scale.y / (2 * Math.tan(camera.fov * Math.PI / 360) * heroCard.position.distanceTo(camera.position)) * root.clientHeight), face: figure.face }; },
    // A realm has just been healed: fly to it and say so.
    homecoming,
    celebrate(id) {
      const realm = realms.find(item => item.id === id), whole = id === 'kalyra';
      if (!realm && !whole) return;
      if (whole) { for (const each of realms) { heal(each); each.glow.born = clock.elapsedTime + .4; } overview(); state.spin = -.012; }
      else { heal(realm); realm.glow.born = clock.elapsedTime + .6; setTimeout(() => { if (!life.signal.aborted && running && !state.focused && state.dive===null) focus(realm); }, 500); }
      const left = realms.length - (campaign?.healedCount() ?? 0);
      const banner = document.createElement('div');
      banner.className = 'world-healed'; banner.setAttribute('role', 'status'); banner.style.setProperty('--faction', whole ? '#ffd98a' : factions[id].color);
      banner.innerHTML = whole ? '<small>Six realms awake</small><strong>Kalyra is whole</strong><span>Haven shines again. Seven lights on the water. A pack is waiting in Legends.</span>'
        : `<small>The Warden is awake</small><strong>${factions[id].name} is healed</strong><span>${window.Animyth.chronicle.landmark(id)} ${left ? `${left} ${left === 1 ? 'realm still sleeps' : 'realms still sleep'}.` : 'Every realm is awake.'}</span>`;
      root.append(banner);
      window.Animyth.soundscape?.cue?.('victory', { volume: .8 });
      setTimeout(() => banner.classList.add('leaving'), 5200);
      setTimeout(() => banner.remove(), 6200);
    },
    arrive() {
      const current = realms.find(r=>r.id===campaign?.node()?.realm);
      if (current && !root.dataset.turned) {
        const to = Math.PI / 2 - (current.u * .2 + current.mark[0] * .8) * Math.PI * 2;
        state.yaw = state.target.yaw = to;
        // Centre the active island above the bottom sheet on portrait screens.
        const tilt = root.clientWidth < root.clientHeight ? .15 : 0;
        state.pitch = state.target.pitch = (.5 - current.v) * Math.PI - tilt;
      } else if (root.dataset.turned) state.yaw = Number(root.dataset.turned);
      state.dive = null; root.removeAttribute('data-diving'); state.distance = 9; state.target.distance = 4.45; },
    dive() { overview(); state.next = campaign?.node()?.realm ?? null; state.dive = clock.elapsedTime; state.spin = 0; root.toggleAttribute('data-diving', true); },
  };
}

let world = null, resume = false, entering = 0, leaving = 0, arrival = 0;
const root = document.getElementById('world');
function refresh(first) {
  if (world) return world.refresh(first);
  const destination = root?.querySelector('.destination');
  if (!destination) return;
  destination.hidden = !window.Animyth.campaign?.ended();
  if (!destination.hidden) {
    root.dataset.next = 'Play';
    havenActions(destination, window.Animyth.collection?.read());
  } else destination.replaceChildren();
}
function open(backToBattle = false) {
  if (!root) return;
  if (!root.hidden && !leaving && !(homeAvailable() && window.Animyth.campaign.fresh() === 'kalyra')) return true;
  root.removeAttribute('data-profile');
  clearTimeout(leaving); leaving = 0;
  root.classList.remove('leaving');
  resume = Boolean(window.Animyth.ui.pending?.()) || (backToBattle && window.Animyth.ui.canResume());
  window.Animyth.trail?.mark('world',resume ? 'return' : 'start');
  root.toggleAttribute('data-resume', resume);
  if (!world && !root.dataset.still) {
    try { world = build(root); } catch (error) {
      // No WebGL: the same world as a painted still, with the same way in.
      console.warn('World globe unavailable', error);
      root.dataset.still = 'true';
      root.innerHTML = `
        <img class="world-still" alt="The world of Kalyra, a globe of six realms" src="assets/world/hero.webp">
        <div class="world-shade" aria-hidden="true"></div>
        <header class="world-title"><p>The World of</p><h1>Kalyra</h1></header>
        <div class="world-actions opening-actions"><span class="destination" hidden></span><button type="button" class="primary world-play">Play</button></div>`;
    }
  }
  root.hidden = false; document.body.classList.add('world-open');
  world?.overview(); world?.arrive(); refresh(); world?.start();
  if (root.dataset.still) window.Animyth.stage?.revealWorld();
  root.querySelector('.world-play').textContent = resume ? 'Back to battle' : root.dataset.next || document.getElementById('skipOpening')?.textContent || 'Play';
  if (resume) { window.Animyth.soundscape?.scene?.('menu'); return true; }
  let arrived = false;
  // Wait for the first painted frame and any realm celebration. Never open
  // over another panel or interrupt a player who has left the globe.
  const welcomeHome = () => {
    arrival = 0;
    if (root.hidden || root.inert || leaving || entering || root.matches('[data-focused],[data-map],[data-profile]') ||
        document.querySelector('dialog[open],.intro') || !homeAvailable()) return;
    if (document.documentElement.classList.contains('loading-world') || root.querySelector('.world-healed')) {
      arrival = setTimeout(welcomeHome, 200);
      return;
    }
    arrived = window.Animyth.homeArrival?.welcome();
  };
  const welcome = () => {
    const healed = window.Animyth.campaign?.fresh(true);
    if (healed) { refresh(); world?.celebrate(healed); }
    if (homeAvailable()) {
      clearTimeout(arrival);
      arrival = setTimeout(welcomeHome, healed && world ? 6250 : 320);
    }
  };
  const healed = window.Animyth.campaign?.fresh();
  if (!window.Animyth.chronicle.resume(welcome)) welcome();
  world?.homecoming();
  // The first visit of a new day brings a welcome-back gift and a short recap. There is no streak to lose.
  const back = window.Animyth.daily?.welcome();
  if (back?.returning && !healed) setTimeout(() => {
    if (root.hidden || leaving || entering || resume || arrived || arrival || document.querySelector('dialog[open],.intro')) return;
    world?.refresh();
    window.Animyth.daily.show({ back: true, gift: back.gift });
  }, 1400);
  window.Animyth.soundscape?.scene?.('menu');
  return true;
}
function close() {
  if (!root || root.hidden) return;
  clearTimeout(arrival); arrival = 0;
  window.Animyth.soundscape?.ambience?.(null);
  clearTimeout(entering); entering = 0;
  if (leaving) return;
  const finish = () => {
    leaving = 0;
    root.hidden = true; root.classList.remove('leaving'); document.body.classList.remove('world-open'); world?.stop();
    root.removeAttribute('data-diving'); root.removeAttribute('data-focused');
    if (handheld && world) {
      world.destroy(); world = null;
      root.replaceChildren();
      delete root.dataset.still;
      window.Animyth.trail?.mark('globe-freed');
    }
  };
  if (handheld) finish();
  else { root.classList.add('leaving'); leaving = setTimeout(finish, 650); }
}
window.Animyth.world = { open, close, refresh, hero: () => world?.hero() ?? null,
  film(active) {
    if (active) world?.stop();
    else if (!root?.hidden && !leaving) world?.start();
  },
};

// Opening: the globe is the first thing the player sees; Play hands over to the existing start button.
root?.addEventListener('click', event => {
  if (root.hasAttribute('data-diving')) return;
  if (event.target.closest('[data-home-continue]')) {
    clearTimeout(arrival); arrival = 0;
    if (!leaving && homeAvailable()) window.Animyth.homeArrival?.continue();
    return;
  }
  if (!event.target.closest('.world-play')) return;
  const enter = () => {
    close();
    if (resume) {
      window.Animyth.trail?.mark('battle-resume');
      window.Animyth.ui.resume();
    }
    else document.getElementById('skipOpening')?.click();
  };
  if (resume || !world || root.dataset.still || matchMedia('(prefers-reduced-motion: reduce)').matches) { enter(); return; }
  window.Animyth.soundscape?.start?.(); window.Animyth.soundscape?.cue?.('world-dive', { volume: .9 });
  world.dive();
  entering = setTimeout(enter, 1350);
});
document.getElementById('openWorld')?.addEventListener('click', () => {
  open(true);
});
// The bundle is loaded after the first screens, so the page may already be parsed.
const boot = () => {
  if (!document.body.classList.contains('opening')) return;
  open();
  if (!(window.Animyth.collection?.read().matches > 0)) world?.refresh(true);
};
if (document.readyState === 'loading') window.addEventListener('DOMContentLoaded', boot); else boot();
