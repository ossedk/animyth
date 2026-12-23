// Run from prototype, using the Playwright environment for first-clash-check.
// Each realm × bridge on both screens. Over the two screens all 36 element
// directions occur. Optional --out=/tmp/dir writes contact sheets.
// --roster instead exercises all 50 additions as attacker and defender.
// The draw timer is CPU submission time in emulation, not a hardware FPS claim.
import {strict as assert} from 'node:assert';
import {mkdirSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {launch,freshPage} from './isolated-game.mjs';
import {reactionOf} from '../clash-detail.mjs';

const out=process.argv.find(v=>v.startsWith('--out='))?.slice(6);
if(out)mkdirSync(out,{recursive:true});
const roster={
  ember:['cindrel','pyrrit','scoriax','scuttlejaw'],
  tide:['rillik','leviarch','tovo','revling'],
  grove:['mossum','dewlap','yggrum','verdantler'],
  lumen:['filament','prismane','novaryn','halowl'],
  veil:['mirrow','silkin','nihilune','lunessa'],
  bastion:['aegisaur','tuffel','clapper','citadrel'],
};
const realms=Object.keys(roster);
const cases=[],mixes=new Set();
for(const [mobile,width,height] of [[0,1280,720],[1,402,714]]){
  for(const [i,place] of realms.entries())for(let lane=0;lane<3;lane++){
    const other=realms[(i+lane+mobile*3)%6];
    const ids=[roster[place][(i+lane+mobile)%4],roster[other][(i+lane+mobile+1)%4]];
    cases.push({width,height,place,lane,ids,reaction:reactionOf(place,other)??place});
    mixes.add(place+'/'+other);
  }
}
assert.equal(mixes.size,36);
if(process.argv.includes('--roster')){
  await import('../wayhome-cards.js');
  const cards=globalThis.AnimythHomeCards;
  assert.equal(cards.length,50);
  cases.length=0;mixes.clear();
  for(let i=0;i<25;i++){
    const [[,place,a],[,other,b]]=[cards[i],cards[i+25]];
    const size=i<13?[402,714]:[1280,720];
    cases.push({width:size[0],height:size[1],place,lane:i%3,ids:[a,b].map(id=>id.toLowerCase()),reaction:reactionOf(place,other)??place});
    mixes.add(place+'/'+other);
  }
  assert.equal(new Set(cases.flatMap(c=>c.ids)).size,50);
}
const browser=await launch();
const faults=[],timings={},counts={};
let probes=0;
try{
  let page,errors;
  for(const [index,sample] of cases.entries()){
    const {width,height,place,lane,ids,reaction}=sample;
    if(index%9===0 || cases[index-1].width!==width){
      if(page){await page.context().close();assert.deepEqual(errors,[]);}
      ({page,errors}=await freshPage(browser,width,height,{ember:5},false,'',async tab=>{
        await tab.addInitScript(()=>{globalThis.AnimythWayHome=true;});
        const bundle=process.env.ANIMYTH_ARENA_BUNDLE;
        if(bundle)await tab.route(/\/arena\.bundle\.js/,request=>request.fulfill({path:bundle}));
      }));
      await page.locator('.world-play').first().click();
      await page.waitForSelector('#arenaStage[data-renderer=ready]');
      await page.waitForFunction(()=>window.Animyth.arena.stats()?.triangles>100);
    }
    const report=await page.evaluate(async({place,lane,ids,reaction,save})=>{
      const {arena,cards}=Animyth;
      for(const id of ids)if(!cards[id])throw Error('Missing card '+id);
      const neighbours=[[['ombi','bulo'],['askefroe','glimmo'],['pebblo','nubbin']],
        [['brontik','pipple'],['nyxie','glintfin'],['agerly','olumo']]];
      const reserves=[['skifer'],['cindervale']];
      arena.rest([...ids,...reserves.flat(),...neighbours.flat(2)]);
      arena.setPlace(place);
      const limit=performance.now()+12000;
      while(!arena.placeReady()){
        if(performance.now()>limit)throw Error(place+' scenery never arrived');
        await new Promise(resolve=>setTimeout(resolve,30));
      }
      const problem=new Set(),contacts={},times=[],triangles=[];
      let frames=0,probes=0,view;
      const stats=await arena.film(...ids,{lane,frames:15,cols:5,from:.55,to:3.35,neighbours,reserves,
        damage:[2,3],fallen:[false,true],onDraw:ms=>times.push(ms),
        onFrame({camera,scene,duel,sightRay,at}){
          // The blows land one after the other: watch until just after the last of them.
          if(!duel||at>duel.plan.last+.24)return;
          frames++;view=duel.view;
          triangles.push(arena.stats().triangles);
          const ignore=new Set(duel.pieces.flatMap(p=>[p.rig.root,p.contact])),solids=[];
          scene.traverseVisible(mesh=>{
            if(!mesh.isMesh||mesh.material?.transparent)return;
            // What an attack throws is meant to touch the body it hits. Scenery and staging must still keep clear.
            if(mesh.name==='signature-thing'||mesh.name==='debris')return;
            for(let obj=mesh;obj;obj=obj.parent)if(ignore.has(obj))return;
            solids.push(mesh);
          });
          function inspect(mark,id,checkRay=false){
            if(checkRay){
              probes++;
              const ray=mark.clone().sub(camera.position);
              sightRay.camera=camera;sightRay.far=ray.length()-.22;sightRay.set(camera.position,ray.normalize());
              const hit=sightRay.intersectObjects(solids,false)[0];
              if(hit)problem.add('blocked '+id+' by '+(hit.object.name||hit.object.parent?.name||hit.object.geometry?.type)+' at '+at.toFixed(2));
            }
            const pos=mark.project(camera);
            if(!Number.isFinite(pos.x+pos.y+pos.z)||Math.abs(pos.x)>1||Math.abs(pos.y)>1||Math.abs(pos.z)>1)
              problem.add('outside '+id+' at '+at.toFixed(2));
          }
          for(const piece of duel.pieces){
            if(!piece.rig.root.visible || piece.seal)problem.add('hidden '+piece.id);
            if(piece.rig.root.scale.x<.1)continue;
            for(const lift of [.18,.52,.79]){
              const mark=piece.current.clone();mark.y+=lift*piece.rig.anatomy.height;
              inspect(mark,piece.id+' '+lift,true);
            }
          }
          for(const sprite of scene.children){
            if(sprite.name==='duel-contact'){
              if(sprite.userData.reaction!==reaction)problem.add('material '+sprite.userData.reaction+' expected '+reaction);
              const id=sprite.userData.attacker;
              contacts[id]??=at;
              inspect(sprite.position.clone(),id+' contact',true);
            }
            if(['duel-hearts','duel-damage'].includes(sprite.name)&&sprite.visible&&sprite.material.opacity>.1)
              inspect(sprite.position.clone(),sprite.name);
          }
        }});
      const img=document.getElementById('filmSheet');
      const jpg=save?img.src:null;
      img.remove();
      // Both must strike, and the one that falls must have struck first.
      if(frames<4||!contacts[ids[0]]||!contacts[ids[1]]||contacts[ids[1]]>contacts[ids[0]])problem.add('missing or delayed contact');
      return {probes,view,contacts,triangles,times,problem:[...problem],styles:stats.styles,jpg};
    },{place,lane,ids,reaction,save:!!out});
    const {jpg,triangles,times,...detail}=report;
    probes+=detail.probes;
    if(out)writeFileSync(resolve(out,[width,place,lane,...ids].join('-')+'.jpg'),Buffer.from(jpg.split(',')[1],'base64'));
    (timings[width]??=[]).push(...times);
    (counts[width]??=[]).push(...triangles);
    if(detail.problem.length)faults.push({index,...sample,problem:detail.problem});
    console.log(JSON.stringify({index,...sample,peakTriangles:Math.max(...triangles),...detail}));
  }
  assert.deepEqual(errors,[]);
  for(const [width,values] of Object.entries(timings)){
    const p95=x=>x.sort((a,b)=>a-b)[Math.ceil(.95*x.length)-1];
    console.log({width,draws:values.length,p95DrawMs:p95(values),p95Triangles:p95(counts[width]),peakTriangles:Math.max(...counts[width])});
  }
  assert.deepEqual(faults,[]);
  console.log('PASS',cases.length,'shots,',probes,'sightlines,',new Set(cases.flatMap(c=>c.ids)).size,'fighters,',mixes.size,'element directions');
}finally{await browser.close()}
