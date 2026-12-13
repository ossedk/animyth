// Build a wardrobe hero from Tripo's own rigged export: one skinned mesh, Tripo's skeleton and
// motions untouched, with a per-vertex _SLOTS attribute (cape, cuffs, belt, boots) that says
// which garment each point belongs to. The viewer draws Steel and hides a covered piece from
// that attribute, so no garment is ever cut out of the mesh: nothing can crack or fray.
//
//   node tools/wardrobe-slots.mjs <folder with Tripo rigged exports> [hero-key ...]
//
// The garment regions start from the previous hero file (which piece is where), then each
// border is moved onto the real seam in Tripo's texture with a graph cut, per piece, inside
// the body region Tripo's skin gives it. Per-hero corrections live in wardrobe-slots.json.
// Afterwards: node tools/compress-models.mjs assets/awakener/tripo/hero-*.glb
import {NodeIO} from '@gltf-transform/core';
import {ALL_EXTENSIONS} from '@gltf-transform/extensions';
import {dequantize} from '@gltf-transform/functions';
import {MeshoptDecoder,MeshoptSimplifier} from 'meshoptimizer';
import sharp from 'sharp';
import {readdirSync,readFileSync,writeFileSync,existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';

await MeshoptDecoder.ready;await MeshoptSimplifier.ready;
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.decoder':MeshoptDecoder});
const home=fileURLToPath(new URL('../assets/awakener/tripo/',import.meta.url));
const flags=process.argv.slice(2).filter(a=>a.startsWith('--')),args=process.argv.slice(2).filter(a=>!a.startsWith('--'));
const [srcDir,...only]=args;
const previous=flags.find(f=>f.startsWith('--previous='))?.slice(11)??home;
const hintsFile=fileURLToPath(new URL('wardrobe-slots.json',import.meta.url));
const hints=existsSync(hintsFile)?JSON.parse(readFileSync(hintsFile,'utf8')):{};
const SLOTS=['cape','cuffs','belt','boots'],TARGET=100000;

const mul=(a,b)=>{const o=new Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++){let x=0;for(let k=0;k<4;k++)x+=a[k*4+r]*b[c*4+k];o[c*4+r]=x}return o};
// A skinned mesh in bind pose stands where its first joint's bind matrices put it.
function bindSpace(node){
  const skin=node.getSkin();if(!skin)return node.getWorldMatrix();
  return mul(skin.listJoints()[0].getWorldMatrix(),skin.getInverseBindMatrices().getElement(0,[]));
}
function worldPositions(node,prim){
  const M=bindSpace(node),pos=prim.getAttribute('POSITION'),n=pos.getCount(),out=new Float32Array(n*3),v=[];
  for(let i=0;i<n;i++){pos.getElement(i,v);const [x,y,z]=v;
    out[i*3]=M[0]*x+M[4]*y+M[8]*z+M[12];out[i*3+1]=M[1]*x+M[5]*y+M[9]*z+M[13];out[i*3+2]=M[2]*x+M[6]*y+M[10]*z+M[14]}
  return out;
}
class Grid{
  constructor(cell){this.cell=cell;this.map=new Map()}
  key(x,y,z){return (Math.floor(x/this.cell)+512)*1048576+(Math.floor(y/this.cell)+512)*1024+(Math.floor(z/this.cell)+512)}
  add(x,y,z,value){const k=this.key(x,y,z);let b=this.map.get(k);if(!b)this.map.set(k,b=[]);b.push(x,y,z,value)}
  // Nearest stored value within one cell, or undefined.
  nearest(x,y,z){let best=this.cell*this.cell,value;const c=this.cell;
    for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(let d=-1;d<=1;d++){const g=this.map.get(this.key(x+a*c,y+b*c,z+d*c));if(!g)continue;
      for(let i=0;i<g.length;i+=4){const q=(g[i]-x)**2+(g[i+1]-y)**2+(g[i+2]-z)**2;if(q<best){best=q;value=g[i+3]}}}
    return value}
  near(x,y,z){const c=this.cell;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(let d=-1;d<=1;d++){const g=this.map.get(this.key(x+a*c,y+b*c,z+d*c));if(!g)continue;
      for(let i=0;i<g.length;i+=4)if((g[i]-x)**2+(g[i+1]-y)**2+(g[i+2]-z)**2<c*c)return true}return false}
}
// The previous file of a hero: where each garment was, as labelled triangle centres.
async function readPrevious(key){
  const doc=await io.read(previous+key+'.glb');await doc.transform(dequantize());
  const labels=new Grid(.012),verts=new Grid(.004);
  for(const node of doc.getRoot().listNodes()){
    const mesh=node.getMesh();if(!mesh)continue;
    const slot=SLOTS.indexOf(node.getName().replace('slot_',''));
    for(const prim of mesh.listPrimitives()){
      const P=worldPositions(node,prim),idx=prim.getIndices().getArray();
      if(prim.getAttribute('_SLOTS')){ // already rebuilt: read the attribute back
        const s=prim.getAttribute('_SLOTS'),e=[];
        for(let t=0;t<idx.length;t+=3){const w=[0,0,0,0];for(let k=0;k<3;k++){s.getElement(idx[t+k],e);for(let c=0;c<4;c++)w[c]+=e[c]}
          const m=Math.max(...w),l=m>1.5*(s.getNormalized()||s.getComponentType()===5126?1:255)?w.indexOf(m):-1,a=idx[t]*3,b=idx[t+1]*3,c=idx[t+2]*3;
          labels.add((P[a]+P[b]+P[c])/3,(P[a+1]+P[b+1]+P[c+1])/3,(P[a+2]+P[b+2]+P[c+2])/3,l)}
      }else for(let t=0;t<idx.length;t+=3){const a=idx[t]*3,b=idx[t+1]*3,c=idx[t+2]*3;
        labels.add((P[a]+P[b]+P[c])/3,(P[a+1]+P[b+1]+P[c+1])/3,(P[a+2]+P[b+2]+P[c+2])/3,slot)}
      for(let i=0;i<P.length;i+=3)verts.add(P[i],P[i+1],P[i+2],0);
    }
  }
  let tall=0;for(const node of doc.getRoot().listNodes()){const mesh=node.getMesh();if(!mesh)continue;for(const prim of mesh.listPrimitives()){const P=worldPositions(node,prim);for(let i=1;i<P.length;i+=3)tall=Math.max(tall,P[i])}}
  return {labels,verts,tall};
}
async function readRaw(file){
  const doc=await io.read(file);await doc.transform(dequantize());
  for(const e of doc.getRoot().listExtensionsUsed())if(e.extensionName==='EXT_meshopt_compression')e.dispose();
  const node=doc.getRoot().listNodes().find(n=>n.getMesh()&&n.getSkin());
  const prim=node.getMesh().listPrimitives()[0];
  return {doc,node,prim,P:worldPositions(node,prim)};
}

