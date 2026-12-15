// Run from prototype using the same Playwright installation as first-choice-check.mjs.
// The game and art come from disk. Only this test page exposes the two rendering functions.
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {strict as assert} from 'node:assert';
import {launch, freshPage} from './isolated-game.mjs';
const {webkit} = createRequire(import.meta.url)('playwright');

async function check(browser) {
  const source=readFileSync(new URL('../app.js',import.meta.url),'utf8');
  const {page,errors}=await freshPage(browser,402,714,{ember:6},true,'',p=>
    p.route(/\/app\.js(?:\?|$)/,r=>r.fulfill({contentType:'text/javascript',
      body:source.replace('Animyth.ui = {','Animyth.ui = { showCall, renderHand, enterChamber,')})));
  await page.evaluate(()=>{Animyth.world.close(); Animyth.ui.enterChamber();});
  await page.waitForSelector('#hand button');
  await page.evaluate(()=>document.fonts.ready);
  for(const [width,height] of [[320,568],[402,714],[568,320],[844,390],[1440,850]]) {
    await page.setViewportSize({width,height});
    await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));
    const clipped=await page.evaluate(()=>{
      const stage=document.querySelector('#arenaStage').getBoundingClientRect();
      const failures=[];
      for(const kind of Object.keys(Animyth.calls)) {
        const show=Animyth.ui.showCall({kind,lane:1,side:1});
        for(const selector of ['.call-hero','.call-flare','.call-banner small','.call-banner strong','.call-banner span']) {
          const box=show.querySelector(selector).getBoundingClientRect();
          if(!box.width || box.left<stage.left-1 || box.right>stage.right+1 ||
             box.top<stage.top-1 || box.bottom>stage.bottom+1) failures.push(kind+' '+selector);
        }
        show.remove();
      }
      return failures;
    });
    assert.deepEqual(clipped,[], 'Offscreen ability at '+width+': '+clipped.join(', '));
    // An accelerated legendary frame may composite above the labels on iOS.
    // The opaque SVG backing must never share the animated frame layer.
    const cards=await page.evaluate(()=>{
      const hand=['novaryn','leviarch','cindervale','slabbo','mossum'];
      Animyth.ui.renderHand({sides:[{energy:6,deck:[],hand}],outcome:1},{cards:{},books:{}});
      return [...document.querySelectorAll('#hand [data-rarity="legendary"]')].map(card=>{
        const frame=getComputedStyle(card,'::before').backgroundImage;
        return {id:card.dataset.card, transparent:frame.includes('hand-card-gold.webp') && !frame.includes('svg+xml'),
          stats:[...card.querySelectorAll('.mini-cost,.stat-piece')].map(n=>n.textContent.trim())};
      });
    });
    assert.deepEqual(cards,[
      {id:'novaryn',transparent:true,stats:['6','6','6']},
      {id:'leviarch',transparent:true,stats:['6','5','8']},
    ]);
    console.log('PASS',browser.browserType().name(),width,height);
  }
  assert.deepEqual(errors,[]);
}
for(const start of [()=>webkit.launch(),launch]){
  const browser=await start();
  try { await check(browser); } finally { await browser.close(); }
}
