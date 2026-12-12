// Display only. Geometry and materials come from Tripo Studio exports.
import {finishPortrait} from './wardrobe-finish.mjs';
import {mergeGeometries} from '../../showcase/vendor/three/addons/utils/BufferGeometryUtils.js';
import {Box3, Raycaster, Vector3, WebGLRenderer, HemisphereLight, DirectionalLight, Scene, OrthographicCamera} from 'three';
import {GLTFLoader} from '../../showcase/vendor/three/addons/loaders/GLTFLoader.js';

import { MeshoptDecoder } from '../../showcase/vendor/three/addons/libs/meshopt_decoder.module.js';

function release(model) {
  const resources=new Set();
  model?.traverse(node=>{
    if(node.geometry)resources.add(node.geometry);
    for(const material of [node.material].flat().filter(Boolean)){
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
function batchOutfit(root,variant){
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
    const buffers=nodes.map(node=>node.geometry.clone().applyMatrix4(node.matrixWorld));
    const batch=mergeGeometries(buffers);
    for(const geo of buffers)geo.dispose();
    if(!batch)throw Error('Incompatible Tripo buffers');
    for(const node of nodes){node.removeFromParent();node.geometry.dispose()}
    first.geometry=batch;first.position.set(0,0,0);first.quaternion.identity();first.scale.setScalar(1);
    first.userData={slot,variant};
    root.add(first);
  }
  return root;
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
  let clasp, pendant, pendantLoad, pin, badgePosition, wardrobe, alternate, extraLoad;
  function showOutfit(){
    if(!model || !wardrobe)return;
    model.traverse(node=>{
      const {slot,variant}=node.userData;
      // Keep the complete Dragon outfit visible while the Steel export is in flight.
      if(slot)node.visible=(alternate&&slot!=='fixed'?wardrobe[slot]??'ruby':'ruby')===variant;
    });
    if(!alternate && !extraLoad && Object.keys(slots).some(k=>wardrobe[k]==='silver')){
      extraLoad=new AbortController();
      const {signal}=extraLoad;
      canvas.dataset.dressing='true';
      load(wardrobe.url,signal).then(item=>{
        if(!item||signal.aborted)return release(item);
        alternate=batchOutfit(item,'silver');model.add(alternate);
        delete canvas.dataset.dressing;showOutfit();draw();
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
    const ray=new Raycaster(new Vector3(extent.length(),extent.y*y,extent.y*z),front);
    model.updateMatrixWorld(true);
    const hit=ray.intersectObject(model,true)[0];
    if(!hit)return;
    const bounds=new Box3().setFromObject(pendant);
    const height=extent.y*(wardrobe ? .065 : .161);
    const scale=height/bounds.getSize(new Vector3()).y;
    const centre=bounds.getCenter(new Vector3());
    pendant.position.sub(centre).multiplyScalar(scale).add(hit.point);
    pendant.position.x+=height*.051;
    pendant.scale.multiplyScalar(scale);
    badgePosition=hit.point.clone().add(new Vector3(height*.14,-height*.165,0));
    scene.add(pendant);draw();
  }
  function fasten(){
    if(!!pin===!!clasp || !model)return;
    clasp=!!pin;
    if(!pin){
      if(pendant){scene.remove(pendant);release(pendant);pendant=null}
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
    const half=.545*Math.max(extent.y, Math.hypot(extent.x,extent.z)*h/w);
    const distance=2*extent.length();
    Object.assign(camera,{left:-half*w/h,right:half*w/h,top:half,bottom:-half,near:distance/100,far:distance*2});
    camera.position.set(distance*Math.sin(angle),0,distance*Math.cos(angle));
    camera.lookAt(0,0,0);camera.updateProjectionMatrix();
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
        const p=badgePosition.clone().project(camera);
        const size=Math.max(12,extent.y*.077*h/(2*half));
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
    async update(url,attachment,clothes,portraitKey){
      if(disposed)return;
      if(pin)pin.label.hidden=true;
      pin=attachment;wardrobe=clothes;
      if(source===url){showOutfit();fasten();draw();return}
      extraLoad?.abort();extraLoad=null;alternate=null;delete canvas.dataset.dressing;
      pendantLoad?.abort();clasp=false;badgePosition=null;
      if(pendant){scene.remove(pendant);release(pendant);pendant=null}
      source=url;angle=Math.PI/2;
      request?.abort();request=new AbortController();
      const {signal}=request;
      if(model){scene.remove(model);release(model);model=null}
      delete canvas.dataset.ready;
      canvas.setAttribute('aria-busy','true');
      try{
        const loaded=await load(url,signal);
        if(!loaded||signal.aborted)return release(loaded);
        model=wardrobe?batchOutfit(loaded,'ruby'):loaded;
        showOutfit();
        const bounds=new Box3().setFromObject(model);
        extent=bounds.getSize(new Vector3());
        if(bounds.isEmpty()||!Number.isFinite(extent.length())||!extent.y)throw Error('Invalid bounds');
        model.position.sub(bounds.getCenter(new Vector3()));
        if(!wardrobe)finishPortrait(model,portraitKey??url.split('/').pop().split('.')[0],Math.max(extent.y,Math.hypot(extent.x,extent.z)*650/500));
        scene.add(model);paint();if(!disposed)fasten();
      }catch{if(!signal.aborted)fail()}
    },
    dispose(){
      if(disposed)return;
      disposed=true;extraLoad?.abort();pendantLoad?.abort();release(pendant);request?.abort();owner.abort();resize.disconnect();
      cancelAnimationFrame(frame);release(model);renderer.dispose();renderer.forceContextLoss();
    }
  };
}
