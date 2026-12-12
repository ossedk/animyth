// Display only. Geometry and materials come from Tripo Studio exports.
import {readBinding,attachGarment} from './wardrobe-motion.mjs';
import {finishPortrait, heroCrest} from './wardrobe-finish.mjs';
import {mergeGeometries} from '../../showcase/vendor/three/addons/utils/BufferGeometryUtils.js';
import {Box3, Raycaster, Vector3, BufferAttribute, Texture, WebGLRenderer, HemisphereLight, DirectionalLight, Scene, OrthographicCamera, PMREMGenerator} from 'three';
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

// The two Tripo exports have identical segment names and transforms. Only
// batch existing buffers sharing one material. No new surfaces are authored.
const slots={
  cape:[1,2,6,9,10,63], cuffs:[14,15,64], belt:[22], boots:[16,19,20,25,29,32,39,43]
};
function batchOutfit(root,variant,rig){
  const groups=new Map();
  root.updateMatrixWorld(true);
  root.traverse(node=>{
    if(!node.isMesh)return;
    const id=Number(node.name.replace('tripo_part_',''));
    const slot=Object.keys(slots).find(key=>slots[key].includes(id))??'fixed';
    if(!groups.has(slot))groups.set(slot,[]);
    groups.get(slot).push(node);
  });
  if(groups.size!==5)throw Error('Incomplete costume');
  for(const [slot,nodes] of groups){
    const first=nodes[0];
    const buffers=nodes.map(node=>{
      const geo=node.geometry.clone().applyMatrix4(node.matrixWorld);
      rig?.skin(geo,variant+node.name);
      return geo;
    });
    const batch=mergeGeometries(buffers);
    for(const geo of buffers)geo.dispose();
    if(!batch)throw Error('Incompatible Tripo buffers');
    for(const node of nodes){node.removeFromParent();node.geometry.dispose()}
    const part=rig?rig.bind(batch,first.material):first;
    part.geometry=batch;part.position.set(0,0,0);part.quaternion.identity();part.scale.setScalar(1);
    part.userData={slot,variant};
    if(slot==='fixed' && variant==='ruby')part.userData.parts=nodes.map(n=>n.name);
    root.add(part);
  }
  if(rig && variant==='ruby')root.add(rig.base);
  return root;
}

