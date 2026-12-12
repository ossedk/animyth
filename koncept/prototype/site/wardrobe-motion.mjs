// Runtime adapter for the Tripo Mixamo rig. Bind data is transferred once by
// tools/wardrobe-bind.mjs and reused for every mix of the segmented outfits.
import {Bone,BufferAttribute,Group,Matrix4,Skeleton,SkinnedMesh,Vector3} from 'three';

export async function readBinding(url,signal){
  const res=await fetch(url,{signal});
  if(!res.ok)throw Error('Missing Tripo skin');
  const stream=res.body.pipeThrough(new DecompressionStream('gzip'));
  const bytes=new Uint8Array(await new Response(stream).arrayBuffer());
  const offset=bytes.indexOf(10)+1;
  const {bones,parts}=JSON.parse(new TextDecoder().decode(bytes.subarray(0,offset)));
  const base=new Group(),joints={},list=bones.map(([name])=>{
    const b=new Bone();b.name=name;joints[name]=b;return b;
  });
  for(const [i,[,parent,x,y,z]] of bones.entries()){
    const bone=list[i];
    bone.position.set(x,y,z);
    if(parent!==-1)bone.position.sub(new Vector3(...bones[parent].slice(2)));
    (list[parent]??base).add(bone);
  }
  base.updateMatrixWorld(true);
  const skeleton=new Skeleton(list);
  function skin(geo,name){
    const [start,count]=parts[name];
    if(geo.attributes.position.count!==count)throw Error('Unexpected Tripo skin');
    const indices=new Uint16Array(count*4),weights=new Uint8Array(count*4);
    for(let i=0;i<count;i++){
      const at=offset+start+i*8;
      for(let j=0;j<4;j++){indices[i*4+j]=bytes[at+j];weights[i*4+j]=bytes[at+j+4]}
    }
    geo.setAttribute('skinIndex',new BufferAttribute(indices,4));
    geo.setAttribute('skinWeight',new BufferAttribute(weights,4,true));
  }
  function bind(geo,material){
    const mesh=new SkinnedMesh(geo,material);
    mesh.bind(skeleton,new Matrix4());mesh.frustumCulled=false;
    return mesh;
  }
  const beat=(p,at,d)=>Math.max(0,1-((p-at)/d)**2)**2;
  function greet(p){
    // A glance to Mossum, a small bow, then a short hand-to-heart salute.
    const nod=beat(p,.45,.28),reply=beat(p,.72,.19),turn=beat(p,.21,.21);
    const hand=beat(p,.50,.40);
    joints.Spine.rotation.z=-.048*nod;
    joints.Spine1.rotation.z=-.054*nod;
    joints.Head.rotation.set(.052*turn,-.27*turn,-.15*nod+.054*reply);
    joints.LeftArm.rotation.set(.12*hand,.07*hand,.16*hand);
    joints.LeftForeArm.rotation.z=.50*hand+.09*reply;
    joints.RightForeArm.rotation.z=.09*nod;
    joints.RightArm.rotation.x=-.043*nod;
  }
  return {base,joints,skeleton,skin,bind,greet,pivots:Object.fromEntries(bones.map(([k,,...v])=>[k,new Vector3(...v)]))};
}

// Both garments are independent Tripo exports. Mount the cuff twice on the
// existing forearm bones. Scale, rotation and socket offsets are in bind space.
export function attachGarment(asset,variant,rig,root){
  const parent=(joint)=>rig?.joints[joint]??root;
  function attach(item,joint,place){
    item.userData={slot:variant==='leaf'?'cape':'cuffs',variant};
    const bone=parent(joint);
    if(rig)place.sub(rig.pivots[joint]);
    item.position.copy(place);bone.add(item);
  }
  if(variant==='leaf'){
    asset.rotation.y=Math.PI;
    asset.scale.set(.51,.62,.66);
    attach(asset,'Spine2',new Vector3(-.085,.138,0));
  }else{
    for(const side of [-1,1]){
      const cuff=side===-1?asset:asset.clone();
      cuff.scale.set(.17,.143,.172);
      cuff.rotation.set(-side*.355,-side*.19,.12,'YXZ');
      attach(cuff,side<0?'LeftForeArm':'RightForeArm',new Vector3(.034,.457,side<0?-.18:.192));
    }
  }
}
