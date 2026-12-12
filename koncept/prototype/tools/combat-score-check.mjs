// Serve koncept/ as the root so unbundled Three modules are available.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import {strikes,setStrike} from '../strike-keys.mjs';
import {score,gestureAt,celebration} from '../combat-score.mjs';
const require=createRequire(import.meta.url);
const {chromium}=require('playwright');
const ids=require('../site/legends.json').map(card=>card.id);
const bank=new URL('../assets/audio/strikes/',import.meta.url);
const takes=readFileSync(new URL('generations.tsv',bank),'utf8').trim().split(/\r?\n/).map(line=>line.split('\t'));
assert.deepEqual(takes.map(([key])=>key).sort(),ids.map(id=>'strikes/'+id).sort());
assert.equal(new Set(takes.map(([,take])=>{assert.ok(take);return take})).size,ids.length);
const hashes=ids.map(id=>{
 const bytes=readFileSync(new URL(id+'.mp3',bank));
 assert.ok(bytes.length>0,id);
 return createHash('sha256').update(bytes).digest('hex');
});
assert.equal(new Set(hashes).size,ids.length,'Every creature needs a distinct strike sound');
assert.deepEqual(Object.keys(score).sort(),[...ids].sort());
assert.deepEqual(Object.keys(strikes).sort(),[...ids].sort());
assert.equal(new Set(Object.values(strikes).map(s=>JSON.stringify(s.frames))).size,150);
for(const s of Object.values(strikes)){
 assert.equal(s.times.length,6);
 assert.equal(s.times[3],.59);
 s.times.forEach((t,i)=>{
   assert(!i||t>s.times[i-1]);
   setStrike({set(...values){assert.deepEqual(values.slice(0,3),s.frames[i])}},s,t);
 });
}
const profiles=Object.values(score);
assert.equal(new Set(profiles.map(s=>[s.gesture,s.mark,s.joy].join())).size,150);
assert.equal(new Set(profiles.map(s=>[s.pitch,s.mark,s.ratio].join())).size,150);
assert.equal(new Set(profiles.map(s=>[s.gesture,s.peak,s.mark,s.side].join())).size,150);
for(const s of profiles)for(let f=0;f<=60;f++){
 const p=f/60;
 for(const n of [...Object.values(gestureAt(s,p)),...Object.values(celebration(s,p))]){
   assert(Number.isFinite(n));
   if(!f||f===60)assert(Math.abs(n)<.00001);
 }
}
const url=new URL(process.argv[2]||'http://127.0.0.1:18871/prototype/');
assert(['localhost','127.0.0.1'].includes(url.hostname));
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--enable-unsafe-swiftshader']});
try {
 const p=await browser.newPage();
 await p.route('**/pose-test',route=>route.fulfill({contentType:'text/html',body:'<script type="importmap">{"imports":{"three":"../showcase/vendor/three/build/three.module.min.js"}}</script><script src="cards.js"></script><script src="sound.js"></script><button>Play</button>'}));
 await p.goto(new URL('pose-test',url).href);
 await p.evaluate(()=>document.querySelector('button').onclick=()=>Animyth.soundscape.start());
 await p.locator('button').click();
 for(let start=0;start<ids.length;start+=5){
   const count=await p.evaluate(async keys=>{
    const {buildLegendModel,loadLegendModels,restLegends}=await import('./legend-models.mjs');
    const {fighters}=await import('./roster-moves.mjs');
    const {score}=await import('./combat-score.mjs');
    await loadLegendModels(keys);
    for(const id of keys){
      const rig=buildLegendModel(id);
      let changes=0,previous='';
      for(const action of ['attack','cheer','hit','idle']){
        for(const progress of [0,.28,.41,.59,.75,.9,1]){
          rig.pose({t:.1+progress,action,progress,style:fighters[id].profile,charged:false,facing:1,hand:score[id].side});
          rig.root.updateMatrixWorld(true);
          let sample='';
          rig.root.traverse(n=>{
            if(!n.matrixWorld.elements.every(Number.isFinite))throw Error(id+' '+action+' invalid pose');
            if(n.isBone)sample+=n.quaternion.toArray().map(n=>n.toFixed(3)).join();
          });
          if(action==='attack'&&sample!==previous)changes++;
          previous=sample;
        }
      }
      if(changes<2)throw Error(id+' static rig');
      Animyth.soundscape.signature(score[id],1,.6,false);
    }
    restLegends([]);
    return keys.length;
   },ids.slice(start,start+5));
   if((start+count)%25===0)console.log(start+count,'rigs checked');
 }
} finally {await browser.close()}
