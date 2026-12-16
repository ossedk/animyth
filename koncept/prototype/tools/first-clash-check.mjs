// Run against the built arena with the same Playwright env as bridge-play-check.
// No network or audio. A scripted live seat holds its hand secret until commit.
import { strict as assert } from 'node:assert';
import { createRequire } from 'node:module';
import { launch,freshPage } from './isolated-game.mjs';
const webkit = process.argv.includes('webkit');
const browser = webkit ? await createRequire(import.meta.url)('playwright').webkit.launch() : await launch();
const engine = browser.browserType().name();
try {
  for (const [width,height] of webkit ? [[402,714]] : [[1280,720],[402,714]]) {
    const gates = new Map(), requests = [];
    for (const id of ['agerly','revling','gatelin']) gates.set(id,Promise.withResolvers());
    const {page,errors} = await freshPage(browser,width,height,{ember:6},false,'',async p=>{
      await p.route(/\/(agerly|revling|gatelin)-(full|tripo).*\.glb/, async r=>{
        const file = new URL(r.request().url()).pathname.split('/').pop();
        requests.push(file);
        await gates.get(file.split('-')[0]).promise;
        return r.fallback();
      });
      await p.exposeFunction('releaseRig',id=>gates.get(id).resolve());
    });
    try {
      await page.evaluate(async () => {
        Animyth.world.close();
        await Animyth.stage.arena();
      });
      await page.waitForSelector('#arenaStage[data-renderer=ready]',{state:'attached',timeout:12000});
      await page.evaluate(async () => {
        const a = Animyth.arena, prepare = a.prepareClash.bind(a), sync = a.sync.bind(a);
        new MutationObserver(changes=>{
          for (const change of changes) for (const node of change.addedNodes) if (node.matches?.('.play-versus')) {
            window.shown = performance.now();
            window.prints = node.querySelectorAll('.play-print').length;
          }
        }).observe(document.body,{childList:true});
        a.prepareClash = async phase=>{
          window.waitStart = performance.now();
          if (window.foe === 'revling') releaseRig('revling');
          await prepare(phase);
          window.waited = performance.now() - window.waitStart;
        };
        a.sync = (view,phase,...args)=>{
          sync(view,phase,...args);
          const {legends,shot} = document.getElementById('arenaStage').dataset;
          if (phase?.name === 'call') releaseRig('agerly');
          if (phase?.name === 'clash' || phase?.name === 'call') {
            window.overlap ||= Boolean(document.querySelector('.play-reveal'));
            window.elapsed ??= performance.now()-window.shown;
          }
          if (phase?.name === 'clash') window.shot = {legends,shot,waited:window.waited,
            elapsed:window.elapsed,overlap:window.overlap,prints:window.prints};
        };
        await a.prepare(['skifer']);
      });
      for (const id of gates.keys()) {
        await page.evaluate(id=>{
          window.foe = id; window.shot = null; window.roundDone = null;
          window.waitStart = null; window.waited = null; window.shown = null; window.prints = 0;
          window.elapsed = null; window.overlap = false;
          const state = Animyth.battle.createMatch(0,{bridges:true,traits:[],calls:[null,'guard']});
          state.round = 4;
          const [player,rival] = state.sides;
          player.energy = rival.energy = 6;
          player.hand = ['skifer']; player.deck = ['halowl'];
          rival.hand = [{hidden:1}]; rival.deck = [{hidden:1}];
          Animyth.rivalRun = {
            state, live:true, rival:{title:'Rival',line:'Live match'},
            round:async()=>({bot:{plays:[{id,lane:1}],wake:null,call:id==='agerly'?1:null}}),
            reveal:state=>{state.sides[1].hand = [id]},
            ready:next=>{window.roundDone = next.history.length},
          };
          document.getElementById('skipOpening').click();
        },id);
        const hit = selector => width < 500 ? page.locator(selector).tap() : page.locator(selector).click();
        await hit('#hand [data-card="skifer"]');
        await hit('.placement-target[data-lane="1"]');
        await hit('#commit');
        const skip = id === 'revling' && width > 500;
        if (skip) {
          await page.waitForFunction(()=>window.waitStart && window.waited !== null && document.querySelector('.play-versus'));
          await page.keyboard.press('Space');
        }
        await page.waitForFunction(()=>window.shot,null,{timeout:16000});
        const shot = await page.evaluate(()=>window.shot);
        console.log(engine,width,id,shot);
        assert.ok(shot.legends.includes('0-skifer'));
        assert.equal(shot.prints,2);
        assert.equal(shot.overlap,false);
        assert.ok(skip ? shot.elapsed < 2200 : shot.elapsed >= 2200);
        if (id === 'gatelin') {
          assert.equal(shot.shot,undefined);
          assert.ok(!shot.legends.includes('1-'+id));
          assert.ok(shot.waited>=1150 && shot.waited<2700);
        } else {
          assert.ok(shot.legends.includes('1-'+id));
          assert.ok(shot.shot?.startsWith('clash-'));
          if (process.env.CLASH_SHOTS) {
            await page.waitForTimeout(1000);
            await page.screenshot({path:process.env.CLASH_SHOTS+'/'+engine+'-'+width+'-'+id+'.png'});
          }
          await page.evaluate(()=>Animyth.arena.hurry());
        }
        await page.waitForFunction(()=>window.roundDone===1,null,{timeout:12000});
        if (id === 'gatelin') {
          gates.get(id).resolve();
          await page.waitForFunction(()=>document.getElementById('arenaStage').dataset.legends.includes('1-gatelin'));
        }
      }
      assert.deepEqual(errors,[]);
      console.log('PASS',engine,width,requests.join(', '));
    } finally { for (const gate of gates.values()) gate.resolve(); await page.close(); }
  }
} finally { await browser.close(); }
