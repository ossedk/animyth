import * as T from '../showcase/vendor/three/build/three.module.min.js';
import armorSculpts from './assets/battle-sculpts.json';

const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const stoneCache = new Map();
const geometryCache = new Map();
const textureCache = new Map();

function finishTexture(id) {
  if (!textureCache.has(id)) {
    const texture = new T.TextureLoader().load('assets/' + id + '-stone.webp');
    texture.colorSpace = T.SRGBColorSpace;
    texture.wrapS = texture.wrapT = T.RepeatWrapping;
    texture.anisotropy = 4;
    textureCache.set(id, texture);
  }
  return textureCache.get(id);
}

function stone(key, base, vein, roughness = 0.81) {
  const match = key.includes('-card-');
  const finish = match ? finishTexture(key.startsWith('ombi') ? 'ombi' : 'tuffel') : null;
  if (stoneCache.has(key)) return stoneCache.get(key);
  const material = new T.MeshStandardMaterial({ color: base, roughness, metalness: 0.14 });
  const crest = key === 'ombi-card-crest';
  if (crest) material.emissive.setHex(0xfb5220);
  material.onBeforeCompile = shader => {
    shader.uniforms.mythVein = { value: new T.Color(vein) };
    if (finish) shader.uniforms.mythFinish = { value: finish };
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vMythRock;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvMythRock = position;');
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vMythRock;
uniform vec3 mythVein;
${finish ? 'uniform sampler2D mythFinish;' : ''}
float mythHash(vec3 p) { return fract(sin(dot(p, vec3(127.1,311.7,84.2))) * 43758.5453); }
float mythNoise(vec3 p) {
  vec3 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(mix(mythHash(i),mythHash(i+vec3(1,0,0)),f.x),mix(mythHash(i+vec3(0,1,0)),mythHash(i+vec3(1,1,0)),f.x),f.y),
    mix(mix(mythHash(i+vec3(0,0,1)),mythHash(i+vec3(1,0,1)),f.x),mix(mythHash(i+vec3(0,1,1)),mythHash(i+vec3(1,1,1)),f.x),f.y),f.z);
}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
float coarse = mythNoise(vMythRock*7.9+0.19);
float grain = mythNoise(vMythRock*113.0);
float strata = sin((vMythRock.y + vMythRock.x*0.19)*34.0 + coarse*4.4);
diffuseColor.rgb *= 0.69 + coarse*0.49 + grain*0.22 + strata*0.073;
${finish ? `vec3 position = vMythRock+.43;
vec3 normalWeight = abs(normalize(vMythRock + vec3(.0001)));
normalWeight = pow(normalWeight, vec3(3.4));
normalWeight /= max(.0001, normalWeight.x+normalWeight.y+normalWeight.z);
vec3 rockAtlas = texture2D(mythFinish,position.zy*.92).rgb*normalWeight.x
  + texture2D(mythFinish,position.xz*.87).rgb*normalWeight.y
  + texture2D(mythFinish,position.xy*.94).rgb*normalWeight.z;
diffuseColor.rgb = diffuseColor.rgb*.58 + rockAtlas*.61;` : ''}
diffuseColor.rgb += mythVein*(smoothstep(0.65,0.89,coarse)*0.13 + smoothstep(0.84,0.99,grain)*0.11);`)
      .replace('#include <emissivemap_fragment>', crest ? `#include <emissivemap_fragment>
float cut = abs(sin(29.0*vMythRock.x + 14.0*vMythRock.y + coarse*6.7));
float heat = pow(smoothstep(.22,.91,vMythRock.y),1.7);
totalEmissiveRadiance *= heat*(.49 + 3.0*(1.0-smoothstep(.02,.21,cut))) + pow(heat,5.0)*1.46;
` : '#include <emissivemap_fragment>')
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = clamp(roughnessFactor + (grain-.5)*.24, .26, .96);')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
float relief = coarse*.014 + grain*.004 + strata*.0014;
vec3 sideX = dFdx(-vViewPosition);
vec3 sideY = dFdy(-vViewPosition);
vec3 acrossX = cross(sideY, normal);
vec3 acrossY = cross(normal, sideX);
float determinant = dot(sideX, acrossX);
vec3 reliefGradient = sign(determinant) * (dFdx(relief)*acrossX + dFdy(relief)*acrossY);
normal = normalize(abs(determinant)*normal - reliefGradient);`);
  };
  material.customProgramCacheKey = () => 'myth-stone-v4-' + Boolean(finish) + '-' + crest;
  stoneCache.set(key, material);
  return material;
}

