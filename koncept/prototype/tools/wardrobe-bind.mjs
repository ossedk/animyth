// Copy skinning from Tripo's biped export to its two segmented UV variants.
// No faces, joints or textures are authored here. Both exports are in bind space.
// Usage from prototype: node tools/wardrobe-bind.mjs /path/to/rigged-tripo.glb
import {NodeIO} from '@gltf-transform/core';
import {ALL_EXTENSIONS} from '@gltf-transform/extensions';
import {MeshoptDecoder} from 'meshoptimizer';
import {gzipSync} from 'node:zlib';
import {writeFileSync} from 'node:fs';
import {Vector3,Matrix4} from '../../showcase/vendor/three/build/three.module.min.js';
import assert from 'node:assert/strict';
await MeshoptDecoder.ready;
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.decoder':MeshoptDecoder});
const src=(await io.read(process.argv[2])).getRoot().listNodes().find(n=>n.getSkin());
const joints=src.getSkin().listJoints();
const bones=joints.map(n=>[n.getName().split(':').pop(),joints.indexOf(n.getParentNode()),...n.getWorldTranslation().map(x=>+x.toFixed(6))]);
const raw=src.getMesh().listPrimitives()[0],pos=raw.getAttribute('POSITION');
const cells=new Map(), buckets=v=>v.toArray().map(n=>Math.floor(n*100));
function position(n,attr,i){
 return new Vector3().fromArray(attr.getElement(i,[])).applyMatrix4(new Matrix4().fromArray(n.getWorldMatrix()));
}
for(let i=0;i<pos.getCount();i++){
 const v=position(src,pos,i),key=buckets(v).join();
 if(!cells.has(key))cells.set(key,[]);
 cells.get(key).push([v,i]);
}
let worst=0;
function nearest(point){
 const [x,y,z]=buckets(point);let best=Infinity,index;
 for(let a=x-1;a<=x+1;a++)for(let b=y-1;b<=y+1;b++)for(let c=z-1;c<=z+1;c++){
   const bucket=cells.get([a,b,c].join());if(!bucket)continue;
   for(const [v,i] of bucket){const dist=v.distanceToSquared(point);if(dist<best){best=dist;index=i}}
 }
 assert(Number.isFinite(best),'Segment is outside the Tripo bind pose');
 worst=Math.max(worst,Math.sqrt(best));return index;
}
const file='assets/awakener/tripo/riverfinder-';
const parts={},bytes=[];
for(const variant of ['ruby','silver']){
 const nodes=(await io.read(file+variant+'.glb')).getRoot().listNodes().filter(n=>n.getMesh());
 for(const node of nodes){
  const vertices=node.getMesh().listPrimitives()[0].getAttribute('POSITION');
  const name=node.getName(),count=vertices.getCount();
  parts[variant+name]=[bytes.length,count];
  const [offset,length]=parts[variant+name];assert.equal(count,length);
  for(let i=0;i<count;i++){
   const idx=nearest(position(node,vertices,i));
   const joints=raw.getAttribute('JOINTS_0').getElement(idx,[]);
   const weights=raw.getAttribute('WEIGHTS_0').getElement(idx,[]).map(v=>Math.round(v*255));
   weights[weights.indexOf(Math.max(...weights))]+=255-weights.reduce((a,b)=>a+b);
   const v=[...joints,...weights];
   bytes.push(...v);
  }
 }
}
const header=Buffer.from(JSON.stringify({bones,parts})+'\n');
console.log('Maximum joint transfer distance',worst,bytes.length/8,'vertices');
writeFileSync(file+'bind.bin',gzipSync(Buffer.concat([header,Buffer.from(bytes)])));
