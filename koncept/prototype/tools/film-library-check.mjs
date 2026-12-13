// Run against /site/ on the game server or the public site root, with HTTP ranges.
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
const url = new URL(process.argv[2] || 'http://127.0.0.1:8080/site/');
const engine = process.argv[3] || 'chromium';
const browser = await createRequire(import.meta.url)('playwright')[engine].launch(engine === 'chromium'
  ? {executablePath:process.env.CHROMIUM_PATH,args:['--enable-unsafe-swiftshader']} : {});
const names = ['kalyra','ember','grove','bastion','lumen','veil','tide','haven'];
const counts = [0,12,11,14,13,14,15,10];
try {
  for (const [width,height] of engine==='webkit' ? [[390,844],[1024,768]] : [[320,568],[1366,880]]) {
    const mobile = width<760;
    const page = await browser.newPage({viewport:{width,height},isMobile:mobile,hasTouch:mobile});
    page.setDefaultTimeout(15000);
    const errors = [], movies = [];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('request',req=>{
      if (/\/film\/(chapters|kalyra)\/.*\.(mp4|m3u8)/.test(req.url())) movies.push(req.url());
    });
    if (url.protocol==='https:') await page.route('**/*',r=>
      new URL(r.request().url()).origin===url.origin && ['GET','HEAD'].includes(r.request().method()) ? r.continue() : r.abort());
    const film=page.locator('.story-film'), cc=page.locator('.film-cc'), overlay=page.locator('.cinema-play');
    const select=key=>page.locator('[data-reel="'+key+'"]').click();
    const check = async i=>{
      const key = names[i];
      try {
        await page.waitForFunction(({key,count})=>{
          const v=document.querySelector('.story-film');
          return v.currentSrc.includes('/'+key) && !v.paused && !v.muted && v.currentTime>.2 &&
            v.textTracks[0].mode==='showing' && (count?v.textTracks[0].cues?.length===count:v.textTracks[0].cues?.length>0);
        },{key,count:counts[i]});
        if(i) assert.equal(await film.evaluate(v=>v.videoWidth),mobile?672:1152);
        assert.equal(await page.locator('.reel[aria-pressed=true]').getAttribute('data-reel'),key);
        assert(await film.evaluate(v=>v.getBoundingClientRect().bottom<=innerHeight+1 && v.getBoundingClientRect().top>=0));
        assert(await page.evaluate(()=>document.body.scrollWidth<=innerWidth));
        assert.equal(await page.locator('#film video').count(),1);
      } catch(e) {
        console.log(key,await film.evaluate(v=>[v.currentSrc,v.currentTime,v.paused,v.muted,v.textTracks[0]?.mode,v.textTracks[0]?.cues?.length,v.error?.message]),errors);
        throw e;
      }
    };
    await page.goto(url.href+'#film-veil',{waitUntil:'domcontentloaded'});
    await page.locator('[data-reel=veil][aria-pressed=true]').waitFor();
    assert.equal(await page.locator('.reel').count(),8);
    assert.deepEqual(movies,[]);
    await cc.click();
    assert.equal(await cc.getAttribute('aria-pressed'),'true');
    await overlay.click();
    await check(5);
    await page.locator('.film-next').click();
    await check(6);
    await page.locator('.film-next').click();
    await overlay.waitFor();
    assert.match(await overlay.textContent(),/Reveals the ending/);
    assert(!movies.some(m=>m.includes('/haven')));
    await overlay.click();
    await check(7);
    for(const i of [1,2,3,4]) {
      await select(names[i]);
      await check(i);
    }
    await cc.click();
    assert.equal(await film.evaluate(v=>v.textTracks[0].mode),'disabled');
    await cc.click();
    await page.locator('[data-watch]').first().click();
    await check(0);
    assert.deepEqual(errors,[]);
    console.log(engine,width,'All eight films, captions, sound, loading, direct link, switching and finale confirmation passed.');
    await page.close();
  }
} finally { await browser.close(); }