// --- maximum flow (Dinic) for the two-label cut -------------------------------------------
class Flow{
  constructor(n,m){this.n=n;this.head=new Int32Array(n).fill(-1);this.next=new Int32Array(m*2);this.to=new Int32Array(m*2);this.cap=new Float64Array(m*2);this.e=0}
  edge(a,b,c,r=0){this.to[this.e]=b;this.cap[this.e]=c;this.next[this.e]=this.head[a];this.head[a]=this.e++;
    this.to[this.e]=a;this.cap[this.e]=r;this.next[this.e]=this.head[b];this.head[b]=this.e++}
  run(s,t){const {n,head,next,to,cap}=this,level=new Int32Array(n),it=new Int32Array(n),queue=new Int32Array(n),stack=new Int32Array(n),path=new Int32Array(n);
    for(;;){level.fill(-1);level[s]=0;let qh=0,qt=0;queue[qt++]=s;
      while(qh<qt){const u=queue[qh++];for(let e=head[u];e>=0;e=next[e])if(cap[e]>1e-9&&level[to[e]]<0){level[to[e]]=level[u]+1;queue[qt++]=to[e]}}
      if(level[t]<0)break;it.set(head);
      for(;;){let sp=0,u=s;stack[0]=s;let found=false;
        while(true){if(u===t){found=true;break}
          let e=it[u];while(e>=0&&!(cap[e]>1e-9&&level[to[e]]===level[u]+1))e=next[e];it[u]=e;
          if(e<0){if(sp===0)break;level[u]=-1;u=stack[--sp];it[u]=next[it[u]];continue}
          path[sp]=e;stack[++sp]=to[e];u=to[e]}
        if(!found)break;let f=Infinity;for(let i=0;i<sp;i++)f=Math.min(f,cap[path[i]]);
        for(let i=0;i<sp;i++){cap[path[i]]-=f;cap[path[i]^1]+=f}}
    }
    return level; // level>=0: still reachable from the source
  }
}
// --- colour: a smoothed histogram in OKLab ------------------------------------------------
const B=14;
function oklab(r,g,b){const f=v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4};r=f(r);g=f(g);b=f(b);
  const l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);
  return [.2104542553*l+.793617785*m-.0040720468*s,1.9779984951*l-2.428592205*m+.4505937099*s,.0259040371*l+.7827717662*m-.8086757660*s]}
const bin=(L,a,b)=>Math.min(B-1,Math.max(0,Math.floor(L*B)))*B*B+Math.min(B-1,Math.max(0,Math.floor((a+.35)/.7*B)))*B+Math.min(B-1,Math.max(0,Math.floor((b+.35)/.7*B)));
function histogram(tris,lab,area,pick){
  let h=new Float64Array(B*B*B),total=0;
  for(const t of tris)if(pick(t)){h[bin(lab[t*3],lab[t*3+1],lab[t*3+2])]+=area[t];total+=area[t]}
  // one pass of neighbour smoothing so near colours share evidence
  const s=new Float64Array(h.length);
  for(let i=0;i<B;i++)for(let j=0;j<B;j++)for(let k=0;k<B;k++){let v=0,w=0;
    for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(let c=-1;c<=1;c++){const x=i+a,y=j+b,z=k+c;if(x<0||y<0||z<0||x>=B||y>=B||z>=B)continue;const q=a||b||c?.35:1;v+=q*h[x*B*B+y*B+z];w+=q}
    s[i*B*B+j*B+k]=v/w}
  let sum=0;for(const v of s)sum+=v;
  return t=>-Math.log((s[bin(lab[t*3],lab[t*3+1],lab[t*3+2])]+1e-5*sum)/(sum*1.01+1e-12));
}

// Which bones may carry which garment.
const region={
  boots:/^[LR]_(Foot|ToeBase|Calf|CalfTwist0\d|KneeShareBone)$/,
  cuffs:/^[LR]_(Forearm|ForearmTwist0\d|ElbowShareBone|Hand)$/,
  belt:/^(Hip|Pelvis|Waist|Spine01|[LR]_Thigh|[LR]_ThighTwist0\d)$/,
  cape:/^(?![LR]_(Foot|ToeBase|Index|Mid|Pinky|Ring|Thumb|Eye)|FacialBone)/,
};
const reach={boots:.03,cuffs:.035,belt:.045,cape:.05};
const trust={boots:.6,cuffs:.25,belt:.25,cape:.9};

