// Check the original skeletons, the fast path and failed full-motion files.
// Run from koncept/prototype with the same Playwright env as first-choice-check.
import {createRequire} from 'node:module';
import {existsSync,statSync,writeFileSync,mkdirSync} from 'node:fs';
import {resolve,join} from 'node:path';
import assert from 'node:assert/strict';
import {launch,origin} from './isolated-game.mjs';
const require=createRequire(import.meta.url);
const root=resolve('..'), output=resolve('../../reports/Animyth-six/start');
const ids=require('../site/legends.json').map(c=>c.id);
assert.equal(ids.length,150);
mkdirSync(output,{recursive:true});
const browser=await launch();
try {
  for(const mobile of [false,true]) {
    const viewport=mobile?{width:402,height:714}:{width:1400,height:900};
    const p=await browser.newPage({isMobile:mobile,hasTouch:mobile,viewport,screen:viewport,serviceWorkers:'block'});
    const files=[],errors=[];
    p.on('pageerror',err=>errors.push(err.message));
    let missing=false;
    await p.route('**/*',r=>{
      const u=new URL(r.request().url()), path=resolve(root,'.'+u.pathname);
      if(u.origin!==origin||r.request().method()!=='GET')return r.abort();
      if(u.protocol==='blob:')return r.continue();
      if(u.pathname==='/prototype/size')return r.fulfill({contentType:'text/html',body:'<script type="importmap">{"imports":{"three":"../showcase/vendor/three/build/three.module.min.js"}}</script><script src="cards.js"></script>'});
      if(!path.startsWith(root+'/')||!existsSync(path)||!statSync(path).isFile())return r.abort();
      if(path.endsWith('.glb')){
        if(missing && path.includes('-full.'))return r.fulfill({status:404});
        files.push({name:u.pathname.split('/').pop(),bytes:statSync(path).size});
      }
      return r.fulfill({path,...(path.endsWith('.mjs')?{contentType:'text/javascript'}:{})});
    });
    await p.goto(origin+'/prototype/size');
    const heights=await p.evaluate(async mobile=>{
      const T=await import('three'),L=await import('./legend-models.mjs');
      const renderer=new T.WebGLRenderer();
      if(mobile)L.packedPictures(renderer);
      window.checkBody=async (id,classic)=>{
        // A second caller, like the battle opening while a preview is loading.
        await Promise.all([L.loadLegendModels([id],{classic}),L.loadLegendModels([id],{classic})]);
        const rig=L.buildLegendModel(id,{classic});
        const height=new T.Box3().setFromObject(rig.root).getSize(new T.Vector3()).y;
        for(const action of ['idle','attack','hit','cheer','fall']){
          for(const progress of [0,.45,.6,1]){
            rig.pose({t:.1+progress,action,progress,facing:1,hand:1,power:.4,style:'strike'});
            rig.root.updateMatrixWorld(true);
            rig.root.traverse(n=>{if(!n.matrixWorld.elements.every(Number.isFinite))throw Error(id+' '+action)});
          }
        }
        L.restLegends([]);
        if(L.legendReady(id))throw Error('Still cached '+id);
        return {height,full:!!rig.full};
      };
      return L.stanceHeight;
    },mobile);
    const diff={};
    for(const id of ids){
      const offset=files.length;
      const body=await p.evaluate(id=>window.checkBody(id,false),id);
      assert.equal(files.length-offset,1,id+' normal load');
      if(!heights[id])continue;
      assert(body.full && files.at(-1).name.startsWith(id+'-full.'),id);
      const base=await p.evaluate(id=>window.checkBody(id,true),id);
      assert(Math.abs(base.height-heights[id])<.00005,JSON.stringify({id,base,expected:heights[id]}));
      assert.equal(files.length-offset,2,id+' comparison');
      diff[id]={saved:files.at(-1).bytes,actual:files[offset].bytes,height:base.height};
    }
    missing=true;
    for(const id of ['rillik','mossum']){
      const fallback=await p.evaluate(id=>window.checkBody(id,false),id);
      assert(!fallback.full && files.at(-1).name.startsWith(id+'-tripo.'),id+' fallback');
    }
    assert.deepEqual(errors,[]);
    const savings=Object.values(diff).reduce((sum,d)=>sum+d.saved,0);
    const row={mobile,checked:ids.length,fast:Object.keys(diff).length,savings,diff,errors};
    writeFileSync(join(output,'rigs-'+(mobile?'mobile':'desktop')+'.json'),JSON.stringify(row,null,2));
    console.log({mobile,savings,checked:ids.length,fast:row.fast});
    await p.close();
  }
}finally{await browser.close()}
