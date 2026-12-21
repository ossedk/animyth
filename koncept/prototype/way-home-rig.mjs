import * as T from '../showcase/vendor/three/build/three.module.min.js';
import {score,gestureAt,celebration} from './combat-score.mjs';
import {strikes,setStrike} from './strike-keys.mjs';
import {homeFighters} from './way-home-moves.mjs';

// The production GLBs are single-piece Tripo meshes. Bind pose controls once
// in memory, sharing the original positions, normals, UVs and textures across
// actors. The bind group supplies direction and size, leaving the GLB untouched.
const wings=new Set(['plumbob','snuffin','kilnbat','loftling','lenslet','prismill','sunspool','choriel','daybreak','sootveil','silkin','hushkin','sablefin','moonstitch','reedpip']);
const upright=new Set(['canopaw','pennykin','wicket','mortice','burrby','mulberryn','dewlap','sparrax','brinebud','marn','fiddlefern','tollfin']);
const swimmers=new Set(['searloom','filament','dabbin','slipwake','moorla']);
// Some portraits turn the head or body. Face the opposing front while
// preserving each sculpt's own stance and asymmetry.
const turns={kettlekit:-2.42,flintail:-2.36,scuttlejaw:-1.92,mulberryn:0,talora:-2.36,daybreak:-.58,sablefin:-.27,moonstitch:-2.94,tollfin:-.46};
const heightAtNeck={tovo:.68,clapper:.58,scuttlejaw:.56,ringrove:.43,rivetusk:.45,orryx:.52,archonel:.43,deepchorus:.42,daybreak:.6};
const ramp=(x,low,high)=>T.MathUtils.smoothstep(x,low,high);

export function bindHomeRig(id,source) {
  const root=new T.Group(), fitted=new T.Group(), turn=new T.Group();
  turn.rotation.y=turns[id]??-Math.PI/2;
  turn.add(source); fitted.add(turn);root.add(fitted);
  const box=new T.Box3().setFromObject(root), size=box.getSize(new T.Vector3());
  const scale=Math.min(1.47/size.y,2.1/size.x,2.13/size.z);
  if(!Number.isFinite(scale)||Math.min(size.x,size.y,size.z)<=0)throw Error('Invalid Tripo dimensions for '+id);
  const centre=box.getCenter(new T.Vector3());
  fitted.position.set(-centre.x,-box.min.y,-centre.z).multiplyScalar(scale);
  fitted.scale.setScalar(scale);
  const {x:w,y:h,z:d}=size.multiplyScalar(scale);
  const bird=wings.has(id), arms=upright.has(id), swim=swimmers.has(id), boot=id==='tovo';
  const neck=heightAtNeck[id]??(arms ? .62:.54);
  const long=swim||(!bird && !arms && !boot);
  const bones=[];
  function joint(name,parent,x,y,z) {
    const bone=new T.Bone();
    bone.name=name;
    bone.position.set(x*w,y*h,z*d);
    parent.add(bone);
    bones.push(bone);
    return bone;
  }
  const body=joint('body',root,0,.4,0);
  joint('head',body,0,neck-.4,boot ? .12:long ? .22:0);
  for(const sign of [-1,1])joint('fore_'+(sign<0?'L':'R'),body,sign*.18,boot ? .26:bird||arms ? .14:0,boot ? .21:long ? .2:0);
  for(const sign of [-1,1])joint('hind_'+(sign<0?'L':'R'),body,sign*.17,-.06,long?-.2:0);
  joint('tail',body,0,0,-.25);
  for(const sign of [-1,1])joint('paw_'+(sign<0?'L':'R'),bones[sign<0?2:3],sign*(bird ? .23:.09),boot ? .01:bird?0:-.19,boot ? .12:.08);
  joint('plant',root,0,.4,0);
  root.updateMatrixWorld(true);
  const point=new T.Vector3(),meshes=[];
  source.traverse(node=>{if(node.isMesh)meshes.push(node);});
  if(!meshes.length || meshes.some(mesh=>mesh.isSkinnedMesh))throw Error('Expected unbound Tripo mesh for '+id);
  for(const mesh of meshes){
    const geometry=mesh.geometry, positions=geometry.attributes.position;
    const weights=new Float32Array(positions.count*4),indices=new Uint8Array(positions.count*4);
    for(let i=0;i<positions.count;i++){
      point.fromBufferAttribute(positions,i).applyMatrix4(mesh.matrixWorld);
      const x=point.x/w, y=point.y/h, z=point.z/d;
      const side=Number(x>0), out=Math.abs(x);
      const high=ramp(y,neck-.09,neck+.15);
      const forward=ramp(z,.08,.32);
      const palm=boot ? ramp(out,.05,.22)*ramp(z,.1,.26)*ramp(y,.45,.67)
        : bird ? ramp(out,.17,.42)*ramp(y,.12,.43)
        : arms ? ramp(out,.23,.42)*(1-ramp(y,.56,.8))
        : swim ? ramp(out,.22,.46)*ramp(z,-.18,.08)*(1-ramp(y,.34,.56))
        : (1-ramp(y,.15,.46))*ramp(z,-.11,.1)*ramp(out,0,.13);
      const head=high*(long ? forward : boot ? ramp(z,-.06,.12) : 1)*(1-palm);
      const hind=boot||swim ? 0 : (1-ramp(y,.10,.41))*ramp(out,.01,.14)*(1-head-palm);
      const tail=long ? (1-ramp(z,-.47,-.23))*(1-head-palm-hind) : 0;
      const secondary=Math.max(hind,tail), offset=i*4;
      // Separate the planted toes from the shoulder. The lowest vertices
      // retain their bind position as the wrist and ankle take the turn.
      const plant=bird||swim ? 0 : 1-ramp(y,.045,.18);
      indices[offset+1]=plant>0 ? 9:1;
      indices[offset+2]=2+side;
      indices[offset+3]=tail>hind ? 6:4+side;
      weights[offset]=(1-head-palm-secondary)*(1-plant);
      weights[offset+1]=plant||head;
      weights[offset+2]=palm*(1-plant);
      weights[offset+3]=secondary*(1-plant);
    }
    geometry.setAttribute('skinWeight',new T.BufferAttribute(weights,4));
    geometry.setAttribute('skinIndex',new T.BufferAttribute(indices,4));
    const skin=new T.SkinnedMesh(geometry,mesh.material);
    skin.name=mesh.name;
    skin.position.copy(mesh.position);skin.rotation.copy(mesh.rotation);skin.scale.copy(mesh.scale);
    mesh.parent.add(skin);mesh.removeFromParent();
    skin.updateWorldMatrix(true,false);
    skin.bind(new T.Skeleton(bones));
    skin.frustumCulled=false;
  }
  root.userData.home={h,d};
  return root;
}

