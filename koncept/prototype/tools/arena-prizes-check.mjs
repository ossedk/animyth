// Run from koncept/prototype, using a local static server only.
// node tools/arena-prizes-check.mjs http://127.0.0.1:8080/ [webkit]
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mutePage } from './local-rival-test.mjs';
process.env.RIVAL_DB=':memory:';
process.env.RIVAL_MAIL='off';
const {handle, clock}=await import('./rival-server.mjs');
const url=new URL(process.argv[2]);
assert(['127.0.0.1','localhost'].includes(url.hostname));
const engine=process.argv[3]??'chromium';
const browser=await createRequire(import.meta.url)('playwright')[engine].launch(engine==='chromium'?
  {executablePath:process.env.CHROMIUM_PATH,args:['--enable-unsafe-swiftshader','--mute-audio']}:{});
const errors=[];
try {
  const page=await browser.newPage({viewport:engine==='webkit'?{width:402,height:714}:{width:1366,height:768},
    isMobile:engine==='webkit',hasTouch:engine==='webkit',reducedMotion:'reduce'});
  await mutePage(page);
  await page.addInitScript(deck=>{
    localStorage.setItem('animyth.rival.base','/rival');
    localStorage.setItem('animyth.awakener.v1',JSON.stringify({name:[3,10],realm:'grove',call:'twin',sigil:'star',companion:'mossum',portrait:'assets/awakener/ready/tan-curly-chestnut-grove-mossum.webp'}));
    localStorage.setItem('animyth.collection.v3',JSON.stringify({starterOpened:6,deck,matches:48,wins:42,packs:0,cards:Object.fromEntries(deck.map(id=>[id,{copies:1,finish:'standard'}]))}));
    for(const key of ['intro','cardLesson','packLesson','elementLesson','awakenLesson']) localStorage.setItem('animyth.'+key+'.v1','1');
  },globalThis.Animyth.starterDeck);
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',async r=>{
    const req=r.request(), u=new URL(req.url());
    if(!['127.0.0.1','localhost'].includes(u.hostname)) return r.abort();
    if(req.method()==='POST'&&u.pathname.startsWith('/rival/')) {
      const [status,data]=handle('POST',u.pathname.slice('/rival'.length),req.postDataJSON(),{headers:req.headers(),socket:{}});
      return r.fulfill({status,json:data,headers:{'access-control-allow-origin':'*','access-control-allow-headers':'content-type, authorization'}});
    }
    if(req.method()!=='GET'||u.origin!==url.origin) return r.abort();
    return r.continue();
  });
  const calendar=[
    ['2026-12-14T12:00Z','I','Wavecrest',5],
    ['2027-02-01T12:00Z','II','Stormfeather',4],
    ['2027-03-29T12:00Z','III',null,3],
  ];
  for (const [at,chapter,outfit,count] of calendar) {
    clock.shift=Date.parse(at)-Date.now();
    await page.goto(new URL('site/arena/',url).href,{waitUntil:'domcontentloaded'});
    await page.locator('[data-season-title]').filter({hasText:'Chapter '+chapter}).waitFor();
    assert.equal(await page.locator('.win-prize').count(),count);
    assert.equal(await page.locator('.win-prize[data-big] em').textContent(),'Foil');
    const text=await page.locator('.win-list').innerText();
    if(outfit) assert(text.toLowerCase().includes(outfit.toLowerCase()));
    else assert.doesNotMatch(text,/wavecrest|stormfeather|crest call/i);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
    console.log('PASS site',engine,at,chapter,count);
  }
  await page.clock.setFixedTime(new Date(calendar[2][0]));
  await page.goto(url.href,{waitUntil:'domcontentloaded'});
  await page.waitForSelector('.world-play');
  assert.equal(await page.evaluate(()=>Animyth.rival.chapter()),3);
  if(!await page.locator('[data-rival]').first().isVisible() && await page.locator('.journey-toggle').first().isVisible()) await page.locator('.journey-toggle').first().click();
  await page.locator('[data-rival]').first().click();
  await page.waitForSelector('.arena-prizes');
  assert.equal(await page.locator('.arena-prize:has(.is-fan)').getAttribute('data-rarity'),'rare');
  assert.equal(await page.locator('.arena-prize:has(.is-fan) em').count(),0);
  assert.equal(await page.locator('.arena-tile.rival-chapter,.arena-ability').count(),0);
  assert.doesNotMatch(await page.locator('.arena-prizes').innerText(),/wavecrest|stormfeather|crest call/i);
  assert.deepEqual(errors,[]);
  console.log('PASS game',engine,'chapter III, rare foil in Spark, no seasonal outfit');
} finally { await browser.close(); }
