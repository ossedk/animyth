import * as T from '../showcase/vendor/three/build/three.module.min.js';
import { GLTFLoader } from '../showcase/vendor/three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from '../showcase/vendor/three/addons/libs/meshopt_decoder.module.js';
import { air, installRavineMist, installRuinSky } from './ravine-fog.mjs';
import { fitTextures, handheld } from './device.mjs';
import { buildSurveyMasonry } from './ruin-masonry.mjs';
import { fixedShadows } from './terrain-shadows.mjs';
import { terrainDetail } from './arena-lod.mjs';
import { mergeGeometries } from '../showcase/vendor/three/addons/utils/BufferGeometryUtils.js';

// Deck endpoints are surveyed against the approved 1672 × 941 overview.
const bridges = [
  { far:[-5.03,-5.14], near:[-4.62,3.74], width:3.52, elevation:.03, seats:[[2.03,3.13],[-3.94,-4.76]], offset:[[-.31,.61],[-.38,.49]] },
  { far:[-.43,-6.18], near:[-.11,3.30], width:4.24, elevation:.15, seats:[[.88,2.58],[-4.67,-5.61]], offset:[[-.49,.57],[-.39,.59]] },
  { far:[4.00,-7.51], near:[4.76,2.31], width:3.44, elevation:-.14, seats:[[.52,1.66],[-4.96,-6.52]], offset:[[.36,-.58],[.39,-.52]] },
];

export const v = (x, y, z) => new T.Vector3(x, y, z);

function bridgeX(bridge,z) {
  const ratio = (z-bridge.far[1])/(bridge.near[1]-bridge.far[1]);
  return T.MathUtils.lerp(bridge.far[0],bridge.near[0],ratio);
}

export const bankColor = [0xe8a264, 0x92c9e8];
export const laneCenters = bridges.map(bridge=>bridgeX(bridge,0));

let walled = false;
export function seat(side,lane,row) {
  const bridge = bridges[lane];
  // Where a place has walls along its bridges, the west bridge's near corner stands between the camera and the
  // player's legends, so they step a little up the bridge and in from the wall.
  const [dx,dz] = walled && side === 0 && lane === 0 ? [.42,-.6] : [0,0];
  const z = bridge.seats[side][row]+dz;
  return v(bridgeX(bridge,z)+bridge.offset[side][row]+dx,bridge.elevation,z);
}

export function approachAnchor(lane,distance) {
  const bridge = bridges[lane];
  const z = bridge.near[1]+distance;
  return v(bridgeX(bridge,z),bridge.elevation,z);
}

export function haloTexture() {
  const image = document.createElement('canvas');
  image.width = image.height = 96;
  const ctx = image.getContext('2d');
  const g = ctx.createRadialGradient(48, 48, 2, 48, 48, 48);
  g.addColorStop(0, '#fff');
  g.addColorStop(.24, '#ffffffcf');
  g.addColorStop(.52, '#fff5');
  g.addColorStop(1, '#fff0');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 96, 96);
  return new T.CanvasTexture(image);
}

export function shadowTexture() {
  const image = document.createElement('canvas');
  image.width = image.height = 96;
  const ctx = image.getContext('2d');
  const g = ctx.createRadialGradient(48, 48, 6, 48, 48, 48);
  g.addColorStop(0, '#040507e9');
  g.addColorStop(.42, '#03050999');
  g.addColorStop(1, '#0000');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 96, 96);
  return new T.CanvasTexture(image);
}

export function cutStone(points, depth, bevel = .08) {
  const outline = new T.Shape();
  for (const [i, [x, z]] of points.entries()) {
    if (i === 0) outline.moveTo(x, -z);
    else outline.lineTo(x, -z);
  }
  outline.closePath();
  const geometry = new T.ExtrudeGeometry(outline, { depth, steps: 1, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel * .62, bevelSegments: 2 });
  geometry.rotateX(-Math.PI / 2);
  return geometry;
}

export function polygon(rx, rz, count = 8, rotation = Math.PI / count) {
  return Array.from({ length: count }, (_, i) => {
    const angle = i * Math.PI * 2 / count + rotation;
    return [Math.cos(angle) * rx, Math.sin(angle) * rz];
  });
}

export function mesh(parent, material, geometry, x, y, z, cast = true) {
  const object = new T.Mesh(geometry, material);
  object.position.set(x, y, z);
  object.castShadow = cast;
  object.receiveShadow = true;
  parent.add(object);
  return object;
}

export function glowSprite(map, color, size, opacity) {
  const object = new T.Sprite(new T.SpriteMaterial({ map, color, transparent: true, opacity, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false }));
  object.scale.setScalar(size);
  return object;
}

function hash(i, variant = 0) {
  const raw = Math.sin(i * 19.312 + variant * 392.56) * 7331.8293;
  return raw - Math.floor(raw);
}

export async function loadTripoTerrain() {
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const textures = new T.TextureLoader();
  // A transient failure should not discard the other decoded Tripo assets.
  // Only retry the failed resource, never the entire terrain or renderer.
  async function required(source, name) {
    try { return await source.loadAsync(name); }
    catch {
      await new Promise(resolve => setTimeout(resolve, 750));
      return source.loadAsync(name);
    }
  }
  // Start mobile indices during decoding, alongside the other downloads,
  // bridge-height survey and renderer setup. The first draw can use them.
  const ready=[];
  const structure=async(file,role)=>{
    const model=await required(loader,file);
    if(handheld)ready.push(terrainDetail(model.scene,role,150));
    return model;
  };
  // The far ruins are scenery behind the board, set in place as they arrive.
  const rampart = loader.loadAsync('assets/askekammeret-rampart-tripo.glb?v=4').then(async model => {
    if(handheld)await terrainDetail(model.scene,'scenery',850);
    return fitTextures(model.scene);
  }, () => null);
  const [bridge, gate, world, skyline, stoneDetail, masonry] = await Promise.all([
    structure('assets/askebroen-tripo.glb?v=4','bridge'),
    structure('assets/askekammeret-gate-tripo.glb?v=4','gate'),
    structure('assets/world-tripo.glb?v=2','scenery'),
    textures.loadAsync('assets/askekammeret-skyline.webp').catch(() => null),
    required(textures, 'assets/askekammeret-basalt.webp'),
    required(textures, 'assets/askekammeret-murvaerk.webp'),
  ]);
  for (const model of [bridge,gate,world]) if (model) fitTextures(model.scene);
  return { ready:Promise.all(ready),bridge:bridge.scene, gate:gate.scene, world:world.scene, rampart, skyline, stoneDetail, masonry };
}

