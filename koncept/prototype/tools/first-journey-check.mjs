// With a local build served by e.g. python3 -m http.server 8080, run
// node tools/first-journey-check.mjs http://127.0.0.1:8080/ (requires Playwright).
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const url = new URL(process.argv[2] || 'http://127.0.0.1:8080/');
assert(['127.0.0.1','localhost','[::1]'].includes(url.hostname), 'Use a local build');
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH,
  args: ['--enable-unsafe-swiftshader'],
});
const errors = [];
try {
  const page = await browser.newPage({
    viewport: { width: 402, height: 714 }, screen: { width: 402, height: 714 },
    isMobile: true, hasTouch: true, deviceScaleFactor: 1, reducedMotion: 'reduce',
  });
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', r => { if (r.status() >= 400) errors.push(r.url()); });
  await page.route('**/*', route => new URL(route.request().url()).origin === url.origin ? route.continue() : route.abort());
  const tap = selector => page.locator(selector).first().tap();
  const profile = () => page.evaluate(() => {
    const {matches,firstJourney,starterOpened,packs,bond} = Animyth.collection.read();
    return [matches,firstJourney,starterOpened,packs,bond.mossum,Animyth.campaign.node()?.name];
  });
  const reload = () => page.reload({waitUntil:'domcontentloaded'});
  await page.goto(url.href,{waitUntil:'domcontentloaded'});
  await tap('.intro-skip');
  const companion = '.intro-wake button[data-id=mossum]';
  await tap(companion);
  await tap(companion);
  await page.waitForSelector('body:not(.opening) #hand button');
  await tap('#hand button[data-card=mossum]');
  await tap('.placement-target');
  await page.waitForSelector('.is-planned');
  const unaffordable = page.locator('#hand .insufficient').first();
  assert.equal(await unaffordable.getAttribute('aria-disabled'), 'true');
  assert.doesNotMatch(await unaffordable.evaluate(el => getComputedStyle(el).filter), /brightness/);
  assert.match(await unaffordable.locator('.artwork').evaluate(el => getComputedStyle(el).filter), /brightness/);
  await reload();
  await page.waitForSelector('.world-play');
  assert.match(await page.locator('.world-play').innerText(),/back to battle/i);
  await tap('.world-play');
  await page.waitForSelector('.is-planned');
  for (let round=1; round<=3; round++) {
    if (round === 2) {
      await page.waitForSelector('#roundCoach[data-second]');
      assert.match(await page.textContent('#coachCount'), /Round 2 of 3/);
      assert.match(await page.textContent('#coachTitle'), /Mossum/);
      assert.match(await page.locator('#commit.pass').evaluate(el => getComputedStyle(el).borderImageSource), /hud-primary-metal/);
      const card = '#hand [data-coach-target]';
      await tap(card);
      await page.waitForSelector('#placementTrails[data-visible] g[data-available][data-lane="1"]');
      const target = page.locator('.rear-slot .placement-target[data-coach-target]');
      assert.match(await target.getAttribute('aria-label'), /Ashbridge.*Behind.*Mossum/);
      const rear = await target.boundingBox();
      const front = await page.locator('[data-anchor="seat-0-1-0"]').boundingBox();
      const lane = await page.locator('[data-anchor="lane-1"]').boundingBox();
      assert(rear.height >= 44 && rear.y >= front.y + front.height && rear.y + rear.height <= lane.y,
        JSON.stringify({rear,front,lane}));
      await target.tap();
      assert.equal(await page.locator('[data-anchor="seat-0-1-1"].is-planned').count(),1);
      assert.equal(await page.locator('#hand button:not([aria-disabled])').count(),0);
      await tap('#clear');
      assert.equal(await page.locator(card).count(),4);
      await tap(card);
      await target.tap();
    }
    await tap('#commit');
    if (round<3) await page.waitForFunction(n => document.querySelector('#rounds').textContent.includes(n+'/3')
      && !document.querySelector('#commit').disabled, round+1);
    if (round<3) assert.ok((await page.textContent('#announcement')).includes('Round '+(round+1)+' of 3.'));
  }
  await page.waitForSelector('#resultDialog[open]');
  assert.deepEqual(await profile(),[1,'reserved',1,1,1,'The Two Gates']);
  const progressBefore = await profile();
  await tap('#resultDialog .ch-memory');
  await page.waitForSelector('.chronicle .ch-go');
  assert.match(await page.locator('.ch-shell p').textContent(),/Stay/);
  await tap('.chronicle .ch-go');
  await tap('.chronicle .ch-go');
  await page.waitForSelector('#resultDialog[open]');
  assert.equal(await page.locator('.chronicle').count(),0);
  assert.deepEqual(await profile(),progressBefore);
  const first=await page.evaluate(()=>Animyth.collection.read().books.mossum?.first);
  assert.ok(first && first.round>=1 && first.round<=3 && first.lane>=0 && first.lane<3,JSON.stringify(first));
  await tap('#rematch');
  await tap('[data-unbox=open]');
  await tap('[data-unbox=all]');
  await tap('[data-unbox=close]');
  await page.waitForSelector('.awk [data-ready]');
  await reload();
  await tap('.awk [data-ready]');
  for (let i=0; i<4; i++) await tap('.awk .awk-actions .awk-next');
  await page.waitForSelector('.world-play');
  const finished = [1,null,1,1,1,'The Two Gates'];
  assert.deepEqual(await profile(),finished);
  await reload();
  await page.waitForSelector('.world-play');
  assert.deepEqual(await profile(),finished);
  assert.deepEqual(await page.evaluate(()=>Animyth.collection.read().books.mossum.first),first);
  assert.deepEqual(errors,[]);
  console.log('First Spark, plan restore, one prize, creator reload and The Two Gates passed.');
} finally {
  await browser.close();
}
