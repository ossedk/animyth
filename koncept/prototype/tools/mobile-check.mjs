// With a local build served by e.g. python3 -m http.server 8080, run
// node tools/mobile-check.mjs http://127.0.0.1:8080/ (requires Playwright).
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
    isMobile: true, hasTouch: true, deviceScaleFactor: 3, reducedMotion: 'reduce',
  });
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', r => { if (r.status() >= 400) errors.push(r.url()); });
  await page.route('**/*', route => new URL(route.request().url()).origin === url.origin ? route.continue() : route.abort());
  await page.addInitScript(() => {
    localStorage.setItem('animyth.awakener.v1',JSON.stringify({name:[3,10],realm:'grove',call:'twin',sigil:'star',companion:'mossum',portrait:'assets/awakener/ready/tan-curly-chestnut-grove-mossum.webp'}));
    localStorage.setItem('animyth.collection.v3', JSON.stringify({starterOpened:3, matches:7, packs:2}));
    for (const key of ['intro','cardLesson','packLesson','elementLesson','awakenLesson']) {
      localStorage.setItem('animyth.' + key + '.v1', '1');
    }
  });
  const tap = selector => page.locator(selector).first().tap();
  async function visit(index) {
    await tap('.world-index');
    await page.locator('.world-label').nth(index-1).tap();
    await page.waitForFunction(() => document.querySelectorAll('.world-tag').length === 5);
    await tap('.world-back');
  }
  async function loss(selector) {
    await page.locator(selector).evaluate(canvas => {
      window.loss = canvas.getContext('webgl2').getExtension('WEBGL_lose_context');
      window.loss.loseContext();
    });
  }
  // Hold back the globe code, then one essential texture. Neither gap should show the match.
  const checkCover = async () => {
    assert(await page.locator('#worldLoading').isVisible());
    for (const selector of ['.topbar', '#match', '#world']) assert(await page.locator(selector).isHidden(), selector);
  };
  const hold = async pattern => {
    let release;
    const gate = new Promise(resolve => { release = resolve; });
    await page.route(pattern, async route => { await gate; await route.continue(); }, { times: 1 });
    return release;
  };
  const releaseBundle = await hold('**/globe.bundle.js*');
  const releaseSurface = await hold('**/surface-data.png*');
  await page.goto(url.href, {waitUntil:'domcontentloaded'});
  await checkCover();
  releaseBundle();
  await page.waitForSelector('#world:not([hidden]) .world-canvas', { state: 'attached' });
  await checkCover();
  releaseSurface();
  await page.waitForSelector('#worldLoading', { state: 'hidden' });
  for (let realm=1; realm<=6; realm++) await visit(realm);
  assert.equal(await page.evaluate(() => performance.getEntriesByType('resource')
    .filter(r => /arena\.bundle|\.k1\.glb|tripo\.glb|awakener\/tripo|wardrobe\.bundle/.test(r.name)).length), 0);
  await loss('.world-canvas');
  await page.waitForSelector('.world[data-still] .world-label');
  await tap('.world-label');
  await tap('.world-back');
  await page.evaluate(() => window.loss.restoreContext());
  await page.waitForSelector('.world:not([data-still]) .world-canvas');
  await tap('.world-play');
  await page.waitForSelector('#arenaStage[data-renderer=ready]');
  assert.equal(await page.locator('.world-canvas').count(),0);
  await tap('#hand button:not(.insufficient)');
  await tap('.placement-target[data-lane="1"]');
  await page.waitForSelector('.is-planned');
  const plan = () => page.locator('.is-planned button,#hand button').evaluateAll(cards => cards.map(c => c.dataset.card));
  const before = await plan();
  const counters = () => page.locator('#rounds,#energy,#playerScore,#botScore').allTextContents();
  const original = await counters();
  const memory = () => page.evaluate(() => {
    const {pictures,figures,pictureMb,meshMb} = Animyth.arena.memory();
    return {pictures,figures,pictureMb,meshMb};
  });
  const first = await memory();
  for (let i=0; i<20; i++) {
    await tap('#homeLink');
    await visit(i % 6 + 1);
    await page.evaluate(()=>Animyth.awakener.show());
    await tap('[data-wardrobe]');
    await page.waitForSelector('.ks-stage canvas[data-ready]');
    await tap('[data-turn="1"]');
    await tap('[data-exit]');
    await page.waitForSelector('.ks-dialog',{state:'detached'});
    await tap('.san-close');
    assert.equal(await page.locator('script[src*="wardrobe.bundle"]').count(),1);
    assert.match(await page.locator('.world-play').textContent(), /Back to battle/i);
    await tap('.world-play');
    assert.deepEqual(await plan(),before);
    assert.deepEqual(await counters(),original);
    assert.equal(await page.locator('.world-canvas').count(),0);
  }
  console.log('Arena scene estimates before / after twenty visits', first, await memory());
  await page.setViewportSize({width:844,height:390});
  await page.waitForFunction(() => document.querySelector('.player-panel').getBoundingClientRect().left >= document.querySelector('#arenaStage').clientWidth - 1);
  await tap('#battleMenu');
  await tap('#openRules');
  await page.keyboard.press('Escape');
  await loss('#arenaCanvas');
  await page.waitForSelector('body.arena-offline');
  await tap('#clear');
  await tap('#hand button:not(.insufficient)');
  await tap('.placement-target[data-lane="1"]');
  // The arena must recover by itself, keeping any edits on the fallback board.
  await page.waitForSelector('#arenaStage[data-renderer=ready]');
  await page.setViewportSize({width:320,height:568});
  await tap('#commit');
  await page.waitForFunction(() => document.querySelector('#rounds').textContent.includes('2/4'));
  assert.deepEqual(errors,[]);
  console.log('Six realms, two WebGL recoveries, twenty resumes, rotation, rules and round resolution passed.');
} finally {
  await browser.close();
}