function weatheredStone(material,detail,coarse) {
  material.onBeforeCompile = shader => {
    shader.uniforms.stoneDetail = { value:detail };
    if (coarse) { shader.uniforms.ruinAtlas = { value:coarse }; Object.assign(shader.uniforms,material.userData.growth); }
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>','#include <common>\nvarying vec3 vStonePosition;\nvarying vec3 vStoneNormal;')
      .replace('#include <begin_vertex>',`#include <begin_vertex>
vec4 localStone = vec4(position,1.0);
vec3 localNormal = objectNormal;
#ifdef USE_INSTANCING
localStone = instanceMatrix*localStone;
localNormal = mat3(instanceMatrix)*localNormal;
#endif
vStonePosition = (modelMatrix*localStone).xyz;
vStoneNormal = normalize(mat3(transpose(inverse(modelMatrix)))*localNormal);`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>',`#include <common>
uniform sampler2D stoneDetail;
${coarse ? 'uniform sampler2D ruinAtlas;\nuniform sampler2D growthAtlas;\nuniform float growth;' : ''}
varying vec3 vStonePosition;
varying vec3 vStoneNormal;

vec3 stoneSample(sampler2D surface,vec3 p,vec3 axis) {
  return texture2D(surface,p.zy).rgb*axis.x
       + texture2D(surface,p.xz).rgb*axis.y
       + texture2D(surface,p.xy).rgb*axis.z;
}

vec3 chipNormal(vec3 positionInView,vec3 surfaceNormal,float relief) {
  vec3 right = dFdx(positionInView);
  vec3 up = dFdy(positionInView);
  vec3 slopeX = cross(up,surfaceNormal);
  vec3 slopeY = cross(surfaceNormal,right);
  float area = dot(right,slopeX);
  vec3 gradient = sign(area)*(dFdx(relief)*slopeX+dFdy(relief)*slopeY);
  return normalize(max(abs(area),.00000006)*surfaceNormal-gradient);
}`)
      .replace('#include <color_fragment>',`#include <color_fragment>
vec3 axis = pow(abs(normalize(vStoneNormal)),vec3(4.0));
axis /= max(.001,axis.x+axis.y+axis.z);
vec3 grain = stoneSample(stoneDetail,vStonePosition*.73,axis);
float relief = dot(grain,vec3(.30,.59,.11));
${coarse ? `
vec3 coarseRock = stoneSample(ruinAtlas,vStonePosition*.61,axis);
float seams = .87+.15*sin(vStonePosition.x*.81+vStonePosition.z*.73)+.08*sin(vStonePosition.y*1.22);
diffuseColor.rgb *= (coarseRock*.73+grain*.80+vec3(.025,.027,.032))*seams;
// A place can let the ground grow over: its own painted floor on everything that faces up, a green cast on the rest.
float lying = growth*smoothstep(.30,.72,normalize(vStoneNormal).y);
vec3 floorPaint = texture2D(growthAtlas,vStonePosition.xz*.19).rgb;
diffuseColor.rgb = mix(diffuseColor.rgb*mix(vec3(1.0),vec3(.66,.86,.52),growth),floorPaint*(.62+relief*.55),lying);
` : `
vec3 weather = clamp(grain*3.85+vec3(.55),.55,1.43);
diffuseColor.rgb *= mix(vec3(1.0),weather,.68);
`}`)
      .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor + (0.13-relief)*1.10,.66,.97);`)
      .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
normal = chipNormal(-vViewPosition,normal,relief*${coarse ? '.056' : '.048'});`);
  };
  material.customProgramCacheKey = () => coarse ? 'ruin-world-stone' : 'ruin-tripo-stone';
  return material;
}

function ruinStone(texture,detail) {
  const material = new T.MeshStandardMaterial({ color:0xb1a396,roughness:.89,metalness:.035,side:T.DoubleSide });
  material.userData.growth = { growthAtlas:{ value:texture }, growth:{ value:0 } };
  return weatheredStone(material,detail,texture);
}

function fitObject(model, size, offset = v(0,0,0)) {
  const mount = new T.Group();
  mount.add(model);
  const bounds = new T.Box3().setFromObject(mount);
  const original = bounds.getSize(v(0,0,0));
  const origin = bounds.getCenter(v(0,0,0));
  mount.scale.set(size.x/original.x,size.y/original.y,size.z/original.z);
  mount.position.set(-origin.x*mount.scale.x, -bounds.min.y*mount.scale.y,-origin.z*mount.scale.z).add(offset);
  mount.updateMatrixWorld(true);
  return mount;
}

const waterLevel = -4.55;

function tintModel(model,tint,detail) {
  model.traverse(object => {
    if (!object.isMesh) return;
    object.material = object.material.clone();
    object.material.color.multiply(new T.Color(tint));
    object.material.roughnessMap = null;
    object.material.metalnessMap = null;
    object.material.roughness = .92;
    object.material.metalness = .02;
    if (object.material.map) object.material.map.anisotropy = 8;
    if (object.material.normalMap) object.material.normalScale.set(.91,.91);
    if (detail) weatheredStone(object.material,detail);
    object.receiveShadow = true;
    object.castShadow = true;
  });
}

function installBridges(scene,asset,stoneDetail,dress = (model,lane) => tintModel(model,[0xdbbc8f,0xc8beac,0xadc3d6][lane],stoneDetail)) {
  const oriented = new T.Group();
  oriented.add(asset);
  const dimensions = new T.Box3().setFromObject(asset).getSize(new T.Vector3());
  if (dimensions.x > dimensions.z) asset.rotation.y += Math.PI/2;
  const ray = new T.Raycaster(v(0,5,0),v(0,-1,0),0,7);
  const sampleCount = 18;
  const foundations = [];
  const profiles = bridges.map((profile,lane) => {
    const { far,near,width,elevation } = profile;
    const dx = near[0]-far[0], dz = near[1]-far[1];
    const model = oriented.clone(true);
    model.rotation.y = lane === 1 ? 0 : Math.PI;
    dress(model,lane);
    const bridge = new T.Group();
    bridge.userData.live = true;
    bridge.add(fitObject(model,v(width,3.98,Math.hypot(dx,dz)),v(0,-3.93,0)));
    bridge.position.set((near[0]+far[0])*.5,0,(near[1]+far[1])*.5);
    bridge.rotation.y = Math.atan2(dx,dz);
    function measure(z) {
      const x = bridgeX(profile,z);
      const samples = [-.52,0,.52].map(offset => {
        ray.ray.origin.set(x+offset,5,z);
        return ray.intersectObject(bridge,true)[0]?.point.y;
      }).filter(Number.isFinite).sort((a,b) => a-b);
      return samples[Math.floor(samples.length/2)] ?? -.21;
    }
    bridge.updateMatrixWorld(true);
    bridge.position.y += elevation-measure((far[1]+near[1])*.5);
    bridge.updateMatrixWorld(true);
    const heights = Array.from({length:sampleCount+1},(_,i) => {
      const z = T.MathUtils.lerp(far[1]+.17,near[1]-.17,i/sampleCount);
      return T.MathUtils.clamp(measure(z),elevation-.24,elevation+.20);
    });
    terrainDetail(bridge,'bridge');
    scene.add(bridge);
    foundations.push(bridge);
    return heights;
  });

  return { profiles,foundations };
}

// The deck height under a point, read from the bridges that stand right now.
function deckHeight(profiles,x,z) {
  const sampleCount = profiles[0].length-1;
  {
    let lane = 0;
    for (let i=1;i<bridges.length;i++) {
      if (Math.abs(bridgeX(bridges[i],z)-x)<Math.abs(bridgeX(bridges[lane],z)-x)) lane = i;
    }
    const {near,far} = bridges[lane];
    const coordinate = sampleCount * T.MathUtils.clamp((z-far[1]-.17)/(near[1]-far[1]-.34),0,1);
    const index = Math.floor(coordinate);
    return T.MathUtils.lerp(profiles[lane][index],profiles[lane][Math.min(sampleCount,index+1)],coordinate-index);
  }
}

// Wood, bark and leaves keep their own painted surface; they only need shadows and sharp texture at a slant.
function dressLiving(model,shade = 1,cast = true) {
  model.traverse(object => {
    if (!object.isMesh) return;
    object.castShadow = cast; object.receiveShadow = true;
    object.material.roughness = Math.max(object.material.roughness,.82);
    object.material.metalness = 0;
    object.material.color.multiplyScalar(shade);
    if (object.material.map) object.material.map.anisotropy = 8;
  });
  return model;
}

// A place's own structures, fetched the first time a battle stands there.
// Every place has a bridge, a gate and a lantern, and three kinds of scenery: something tall on the skyline, a
// landmark by the lanes and small glowing things along the banks. `glow` is their light, `big` scales the three kinds.
const piece = (id,name) => `assets/places/${id}-${name}.glb?v=2`;
const structures = {
  grove: { bridge:piece('grove','bridge'), gate:piece('grove','gate'), lantern:piece('grove','lantern'),
    tall:piece('grove','tree'), small:piece('grove','mushrooms'), mid:piece('grove','roots'), ground:'assets/places/grove-ground.webp?v=1' },
  ...Object.fromEntries(['bastion','lumen','veil','tide'].map(id => [id,{ ...Object.fromEntries(['bridge','gate','lantern','tall','mid','small'].map(name => [name,piece(id,name)])), ground:`assets/places/${id}-ground.webp?v=1` }])),
};
const dressing = {
  grove: { glow:0x9fe8b0, big:[1,1,1] },
  bastion: { glow:0x9fd4ff, big:[1.05,1.7,1.15], bridge:.56 },
  lumen: { glow:0xffd27a, big:[.95,1.6,1.1], bridge:.5 },
  veil: { glow:0xd9a2ff, big:[.9,1.7,1.15], bridge:.8 },
  tide: { glow:0x7ff0e4, big:[.9,1.8,1.3], bridge:.56 },
};
const fetched = new Map();
function loadStructures(id) {
  if (!structures[id]) return null;
  if (!fetched.has(id)) {
    const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
    const load=async([name,file])=>{
      if(!file.includes('.glb'))return [name,await new T.TextureLoader().loadAsync(file).catch(()=>null)];
      const root=await loader.loadAsync(file).then(model=>fitTextures(model.scene)).catch(()=>null);
      if(root && handheld)await terrainDetail(root,({bridge:'bridge',gate:'gate',lantern:'lamp'})[name]??'scenery',850);
      return [name,root];
    };
    fetched.set(id,Promise.all(Object.entries(structures[id]).map(load))
      .then(Object.fromEntries,() => { fetched.delete(id); return null; }));
  }
  return fetched.get(id);
}

// Sets a model down whole (its own proportions), a given height tall, standing on a point.
function standWhole(parent,model,height,position,turn = 0,role='scenery') {
  terrainDetail(model,role);
  const holder = new T.Group(), bounds = new T.Box3().setFromObject(model), size = bounds.getSize(v(0,0,0)), middle = bounds.getCenter(v(0,0,0));
  const scale = height/size.y;
  model.position.set(-middle.x,-bounds.min.y,-middle.z);
  holder.add(model); holder.scale.setScalar(scale); holder.position.copy(position); holder.rotation.y = turn;
  parent.add(holder);
  return holder;
}

const waterTint = { value:new T.Color(1,1,1) };
function waterMaterial(fall) {
  return new T.ShaderMaterial({
    transparent: fall,
    depthWrite: !fall,
    side: T.DoubleSide,
    fog: true,
    uniforms: { ...T.UniformsUtils.clone(T.UniformsLib.fog), time: { value: 0 }, tint: waterTint },
    vertexShader: `
      varying vec2 surface;
      #include <fog_pars_vertex>
      void main() {
        surface = uv;
        vec4 mvPosition = modelViewMatrix * vec4(position,1.0);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }
    `,
    fragmentShader: `
      #include <fog_pars_fragment>
      uniform float time;
      uniform vec3 tint;
      varying vec2 surface;
      float waterHash(vec2 p) {
        vec3 n=fract(vec3(p.xyx)*.1031);
        n+=dot(n,n.yzx+33.33);
        return fract((n.x+n.y)*n.z);
      }
      float waterNoise(vec2 p) {
        vec2 i=floor(p);
        vec2 f=fract(p);
        f=f*f*(3.0-2.0*f);
        return mix(mix(waterHash(i),waterHash(i+vec2(1.0,0.0)),f.x),
                   mix(waterHash(i+vec2(0.0,1.0)),waterHash(i+1.0),f.x),f.y);
      }
      void main() {
        vec2 uv = surface;
        float folds = sin(uv.x*59.0 + sin(uv.y*22.0 + time*.72)*1.7);
        float ripples = sin(uv.y*177.0 + folds*4.9 + time*2.4) * sin(uv.x*113.0+time*.82);
        vec3 base = vec3(.022,.055,.079);
        float alpha = 1.0;
        ${fall ? `
        float slide = uv.y + time*.63;
        float shear = waterNoise(vec2(uv.x*4.8,slide*9.6)) - .5;
        float rills = waterNoise(vec2(uv.x*46.0+shear*.52,slide*7.7));
        float sheets = waterNoise(vec2(uv.x*12.7+shear*.84,slide*4.2));
        float aeration = waterNoise(vec2(uv.x*96.0,slide*36.0))*.31;
        float shape = smoothstep(.04,.31,uv.x)*(1.0-smoothstep(.69,.98,uv.x));
        float foam = smoothstep(.35,.83,rills*.51+sheets*.41+aeration);
        base = mix(vec3(.027,.067,.095),vec3(.33,.56,.67),foam*.53 + sheets*.33);
        alpha = shape*smoothstep(.0,.17,uv.y)*(.24+sheets*.42+foam*.28);
        ` : `
        base += vec3(.031,.080,.108)*(.32 + ripples*.23);
        base += vec3(.10,.17,.22)*pow(max(0.0,ripples),8.0)*.23;
        `}
        gl_FragColor = vec4(base*tint,alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }
    `,
  });
}

function archPortal(scene,glow,location) {
  const portal = new T.Shape();
  portal.moveTo(-.71,0);
  portal.lineTo(-.71,1.52);
  portal.quadraticCurveTo(-.71,2.14,0,2.65);
  portal.quadraticCurveTo(.71,2.14,.71,1.52);
  portal.lineTo(.71,0);
  portal.closePath();
  const aperture = new T.ShaderMaterial({
    side: T.DoubleSide,
    uniforms: { deep:{value:new T.Color(.004,.105,.32)}, bright:{value:new T.Color(.025,.31,.90)} },
    vertexShader: `
      varying vec2 surface;
      void main() {
        surface=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 deep;
      uniform vec3 bright;
      varying vec2 surface;
      void main() {
        float beam=exp(-abs(surface.x)*2.8);
        float columns=pow(sin(surface.x*132.0+surface.y*2.3)*.5+.5,5.0)*.36;
        float pool=exp(-surface.y*1.72);
        vec3 blue=deep+bright*(beam+columns+pool*.83);
        gl_FragColor=vec4(blue,1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
  const doorway = mesh(scene,aperture,new T.ShapeGeometry(portal,28),location.x,.27,location.z+.47,false);
  doorway.scale.set(.69,.46,1);
  const veil = glowSprite(glow,0x258eff,4.4,.51);
  veil.scale.y = 3.1;
  veil.position.set(location.x,1.02,location.z+.58);
  scene.add(veil);
  const light = new T.PointLight(0x37a6ff,75,11,1.8);
  light.position.set(location.x,.92,location.z+1.49);
  scene.add(light);
  return { veil, light, aperture };
}

// Banner cloth: the realm's colours and its mark (a flame for Ember, a leaf for the Grove).
const bannerCloth = {
  ember: { warm:['#361713','#78321c','#291211'], cold:['#173148','#304754','#152c43'], trim:'#b59159', mark:'#d7aa69', heart:['#672b1c','#304754'] },
  grove: { warm:['#12301a','#2f6a34','#0e2414'], cold:['#1c3324','#3f6048','#142a1c'], trim:'#c9b46a', mark:'#e4dd8a', heart:['#2f6a34','#3f6048'], leaf:true },
  bastion: { warm:['#13264a','#2a4f93','#0e1c38'], cold:['#1a2c4c','#3a5a8c','#12203a'], trim:'#c8d2de', mark:'#e6eef8', heart:['#2a4f93','#3a5a8c'] },
  lumen: { warm:['#5a3d0c','#c08a1e','#3f2a08'], cold:['#4c3a18','#a8873a','#33260e'], trim:'#fff0c0', mark:'#fff6d6', heart:['#c08a1e','#a8873a'] },
  veil: { warm:['#2a1248','#6a2fa8','#1c0c33'], cold:['#24163f','#55388c','#170e2b'], trim:'#d8c4f0', mark:'#f0d8ff', heart:['#6a2fa8','#55388c'] },
  tide: { warm:['#0c3a40','#1c8c8c','#082a2e'], cold:['#103840','#2a7c84','#0a282e'], trim:'#f0d8b0', mark:'#d8fff6', heart:['#1c8c8c','#2a7c84'] },
};
function paintBanner(place,cold) {
  const look = bannerCloth[place] ?? bannerCloth.ember, shades = cold ? look.cold : look.warm;
  const cloth = document.createElement('canvas');
  cloth.width = 128;
  cloth.height = 192;
  const ink = cloth.getContext('2d');
  const gradient = ink.createLinearGradient(0,0,128,20);
  shades.forEach((shade,i) => gradient.addColorStop(i*.5,shade));
  ink.fillStyle = gradient;
  ink.fillRect(0,0,128,192);
  ink.strokeStyle = look.trim;
  ink.lineWidth = 3;
  ink.strokeRect(9,8,110,175);
  ink.fillStyle = look.mark;
  ink.beginPath();
  if (look.leaf) {
    ink.moveTo(64,44); ink.bezierCurveTo(104,72,100,122,64,150); ink.bezierCurveTo(28,122,24,72,64,44); ink.fill();
    ink.strokeStyle = look.heart[cold ? 1 : 0]; ink.lineWidth = 4; ink.lineCap = 'round';
    ink.beginPath(); ink.moveTo(64,58); ink.lineTo(64,160);
    for (const [y,reach] of [[82,17],[102,21],[122,16]]) { ink.moveTo(64,y+9); ink.lineTo(64-reach,y-5); ink.moveTo(64,y+9); ink.lineTo(64+reach,y-5); }
    ink.stroke();
  } else {
    ink.moveTo(64,51);
    ink.bezierCurveTo(93,92,95,118,64,142);
    ink.bezierCurveTo(34,116,32,93,64,51);
    ink.fill();
    ink.fillStyle = look.heart[cold ? 1 : 0];
    ink.beginPath();
    ink.moveTo(65,75);
    ink.quadraticCurveTo(85,106,64,128);
    ink.quadraticCurveTo(50,103,65,75);
    ink.fill();
  }
  const texture = new T.CanvasTexture(cloth);
  texture.colorSpace = T.SRGBColorSpace;
  return texture;
}

function addBanner(scene, x, y, z, cold, hanging = false) {
  const cloths = { ember:paintBanner('ember',cold) }, texture = cloths.ember;
  const width = hanging ? .66 : .83;
  const height = hanging ? 1.36 : 1.48;
  const shape = new T.PlaneGeometry(width,height,10,16);
  const fabric = new T.MeshStandardMaterial({ map:texture, roughness:1, side:T.DoubleSide });
  const banner = mesh(scene,fabric,shape,x,y,z,false);
  banner.userData.live = true;
  banner.rotation.set(0,cold ? -.24 : .24,hanging ? -.18 : 0);
  const iron = new T.MeshStandardMaterial({ color:0x68523f, metalness:.43, roughness:.74 });
  const rig = new T.Group();
  scene.add(rig);
  rig.position.copy(banner.position);
  rig.rotation.copy(banner.rotation);
  const crossbar = mesh(rig,iron,new T.CylinderGeometry(.036,.036,width+.25,7),0,height*.52,0);
  crossbar.rotation.z = Math.PI/2;
  const postX = (cold ? 1 : -1)*(width*.50+.10);
  if (!hanging) mesh(rig,iron,new T.CylinderGeometry(.041,.077,y+.79,7),postX,(.76-y)*.5,-.05);
  mesh(rig,iron,new T.SphereGeometry(.068,8,6),postX,height*.52,-.05);

  const positions = shape.attributes.position;
  const wave = time => {
    for (let i=0;i<positions.count;i++) {
      const flex = .5-positions.getY(i)/height;
      const wind = Math.sin(time*2.3+positions.getX(i)*3.1+flex*2.8);
      positions.setZ(i,flex*.14*wind);
    }
    positions.needsUpdate = true;
    shape.computeVertexNormals();
  };
  wave.dye = place => { const id = bannerCloth[place] ? place : 'ember'; fabric.map = cloths[id] ??= paintBanner(id,cold); };
  return wave;
}

const flameGeometry = new T.PlaneGeometry(.89,1.075);

function brazierFlame(scene,x,base,z,offset,size) {
  const phase = { value: offset };
  const material = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { phase, size: { value: size } },
    vertexShader: `
      uniform float size;
      varying vec2 flameUV;
      void main() {
        flameUV = uv;
        vec4 center = modelViewMatrix * vec4(0.0,0.0,0.0,1.0);
        gl_Position = projectionMatrix * (center + vec4(position.xy*size,0.0,0.0));
      }
    `,
    fragmentShader: `
      uniform float phase;
      varying vec2 flameUV;

      float random(vec2 p) {
        vec3 h = fract(vec3(p.xyx) * .1031);
        h += dot(h,h.yzx + 33.33);
        return fract((h.x + h.y)*h.z);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f*f*(3.0-2.0*f);
        return mix(mix(random(i),random(i+vec2(1.0,0.0)),f.x),
          mix(random(i+vec2(0.0,1.0)),random(i+1.0),f.x),f.y);
      }

      float turbulence(vec2 p) {
        return noise(p)*.52+noise(p*2.13)*.27+noise(p*4.29)*.14+noise(p*8.15)*.07;
      }

      float tongue(float x,float y,float origin,float length,float width,float seed) {
        float rise = y / length;
        float sway = sin(rise*6.4 + phase*3.1 + seed)*.093*rise;
        sway += (noise(vec2(seed,rise*2.7-phase*2.9))-.50)*rise*.25;
        float cross = abs(x-origin*(1.0+rise*.55)-sway);
        float taper = width * pow(max(0.0,1.0-rise),.71);
        return (taper-cross) / width;
      }

      void main() {
        vec2 uv = flameUV;
        float y = uv.y;
        float x = uv.x-.5;
        float swirl = turbulence(vec2(x*13.0,y*10.0-phase*3.6));
        float folds = turbulence(vec2(x*21.0 + swirl*.84,y*15.0-phase*5.0));
        float middle = tongue(x,y,-.02,.92+sin(phase*4.2)*.07,.232,1.8);
        float left = tongue(x,y,-.12,.66+cos(phase*4.9)*.13,.124,7.3);
        float right = tongue(x,y,.10,.72+sin(phase*5.1+1.3)*.10,.145,4.1);
        float shape = max(middle,max(left,right));
        float edge = shape + (swirl-.54)*(.46+y*.84) + (folds-.51)*.22;
        float alpha = smoothstep(-.075,.042,edge)*smoothstep(.0,.075,y)*(1.0-smoothstep(.91,1.0,y));
        float heat = smoothstep(.028,.37,edge)*(.59+folds*.94)*(1.0-y*.81);
        vec3 red = vec3(.92,.094,.008);
        vec3 gold = vec3(1.62,.45,.025);
        vec3 core = vec3(2.36,1.02,.12);
        vec3 fire = mix(red,gold,smoothstep(.035,.55,heat));
        fire = mix(fire,core,smoothstep(.41,.90,heat));
        gl_FragColor = vec4(fire,alpha*(.78+folds*.22));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
  const flame = mesh(scene,material,flameGeometry,x,base+.52*size,z,false);
  flame.receiveShadow = false;
  flame.frustumCulled = false;
  return phase;
}

function mountRuin(scene,asset,size,position,rotation=0) {
  const prop = new T.Group();
  prop.add(fitObject(asset,size));
  prop.position.copy(position);
  prop.rotation.y = rotation;
  scene.add(prop);
  return prop;
}

function dressFloor(scene,rock,gateX) {
  const flagstones = cutStone([[-.59,-.41],[.36,-.45],[.56,-.30],[.53,.39],[.19,.47],[-.51,.43]],.13,.027);
  const scatter = new T.InstancedMesh(flagstones,rock,76);
  const stone = new T.Object3D();
  let stoneCount = 0;
  for (let i=0;i<76;i++) {
    const row = Math.floor(i/14);
    const x = (i%14-6.5)*.995+(row%2)*.34;
    const z = -5.15-row*.72+(hash(i,7)-.5)*.15;
    const lane = x < -2.45 ? 0 : x > 2.0 ? 2 : 1;
    if (z>bridges[lane].far[1]-.31) continue;
    stone.position.set(x,-.239+hash(i,6)*.035,z);
    stone.rotation.set((hash(i,8)-.5)*.05,hash(i,9)*.26-.13,(hash(i,10)-.5)*.058);
    stone.scale.set(.73+hash(i,11)*.36,.71+hash(i,12)*.36,.70+hash(i,13)*.38);
    stone.updateMatrix();
    scatter.setMatrixAt(stoneCount++,stone.matrix);
  }
  scatter.count = stoneCount;
  scatter.castShadow = true;
  scatter.receiveShadow = true;
  scene.add(scatter);
  const stairTop = cutStone([[-1.42,-.22],[1.37,-.23],[1.32,.29],[-1.34,.26]],.16,.045);
  for (let step=0;step<4;step++) {
    mesh(scene,rock,stairTop,gateX-.17,-.27+step*.055,-6.46-step*.34);
  }
}

function courseOfArch(parent,rock,rise,span,y,depth) {
  const blocks = 15;
  for (let i=0;i<blocks;i++) {
    const a = i*Math.PI/blocks+.011;
    const b = (i+1)*Math.PI/blocks-.011;
    const outer = 1.18+hash(i,23)*.035;
    const joint = new T.Shape();
    joint.moveTo(span*Math.cos(a),y+rise*Math.sin(a));
    joint.lineTo(span*outer*Math.cos(a),y+rise*outer*Math.sin(a));
    joint.lineTo(span*outer*Math.cos(b),y+rise*outer*Math.sin(b));
    joint.lineTo(span*Math.cos(b),y+rise*Math.sin(b));
    joint.closePath();
    const stone = new T.ExtrudeGeometry(joint,{depth,bevelEnabled:true,bevelSize:.038,bevelThickness:.033,bevelSegments:2});
    mesh(parent,rock,stone,0,0,0);
  }
}

function buildBridgeMasonry(scene,rock) {
  const crossing = new T.Group();
  crossing.position.set(1.95,-.16,-4.04);
  courseOfArch(crossing,rock,.70,.72,-1.36,.36);
  scene.add(crossing);
}

function layEdgeRubble(scene,rock,foundations) {
  const capacity = 108;
  const geology = new T.IcosahedronGeometry(1,0);
  const shards = new T.InstancedMesh(geology,rock,capacity);
  const moss = new T.InstancedMesh(geology,new T.MeshStandardMaterial({ roughness:.98 }),capacity);
  const palette = [0x63713b,0x535f32,0x91773a].map(color=>new T.Color(color));
  const piece = new T.Object3D();
  const ray = new T.Raycaster(v(0,5,0),v(0,-1,0),0,7);
  let index = 0, growth = 0;
  for (const [lane,bridge] of bridges.entries()) {
    for (const sign of [-1,1]) {
      for (let i=0;i<18;i++) {
        const sample = i+lane*37+sign*5;
        const t = hash(sample,34);
        const z = T.MathUtils.lerp(bridge.far[1]+.3,bridge.near[1]-.26,t);
        const x = bridgeX(bridge,z)+sign*(bridge.width*.45+hash(sample,18)*.14);
        ray.ray.origin.set(x,5,z);
        const surface = ray.intersectObject(foundations[lane],true)[0];
        if (!surface || surface.point.y<bridge.elevation-.15) continue;
        const size = .046+hash(sample,12)*.095;
        piece.position.copy(surface.point);
        piece.position.y += size*.15;
        piece.scale.set(size*(.80+hash(sample,5)*1.5),size*.69,size*(1+hash(sample,9)));
        piece.rotation.set(hash(sample,14)*3.1,hash(sample,15)*6.26,hash(sample,19)*3.8);
        piece.updateMatrix();
        shards.setMatrixAt(index++,piece.matrix);
        if (hash(sample,31)<.47) {
          piece.position.y += size*.44;
          piece.scale.set(size*1.41,size*.36,size*1.55);
          piece.updateMatrix();
          moss.setMatrixAt(growth,piece.matrix);
          moss.setColorAt(growth++,palette[Math.floor(hash(sample,16)*palette.length)]);
        }
      }
    }
  }
  shards.count = index;
  moss.count = growth;
  shards.receiveShadow = true;
  shards.castShadow = true;
  moss.receiveShadow = true;
  scene.add(shards,moss);
}

function chainAcrossCliff(scene) {
  const chainMetal = new T.MeshStandardMaterial({ color:0x493428,roughness:.72,metalness:.64 });
  const rim = new T.TorusGeometry(.075,.018,7,12);
  const link = new T.Object3D();
  const orientation = new T.Quaternion();
  const along = v(1,0,0);
  const cables = [
    [v(-9.24,1.97,-2.21),v(-10.19,.81,-2.15),v(-10.15,-.05,-1.11)],
    [v(-8.02,1.67,-2.23),v(-7.29,1.30,-1.5),v(-6.57,1.14,-1.06),v(-5.89,.90,-.80)],
  ];
  for (const cable of cables) {
    const hanger = new T.CatmullRomCurve3(cable);
    const links = Math.ceil(hanger.getLength()/.088);
    const chain = new T.InstancedMesh(rim,chainMetal,links);
    for (let i=0;i<links;i++) {
      const t = i/(links-1);
      link.position.copy(hanger.getPointAt(t));
      link.quaternion.setFromUnitVectors(along,hanger.getTangentAt(t));
      orientation.setFromAxisAngle(along,i%2 ? 1.28 : .23);
      link.quaternion.multiply(orientation);
      link.scale.set(1.18,.81,1);
      link.updateMatrix();
      chain.setMatrixAt(i,link.matrix);
    }
    chain.castShadow = true;
    scene.add(chain);
  }
}

function buildEastLantern(scene,frame,glass,x,y,z) {
  mesh(scene,frame,new T.CylinderGeometry(.123,.15,.09,6),x,y+.055,z);
  mesh(scene,glass,new T.CylinderGeometry(.103,.118,.275,5),x,y+.228,z,false);
  const strut = new T.CylinderGeometry(.017,.015,.313,5);
  for (let corner=0;corner<5;corner++) {
    const theta = corner*Math.PI*2/5;
    mesh(scene,frame,strut,x+Math.sin(theta)*.118,y+.225,z+Math.cos(theta)*.118);
  }
  mesh(scene,frame,new T.ConeGeometry(.184,.19,5),x,y+.423,z);
  mesh(scene,frame,new T.TorusGeometry(.044,.014,6,9),x,y+.543,z);
}

function lavaFissures(scene,glow,rock) {
  const streaks = [];
  const hot = new T.MeshBasicMaterial({ color:0xff9a27,toneMapped:false });
  const crust = new T.MeshStandardMaterial({ color:0x402a22,emissive:0xff3920,emissiveIntensity:1.55,roughness:.72 });
  const brim = cutStone([[-1,-.38],[-.59,-.76],[.71,-.68],[.98,-.25],[.64,.63],[-.55,.60]],.18,.081);
  for (const [i,[z,y]] of [[4.7,-.49],[3.36,-.56],[2.12,-.70],[.85,-.76]].entries()) {
    const x = -6.42-i*.06;
    mesh(scene,rock,brim,x,y-.22,z).rotation.y = .26+i*.17;
    const seam = new T.CatmullRomCurve3([
      v(x-.56,y,z+.48),v(x-.24,y+.006,z+.22),v(x-.35,y+.009,z),
      v(x-.11,y+.014,z-.22),v(x-.20,y+.009,z-.43),
    ]);
    mesh(scene,crust,new T.TubeGeometry(seam,10,.031,5,false),0,0,0,false);
    mesh(scene,hot,new T.TubeGeometry(seam,10,.012,4,false),0,0,0,false);
    const streak = glowSprite(glow,0xff6822,1.1,.29);
    streak.scale.y = .46;
    streak.position.copy(seam.getPoint(.55));
    scene.add(streak);
    streaks.push(streak);
  }
  const bounce = new T.PointLight(0xff6e1d,40,6.6,1.83);
  bounce.position.set(-6.07,-.49,2.4);
  scene.add(bounce);
  return { hot, crust, streaks, bounce };
}


// The chamber is built from hundreds of separate stones, each one a draw call of its own (and a second one in
// the shadow pass). Everything that never moves is welded here into one mesh per material, in world space, so the
// picture stays the same while the frame takes a fraction of the calls. Left alone: anything that moves or fades
// (marked userData.live, or under a parent that is), see-through and shader materials, instanced and skinned
// meshes, and the large scanned models. `?bake=0` turns this off for a side-by-side look.
function bakeStatic(scene) {
  try { if (new URLSearchParams(location.search).get('bake') === '0') return 0; } catch { /* no address bar */ }
  scene.updateMatrixWorld(true);
  const batches = new Map();
  scene.traverse(object => {
    if (!object.isMesh || object.isSkinnedMesh || object.isInstancedMesh || object.isBatchedMesh) return;
    const material = object.material, geometry = object.geometry;
    if (Array.isArray(material) || !material.isMeshStandardMaterial || material.transparent || material.alphaTest > 0) return;
    if (!geometry?.attributes.position || !geometry.attributes.normal || geometry.morphAttributes.position || geometry.attributes.color) return;
    // An index reduction can bring a large quantised Tripo mesh below the
    // 30k threshold. Welding would write world space into its packed positions.
    if (geometry.userData.mobileDetail) return;
    if ((geometry.index ? geometry.index.count : geometry.attributes.position.count) > 30000) return;
    if (object.children.length || object.renderOrder || object.onBeforeRender !== T.Object3D.prototype.onBeforeRender) return;
    for (let up = object; up; up = up.parent) if (up.userData.live || !up.visible) return;
    const uv = Boolean(geometry.attributes.uv);
    const key = [material.uuid, object.castShadow, object.receiveShadow, uv, object.layers.mask].join('|');
    if (!batches.has(key)) batches.set(key, { material, cast: object.castShadow, receive: object.receiveShadow, uv, parts: [] });
    batches.get(key).parts.push(object);
  });
  let saved = 0;
  for (const batch of batches.values()) {
    if (batch.parts.length < 2) continue;
    const pieces = batch.parts.map(object => {
      const source = object.geometry.index ? object.geometry.toNonIndexed() : object.geometry.clone();
      const piece = new T.BufferGeometry();
      piece.setAttribute('position', source.attributes.position);
      piece.setAttribute('normal', source.attributes.normal);
      if (batch.uv) piece.setAttribute('uv', source.attributes.uv);
      piece.applyMatrix4(object.matrixWorld);
      // A mirrored stone has its faces wound the other way; turn them back so the same side stays lit.
      if (object.matrixWorld.determinant() < 0) for (const attribute of Object.values(piece.attributes)) {
        const { array, itemSize } = attribute;
        for (let i = 0; i < array.length; i += itemSize * 3) for (let k = 0; k < itemSize; k++) {
          const a = i + itemSize + k, b = i + itemSize * 2 + k, hold = array[a]; array[a] = array[b]; array[b] = hold;
        }
      }
      return piece;
    });
    const merged = mergeGeometries(pieces, false);
    if (!merged) continue;
    const welded = new T.Mesh(merged, batch.material);
    welded.name = 'welded';
    welded.castShadow = batch.cast; welded.receiveShadow = batch.receive;
    welded.layers.mask = batch.parts[0].layers.mask;
    welded.matrixAutoUpdate = false;
    scene.add(welded);
    for (const object of batch.parts) object.removeFromParent();
    for (const piece of pieces) piece.dispose();
    saved += batch.parts.length - 1;
  }
  return saved;
}

// One place per realm. Colours: [low sky, high sky], fog [colour, density], ambient [sky, ground, strength], sun and rim
// [colour, strength], gate [glow, deep, bright], seam [core, glow], motes [colour, drift (below zero falls), size].
// Pale stone throws far more light back than the Ash Chamber's basalt, so a bright place turns its lamps down (lamps).
export const places = {
  ember:   { id:'ember', name:'The Ash Chamber', horizon:'assets/askekammeret-skyline.webp', gain:1.07, back:0x1a324e, fog:[0x405e7a,.023],
    sky:[0x0b141f,0x030913], mist:0xffffff, water:0xffffff, ambient:[0xb8cdef,0x8c6347,1.51], sun:[0xffd5a4,3.45], rim:[0x90caff,2.18],
    gate:[0x37a6ff,0x011b52,0x064fe6], seam:[0xff9a27,0xff3920], motes:[0xf6c48c,1,.075] },
  grove:   { id:'grove', name:'The Rootway', horizon:'assets/skyline-grove.webp?v=1', gain:.92, back:0x15301f, fog:[0x47604f,.021],
    sky:[0x0d2016,0x04110b], mist:0xb9f0b4, water:0x9fe6a2, ambient:[0xd6e6c8,0x7a6238,1.5], sun:[0xffe3a0,3.5], rim:[0xffdfa0,2.48],
    gate:[0x4fe08a,0x03381a,0x1fd65c], seam:[0xd8ff7a,0x58e03a], motes:[0xd8ff9a,.45,.09], lamp:0xe9ff8a },
  bastion: { id:'bastion', name:'The High Wall', horizon:'assets/skyline-bastion.webp?v=1', gain:.62, back:0x2a3a4c, fog:[0x6f8498,.024],
    sky:[0x1b2836,0x0a121d], mist:0xe6f0ff, water:0xd8e6f6, ambient:[0xd6e6f8,0x6c6f78,1.42], sun:[0xf2f5ff,2.8], rim:[0xffe6c0,2.22],
    gate:[0x8fd0ff,0x0a2c52,0x5fb4ff], seam:[0xd6f0ff,0x4aa8ff], motes:[0xffffff,-1.6,.07], lamp:0xa8d8ff, lamps:.3, expose:.9 },
  lumen:   { id:'lumen', name:'The Sun Stair', horizon:'assets/places/high-noon.webp', gain:1.04, back:0x506fa4, fog:[0x89b6ee,.019],
    sky:[0x24427b,0x051235], mist:0xaed8ff, water:0x91cafa, ambient:[0xc1ddff,0x634839,1.04], sun:[0xffe6bc,2.78], rim:[0x97cbff,2.2],
    gate:[0xffd86a,0x4a2c04,0xffb83a], seam:[0xfff3b0,0xffc23a], motes:[0xfff6c9,.7,.085], lamp:0xffd878, lamps:.11, expose:.82 },
  veil:    { id:'veil', name:'The Moon Court', horizon:'assets/skyline-veil.webp?v=1', gain:.85, back:0x1d1736, fog:[0x4f4278,.025],
    sky:[0x151029,0x070414], mist:0xd9c4ff, water:0xc9a8ff, ambient:[0xcbbcf2,0x5c4160,1.5], sun:[0xead6ff,3.15], rim:[0xa7ddff,2.68],
    gate:[0xb06aff,0x22064e,0x9a3cf0], seam:[0xf0b4ff,0xa03cff], motes:[0xff9ad5,.3,.085], lamp:0xd8a8ff },
  tide:    { id:'tide', name:'The Reef Gate', horizon:'assets/skyline-tide.webp?v=1', gain:.9, back:0x0f3942, fog:[0x377780,.023],
    sky:[0x0a2a31,0x03131a], mist:0xb4f4ee, water:0x9ff2e6, ambient:[0xb8f4ec,0x556e62,1.52], sun:[0xfff0d2,3.03], rim:[0xffdfae,2.56],
    gate:[0x2fd8dc,0x013a40,0x14d6dc], seam:[0xb5fff4,0x1fc7c0], motes:[0xc8fff6,-.9,.07], lamp:0x8ff2e6 },
};

// Fixed geometry, one draw call for both rails of the selected bridge.
function guidedBridges(scene,heightAt) {
  const count=32;
  const rails=bridges.map(bridge=>{
    const positions=[],uv=[],faces=[];
    for (const sign of [-1,1]) for (let i=0;i<=count;i++) {
      const t=i/count, z=T.MathUtils.lerp(bridge.near[1]-.12,bridge.far[1]+.12,t);
      const mid=bridgeX(bridge,z)+sign*bridge.width*.273;
      const base=positions.length/3;
      for(const side of [-1,1]){
        const x=mid+side*.16;
        positions.push(x,heightAt(x,z)+.064,z); uv.push(side,t);
      }
      if(i<count)faces.push(base,base+1,base+2,base+1,base+3,base+2);
    }
    const geo=new T.BufferGeometry();
    geo.setIndex(faces); geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
    geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    const mat=new T.ShaderMaterial({
      uniforms:{ tint:{value:new T.Color()}, phase:{value:0}, strength:{value:1} },
      transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
      vertexShader:`varying vec2 rail;
        void main(){rail=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
      fragmentShader:`varying vec2 rail; uniform vec3 tint; uniform float phase,strength;
        void main(){
          float x=abs(rail.x),core=1.-smoothstep(.1,.32,x);
          float traveling=pow(max(0.,cos(rail.y*9.-phase)),6.);
          float edge=smoothstep(0.,.07,min(rail.y,1.-rail.y));
          gl_FragColor=vec4(mix(tint,vec3(1.),strength*core*(.44+.48*traveling)),strength*edge*(1.-smoothstep(0.,1.,x))*(.69+.26*core+.28*traveling));
          #include <colorspace_fragment>
        }`
    });
    const rail=new T.Mesh(geo,mat);
    rail.visible=false;
    scene.add(rail);
    return rail;
  });
  function refit() {
    // When the realm finishes loading the first, provisional bridge is replaced.
    for(const rail of rails) {
      const position=rail.geometry.attributes.position;
      for(let i=0;i<position.count;i++) position.setY(i,heightAt(position.getX(i),position.getZ(i))+.124);
      position.needsUpdate=true;
      rail.geometry.computeBoundingSphere();
    }
  }
  function guide(lane,hue,phase,strength=1) {
    rails.forEach((rail,i)=>{
      rail.visible=lane===i;
      if(rail.visible){
        rail.material.uniforms.tint.value.set(hue);
        rail.material.uniforms.phase.value=phase;
        rail.material.uniforms.strength.value=strength;
      }
    });
  }
  return {refit,guide};
}

export function buildMatchTerrain(scene, glow, source, onDeckChange) {
  // Keep the sun's static casters ahead of every animated object.
  const fixed = new T.Group();
  scene.add(fixed);
  const overhead = new T.DirectionalLight(0xffd5a4,3.45);
  overhead.shadow.mapSize.set(handheld ? 1024 : 2048,handheld ? 1024 : 2048);
  const invalidateShadows = fixedShadows(scene,overhead,fixed);
  scene.background = new T.Color(0x1a324e);
  scene.fog = new T.FogExp2(0x405e7a,.023);
  installRuinSky(scene,source.skyline);
  const mistTime = installRavineMist(scene);
  const horizons = { ember:source.skyline };
  const texture = new T.TextureLoader().load('assets/battle-terrain.webp');
  texture.colorSpace = T.SRGBColorSpace;
  texture.wrapS = texture.wrapT = T.RepeatWrapping;
  texture.anisotropy = 6;
  const detail = source.stoneDetail;
  detail.colorSpace = T.SRGBColorSpace;
  detail.wrapS = detail.wrapT = T.RepeatWrapping;
  detail.anisotropy = 8;
  const rock = ruinStone(texture,detail);
  const {profiles:emberDeck,foundations} = installBridges(fixed,source.bridge,detail);
  let deck = emberDeck;
  const heightAt = (x,z) => deckHeight(deck,x,z);
  // The models stand staggered so both creatures can be seen. The placement
  // inlay instead follows the centreline and slope of the playable stone.
  function placementFrame(lane,row) {
    const bridge = bridges[lane];
    const {near,far,width} = bridge;
    const z = seat(0,lane,row).z;
    const x = bridgeX(bridge,z);
    const yaw = Math.atan2(near[0]-far[0],near[1]-far[1]);
    // Coral, roots and the Sun Stair's high railings narrow the usable deck.
    const narrow = current === 'tide' || current === 'grove' || current === 'lumen';
    const span = width * (narrow ? .37 : .44);
    const depth = 1.14;
    const slope = heightAt(x,z-depth/2)-heightAt(x,z+depth/2);
    return { point:v(x,heightAt(x,z)+.082,z), yaw, pitch:Math.atan2(slope,depth), span, depth };
  }
  // What belongs to the Ash Chamber alone stands in groups of its own, so another place can set its own structures there.
  const emberOnly = [...foundations], fittings = new T.Group();
  fittings.userData.live = true; scene.add(fittings); emberOnly.push(fittings);
  source.world.traverse(object => {
    if (!object.isMesh) return;
    object.material = rock;
    object.receiveShadow = true;
  });
  const ruins = [
    [v(21,8.0,12),v(-17,-5.85,-23),.27],
    [v(21,7.92,12),v(16,-5.65,-25),-.38],
    [v(35,9.5,17),v(-8,-8,-38),.39],
  ];
  // The Ash Chamber's ruins, walls and chains: welded among themselves, then free to step aside as one.
  const scenery = new T.Group();
  fixed.add(scenery);
  for (const [size,position,rotation] of ruins) {
    mountRuin(scenery,source.world.clone(true),size,position,rotation);
  }
  terrainDetail(scenery,'scenery');
  tintModel(source.gate,0xa9bacd,detail);
  source.gate.rotation.y = -Math.PI/2;
  const gatePosition = v(3.64,-.19,-8.74);
  const emberGate = mountRuin(fixed,source.gate,v(7.46,5.08,3.79),gatePosition);
  terrainDetail(emberGate,'gate');
  emberGate.userData.live = true; emberOnly.push(emberGate);
  source.masonry.colorSpace = T.SRGBColorSpace;
  buildSurveyMasonry(scenery,rock,source.masonry);
  void source.rampart?.then(wall => {
    if (!wall) return;
    const span = new T.Box3().setFromObject(wall).getSize(new T.Vector3());
    if (span.z>span.x) wall.rotation.y = -Math.PI/2;
    tintModel(wall,0xb0a99b,detail);
    terrainDetail(mountRuin(scenery,wall.clone(true),v(12.1,5.6,3.4),v(-5.4,-3.3,-22.2),-.24),'scenery');
    terrainDetail(mountRuin(scenery,wall.clone(true),v(10.9,5.1,3.7),v(15.1,-2.22,-14.5),.76),'scenery');
    terrainDetail(mountRuin(scenery,wall,v(15.1,6.45,3.8),v(-19.1,-3.69,-28.1),.34),'scenery');
    if (scenery.visible) invalidateShadows();
  });
  const portal = archPortal(scene,glow,gatePosition), veil = portal.veil;

  // The channels stay physically open through the front. Irregular shores join the bridges.
  const shoreOutline = [[-8.0,-2.14],[7.81,-2.14],[8.65,-.31],[7.51,2.18],[-7.35,2.10],[-8.23,.54]];
  for (const [z,y,depth] of [[-8.35,-1.23,1.47],[6.06,-2.08,.88]]) {
    const shore = mesh(scene,rock,cutStone(shoreOutline,1.00,.12),0,y,z);
    shore.scale.z = depth;
  }
  dressFloor(scene,rock,gatePosition.x);
  buildBridgeMasonry(scenery,rock);
  layEdgeRubble(scene,rock,foundations);
  chainAcrossCliff(scenery);
  // Reserve the outermost stone for the west lamp, away from both enemy
  // seats and the projected silhouette of a large legend on the bridge.
  const westLamp = v(-7.85,0,-6.72);
  for (const side of [-1,1]) {
    const stack = cutStone(polygon(.49,.31,7),.23,.10);
    for (let i=0;i<11;i++) {
      const x = side*(4.78+hash(i,6+side)*2.66);
      const z = i < 6 ? -6.32-hash(i,3)*2.85 : -9.9-hash(i,9)*2.35;
      const stone = mesh(scene,rock,stack,x,-.06,z);
      stone.rotation.y = hash(i,7)*6;
      stone.scale.setScalar(.52+hash(i,11)*.72);
      if (side === -1 && i === 5) {
        stone.position.set(westLamp.x,stone.position.y,westLamp.z);
        stack.computeBoundingBox();
        westLamp.y = stone.position.y + stack.boundingBox.max.y * stone.scale.y;
      }
    }
  }
  for (const [side,x] of [-7.8,7.8].entries()) {
    for (let i=0;i<13;i++) {
      const z = i*1.24-8.0;
      const w = 1.3+hash(i,6+side)*2.1;
      const a = i+side*23;
      const out = cutStone(polygon(w,.8+hash(a,2)*.62,6),2.1+hash(a,4)*2.6,.21);
      const shard = mesh(scene,rock,out,x+(side ? 1 : -1)*hash(a,8)*2.18,-4.6,z);
      shard.rotation.y = hash(a,9)*1.4;
    }
  }

  const water = waterMaterial(false);
  const river = mesh(scene,water,new T.PlaneGeometry(34,43),0,waterLevel,-3,false);
  river.rotation.x = -Math.PI/2;
  const waterfalls=[];
  const fall = waterMaterial(true);
  for (const [x,y,z,w,h,angle] of [
    [2.12,-2.52,-5.80,.84,4.04,.18], [6.82,-2.51,.21,1.21,4.10,-.58],
    [-6.42,-2.66,-7.7,.62,3.85,.90], [-9.1,-1.47,-17.2,1.51,6.0,-.24],
  ]) {
    const stream = mesh(scene,fall,new T.PlaneGeometry(w,h),x,y,z,false);
    stream.rotation.y = angle;
    stream.rotation.x = -.085;
    const foam = glowSprite(glow,0x7dbcca,2.35,.17);
    foam.position.set(x,waterLevel+.20,z+.31);
    foam.scale.y = .48;
    scene.add(foam); waterfalls.push(foam,stream);
  }

  const seams = lavaFissures(scene,glow,rock);
  const ambient = new T.HemisphereLight(0xb8cdef,0x8c6347,1.51);
  scene.add(ambient);
  overhead.position.set(-7.3,7.7,4.27);
  overhead.castShadow = true;
  Object.assign(overhead.shadow.camera,{left:-12,right:12,top:11,bottom:-11,near:.4,far:34});
  overhead.shadow.radius = 2.2;
  overhead.shadow.bias = -.00025;
  overhead.shadow.normalBias = .044;
  scene.add(overhead);
  const rim = new T.DirectionalLight(0x82baff,2.05);
  rim.position.set(6,6,-8);
  scene.add(rim);
  const eastFill = new T.PointLight(0x389fff,52,9.3,1.84);
  eastFill.position.set(5.85,1.11,-1.76);
  scene.add(eastFill);

  const brass = new T.MeshStandardMaterial({ color:0x9c7951, metalness:.53, roughness:.71 });
  const cloth = [
    addBanner(scene,-8.97,1.16,-2.22,false,true),
    addBanner(scene,-4.3,1.66,-8.95,false),
    addBanner(scene,5.65,1.77,-9.6,true),
  ];
  const torches = [];
  const bowl = new T.CylinderGeometry(.275,.16,.13,12);
  const lip = new T.TorusGeometry(.267,.020,8,18);
  const stand = cutStone(polygon(.33,.31,8),.29,.047);
  const pedestal = cutStone(polygon(.255,.24,8),.11,.029);
  const abutment = cutStone([[-.62,-.48],[.54,-.58],[.72,-.27],[.63,.43],[.37,.59],[-.64,.50],[-.73,.11]],.64,.079);
  const coalsGeometry = new T.CircleGeometry(.253,18);
  const coalsMaterial = new T.MeshStandardMaterial({ color:0x5e2a14,emissive:0xff6a1e,emissiveIntensity:1.04,roughness:.89 });
  const lanternGlass = new T.MeshStandardMaterial({ color:0x1b4e63,emissive:0x16b8ff,emissiveIntensity:1.10,roughness:.61 });
  const lanternIron = new T.MeshStandardMaterial({ color:0x162834,metalness:.61,roughness:.64 });
  const fixtures = [
    [-8.05,.27,.12], [6.26,-.21,.66,true], [westLamp.x,westLamp.z,westLamp.y],
    [5.66,-3.8,.12,true], [-3.32,-8.22,.13], [6.35,-8.2,.25],
  ];
  for (const [i,[x,z,floor,cold=false]] of fixtures.entries()) {
    const hue = cold ? 0x5fbaff : 0xff9a42;
    const seed = i*1.57;
    if (i===0) {
      for (let course=0;course<3;course++) {
        const support = mesh(scene,rock,abutment,x-.075*course,floor-(course+1)*.31,z+.09*course);
        support.rotation.y = Math.sin(course*6.9)*.19;
        support.scale.set(.55+.16*course,.52,.52+.11*course);
      }
    }
    mesh(fittings,rock,stand,x,floor,z);
    mesh(fittings,brass,pedestal,x,floor+.24,z);
    const lantern = new T.PointLight(hue,cold ? 12 : 23,cold ? 4.1 : 7,1.73);
    lantern.position.set(x,floor+(cold ? .64 : .77),z);
    scene.add(lantern);
    if (cold) {
      buildEastLantern(fittings,lanternIron,lanternGlass,x,floor+.38,z);
    } else {
      mesh(fittings,brass,bowl,x,floor+.34,z);
      mesh(fittings,brass,lip,x,floor+.397,z).rotation.x = -Math.PI/2;
      mesh(fittings,coalsMaterial,coalsGeometry,x,floor+.392,z,false).rotation.x = -Math.PI/2;
    }
    const aura = glowSprite(glow,hue,cold ? .56 : 1.16,cold ? .22 : .25);
    aura.position.copy(lantern.position);
    scene.add(aura);
    const flame = cold ? undefined : brazierFlame(fittings,x,floor+.38,z,seed,[1,.90,.96,1,.79,.79][i]);
    torches.push({lantern,aura,flame,seed,cold,hue,at:v(x,floor,z)});
  }
  const flakes = 95;
  const motes = new T.BufferGeometry();
  motes.setAttribute('position',new T.BufferAttribute(new Float32Array(flakes*3),3));
  const scatter = Array.from({length:flakes},(_,i)=>v((hash(i,4)-.5)*20,hash(i,2)*4.5,(hash(i,5)-.57)*26));
  const dust = new T.Points(motes,new T.PointsMaterial({ size:.075,color:0xf6c48c,map:glow,transparent:true,opacity:.73,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false }));
  dust.frustumCulled = false;
  scene.add(dust);
  const welded = bakeStatic(scenery);
  scenery.userData.live = true; emberOnly.push(scenery);
  bakeStatic(scene);
  let drift = 1, lamp = null, lampGain = 1;
  // A place with structures of its own: its bridges, gate and lamps take the Ash Chamber's spots.
  const raised = {};
  const rails = guidedBridges(scene,heightAt);
  function raise(id,models) {
    const group = new T.Group();
    group.userData.live = true;
    const { glow:light,big,bridge:shade = .62 } = dressing[id] ?? dressing.grove;
    const set = installBridges(fixed,dressLiving(models.bridge,shade),detail,model => model);
    standWhole(group,dressLiving(models.gate,.9,false),5.7,v(gatePosition.x,-.62,gatePosition.z-.35),Math.PI/2,'gate');
    for (const [i,{at}] of torches.entries()) standWhole(group,dressLiving(i ? models.lantern.clone(true) : models.lantern,1,false),1.55,at,i*2.1+.4,'lamp');
    // Around the bridges: great trees where the ruins stood, root tangles where the walls were, glowing mushrooms along the banks.
    if (models.tall) for (const [i,[x,y,z,height,turn]] of [[-17,-6.4,-23,17,.4],[16,-6.2,-25,16,2.3],[-10.6,-.9,-3.4,8.6,1.2],[10.4,-1.2,-4.6,9.4,3.5]].entries())
      standWhole(group,dressLiving(i ? models.tall.clone(true) : models.tall,.92,false),height*big[0],v(x,y,z),turn);
    if (models.mid) for (const [i,[x,y,z,height,turn]] of [[.1,-2.3,4.45,2.5,0],[8.7,-.5,-.9,2.1,1.4],[-8.9,-.4,1.3,1.9,2.6]].entries())
      standWhole(group,dressLiving(i ? models.mid.clone(true) : models.mid,.85,false),height*(i ? big[1] : 1),v(x,y,z),turn);
    if (models.small) for (const [i,[x,y,z,tall,turn]] of [[-7.6,.1,-4.6,1.5,0],[7.3,-.1,-6.3,1.7,2],[-3.0,.05,-9.0,1.3,4],[7.7,-.25,2.1,1.2,1],[-6.9,-.5,3.6,1.1,3.3]].entries()) {
      const height = tall*big[2];
      standWhole(group,dressLiving(i ? models.small.clone(true) : models.small,.8,false),height,v(x,y,z),turn);
      const shine = glowSprite(glow,light,height*1.1,.11);
      shine.position.set(x,y+height*.62,z);
      group.add(shine);
    }
    if (models.ground) {
      models.ground.colorSpace = T.SRGBColorSpace; models.ground.wrapS = models.ground.wrapT = T.RepeatWrapping; models.ground.anisotropy = 8;
    }
    scene.add(group);
    return raised[id] = { group,foundations:set.foundations,profiles:set.profiles,ground:models.ground };
  }
  // A small height grid measured from each fitted Tripo bridge. The camera
  // can check the rails without raycasting the full meshes on every frame.
  const sightMaps=new WeakMap();
  function survey(models) {
    if(sightMaps.has(models))return sightMaps.get(models);
    const roof=new Float32Array(160*144).fill(-10);
    const point=v();
    for(const bridge of models)bridge.traverse(node=>{
      const attr=node.geometry?.attributes.position;
      if(!attr)return;
      for(let i=0;i<attr.count;i++){
        point.fromBufferAttribute(attr,i).applyMatrix4(node.matrixWorld);
        if(point.y<-.4)continue;
        const cell=Math.floor((point.z+9)*8)*160+Math.floor((point.x+10)*8);
        if(roof[cell]<point.y)roof[cell]=point.y;
      }
    });
    for(const {at} of torches){
      for(let x=-2;x<=2;x++)for(let z=-2;z<=2;z++){
        const cell=(Math.floor((at.z+9)*8)+z)*160+Math.floor((at.x+10)*8)+x;
        roof[cell]=Math.max(roof[cell],at.y+1.38);
      }
    }
    sightMaps.set(models,roof);
    return roof;
  }
  let roof=survey(foundations);
  function sightHeight(x,z) {
    return x<-10 || x>=10 || z<-9 || z>=9 ? -10 : roof[Math.floor((z+9)*8)*160+Math.floor((x+10)*8)];
  }
  function settle() {
    invalidateShadows();
    const own = raised[current];
    for (const piece of emberOnly) piece.visible = !own;
    walled = Boolean(own);
    for (const [id,{group,foundations}] of Object.entries(raised)) {
      group.visible = id === current;
      for (const bridge of foundations) bridge.visible = group.visible;
    }
    deck = own?.profiles ?? emberDeck;
    roof = survey(own?.foundations ?? foundations);
    rails.refit();
    onDeckChange?.();
    rock.userData.growth.growth.value = own?.ground ? 1 : 0;
    if (own?.ground) rock.userData.growth.growthAtlas.value = own.ground;
    for (const wave of cloth) wave.dye(own ? current : 'ember');
    lamp = own ? places[current].lamp ?? null : null;
    for (const {lantern,aura,hue} of torches) { lantern.color.set(lamp ?? hue); aura.material.color.set(lamp ?? hue); }
  }
  // The same stones under another sky: each realm has its own horizon, light, water, mist, glowing seams and weather.
  function setPlace(id) {
    const look = places[id] ?? places.ember;
    scene.background.set(look.back);
    air.sun.value=look.id==='lumen'?1:0;
    river.visible=!air.sun.value;
    for(const object of waterfalls) object.visible=!air.sun.value;
    scene.fog.color.set(look.fog[0]); scene.fog.density = look.fog[1];
    air.skyLow.value.setHex(look.sky[0],T.LinearSRGBColorSpace); air.skyTop.value.setHex(look.sky[1],T.LinearSRGBColorSpace);
    air.mist.value.setHex(look.mist,T.LinearSRGBColorSpace); air.gain.value = look.gain;
    waterTint.value.setHex(look.water,T.LinearSRGBColorSpace);
    ambient.color.set(look.ambient[0]); ambient.groundColor.set(look.ambient[1]); ambient.intensity = look.ambient[2];
    overhead.color.set(look.sun[0]); overhead.intensity = look.sun[1];
    rim.color.set(look.rim[0]); rim.intensity = look.rim[1];
    eastFill.color.set(look.gate[0]); eastFill.intensity = 52*(look.lamps ?? 1); lampGain = look.lamps ?? 1;
    portal.aperture.uniforms.deep.value.setHex(look.gate[1],T.LinearSRGBColorSpace); portal.aperture.uniforms.bright.value.setHex(look.gate[2],T.LinearSRGBColorSpace);
    portal.veil.userData.sun = look.id === 'lumen';
    portal.veil.material.color.set(look.gate[0]); portal.light.color.set(look.gate[0]);
    seams.hot.color.set(look.seam[0]); seams.crust.emissive.set(look.seam[1]); seams.bounce.color.set(look.seam[1]);
    for (const streak of seams.streaks) streak.material.color.set(look.seam[1]);
    dust.material.color.set(look.motes[0]); dust.material.size = look.motes[2];
    drift = look.motes[1];
    current = look.id;
    settle();
    if (structures[look.id] && !raised[look.id]) void loadStructures(look.id)?.then(models => {
      if (!models?.bridge || !models.gate || !models.lantern || raised[look.id]) return;
      raise(look.id,models);
      settle();
    });
    if (horizons[look.id]) { air.skyline.value = horizons[look.id]; return; }
    if (air.sun.value) air.skyline.value=null;
    new T.TextureLoader().load(look.horizon,texture => {
      texture.colorSpace = T.SRGBColorSpace; texture.anisotropy = 4;
      horizons[look.id] = texture;
      if (current === look.id) air.skyline.value = texture;
    });
  }
  let current = 'ember';
  return {
    stoneDetail:detail,
    guide:rails.guide,
    placementFrame,
    sightHeight,
    get survey(){return roof;},
    heightAt,
    welded,
    setPlace,
    get place() { return current; },
    get ready() { return !structures[current] || Boolean(raised[current]); },
    update(time,reduce,chapter=0,close=0,low=false) {
      // Draw the eye towards the combatants. The realm grows brighter as stakes rise.
      const look=places[current] ?? places.ember;
      const pulse=reduce ? 0 : .035*Math.sin(time*(1+chapter));
      overhead.intensity=look.sun[1]*(1-.25*close+.07*chapter);
      rim.intensity=look.rim[1]*(1+.25*chapter+.1*close);
      air.gain.value=look.gain*(1+.1*chapter-.16*close);
      portal.light.intensity=(portal.light.userData.base ??= portal.light.intensity)*(1+.36*chapter+pulse);
      dust.material.opacity=(.54+chapter*.35)*(1-.55*close);
      motes.setDrawRange(0,low?48:flakes);
      dust.visible = !reduce;
      if (reduce) return;
      water.uniforms.time.value = time;
      fall.uniforms.time.value = time;
      mistTime.value = time;
      veil.material.opacity = (portal.veil.userData.sun ? .17 : .36)+Math.sin(time*1.6)*.04;
      for (const wave of cloth) wave(time);
      scatter.forEach((start,i)=>{
        const t = time*(.043+hash(i,2)*.24);
        if (low && i>=48) return;
        const rise=(start.y+t*(.56+.42*chapter)*Math.abs(drift))%5.1;
        const wind=Math.sin(t+i);
        const y=drift<0 ? 5.1-rise : rise;
        // A shared particle pool. Each realm has its own wind and gravity.
        switch(current) {
          case 'grove': motes.attributes.position.setXYZ(i,start.x+wind*1.6,5.1-rise+.25*Math.sin(t*4),start.z+Math.cos(t)*1.3); break;
          case 'tide': motes.attributes.position.setXYZ(i,start.x+wind*.67,.35+1.8*Math.abs(Math.sin(t*2+i)),start.z+Math.cos(t*2)); break;
          case 'veil': motes.attributes.position.setXYZ(i,start.x+Math.cos(t)*1.2,y,start.z+wind*1.2); break;
          case 'bastion': motes.attributes.position.setXYZ(i,start.x+wind*2.7,.3+y*.46,start.z); break;
          case 'lumen': motes.attributes.position.setXYZ(i,start.x+wind*.27,y,start.z+Math.cos(t)*.43); break;
          default: motes.attributes.position.setXYZ(i,start.x+wind*.59,y,start.z+Math.cos(t*.32)*1.07);
        }
      });
      motes.attributes.position.needsUpdate = true;
      for (const {lantern,aura,flame,seed,cold} of torches) {
        if (flame) flame.value = time+seed;
        const flicker = Math.sin(time*7.7+seed)*1.8+Math.cos(time*10.2+seed)*.86;
        lantern.intensity = (lamp ? 15+Math.sin(time*1.3+seed)*2.4 : cold ? 12 : 23+flicker)*lampGain;
        aura.material.opacity = lamp ? .34+Math.sin(time*1.3+seed)*.05 : cold ? .29 : .26+flicker*.026;
      }
    },
  };
}
