// Run against a local build with Playwright, e.g.
// node tools/arena-recovery-check.mjs http://127.0.0.1:8080/ chromium phone
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { fighters } from '../roster-moves.mjs';
const [base, engine='chromium', layout='desktop'] = process.argv.slice(2);
const url = new URL(base);
assert(['127.0.0.1','localhost','[::1]'].includes(url.hostname));
const phone = layout === 'phone';
const viewport = phone ? {width:402,height:714} : {width:1366,height:768};
const browser = await createRequire(import.meta.url)('playwright')[engine].launch(engine==='chromium' ? {
  executablePath:process.env.CHROMIUM_PATH, args:['--enable-unsafe-swiftshader']
} : {});
const errors = [];
try {
  const page = await browser.newPage({viewport,screen:viewport,isMobile:phone,hasTouch:phone,
    deviceScaleFactor:phone ? 3 : 1, reducedMotion:phone ? 'reduce' : 'no-preference'});
  page.setDefaultTimeout(20000);
  page.on('pageerror', e => { errors.push(e.message); console.error(e.stack?.slice(0,320)); });
  page.on('console', m => { if (/context|display unavailable|could not start|INVALID_OPERATION/i.test(m.text())) console.log(m.text().slice(0,180)); });
  await page.route('**/*', r => new URL(r.request().url()).origin === url.origin ? r.continue() : r.abort());
  // Keep the planned card's temporary seal on screen through the first loss.
  let releaseModels;
  const held = new Promise(resolve => { releaseModels = resolve; });
  const pending = new Set();
  await page.route(/-tripo(\.k1)?\.glb/, async route => {
    const id = new URL(route.request().url()).pathname.split('/').pop().split('-tripo')[0];
    if (Object.hasOwn(fighters,id)) {
      pending.add(id);
      await held;
    }
    await route.fallback();
  });
  await page.addInitScript(() => {
    localStorage.setItem('animyth.awakener.v1',JSON.stringify({name:[3,10],realm:'grove',call:'twin',sigil:'star',companion:'mossum',portrait:'assets/awakener/ready/tan-curly-chestnut-grove-mossum.webp'}));
    localStorage.setItem('animyth.collection.v3',JSON.stringify({starterOpened:3, matches:7, packs:2}));
    for (const key of ['intro','cardLesson','packLesson','elementLesson','awakenLesson']) localStorage.setItem('animyth.'+key+'.v1','1');
    // Simulate a suspended tab. The GL context and loss events themselves are real.
    window.background = value => {
      Object.defineProperty(document,'hidden',{value,configurable:true});
      document.dispatchEvent(new Event('visibilitychange'));
    };
    window.suspendArena = mode => {
      const current = window.oldCanvas = document.querySelector('#arenaCanvas');
      const ext = current.getContext('webgl2').getExtension('WEBGL_lose_context');
      if (!ext) throw Error('This engine cannot force WebGL context loss');
      if (mode === 'stuck' || mode === 'pressure') ext.restoreContext = () => {};
      if (mode === 'pressure') {
        // Simulate the OS refusing the first allocation, then freeing memory.
        const clone = current.cloneNode;
        current.cloneNode = function(...args) {
          const target = clone.apply(this,args);
          delete this.cloneNode;
          target.getContext = () => null;
          window.refused = true;
          return target;
        };
      }
      window.background(true);
      current.addEventListener('webglcontextlost', () => {
        if (mode==='native') setTimeout(()=>ext.restoreContext(),50);
      },{once:true});
      ext.loseContext();
    };
  });
  const click = s => phone ? page.locator(s).first().tap() : page.locator(s).first().click();
  const ready = () => page.waitForFunction(() => {
    const canvas = document.querySelector('#arenaStage[data-renderer=ready] #arenaCanvas');
    return canvas && !document.body.classList.contains('arena-offline') &&
      !canvas.getContext('webgl2').isContextLost() && Animyth.arena.stats()?.triangles>100;
  });
  const snapshot = () => page.evaluate(() => ({
    checkpoint:JSON.parse(localStorage.getItem('animyth.solo.v1')),
    hand:[...document.querySelectorAll('#hand button')].map(e=>e.dataset.card),
    planned:[...document.querySelectorAll('.is-planned')].map(e=>e.dataset.anchor),
    hud:['rounds','energy','playerScore','botScore'].map(id=>document.getElementById(id)?.textContent)
  }));
  await page.goto(url.href,{waitUntil:'domcontentloaded'});
  await click('.world-play');
  await ready();
  await click('#hand button:not(.insufficient)');
  await click('.placement-target[data-lane="1"]');
  await page.waitForSelector('.is-planned');
  const before = await snapshot();
  assert.ok(before.checkpoint?.plan?.plays.length);
  // Give the seal a full frame to upload its geometry before suspending.
  await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done))));
  assert.ok(pending.has(before.checkpoint.plan.plays[0].id));
  if (process.env.ARENA_SHOTS) await page.screenshot({path:process.env.ARENA_SHOTS+'/'+engine+'-'+layout+'-before.jpg',quality:85});
  for (const mode of ['auto','native','stuck','pressure']) {
    await page.evaluate(m=>window.suspendArena(m),mode);
    await page.waitForSelector('body.arena-offline');
    if (phone) await page.setViewportSize(mode==='native'?{width:844,height:390}:viewport);
    // Stay hidden beyond the retry window. No substitute context should be allocated.
    await page.waitForTimeout(mode==='stuck'?2100:500);
    assert(await page.evaluate(()=>document.body.classList.contains('arena-offline') && oldCanvas.isConnected));
    await page.evaluate(()=>{
      window.background(false);
      window.dispatchEvent(new PageTransitionEvent('pageshow',{persisted:true}));
      window.dispatchEvent(new Event('focus'));
    });
    if (mode === 'pressure') {
      await page.waitForFunction(()=>window.refused);
      assert(await page.locator('body.arena-offline').count());
      assert.deepEqual(await snapshot(),before);
    }
    await ready();
    const drawing = await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>{
      const el = document.getElementById('arenaCanvas'), gl = el.getContext('webgl2');
      const pixels = new Uint8Array(4*32*32);
      gl.readPixels(Math.floor(el.width/2),Math.floor(el.height/2),32,32,gl.RGBA,gl.UNSIGNED_BYTE,pixels);
      resolve({visible:getComputedStyle(el).visibility,values:new Set(pixels).size,error:gl.getError()});
    })));
    assert.equal(drawing.visible,'visible');
    assert.equal(drawing.error,0);
    if (mode==='auto') releaseModels();
    assert(drawing.values>4,'Expected visible arena detail in the center of the WebGL frame');
    assert.equal(await page.locator('#arenaCanvas').count(),1);
    const same = await page.evaluate(()=>oldCanvas===document.querySelector('#arenaCanvas'));
    if (mode==='stuck' || mode==='pressure') assert(!same,'Expected a new canvas for a stuck context');
    if (mode==='native') assert(same,'Native restoration should retain the canvas');
    assert.deepEqual(await snapshot(),before);
    console.log(engine,layout,mode,same?'same display':'new display',await page.evaluate(()=>Animyth.arena.stats()));
    if (process.env.ARENA_SHOTS) {
      await page.waitForTimeout(500);
      await page.screenshot({path:process.env.ARENA_SHOTS+'/'+engine+'-'+layout+'-'+mode+'.jpg',quality:85});
    }
  }
  await click('#commit');
  await page.waitForFunction(()=>document.querySelector('#rounds').textContent.includes('2/4') && !document.querySelector('#commit').disabled);
  await ready();
  const after = await snapshot();
  assert.equal(after.checkpoint.id,before.checkpoint.id);
  assert.deepEqual(after.checkpoint.rounds[0].plays,before.checkpoint.plan.plays);
  assert.equal(after.checkpoint.rounds.length,1);
  assert.deepEqual(errors,[]);
  console.log('PASS',engine,layout,'same match, hand, plan and score, next round resolved once');
} finally { await browser.close(); }