export function animateHomeRig(id,model,threshold,heat) {
  const {h,d}=model.userData.home;
  const {scale,pace,hover}=homeFighters[id];
  const body=model.getObjectByName('body'),head=model.getObjectByName('head'),tail=model.getObjectByName('tail');
  const plant=model.getObjectByName('plant'),turn=new T.Euler();
  const limbs=['L','R'].map(side=>({front:model.getObjectByName('fore_'+side),rear:model.getObjectByName('hind_'+side)}));
  const bird=wings.has(id),swim=swimmers.has(id),boot=id==='tovo',root=new T.Group();
  root.add(model);
  return {root,scale,threshold,nose:d*scale*.41,bones:true,
    strikingPaws:bird||swim?[]:['L','R'].map(side=>model.getObjectByName('paw_'+side)),
    pose({action,t=0,progress:p=0,look=0,tilt=0,charged=false,recoil=0,hand=1,calm=false}){
      const winding=action==='attack';
      const strike=winding?gestureAt(score[id],p):null;
      if(winding)setStrike(turn,strikes[id],p);else turn.set(0,0,0);
      const joy=action==='cheer'?celebration(score[id],p):null;
      const wake=action==='wake'?Math.sin(Math.PI*p)**2:0;
      const strikeAt=winding?Math.max(0,1-((p-.59)/.145)**2)**2:0;
      const hit=action==='hit'?Math.sin(Math.PI*Math.sqrt(p))**2:recoil;
      const fall=action==='fall'?p:0;
      const breath=calm?0:Math.sin(t*pace*2.7);
      const buoy=swim||bird;
      const beat=calm?0:Math.sin(t*pace*(bird?8:3.3));
      const brace=boot ? .36:buoy?1:.65;
      const arch=(strike?.bx??0)+turn.x*.54-hit*.23-wake*.18+(joy?.pitch??0);
      body.position.y=h*.4+(buoy ? hover+.025*breath:0)*(1-fall);
      body.scale.y=1+.016*breath-.048*hit+.055*wake;
      plant.rotation.z=fall*.92;
      body.rotation.set(arch*brace,((strike?.by??0)+turn.y*.45)*hand+(joy?.yaw??0)*.62,
        turn.z*.44+fall*.92+(joy?.roll??0)*.58+hit*.083);
      head.rotation.set((strike?.hx??0)+strikeAt*.16-hit*.31-wake*.21+fall*.33+(joy?.pitch??0),
        (strike?.hy??0)*hand+look+breath*.039,tilt+(joy?.roll??0)*.44);
      tail.rotation.set(beat*.13+hit*.24-wake*.11,-(strike?.by??0)+beat*(swim ? .34:.105),fall*.4);
      limbs.forEach(({front,rear},index)=>{
        const side=index?1:-1, lead=side===-hand;
        const push=(lead?strike?.fa:strike?.fb)??0;
        const lift=wake*.36+(joy?.arms??0)*.42;
        front.rotation.set(push*.78-lift-strikeAt*(lead ? .38:.12)+hit*.14,
          side*(boot?-.33*strikeAt:.11*push),side*((bird ? .26:.03)*beat+lift+strikeAt*.12-fall*.47));
        rear.rotation.set(-arch*.65+strikeAt*.10,0,side*(wake*.1+fall*.15));
      });

      heat.value=.23+wake*1.22+strikeAt*.53+(charged ? .28:0);
    }
  };
}
