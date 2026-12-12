// Run against a local build with Playwright, as for mobile-check.mjs.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const url = new URL(process.argv[2] || 'http://127.0.0.1:8080/');
assert(['localhost','127.0.0.1','[::1]'].includes(url.hostname));
const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--enable-unsafe-swiftshader']});
const errors = [];
try {
  const page = await browser.newPage({viewport:{width:390,height:700}, reducedMotion:'reduce', hasTouch:true, isMobile:true});
  page.on('pageerror', e => errors.push(e.message));
  page.on('response', r => { if (r.status() >= 400) errors.push(r.url()); });
  await page.route('**/*', route => new URL(route.request().url()).origin === url.origin ? route.continue() : route.abort());
  const resize = async (width,height) => {
    await page.setViewportSize({width,height});
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
  };
  await page.goto(new URL('?fullIntro',url).href, {waitUntil:'domcontentloaded'});
  await page.waitForSelector('.intro-skip');
  for (const selector of ['.intro-skip','.intro-mute']) {
    assert(await page.locator(selector).evaluate(node => {
      const css = getComputedStyle(node);
      const luminance = value => value.match(/\d+/g).slice(0,3).reduce((y, channel, i) => {
        const c = +channel / 255;
        return y + [.2126,.7152,.0722][i] * (c <= .04045 ? c/12.92 : ((c+.055)/1.055)**2.4);
      },0);
      return (luminance(css.color)+.05)/(luminance(css.backgroundColor)+.05) >= 4.5;
    }), selector + ' has too little contrast');
  }
  await page.locator('.intro-skip').tap();
  const starter = page.locator('.intro-wake [data-id=mossum]');
  await starter.tap();
  await starter.tap();
  await page.waitForSelector('.awk [data-ready]');
  for (const [w,h] of [[320,568],[390,700],[844,390],[1440,900]]) {
    await resize(w,h);
    const box = await page.locator('.awk .awk-next').boundingBox();
    assert(box && box.y >= 0 && box.y+box.height <= h && box.x >= 0 && box.x+box.width <= w, 'Next clipped at '+w);
  }
  await page.evaluate(() => {
    localStorage.setItem('animyth.intro.v1','1');
    localStorage.setItem('animyth.collection.v3', JSON.stringify({starterOpened:0,matches:19,wins:13,packs:2}));
  });
  await page.goto(url.href,{waitUntil:'domcontentloaded'});
  await page.waitForSelector('.world-play');
  // This device defers the arena until play. The world shortcuts must already fit without its CSS class.
  await resize(1440,900);
  for (const id of ['openArchive','battleMenu']) {
    const box = await page.locator('#'+id).boundingBox();
    assert(box && box.width === 44 && box.height === 44, id + ' is oversized on world load');
  }
  await page.locator('#battleMenu').tap();
  await page.locator('#openArchive .menu-label').waitFor({state:'visible'});
  await page.locator('#battleMenu').tap();
  await page.evaluate(() => {
    for(let i=0;i<6;i++) Animyth.collection.openStarter();
    Animyth.book.show('album');
  });
  for (const [w,h] of [[760,1024],[761,1024],[768,1024],[820,1180],[1024,1366]]) {
    await resize(w,h);
    const boxes = await page.locator('#archiveGrid .atlas-tile').evaluateAll(nodes=>nodes.map(n=>[n.clientWidth,n.clientHeight]));
    assert(boxes.length >= 150 && boxes.every(([width,height]) => width > 0 && height >= width*1.4), 'Album collapsed at '+w);
  }
  for (const [w,h] of [[1440,900],[1366,768],[1024,768],[844,390],[390,700],[320,568]]) {
    await resize(w,h);
    await page.evaluate(()=>Animyth.ui.inspectLegend(Animyth.collection.read().deck[0]));
    const button = page.locator('#archiveInspect [data-action=deck-toggle]');
    await button.waitFor({state:'visible'});
    assert.equal(await button.getAttribute('aria-label'),'Remove from deck');
    assert(await button.evaluate(el => el.clientWidth >= el.scrollWidth && el.clientHeight >= el.scrollHeight), 'Deck action clipped at '+w);
  }
  assert.deepEqual(errors,[]);
  console.log('Intro contrast, hero controls, album rows and deck actions passed.');
} finally { await browser.close(); }
