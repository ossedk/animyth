// Display only. Geometry, skeleton, motion and materials come from Tripo Studio exports.
import {heroCrest} from './wardrobe-finish.mjs';
import {Box3, Raycaster, Vector3, Matrix4, Quaternion, WebGLRenderer, HemisphereLight, DirectionalLight, Scene, OrthographicCamera, PMREMGenerator, AnimationMixer, LoopOnce, Group, Float32BufferAttribute} from 'three';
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

// A hero export carries five skinned meshes named slot_fixed, slot_cape, slot_cuffs,
// slot_belt and slot_boots, cut from one rigged Tripo model along Tripo's own
// segmentation, plus Tripo's recorded "idle" and "bow" motions. A piece changes by
// material (its own painted texture or polished steel), or by a separate Tripo
// garment worn over it: Leaf Cloak on the cape, Shield bracers on the cuffs.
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
const world=(node,v=new Vector3())=>node.getWorldPosition(v);
// Every point of a skinned mesh as it stands now, in world space. Read once at
// load, in the measured pose: garments and the cape card are fitted there and
// then ride on the skeleton, so they fit the same whatever the motion is doing.
function points(mesh){
  const out=[],v=new Vector3(),n=mesh.geometry.attributes.position.count;
  for(let i=0;i<n;i++){mesh.getVertexPosition(i,v);out.push(mesh.localToWorld(v.clone()))}
  return out;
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
  // Hang a garment placed in rest-pose world space on a bone, wherever that bone is now.
  // The holder undoes the bone's rest transform, so the garment keeps its own
  // (non-uniform) scale and turn exactly as measured.
  function hang(item,name){
    const holder=new Group();
    new Matrix4().copy(hero.rest[name]).invert().decompose(holder.position,holder.quaternion,holder.scale);
    holder.add(item);bone(name).add(holder);
  }
  // Leaf Cloak: from the collar to the hem of the hero's own cape, as wide as the
  // shoulders and cape, hung on the upper spine so it follows every breath.
  function fitLeaf(item){
    const shoulders=[restAt('L_Upperarm'),restAt('R_Upperarm')];
    const neck=restAt(hero.rest.NeckTwist01?'NeckTwist01':'Head');
    const cape=hero.restCape;
    const own=new Box3().setFromObject(item),size=own.getSize(new Vector3());
    const top=Math.min(cape.max.y,neck.y+.02*extent.y),bottom=cape.min.y-.01*extent.y;
    const width=Math.max(cape.max.z-cape.min.z,Math.abs(shoulders[0].z-shoulders[1].z)*1.3)*1.06;
    const depth=Math.max(cape.max.x-cape.min.x,.2*extent.y)*1.08;
    item.rotation.y=Math.PI;
    item.scale.set(depth/size.x,(top-bottom)/size.y,width/size.z);
    item.updateMatrixWorld(true);
    const now=new Box3().setFromObject(item),centre=now.getCenter(new Vector3());
    item.position.add(new Vector3((cape.min.x+cape.max.x)/2-.012*extent.y-centre.x,bottom-now.min.y,(cape.min.z+cape.max.z)/2-centre.z));
    item.userData.garment='leaf';
    hang(item,'Spine02');
    return [item];
  }
  // Shield bracers: one per forearm, from wrist to past the hero's own cuff, turned
  // so the gem faces out and forward. Each rides on its forearm bone.
  function fitShield(item){
    const cuffs=hero.restCuffs,centre=hero.restCentre;
    const own=new Box3().setFromObject(item),size=own.getSize(new Vector3());
    return ['L','R'].map((side,i)=>{
      const elbow=restAt(side+'_Forearm'),wrist=restAt(side+'_Hand');
      const axis=elbow.clone().sub(wrist).normalize();
      const out=Math.sign(elbow.z-centre.z)||1;
      const mine=cuffs.filter(p=>Math.sign(p.z-centre.z)===out);
      // Along the forearm and around it, ignoring the few points of a flared sleeve.
      const along=[],around=[],arm=elbow.distanceTo(wrist);
      for(const p of mine){
        const d=p.clone().sub(wrist),t=d.dot(axis);
        if(t<-.15*arm||t>1.1*arm)continue;
        along.push(t);around.push(d.sub(axis.clone().multiplyScalar(t)).length());
      }
      const rank=(list,q)=>list.sort((a,b)=>a-b)[Math.min(list.length-1,Math.floor(q*list.length))];
      let lo=.1*arm,hi=.75*arm,radius=.035*extent.y;
      if(along.length>20){lo=rank(along,.04);hi=rank(along,.96);radius=rank(around,.7)}
      radius=Math.min(.05*extent.y,Math.max(.032*extent.y,radius*1.15));
      const length=Math.min(arm*1.1,Math.max(hi-lo,.12*extent.y)*1.2);
      const piece=i?item.clone():item;
      // Native bracer: +Y towards the elbow, gem on +X.
      const face=new Vector3(.55,0,.83*out).projectOnPlane(axis).normalize();
      const basis=new Matrix4().makeBasis(face,axis,face.clone().cross(axis));
      piece.quaternion.setFromRotationMatrix(basis);
      piece.scale.set(2.3*radius/size.x,length/size.y,2.3*radius/size.z);
      const start=wrist.clone().add(axis.clone().multiplyScalar(lo-.04*length));
      const base=new Vector3((own.min.x+own.max.x)/2,own.min.y,(own.min.z+own.max.z)/2).multiply(piece.scale).applyQuaternion(piece.quaternion);
      piece.position.copy(start).sub(base);
      piece.userData.garment='shield';
      hang(piece,side+'_Forearm');
      return piece;
    });
  }
  function showOutfit(){
    if(!hero)return;
    for(const slot of pieces){
      const choice=wardrobe?.[slot]??'ruby',over=garments[choice]===slot?choice:null;
      for(const node of hero[slot]){
        const steel=choice==='silver';
        if(steel && !node.userData.steel){
          env??=new PMREMGenerator(renderer).fromScene(new RoomEnvironment(),.04).texture;
          node.userData.steel=steelFinish(node.userData.own,env);
          if(slot==='cape')heroCrest(node.userData.steel,hero.crest);
        }
        node.material=steel?node.userData.steel:node.userData.own;
        // A garment worn over this piece hides it once it is in place.
        const covered=Boolean(over&&worn[over]);
        if(slot==='cape'&&hero.hood){
          node.visible=true;
          for(const m of [node.userData.own,node.userData.steel])if(m)m.userData.crestCut.value=covered?hero.hood:-1e3;
        }else node.visible=!covered;
      }
    }
    for(const [name,slot] of Object.entries(garments)){
      const on=wardrobe?.[slot]===name;
      for(const item of worn[name]??[])item.visible=on;
      // Garments hang on Tripo's skeleton; an export without one keeps its own pieces.
      if(!on||worn[name]||pending.has(name)||!wardrobe?.[name]||!['Spine02','L_Forearm','R_Forearm','L_Hand','R_Hand','L_Upperarm','R_Upperarm'].every(n=>hero.rest[n]))continue;
      const {signal}=request;
      pending.add(name);canvas.dataset.dressing='true';
      load(wardrobe[name],signal).then(gltf=>{
        if(!gltf||signal.aborted)return release(gltf?.scene);
        worn[name]=(name==='leaf'?fitLeaf:fitShield)(gltf.scene);
        pending.delete(name);if(!pending.size)delete canvas.dataset.dressing;
        showOutfit();draw();
      }).catch(()=>{pending.delete(name);if(!signal.aborted)fail()});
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
    const hit=ray.intersectObjects(hero.fixed,true)[0]??ray.intersectObject(model,true)[0];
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
    const slots={fixed:[],cape:[],cuffs:[],belt:[],boots:[]},bones={};
    model.traverse(node=>{
      if(node.isBone)bones[node.name]=node;
      const slot=node.isMesh&&node.name.match(/^slot_([a-z]+)/)?.[1];
      if(slot&&slots[slot]){node.userData.own=node.material;node.frustumCulled=false;slots[slot].push(node)}
    });
    if(!slots.cape.length||!slots.fixed.length)throw Error('Not a hero export');
    // The Awakener star sits between the shoulder blades, also on hooded cloaks.
    const cape=new Box3();
    for(const node of slots.cape){
      // The cape as measured, kept on the mesh so the card stays printed on the cloth.
      const at=points(node);for(const v of at)cape.expandByPoint(v);
      node.geometry.setAttribute('crestRest',new Float32BufferAttribute(at.flatMap(v=>[v.x,v.y,v.z]),3));
    }
    const centre=cape.getCenter(new Vector3()),half=.05*extent.y;
    const high=Math.min(.08*extent.y,cape.max.y-1.6*half);
    const head=bones.Head?world(bones.Head).y:.3*extent.y;
    const rest=Object.fromEntries(Object.entries(bones).map(([name,b])=>[name,b.matrixWorld.clone()]));
    const restCuffs=slots.cuffs.flatMap(points),restCentre=new Box3().setFromObject(model).getCenter(new Vector3());
    hero={...slots,bones,rest,restCape:cape.clone(),restCuffs,restCentre,middle:centre.z,face:head+.06*extent.y,crest:[centre.z,high,half*.66,half,centre.x]};
    // A hood rises above the head; under a Leaf Cloak only the hood is kept.
    const neck=bones.NeckTwist01??bones.Head;
    hero.hood=bones.Head&&neck&&cape.max.y>head?world(neck).y+.02*extent.y:null;
    for(const node of slots.cape){node.material=node.userData.own=node.material.clone();heroCrest(node.material,hero.crest)}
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
