// How much of each hero's surface each garment piece covers, and how much of the body in front
// the cape takes. A check after tools/wardrobe-slots.mjs: a cape that covers far more than the
// others of its outfit has leaked over the coat.
//   node tools/wardrobe-shares.mjs [key substring ...]
import {NodeIO} from '@gltf-transform/core';
import {ALL_EXTENSIONS} from '@gltf-transform/extensions';
import {dequantize} from '@gltf-transform/functions';
import {MeshoptDecoder} from 'meshoptimizer';
import {readdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
await MeshoptDecoder.ready;
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.decoder':MeshoptDecoder});
const home=fileURLToPath(new URL('../assets/awakener/tripo/',import.meta.url)),only=process.argv.slice(2);
for(const file of readdirSync(home).filter(f=>/^hero-.+\.glb$/.test(f)).sort()){
  if(only.length&&!only.some(o=>file.includes(o)))continue;
  const doc=await io.read(home+file);await doc.transform(dequantize());
  const prim=doc.getRoot().listMeshes()[0].listPrimitives()[0],P=prim.getAttribute('POSITION').getArray(),s=prim.getAttribute('_SLOTS'),idx=prim.getIndices().getArray();
  if(!s){console.log(file.slice(5,-4),'no slots');continue}
  const S=s.getArray(),area=[0,0,0,0,0];let front=0,frontCape=0;
  for(let t=0;t<idx.length;t+=3){const a=idx[t],b=idx[t+1],c=idx[t+2];
    const ux=P[b*3]-P[a*3],uy=P[b*3+1]-P[a*3+1],uz=P[b*3+2]-P[a*3+2],vx=P[c*3]-P[a*3],vy=P[c*3+1]-P[a*3+1],vz=P[c*3+2]-P[a*3+2];
    const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,A=Math.hypot(nx,ny,nz)/2;
    const w=[0,0,0,0];for(const v of[a,b,c])for(let k=0;k<4;k++)w[k]+=S[v*4+k];
    const m=Math.max(...w),l=m>1.5*Math.max(...S.subarray(a*4,a*4+4),1)?w.indexOf(m):4;area[m>0&&l<4?l:m>0?w.indexOf(m):4]+=A;
    if(Math.abs(nx)>Math.abs(nz)&&Math.abs(nx)>Math.abs(ny)){const f=Math.abs(nx)/2;front+=f;if(m>0&&w.indexOf(m)===0)frontCape+=f}}
  const all=area.reduce((x,y)=>x+y);
  console.log(file.slice(5,-4).padEnd(50),'cape',(area[0]/all*100).toFixed(0).padStart(3),'cuffs',(area[1]/all*100).toFixed(1).padStart(4),'belt',(area[2]/all*100).toFixed(1).padStart(4),'boots',(area[3]/all*100).toFixed(1).padStart(4));
}
