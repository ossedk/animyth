// Compare the actual packed PCF maps byte for byte, including a moving Tripo
// caster. Load only local Three and terrain modules, never the game or sound.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { existsSync, realpathSync } from 'node:fs';
import { resolve } from 'node:path';
const { chromium,webkit } = createRequire(import.meta.url)('playwright');
const origin='http://127.0.0.1:8653';
const root=realpathSync(resolve(import.meta.dirname,'../..'));
for (const mobile of [true,false]) {
  const browser=mobile ? await webkit.launch() :
    await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--enable-unsafe-swiftshader','--mute-audio']});
  try {
    const page=await browser.newPage({viewport: mobile ? {width:402,height:714} : {width:1366,height:768},isMobile:mobile,hasTouch:mobile});
    const errors=[];
    page.on('pageerror',err=>errors.push(err.message));
    page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text())});
    await page.route('**/*',r=>{
      const u=new URL(r.request().url()), path=resolve(root,'.'+u.pathname);
      if(u.protocol==='blob:'&&u.origin===origin)return r.continue();
      if(u.origin!==origin||r.request().method()!=='GET')return r.abort();
      if(u.pathname==='/prototype/test')return r.fulfill({contentType:'text/html',body:
        '<script type="importmap">{"imports":{"three":"../showcase/vendor/three/build/three.module.min.js"}}</script>'});
      return existsSync(path)&&realpathSync(path).startsWith(root+'/')?r.fulfill({path}):r.abort();
    });
    await page.goto(origin+'/prototype/test');
    const rows=await page.evaluate(async()=>{
      const T=await import('three');
      const {loadTripoTerrain,buildMatchTerrain,places,haloTexture}=await import('./match-terrain.mjs');
      const {referenceCamera}=await import('./arena-overview.mjs');
      const {GLTFLoader}=await import('../showcase/vendor/three/addons/loaders/GLTFLoader.js');
      const {MeshoptDecoder}=await import('../showcase/vendor/three/addons/libs/meshopt_decoder.module.js');
      const scene=new T.Scene(),camera=referenceCamera(), renderer=new T.WebGLRenderer();
      renderer.setSize(480,270);
      renderer.info.autoReset=false;
      renderer.shadowMap.enabled=true;
      renderer.shadowMap.type=T.PCFSoftShadowMap;
      let updates=0;
      const terrain=buildMatchTerrain(scene,haloTexture(),await loadTripoTerrain(),()=>updates++);
      const sun=scene.children.find(o=>o.isDirectionalLight&&o.castShadow);
      const fighter=(await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync('assets/cindrel-tripo.glb')).scene;
      const bounds=new T.Box3().setFromObject(fighter);
      fighter.scale.multiplyScalar(1.5/bounds.getSize(new T.Vector3()).y);
      fighter.traverse(o=>{if(o.isMesh)o.castShadow=true;});
      scene.add(fighter);
      function frame(){
        renderer.info.reset();
        renderer.render(scene,camera);
        const map=sun.shadow.map;
        const rgba=new Uint8Array(map.width*map.height*4);
        renderer.readRenderTargetPixels(map,0,0,map.width,map.height,rgba);
        return {depth:new Uint32Array(rgba.buffer),triangles:renderer.info.render.triangles};
      }
      function different(a,b){
        let diff=0;
        for(let i=0;i<a.depth.length;i++) if(a.depth[i]!==b.depth[i])diff++;
        return diff;
      }
      const rows=[];
      for (const id of [...Object.keys(places),'ember']) {
        const expected=updates+(id==='ember'?1:2);
        terrain.setPlace(id);
        const until=performance.now()+15000;
        while (updates<expected) {
          if(performance.now()>until)throw Error('Missing terrain for '+id);
          await new Promise(done=>setTimeout(done,25));
        }
        fighter.position.set(0,1.3,0);
        const baked=frame(), restored=frame();
        fighter.position.x=4;
        const moving=frame();
        terrain.setPlace(id);
        const fresh=frame();
        rows.push({id,resolution:sun.shadow.map.width,first:baked.triangles,steady:restored.triangles,
          diff:different(baked,restored),movement:different(restored,moving),movedDiff:different(moving,fresh)});
      }
      const beforeLoss=frame();
      const ext=renderer.getContext().getExtension('WEBGL_lose_context');
      await new Promise((done,fail)=>{
        const timer=setTimeout(()=>fail(Error('WebGL did not recover')),10000);
        renderer.domElement.addEventListener('webglcontextrestored',()=>{
          clearTimeout(timer);
          done();
        },{once:true});
        renderer.domElement.addEventListener('webglcontextlost',event=>{
          event.preventDefault();
          setTimeout(()=>ext.restoreContext(),250);
        },{once:true});
        ext.loseContext();
      });
      renderer.shadowMap.enabled=true;
      renderer.shadowMap.type=T.PCFSoftShadowMap;
      renderer.info.autoReset=false;
      const first=frame(),steady=frame();
      if (different(first,beforeLoss)||different(steady,beforeLoss)||first.triangles<=steady.triangles)
        throw Error('Static shadows did not rebuild after context loss');
      // Simulate denied GPU storage. Original Three shadows must stay enabled.
      terrain.setPlace('ember');
      renderer.copyFramebufferToTexture=()=>{throw Error('simulated unavailable texture');};
      const rejected=frame(),fallback=frame();
      if (different(fallback,beforeLoss)||rejected.triangles!==fallback.triangles)
        throw Error('Missing direct-shadow fallback');
      renderer.dispose();
      return rows;
    });
    console.table(rows);
    assert.deepEqual(errors,[]);
    for (const row of rows) {
      assert.equal(row.resolution,mobile?1024:2048);
      assert.equal(row.diff,0);
      assert.equal(row.movedDiff,0);
      assert(row.movement>0);
      assert(row.first>row.steady+10000);
    }
  } finally { await browser.close(); }
}