// Hero exports carry five meshes named slot_fixed, slot_cape, slot_cuffs,
// slot_belt and slot_boots, cut from one Tripo model along Tripo's own
// segmentation. A piece switches finish by material only: its own painted
// texture, or polished steel. Geometry never changes.
const pieces=['cape','cuffs','belt','boots'];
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
  let model,extent,source,request,disposed=false,angle=Math.PI/2,frame=0,drag=null;
  // The pendant is a separate Tripo export. Fit to the cloak surface once per
  // outfit, then project just the selected two-dimensional seal to its centre.
  let clasp, pendant, pendantLoad, pin, badgePosition, wardrobe, rig, greeting=0, hero=null, env;
  let attached=new Set(),pending=new Set();
  let zoom=false,detailPending=false;
  async function detail(){
    if(!model || !wardrobe?.detail || detailPending || canvas.dataset.detail)return;
    const body=model.children.find(m=>m.userData.parts);
    if(!body || !globalThis.createImageBitmap)return;
    const {signal}=request;
    detailPending=true;
    try{
      const response=await fetch(wardrobe.detail,{signal});
      if(!response.ok)return;
      const bytes=new Uint8Array(await response.arrayBuffer());
      const off=bytes.indexOf(10)+1;
      const {parts,count}=JSON.parse(new TextDecoder().decode(bytes.subarray(0,off)));
      const uv=new Uint16Array(bytes.slice(off,off+2*count).buffer);
      const data=new Uint16Array(body.geometry.attributes.position.count*2);
      let at=0;
      for(const key of body.userData.parts){
        const [i,n]=parts[key];
        data.set(uv.subarray(i,i+n),at);at+=n;
      }
      if(signal.aborted||at!==data.length)return;
      const bitmap=await createImageBitmap(new Blob([bytes.subarray(off+2*count)],{type:'image/webp'}),{colorSpaceConversion:'none'});
      if(signal.aborted){bitmap.close();return}
      const material=body.material.clone(),map=new Texture(bitmap);
      map.colorSpace=material.map.colorSpace;map.flipY=false;map.channel=1;map.needsUpdate=true;
      body.geometry.setAttribute('uv1',new BufferAttribute(data,2,true));
      material.map=map;body.material=material;
      canvas.dataset.detail='ready';draw();
    }catch{ /* Keep the original material available on older mobile GPUs. */ }
    finally{if(!signal.aborted)detailPending=false}
  }
  const calm=matchMedia('(prefers-reduced-motion: reduce)');
  function resetMotion(){
    zoom=false;detailPending=false;delete canvas.dataset.detail;
    greeting=0;rig?.skeleton.dispose();rig=null;
    attached=new Set();pending=new Set();
    delete canvas.dataset.dressing;delete canvas.dataset.greeting;
  }
  function showOutfit(){
    if(hero){
      for(const slot of pieces)for(const node of hero[slot]){
        const steel=wardrobe?.[slot]==='silver';
        if(steel && !node.userData.steel){
          env??=new PMREMGenerator(renderer).fromScene(new RoomEnvironment(),.04).texture;
          node.userData.steel=steelFinish(node.userData.own,env);
          if(slot==='cape')heroCrest(node.userData.steel,hero.crest);
        }
        node.material=steel?node.userData.steel:node.userData.own;
      }
      return;
    }
    // The split Riverfinder figure: separate Tripo exports per finish and piece.
    if(!model || !wardrobe?.url)return;
    const layers={silver:wardrobe.url,leaf:wardrobe.leaf,shield:wardrobe.shield};
    const needed=Object.keys(slots).map(k=>wardrobe[k]);
    model.traverse(node=>{
      const {slot,variant}=node.userData;
      if(slot){
        const selected=slot==='fixed'?'ruby':wardrobe[slot];
        node.visible=(attached.has(selected)?selected:'ruby')===variant;
      }
    });
    for(const [key,url] of Object.entries(layers)){
      if(!url||!needed.includes(key)||attached.has(key)||pending.has(key))continue;
      const {signal}=request;
      pending.add(key);canvas.dataset.dressing='true';
      load(url,signal).then(item=>{
        if(!item||signal.aborted)return release(item);
        if(key==='silver')model.add(batchOutfit(item,key,rig));
        else attachGarment(item,key,rig,model);
        attached.add(key);pending.delete(key);
        if(!pending.size)delete canvas.dataset.dressing;
        showOutfit();draw();
      }).catch(()=>{if(!signal.aborted)fail()});
    }
  }
  const front=new Vector3(-1,0,0);
  async function load(url,signal){
    const response=await fetch(url,{signal});
    if(!response.ok)throw Error('Missing Tripo export');
    const bytes=await response.arrayBuffer();
    if(signal.aborted)return;
    const gltf=await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(bytes,'');
    if(signal.aborted)return release(gltf.scene);
    return gltf.scene;
  }
  function fit(){
    if(!model || !pendant || !pin)return;
    const [y,z]=pin.place;
    const ray=new Raycaster(new Vector3(extent.length(),extent.y*y,z==null?hero?.middle??0:extent.y*z),front);
    model.updateMatrixWorld(true);
    const hit=ray.intersectObject(model,true)[0];
    if(!hit)return;
    const bounds=new Box3().setFromObject(pendant);
    const height=extent.y*(wardrobe?.url||hero ? .065 : .161);
    const scale=height/bounds.getSize(new Vector3()).y;
    const centre=bounds.getCenter(new Vector3());
    pendant.position.sub(centre).multiplyScalar(scale).add(hit.point);
    pendant.position.x+=height*.051;
    pendant.scale.multiplyScalar(scale);
    badgePosition=hit.point.clone().add(new Vector3(height*.14,-height*.165,0));
    scene.add(pendant);
    if(rig){
      const chest=rig.joints.Spine2;
      chest.attach(pendant);
      chest.worldToLocal(badgePosition);
    }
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
    load(pin.url,signal).then(item=>{
      if(!item||signal.aborted)return release(item);
      pendant=item;fit();
    }).catch(()=>{if(!signal.aborted)fail()});
  }
  function paint(){
    frame=0;
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!model || disposed || !w || !h)return;
    const scale=Math.min(compact?1.5:2,window.devicePixelRatio,(compact?780:1400)/Math.max(w,h));
    const width=Math.round(w*scale),height=Math.round(h*scale);
    if(buffer.width!==width||buffer.height!==height){
      renderer.setSize(width,height,false);
      if(display){canvas.width=width;canvas.height=height}
    }
    const half=zoom?Math.max(.191,.197*h/w):.545*Math.max(extent.y, Math.hypot(extent.x,extent.z)*h/w);
    const focus=zoom ? .315 : 0;
    // A full figure may stand higher (--floor, a share of the canvas height)
    // so the painted pedestal fits under the feet. The head keeps its place.
    const floor=zoom?0:Math.min(.4,Math.max(0,parseFloat(getComputedStyle(canvas).getPropertyValue('--floor'))||0));
    const bottom=floor?-(extent.y/2+floor*half)/(1-floor):-half, span=half-bottom;
    const distance=2*extent.length();
    Object.assign(camera,{left:-span/2*w/h,right:span/2*w/h,top:half,bottom,near:distance/100,far:distance*2});
    camera.position.set(distance*Math.sin(angle),focus,distance*Math.cos(angle));
    camera.lookAt(0,focus,0);camera.updateProjectionMatrix();
    if(rig && greeting){
      const p=calm.matches?1:Math.min(1,(performance.now()-greeting)/2390);
      rig.greet(p);
      if(p<1)draw();else {greeting=0;delete canvas.dataset.greeting}
    }
    renderer.render(scene,camera);
    if(!canvas.dataset.ready){
      // Check once at load, before exposing the canvas. A lost surface can
      // return a blank frame even after the WebGL context has been created.
      const gl=renderer.getContext(),pixel=new Uint8Array(4);
      gl.readPixels(width>>1,height>>1,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel);
      if(!pixel[3] || gl.isContextLost()){fail();return}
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
        const p=badgePosition.clone();
        if(rig)rig.joints.Spine2.localToWorld(p);
        p.project(camera);
        const size=Math.max(12,extent.y*.077*h/span);
        Object.assign(pin.label.style,{left:(p.x+1)*w/2+'px',top:(1-p.y)*h/2+'px',fontSize:size+'px',transform:'translate(-50%,-50%) scaleX('+facing+')'});
      }
    }
    canvas.dataset.ready='true';canvas.removeAttribute('aria-busy');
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
  buffer.addEventListener('webglcontextlost',()=>{if(!disposed)fail()},{signal:owner.signal});
  return {
    turn,
    inspect(value){zoom=Boolean(value&&wardrobe?.url);if(zoom)detail();draw()},
    greet(){
      if(!rig||calm.matches)return;
      greeting=performance.now();canvas.dataset.greeting='true';draw();
    },
    async update(url,attachment,clothes,portraitKey){
      if(disposed)return;
      if(pin)pin.label.hidden=true;
      pin=attachment;wardrobe=clothes;
      if(source===url){showOutfit();fasten();draw();return}
      resetMotion();hero=null;
      pendantLoad?.abort();clasp=false;badgePosition=null;
      if(pendant){pendant.removeFromParent();release(pendant);pendant=null}
      source=url;angle=Math.PI/2;
      request?.abort();request=new AbortController();
      const {signal}=request;
      if(model){scene.remove(model);release(model);model=null}
      delete canvas.dataset.ready;
      canvas.setAttribute('aria-busy','true');
      try{
        const [loaded,binding]=await Promise.all([load(url,signal),
          clothes?.bind?readBinding(clothes.bind,signal).catch(()=>null):null]);
        if(!loaded||signal.aborted)return release(loaded);
        rig=binding;
        model=wardrobe?.url?batchOutfit(loaded,'ruby',rig):loaded;
        if(rig)canvas.dataset.rig='tripo';else delete canvas.dataset.rig;
        showOutfit();
        const bounds=new Box3().setFromObject(model);
        extent=bounds.getSize(new Vector3());
        if(bounds.isEmpty()||!Number.isFinite(extent.length())||!extent.y)throw Error('Invalid bounds');
        model.position.sub(bounds.getCenter(new Vector3()));
        model.updateMatrixWorld(true);
        const parts={fixed:[],cape:[],cuffs:[],belt:[],boots:[]};
        if(!wardrobe?.url)model.traverse(node=>{
          const slot=node.isMesh&&node.name.match(/^slot_([a-z]+)/)?.[1];
          if(slot&&parts[slot]){node.userData.own=node.material;parts[slot].push(node)}
        });
        if(parts.cape.length){
          // The Awakener star sits between the shoulder blades, also on hooded cloaks.
          const cape=new Box3();for(const node of parts.cape)cape.expandByObject(node);
          const centre=cape.getCenter(new Vector3()),half=.05*extent.y;
          const high=Math.min(.08*extent.y,cape.max.y-1.6*half);
          hero={...parts,middle:centre.z,crest:[centre.z,high,half*.66,half]};
          for(const node of parts.cape)heroCrest(node.material,hero.crest);
          showOutfit();
        }else if(!wardrobe?.url)finishPortrait(model,portraitKey??url.split('/').pop().split('.')[0],Math.max(extent.y,Math.hypot(extent.x,extent.z)*650/500));
        scene.add(model);paint();if(!disposed)fasten();
      }catch{if(!signal.aborted)fail()}
    },
    dispose(){
      if(disposed)return;
      disposed=true;resetMotion();env?.dispose();pendantLoad?.abort();pendant?.removeFromParent();release(pendant);request?.abort();owner.abort();resize.disconnect();
      cancelAnimationFrame(frame);release(model);renderer.dispose();renderer.forceContextLoss();
    }
  };
}
