// Run from prototype with the Playwright environment used for first-clash-check.
// Use --webkit for a phone, otherwise Chromium desktop. Each fighter is both
// attacker and defender. No network, sound or write to a player profile.
import {strict as assert} from 'node:assert';
import {createRequire} from 'node:module';
import {launch,freshPage} from './isolated-game.mjs';
import {reactionOf} from '../clash-detail.mjs';
import '../cards.js';

const {cards,factions}=globalThis.Animyth;
const teams=Object.keys(factions);
const groups=teams.map(f=>Object.keys(cards).filter(id=>cards[id].faction===f));
assert(groups.every(g=>g.length===25));
const pairs=[];
for(let round=0;round<3;round++) {
  for(let i=0;i<teams.length;i++) for(let j=i+1;j<teams.length;j++) {
    pairs.push([groups[i].shift(),groups[j].shift()]);
  }
}
for(let n=0;n<5;n++)for(const g of groups)pairs.push(g.splice(0,2));
assert.equal(new Set(pairs.flat()).size,150);
const phone=process.argv.includes('--webkit');
const {webkit}=createRequire(import.meta.url)('playwright');
const browser=phone?await webkit.launch():await launch();
const attacks=new Set(),defences=new Set(),matches=new Set(),faults=[];
try {
  let page,errors;
  for(let i=0;i<pairs.length;i++) {
    if(i%15===0){
      if(page){await page.context().close();assert.deepEqual(errors,[]);}
      ({page,errors}=await freshPage(browser,phone?402:1366,phone?714:768,{ember:5},false,''));
      await page.locator('.world-play').first().click();
      await page.waitForSelector('#arenaStage[data-renderer=ready]');
      await page.waitForFunction(()=>window.Animyth.arena.stats()?.triangles>100);
    }
    const ids=pairs[i];
    const trial=await page.evaluate(async({ids,lane})=>{
      const arena=Animyth.arena;
      arena.rest([]);
      const views={},checks=new Set(),outside=new Set();
      let sampled=0,peak=0;
      const result=await arena.film(...ids,{frames:13,cols:4,lane,from:.32,onFrame({scene,camera,duel}){
        if(!duel)return;
        sampled++;
        peak=Math.max(peak,arena.stats().triangles);
        for(const actor of duel.pieces){
          if(actor.rig?.root.visible && !actor.seal && actor.rig.anatomy)checks.add(actor.id);
        }
        for(const sprite of scene.children){
          if(sprite.name==='duel-contact'){
            const {attacker,reaction}=sprite.userData;
            const pos=sprite.position.clone().project(camera);
            if(!Number.isFinite(pos.x+pos.y+pos.z)||Math.abs(pos.x)>1||Math.abs(pos.y)>1||Math.abs(pos.z)>1)outside.add(attacker);
            views[attacker]=reaction;
          }
          if(!['duel-hearts','duel-damage'].includes(sprite.name)||!sprite.visible||sprite.material.opacity<.1)continue;
          const pos=sprite.position.clone().project(camera);
          if(!Number.isFinite(pos.x+pos.y+pos.z)||Math.abs(pos.x)>1||Math.abs(pos.y)>1)outside.add(sprite.name);
        }
      }});
      document.getElementById('filmSheet')?.remove();
      return {views,rigs:[...checks],outside:[...outside],sampled,peak,styles:result.styles};
    },{ids,lane:i%3});
    const from=cards[ids[0]].faction,to=cards[ids[1]].faction;
    const reaction=reactionOf(from,to)??from;
    for(const [side,id] of ids.entries()) {
      if(trial.views[id]!==reaction||!trial.rigs.includes(id)||trial.outside.length){
        faults.push([i,ids,trial]); console.log('FAIL',JSON.stringify(faults.at(-1)));break;
      }
      attacks.add(id);defences.add(ids[1-side]);
      matches.add([cards[id].faction,cards[ids[1-side]].faction].join('/'));
    }
    console.log(JSON.stringify({i,ids,reaction,...trial}));
  }
  assert.deepEqual(errors,[]);
  assert.equal(faults.length,0);
  assert.equal(attacks.size,150);
  assert.equal(defences.size,150);
  assert.equal(matches.size,36);
  console.log('PASS',browser.browserType().name(),attacks.size,'attackers',defences.size,'defenders',matches.size,'element directions',pairs.length,'duels');
}finally{await browser.close()}
