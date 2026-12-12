// Display only. Geometry, skeleton, motion and materials come from Tripo Studio exports.
import {heroCrest} from './wardrobe-finish.mjs';
import {Box3, Raycaster, Vector3, Vector4, Matrix4, Quaternion, Mesh, SkinnedMesh, BufferGeometry, Uint16BufferAttribute, WebGLRenderer, HemisphereLight, DirectionalLight, Scene, OrthographicCamera, PMREMGenerator, AnimationMixer, LoopOnce, Group, Float32BufferAttribute} from 'three';
import {RoomEnvironment} from '../../showcase/vendor/three/addons/environments/RoomEnvironment.js';
import {GLTFLoader} from '../../showcase/vendor/three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from '../../showcase/vendor/three/addons/libs/meshopt_decoder.module.js';

function release(model) {
  const resources=new Set();
  model?.traverse(node=>{
    if(node.geometry)resources.add(node.geometry);
    for(const material of [node.material,node.userData?.own,node.userData?.steel].flat().filter(Boolean)){
      resources.add(material);
      for(const value of Object.values(material))if(value?.isTexture)resources.add(value);
    }
  });
  for(const item of resources){item.image?.close?.();item.dispose()}
}

// A hero export is one skinned Tripo mesh with Tripo's skeleton and its recorded "idle"
// and "bow" motions. tools/wardrobe-slots.mjs adds one attribute, _slots: how much of each
// point is cape, cuffs, belt and boots. Nothing is cut out of the mesh. A piece changes by
// material (its own painted texture or polished steel, drawn as a second pass over the same
// mesh), or by a separate Tripo garment worn in its place: Leaf Cloak for the cape, Shield
// bracers for the cuffs. A garment is shaped onto this hero's own body at load and then
// moves with the skeleton, so it fits the same on every hero and in every pose.
const pieces=['cape','cuffs','belt','boots'];
const garments={leaf:'cape',shield:'cuffs'};
function steelFinish(material,env){
  const m=material.clone();
  Object.assign(m,{metalness:.78,roughness:.4,metalnessMap:null,roughnessMap:null,envMap:env,envMapIntensity:1.15});
  m.customProgramCacheKey=()=>'steel';
  m.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
      float lum=dot(diffuseColor.rgb,vec3(.299,.587,.114));
      diffuseColor.rgb=mix(vec3(.13,.15,.18),vec3(.7,.74,.8),smoothstep(.03,.7,lum));`);
  };
  return m;
}
// Draw only this pass's share of the mesh: steel pieces in the steel pass, the rest in the
// painted pass, and nothing where a worn garment has taken a piece's place.
function slotted(material,shared,steel){
  const before=material.onBeforeCompile,key=material.customProgramCacheKey?.()??'';
  material.customProgramCacheKey=()=>key+'|slots'+steel;
  material.onBeforeCompile=(shader,renderer)=>{
    before?.call(material,shader,renderer);
    Object.assign(shader.uniforms,shared);
    shader.vertexShader='attribute vec4 _slots; attribute vec3 tuck; uniform float slotTuck; varying vec4 vSlots;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n  vSlots=_slots;\n  transformed+=tuck*slotTuck;');
    shader.fragmentShader='varying vec4 vSlots; uniform vec4 slotSteel; uniform vec4 slotHide;\n'+shader.fragmentShader.replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
      vec4 slotIn=step(.5,vSlots);
      if(dot(slotIn,slotHide)>.5)discard;
      if((dot(slotIn,slotSteel)>.5)!=${steel})discard;`);
  };
  return material;
}
const world=(node,v=new Vector3())=>node.getWorldPosition(v);
// A map of radius over (height, angle) around an axis: the outer surface of a garment or a limb.
class Shell{
  constructor(rows,cols,from,to,wrap){Object.assign(this,{rows,cols,from,to,wrap});this.r=new Float32Array(rows*cols).fill(-1)}
  cell(h,angle){return [(h-this.from)/(this.to-this.from)*(this.rows-1),(angle/Math.PI+1)/2*(this.wrap?this.cols:this.cols-1)]}
  add(h,angle,radius){const [a,b]=this.cell(h,angle),i=Math.round(a),j=this.wrap?(Math.round(b)%this.cols+this.cols)%this.cols:Math.round(b);
    if(i<0||i>=this.rows||j<0||j>=this.cols)return;const k=i*this.cols+j;if(radius>this.r[k])this.r[k]=radius}
  // Fill what was not measured from its neighbours, then soften.
  finish(passes=2){
    const {rows,cols,r,wrap}=this,col=j=>wrap?(j+cols)%cols:Math.min(cols-1,Math.max(0,j));
    for(let guard=0;guard<rows+cols&&r.some(v=>v<0);guard++){const next=Float32Array.from(r);
      for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){if(r[i*cols+j]>=0)continue;let sum=0,n=0;
        for(const [a,b] of [[i,col(j-1)],[i,col(j+1)],[Math.max(0,i-1),j],[Math.min(rows-1,i+1),j]]){const v=r[a*cols+b];if(v>=0){sum+=v;n++}}
        if(n)next[i*cols+j]=sum/n}
      r.set(next)}
    for(let pass=0;pass<passes;pass++){const next=Float32Array.from(r);
      for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){let sum=0,n=0;
        for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const y=i+a;if(y<0||y>=rows)continue;const w=a||b?1:2;sum+=w*r[y*cols+col(j+b)];n+=w}
        next[i*cols+j]=sum/n}
      r.set(next)}
    return this}
  at(h,angle){const {rows,cols,r,wrap}=this;let [a,b]=this.cell(h,angle);a=Math.min(rows-1,Math.max(0,a));if(!wrap)b=Math.min(cols-1,Math.max(0,b));
    const i=Math.min(rows-2,Math.floor(a)),j=Math.floor(b),u=a-i,v=b-j,c=x=>wrap?(x%cols+cols)%cols:Math.min(cols-1,x);
    return (r[i*cols+c(j)]*(1-v)+r[i*cols+c(j+1)]*v)*(1-u)+(r[(i+1)*cols+c(j)]*(1-v)+r[(i+1)*cols+c(j+1)]*v)*u}
}
const rank=(list,q)=>list.length?Float32Array.from(list).sort()[Math.min(list.length-1,Math.floor(q*list.length))]:0;
// The first drawn mesh of a garment file, with its points in the file's own space.
function garmentMesh(scene){
  let found;scene.updateMatrixWorld(true);scene.traverse(node=>{if(node.isMesh&&!found)found=node});
  const geometry=found.geometry.clone().applyMatrix4(found.matrixWorld);
  return {geometry,material:found.material};
}

