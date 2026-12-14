// node tools/startup-check.mjs http://127.0.0.1:8080/ webkit phone
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const [base, engine='chromium', layout='desktop'] = process.argv.slice(2);
const url = new URL(base);
assert(['127.0.0.1','localhost','[::1]'].includes(url.hostname));
const phone = layout === 'phone';
const viewport = phone ? {width:402,height:714} : {width:1366,height:768};
const browser = await createRequire(import.meta.url)('playwright')[engine].launch(engine==='chromium' ? {
  executablePath:process.env.CHROMIUM_PATH, args:['--enable-unsafe-swiftshader','--mute-audio']
} : {});
try {
  const page = await browser.newPage({viewport,screen:viewport,isMobile:phone,hasTouch:phone,reducedMotion:'reduce'});
  page.setDefaultTimeout(25000);
  const errors = [];
  const reports = [];
  page.on('pageerror', e => { errors.push(e.message); console.error(e.message); });
  await page.addInitScript(() => {
    window.boots = 0;
    if (sessionStorage.getItem('offline')) Object.defineProperty(navigator,'onLine',{value:false,configurable:true});
    window.addEventListener('animyth:boot', () => {
      if (Animyth.soundscape.on()) Animyth.soundscape.muteToggle();
      ++window.boots;
    });
    if (!localStorage.getItem('animyth.collection.v3')) {
      localStorage.setItem('animyth.awakener.v1', JSON.stringify({name:[3,10],realm:'grove',call:'twin',sigil:'star',companion:'mossum',portrait:'assets/awakener/ready/tan-curly-chestnut-grove-mossum.webp'}));
      localStorage.setItem('animyth.collection.v3',JSON.stringify({starterOpened:3, matches:7, packs:2}));
      for (const key of ['intro','cardLesson','packLesson','elementLesson','awakenLesson']) localStorage.setItem('animyth.'+key+'.v1','1');
    }
  });
  const click = s => phone ? page.locator(s).first().tap() : page.locator(s).first().click();
  const shots = process.env.BOOT_SHOTS;
  const shot = async name => {
    if (shots) await page.screenshot({path:`${shots}/${engine}-${layout}-${name}.png`});
  };
  const save = () => page.evaluate(() => ['animyth.collection.v3','animyth.solo.v1','animyth.awakener.v1'].map(key=>localStorage.getItem(key)));
  const ready = async () => {
    await page.waitForSelector('.world-play');
    assert.equal(await page.evaluate(()=>window.boots),1);
    assert.equal(await page.locator('#retryGame').isVisible(),false);
  };
  const reload = () => page.reload({waitUntil:'domcontentloaded'});
  let mode = 'transient', retries = 0, release;
  const hold = new Promise(resolve => { release = resolve; });
  await page.route('**/*',async r => {
    const req=r.request(), u = new URL(req.url());
    if (req.method()==='POST' && u.pathname.endsWith('/rival/trail')) {
      reports.push(req.postDataJSON().trail.at(-1).slice(1));
      return r.fulfill({status:200,json:{}});
    }
    if (req.method()!=='GET' || u.origin!==url.origin || u.pathname.startsWith('/painter/')) return r.abort();
    if (u.pathname.endsWith('/collection.js')) {
      const retry=u.searchParams.has('retry');
      if (retry) ++retries;
      if (mode==='empty' && !retry) return r.fulfill({status:200,contentType:'text/javascript',body:'/* incomplete */'});
      if (mode==='late' && !retry) await hold;
      if (mode==='down' || (mode==='transient' && !retry)) return r.abort();
    }
    await r.continue();
  });
  await page.goto(url.href,{waitUntil:'domcontentloaded'});
  await ready();
  assert.equal(retries,1);
  assert.deepEqual(reports,[]);
  await click('.world-play');
  await click('#hand button:not(.insufficient)');
  await click('.placement-target[data-lane="1"]');
  await page.waitForSelector('.is-planned');
  const before = await save();
  assert.ok(JSON.parse(before[1]).plan.plays.length);
  console.log('PASS automatic retry and plan');

  mode='down'; retries=0;
  await reload();
  await page.waitForSelector('#retryGame');
  assert.equal(retries,2);
  assert.deepEqual(await save(),before);
  assert(await page.evaluate(()=> !window.boots && !window.Animyth?.ui && document.activeElement.id==='retryGame'));
  const checkButton = async () => {
    const box=await page.locator('#retryGame').boundingBox();
    const {width,height}=page.viewportSize();
    assert(box && box.width>=44 && box.height>=44 && box.x>=0 && box.y>=0 && box.x+box.width<=width && box.y+box.height<=height);
  };
  await checkButton();
  await shot('manual');
  if (phone) {
    for (const [width,height] of [[320,568],[844,390],[568,320]]) {
      await page.setViewportSize({width,height});
      await checkButton();
      await shot(String(width));
    }
    await page.setViewportSize(viewport);
  }
  mode='ok';
  if (phone) await click('#retryGame'); else await page.keyboard.press('Enter');
  await ready();
  assert.equal(retries,3);
  assert.deepEqual(reports,[['load-failed','collection.js']]);
  assert.deepEqual(await save(),before);
  await click('.world-play');
  await page.waitForSelector('.is-planned');
  assert.deepEqual(await save(),before);
  console.log('PASS manual retry, original hand and plan preserved');

  mode='down'; retries=0;
  await page.evaluate(()=>sessionStorage.setItem('offline','1'));
  await reload();
  await page.waitForSelector('#retryGame');
  assert.equal(retries,0);
  assert.match(await page.locator('#connectionTitle').textContent(),/offline/);
  await shot('offline');
  mode='ok';
  await page.evaluate(()=>{
    sessionStorage.removeItem('offline');
    delete navigator.onLine;
    for(let i=0;i<3;i++) dispatchEvent(new Event('online'));
  });
  await ready();
  assert.equal(retries,1);
  assert.equal(reports.length,1);
  assert.deepEqual(await save(),before);
  console.log('PASS reconnect once');

  mode='empty'; retries=0;
  await reload();
  await ready();
  assert.equal(retries,1);
  assert.deepEqual(await save(),before);
  console.log('PASS unusable collection response');

  mode='late'; retries=0;
  await reload();
  await ready();
  assert.equal(retries,1);
  await page.evaluate(()=>{ window.original = Animyth.collection; });
  release();
  await page.waitForLoadState('load');
  assert(await page.evaluate(()=>window.boots===1 && window.original===Animyth.collection));
  assert.deepEqual(await save(),before);
  assert.deepEqual(errors,[]);
  console.log('PASS',engine,layout,'late response, single boot and no page errors');
} finally { await browser.close(); }
