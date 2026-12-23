// Puts a legend's own way of moving (legend-life.mjs) on top of whichever skeleton it has, and takes its body apart when it falls.
import * as T from '../showcase/vendor/three/build/three.module.min.js';
import { falls, lifePose, lives } from './legend-life.mjs';

const X = new T.Vector3(1,0,0), Y = new T.Vector3(0,1,0), Z = new T.Vector3(0,0,1);
const sizes = new Map();
const grain = `
uniform float animythGone; uniform float animythFall; uniform vec3 animythEdge; uniform vec3 animythLow; uniform vec3 animythSpan;
varying vec3 vAnimythBody;
float gHash(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float gNoise(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f);
  return mix(mix(mix(gHash(i),gHash(i+vec3(1,0,0)),f.x),mix(gHash(i+vec3(0,1,0)),gHash(i+vec3(1,1,0)),f.x),f.y),
    mix(mix(gHash(i+vec3(0,0,1)),gHash(i+vec3(1,0,1)),f.x),mix(gHash(i+vec3(0,1,1)),gHash(i+vec3(1,1,1)),f.x),f.y),f.z); }
vec2 gCell(vec3 x){ vec3 i=floor(x),f=fract(x); float near=9.,next=9.,own=0.;
  for(int a=-1;a<=1;a++)for(int b=-1;b<=1;b++)for(int c=-1;c<=1;c++){ vec3 g=vec3(a,b,c); vec3 h=i+g; vec3 r=g+vec3(gHash(h),gHash(h+7.1),gHash(h+3.7))-f; float d=dot(r,r); if(d<near){next=near;near=d;own=gHash(h+1.3);}else if(d<next)next=d; }
  return vec2(own,next-near); }
float gTurn(){ vec3 p=(vAnimythBody-animythLow)/animythSpan; float fine=gNoise(p*22.);
  if(animythFall<.5){ vec3 c=floor(p*vec3(7.,9.,7.)+.35*fine); return .55*(1.-p.y)+.40*gHash(c)+.05*fine; }        // stone: block by block from the top
  if(animythFall<1.5){ return .45*(p.x*.6+(1.-p.y)*.4)+.45*gNoise(p*vec3(13.,9.,13.))+.10*fine; }                 // leaves and down: flakes, with the wind
  if(animythFall<2.5){ return .62*p.y+.28*gNoise(p*7.+vec3(0.,-animythGone*2.,0.))+.10*fine; }                    // flame: burns out from the feet up
  if(animythFall<3.5){ return .74*(1.-p.y)+.20*gNoise(p*vec3(4.,2.,4.))+.06*sin(p.x*21.+p.z*17.)*.5+.03; }          // water: runs down
  if(animythFall<4.5){ return .50*p.y+.46*gNoise(vec3(p.x*17.,p.y*2.2,p.z*17.))+.04*fine; }                        // shadow: drawn out in threads
  if(animythFall<5.5){ vec2 c=gCell(p*4.6); return .12+.80*c.x+.08*smoothstep(.0,.2,c.y); }                        // glass and metal: whole pieces at a time
  return .30*(1.-p.y)+.55*gNoise(p*9.)+.15*fine;
}`;

