// Exercise the rendered duel timeline in Moon Court. REEF=1 checks the camera
// in Rising Tide with Pebblo, Skimmit and occupied neighbouring bridges.
// ARENAS=1 checks every bridge and includes Leviarch vs Aegisaur on the east bridge.
import {score} from '../combat-score.mjs';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const require=createRequire(import.meta.url);
const {chromium}=require('playwright');
require('../cards.js');
const url=new URL(process.argv[2]||'http://127.0.0.1:18854/');
assert(['127.0.0.1','localhost'].includes(url.hostname));
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--use-angle=metal','--enable-unsafe-swiftshader']});
try {
 const all=process.env.ALL_DUELS==='1';
 const roster=require('../site/legends.json');
 // Keep each batch short so the exercise itself doesn't retain 150 models.
 const arenas=process.env.ARENAS==='1';
 const batches=arenas?[[390,740,0],[1440,840,0]]:process.env.REEF==='1'?[[390,740,0],[1440,840,0],[844,390,0],[1920,850,0]]:all?Array.from({length:10},(_,i)=>[i%2?1440:390,i%2?900:740,i]):[[390,740,0],[1440,900,0]];
 for(const [width,height,batch] of batches){
  if(all && process.env.WIDTH && width!==Number(process.env.WIDTH))continue;
  const touch=width<500,errors=[];
  const p=await browser.newPage({viewport:{width,height},hasTouch:touch,isMobile:touch,reducedMotion:'no-preference'});
  await p.route('**/*',r=>new URL(r.request().url()).origin===url.origin?r.continue():r.abort());
  p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)});
  p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
  const click=selector=>touch?p.locator(selector).first().tap():p.locator(selector).first().click();
  await p.addInitScript(deck=>{
   if(localStorage.getItem('journey-start'))return;
   localStorage.setItem('journey-start','1');
   const put=(key,o)=>localStorage.setItem('animyth.'+key+'.v1',JSON.stringify(o));
   for(const k of ['intro','cardLesson','packLesson','elementLesson','awakenLesson'])put(k,1);
   put('campaign',{ember:7,grove:7,bastion:7,lumen:7,veil:6});
   put('awakener',{name:[3,10],outfit:'dragonscale',realm:'grove',call:'guard',sigil:'star',companion:'mossum',portrait:'assets/awakener/ready/tan-curly-chestnut-grove-mossum.webp'});
   localStorage.setItem('animyth.collection.v3',JSON.stringify({starterOpened:6,deck,matches:48,wins:52,cards:Object.fromEntries(deck.map(id=>[id,{copies:1,finish:'foil'}])),bond:{forgepup:9}}));
   const pass={plays:[],wake:null,call:null};
   put('solo',{seed:2,id:'17777777-2',index:0,path:'veil-6',deck,gifts:[],call:'guard',realm:'grove',rounds:Array(4).fill(pass),plan:{plays:[{id:'forgepup',lane:0}],wake:null,call:0}});
  },['forgepup',...Animyth.starterDeck.slice(1)]);
  await p.goto(url.href,{waitUntil:'domcontentloaded'});
  await p.waitForSelector('.world-play');
  await click('.world-play');
  await p.waitForSelector('.is-planned');

  await p.waitForFunction(()=>window.Animyth?.arena?.film);
  await p.evaluate(()=>{
    const sound=Animyth.soundscape,original=sound.signature;
    sound.start();window.heard=[];
    sound.signature=(s,lane,w,joy,side)=>{
      const played=original(s,lane,w,joy,side);
      window.heard.push([s.gesture,s.mark,s.joy,joy,!!played]);
      return played;
    };
  });
  if(arenas||process.env.REEF==='1'){
   // The restored match already loaded Veil. Ember is the base scenery.
   for(const realm of arenas?['ember','veil','grove','bastion','lumen','tide']:['tide']){
    const loaded=realm==='ember'||realm==='veil'?null:p.waitForResponse(r=>r.url().includes('/places/'+realm+'-bridge.glb')&&r.ok());
    await p.evaluate(id=>Animyth.arena.setPlace(id),realm);
    if(loaded)await (await loaded).finished();
    await p.waitForTimeout(1450);
    for(const lane of [2,0,1]){
     const audit=await p.evaluate(async ({lane,large})=>{
       const neighbours=[
         [['forgepup'],[large?'oldbough':'leviarch','mossum'],['tuffel']],
         [['tuffel'],['lunessa','forgepup'],['mossum']]
       ];
       const blocked=[];
       let frames=0;
       const pair=large?['leviarch','aegisaur']:['pebblo','skimmit'];
       await Animyth.arena.film(...pair,{lane,frames:12,cols:4,neighbours,fallen:large?[true,false]:[false,false],
         onFrame({camera,scene,duel,sightRay,at}){
           if(!duel)return;
           frames++;
           // A single-sided arch can wrap around the camera without producing a hit.
           if(lane!==1 && (lane-1)*(camera.position.x-duel.middle.x)>0)
             blocked.push([at.toFixed(2),'camera outside bridge']);
           // Sample both bodies against the visible scenery and occupied neighbouring lanes.
           const skip=new Set(duel.pieces.flatMap(p=>[p.rig.root,p.card.group,p.contact]));
           const solids=[];
           scene.traverseVisible(mesh=>{
             if(!mesh.isMesh||mesh.material?.transparent)return;
             for(let obj=mesh;obj;obj=obj.parent)if(skip.has(obj))return;
             solids.push(mesh);
           });
           for(const piece of duel.pieces)for(const lift of [.32,.74]){
             const mark=piece.current.clone();mark.y+=lift;
             const ray=mark.clone().sub(camera.position);
             sightRay.camera=camera;
             sightRay.far=ray.length()-.22;
             sightRay.set(camera.position,ray.normalize());
             const hit=sightRay.intersectObjects(solids,false)[0];
             if(hit)blocked.push([at.toFixed(2),piece.id,lift,hit.object.name,hit.distance.toFixed(2)]);
           }
         }
       });
       return {frames,blocked};
     },{lane,large:arenas && lane===2});
     console.log(width,realm,lane,audit.frames,JSON.stringify(audit.blocked));
     if(process.env.SHOTS){
       const data=await p.locator('#filmSheet').getAttribute('src');
       (await import('node:fs')).writeFileSync(process.env.SHOTS+'/'+(arenas?realm:'reef')+'-'+lane+'-'+width+'.jpg',Buffer.from(data.split(',')[1],'base64'));
     }
     await p.evaluate(()=>document.getElementById('filmSheet')?.remove());
     assert(audit.frames>=9);
     assert.deepEqual(audit.blocked,[]);
    }
   }
   assert.deepEqual(errors,[]);
   await p.close();
   continue;
  }
  const cases=all?Array.from({length:batch%2?7:8},(_,i)=>{
    const at=Math.floor(batch/2)*15+(batch%2?8:0)+i;
    return [roster[at].id,roster[at+75].id,at%3];
  }):[['forgepup','mirrow',0],['wispin','mossum',1],['lunessa','tuffel',2]];
  for(const [a,b,lane] of cases){
    const summary=await p.evaluate(async([a,b,lane,phone])=>{
      window.heard=[];
      const told=await Animyth.arena.film(a,b,{frames:phone?6:12,cols:phone?2:4,lane,damage:[2,3],fallen:[false,true],crop:.84});
      const img=document.getElementById('filmSheet');await img.decode();
      return {styles:told.styles,heard:window.heard};
    },[a,b,lane,touch]);
    assert.equal(summary.heard.filter(s=>!s[3]).length,2,'One accent for each strike');
    assert.equal(summary.heard.filter(s=>s[3]).length,1,'One victory call');
    assert(summary.heard.filter(s=>!s[3]).every(s=>s[4]),'Missing strike for '+a+' vs '+b+' '+JSON.stringify(summary.heard));
    const accent=id=>[score[id].gesture,score[id].mark,score[id].joy].join();
    const strikes=summary.heard.filter(s=>!s[3]).map(s=>s.slice(0,3).join()).sort();
    assert.deepEqual(strikes,[accent(a),accent(b)].sort(),'Each fighter plays its own accent');
    assert.equal(summary.heard.find(s=>s[3]).slice(0,3).join(),accent(a),'Survivor celebrates');
    console.log(width,a,b,JSON.stringify(summary));
    if(process.env.SHOTS){
      const data=await p.locator('#filmSheet').getAttribute('src');
      (await import('node:fs')).writeFileSync(process.env.SHOTS+'/duel-'+a+width+'.jpg',Buffer.from(data.split(',')[1],'base64'));
    }
    await p.evaluate(()=>document.getElementById('filmSheet')?.remove());
  }
  assert.deepEqual(errors,[]);
  await p.close();
 }
}finally{await browser.close()}
