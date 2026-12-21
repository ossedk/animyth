// Mobile only. An alternate index buffer references exactly the same Tripo
// vertices, skin weights, UVs and textures. No extra files are requested.
// On devices without workers or WASM the original GLB continues to draw.
import {BufferGeometry,BufferAttribute} from '../showcase/vendor/three/build/three.module.min.js';
import {createMeshoptSimplifier} from './vendor/meshopt/meshopt_simplifier.mjs';
import {handheld} from './device.mjs';

const pending=new Map(),levels=new WeakMap();
let worker,job=0;
// This function is sent to the worker. Keep it independent of the scene.
function reduceMesh(simplifier){
  self.onmessage=async({data:{id,indices,position,detail,targets}})=>{
    try{
      await simplifier.ready;
      const result=targets.map(([count,error])=>{
        if(indices.length<=count*3)return null;
        const [index]=simplifier.simplifyWithAttributes(indices,position,3,detail,5,
          [.019,.019,.019,.13,.13],null,count*3,error,['RegularizeLight']);
        return index.length<indices.length*.95 ? index:null;
      });
      self.postMessage({id,result},result.filter(Boolean).map(index=>index.buffer));
    }catch{self.postMessage({id,result:[]});}
  };
}

function background(){
  if(worker!==undefined)return worker;
  if(!handheld||typeof Worker==='undefined'||typeof WebAssembly==='undefined')return null;
  try{
    const code='('+reduceMesh.toString()+')(('+createMeshoptSimplifier.toString()+')());';
    const url=URL.createObjectURL(new Blob([code],{type:'text/javascript'}));
    try{ worker=new Worker(url); }finally{ URL.revokeObjectURL(url); }
    worker.onmessage=({data:{id,result}})=>{
      const callback=pending.get(id);
      pending.delete(id);
      callback?.(result);
    };
    worker.onerror=event=>{
      event.preventDefault();
      worker.terminate();
      worker=null;
      for(const complete of pending.values())complete([]);
      pending.clear();
    };
  }catch{worker=null;}
  return worker;
}

function indexed(full,index){
  if(!index)return full;
  const reduced=new BufferGeometry();
  reduced.userData.mobileDetail=true;
  reduced.attributes=full.attributes;
  reduced.morphAttributes=full.morphAttributes;
  reduced.morphTargetsRelative=full.morphTargetsRelative;
  reduced.boundingBox=full.boundingBox;
  reduced.boundingSphere=full.boundingSphere;
  reduced.setIndex(new BufferAttribute(index,1));
  return reduced;
}

function request(full,targets){
  if(levels.has(full))return levels.get(full);
  const variants=targets.map(()=>full);
  levels.set(full,variants);
  const {position,normal,uv}=full.attributes;
  if(!full.index||!position||full.groups.length||full.index.count<=targets.at(-1)[0]*3||!background())return variants;
  // Copy for transfer, decoding KHR_mesh_quantization only for measurement.
  const indices=full.index.array.slice();
  const xyz=new Float32Array(position.count*3),detail=new Float32Array(position.count*5);
  for(let i=0;i<position.count;i++){
    xyz[i*3]=position.getX(i);xyz[i*3+1]=position.getY(i);xyz[i*3+2]=position.getZ(i);
    if(normal){detail[i*5]=normal.getX(i);detail[i*5+1]=normal.getY(i);detail[i*5+2]=normal.getZ(i);}
    if(uv){detail[i*5+3]=uv.getX(i);detail[i*5+4]=uv.getY(i);}
  }
  const id=++job;
  variants.ready=new Promise(done=>pending.set(id,result=>{
    result.forEach((index,i)=>{variants[i]=indexed(full,index);});
    done();
  }));
  full.addEventListener('dispose',()=>{
    pending.get(id)?.([]);
    pending.delete(id);
    for(const variant of variants)if(variant!==full)variant.dispose();
  });
  worker.postMessage({id,indices,position:xyz,detail,targets},[indices.buffer,xyz.buffer,detail.buffer]);
  return variants;
}

// Cold loads have a short window to finish optimisation. A paused or
// unsupported worker must never hold the whole turn.
function within(jobs,ms){
  if(jobs.length)return new Promise(done=>{
    const timer=setTimeout(done,ms);
    Promise.all(jobs).then(()=>{ clearTimeout(timer);done(); });
  });
}

export function actorDetail(root,prepare=false){
  if(!handheld)return null;
  const parts=[];
  root.traverse(node=>{
    if(!node.isSkinnedMesh)return;
    const full=node.geometry,cast=node.castShadow;
    const variants=request(full,[[16000,.006],[4900,.016]]);
    parts.push({node,full,cast,variants});
  });
  if(prepare)return within(parts.map(p=>p.variants.ready).filter(Boolean),90);
  return (featured,original=false)=>{
    for(const {node,full,cast,variants} of parts){
      node.geometry=original ? full:variants[featured?0:1];
      // The soft contact shadow already follows every foot in the overview.
      node.castShadow=cast && (featured || original);
    }
  };
}

// The terrain survey and the height lookup always sample the complete bridge.
// All three instances share one index list. Keep the deck at higher fidelity.
const budgets={bridge:[11300,.005],gate:[4600,.012],lamp:[1400,.018],scenery:[2400,.022]};
export function terrainDetail(root,role,prepare=false){
  if(!handheld)return;
  const target=budgets[role],waiting=[];
  root.traverse(node=>{
    if(!node.isMesh || !node.geometry.index || node.geometry.index.count<=target[0]*3)return;
    const variants=request(node.geometry,[target]);
    if(variants.ready)waiting.push(variants.ready);
    if(prepare)return;
    const source=node.geometry;
    if(variants[0]!==source)node.geometry=variants[0];
    else variants.ready?.then(()=>{if(node.geometry===source)node.geometry=variants[0];});
  });
  if(prepare)return within(waiting,prepare);
}
