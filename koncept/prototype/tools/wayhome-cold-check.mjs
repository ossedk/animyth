// Sample a fresh mobile context from its first rendered board through an
// immediate reveal of real Tripo models. No network, sound or saved profile.
import {strict as assert} from 'node:assert';
import {launch,freshPage} from './isolated-game.mjs';
const browser=await launch();
try{
  for(const team of [
    [['archonel','filament','clapper'],['tovo','sablefin','silkin']],
    [['pyrrit','skifer','tuffel'],['revling','leviarch','mossum']],
  ]){
    const {page,errors}=await freshPage(browser,402,714,{ember:5},false,'',async tab=>{
      const bundle=process.env.ANIMYTH_ARENA_BUNDLE;
      if(bundle)await tab.route(/\/arena\.bundle\.js/,request=>request.fulfill({path:bundle}));
      await tab.addInitScript(()=>{
        globalThis.AnimythWayHome=true;
        const samples=globalThis.arenaSamples=[];
        const frame=t=>{
          const count=globalThis.Animyth?.arena?.stats()?.triangles;
          if(count>0)samples.push(count);
          requestAnimationFrame(frame);
        };
        requestAnimationFrame(frame);
      });
    });
    await page.locator('.world-play').first().click();
    await page.waitForSelector('#arenaStage[data-renderer=ready]');
    await page.waitForFunction(()=>window.arenaSamples.length>0);
    const result=await page.evaluate(async team=>{
      const {arena}=Animyth;
      const start=performance.now();
      await arena.prepare(team.flat());
      const ready=performance.now();
      const sides=team.map(hand=>({board:hand.map(id=>[{id,power:4,life:5,awake:false}])}));
      arena.sync({round:1,rounds:6,outcome:null,sides},null);
      const sync=performance.now();
      const stamp=arenaSamples.length;
      await new Promise(done=>{
        function next(){if(arenaSamples.length>stamp+19)done();else requestAnimationFrame(next)}
        requestAnimationFrame(next);
      });
      return {ready:Math.round(ready-start),sync:Math.round(sync-ready),
        stamps:arenaSamples,stamp,legends:document.getElementById('arenaStage').dataset.legends};
    },team);
    const {ready,sync,legends,stamps,stamp}=result;
    const actors=stamps.slice(stamp),board=stamps.slice(0,stamp);
    console.log(JSON.stringify({team,ready,sync,legends,first:stamps[0],boardPeak:Math.max(...board),
      actorPeak:Math.max(...actors),over240:stamps.filter(n=>n>240000).length,actors}));
    assert.ok(actors.slice(-10).every(n=>n<=180000),'Mobile meshes never reached expected detail');
    for(const id of team.flat())assert.ok(legends.includes(id),id);
    assert.deepEqual(errors,[]);
    await page.context().close();
  }
}finally{await browser.close()}
