// Check the character cuts with isolated browser saves. All HTTP requests are read-only.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const origin = new URL(process.argv[2] || 'http://127.0.0.1:8080/');
const engine=process.argv[3] || 'chromium';
const browser=await createRequire(import.meta.url)('playwright')[engine].launch(engine==='chromium'?
  {executablePath:process.env.CHROMIUM_PATH,args:['--enable-unsafe-swiftshader']}:{});
try {
  for (const [pal,other,voice] of [['ombi','rillik','014'],['mossum','ombi','117'],['rillik','murkit','115']]) {
    const mobile=engine==='webkit';
    const page=await browser.newPage({viewport:mobile?{width:390,height:844}:{width:1366,height:840},
      hasTouch:mobile,isMobile:mobile,serviceWorkers:'block'});
    page.setDefaultTimeout(22000);
    const errors=[], heard=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('response',r=>{
      const path=new URL(r.url()).pathname;
      if(r.status()>=400 && path.startsWith('/assets/'))errors.push(r.status()+' '+path);
      if(path.includes('/audio/chapters/'))heard.push(path.split('/').at(-1));
    });
    await page.route('**/*',r=>new URL(r.request().url()).origin===origin.origin &&
      ['GET','HEAD'].includes(r.request().method())?r.continue():r.abort());
    await page.addInitScript(friend=>{
      for(const [key,data] of Object.entries({
        'intro.v1':'1','companion.v1':friend,
        'collection.v3':JSON.stringify({starterOpened:6,matches:48,wins:42,packs:2}),
        'campaign.v1':JSON.stringify({ember:7,grove:7,bastion:7,lumen:7,veil:7,tide:7,ended:true,place:'grove'}),
      })) localStorage.setItem('animyth.'+key,data);
    },pal);
    await page.goto(origin.href,{waitUntil:'domcontentloaded'});
    const tap = selector=>mobile?page.locator(selector).tap():page.locator(selector).click();
    const snapshot=()=>page.evaluate(()=>['campaign.v1','collection.v3','companion.v1'].map(k=>localStorage.getItem('animyth.'+k)));
    const play=async shot=>{
      await page.waitForFunction(shot=>{
        const v=document.querySelector('.ch-playing video');
        return v?.currentTime>.18 && v.currentSrc.endsWith('/'+shot+'.mp4');
      },shot);
      assert.equal(await page.locator('.ch-film').count(),1);
      assert.equal(await page.locator('.ch-film').evaluate(v=>v.videoWidth),mobile?672:1152);
    };
    await tap('#battleMenu');await tap('#openStory');await tap('.ch-open');
    const before=await snapshot();
    assert.equal(await page.evaluate(()=>Animyth.campaign.rivalPal()),other);
    await tap('[data-watch-realm=tide]');
    await play('haven');
    await tap('.chronicle [data-skip]');
    await tap('[data-watch-realm=ember] >> xpath=../summary');
    await tap('[data-scene=ember-6]');
    await tap('.ch-go');
    await play('coal-'+pal);
    assert(heard.includes(voice+'.mp3'));
    await tap('.chronicle [data-skip]');
    await tap('[data-scene=ending]');
    // Navigate to the card, then verify that the friend is never chosen for us.
    for(let i=0;i<7;i++) await tap('.ch-go');
    assert.match(await page.locator('.ch-first').getAttribute('aria-label'),new RegExp(pal,'i'));
    assert.equal(await page.locator('.ch-film').count(),0);
    await tap('.ch-first');
    await play('answer-'+pal);
    assert(await page.locator('.ch-boats').evaluate(el=>el.classList.contains('ch-unlit')));
    await page.waitForSelector('.ch-boats:not(.ch-unlit)');
    assert(heard.includes('127.mp3'));
    await play('goodnight');
    assert(heard.includes('128.mp3'));
    await tap('.ch-go');
    await page.waitForSelector('[data-scene=ending]');
    assert.deepEqual(await snapshot(),before);
    assert.deepEqual(errors,[]);
    console.log(engine,pal,other,'Ember, full realm, personal finale, lantern, voice and unchanged save passed');
    await page.close();
  }
} finally { await browser.close(); }