async function build(key,file){
  const {doc,node,prim,P}=await readRaw(file),root=doc.getRoot();
  const idx=prim.getIndices().getArray(),nT=idx.length/3,nV=P.length/3;
  // A new outfit has no previous file of its own. It borrows where the pieces sit from the same
  // hero in the realm outfit (same body, scaled to the same height); the cut then finds this
  // outfit's own borders, and the cape is whatever outer cloth hangs behind.
  const own=!flags.includes('--new')&&existsSync(previous+key+'.glb'),old=await readPrevious(own?key:key.replace(/-o-[a-z]+$/,''));
  const note={...(own?{}:{grow:'^(Hip|Pelvis|Waist|Spine0\\d|[LR]_Clavicle|[LR]_Thigh|[LR]_ThighTwist0\\d|[LR]_Calf|[LR]_Upperarm|[LR]_UpperarmTwist0\\d|[LR]_Forearm|[LR]_ForearmTwist0\\d|[LR]_ElbowShareBone|[LR]_Hand|[LR]_(Pinky|Ring|Mid|Index|Thumb)\\d)$',growBy:2,outer:.03,bones:{cape:'^(?!Head|[LR]_(Foot|ToeBase|Eye)|FacialBone)'},accept:['cape','cuffs','boots'],trust:{cape:6,belt:1.2},smooth:{cape:8},reach:{belt:.02},wrap:1.75}),...(hints[key]??{}),...(process.env.NOTE?JSON.parse(process.env.NOTE):{})};
  // weld by position: Tripo splits vertices along texture seams
  const weldMap=new Map(),weld=new Int32Array(nV);
  for(let i=0;i<nV;i++){const k=Math.round(P[i*3]*2e4)+','+Math.round(P[i*3+1]*2e4)+','+Math.round(P[i*3+2]*2e4);let w=weldMap.get(k);if(w===undefined)weldMap.set(k,w=weldMap.size);weld[i]=w}
  const nW=weldMap.size;
  // triangles: centre, area, colour, bone, previous label
  const cx=new Float32Array(nT*3),area=new Float32Array(nT),lab=new Float32Array(nT*3),prior=new Int8Array(nT),bone=new Array(nT);
  const tex=prim.getMaterial().getBaseColorTexture(),S=1024;
  const pixels=await sharp(Buffer.from(tex.getImage())).resize(S,S).removeAlpha().raw().toBuffer();
  const uv=prim.getAttribute('TEXCOORD_0'),J=prim.getAttribute('JOINTS_0'),W=prim.getAttribute('WEIGHTS_0');
  const joints=node.getSkin().listJoints().map(j=>j.getName()),e2=[],e4=[],w4=[];
  let height=0;for(let i=1;i<P.length;i+=3)height=Math.max(height,P[i]);
  const fit=own?1:old.tall/height;
  for(let t=0;t<nT;t++){
    const a=idx[t*3],b=idx[t*3+1],c=idx[t*3+2];
    for(let k=0;k<3;k++)cx[t*3+k]=(P[a*3+k]+P[b*3+k]+P[c*3+k])/3;
    const ux=P[b*3]-P[a*3],uy=P[b*3+1]-P[a*3+1],uz=P[b*3+2]-P[a*3+2],vx=P[c*3]-P[a*3],vy=P[c*3+1]-P[a*3+1],vz=P[c*3+2]-P[a*3+2];
    area[t]=.5*Math.hypot(uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx)+1e-12;
    let r=0,g=0,bl=0;const tally=new Map();
    for(const v of [a,b,c]){uv.getElement(v,e2);const px=Math.min(S-1,Math.max(0,Math.floor(e2[0]*S))),py=Math.min(S-1,Math.max(0,Math.floor(e2[1]*S))),o=(py*S+px)*3;r+=pixels[o];g+=pixels[o+1];bl+=pixels[o+2];
      J.getElement(v,e4);W.getElement(v,w4);for(let k=0;k<4;k++)if(w4[k]>0)tally.set(e4[k],(tally.get(e4[k])||0)+w4[k])}
    const [L,A,Bb]=oklab(r/3,g/3,bl/3);lab[t*3]=L;lab[t*3+1]=A;lab[t*3+2]=Bb;
    let top=-1,best=0;for(const [j,w] of tally)if(w>best){best=w;top=j}
    bone[t]=joints[top]??'';
    const l=old.labels.nearest(cx[t*3]*fit,cx[t*3+1]*fit,cx[t*3+2]*fit);prior[t]=l===undefined?-1:l;
  }
  // neighbours across welded edges
  const edges=new Map(),nb=new Int32Array(nT*3).fill(-1),nbLen=new Float32Array(nT*3);
  for(let t=0;t<nT;t++)for(let k=0;k<3;k++){const a=weld[idx[t*3+k]],b=weld[idx[t*3+(k+1)%3]];if(a===b)continue;const key=a<b?a*nW+b:b*nW+a;
    const o=edges.get(key);if(o===undefined)edges.set(key,t*3+k);else if(o>=0){nb[t*3+k]=Math.floor(o/3);nb[o]=t;
      const i=idx[t*3+k]*3,j=idx[t*3+(k+1)%3]*3,len=Math.hypot(P[i]-P[j],P[i+1]-P[j+1],P[i+2]-P[j+2]);nbLen[t*3+k]=nbLen[o]=len;edges.set(key,-1)}}
  const report=[];
  // A cape hangs behind the body; only at the shoulders and above (mantle, collar, hood) may it
  // come round to the front. Whatever the previous file called cape in front below that is coat.
  const joint=name=>node.getSkin().listJoints().find(j=>j.getName()===name)?.getWorldTranslation()??[0,.75*height,0];
  const spine=joint('Spine02'),shoulder=joint('L_Upperarm')[1]-(note.mantle??.04)*height,wrap=note.wrap??2;
  const low=note.wrapLow??[0,wrap];
  // A leg is never cape: the angle about the spine cannot tell, because the legs stand apart, so
  // (new outfits) whatever sits on the front half of a leg, close to its bone, is trousers or armour.
  const legs=own&&!note.legs?[]:['L','R'].map(s=>[joint(s+'_Thigh'),joint(s+'_Calf'),joint(s+'_Foot')]),legR=(note.legs??.085)*height;
  const onLeg=t=>{const x=cx[t*3],y=cx[t*3+1],z=cx[t*3+2];for(const [A,B,C] of legs){if(y>A[1])continue;const [U,V]=y>B[1]?[A,B]:[B,C],u=Math.max(0,Math.min(1,(U[1]-y)/(U[1]-V[1]||1))),lx=U[0]+(V[0]-U[0])*u,lz=U[2]+(V[2]-U[2])*u;
    const d=Math.hypot(x-lx,z-lz);if(d<(note.legBack??.06)*height||x>lx-.01*height&&d<legR)return true}return false};
  // Nor is the companion on the shoulder: what stands above the shoulder beside the neck, and not
  // behind the back, is the creature (or the head), never the cape. A hood lies behind or close in.
  const neck=joint('NeckTwist01'),perch=legs.length?joint('L_Upperarm')[1]+(note.perch??.03)*height:Infinity;
  const onPerch=t=>cx[t*3+1]>perch&&cx[t*3]>spine[0]-.02*height&&Math.abs(cx[t*3+2]-neck[2])>(note.perchWide??.09)*height;
  // An arm in its sleeve is never cape either: hiding the cape must leave the arm, and Steel must not run up the sleeve.
  const armBones=legs.length?['L','R'].flatMap(s=>[[joint(s+'_Upperarm'),joint(s+'_Forearm')],[joint(s+'_Forearm'),joint(s+'_Hand')]]):[],armR=(note.arm??.042)*height,foreR=note.forearm===undefined?armR:note.forearm*height;
  const onArm=t=>{const x=cx[t*3],y=cx[t*3+1],z=cx[t*3+2];for(const [n,[A,B]] of armBones.entries()){const dx=B[0]-A[0],dy=B[1]-A[1],dz=B[2]-A[2],u=Math.max(.12,Math.min(1,((x-A[0])*dx+(y-A[1])*dy+(z-A[2])*dz)/(dx*dx+dy*dy+dz*dz)));
    if(Math.hypot(x-A[0]-u*dx,y-A[1]-u*dy,z-A[2]-u*dz)<(n%2?foreR:armR))return true}return false};
  // Nor is hair: long hair hangs where a cape hangs. Its colour is learnt from the crown of the head,
  // and what looks more like that than like the cape, around the neck and upper back, stays hair.
  const head=joint('Head'),everyT=Array.from({length:nT},(_,t)=>t);
  // A colour model of something that is surely not cape (the crown's hair, the creature on its perch),
  // used in a zone around it, and dropped when the cape below that zone has the same colours.
  // The creature is found by spreading from its sure part over touching triangles of its colours, so its
  // tail across the shoulders follows; when the cape shares its colours the spread stays close to it.
  const unlike=(sure,zone,floor,by,near,force)=>{if(!legs.length)return ()=>false;const model=histogram(everyT,lab,area,sure),own=[];for(let t=0;t<nT;t++)if(sure(t))own.push(model(t));
    if(own.length<50)return ()=>false;const limit=Float32Array.from(own).sort()[Math.floor(own.length*.5)]+by,like=t=>model(t)<limit;
    let cape=0,same=0;for(let t=0;t<nT;t++)if(prior[t]===0&&cx[t*3+1]<floor){cape+=area[t];if(like(t))same+=area[t]}
    let ok=zone;if((!cape||same/cape>.2)&&!force){report.push('cape coloured like hair or creature');if(!near)return ()=>false;
      let n=0,mx=0,my=0,mz=0;for(let t=0;t<nT;t++)if(sure(t)){n++;mx+=cx[t*3];my+=cx[t*3+1];mz+=cx[t*3+2]}mx/=n;my/=n;mz/=n;
      ok=t=>cx[t*3+1]>floor+.06*height&&Math.hypot(cx[t*3]-mx,cx[t*3+1]-my,cx[t*3+2]-mz)<near*height}
    if(!near)return t=>zone(t)&&like(t);
    const got=new Uint8Array(nT),queue=[];for(let t=0;t<nT;t++)if(sure(t)){got[t]=1;queue.push(t)}
    while(queue.length){const t=queue.pop();for(let k=0;k<3;k++){const o=nb[t*3+k];if(o>=0&&!got[o]&&ok(o)&&like(o)){got[o]=1;queue.push(o)}}}
    return t=>got[t]===1};
  const hairZone=head[1]-(note.hair??.3)*height,petZone=perch-(note.petLow??.11)*height;
  const hairy=unlike(t=>bone[t]==='Head'&&cx[t*3+1]>head[1]+.1*height&&cx[t*3]<head[0]+.02*height,t=>cx[t*3+1]>hairZone&&Math.abs(cx[t*3+2]-head[2])<.2*height,hairZone,note.hairBy??1.2,note.hairForce?1:undefined,note.hairForce);
  const petty=unlike(t=>onPerch(t)&&bone[t]!=='Head',t=>cx[t*3+1]>petZone,petZone,note.petBy??.6,note.petNear??.13);
  const onHair=t=>!note.noHair&&hairy(t)||!note.noPet&&petty(t);
  // Nor the middle of the chest: a mantle closes there, and hiding it would open the chest, which has no
  // skin under it. The leaf collar covers the shoulders, not the breastbone.
  const chestX=(note.chest??.03)*height,chestZ=(note.chestWide??.07)*height;
  const onChest=t=>legs.length>0&&cx[t*3+1]<neck[1]&&cx[t*3]>spine[0]+chestX&&Math.abs(cx[t*3+2]-spine[2])<chestZ;
  const capeTop=note.top===undefined?Infinity:joint('L_Upperarm')[1]+note.top*height;
  const capeHem=(note.hem??0)*height;
  // Nor the coat, when the cape has a colour of its own (hint `coat`, a margin): the coat's colours are
  // learnt from the front of the body, the cape's from straight behind the back, and what looks more
  // like the coat stays coat, so a wide skirt is not taken for cape where it comes round the side.
  // Straight behind the back (within `coatFrom` radians) nothing is coat, whatever its colour.
  let onCoat=()=>false;
  if(note.coat!==undefined&&legs.length){const top=joint('L_Upperarm')[1],fore=t=>cx[t*3]>spine[0]+.02*height&&cx[t*3+1]>.3*height&&cx[t*3+1]<top&&Math.abs(cx[t*3+2]-spine[2])<.12*height&&!onArm(t),
      aft=t=>cx[t*3]<spine[0]-.05*height&&cx[t*3+1]>.15*height&&cx[t*3+1]<top&&Math.abs(Math.atan2(cx[t*3+2]-spine[2],spine[0]-cx[t*3]))<.6;
    const coatM=histogram(everyT,lab,area,fore),capeM=histogram(everyT,lab,area,aft),by=+note.coat||0;const from=note.coatFrom??.8;onCoat=t=>Math.abs(Math.atan2(cx[t*3+2]-spine[2],spine[0]-cx[t*3]))>from&&coatM(t)<capeM(t)-by;
    let n=0;for(let t=0;t<nT;t++)if(onCoat(t))n++;report.push(`${n} triangles coloured like the coat`)}
  const behind=t=>cx[t*3+1]<capeTop&&cx[t*3+1]>capeHem&&!onLeg(t)&&!onPerch(t)&&!onArm(t)&&!onHair(t)&&!onChest(t)&&!onCoat(t)&&(cx[t*3+1]>shoulder||Math.abs(Math.atan2(cx[t*3+2]-spine[2],spine[0]-cx[t*3]))<(cx[t*3+1]<low[0]*height?low[1]:wrap));
  // A cuff sits on the arm. Where the previous file's cuff took cloth hanging beside the wrist, a
  // hero's notes give the cuff's width and that cloth goes back to the cape.
  if(note.cuffWidth){const arms=['L','R'].map(s=>[joint(s+'_Forearm'),joint(s+'_Hand')]);let back=0;
    for(let t=0;t<nT;t++){if(prior[t]!==1)continue;let d=Infinity;
      for(const [A,B] of arms){const dx=B[0]-A[0],dy=B[1]-A[1],dz=B[2]-A[2],u=Math.max(0,Math.min(1.4,((cx[t*3]-A[0])*dx+(cx[t*3+1]-A[1])*dy+(cx[t*3+2]-A[2])*dz)/(dx*dx+dy*dy+dz*dz)));d=Math.min(d,Math.hypot(cx[t*3]-A[0]-u*dx,cx[t*3+1]-A[1]-u*dy,cx[t*3+2]-A[2]-u*dz))}
      if(d>note.cuffWidth*height){prior[t]=0;back+=area[t]}}
    if(back)report.push('cuff cloth back to the cape')}
  // The hand itself is never cape (hidden, it would leave a stump), whatever cloth Tripo's skin ties to it.
  const palms=['L_Hand','R_Hand','L_Mid1','R_Mid1'].map(joint),near=t=>palms.some((p,i)=>Math.hypot(cx[t*3]-p[0],cx[t*3+1]-p[1],cx[t*3+2]-p[2])<(i<2?.035:.05)*height);
  // ...but cape cloth that merely hangs by the hand stays cape: it is told from skin and cuff by its colour.
  const cloth0=histogram(Array.from({length:nT},(_,t)=>t),lab,area,t=>prior[t]===0),typical=(()=>{const o=[];for(let t=0;t<nT;t++)if(prior[t]===0)o.push(cloth0(t));return o.length?Float32Array.from(o).sort()[Math.floor(o.length*.5)]:0})();
  const hand=t=>near(t)&&cloth0(t)>typical+(note.handBy??1);
  for(let t=0;t<nT;t++)if(prior[t]===0&&(!behind(t)||hand(t)))prior[t]=-1;
  // "outer": grow only along the outermost cloth behind the body, never into what lies under it
  const cell=t=>{const dx=cx[t*3]-spine[0],dz=cx[t*3+2]-spine[2];return [Math.floor(cx[t*3+1]/height*100)*128+Math.floor((Math.atan2(dz,-dx)+Math.PI)/(2*Math.PI)*127),Math.hypot(dx,dz)]};
  const far=new Map();if(note.outer)for(let t=0;t<nT;t++){const [c,r]=cell(t);if(r>(far.get(c)??0))far.set(c,r)}
  const outer=t=>{if(!note.outer)return true;const [c,r]=cell(t);return r>far.get(c)-note.outer*height};
  // (new outfits) and in the cut too: what lies under the cape, coat skirt or trousers, is not cape
  const shell=t=>own||cx[t*3+1]>shoulder||outer(t);
  // Cloth of the cape's own colour that continues from it belongs to it: a hood's front rim by
  // default, more where a hero's notes say so.
  {
    const all=Array.from({length:nT},(_,t)=>t),cost=histogram(all,lab,area,t=>prior[t]===0),own=[];
    for(let t=0;t<nT;t++)if(prior[t]===0)own.push(cost(t));
    const limit=Float32Array.from(own).sort()[Math.floor(own.length*.5)]+(note.growBy??1.2),bones=new RegExp(note.grow??'^(Head|NeckTwist0\\d)$');
    if(process.env.PROBE){const [y0,y1]=process.env.PROBE.split(',').map(Number),bins={};for(let t=0;t<nT;t++){const y=cx[t*3+1]/height;if(y<y0||y>y1||prior[t]!==-1)continue;const x=(cx[t*3]-spine[0])/height;if(x>-.04)continue;
      const k=(Math.round(x*50)/50).toFixed(2)+' '+(Math.round(cx[t*3+2]/height*10)/10).toFixed(1)+' '+bone[t];(bins[k]??=[0,0,0]);bins[k][0]+=area[t];bins[k][1]+=cost(t)*area[t];bins[k][2]+=behind(t)?area[t]:0}
      for(const [k,v] of Object.entries(bins).sort())if(v[0]>2e-5*height*height)console.log(k,(v[0]/height/height*1e3).toFixed(2),'cost',(v[1]/v[0]).toFixed(1),'behind',(v[2]/v[0]).toFixed(1))}
    const cloth=note.bones?.cape?new RegExp(note.bones.cape):region.cape;
    const stack=[];for(let t=0;t<nT;t++)if(prior[t]===0)stack.push(t);
    let grown=0;var grew=new Uint8Array(nT);
    while(stack.length){const t=stack.pop();for(let k=0;k<3;k++){const u=nb[t*3+k];
      if(u>=0&&prior[u]===-1&&behind(u)&&cloth.test(bone[u])&&bones.test(bone[u])&&outer(u)&&!hand(u)&&cost(u)<limit){prior[u]=0;grew[u]=1;grown+=area[u];stack.push(u)}}}
    if(grown)report.push('cape grew');
    if(process.env.GROW){const why={behind:0,bone:0,outer:0,hand:0,cost:0},bn={};for(let t=0;t<nT;t++)if(prior[t]===0)for(let k=0;k<3;k++){const u=nb[t*3+k];if(u<0||prior[u]!==-1)continue;
      const w=!behind(u)?'behind':!(cloth.test(bone[u])&&bones.test(bone[u]))?'bone':!outer(u)?'outer':hand(u)?'hand':'cost';why[w]+=nbLen[t*3+k]/height;if(w==='bone')bn[bone[u]]=(bn[bone[u]]||0)+1}
      console.log('frontier',JSON.stringify(why),JSON.stringify(bn),'limit',limit)}
  }
  // A new outfit whose borrowed hero has next to no bracer or belt (some realm outfits wear none)
  // starts those from the skeleton instead: the lower forearm, and a band at the waist.
  if(!own){const total=area.reduce((x,y)=>x+y),has=s=>{let a=0;for(let t=0;t<nT;t++)if(prior[t]===s)a+=area[t];return a/total};
    // the foot itself is always boot, whatever colour its heel is
    for(let t=0;t<nT;t++)if((prior[t]===-1||prior[t]===0&&grew[t])&&/^[LR]_(Foot|ToeBase)$/.test(bone[t]))prior[t]=3;
    if(has(1)<(note.seed?.cuffs??.02)){const arms=['L','R'].map(s=>[joint(s+'_Forearm'),joint(s+'_Hand')]);
      for(let t=0;t<nT;t++){if(prior[t]!==-1&&prior[t]!==1||!region.cuffs.test(bone[t]))continue;
        for(const [A,B] of arms){const dx=B[0]-A[0],dy=B[1]-A[1],dz=B[2]-A[2],u=((cx[t*3]-A[0])*dx+(cx[t*3+1]-A[1])*dy+(cx[t*3+2]-A[2])*dz)/(dx*dx+dy*dy+dz*dz);
          if(u>.3&&u<.92&&Math.hypot(cx[t*3]-A[0]-u*dx,cx[t*3+1]-A[1]-u*dy,cx[t*3+2]-A[2]-u*dz)<.05*height)prior[t]=1}}
      report.push('cuffs from the skeleton')}
    // The belt is looked for, not borrowed: the ring round the waist whose colour stands out most from
    // the cloth just above and just below it. Another hero's belt height does not carry over.
    {const w=joint('Waist')[1],step=.005*height,y0=w-.13*height,n=Math.ceil(.17*height/step),bins=Array.from({length:n},()=>[0,0,0,0]);
      const torso=t=>/^(Hip|Pelvis|Waist|Spine0[12])$/.test(bone[t])&&cx[t*3]>spine[0]-.02*height&&!onArm(t)&&prior[t]!==0;
      for(let t=0;t<nT;t++){if(!torso(t))continue;const b=Math.floor((cx[t*3+1]-y0)/step);if(b<0||b>=n)continue;const B=bins[b],a=area[t];B[0]+=a;B[1]+=lab[t*3]*a;B[2]+=lab[t*3+1]*a;B[3]+=lab[t*3+2]*a}
      const mean=(a,b)=>{const m=[0,0,0,0];for(let k=Math.max(0,a);k<Math.min(n,b);k++)for(let c=0;c<4;c++)m[c]+=bins[k][c];return m[0]?[m[1]/m[0],m[2]/m[0],m[3]/m[0]]:null},far=(p,q)=>p&&q?Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2]):0;
      let best=0,at=-1;for(let c=6;c<n-6;c++){const band=mean(c-2,c+3),up=mean(c+4,c+9),down=mean(c-8,c-3),sc=Math.min(far(band,up),far(band,down));if(sc>best){best=sc;at=c}}
      const y=note.beltAt!==undefined?note.beltAt*height:best>(note.beltBy??.03)?y0+(at+.5)*step:null;
      if(y!==null){const half=(note.beltHalf??.016)*height;for(let t=0;t<nT;t++){if(prior[t]===2)prior[t]=-1;if(prior[t]===-1&&Math.abs(cx[t*3+1]-y)<half&&torso(t))prior[t]=2}
        report.push('belt found at '+(y/height).toFixed(3)+' ('+best.toFixed(2)+')')}
      else if(has(2)<(note.seed?.belt??.012)){const half=.022*height;
      for(let t=0;t<nT;t++)if(prior[t]===-1&&Math.abs(cx[t*3+1]-w)<half&&/^(Hip|Pelvis|Waist|Spine01)$/.test(bone[t])&&cx[t*3]>spine[0]-.02*height)prior[t]=2;
      report.push('belt from the skeleton')}}}
  const label=Int8Array.from(prior);
  // hand corrections before the cut: {slot, at:[x,y,z] (share of height), r, set:true|false}
  const pinned=new Int8Array(nT); // 1: must be this slot, -1..: must not
  const pins=(note.pins??[]).map(p=>({...p,slot:SLOTS.indexOf(p.slot)}));
  const colour=(t,u)=>(lab[t*3]-lab[u*3])**2+(lab[t*3+1]-lab[u*3+1])**2+(lab[t*3+2]-lab[u*3+2])**2;
  for(const name of note.order??['boots','belt','cuffs','cape']){
    const s=SLOTS.indexOf(name),D=(note.reach?.[name]??reach[name])*height,allowed=note.bones?.[name]?new RegExp(note.bones[name]):region[name];
    const seeds=new Grid(D);let before=0;
    for(let t=0;t<nT;t++)if(prior[t]===s){seeds.add(cx[t*3],cx[t*3+1],cx[t*3+2],0);before+=area[t]}
    const must=new Int8Array(nT);
    for(const p of pins)if(p.slot===s)for(let t=0;t<nT;t++)if(Math.hypot(cx[t*3]-p.at[0]*height,cx[t*3+1]-p.at[1]*height,cx[t*3+2]-p.at[2]*height)<p.r*height)must[t]=p.set===false?-1:1;
    const roi=[],at=new Int32Array(nT).fill(-1);
    for(let t=0;t<nT;t++){
      const free=label[t]===s||label[t]===-1||(name==='cape'?false:label[t]===0&&(prior[t]!==0||!own&&grew[t]===1)); // earlier garments keep what they won
      if(must[t]===1||(free||label[t]===-1)&&allowed.test(bone[t])&&(name!=='cape'||behind(t)&&!hand(t)&&shell(t))&&must[t]!==-1&&seeds.near(cx[t*3],cx[t*3+1],cx[t*3+2])){at[t]=roi.length;roi.push(t)}
    }
    if(!roi.length){report.push(name+' none');continue}
    let sigma=0,count=0,mean=0;
    for(const t of roi)for(let k=0;k<3;k++){const u=nb[t*3+k];if(u>=0&&at[u]>=0){sigma+=colour(t,u);mean+=nbLen[t*3+k];count++}}
    sigma=sigma/Math.max(1,count)+1e-6;mean=mean/Math.max(1,count)+1e-9;
    const inside=new Uint8Array(nT);for(const t of roi)inside[t]=prior[t]===s?1:0;
    const gamma=note.smooth?.[name]??3,beta=note.trust?.[name]??trust[name];
    for(let round=0;round<3;round++){
      const fg=histogram(roi,lab,area,t=>inside[t]===1),bg=histogram(roi,lab,area,t=>inside[t]===0);
      const g=new Flow(roi.length+2,roi.length*5),src=roi.length,sink=roi.length+1;
      for(const t of roi){
        let cf=fg(t),cb=bg(t);const d=Math.max(-5,Math.min(5,cf-cb));cf=Math.max(0,d);cb=Math.max(0,-d);
        if(prior[t]===s)cb+=beta;else cf+=beta;
        if(must[t]===1)cb+=1e6;
        for(let k=0;k<3;k++){const u=nb[t*3+k];if(u<0)continue;
          const w=gamma*(nbLen[t*3+k]/mean)*(.04+Math.exp(-colour(t,u)/(2*sigma)));
          if(at[u]<0)cf+=label[u]===s?0:w;else if(at[u]>at[t])g.edge(at[t],at[u],w,w)}
        g.edge(src,at[t],cb);g.edge(at[t],sink,cf);
      }
      const level=g.run(src,sink);
      for(const t of roi)inside[t]=level[at[t]]>=0?1:0;
    }
    // keep only pieces of real size, and close pinholes
    const seen=new Int32Array(nT).fill(-1),sizes=[];
    for(const t0 of roi){if(seen[t0]>=0)continue;const id=sizes.length,v=inside[t0];let a=0,open=false;const stack=[t0];seen[t0]=id;
      while(stack.length){const t=stack.pop();a+=area[t];for(let k=0;k<3;k++){const u=nb[t*3+k];if(u>=0&&at[u]<0&&label[u]!==s)open=true;if(u>=0&&at[u]>=0&&seen[u]<0&&inside[u]===v){seen[u]=id;stack.push(u)}}}
      sizes.push([v,a,open])}
    let after=0;for(const [v,a] of sizes)if(v)after+=a;
    if(process.env.HOLES===name){const sum=sizes.map(()=>[0,0,0,0]);for(const t of roi){const q=sum[seen[t]];q[0]+=cx[t*3]*area[t];q[1]+=cx[t*3+1]*area[t];q[2]+=cx[t*3+2]*area[t];q[3]+=area[t]}
      sizes.forEach(([v,a,open],i)=>{if(a>.002*after)console.log(v?'in ':'out',(a/after).toFixed(3),open?'open':'closed',sum[i].slice(0,3).map(x=>(x/sum[i][3]/height).toFixed(3)).join(','))})}
    const small=(note.keep?.[name]??.04)*after,hole=.004*after;
    // an island of other cloth wholly inside a garment belongs to it
    for(const t of roi){const [v,a,open]=sizes[seen[t]];if(v&&a<small&&must[t]!==1)inside[t]=0;else if(!v&&(a<hole||!open&&a<.1*after)&&must[t]!==-1)inside[t]=1}
    after=0;for(const t of roi)if(inside[t])after+=area[t];
    const ratio=after/(before||1);
    // a belt found by its own ring is taken whole: strap and buckle differ in colour, and a colour cut keeps only one
    if(name==='belt'&&report.some(r=>r.startsWith('belt found'))||note.whole?.includes(name)){report.push(name+' whole');for(const t of roi)inside[t]=prior[t]===s&&(name!=='cape'||behind(t)&&!hand(t)&&shell(t))?1:0}
    else if(!(ratio>.3&&ratio<1.7)&&!note.accept?.includes(name)){report.push(`${name} kept (${ratio.toFixed(2)})`);for(const t of roi)inside[t]=prior[t]===s?1:0}
    else report.push(`${name} ${ratio.toFixed(2)}`);
    for(const t of roi){if(inside[t])label[t]=s;else if(label[t]===s)label[t]=-1}
    for(let t=0;t<nT;t++)if(label[t]===s&&at[t]<0)label[t]=-1;
  }
  // Mend (a hint): small islands the cape encloses, scraps of trim or lining that were left out,
  // join it, so they turn with it and hide with it.
  if(note.mend){let capeArea=0;for(let t=0;t<nT;t++)if(label[t]===0)capeArea+=area[t];const seen=new Uint8Array(nT);let mended=0;
    for(let t0=0;t0<nT;t0++){if(seen[t0]||label[t0]===0)continue;const comp=[t0];seen[t0]=1;let a=0,ok=true;
      for(let i=0;i<comp.length;i++){const t=comp[i];a+=area[t];if(label[t]!==-1||!behind(t)||hand(t))ok=false;
        for(let k=0;k<3;k++){const u=nb[t*3+k];if(u>=0&&!seen[u]&&label[u]!==0){seen[u]=1;comp.push(u)}}}
      if(ok&&a<note.mend*capeArea){for(const t of comp)label[t]=0;mended+=comp.length}}
    if(mended)report.push(mended+' cape scraps mended')}
  if(process.env.WHY){const why={};for(let t=0;t<nT;t++){const x=(cx[t*3]-spine[0])/height,y=cx[t*3+1]/height,z=Math.abs(cx[t*3+2]-spine[2])/height;if(x>-.03||z>.12||y<.5||cx[t*3+1]>joint('L_Upperarm')[1])continue;
      const k=label[t]===0?'cape':label[t]>0?'other garment '+SLOTS[label[t]]:onLeg(t)?'leg':onPerch(t)?'perch':onArm(t)?'arm':!note.noHair&&hairy(t)?'hair':!note.noPet&&petty(t)?'pet':onChest(t)?'chest':!behind(t)?'wrap/top/hem':hand(t)?'hand':!shell(t)?'outer':prior[t]!==0?'never reached ('+bone[t]+')':'lost later';why[k]=(why[k]||0)+area[t]/height/height*1e4}
    console.log('WHY',JSON.stringify(Object.fromEntries(Object.entries(why).map(([k,v])=>[k,+v.toFixed(1)]))))}
  if(process.env.NEARHAND){const H=joint('L_Hand'),bins={};console.log('L_Hand',H.map(x=>(x/height).toFixed(3)).join(','),'typical',typical.toFixed(2));
    for(let t=0;t<nT;t++){const d=Math.hypot(cx[t*3]-H[0],cx[t*3+1]-H[1],cx[t*3+2]-H[2])/height;if(d>.12)continue;
      const k=[SLOTS[label[t]]??'none',bone[t],cloth0(t)<typical+1?'clothlike':'other',behind(t)?'behind':'front',near(t)?'near':'far'].join(' ');bins[k]=(bins[k]||0)+area[t]/height/height*1e4}
    for(const [k,v] of Object.entries(bins).sort((a,b)=>b[1]-a[1]).slice(0,25))console.log(v.toFixed(2),k)}
  // per-vertex share of each garment, shared across texture seams and smoothed once
  let share=new Float32Array(nW*4),weight=new Float32Array(nW);
  for(let t=0;t<nT;t++)for(let k=0;k<3;k++){const w=weld[idx[t*3+k]];weight[w]+=area[t];if(label[t]>=0)share[w*4+label[t]]+=area[t]}
  for(let w=0;w<nW;w++)for(let c=0;c<4;c++)share[w*4+c]/=weight[w]||1;
  for(let pass=0;pass<2;pass++){const sum=Float32Array.from(share),n=new Float32Array(nW).fill(1);
    for(const key of edges.keys()){const a=Math.floor(key/nW),b=key%nW;for(let c=0;c<4;c++){sum[a*4+c]+=share[b*4+c];sum[b*4+c]+=share[a*4+c]}n[a]++;n[b]++}
    for(let w=0;w<nW;w++)for(let c=0;c<4;c++)sum[w*4+c]/=n[w];share=sum}
  // A cape never follows the hands: where Tripo's skin tied cape cloth to a hand (it then
  // shoots out sideways in the bow), that share of the weight goes to the spine instead.
  {
    const loose=new RegExp(note.capeOff??'^$'),to=joints.indexOf('Spine01');let moved=0;
    for(let i=0;i<nV;i++){
      if(share[weld[i]*4]<.5)continue;J.getElement(i,e4);W.getElement(i,w4);let take=0;
      for(let k=0;k<4;k++)if(w4[k]>0&&loose.test(joints[e4[k]])){take+=w4[k];w4[k]=0}
      if(!take)continue;moved++;
      let slot=e4.findIndex((j,k)=>j===to&&w4[k]>0);if(slot<0)slot=w4.indexOf(0);
      e4[slot]=to;w4[slot]+=take;J.setElement(i,e4);W.setElement(i,w4);
    }
    if(moved)report.push(`${moved} cape points off the hands`);
  }
  // Rig repair: Tripo's skin ties cloth that merely hung near a hand in the rest pose (coat hems,
  // cape linings) to the hand or forearm, and it then tears out sideways when the arms move.
  // Only what really sits on the hand or along the forearm keeps those weights.
  if(note.rig!==false){
    const seg=(i,a,b)=>{const px=P[i*3]-a[0],py=P[i*3+1]-a[1],pz=P[i*3+2]-a[2],dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],u=Math.max(0,Math.min(1,(px*dx+py*dy+pz*dz)/(dx*dx+dy*dy+dz*dz+1e-12)));return Math.hypot(px-u*dx,py-u*dy,pz-u*dz)};
    const arms=['L','R'].map(s=>[joint(s+'_Forearm'),joint(s+'_Hand'),joint(s+'_Mid1')]),isHand=/^[LR]_(Hand|Index\d|Mid\d|Pinky\d|Ring\d|Thumb\d)$/,isFore=/^[LR]_(Forearm|ForearmTwist0\d|ElbowShareBone)$/;
    const low=joints.indexOf('Pelvis'),high=joints.indexOf('Spine01'),split=joint('Spine01')[1];let fixed=0;
    for(let i=0;i<nV;i++){
      const dHand=Math.min(...arms.map(([,h,m])=>Math.min(seg(i,h,m),Math.hypot(P[i*3]-m[0],P[i*3+1]-m[1],P[i*3+2]-m[2])-.02*height))),dFore=Math.min(...arms.map(([f,h])=>seg(i,f,h)));
      if(dHand<.08*height)continue;
      J.getElement(i,e4);W.getElement(i,w4);let take=0,left=0;
      for(let k=0;k<4;k++){if(w4[k]<=0)continue;const n=joints[e4[k]];if(isHand.test(n)||dFore>.09*height&&isFore.test(n)){take+=w4[k];w4[k]=0}else left+=w4[k]}
      if(take<.02)continue;fixed++;
      if(left>.05)for(let k=0;k<4;k++)w4[k]/=left;
      else{const to=P[i*3+1]<split?low:high;for(let k=0;k<4;k++)w4[k]=0;e4[0]=to;w4[0]=1}
      J.setElement(i,e4);W.setElement(i,w4);
    }
    if(fixed)report.push(`${fixed} points freed from the hands`);
  }
  // Calm cape (a hint): Tripo's skin sometimes ties neighbouring cape points to different limbs, and the
  // cape, and the Leaf Cloak that borrows its skin, then tears in the bow. The cape is hung from the
  // spine instead: each point follows the two spine joints it lies between.
  if(note.calm){const chain=['Pelvis','Waist','Spine01','Spine02','Spine03'].filter(n=>joints.includes(n)).map(n=>[joints.indexOf(n),joint(n)[1]]).sort((a,b)=>a[1]-b[1]);let calmed=0;
    for(let i=0;i<nV;i++){if(share[weld[i]*4]<.5)continue;const y=P[i*3+1];let k=0;while(k<chain.length-2&&y>chain[k+1][1])k++;
      const [a,ya]=chain[k],[b,yb]=chain[k+1],u=Math.max(0,Math.min(1,(y-ya)/(yb-ya||1)));J.setElement(i,[a,b,0,0]);W.setElement(i,[1-u,u,0,0]);calmed++}
    report.push(calmed+' cape points hung from the spine')}
  // simplify the whole figure once; borders between garments are part of the error measure
  const attrs=new Float32Array(nV*6);
  for(let i=0;i<nV;i++){for(let c=0;c<4;c++)attrs[i*6+c]=share[weld[i]*4+c];uv.getElement(i,e2);attrs[i*6+4]=e2[0];attrs[i*6+5]=e2[1]}
  const local=new Float32Array(nV*3),pv=[];for(let i=0;i<nV;i++){prim.getAttribute('POSITION').getElement(i,pv);local.set(pv,i*3)}
  const [kept]=MeshoptSimplifier.simplifyWithAttributes(new Uint32Array(idx),local,3,attrs,6,[.6,.6,.6,.6,.25,.25],null,Math.floor(Math.min(nT,TARGET)*3/3)*3,.02,[]);
  const remap=new Int32Array(nV).fill(-1);let n=0;const out=new Uint32Array(kept.length);
  for(let i=0;i<kept.length;i++){if(remap[kept[i]]<0)remap[kept[i]]=n++;out[i]=remap[kept[i]]}
  const buffer=root.listBuffers()[0];
  for(const semantic of prim.listSemantics()){
    const src=prim.getAttribute(semantic),size=src.getElementSize(),array=new (src.getArray().constructor)(n*size),e=[];
    for(let i=0;i<nV;i++)if(remap[i]>=0){src.getElement(i,e);for(let k=0;k<size;k++)array[remap[i]*size+k]=src.getNormalized()?src.getArray()[i*size+k]:e[k]}
    prim.setAttribute(semantic,doc.createAccessor(src.getName()).setType(src.getType()).setArray(array).setNormalized(src.getNormalized()).setBuffer(buffer));src.dispose();
  }
  const slots=new Uint8Array(n*4);
  for(let i=0;i<nV;i++)if(remap[i]>=0)for(let c=0;c<4;c++)slots[remap[i]*4+c]=Math.round(255*Math.min(1,share[weld[i]*4+c]));
  prim.setAttribute('_SLOTS',doc.createAccessor('slots').setType('VEC4').setArray(slots).setNormalized(true).setBuffer(buffer));
  const old_indices=prim.getIndices();prim.setIndices(doc.createAccessor('indices').setType('SCALAR').setArray(out).setBuffer(buffer));old_indices.dispose();
  node.setName('hero');node.getMesh().setName('hero');
  for(const texture of root.listTextures()){
    const image=await sharp(Buffer.from(texture.getImage())).resize(2048,2048,{kernel:'lanczos3'}).jpeg({quality:84,mozjpeg:true}).toBuffer();
    texture.setImage(image).setMimeType('image/jpeg');
  }
  await io.write(home+key+'.glb',doc);
  console.log(key,`${nT} -> ${out.length/3} triangles,`,report.join(', '));
}

