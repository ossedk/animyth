// Run against a local server with byte ranges for WebKit. Pass "webkit" as the second argument.
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import { statSync } from 'node:fs';
const engine = process.argv[3] || 'chromium';
const url = new URL(process.argv[2] || 'http://127.0.0.1:8080/');
assert(['localhost','127.0.0.1','[::1]'].includes(url.hostname));
const browser = await createRequire(import.meta.url)('playwright')[engine].launch(engine === 'chromium' ?
  {executablePath:process.env.CHROMIUM_PATH,args:['--enable-unsafe-swiftshader']} : {});
try {
  const page = await browser.newPage({viewport:{width:390,height:700},isMobile:true,hasTouch:true});
  page.setDefaultTimeout(7500);
  const errors = [], fetched = [];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('request',req=>{
    const path = new URL(req.url()).pathname;
    if (/\/(story\/film|audio\/chapters)\//.test(path)) fetched.push(path);
  });
  await page.addInitScript(()=>{
    for (const [k,v] of Object.entries({
      'intro.v1':'1','companion.v1':'ombi',
      'collection.v3':JSON.stringify({starterOpened:6,matches:48,wins:42,packs:2}),
      'campaign.v1':JSON.stringify({ember:7,grove:7,bastion:7,lumen:7,veil:7,tide:7,ended:true,place:'grove'}),
    })) localStorage.setItem('animyth.'+k,v);
  });
  await page.goto(url.href,{waitUntil:'domcontentloaded'});
  await page.locator('#battleMenu').tap();
  await page.locator('#openStory').tap();
  await page.locator('.ch-open').tap();
  assert.equal(fetched.length,0);
  const score = await page.evaluate(()=>[...Animyth.chapterScore.values()]);
  assert.equal(score.length,135);
  assert.equal(new Set(score.map(line=>line[0])).size,135);
  for (const [file,ms,shot] of score) {
    assert(ms>500 && statSync(new URL('../assets/audio/chapters/'+file+'.mp3',import.meta.url)).size>5000);
    if (shot) for (const quality of ['sm','hd']) {
      const file = new URL(`../assets/story/film/${quality}/${shot}.mp4`,import.meta.url);
      const {size} = statSync(file);
      assert(size>5000 && size < (quality==='sm' ? 600000 : 1800000),file.pathname);
    }
  }
  await page.locator('.chronicle [data-close]').tap();
  // Walk the actual pages without doing any media I/O or writing saves.
  const coverage = await page.evaluate(()=>{
    const {campaign:c, chronicle, chapterCinema, chapterScore} = Animyth;
    const saved = [chapterCinema.mount,c.progress,c.companion,c.choosePlace,c.finishScene];
    const seen = new Set(), missing = new Set();
    function visit(step,options = {}) {
      chronicle.show(step,()=>{}, {replay:true,...options});
      let dialog;
      while ((dialog=document.querySelector('.chronicle'))) {
        const choice = dialog.querySelector('[data-place]');
        if (choice) { dialog.querySelector('[data-skip]').click(); break; }
        dialog.querySelector('.ch-go').click();
      }
    }
    try {
      chapterCinema.mount = (_dialog,page,preface) => {
        for (const t of [preface,page.text].filter(Boolean)) {
          const cue=chapterScore.get(t);
          if (!cue || (t===page.text && !['first','choose'].includes(page.effect) && !cue[2])) missing.add(t);
          else seen.add(cue[0]);
        }
        return {schedule(){},close(){}};
      };
      for (const [i,pal] of ['ombi','mossum','rillik'].entries()) {
        c.companion=()=>pal;
        for (const realm of c.order) {
          for(const [index,path] of c.paths[realm].entries()) {
            if (i && path.kind!=='warden' && path.kind!=='rival') continue;
            c.progress=()=>({routes:{[realm]:['bridges','card',null][i]}});
            const step={...path,index,realm};
            visit(step);
            if(path.kind==='rival') visit(step,{outcome:-1});
          }
        }
      }
      for (const place of c.order.slice(0,5)) {
        c.progress=()=>({place});
        visit({realm:'tide',ending:true});
      }
      c.progress=()=>({});
      visit({realm:'tide',ending:true});
      visit({realm:'tide'},{souvenir:true});
      // This prompt is reserved for the first healing. Stub save updates here.
      c.choosePlace=c.finishScene=()=>{};
      const step={...c.paths.tide[6],realm:'tide',index:6};
      chronicle.show(step,()=>{});
      document.querySelector('.ch-go').click();
      const prompt=document.querySelector('.ch-shell p').textContent;
      if (!chapterScore.has(prompt)) missing.add(prompt);
      document.querySelector('.chronicle [data-place]').click();
      document.querySelector('.chronicle [data-skip]').click();
    } finally {
      [chapterCinema.mount,c.progress,c.companion,c.choosePlace,c.finishScene]=saved;
    }
    return {count:seen.size,missing:[...missing]};
  });
  assert.deepEqual(coverage,{count:score.length,missing:[]});
  const open = () => page.evaluate(()=>{
    const realm='veil',index=3;
    Animyth.chronicle.show({...Animyth.campaign.paths.veil[index],realm,index},()=>{},{replay:true});
  });
  const button = name => page.locator('.chronicle '+name);
  const playing = () => page.waitForFunction(()=>document.querySelector('.ch-playing video')?.currentTime>.18);
  const close = () => button('[data-skip]').click();
  await open();
  await playing();
  assert(fetched.some(f=>f.endsWith('/sm/call.mp4')));
  assert(fetched.some(f=>f.endsWith('/076.mp3')));
  assert(!fetched.some(f=>f.endsWith('/077.mp3')));
  await button('[data-play]').tap();
  const time = () => button('video').evaluate(v=>v.currentTime);
  const t = await time();
  await page.waitForTimeout(300);
  assert(Math.abs(t-await time())<.09);
  await button('[data-play]').tap();
  await page.waitForFunction(t=>document.querySelector('.ch-film').currentTime>t+.1,t);
  await button('.ch-voice').click();
  assert.equal(await button('.ch-voice').getAttribute('aria-label'),'Play narration');
  fetched.length=0;
  await button('button.ch-token').click();
  await playing();
  assert(!fetched.some(f=>f.includes('/chapters/')));
  assert(fetched.some(f=>f.endsWith('/sm/rillik.mp4')));
  await button('.ch-voice').tap();
  await playing();
  assert(fetched.some(f=>f.endsWith('/077.mp3')));
  await button('[data-restart]').tap();
  await playing();
  await close();
  assert.equal(await page.locator('.ch-film').count(),0);
  // A replay of an ordinary chapter should roll through the dialogue by
  // itself. Next and Back are still available and Back stops auto advance.
  await page.evaluate(()=>{
    const realm='grove', paths=Animyth.campaign.paths[realm];
    const index=paths.findIndex(s=>s.kind==='story');
    Animyth.chronicle.show({...paths[index],realm,index},()=>{},{replay:true});
  });
  await playing();
  assert.equal(await button('[data-timed]').getAttribute('aria-pressed'),'true');
  const first = await button('.ch-shell p').textContent();
  await page.waitForFunction(text=>document.querySelector('.ch-shell p').textContent!==text,first,{timeout:16000});
  await playing();
  assert.equal(await button('video').count(),1);
  await button('[data-before]').tap();
  assert.equal(await button('.ch-shell p').textContent(),first);
  assert.equal(await button('[data-timed]').getAttribute('aria-pressed'),'false');
  await close();
  await page.setViewportSize({width:1366,height:768});
  // A slow first frame must not cause the chapter to lose its movie.
  const slowClip = '**/story/film/hd/call.mp4';
  const delayFirstFrame = async route=>{
    await new Promise(resolve=>setTimeout(resolve,2650));
    await route.continue();
  };
  await page.route(slowClip,delayFirstFrame,{times:1});
  await open();
  await button('.ch-cast img').first().waitFor({state:'visible'});
  await playing();
  await page.unroute(slowClip,delayFirstFrame);
  assert(fetched.some(f=>f.endsWith('/hd/call.mp4')));
  await close();
  await page.emulateMedia({reducedMotion:'reduce'});
  fetched.length=0;
  await open();
  assert.equal(await button('video').count(),0);
  await button('.ch-cast img').first().waitFor({state:'visible'});
  await close();
  assert(!fetched.some(f=>f.endsWith('.mp4')));
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.route('**/assets/story/film/**', r=>r.abort());
  await page.route('**/assets/audio/chapters/**', r=>r.abort());
  await open();
  await button('.ch-cast img').first().waitFor({state:'visible'});
  await button('button.ch-token').click();
  await close();
  assert.deepEqual(errors,[]);
  console.log(engine,'passed: asset budgets, lazy load, playback, pause, replay, mute, branching, desktop, reduced motion and failed media');
} finally { await browser.close(); }