export function embody(id,rig,{ hover = 0 } = {}) {
  const root = new T.Group(), life = lives[id];
  const idle = { root, dissolve() {}, release() {}, prepare:state => state, apply() {} };
  if (!life) return idle;
  const model = rig.root;
  model.updateMatrixWorld(true);
  if (!sizes.has(id)) { const box = new T.Box3().setFromObject(model), size = box.getSize(new T.Vector3()); sizes.set(id,{ h:Math.max(.2,size.y), w:size.x, d:size.z }); }
  const { h, w, d } = sizes.get(id);
  let home = false; model.traverse(object => { if (object.userData.home) home = true; });

  // ── The joints, whatever they are called ──
  const bones = []; model.traverse(object => { if (object.isBone || /^(body|head|fore_[LR]|hind_[LR]|mantle|tail(_\d)?)$/.test(object.name)) bones.push(object); });
  const named = name => bones.find(bone => bone.name === name);
  const list = pattern => bones.filter(bone => pattern.test(bone.name)).sort((a,b) => a.name.localeCompare(b.name,'en',{ numeric:true }));
  const pick = names => names.map(named).filter(Boolean);
  let parts = rig.parts, soft = 1;
  if (!parts && named('L_Thigh')) parts = { spine:pick(['Waist','Spine01','Spine02']), neck:pick(['NeckTwist01','NeckTwist02','Head']), tail:[], wings:[], mantle:[],
    legs:[['L_',1],['R_',-1]].flatMap(([letter,side]) => [{ chain:pick([letter+'Upperarm',letter+'Forearm']), side, front:true, arm:true },{ chain:pick([letter+'Thigh',letter+'Calf',letter+'Foot']), side, front:false }]) };
  if (!parts && named('body')) { soft = .62; parts = { spine:pick(['body']), neck:pick(['head']), tail:list(/^tail(_\d)?$/), wings:[], mantle:[],
    legs:[['L',-1],['R',1]].flatMap(([letter,side]) => [{ chain:pick(['fore_'+letter]), side, front:true },{ chain:pick(['hind_'+letter]), side, front:false }]) }; }
  if (!parts) parts = { spine:[], neck:list(/Head_\d+$/), tail:list(/Tail_\d+$/), legs:[], wings:[], mantle:[] };
  const inverse = model.getWorldQuaternion(new T.Quaternion()).invert(), rest = new Map(), held = new Map();
  const know = bone => { if (bone && !rest.has(bone)) { const q = inverse.clone().multiply(bone.getWorldQuaternion(new T.Quaternion())); rest.set(bone,{ q, back:q.clone().invert() }); } };
  for (const bone of [...parts.spine,...parts.neck,...parts.tail,...parts.legs.flatMap(leg => leg.chain),...parts.wings.flatMap(wing => wing.chain),...parts.mantle.flatMap(wing => wing.arm)]) know(bone);
  const spin = new T.Quaternion();
  const turn = (bone,axis,angle) => {
    if (!bone || Math.abs(angle) < 1e-4) return;
    if (!held.has(bone)) held.set(bone,new T.Quaternion());
    const own = rest.get(bone), saved = held.get(bone);
    if (!saved.used) { saved.copy(bone.quaternion); saved.used = true; }
    bone.quaternion.multiply(own.back).multiply(spin.setFromAxisAngle(axis,angle)).multiply(own.q);
  };

  // ── Coming apart ── one more step in the paint the body already has.
  const gone = { value:0 }, edge = { value:new T.Color(1,1,1) }, kind = { value:falls[life.fall].style }, meshes = [];
  const painted = new Map();
  model.traverse(object => {
    if (!object.isMesh || !object.geometry?.attributes.position) return;
    meshes.push(object);
    if (!object.geometry.boundingBox) object.geometry.computeBoundingBox();
    for (const material of [object.material].flat()) {
      if (!material.isMeshStandardMaterial) continue;
      painted.set(material,(painted.get(material) ?? new T.Box3()).union(object.geometry.boundingBox));
    }
  });
  for (const [material,box] of painted) {
    if (material.userData.animythBody) continue;
    material.userData.animythBody = true;
    const before = material.onBeforeCompile, key = material.customProgramCacheKey(), low = { value:box.min.clone() }, span = { value:box.getSize(new T.Vector3()).max(new T.Vector3(1e-4,1e-4,1e-4)) };
    material.onBeforeCompile = (shader,renderer) => {
      before?.call(material,shader,renderer);
      Object.assign(shader.uniforms,{ animythGone:gone, animythFall:kind, animythEdge:edge, animythLow:low, animythSpan:span });
      shader.vertexShader = shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vAnimythBody;').replace('#include <begin_vertex>','#include <begin_vertex>\nvAnimythBody = position;');
      shader.fragmentShader = shader.fragmentShader.replace('#include <common>','#include <common>\n'+grain)
        .replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\nfloat goneBy = 1.;\nif (animythGone > 0.) { goneBy = gTurn()-animythGone*1.12+.06; if (goneBy < 0.) discard; }')
        .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\nif (animythGone > 0.) { float rim = 1.-smoothstep(0.,.075,goneBy); totalEmissiveRadiance += animythEdge*rim*rim*(animythFall > 3.5 && animythFall < 4.5 ? .7 : 2.1); diffuseColor.rgb *= 1.-.55*rim; }');
    };
    material.customProgramCacheKey = () => key+'-body';
  }

  let pose = null, falling = 0;
  return {
    root,
    // 0 whole, 1 gone. The way it goes is its own.
    dissolve(amount,hue) {
      if (gone.value === amount) return;
      if (hue !== undefined) edge.value.set(hue);
      if ((amount > .45) !== (gone.value > .45)) for (const mesh of meshes) mesh.castShadow = amount <= .45;
      gone.value = amount;
    },
    release() { for (const [bone,saved] of held) if (saved.used) { bone.quaternion.copy(saved); saved.used = false; } },
    prepare(state) {
      const { pose:own, mix } = lifePose(id,home ? { ...state, home } : state);
      pose = own; falling = state.action === 'fall' ? state.progress ?? 0 : 0;
      if (mix === 1) return state;
      // Under its own fall or flinch, only a trace of the motion every skeleton of its kind shares.
      if (state.action === 'fall') return { ...state, progress:(state.progress ?? 0)*mix };
      if (state.action === 'hit') return { ...state, power:(mix*(.75+.9*(state.power ?? .4))-.75)/.9 };
      return state;
    },
    apply() {
      const o = pose;
      root.scale.set(o.sx,o.sy,o.sz); root.rotation.set(o.px,o.ry,o.rz,'YXZ');
      // Tipping goes over the edge of the feet, not through the floor.
      const edgeLift = o.pivot ? 0 : (Math.abs(Math.sin(o.rz))*w*.36+Math.abs(Math.sin(o.px))*d*.36)*Math.min(1,(Math.abs(o.rz)+Math.abs(o.px))*4)*(falling ? .55 : 1);
      root.position.set(0,0,0);
      if (o.pivot) { root.position.set(0,-o.pivot*h*o.sy,0).applyEuler(root.rotation); root.position.y += o.pivot*h*o.sy; }
      root.position.x += o.x*h; root.position.y += o.y*h+edgeLift-hover*Math.min(1,falling*1.6); root.position.z += o.z*h;
      const { spine, neck, tail, legs, wings, mantle } = parts;
      const joints = spine.length;
      spine.forEach((bone,index) => { const late = joints > 1 ? index/(joints-1) : .5; turn(bone,Y,o.tw*(joints > 1 ? 1.3/joints : .7)); turn(bone,X,o.bend*(joints > 1 ? (.3+late)*1.5/joints : .55)); });
      for (const bone of neck) { const share = 1/neck.length; turn(bone,X,(o.hx-o.bend*.4)*share); turn(bone,Y,o.hy*share); turn(bone,Z,o.hz*share); }
      for (const { chain, side, front, arm } of legs) {
        const left = side < 0, swing = (front ? left ? o.fl : o.fr : left ? o.hl : o.hr)*soft*(arm ? 1.15 : .85), fold = Math.max(0,front ? left ? o.ufl : o.ufr : left ? o.uhl : o.uhr), zig = front && !arm ? 1 : arm ? -1 : -1;
        turn(chain[0],X,swing-(chain.length > 1 && !arm ? zig*-fold*.35 : fold*.25*soft));
        if (front) turn(chain[0],Z,side*(o.sp*.42+o.wg*(wings.length ? 0 : .5))*soft);
        if (chain[1]) turn(chain[1],X,arm ? -fold*.8-Math.max(0,-swing)*.25 : -zig*fold*.95);
        if (chain[2] && !arm) turn(chain[2],X,zig*fold*.55);
      }
      for (const { chain, side } of wings) chain.slice(0,3).forEach((bone,index) => turn(bone,Z,side*(o.sp*.5+o.wg*Math.cos(index*.6))*(index ? .32 : .55)));
      for (const { arm, side } of mantle) { turn(arm[0],Z,side*(o.sp*.32+o.wg*.4)); turn(arm[1],Z,side*(o.sp*.2+o.wg*.25)); }
      tail.forEach((bone,index) => { const reach = (index+1)/tail.length; turn(bone,Y,o.ty*(.3+.5*reach)/Math.sqrt(tail.length)); turn(bone,X,o.tx*.5/Math.sqrt(tail.length)); });
    },
  };
}
