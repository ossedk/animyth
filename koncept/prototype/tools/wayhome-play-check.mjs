// Local only. No account, external requests or sound output. Run with tools/isolated-game.mjs's Playwright install.
import {createRequire} from 'node:module';
import {mkdirSync} from 'node:fs';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
import {launch,freshPage} from './isolated-game.mjs';
import {mutePage} from './local-rival-test.mjs';
const webkit=process.argv.includes('--webkit');
const browser=webkit?await createRequire(import.meta.url)('playwright').webkit.launch():await launch();
const out=resolve(process.env.HOME_SHOTS || '/tmp/animyth-wayhome-check');
mkdirSync(out,{recursive:true});
const campaign={ended:true,tovoArrival:true,ember:7,grove:7,bastion:7,lumen:7,veil:7,tide:7};
async function play(width,height) {
  const {page,errors}=await freshPage(browser,width,height,campaign,true,'',async p=>{
    await mutePage(p);
    await p.addInitScript(()=>{globalThis.AnimythWayHome=true;});
  });
  const click=async selector=>{
    const button=page.locator(selector).first();
    await button.waitFor({state:'visible', timeout:12000});
    if (width<500) await button.tap({timeout:8000}); else await button.click({timeout:8000});
  };
  const shot=async label=>page.screenshot({path:out+'/'+(webkit?'webkit':'chrome')+'-'+width+'-'+label+'.png',timeout:8000});
  try {
    assert.equal(await page.evaluate(()=>Animyth.playable.length),200);
    await page.evaluate(()=>Animyth.chronicle.library());
    await click('[data-way-home]');
    await shot('intro');
    await click('[data-go="begin"]');
    assert.equal(await page.evaluate(()=>Animyth.collection.read().cards.tovo.copies),1);
    await shot('bastion');
    await click('[data-go="trial-0"]');
    await page.waitForSelector('.battle-live #hand [data-card="skifer"]');
    await page.waitForFunction(()=>document.querySelector('#arenaStage').dataset.renderer==='ready',null,{timeout:15000});
    await shot('protect');
    const crossing=()=>page.evaluate(()=>{
      const {state,home}=Animyth.rivalRun;
      return [home.index,state.history.length,state.sides[0].hand,state.sides[0].board[1].map(u=>u.id),
        Animyth.collection.read().wayHome,document.querySelector('#rounds').textContent];
    });
    const first=await crossing();
    assert.match(first.at(-1),/Crossing 1\/3.*One turn/);
    // Taking an outer lane produces a real 2–2. Mossum falls in the middle.
    // Exercise both the result action and its counterpart on the final board.
    for (const board of [false,true]) {
      await click('#hand [data-card="skifer"]');
      await click('[data-action="lane"][data-lane="0"]');
      await click('#commit');
      await page.waitForSelector('#resultDialog[open]',{timeout:30000});
      assert.deepEqual(await page.evaluate(()=>['playerScore','botScore'].map(id=>document.getElementById(id).textContent)),['2','2']);
      assert.equal(await page.evaluate(()=>Animyth.rivalRun.home.success),false);
      assert.equal(await page.locator('#rematch span').textContent(),'Try again');
      assert.equal(await page.locator('#commit').textContent(),'Try again');
      assert(await page.locator('#resultHome').isVisible());
      assert.match(await page.locator('#resultPath').innerText(),/Protect Mossum/);
      assert.equal(await page.locator('#resultDialog').evaluate(el=>el.scrollWidth>el.clientWidth+1),false);
      if(board) await click('#resultDialog .close');
      else await shot('draw');
      await click(board?'#commit':'#rematch');
      await page.waitForSelector('#hand [data-card="skifer"]');
      assert.deepEqual(await crossing(),first);
      assert.equal(await page.locator('.home-map[open],#resultDialog[open],[data-action="relay"]').count(),0);
    }
    await click('#hand [data-card="skifer"]');
    await click('[data-action="lane"][data-lane="1"]');
    const btn=page.locator('[data-action="relay"]');
    const bounds=await btn.boundingBox();
    assert.ok(bounds.width>=44 && bounds.height>=44,JSON.stringify(bounds));
    await shot('choice');
    await click('[data-action="relay"]');
    assert.equal(await btn.getAttribute('aria-pressed'),'true');
    await click('[data-action="relay"]');
    assert.equal(await btn.getAttribute('aria-pressed'),'false');
    if(width>500){await btn.focus();await page.keyboard.press('Enter');}else await click('[data-action="relay"]');
    await click('#commit');
    await page.waitForSelector('#resultDialog[open]',{timeout:30000});
    await shot('result');
    assert.equal(await page.evaluate(()=>Animyth.collection.read().wayHome.step),2);
    await click('#rematch');
    await shot('pick');
    await click('[data-go="pick-mortice"]');
    assert.ok(await page.evaluate(()=>Animyth.collection.read().cards.mortice));
    if(process.argv.includes('--resume')){
      await click('[data-go="trial-1"]');
      assert.match((await crossing()).at(-1),/Crossing 2\/3.*One turn/);
      await click('#hand [data-card="clapper"]');
      await click('[data-action="lane"][data-lane="1"]');
      await click('[data-action="relay"]');
      await click('#commit');
      await page.waitForSelector('#resultDialog[open]',{timeout:30000});
      await click('#rematch');
      await click('.home-picks button');
      await click('[data-go="trial-2"]');
      const card=await page.evaluate(()=>{
        const s=Animyth.rivalRun.state;
        return s.sides[0].hand.find(id=>Animyth.battle.canPlay(s,0,id,1));
      });
      await click('#hand [data-card="'+card+'"]');
      await click('[data-action="lane"][data-lane="1"]');
      await click('#commit');
      await page.waitForFunction(()=>Animyth.rivalRun.state.round===2);
      const round=await page.evaluate(()=>Animyth.rivalRun.state);
      await page.reload({waitUntil:'domcontentloaded'});
      await page.waitForSelector('.world-play');
      await page.evaluate(()=>Animyth.chronicle.library());
      await click('[data-way-home]');
      await click('[data-go="resume"]');
      assert.deepEqual(await page.evaluate(()=>Animyth.rivalRun.state),round);
      console.log(width,'resumed loan match with identical history, board, hand and draw order');
      await page.evaluate(()=>document.getElementById('openRules').click());
      if (process.argv.includes('--draw')) {
        // Seed the next deal only. Keep both players' actual battle logic.
        await page.locator('#restart').evaluate(button=>{
          const random=Math.random;
          button.addEventListener('click',()=>{Math.random=()=>47/4294967296;},{capture:true,once:true});
          button.addEventListener('click',()=>{Math.random=random;},{once:true});
        });
      }
      await click('#restart');
      assert.equal(await page.evaluate(()=>Animyth.rivalRun.state.round),1);
      assert.equal(await page.evaluate(()=>Animyth.homeChapters.resume(2)),null);
      assert.match(await page.locator('#rounds strong').textContent(),/1\/6/);
      if (process.argv.includes('--draw')) {
        for(let i=1;i<=6;i++){
          await page.waitForFunction(i=>Animyth.rivalRun.state.round===i && !document.querySelector('#commit').disabled,i);
          const plan=await page.evaluate(()=>Animyth.battle.choosePlan(Animyth.rivalRun.state,0));
          if(plan.wake) await click('#lanes [data-action="wake"][data-card="'+plan.wake+'"]');
          for(const {id,lane,cover} of plan.plays) {
            await click('#hand [data-card="'+id+'"]');
            await click('[data-action="lane"][data-lane="'+lane+'"]');
            if(cover) await click('[data-action="relay"][data-lane="'+lane+'"]');
          }
          await click('#commit');
        }
        await page.waitForSelector('#resultDialog[open]',{timeout:30000});
        assert.deepEqual(await page.evaluate(()=>Animyth.rivalRun.state.sides.map(s=>s.points)),[16,16]);
        assert.equal(await page.locator('#rematch span').textContent(),'Rematch');
        await shot('full-draw');
        await click('#rematch');
        assert.deepEqual(await page.evaluate(()=>{
          const {state}=Animyth.rivalRun;
          return [state.round,state.history.length,state.sides.map(s=>s.points),Animyth.collection.read().wayHome.step];
        }),[1,0,[0,0],3]);
        assert.match(await page.locator('#rounds strong').textContent(),/1\/6/);
        console.log(width,'six rounds, draw 16–16 and rematch from 0–0 passed');
      }
    }
    assert.deepEqual(errors,[]);
    console.log(webkit?'webkit':'chromium',width,'ok',bounds);
  } catch(e) { await shot('error'); console.error(await page.evaluate(()=>({open:[...document.querySelectorAll('dialog[open]')].map(e=>[e.id,e.className]),renderer:document.querySelector('#arenaStage')?.dataset.renderer})));throw e;}
  finally {await page.close();}
}
try{for(const width of (process.argv.includes('--quick')?[390]:[390,1280,320]))await play(width,width===320?568:width===390?720:800);}
finally {await browser.close();}
