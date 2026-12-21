// Local, isolated scene probes for the public reveal chain, wake, Twin,
// Guard, portrait-only encounters, and reduced motion. See isolated-game.mjs.
import {strict as assert} from 'node:assert';
import {mkdirSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {launch,freshPage} from './isolated-game.mjs';

const out=process.argv.find(v=>v.startsWith('--out='))?.slice(6);
if(out)mkdirSync(out,{recursive:true});
const browser=await launch();
try{
  const {page,errors}=await freshPage(browser,402,714,{ember:5},false,'',async tab=>{
    await tab.addInitScript(()=>{globalThis.AnimythWayHome=true;});
    const bundle=process.env.ANIMYTH_ARENA_BUNDLE;
    if(bundle)await tab.route(/\/arena\.bundle\.js/,request=>request.fulfill({path:bundle}));
  });
  await page.locator('.world-play').first().click();
  await page.waitForSelector('#arenaStage[data-renderer=ready]');
  await page.waitForFunction(()=>window.Animyth.arena.stats()?.triangles>100);
  await page.evaluate(async()=>{
    const {arena,battle}=Animyth;
    const teams=[['scoriax','pyrrit','mirrow'],['revling','skifer','mossum']];
    await arena.prepare([...teams.flat(),'ombi','tuffel','leviarch']);
    window.renderTrial=async kind=>{
      const state=battle.createMatch(0,{bridges:true,wayHome:true,traits:[],random:()=>.5});
      state.round=6;
      const plans=teams.map((hand,i)=>{
        Object.assign(state.sides[i],{hand:hand.slice(),deck:['ombi','tuffel'],energy:7});
        const plays=hand.map((id,lane)=>({id,lane}));
        return {plays:!i && kind==='reverse' ? plays.reverse() : plays};
      });
      const result=battle.resolveRound(state,plans);
      const reveal=result.phases.find(p=>p.name==='reveal');
      let {state:view}=reveal,phase=reveal;
      const wake=kind==='wake';
      if(wake){
        const ids=['ombi','tuffel','leviarch'];
        view.sides[0].board=ids.map(id=>[{id,power:4,life:5,awake:true}]);
        phase={name:'awaken',events:ids.map((id,lane)=>({type:'wake',id,lane,side:0}))};
      }
      if(kind==='guard'||kind==='portrait'){
        const cold=kind==='portrait';
        const id=cold?'tovo':'ombi';
        if(cold)AnimythHomeAssets[id]={...AnimythHomeAssets[id],model:false};
        view.sides[0].board[1]=[{id,power:4,life:1}];
        view.sides[1].board[1]=[{id:'tuffel',power:5,life:0},{id:'skifer',power:3,life:3}];
        phase={name:'clash',events:[{type:'hit',lane:1,ids:[id,'tuffel'],damage:[5,8],fallen:[false,true],
          guarded:[true,false],lifeBefore:[4,6],twin:[true,false],carry:[{id:'skifer',damage:2,fallen:false},null]}]};
      }
      arena.sync(view,phase);
      const seen=new Set(),positions=new Set();
      const names=['reveal-link','ability-gain','missed-link','duel-contact','duel-hearts','duel-damage','portrait-seal'];
      await arena.film(null,null,{current:true,frames:18,cols:6,from:.08,to:wake?1.46:2.52,
        onFrame({camera,scene}){
          positions.add(camera.position.toArray().map(x=>x.toFixed(3)).join());
          for(const node of scene.children){
            if(!names.includes(node.name)||!node.visible)continue;
            const data=node.userData;
            seen.add([node.name,data.from,data.to,data.id,data.value,data.attacker].filter(Boolean).join(' '));
          }
        }});
      const img=document.getElementById('filmSheet');
      const jpg=img.src;
      img.remove();
      return {events:[...seen],camera:positions.size,jpg};
    };
  });
  for(const kind of ['forward','reverse','wake','guard','portrait','reduced']){
    if(kind==='reduced')await page.emulateMedia({reducedMotion:'reduce'});
    const {events,camera,jpg}=await page.evaluate(kind=>renderTrial(kind),kind);
    if(out)writeFileSync(resolve(out,kind+'.jpg'),Buffer.from(jpg.split(',')[1],'base64'));
    console.log(kind,camera,events);
    assert.deepEqual(errors,[]);
    if(kind==='forward'){
      assert.ok(events.includes('reveal-link revling pyrrit'));
      assert.ok(events.includes('reveal-link pyrrit mirrow'));
      assert.ok(events.includes('ability-gain pyrrit +2'));
      assert.ok(events.includes('ability-gain mirrow +2'));
    }else if(kind==='reverse'){
      assert.ok(events.includes('missed-link revling pyrrit'));
      assert.ok(!events.some(name=>name.startsWith('ability-gain')));
    }else if(kind==='guard'){
      assert.ok(events.includes('duel-damage ombi −3'));
      assert.ok(events.includes('duel-damage tuffel −4'));
      assert.ok(events.includes('duel-damage tuffel −2'));
      assert.ok(events.includes('duel-damage skifer −2'));
    }else if(kind==='portrait'){
      assert.ok(events.includes('portrait-seal tovo'));
      assert.ok(events.includes('duel-damage tovo −3'));
      assert.ok(events.includes('duel-damage tuffel −6'));
      assert.ok(!events.includes('duel-hearts'));
    }else if(kind==='reduced'){
      assert.equal(camera,1);
      assert.deepEqual(events,[]);
    }
  }
  console.log('PASS public chain, missed link, wake, Guard, Twin, cold portrait, reduced motion');
}finally{await browser.close()}