function standard(color, roughness = 0.7, metalness = 0.04) {
  return new T.MeshStandardMaterial({ color, roughness, metalness });
}

function ember(color, strength) {
  return new T.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: strength, roughness: 0.53 });
}

function stoneGeometry(style, seed) {
  const key = style + seed;
  if (geometryCache.has(key)) return geometryCache.get(key);
  const block = style === 'block';
  const sculpt = armorSculpts[style + Math.abs(seed % 3)];
  if (sculpt) {
    const shape = new T.BufferGeometry();
    shape.setAttribute('position', new T.Float32BufferAttribute(sculpt.positions, 3));
    shape.setAttribute('normal', new T.Float32BufferAttribute(sculpt.normals, 3));
    geometryCache.set(key, shape);
    return shape;
  }
  const geom = block ? new T.BoxGeometry(1, 1, 1, 5, 5, 5) : new T.IcosahedronGeometry(0.55, style === 'round' ? 3 : 1);
  const points = geom.attributes.position;
  const normals = geom.attributes.normal;
  const current = new T.Vector3();
  const inside = new T.Vector3();
  const unit = new T.Vector3();
  for (let i = 0; i < points.count; i++) {
    current.fromBufferAttribute(points, i);
    const { x, y, z } = current;
    const random = Math.sin(x * 47 + y * 58 + z * 83 + seed * 18) * Math.cos(x * 25 - y * 15 + z * 35 + seed * 7);
    if (block) {
      inside.set(clamp(x, -0.375, 0.375), clamp(y, -0.375, 0.375), clamp(z, -0.375, 0.375));
      unit.copy(current).sub(inside).normalize();
      current.copy(inside).addScaledVector(unit, 0.125 + random * 0.024);
      normals.setXYZ(i, unit.x, unit.y, unit.z);
    } else {
      const irregularity = (style === 'round' ? 0.038 : 0.083) * random;
      current.multiplyScalar(1 + irregularity);
    }
    points.setXYZ(i, current.x, current.y, current.z);
  }
  if (style === 'facet') geom.computeVertexNormals();
  geometryCache.set(key, geom);
  return geom;
}

function group(parent, x = 0, y = 0, z = 0) {
  const bone = new T.Group();
  bone.position.set(x, y, z);
  parent.add(bone);
  return bone;
}

