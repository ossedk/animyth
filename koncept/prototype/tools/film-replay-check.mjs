// Run with a local HTTP server supporting Range. Simulated saves stay in the browser context.
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
const url = new URL(process.argv[2] || 'http://127.0.0.1:8080/');
assert(['localhost','127.0.0.1','[::1]'].includes(url.hostname));
const engine = process.argv[3] || 'webkit';
const browser = await createRequire(import.meta.url)('playwright')[engine].launch(engine==='chromium'?
  {executablePath:process.env.CHROMIUM_PATH,args:['--enable-unsafe-swiftshader']}:{});
try {
  const mobile = engine==='webkit';
  const page = await browser.newPage({viewport:mobile ? {width:390,height:844} : {width:1366,height:840},
    hasTouch:mobile,isMobile:mobile,serviceWorkers:'block'});
  page.setDefaultTimeout(30000);
  const errors = [], movies = [];
  let refuse = false;
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',r=>{
    const u = new URL(r.request().url());
    if (u.origin!==url.origin || !['GET','HEAD'].includes(r.request().method())) return r.abort();
    if (u.pathname.includes('/film/chapters/') && u.pathname.endsWith('.mp4')) {
      movies.push(u.pathname);
      if (refuse) return r.abort();
    }
    return r.continue();
  });
  const pal = mobile?'mossum':'rillik';
  await page.addInitScript(friend=>{
    const full = location.search.includes('complete');
    for (const [k,v] of Object.entries({
      'intro.v1':'1','companion.v1':friend,
      'collection.v3':JSON.stringify({starterOpened:6,matches:48,wins:42,packs:2}),
      'campaign.v1':JSON.stringify(full?{ember:7,grove:7,bastion:7,lumen:7,veil:7,tide:7,ended:true,place:'grove'}:{ember:7,grove:3}),
    })) localStorage.setItem('animyth.'+k,v);
  },pal);
  const tap = selector=>mobile ? page.locator(selector).tap() : page.locator(selector).click();
  const open = async state=>{
    await page.goto(url.href+'?'+state,{waitUntil:'domcontentloaded'});
    await tap('#battleMenu');await tap('#openStory');await tap('.ch-open');
    await page.waitForSelector('.ch-shelf');
  };
  const save = ()=>page.evaluate(()=>['campaign.v1','collection.v3','companion.v1'].map(k=>localStorage.getItem('animyth.'+k)));
  const snap = label=>process.env.FILM_PROOF ? page.screenshot({path:process.env.FILM_PROOF+'/'+engine+'-'+label+'.jpg',type:'jpeg',quality:90}) : null;
  await open('partial');
  assert.deepEqual(await page.locator('[data-chapter-film]').evaluateAll(el=>el.map(x=>x.dataset.chapterFilm)),['ember']);
  await open('complete');
  assert.equal(await page.locator('[data-chapter-film]').count(),7);
  assert.equal(movies.length,0);
  const before = await save();
  const start = async id=>{
    const button='[data-chapter-film='+id+']';
    if (!await page.locator(button).isVisible()) await tap(button+' >> xpath=../summary');
    await tap(button);
  };
  const playing = async id=>{
    const suffix = ['haven','ember','veil'].includes(id)?'-'+pal:'';
    const file = '/'+id+suffix+(mobile?'-sm':'')+'.mp4';
    if (await page.locator('[data-cc]').getAttribute('aria-pressed')!=='true') await tap('[data-cc]');
    await page.waitForFunction(file=>{
      const v=document.querySelector('.ch-player video');
      if(!v || !v.currentSrc || !new URL(v.currentSrc).pathname.endsWith(file)) return false;
      if (v.textTracks[0].mode!=='showing') return false;
      return !v.paused && v.currentTime>.25 && v.textTracks[0].cues?.length>=29;
    },file);
    assert.deepEqual(await page.locator('.ch-player video').evaluate(v=>[v.videoWidth,!!v.error,v.getBoundingClientRect().right<=innerWidth]),[mobile?832:1280,false,true]);
  };
  await snap('library');
  for(const id of ['haven','veil','ember','tide','grove','bastion','lumen']) {
    await start(id);await playing(id);
    const frame = await page.locator('.ch-player').boundingBox();
    const screen = await page.locator('.ch-player video').boundingBox();
    assert(frame.y>=0 && frame.height+frame.y<=page.viewportSize().height+1 && frame.height-screen.height<118);
    if (id==='tide') {
      await page.locator('.ch-player video').evaluate(v=>{v.currentTime=16;});
      await page.waitForFunction(()=>document.querySelector('.ch-player video').currentTime>16.2);
      await snap('bulo');
    }
    if(id==='veil') await page.keyboard.press('Escape');
    else await tap('[data-leave]');
    assert.equal(await page.locator('.ch-player').count(),0);
    assert.equal(await page.locator('dialog.ch-book[open]').count(),1);
    assert.deepEqual(await save(),before);
  }
  refuse = true;
  await start('lumen');
  await page.locator('[data-retry]').waitFor();
  refuse = false;
  await tap('[data-retry]');
  await page.waitForFunction(()=>document.querySelector('.ch-player video').currentTime>.18);
  await tap('[data-leave]');
  assert.deepEqual(await save(),before);
  assert.deepEqual(errors,[]);
  console.log(engine, 'passed unlocks, seven replays, captions, friend cuts, no save mutation, escape, error and retry');
} finally { await browser.close(); }