// node tools/wardrobe-slots.mjs <srcDir> --previous=<dir>/ --new: every hero-<key>.glb in srcDir is a new outfit
if(flags.includes('--new')){
  for(const file of readdirSync(srcDir).filter(f=>/^hero-.+\.glb$/.test(f))){const key=file.slice(0,-4);
    if(only.length&&!only.some(o=>key.includes(o)))continue;
    try{await build(key,srcDir+'/'+file)}catch(e){console.log(key,'FAILED',e.message)}}
  process.exit(0);
}
// Which export is which hero: the one whose surface lies on the previous file's surface.
const keys=readdirSync(previous).filter(f=>/^hero-.+\.glb$/.test(f)).map(f=>f.slice(0,-4));
const mapFile=srcDir+'/heroes.json';
let map=existsSync(mapFile)?JSON.parse(readFileSync(mapFile,'utf8')):null;
if(!map){
  map={};const files=readdirSync(srcDir).filter(f=>f.endsWith('.glb')),olds={};
  for(const key of keys)olds[key]=(await readPrevious(key)).verts;
  for(const file of files){
    const {P}=await readRaw(srcDir+'/'+file);let best=0,who;
    for(const key of keys){let hit=0,n=0;for(let i=0;i<P.length;i+=3*Math.ceil(P.length/1500)){n++;if(olds[key].near(P[i],P[i+1],P[i+2]))hit++}
      if(hit/n>best){best=hit/n;who=key}}
    console.log(file.slice(0,36),'->',who,best.toFixed(2));
    if(best>.6&&!(map[who]?.[1]>best))map[who]=[file,best];
  }
  for(const key in map)map[key]=map[key][0];
  writeFileSync(mapFile,JSON.stringify(map,null,1));
}
for(const key of keys){
  if(only.length&&!only.some(o=>key.includes(o)))continue;
  if(!map[key]){console.log(key,'has no Tripo export in',srcDir);continue}
  await build(key,srcDir+'/'+map[key]);
}
