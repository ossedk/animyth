// Run against /site/ on the game server or the public site root, with HTTP ranges.
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
const url = new URL(process.argv[2] || 'http://127.0.0.1:8080/site/');
const engine = process.argv[3] || 'chromium';
const browser = await createRequire(import.meta.url)('playwright')[engine].launch(engine === 'chromium'
  ? {executablePath:process.env.CHROMIUM_PATH,args:['--enable-unsafe-swiftshader']} : {});
const names = ['kalyra','ember','grove','bastion','lumen','veil','tide','haven'];
const counts = [31,32,29,31,30,32,30,37];
try {
  for (const [width,height] of engine==='webkit' ? [[390,844],[1024,768]] : [[320,568],[1366,880]]) {
    const mobile = width<760;
    const page = await browser.newPage({viewport:{width,height},isMobile:mobile,hasTouch:mobile});
    page.setDefaultTimeout(24000);
    const errors = [], movies = [];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('request',req=>{
      if (/\/film\/(chapters|kalyra|third-tap)\/.*\.(mp4|m3u8)/.test(req.url())) movies.push(req.url());
    });
    if (url.protocol==='https:') await page.route('**/*',r=>
      new URL(r.request().url()).origin===url.origin && ['GET','HEAD'].includes(r.request().method()) ? r.continue() : r.abort());
    const film=page.locator('.story-film'), cc=page.locator('.film-cc'), overlay=page.locator('.cinema-play');
    const select=key=>page.locator('[data-reel="'+key+'"]').click();
    const check = async i=>{
      const key = names[i];
      const route = await page.locator('[data-film-friend][aria-pressed=true]').getAttribute('data-film-friend');
      const count = i===5 && route!=='ombi' ? 31 : counts[i];
      try {
        await page.waitForFunction(({key,count})=>{
          const v=document.querySelector('.story-film');
          return v.currentSrc.includes('/'+key) && !v.paused && !v.muted && v.currentTime>.2 &&
            v.textTracks[0].mode==='showing' && v.textTracks[0].cues?.length===count;
        },{key,count});
        if(i) assert.equal(await film.evaluate(v=>v.videoWidth),mobile?832:1280);
        else {
          assert.match(await film.evaluate(v=>v.currentSrc),/\/third-tap\/kalyra(-small)?\.mp4/);
          assert(Math.abs(await film.evaluate(v=>v.duration) - 201.208)<.1);
          assert.equal(await page.locator('#film-name').textContent(),'The Third Tap');
        }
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
    const companion = mobile?'mossum':'rillik';
    const friend = mobile?'Mossum':'Rillik';
    const playBranch = async i=>{
      await check(i);
      assert((await film.evaluate(v=>v.currentSrc)).includes(names[i]+'-'+companion));
      assert(page.url().endsWith('#film-'+names[i]+'-'+companion));
      await page.locator('.friend-cue').click();
      await page.waitForFunction(text=>{
        const v=document.querySelector('.story-film');
        return !v.paused && v.textTracks[0].activeCues?.[0]?.text.startsWith(text);
      },i===7?'Two knocks':friend);
    };
    await page.locator('[data-film-friend='+companion+']').click();
    if (await overlay.isVisible()) await overlay.click();
    await playBranch(5);
    await page.locator('.film-next').click();
    await check(6);
    await page.locator('.film-next').click();
    await overlay.waitFor();
    assert.match(await overlay.textContent(),/Reveals the ending/);
    assert(!movies.some(m=>m.includes('/haven')));
    await overlay.click();
    await playBranch(7);
    await select('ember');
    await playBranch(1);
    const pausedAt = await film.evaluate(v=>{v.pause();return v.currentTime;});
    await page.locator('[data-film-friend=ombi]').click();
    assert.match(await overlay.textContent(),/Resume film/);
    await overlay.click();
    await check(1);
    await page.waitForFunction(at=>{
      const v=document.querySelector('.story-film');
      return !v.seeking && !v.paused && v.currentTime>=at-.12 && v.currentTime<at+4;
    },pausedAt,{timeout:6000});
    for(const i of [1,2,3,4]) {
      await select(names[i]);
      await check(i);
    }
    await cc.click();
    assert.equal(await film.evaluate(v=>v.textTracks[0].mode),'disabled');
    await cc.click();
    await page.locator('[data-watch]').first().click();
    await check(0);
    // Leave the active prologue before measuring cold navigation. WebKit
    // can still request a byte range of it during a hash-only navigation.
    await page.goto('about:blank');
    const sent = movies.length;
    await page.goto(url.href+'#film-veil-'+companion,{waitUntil:'domcontentloaded'});
    await page.locator('[data-film-friend='+companion+'][aria-pressed=true]').waitFor();
    assert.equal(await overlay.isVisible(),true);
    assert.equal(sent,movies.length);
    assert.deepEqual(errors,[]);
    console.log(engine,width,'All eight films, '+friend+' edits, captions, sound, loading, direct link, switching and finale confirmation passed.');
    await page.close();
  }
} finally { await browser.close(); }