function shape(parent, material, position, dimensions, options = {}) {
  const { seed = 0, style = 'round', rotate = [0, 0, 0] } = options;
  const mesh = new T.Mesh(stoneGeometry(style, seed), material);
  mesh.position.set(...position);
  mesh.scale.set(...dimensions);
  mesh.rotation.set(...rotate);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function line(parent, points, radius, material) {
  const curve = new T.CatmullRomCurve3(points.map(point => new T.Vector3(...point)));
  const mesh = new T.Mesh(new T.TubeGeometry(curve, points.length * 3, radius, 6, false), material);
  parent.add(mesh);
  return mesh;
}

function eye(parent, x, y, z, width, vertical, inward = 0, matched = false) {
  const pivot = group(parent, x, y, z);
  pivot.rotation.y = inward;
  const charcoal = standard(0x140d0b, 0.32);
  const socket = shape(pivot, charcoal, [0, 0, 0], [width * 2.31, vertical * 2.29, matched ? .104 : .15]);
  const iris = new T.MeshPhysicalMaterial({
    color: 0xdf7c1d, emissive: 0xf78626, emissiveIntensity: 0.34, roughness: 0.22, clearcoat: 0.8, clearcoatRoughness: 0.13,
  });
  if (matched) {
    iris.color.setHex(0xf1caaa);
    iris.emissive.setHex(0xd79c62);
    const surface = new T.SphereGeometry(1,32,24);
    const uv = surface.attributes.uv;
    const position = surface.attributes.position;
    for (let i=0; i<uv.count; i++) uv.setXY(i,.5+position.getX(i)*.499,.5+position.getY(i)*.499);
    iris.map = amberIris();
    iris.emissiveMap = iris.map;
    const globe = new T.Mesh(surface,iris);
    globe.scale.set(width*.98,vertical,.046);
    globe.position.z = .048;
    pivot.add(globe);
    socket.castShadow = false;
    return { pivot, iris, pupil: globe, matched };
  }
  const eyeIris = shape(pivot, iris, [0.004, -0.003, 0.058], [width * 1.66, vertical * 1.78, 0.124]);
  const pupil = shape(pivot, standard(0x170a02, 0.17), [-0.008, 0, 0.119], [width * 0.72, vertical * 1.02, 0.038]);
  const reflection = new T.MeshBasicMaterial({ color: 0xfff0ce });
  shape(pivot, reflection, [-width * 0.27, vertical * 0.38, 0.132], [width * 0.30, width * 0.30, 0.019]);
  shape(pivot, reflection, [width * 0.34, -vertical * 0.38, 0.118], [width * 0.13, width * 0.13, 0.017]);
  for (const part of pivot.children) {
    part.castShadow = false;
    part.receiveShadow = false;
  }
  return { pivot, iris, pupil, eyeIris };
}

function amberIris() {
  if (textureCache.has('amber-iris')) return textureCache.get('amber-iris');
  const canvas = document.createElement('canvas');
  const size = canvas.width = canvas.height = 192;
  const ctx = canvas.getContext('2d');
  const pixels = ctx.createImageData(size,size);
  for (let y=0; y<size; y++) {
    for (let x=0; x<size; x++) {
      const u = (x-size*.50)/(size*.5);
      const v = (y-size*.50)/(size*.5);
      const pupil = Math.hypot((u+.07)*1.12,(v+.13)*1.13);
      const radius = Math.hypot(u,v);
      const angle = Math.atan2(v+.13,u+.07);
      const fibre = Math.sin(angle*74+Math.sin(radius*38)*.72)*.11 + Math.sin(angle*101-radius*11)*.08 + Math.cos(angle*39+radius*28)*.12;
      const ring = clamp((pupil-.52)*9,0,1)*clamp((1.04-radius)*4.2,0,1);
      const lit = clamp(ring*(.60+fibre+v*.34),0,1);
      const glint = Math.exp(-((u+.24)**2*235 + (v+.30)**2*151));
      const i = (y*size+x)*4;
      pixels.data[i] = 15 + lit*222 + glint*235;
      pixels.data[i+1] = 7 + lit*147 + glint*227;
      pixels.data[i+2] = 4 + lit*44 + glint*179;
      pixels.data[i+3] = 255;
    }
  }
  ctx.putImageData(pixels,0,0);
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  texture.anisotropy = 4;
  textureCache.set('amber-iris',texture);
  return texture;
}

function flame(parent, color, x, y, z, width, height, lean, shell = null) {
  const flicker = group(parent, x, y, z);
  const skin = ember(color, 1.24);
  const core = ember(0xffbf55, 2.1);
  const outline = new T.Shape();
  outline.moveTo(-0.49, 0.04);
  outline.lineTo(-0.38, 0.35);
  outline.quadraticCurveTo(-0.23, 0.55, -0.08, 0.59);
  outline.quadraticCurveTo(lean, 0.75, lean + 0.1, 1);
  outline.quadraticCurveTo(lean + 0.37, 0.68, 0.45, 0.51);
  outline.quadraticCurveTo(0.53, 0.21, 0.47, 0.02);
  outline.closePath();
  const mesh = new T.Mesh(new T.ExtrudeGeometry(outline, { depth: 0.19, steps: 1, bevelSize: 0.07, bevelThickness: 0.055, bevelSegments: 2, curveSegments: 7 }), shell ?? skin);
  mesh.position.z = -0.07;
  mesh.scale.set(width, height, width * 1.15);
  flicker.add(mesh);
  if (shell) {
    mesh.castShadow = true;
    const edgeZ = width * .218 - .066;
    line(flicker, [[-.19*width,.07*height,edgeZ],[-.11*width,.35*height,edgeZ],[-.25*width,.48*height,edgeZ],[(lean+.15)*width,.70*height,edgeZ],[(lean+.10)*width,.94*height,edgeZ]], .005, skin);
    line(flicker, [[.15*width,.15*height,edgeZ],[.15*width,.42*height,edgeZ],[(lean+.10)*width,.69*height,edgeZ]], .004, core);
    return { flicker, skin, core, shell, y };
  }
  shape(flicker, core, [width * 0.02, height * 0.23, width * 0.13], [width * 0.59, height * 0.59, width * 0.31], { style: 'facet', seed: 2 });
  return { flicker, skin, core, y };
}

function ombi(root, matched) {
  const family = matched ? 'ombi-card-' : 'ombi-';
  const slateType = matched ? 'basalt' : 'facet';
  const stoneBlack = stone(family + 'basalt', 0x484035, 0xba6b44);
  const faceBlack = stone(family + 'face', 0x685041, 0xc48154);
  const plates = stone(family + 'plate', 0x36302b, 0xc3764b, 0.71);
  const crest = matched ? stone(family + 'crest', 0x543225, 0xed814c, 0.57) : null;
  const belly = stone('ombi-ash', 0xad8564, 0xdeb685, 0.89);
  const nostril = standard(0x2a1812);
  const seam = ember(0xfc6921, 1.07);
  const bone = stone('ombi-claw', 0x615241, 0xb79c75, 0.71);
  const body = group(root);
  shape(body, stoneBlack, [0, 0.66, -0.27], [0.95, 0.87, 1.22], { seed: 5 });
  shape(body, belly, [0, 0.53, 0.14], [0.76, 0.72, 0.79], { seed: 1 });
  for (let index = 0; index < 4; index++) {
    const z = 0.24 - index * 0.287;
    shape(body, plates, [0.04 * (index % 2 ? -1 : 1), 1.035 - index * 0.045, z], [0.68 - index * 0.07, 0.33, 0.43], { style: slateType, seed: index + 10, rotate: [0.1, 0, -0.13] });
    for (const sign of [-1, 1]) {
      shape(body, plates, [sign * (0.32 - index * 0.025), 0.82 - index * 0.032, z], [0.39, 0.32, 0.41], { style: slateType, seed: index + sign + 5, rotate: [0.16, sign * 0.25, sign * 0.41] });
      if (index < 3) line(body, [[sign * .18, 1.055 - index * .04, z + .15], [sign * .24, 1.011 - index * .04, z + .11], [sign * .34, .94 - index * .03, z + .14]], 0.012, seam);
    }
  }

  const head = group(body, 0, matched ? .99 : 1.075, matched ? .62 : .54);
  head.scale.set(matched ? 1.24 : 1.11, matched ? 1.12 : 1.07, 1.10);
  shape(head, stoneBlack, [0, .055, matched ? -.029 : .035], [1.01, matched ? .76 : .86, .78], { seed: 18, style: matched ? 'basalt' : 'round', rotate: matched ? [.14,.18,.04] : [0,0,0] });
  shape(head, matched ? faceBlack : belly, [0, -.245, .17], [.65, matched ? .28 : .36, .69], { seed: 2, rotate: [.08,0,0] });
  shape(head, faceBlack, [0, -.15, .37], [matched ? .69 : .62, .32, .46], { seed: 9 });
  const lip = matched ? [[-.161,-.205,.564],[-.066,-.228,.601],[.044,-.231,.602],[.121,-.211,.582]] : [[-.21,-.205,.519],[-.10,-.223,.573],[.07,-.225,.578],[.20,-.185,.54]];
  line(head, lip, matched ? .0045 : .012, nostril);
  if (matched) shape(head, plates, [0,.16,.361],[.26,.53,.26],{ style:'shield',seed:23,rotate:[.29,.033,-.044] });
  const eyes = [];
  for (const side of [-1, 1]) {
    shape(head, plates, [side * .445, -0.02, 0.061], [0.27, 0.48, 0.47], { style: 'facet', seed: side + 3, rotate: [0.38, side * 0.13, side * 0.25] });
    shape(head, nostril, [side * .088, -.096, .586], [.048,.026,.024], { seed: 3, rotate: [0,0,-side*.82] });
    eyes.push(eye(head, side*.255, matched ? .008 : .024, matched ? .407 : .376, .161, matched ? .137 : .128, side*.22, matched));
    shape(head, plates, [side*.242, matched ? .166 : .178, matched ? .45 : .407], [.47,matched ? .30 : .24,.24], { style: slateType, seed: 3+side, rotate: [.04,side*.18,side*(matched ? .48 : .28)] });
    if (matched) {
      shape(head, stoneBlack, [side*.326,-.095,.346],[.28,.154,.24],{ style:'shield',seed:19+side,rotate:[.11,side*.32,side*.42] });
      shape(head, plates, [side*.394,.145,.284],[.24,.40,.25],{ style:'basalt',seed:21+side,rotate:[.27,side*.24,-side*.55] });
      line(head, [[side*.066,.338,.367],[side*.144,.256,.502],[side*.221,.207,.536],[side*.309,.216,.486]], .005, seam);
    } else line(head, [[side * .085, .263, .388], [side * .23, .332, .305], [side * .36, .28, .259]], .018, seam);
  }
  const fins = [
    flame(head, 0xff5420, -0.34, .264, -.018, .32, .42, -.36, crest),
    flame(head, 0xff431c, .00, .345, matched ? .160 : .015, matched ? .52 : .40, .61, .08, crest),
    flame(head, 0xff731a, .34, .269, -.052, .31, .40, .23, crest),
  ];
  for (const side of [-1, 1]) shape(head, plates, [side * .33, .319, -.02], [.22, .21, .29], { style: 'facet', seed: side + 14 });

  const tail = [];
  let previous = body;
  for (let index = 0; index < 5; index++) {
    previous = group(previous, index === 0 ? 0.02 : -0.012, index === 0 ? 0.63 : 0.006, index === 0 ? -0.70 : -0.215);
    const width = 0.30 - index * .043;
    shape(previous, index % 2 === 0 ? stoneBlack : plates, [0, 0.014, -.11], [width, width * .94, .36], { style: 'facet', seed: index + 22 });
    if (index < 4) line(previous, [[.025,.10,-.04],[.066,.084,-.12],[.031,.076,-.26]], Math.max(.005, .012-index*.002), seam);
    tail.push(previous);
  }
  fins.push(flame(previous, 0xf64e13, 0, .041, -.20, .18, .35, -.29));

  const limbs = [];
  for (const z of [0.31, -0.61]) {
    for (const side of [-1, 1]) {
      const front = z > 0;
      const arm = group(body, .365 * side, front ? .654 : .621, z + (front && matched && side < 0 ? .12 : 0));
      const paw = group(arm, side * .054, -.405, .099);
      shape(arm, stoneBlack, [side * .025, -.19, .015], [front ? .32 : .39, .53, .35], { seed: 6 + side });
      shape(arm, plates, [side * .05, -.13, .091], [.32, .30, .30], { style: slateType, seed: 10 + side });
      if (matched) {
        shape(arm, plates, [side*.05,-.288,.085],[.35,.174,.32],{style:'basalt',seed:14+side,rotate:[-.25,side*.14,.12]});
        shape(arm, stoneBlack, [side*.075,-.402,.13],[.34,.16,.28],{style:'basalt',seed:11-side,rotate:[.20,-side*.20,.09]});
        line(arm,[[side*.14,-.202,.231],[side*.064,-.208,.26],[0,-.243,.243],[-side*.08,-.238,.217]],.007,seam);
        line(arm,[[side*.17,-.339,.17],[side*.088,-.347,.274],[-side*.056,-.356,.274]],.007,seam);
        if (front) paw.scale.setScalar(side < 0 ? 1.46 : 1.18);
      }
      shape(paw, stoneBlack, [0, -.103, .058], [.33, .27, .40], { seed: 5 });
      for (let toe = -1; toe <= 1; toe++) {
        const x = toe * .083;
        shape(paw, plates, [x, -.133, .206], [.093, .105, .135], { seed: toe + 12 });
        shape(paw, bone, [x, -.138, .268 - Math.abs(toe) * .019], [matched ? .072 : .043, matched ? .09 : .047, matched ? .16 : .10], { style: 'facet', seed: toe + 2, rotate: [matched ? .39 : .18,0,0] });
      }
      limbs.push({ arm, paw, front, side });
    }
  }
  return { body, head, eyes, limbs, fins, tail, seam, matched, scale: 1.23 };
}

function tuffel(root, matched) {
  const family = matched ? 'tuffel-card-' : 'tuffel-';
  const stoneForm = matched ? 'slate' : 'block';
  const armor = matched ? 'shield' : 'block';
  const slate = stone(family + 'slate', 0x455366, 0x857867, 0.79);
  const ash = stone('tuffel-ash', 0x514f50, 0x9e8d73, 0.79);
  const dark = stone(family + 'underside', 0x302d2d, 0x655849, 0.86);
  const moss = stone('tuffel-moss', 0x667458, 0xa2b35f, 0.95);
  const cavity = standard(0x0e1114, 0.24);
  const gold = ember(0xf19a34, 1.42);
  const rune = ember(0x88bbdf, 0.43);
  const body = group(root);
  shape(body, dark, [0, 0.82, -0.06], [.91, 1.13, .81], { style: 'block', seed: 21 });
  shape(body, slate, [0, .895, .17], [.90, .85, .62], { style: 'block', seed: 4, rotate: [.12, -.03, 0] });
  shape(body, ash, [-.045, .535, -.030], [.78, .35, .65], { style: 'block', seed: 16, rotate: [-.05, .1, -.02] });
  shape(body, dark, [0, 1.25, .02], [.54, .24, .56], { style: 'block', seed: 17 });
  if (matched) {
    const seal = new T.Shape();
    seal.moveTo(-.019,-.02);
    seal.bezierCurveTo(-.097,.05,-.042,.113,.002,.111);
    seal.bezierCurveTo(.091,.11,.095,.010,.030,-.024);
    seal.lineTo(.055,-.119);
    seal.lineTo(-.056,-.119);
    seal.closePath();
    const well = new T.Mesh(new T.ShapeGeometry(seal),cavity);
    well.position.set(.022,.82,.502);
    const edge = line(well,[[.030,-.024,.003],[.055,-.119,.003],[-.056,-.119,.003],[-.028,-.025,.003]],.006,gold);
    edge.castShadow = false;
    body.add(well);
  } else {
    shape(body, cavity, [.022,.882,.505], [.23,.21,.02]);
    shape(body, cavity, [.022,.794,.507], [.114,.23,.019], { style: 'block' });
    shape(body, gold, [.024,.881,.516], [.120,.121,.016]);
    shape(body, gold, [.024,.807,.516], [.060,.131,.016], { style: 'block' });
  }
  for (const sign of [-1, 1]) {
    line(body, [[sign * .30, .985, .480], [sign * .38, .826, .475], [sign * .26, .711, .467]], .013, rune);
    shape(body, slate, [sign * .411, .770, .057], [.31, .45, .55], { style: 'block', seed: 3 + sign, rotate: [.12, sign * .23, sign * .14] });
  }

  const head = group(body, 0, matched ? 1.28 : 1.47, matched ? .41 : .24);
  if (matched) head.scale.set(1.14, 1.07, 1.14);
  shape(head, dark, [0, .02, -.02], [1.19, .77, .77], { style: 'block', seed: 8 });
  shape(head, cavity, [0,-.02,matched ? .398 : .356], [1.10,.31,.13], { style:'block',seed:20 });
  if (matched) {
    shape(head, ash, [-.285,-.177,.286],[.54,.195,.46],{style:'shield',seed:13,rotate:[-.20,.36,-.18]});
    shape(head, slate, [.242,-.212,.302],[.58,.192,.45],{style:'shield',seed:16,rotate:[-.18,-.21,.07]});
  } else shape(head, ash, [-.055,-.204,.155], [1.11,.26,.68], {style:armor,seed:13,rotate:[-.04,-.03,.04]});
  shape(head, matched ? ash : slate, [-.303,.232,matched ? .135 : .071], [.58,.50,.76], { style:stoneForm,seed:4,rotate:[.065,.225,-.143] });
  shape(head, slate, [.285,.241,matched ? .174 : .088], [.62,.56,.71], { style:stoneForm,seed:17,rotate:[.085,-.185,.19] });
  shape(head, dark, [.404, .287, .347], [.27, .33, .24], { style: 'facet', seed: 165, rotate: [.28, .31, .19] });
  shape(head, ash, [-.426, .298, .375], [.29, .20, .17], { style: 'facet', seed: 138, rotate: [.37,.29,-.21] });
  shape(head, ash, [-.585, .046, .078], [.20, .52, .66], { style: 'block', seed: 12, rotate: [.03, .13, -.09] });
  shape(head, slate, [.592, .043, .086], [.20, .51, .65], { style: 'block', seed: 8, rotate: [.04, -.12, .09] });
  if (!matched) shape(head, dark, [.02,-.194,.36], [1.01,.117,.27], { style:'block',seed:51,rotate:[.07,.018,-.047] });
  line(head, [[-.55,.18,.243],[-.50,.24,.373],[-.338,.265,.455],[-.26,.205,.474]], .009, rune);
  line(head, [[.51,.21,.362],[.448,.27,.459],[.36,.205,.465]], .009, rune);
  const eyes = [
    eye(head,-.249,matched ? -.063 : -.051,matched ? .429 : .377,.152,matched ? .093 : .121,-.067,matched),
    eye(head,.238,matched ? -.077 : -.056,matched ? .430 : .378,.156,matched ? .090 : .125,.073,matched),
  ];
  for (let index = 0; index < 14; index++) {
    const x = -.49 + (index % 5) * .043 + Math.sin(index * 9) * .023;
    const z = (matched ? .014 : -.144) + Math.floor(index / 5) * .064;
    shape(head, moss, [x, .443 + Math.cos(index * 12) * .028, z], [.10, .105 + (index % 3) * .04, .11], { style: 'facet', seed: index + 81, rotate: [0.2, .70 * index, -.23] });
  }
  for (let stalk = 0; stalk < 5; stalk++) {
    const x = -.47 + stalk * .035;
    const z = matched ? .05 : -.12;
    line(head, [[x,.443,z],[x-.025,.519,z+.005],[x-.032,.562+stalk*.008,z+.021]], .009, moss);
  }

  const arms = [];
  const feet = [];
  for (const side of [-1, 1]) {
    const arm = group(body, side * (matched ? .56 : .492), matched ? .86 : 1.12, matched ? .148 : -.015);
    shape(arm, dark, [side * .12, -.201, 0.02], [.38, .67, .42], { style: 'block', seed: 8 + side });
    shape(arm, slate, [side * .103, .046, -.037], [.48, .34, .54], { style: armor, seed: 3 + side, rotate: [.12, side * .17, side * .22] });
    if (side < 0) shape(arm, ash, [-.285, .161, -.07], [.18, .22, .24], { style: 'block', seed: 27, rotate: [.23, -.15, -.4] });
    const fist = group(arm,side*.136,-.488,matched ? .179 : .113);
    if (matched && side < 0) fist.scale.set(1.19,1.08,1.19);
    shape(fist, slate, [0, .02, .01], [matched ? .60 : .495, .484, matched ? .70 : .56], { style: stoneForm, seed: 10 + side, rotate: [.08, -.04, side * .12] });
    for (let knuckle = -1; knuckle <= 1; knuckle++) {
      const x = knuckle * (matched ? .177 : .143);
      shape(fist, ash, [x,-.053,(matched ? .35 : .28)-Math.abs(knuckle)*.027], [matched ? .169 : .126,matched ? .287 : .26,matched ? .201 : .14], { style: armor, seed:knuckle+side+16,rotate:[.19,0,knuckle*.1] });
    }
    line(fist, [[-.16,.16,.26],[-.05,.20,.31],[.05,.18,.32],[.16,.145,.263]], .011, rune);
    const foot = group(body, side * .243, .47, matched ? -.38 : -.004);
    shape(foot, dark, [0, -.183, .024], [.38, .49, .43], { style: 'block', seed: 3 + side });
    shape(foot, slate, [0, -.345, .129], [.46, .245, .58], { style: 'block', seed: 8 + side, rotate: [0, side * .073, 0] });
    arms.push({ arm, fist, side });
    feet.push({ foot, side });
  }
  return { body, head, eyes, arms, feet, rune, gold, matched, scale: 1.31 };
}

function dip(p, at, width) {
  return Math.max(0, 1 - Math.abs(p - at) / width);
}

function animateOmbi(rig, pose) {
  const { t, action, progress: p, recoil = 0, charged, facing } = pose;
  const { body, head, eyes, limbs, fins, tail, seam } = rig;
  const trot = action === 'enter' ? Math.sin(p * Math.PI) : 0;
  const lean = action === 'attack' ? dip(p, .42, .27) : 0;
  const wind = action === 'attack' ? dip(p, .20, .20) : 0;
  const wake = action === 'wake' ? dip(p, .56, .55) : 0;
  const impact = action === 'hit' ? Math.sin(p * Math.PI) : recoil*.79;
  const defend = action === 'guard' ? dip(p, .40, .52) : 0;
  const defeated = action === 'fall' ? p : 0;
  body.position.y = Math.sin(t * 3.2) * .018 + trot * Math.sin(p * 29) * .13 + lean * .23 + wake * .21 - defend * .14 - defeated * .24;
  body.rotation.x = -wind * .2 + lean * .38 - wake * .17 - impact * .17 + defend * .07;
  body.rotation.z = Math.sin(t * 2.4) * .022 - impact * .24 - defeated * .92;
  head.rotation.x = .015 + Math.sin(t * 2.7 + .25) * .043 - lean * .22 - wake * .28 + defend * .19;
  head.rotation.y = facing * .06 + Math.sin(t * 1.4) * .064;
  for (const { arm, paw, front, side } of limbs) {
    const walk = Math.sin(p * 25 + (side * (front ? 1 : -1) > 0 ? Math.PI : 0)) * trot;
    const stance = rig.matched && front ? side < 0 ? -.38 : -.16 : 0;
    const swipe = rig.matched && front && side < 0 && action==='attack' ? dip(p,.49,.21) : 0;
    arm.rotation.x = stance + walk * .71 - lean * (front ? .58 : -.30) + wind * (front ? .33 : -.20) - swipe*.77;
    arm.rotation.z = side * (-.13 - lean * (front ? .34 : .07) - wake * .17);
    paw.rotation.x = walk * -.29 + (front ? lean * .29 : 0) + swipe*.38;
  }
  for (const [index, bone] of tail.entries()) {
    bone.rotation.x = -.20 - wake * .22 - lean * .10 + Math.sin(t * 3.6 - index * .64) * .052;
    bone.rotation.y = Math.sin(t * 3.3 - index * .63) * (.13 + lean * .12);
  }
  for (const [index, { flicker, skin, core, shell }] of fins.entries()) {
    const flamePower = 1 + wake * .57 + lean * .34 + Number(charged) * .2;
    flicker.scale.set(1 + wake * .12, flamePower + Math.sin(t * 14 + index * 3.1) * (shell ? .026 : .06), 1);
    flicker.rotation.z = Math.sin(t * 8 + index * 2) * .069;
    skin.emissiveIntensity = 1.28 + wake * 1.25 + Number(charged) * .55;
    core.emissiveIntensity = 1.9 + wake * 1.4;
    if (shell) shell.emissiveIntensity = 1.01 + wake*.65 + Number(charged)*.30;
  }
  seam.emissiveIntensity = 1.13 + wake * 2.0 + Number(charged) * .78 + lean * .88;
  blink(eyes, t, wake, charged, impact + defeated * 2);
}

function blink(eyes, t, wake, charged, impact) {
  const close = Math.max(0, 1 - Math.abs((t % 4.81) - 3.9) * 13);
  for (const [index, { pivot, iris, pupil, matched }] of eyes.entries()) {
    pivot.scale.y = Math.max(.10, 1 - close * .92 - impact * .28);
    pupil.position.x = matched ? Math.sin(t*.77+index*.17)*.006 : -.012 + Math.sin(t*1.04+index*.17)*.02;
    iris.emissiveIntensity = .38 + wake * .78 + Number(charged) * .24;
  }
}

function animateTuffel(rig, pose) {
  const { t, action, progress: p, recoil = 0, charged, facing } = pose;
  const { body, head, eyes, arms, feet, rune, gold } = rig;
  const walk = action === 'enter' ? Math.sin(p * Math.PI) : 0;
  const raise = action === 'attack' ? dip(p, .34, .33) : 0;
  const slam = action === 'attack' ? dip(p, .57, .17) : 0;
  const wake = action === 'wake' ? dip(p, .60, .51) : 0;
  const impact = action === 'hit' ? Math.sin(p * Math.PI) : recoil*.81;
  const defend = action === 'guard' ? dip(p, .38, .62) : 0;
  const defeated = action === 'fall' ? p : 0;
  body.position.y = .008 * Math.sin(t * 2) + walk * Math.abs(Math.sin(p * 19)) * .109 + raise * .09 + wake * .22 - slam * .20 - defeated * .46;
  body.rotation.x = (rig.matched ? .14 : 0) - raise * .27 + slam * .42 - impact * .075 + defend * .14;
  body.rotation.z = Math.sin(t * 1.7) * .019 + raise * .09 - impact * .19 - defeated * .91;
  head.rotation.x = -.022 + Math.sin(t * 2.3) * .043 - wake * .23 + slam * .17 + defend * .10;
  head.rotation.y = facing * .13 + Math.sin(t * 1.08) * .062 - impact * .10;
  for (const { arm, fist, side } of arms) {
    const stride = Math.sin(p * 23 + (side < 0 ? Math.PI : 0)) * walk;
    arm.rotation.x = (rig.matched ? side < 0 ? -.56 : -.37 : 0) + stride * .41 - raise * (side < 0 ? 2.31 : 1.35) + slam * (rig.matched ? .42 : -1.10) - wake * .54 - defend * 1.36;
    arm.rotation.z = side * (.12 + raise * .45 + wake * .29 - defend * .25);
    fist.rotation.x = raise * -.35 + slam * .41;
  }
  for (const { foot, side } of feet) foot.rotation.x = Math.sin(p * 23 + (side > 0 ? Math.PI : 0)) * walk * .47;
  rune.emissiveIntensity = .48 + wake * 2.85 + Number(charged) * .93 + raise * .64;
  gold.emissiveIntensity = 1.18 + wake * 2 + Number(charged) * .67;
  blink(eyes, t * .84, wake, charged, impact + defeated);
}

export function buildLegend(id, { matched = false } = {}) {
  const root = new T.Group();
  const isTuffel = id === 'tuffel';
  const rig = isTuffel ? tuffel(root, matched) : ombi(root, matched);
  root.scale.setScalar(rig.scale);
  return {
    id, root, scale: rig.scale,
    pose: motion => isTuffel ? animateTuffel(rig, motion) : animateOmbi(rig, motion),
  };
}
