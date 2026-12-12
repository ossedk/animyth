// Serve koncept/ as the root. Check the actual terrain without running a match.
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright');
const url=new URL(process.argv[2]||'http://127.0.0.1:18871/prototype/');
assert(['127.0.0.1','localhost'].includes(url.hostname));
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
try {
  const page=await browser.newPage();
  const errors=[];
  page.on('pageerror',err=>errors.push(err.message));
  page.on('response',r=>{if(!r.ok())errors.push(r.url())});
  await page.route('**/*',r=>new URL(r.request().url()).origin===url.origin?r.continue():r.abort());
  await page.route('**/bridge-test',r=>r.fulfill({contentType:'text/html',body:
    '<script type="importmap">{"imports":{"three":"../showcase/vendor/three/build/three.module.min.js"}}</script>'}));
  await page.goto(new URL('bridge-test',url).href);
  const checks=await page.evaluate(async()=>{
    const T=await import('three');
    const {loadTripoTerrain,buildMatchTerrain,places,seat,haloTexture}=await import('./match-terrain.mjs');
    const {referenceCamera}=await import('./arena-overview.mjs');
    const scene=new T.Scene(),camera=referenceCamera();
    const terrain=buildMatchTerrain(scene,haloTexture(),await loadTripoTerrain());
    const results=[];
    for(const id of Object.keys(places)){
      const previous=new Set(scene.children);
      terrain.setPlace(id);
      // Each realm adds one group containing its bridges, gate, lamps and scenery.
      if(id!=='ember'){
        const end=performance.now()+15000;
        while(!scene.children.some(o=>!previous.has(o)&&o.isGroup&&o.userData.live)){
          if(performance.now()>end)throw Error('Missing terrain for '+id);
          await new Promise(done=>setTimeout(done,25));
        }
      }
      scene.updateMatrixWorld(true);
      const west=scene.children.filter(o=>o.isPointLight&&o.position.x<0&&o.position.z<0);
      if(!west.length)throw Error('No west lamps');
      for(const row of [0,1]){
        const feet=seat(1,0,row);
        const center=feet.clone().add(new T.Vector3(0,.65,0)).project(camera);
        const distance=Math.min(...west.map(({position:p})=>Math.hypot(feet.x-p.x,feet.z-p.z)));
        const gap=Math.min(...west.map(({position:p})=>Math.abs(center.x-p.clone().project(camera).x)));
        // A ray to the body must also clear the actual meshes, including the different lamp shapes.
        const solids=[];
        scene.traverseVisible(o=>{if(o.isMesh&&!o.material.transparent)solids.push(o)});
        const ray=new T.Raycaster();
        ray.camera=camera;
        const blocked=[.3,.7,1.05].some(y=>{
          const dir=feet.clone().add(new T.Vector3(0,y,0)).sub(camera.position);
          ray.far=dir.length()-.15;
          ray.set(camera.position,dir.normalize());
          return ray.intersectObjects(solids,false).length>0;
        });
        results.push({id,row,distance,gap,blocked});
      }
    }
    return results;
  });
  assert.equal(checks.length,12);
  for(const check of checks){
    console.log(check.id,check.row,check.distance.toFixed(2),check.gap.toFixed(3),check.blocked);
    assert(check.distance>2 && check.gap>.05 && !check.blocked,JSON.stringify(check));
  }
  assert.deepEqual(errors,[]);
}finally{await browser.close()}