export function mount(canvas,fail){
  const compact=matchMedia('(pointer:coarse)').matches;
  // Some Android compositors drop masked WebGL layers even when readPixels is
  // valid. Present that same rendered frame on a regular transparent canvas.
  const buffer=/Android/i.test(navigator.userAgent)?document.createElement('canvas'):canvas;
  const renderer=new WebGLRenderer({canvas:buffer,alpha:true,antialias:!compact,powerPreference:'low-power'});
  const display=buffer!==canvas?canvas.getContext('2d'):null;
  const scene=new Scene(), camera=new OrthographicCamera();
  const key=new DirectionalLight(0xfff0da,2.55),rim=new DirectionalLight(0xffd797,4.35);
  key.position.set(4,4,-3);rim.position.set(-4,3,-2);
  scene.add(key,rim,new HemisphereLight(0xfffaff,0xcac1d7,1.6));
  const owner=new AbortController();
  const listen=(event,callback)=>canvas.addEventListener(event,callback,{signal:owner.signal});
  const calm=matchMedia('(prefers-reduced-motion: reduce)');
  let model,extent,source,request,disposed=false,angle=Math.PI/2,frame=0,drag=null,zoom=false;
  let clasp,pendant,pendantLoad,pin,badgePosition,badgeBone,wardrobe,hero=null,env;
  let mixer,idle,bow,clock=0,last=0;
  const worn={},pending=new Set();

  function bone(name){return hero?.bones[name]}
  const restAt=name=>new Vector3().setFromMatrixPosition(hero.rest[name]);
  // Hang a rigid garment placed in rest-pose world space on a bone, wherever that bone is now.
  function hang(item,name){
    const holder=new Group();
    new Matrix4().copy(hero.rest[name]).invert().decompose(holder.position,holder.quaternion,holder.scale);
    holder.add(item);bone(name).add(holder);
  }
  // Leaf Cloak. The hero's own cape already hangs right on this hero, so the cloak takes its
  // place exactly: both are read as a radius over height and angle around the spine, and
  // every point of the cloak is moved to where the own cape is at the same height and
  // angle, keeping the cloak's own leaves and folds on top. It then borrows the skin of the
  // nearest point of the own cape, so it sways and bows with Tripo's skeleton like the cape did.
  function fitLeaf(scene){
    const {geometry,material}=garmentMesh(scene),h=extent.y,{P,slots,mesh}=hero;
    const spine=restAt('Spine02'),xc=spine.x,zc=spine.z;
    const cape=hero.restCape,top=Math.min(cape.max.y,hero.hood?hero.hood+.025*h:Infinity),bottom=cape.min.y;
    // the own cape, below the hood
    const own=new Shell(26,56,bottom,top,true),reach=new Float32Array(26),members=[],angles=Array.from({length:26},()=>[]);
    for(let i=0;i<slots.count;i++){
      if(slots.getX(i)<.5)continue;const x=P[i*3],y=P[i*3+1],z=P[i*3+2];if(y>top+.01*h)continue;
      const a=Math.atan2(z-zc,xc-x),r=Math.hypot(x-xc,z-zc);own.add(y,a,r);members.push(i);
      angles[Math.min(25,Math.max(0,Math.round((y-bottom)/(top-bottom)*25)))].push(Math.abs(a));
    }
    own.finish(4);
    for(let i=0;i<26;i++)reach[i]=angles[i].length>8?rank(angles[i],.96):-1;
    for(let i=0;i<26;i++)if(reach[i]<0){let d=1;while(reach[i]<0&&d<26){reach[i]=reach[i-d]>0?reach[i-d]:reach[i+d]>0?reach[i+d]:-1;d++}}
    for(let pass=0;pass<2;pass++)for(let i=1;i<25;i++)reach[i]=(reach[i-1]+2*reach[i]+reach[i+1])/4;
    const span=(list,v)=>{const a=Math.min(24.999,Math.max(0,v*25)),i=Math.floor(a);return list[i]+(list[i+1]-list[i])*(a-i)};
    // the cloak as Tripo made it, turned to face the same way
    const pos=geometry.attributes.position,nrm=geometry.attributes.normal,n=pos.count;
    const box=new Box3().setFromBufferAttribute(pos),tall=box.max.y-box.min.y;
    // Tripo's cloak is a closed shell. Seen from just in front of it, its lining lies behind the
    // same angle as the cloth outside, so the two stay one sheet when it is wrapped on the hero.
    const cx=-box.min.x+.03*tall,cz=-(box.min.z+box.max.z)/2;
    const mine=new Shell(26,56,0,1,true),myAngles=Array.from({length:26},()=>[]),polar=new Float32Array(n*3);
    for(let i=0;i<n;i++){const x=-pos.getX(i),z=-pos.getZ(i),v=(pos.getY(i)-box.min.y)/tall,a=Math.atan2(z-cz,cx-x),r=Math.hypot(x-cx,z-cz);
      polar.set([v,a,r],i*3);mine.add(v,a,r);myAngles[Math.round(v*25)].push(Math.abs(a))}
    mine.finish(3);
    const myReach=myAngles.map(list=>list.length>8?rank(list,.96):-1);
    for(let i=0;i<26;i++)if(myReach[i]<0){let d=1;while(myReach[i]<0&&d<26){myReach[i]=myReach[i-d]>0?myReach[i-d]:myReach[i+d]>0?myReach[i+d]:-1;d++}}
    for(let pass=0;pass<2;pass++)for(let i=1;i<25;i++)myReach[i]=(myReach[i-1]+2*myReach[i]+myReach[i+1])/4;
    // nearest own-cape point, for the skin
    const cell=.04*h,grid=new Map(),key=(x,y,z)=>Math.floor(x/cell)*73856093^Math.floor(y/cell)*19349663^Math.floor(z/cell)*83492791;
    for(const i of members){const k=key(P[i*3],P[i*3+1],P[i*3+2]);let b=grid.get(k);if(!b)grid.set(k,b=[]);b.push(i)}
    const nearest=(x,y,z)=>{let best=Infinity,who=-1;
      for(let ring=1;ring<=4&&who<0;ring++)for(let a=-ring;a<=ring;a++)for(let b=-ring;b<=ring;b++)for(let d=-ring;d<=ring;d++){const g=grid.get(key(x+a*cell,y+b*cell,z+d*cell));if(!g)continue;
        for(const i of g){const q=(P[i*3]-x)**2+(P[i*3+1]-y)**2+(P[i*3+2]-z)**2;if(q<best){best=q;who=i}}}
      return who<0?members[0]:who};
    const scale=(top-bottom)/tall,pad=.014*h,out=new Float32Array(n*3),normals=new Float32Array(n*3),index=new Uint16Array(n*4),weight=new Float32Array(n*4);
    const skinIndex=mesh.geometry.attributes.skinIndex,skinWeight=mesh.geometry.attributes.skinWeight,B=hero.restBones,M=new Matrix4(),e=M.elements,v=new Vector3();
    const unbind=new Matrix4().copy(mesh.bindMatrix).invert();
    // the cloak goes round the arms, never through them (a wide own cape hangs past the elbows)
    const limbs=['L','R'].flatMap(s=>[[restAt(s+'_Upperarm'),restAt(s+'_Forearm'),.045*h],[restAt(s+'_Forearm'),restAt(s+'_Hand'),.052*h]]);
    const clear=p=>{for(const [A,Bq,R] of limbs){const dx=Bq.x-A.x,dy=Bq.y-A.y,dz=Bq.z-A.z,t=Math.max(0,Math.min(1,((p[0]-A.x)*dx+(p[1]-A.y)*dy+(p[2]-A.z)*dz)/(dx*dx+dy*dy+dz*dz)));
      let ox=p[0]-A.x-t*dx,oy=p[1]-A.y-t*dy,oz=p[2]-A.z-t*dz,d=Math.hypot(ox,oy,oz);if(d>=R)continue;
      if(d<1e-6){ox=-1;oy=0;oz=0;d=1}const k=(R-d)/d;p[0]+=ox*k;p[2]+=oz*k}};
    const at=[0,0,0];
    for(let i=0;i<n;i++){
      const u=polar[i*3],a0=polar[i*3+1],r0=polar[i*3+2];
      const y=bottom+u*(top-bottom),a=Math.max(-3.08,Math.min(3.08,a0*Math.min(2.6,span(reach,u)/Math.max(.2,span(myReach,u)))));
      // folds and lining keep their order but never sink through where the own cape hung
      const relief=(r0-mine.at(u,a0))*scale,r=own.at(y,a)+pad+(relief<0?-.85*pad*Math.tanh(-relief/(.85*pad)):relief);
      at[0]=xc-r*Math.cos(a);at[1]=y;at[2]=zc+r*Math.sin(a);clear(at);const x=at[0],z=at[2];
      // the normal turns with the angle it moved by
      const turn=a-a0,nx=-nrm.getX(i),nz=-nrm.getZ(i),cs=Math.cos(turn),sn=Math.sin(turn);
      normals.set([nx*cs+nz*sn,nrm.getY(i),-nx*sn+nz*cs],i*3);
      // back to Tripo's bind space through the skin of the nearest cape point
      const k=nearest(x,y,z);e.fill(0);
      for(let j=0;j<4;j++){const w=skinWeight.getComponent(k,j),b=skinIndex.getComponent(k,j);index[i*4+j]=b;weight[i*4+j]=w;for(let q=0;q<16;q++)e[q]+=w*B[b*16+q]}
      v.set(x,y,z).applyMatrix4(M.invert()).applyMatrix4(unbind);out.set([v.x,v.y,v.z],i*3);
    }
    const shaped=new BufferGeometry();shaped.setIndex(geometry.index);
    shaped.setAttribute('position',new Float32BufferAttribute(out,3));shaped.setAttribute('normal',new Float32BufferAttribute(normals,3));
    shaped.setAttribute('uv',geometry.attributes.uv);shaped.setAttribute('skinIndex',new Uint16BufferAttribute(index,4));shaped.setAttribute('skinWeight',new Float32BufferAttribute(weight,4));
    geometry.dispose();
    const item=new SkinnedMesh(shaped,material);item.frustumCulled=false;item.userData.garment='leaf';
    mesh.parent.add(item);item.bind(mesh.skeleton,mesh.bindMatrix);
    return [item];
  }
  // Shield bracers: one per forearm. The bracer is wrapped around this hero's own arm: its
  // inner face follows the sleeve all the way round, from just below the wrist end of the
  // hero's own cuff to just above it, with the gem out and forward. Armour does not bend, so
  // each bracer rides rigid on its forearm bone.
  function fitShield(scene){
    const {geometry,material}=garmentMesh(scene),h=extent.y,{P,slots,mesh}=hero,centre=hero.restCentre;
    const pos=geometry.attributes.position,nrm=geometry.attributes.normal,n=pos.count;
    const box=new Box3().setFromBufferAttribute(pos),tall=box.max.y-box.min.y,ax=(box.min.x+box.max.x)/2,az=(box.min.z+box.max.z)/2;
    const radii=[];for(let i=0;i<n;i++)radii.push(Math.hypot(pos.getX(i)-ax,pos.getZ(i)-az));
    const inner=rank(radii,.08),bones=mesh.skeleton.bones,skinIndex=mesh.geometry.attributes.skinIndex,skinWeight=mesh.geometry.attributes.skinWeight;
    return ['L','R'].map(side=>{
      const elbow=restAt(side+'_Forearm'),wrist=restAt(side+'_Hand'),axis=elbow.clone().sub(wrist).normalize(),arm=elbow.distanceTo(wrist);
      const out=Math.sign(elbow.z-centre.z)||1;
      // Native bracer: +Y towards the elbow, gem on +X.
      const face=new Vector3(.55,0,.83*out).projectOnPlane(axis).normalize(),across=face.clone().cross(axis);
      const limb=new Shell(12,20,-.1*arm,1.05*arm,true),own=new RegExp('^'+side+'_(Forearm|ForearmTwist0\\d|ElbowShareBone)$'),along=[],d=new Vector3();
      for(let i=0;i<slots.count;i++){
        let top=0,who=0;for(let j=0;j<4;j++){const w=skinWeight.getComponent(i,j);if(w>top){top=w;who=skinIndex.getComponent(i,j)}}
        const cuff=slots.getY(i)>.5;
        if(!own.test(bones[who].name)&&!(cuff&&bones[who].name.startsWith(side+'_')))continue;
        d.set(P[i*3],P[i*3+1],P[i*3+2]).sub(wrist);const t=d.dot(axis);if(t<-.1*arm||t>1.05*arm)continue;
        d.addScaledVector(axis,-t);const r=d.length();if(r>.6*arm)continue;
        limb.add(t,Math.atan2(d.dot(across),d.dot(face)),r);if(cuff)along.push(t);
      }
      limb.finish(2);
      // A sleeve's usual girth. The hero's own cuff is drawn in under the bracer as an
      // undersleeve (never cut away, so the arm stays whole), and the bracer wraps that.
      const usual=rank(Array.from(limb.r),.3),slim=.92*usual;
      let lo=.08*arm,hi=.7*arm;if(along.length>20){lo=rank(along,.03);hi=rank(along,.97)}
      lo=Math.max(-.02*arm,lo-.03*arm);hi=Math.min(.95*arm,Math.max(hi+.03*arm,lo+.5*arm));
      const tuck=mesh.geometry.attributes.tuck,B=hero.restBones,M=new Matrix4(),e=M.elements,unbind=new Matrix4().copy(mesh.bindMatrix).invert(),moved=new Vector3();
      for(let i=0;i<slots.count;i++){
        const share=slots.getY(i);if(share<.02)continue;
        d.set(P[i*3],P[i*3+1],P[i*3+2]).sub(wrist);const t=d.dot(axis);if(t<-.25*arm||t>1.2*arm)continue;
        d.addScaledVector(axis,-t);const r=d.length();if(r>.7*arm||r<=slim)continue;
        // ease in at the cuff's own edge so the sleeve never tears
        const ease=Math.min(1,share*1.6),pull=(slim/r-1)*ease;
        e.fill(0);for(let j=0;j<4;j++){const w=skinWeight.getComponent(i,j),b=skinIndex.getComponent(i,j);for(let q=0;q<16;q++)e[q]+=w*B[b*16+q]}
        M.invert();const here=new Vector3(P[i*3],P[i*3+1],P[i*3+2]).applyMatrix4(M).applyMatrix4(unbind);
        moved.set(P[i*3],P[i*3+1],P[i*3+2]).addScaledVector(d,pull).applyMatrix4(M).applyMatrix4(unbind).sub(here);
        tuck.setXYZ(i,moved.x,moved.y,moved.z);
      }
      tuck.needsUpdate=true;
      for(let i=0;i<limb.r.length;i++)limb.r[i]=Math.min(1.02*usual,Math.max(.9*usual,limb.r[i]));
      const grow=.8*usual/inner,gap=.003*h,placed=new Float32Array(n*3),normals=new Float32Array(n*3),p=new Vector3(),q=new Vector3();
      for(let i=0;i<n;i++){
        const x=pos.getX(i)-ax,z=pos.getZ(i)-az,t=lo+(pos.getY(i)-box.min.y)/tall*(hi-lo),a=Math.atan2(z,x);
        const r=limb.at(t,a)+gap+Math.max(-.5*gap,(Math.hypot(x,z)-inner)*grow);
        p.copy(wrist).addScaledVector(axis,t).addScaledVector(face,r*Math.cos(a)).addScaledVector(across,r*Math.sin(a));placed.set([p.x,p.y,p.z],i*3);
        q.set(0,0,0).addScaledVector(face,nrm.getX(i)).addScaledVector(axis,nrm.getY(i)).addScaledVector(across,nrm.getZ(i));normals.set([q.x,q.y,q.z],i*3);
      }
      const shaped=new BufferGeometry();shaped.setIndex(geometry.index);
      shaped.setAttribute('position',new Float32BufferAttribute(placed,3));shaped.setAttribute('normal',new Float32BufferAttribute(normals,3));shaped.setAttribute('uv',geometry.attributes.uv);
      const piece=new Mesh(shaped,material);piece.frustumCulled=false;piece.userData.garment='shield';
      hang(piece,side+'_Forearm');
      return piece;
    });
  }
  function showOutfit(){
    if(!hero)return;
    const steel=hero.uniforms.slotSteel.value,hide=hero.uniforms.slotHide.value;let any=false;
    pieces.forEach((slot,i)=>{
      const choice=wardrobe?.[slot]??'ruby',over=garments[choice]===slot?choice:null;
      steel.setComponent(i,choice==='silver'?1:0);any||=choice==='silver';
      // A garment worn over this piece takes its place once it is ready.
      const covered=Boolean(over&&worn[over]);
      if(slot==='cape'&&hero.hood){hide.setComponent(i,0);hero.crestCut.value=covered?hero.hood:-1e3}
      else if(slot==='cuffs'){hide.setComponent(i,0);hero.uniforms.slotTuck.value=covered?1:0}
      else hide.setComponent(i,covered?1:0);
    });
    if(any&&!hero.steelMesh){
      env??=new PMREMGenerator(renderer).fromScene(new RoomEnvironment(),.04).texture;
      const material=slotted(steelFinish(hero.source,env),hero.uniforms,true);
      heroCrest(material,hero.crest,'step(.5,_slots.x)');material.userData.crestCut=hero.crestCut;
      hero.steelMesh=new SkinnedMesh(hero.mesh.geometry,material);hero.steelMesh.frustumCulled=false;
      hero.mesh.parent.add(hero.steelMesh);hero.steelMesh.bind(hero.mesh.skeleton,hero.mesh.bindMatrix);
    }
    if(hero.steelMesh)hero.steelMesh.visible=any;
    for(const [name,slot] of Object.entries(garments)){
      const on=wardrobe?.[slot]===name;
      for(const item of worn[name]??[])item.visible=on;
      // Garments are shaped on Tripo's skeleton; an export without one keeps its own pieces.
      if(!on||worn[name]||pending.has(name)||!wardrobe?.[name]||!['Spine02','L_Forearm','R_Forearm','L_Hand','R_Hand'].every(n=>hero.rest[n]))continue;
      const {signal}=request;
      pending.add(name);canvas.dataset.dressing='true';
      load(wardrobe[name],signal).then(gltf=>{
        if(!gltf||signal.aborted)return release(gltf?.scene);
        worn[name]=(name==='leaf'?fitLeaf:fitShield)(gltf.scene);
        pending.delete(name);if(!pending.size)delete canvas.dataset.dressing;
        showOutfit();draw();
      }).catch(error=>{console.error(error);pending.delete(name);if(!signal.aborted)fail()});
    }
  }
  const front=new Vector3(-1,0,0);
  async function load(url,signal){
    const response=await fetch(url,{signal});
    if(!response.ok)throw Error('Missing Tripo export');
    const bytes=await response.arrayBuffer();
    if(signal.aborted)return;
    const gltf=await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(bytes,'');
    if(signal.aborted){release(gltf.scene);return}
    return gltf;
  }
  function fit(){
    if(!model || !pendant || !pin || !hero)return;
    const [y]=pin.place;
    const ray=new Raycaster(new Vector3(extent.length(),extent.y*y,hero.middle),front);
    model.updateMatrixWorld(true);
    // The brooch sits on the chest, under any cloak collar.
    const hits=ray.intersectObject(hero.mesh,false),hit=hits.find(h=>hero.slots.getX(h.face.a)<.5)??hits[0];
    if(!hit)return;
    const bounds=new Box3().setFromObject(pendant);
    const height=extent.y*.065;
    const scale=height/bounds.getSize(new Vector3()).y;
    const centre=bounds.getCenter(new Vector3());
    pendant.position.sub(centre).multiplyScalar(scale).add(hit.point);
    pendant.position.x+=height*.051;
    pendant.scale.multiplyScalar(scale);
    scene.add(pendant);pendant.updateMatrixWorld(true);
    // The brooch and its mark ride on the chest.
    badgeBone=bone('Spine02')??model;
    badgeBone.attach(pendant);
    badgePosition=badgeBone.worldToLocal(hit.point.clone().add(new Vector3(height*.14,-height*.165,0)));
    draw();
  }
  function fasten(){
    if(!!pin===!!clasp || !model)return;
    clasp=!!pin;
    if(!pin){
      if(pendant){pendant.removeFromParent();release(pendant);pendant=null}
      badgePosition=null;pendantLoad?.abort();draw();return;
    }
    pendantLoad=new AbortController();
    const {signal}=pendantLoad;
    load(pin.url,signal).then(gltf=>{
      if(!gltf||signal.aborted)return release(gltf?.scene);
      pendant=gltf.scene;fit();
    }).catch(()=>{if(!signal.aborted)fail()});
  }
  const moving=()=>mixer && !calm.matches && !document.hidden;
  function paint(now){
    frame=0;
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!model || disposed || !w || !h)return;
    if(mixer){
      const dt=last?Math.min(.1,(now-last)/1000):0;last=now;
      mixer.update(moving()?dt:0);clock+=dt;
    }
    const scale=Math.min(compact?1.5:2,window.devicePixelRatio,(compact?780:1400)/Math.max(w,h));
    const width=Math.round(w*scale),height=Math.round(h*scale);
    if(buffer.width!==width||buffer.height!==height){
      renderer.setSize(width,height,false);
      if(display){canvas.width=width;canvas.height=height}
    }
    // Inspect frames the head and shoulders; otherwise the whole figure.
    const half=zoom?.2*extent.y*Math.max(1,h/w*.85):.545*Math.max(extent.y, Math.hypot(extent.x,extent.z)*h/w);
    const focus=zoom?hero.face:0;
    // A full figure may stand higher (--floor, a share of the canvas height)
    // so the painted pedestal fits under the feet. The head keeps its place.
    const floor=zoom?0:Math.min(.4,Math.max(0,parseFloat(getComputedStyle(canvas).getPropertyValue('--floor'))||0));
    const bottom=floor?-(extent.y/2+floor*half)/(1-floor):-half, span=half-bottom;
    const distance=2*extent.length();
    Object.assign(camera,{left:-span/2*w/h,right:span/2*w/h,top:half,bottom,near:distance/100,far:distance*2});
    camera.position.set(distance*Math.sin(angle),focus,distance*Math.cos(angle));
    camera.lookAt(0,focus,0);camera.updateProjectionMatrix();
    renderer.render(scene,camera);
    if(!canvas.dataset.ready){
      // Check once at load, before exposing the canvas. A lost surface can
      // return a blank frame even after the WebGL context has been created.
      // A moving hero may leave the exact centre between its legs, so read the
      // middle column and row and ask only that something was drawn.
      const gl=renderer.getContext(),column=new Uint8Array(4*height),row=new Uint8Array(4*width);
      gl.readPixels(width>>1,0,1,height,gl.RGBA,gl.UNSIGNED_BYTE,column);
      gl.readPixels(0,height>>1,width,1,gl.RGBA,gl.UNSIGNED_BYTE,row);
      const drawn=list=>list.some((v,i)=>i%4===3&&v);
      if(gl.isContextLost()||!drawn(column)&&!drawn(row)){fail();return}
    }
    if(display){
      display.globalCompositeOperation='copy';
      display.drawImage(buffer,0,0);
    }
    canvas.dataset.calls=String(renderer.info.render.calls);
    if(pin){
      const facing=Math.sin(angle);
      pin.label.hidden=!badgePosition||facing<.53;
      if(!pin.label.hidden){
        const p=badgeBone.localToWorld(badgePosition.clone()).project(camera);
        const size=Math.max(12,extent.y*.077*h/span);
        Object.assign(pin.label.style,{left:(p.x+1)*w/2+'px',top:(1-p.y)*h/2+'px',fontSize:size+'px',transform:'translate(-50%,-50%) scaleX('+facing+')'});
      }
    }
    canvas.dataset.ready='true';canvas.removeAttribute('aria-busy');
    // The hero breathes and shifts its weight for as long as it is on screen.
    if(moving())draw();
  }
  function draw(){if(!frame&&!disposed)frame=requestAnimationFrame(paint)}
  function turn(by){angle=by===0?Math.PI/2:angle+by;draw()}
  const resize=new ResizeObserver(draw);resize.observe(canvas);
  listen('pointerdown',e=>{if(e.isPrimary){canvas.setPointerCapture(e.pointerId);drag=e.clientX}});
  listen('pointermove',e=>{
    if(!e.isPrimary || drag===null || e.clientX===drag)return;
    turn((drag-e.clientX)*5/canvas.clientWidth);drag=e.clientX;
  });
  listen('lostpointercapture',()=>drag=null);
  listen('keydown',e=>{
    if(['ArrowLeft','ArrowRight','Home'].includes(e.key)){
      e.preventDefault();turn(e.key==='Home'?0:e.key==='ArrowLeft'?-.3:.3);
    }
  });
  document.addEventListener('visibilitychange',()=>{last=0;draw()},{signal:owner.signal});
  calm.addEventListener('change',()=>{last=0;draw()},{signal:owner.signal});
  buffer.addEventListener('webglcontextlost',()=>{if(!disposed)fail()},{signal:owner.signal});
  function setup(gltf){
    model=gltf.scene;
    // Rigged heroes are measured in the first frame of their idle, the pose they are
    // seen in: Tripo's skin pulls hood and cape over each other away from the bind pose.
    const clips=Object.fromEntries(gltf.animations.map(clip=>[clip.name,clip]));
    if(clips.idle){
      mixer=new AnimationMixer(model);
      idle=mixer.clipAction(clips.idle).play();
      mixer.update(0);
    }
    model.updateMatrixWorld(true);
    model.traverse(node=>node.skeleton?.update());
    let bounds=new Box3().setFromObject(model);
    extent=bounds.getSize(new Vector3());
    if(bounds.isEmpty()||!Number.isFinite(extent.length())||!extent.y)throw Error('Invalid bounds');
    model.position.sub(bounds.getCenter(new Vector3()));
    model.updateMatrixWorld(true);
    model.traverse(node=>node.skeleton?.update());
    let mesh;const bones={};
    model.traverse(node=>{
      if(node.isBone)bones[node.name]=node;
      if(node.isSkinnedMesh&&node.geometry.attributes._slots&&!mesh)mesh=node;
    });
    if(!mesh)throw Error('Not a hero export');
    mesh.frustumCulled=false;
    // Every point of the hero as it stands now, in world space. Read once at load, in the
    // measured pose: garments and the cape card are fitted there and then move with the
    // skeleton, so they fit the same whatever the motion is doing.
    const slots=mesh.geometry.attributes._slots,count=slots.count,P=new Float32Array(count*3),v=new Vector3();
    const cape=new Box3(),restCuffs=[];
    for(let i=0;i<count;i++){
      mesh.getVertexPosition(i,v);mesh.localToWorld(v);P.set([v.x,v.y,v.z],i*3);
      if(slots.getX(i)>.5)cape.expandByPoint(v);
      if(slots.getY(i)>.5)restCuffs.push(v.clone());
    }
    if(cape.isEmpty())throw Error('Not a hero export');
    // The card is printed on the cloth where it hangs at rest.
    mesh.geometry.setAttribute('crestRest',new Float32BufferAttribute(P,3));
    // The Awakener star sits between the shoulder blades, also on hooded cloaks.
    const centre=cape.getCenter(new Vector3()),half=.05*extent.y;
    const high=Math.min(.08*extent.y,cape.max.y-1.6*half);
    const head=bones.Head?world(bones.Head).y:.3*extent.y;
    const rest=Object.fromEntries(Object.entries(bones).map(([name,b])=>[name,b.matrixWorld.clone()]));
    const restCentre=new Box3().setFromObject(model).getCenter(new Vector3());
    const uniforms={slotSteel:{value:new Vector4()},slotHide:{value:new Vector4()},slotTuck:{value:0}};
    mesh.geometry.setAttribute('tuck',new Float32BufferAttribute(new Float32Array(count*3),3));
    hero={mesh,slots,P,bones,rest,restBones:Float32Array.from(mesh.skeleton.boneMatrices),restCape:cape.clone(),restCuffs,restCentre,uniforms,source:mesh.material,
      middle:centre.z,face:head+.06*extent.y,crest:[centre.z,high,half*.66,half,centre.x]};
    // A hood rises above the head; under a Leaf Cloak only the hood is kept.
    const neck=bones.NeckTwist01??bones.Head;
    hero.hood=bones.Head&&neck&&cape.max.y>head?world(neck).y+.02*extent.y:null;
    mesh.material=slotted(mesh.material.clone(),uniforms,false);
    heroCrest(mesh.material,hero.crest,'step(.5,_slots.x)');hero.crestCut=mesh.material.userData.crestCut;
    if(mixer){
      if(clips.bow){
        bow=mixer.clipAction(clips.bow);bow.setLoop(LoopOnce,1);bow.clampWhenFinished=false;
        mixer.addEventListener('finished',e=>{
          if(e.action!==bow)return;
          idle.reset().play();bow.crossFadeTo(idle,.35,false);delete canvas.dataset.greeting;
        });
      }
      // Start each hero at its own place in the breath so two never move in step;
      // a still hero keeps the first frame.
      if(!calm.matches)mixer.update(Math.random()*clips.idle.duration);
      canvas.dataset.rig='tripo';
    }else delete canvas.dataset.rig;
    showOutfit();
  }
  return {
    turn,
    inspect(value){zoom=Boolean(value&&hero);draw()},
    greet(){
      if(!bow||calm.matches)return;
      canvas.dataset.greeting='true';
      bow.reset().play();idle.crossFadeTo(bow,.3,false);last=0;draw();
    },
    async update(url,attachment,clothes,portraitKey){
      if(disposed)return;
      if(pin)pin.label.hidden=true;
      pin=attachment;wardrobe=clothes;
      if(source===url){showOutfit();fasten();draw();return}
      pendantLoad?.abort();clasp=false;badgePosition=null;
      if(pendant){pendant.removeFromParent();release(pendant);pendant=null}
      for(const key in worn)delete worn[key];
      pending.clear();delete canvas.dataset.dressing;delete canvas.dataset.greeting;
      mixer?.stopAllAction();mixer=idle=bow=null;hero=null;zoom=false;
      source=url;angle=Math.PI/2;
      request?.abort();request=new AbortController();
      const {signal}=request;
      if(model){scene.remove(model);release(model);model=null}
      delete canvas.dataset.ready;
      canvas.setAttribute('aria-busy','true');
      try{
        const gltf=await load(url,signal);
        if(!gltf||signal.aborted)return release(gltf?.scene);
        setup(gltf);
        scene.add(model);last=0;paint(performance.now());if(!disposed)fasten();
      }catch{if(!signal.aborted)fail()}
    },
    dispose(){
      if(disposed)return;
      disposed=true;mixer?.stopAllAction();pendantLoad?.abort();env?.dispose();pendant?.removeFromParent();release(pendant);
      request?.abort();owner.abort();resize.disconnect();
      cancelAnimationFrame(frame);release(model);renderer.dispose();renderer.forceContextLoss();
    }
  };
}
