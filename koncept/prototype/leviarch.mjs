// The complete Tripo aquatic skeleton points down -Z in its bind pose.
// Only the joints behind the tower take the travelling wave.
import {Group,Vector3,Quaternion} from '../showcase/vendor/three/build/three.module.min.js';

export function bellWhale(model,materials,threshold){
  const root=new Group(), swimmer=new Group();
  root.add(swimmer); swimmer.add(model);
  model.rotation.y=Math.PI;
  model.scale.setScalar(2.07);
  model.position.y=-.44;
  model.updateMatrixWorld(true);
  const x=new Vector3(1,0,0),z=new Vector3(0,0,1);
  function hinge(name,axis){
    const bone=model.getObjectByName(name);
    if(!bone?.isBone)throw Error('Missing Leviarch joint '+name);
    const rest=bone.quaternion.clone();
    const local=axis.clone().applyQuaternion(bone.getWorldQuaternion(new Quaternion()).invert());
    return a=>bone.quaternion.setFromAxisAngle(local,a).premultiply(rest);
  }
  const tail=['tripoSpine_3','tripoSpine_4','tripoSpine_5','tripoTail_0','tripoTail_1'].map(k=>hinge(k,x));
  const fins=['bone_1','bone_4'].map(k=>hinge(k,z));
  const head=hinge('tripoHead_0',x);
  for(const mat of materials.values()){mat.roughness=.65;mat.metalness=.13}
  const beat=(p,at,d)=>Math.max(0,1-((p-at)/d)**2)**2;
  return {root,threshold,scale:1,full:true,nose:.95,bulk:1.12,
    pose({action,t=0,progress:p=0,recoil=0,charged}){
      const swing=action==='attack';
      const coil=swing?beat(p,.38,.31):0,crash=swing?beat(p,.59,.14):0;
      const cheer=action==='cheer'?Math.sin(Math.PI*p):0;
      const wake=action==='wake'?beat(p,.56,.42):0;
      const hurt=action==='hit'?Math.sin(Math.PI*p):recoil;
      const sink=action==='fall'?p:0;
      const wave=t*2.8;
      swimmer.position.y=.69+.047*Math.sin(wave)+.12*coil+.24*wake+.14*cheer-.22*sink;
      swimmer.rotation.set(-.045*Math.cos(wave)-.13*coil+.095*crash-.14*hurt-.115*wake-.19*cheer,
        .03*Math.sin(wave*.4)+.09*(coil-crash),.04*Math.sin(wave*.5)+.12*hurt+.09*cheer*Math.sin(10*p)+.74*sink);
      tail.forEach((bend,i)=>{
        const impulse=swing?beat(p,.32+i*.052,.22)-beat(p,.60+i*.047,.16):0;
        const heave=action==='wake'?beat(p,.4+i*.06,.23)-beat(p,.58+i*.06,.18):0;
        bend(.093*Math.sin(wave-i*.61)+.145*heave+.15*impulse+.09*cheer*Math.sin(p*15-i*.6));
      });
      const flap=.14*Math.sin(wave-.8)+.22*coil-.24*crash+.51*wake+.29*cheer*Math.sin(p*9);
      fins[0](flap);fins[1](-flap);
      head(-.026*Math.sin(wave)-.07*coil+.065*crash-.06*cheer-.155*wake);
      for(const mat of materials.values())mat.emissiveIntensity=.018+.13*wake+.06*crash+(charged ? .03 : 0);
    }
  };
}
