// From prototype after bundling: node tools/duel-finale-check.mjs
// Exercise the real renderer and hand in isolation. No network or audio.
import {launch, freshPage} from './isolated-game.mjs';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {webkit} = createRequire(import.meta.url)('playwright');

for (const [width, height] of [[402,714],[1366,768]]) {
  const browser = width === 402 ? await webkit.launch() : await launch();
  try {
    const {page, errors} = await freshPage(browser,width,height,{ember:5},false,'');
    await page.click('.world-play');
    await page.waitForSelector('#arenaStage[data-renderer=ready]');
    await page.waitForFunction(() => window.Animyth?.arena?.stats()?.triangles > 100);
    const fresh = await page.evaluate(() => {
      Animyth.arena.roundCall({round:7,rounds:9});
      return document.querySelectorAll('.bridge-light').length;
    });
    assert.equal(fresh,4);
    await page.waitForSelector('.bridge-light',{state:'detached'});

    // Both sides score. The west bridge secures the one-point lead, so
    // the east fight must run first even though west comes first on screen.
    const first = await page.evaluate(async () => {
      document.querySelector('.round-call')?.remove();
      const arena = Animyth.arena;
      const lane = (a,b) => ({winner:Math.sign(a-b),totals:[a,b],value:1});
      const lanes = [lane(3,0),lane(0,0),lane(0,4)];
      const hits = [
        {type:'hit',lane:0,ids:['cindrel','rillik'],damage:[2,3],lifeBefore:[3,3],fallen:[false,true]},
        {type:'hit',lane:2,ids:['aegisaur','leviarch'],damage:[3,2],lifeBefore:[3,3],fallen:[true,false]}
      ];
      const decision = arena.decidingBridge({lanes,events:hits},{outcome:1,sides:[{points:11},{points:10}]});
      window.testScore = {lanes,before:[10,9],after:[11,10],decision};
      await arena.prepare(hits.flatMap(hit=>hit.ids));
      window.testView = {round:6,rounds:6,outcome:null,sides:[0,1].map(side=>({
        board:[0,1,2].map(n=>hits.filter(hit=>hit.lane===n).map(hit=>({id:hit.ids[side],life:3,power:2,awake:false})))
      }))};
      arena.sync(window.testView);
      await new Promise(resolve=>setTimeout(resolve,400));
      arena.sync(window.testView,{name:'clash',events:hits,decision});
      return document.querySelector('#arenaStage').dataset.shot;
    });
    assert.match(first,/-2$/);
    await page.evaluate(() => Animyth.arena.hurry());
    await page.waitForFunction(() => document.querySelector('#arenaStage').dataset.shot?.endsWith('-0'));
    await page.evaluate(() => Animyth.arena.settled());
    await page.evaluate(() => {
      Animyth.arena.sync(window.testView,{name:'score',events:[]},window.testScore);
      window.testCount = Animyth.arena.scoreMoment(window.testScore);
    });
    await page.waitForSelector('.bridge-light',{state:'attached'});
    await page.evaluate(() => window.testCount.finish());
    assert.deepEqual(await page.evaluate(() => ['playerScore','botScore'].map(id=>document.getElementById(id).textContent)),['11','10']);
    assert.equal(await page.locator('.bridge-light,.score-token').count(),0);

    await page.emulateMedia({reducedMotion:'reduce'});
    await page.waitForFunction(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
    await page.evaluate(() => {
      Animyth.arena.roundCall({round:7,rounds:9});
      window.testCount = Animyth.arena.scoreMoment(window.testScore);
    });
    assert.equal(await page.locator('.bridge-light,.score-token').count(),0);
    await page.evaluate(() => window.testCount.finish());
    assert.deepEqual(errors,[]);
    console.log('PASS',width,'fresh hand, deciding clash, score trail, skip, reduced motion');
  } finally { await browser.close(); }
}
