// Run against a local build with Playwright, as for first-journey-check.mjs.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const url = new URL(process.argv[2] || 'http://127.0.0.1:8080/');
assert(['127.0.0.1','localhost','[::1]'].includes(url.hostname), 'Use a local build');
const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--enable-unsafe-swiftshader']});
try {
  for (const mobile of [false,true]) {
    const page = await browser.newPage({
      viewport:mobile ? {width:390,height:700} : {width:1366,height:768},
      isMobile:mobile, hasTouch:mobile, reducedMotion:mobile ? 'reduce' : 'no-preference'
    });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.route('**/*', route => new URL(route.request().url()).origin === url.origin ? route.continue() : route.abort());
    await page.addInitScript(() => {
      localStorage.setItem('animyth.intro.v1','1');
      localStorage.setItem('animyth.companion.v1','mossum');
      localStorage.setItem('animyth.collection.v3',JSON.stringify({starterOpened:6,matches:9,wins:4,packs:2}));
      localStorage.setItem('animyth.campaign.v1',JSON.stringify({ember:3}));
      localStorage.setItem('animyth.awakener.v1',JSON.stringify({name:[3,10],call:'twin',realm:'ember',sigil:'star',companion:'mossum',portrait:'assets/awakener/ready/tan-braids-brown-ember-rillik.webp'}));
    });
    await page.goto(url.href,{waitUntil:'domcontentloaded'});
    const click = selector => mobile ? page.locator(selector).tap() : page.locator(selector).click();
    const snapshot = () => page.evaluate(() => ['intro','companion','collection','campaign','awakener','solo','cardLesson','packLesson']
      .map(key => localStorage.getItem('animyth.'+key+(key==='collection'?'.v3':'.v1'))));
    await page.waitForSelector('.world-dock');
    const before = await snapshot();
    const watch = async () => {
      await click('#battleMenu'); await click('#openStory');
      await page.waitForSelector('.intro[data-stage=film]');
      assert.equal(await page.locator('.intro-title,.intro-wake,.awk').count(),0);
      if (mobile) assert.match(await page.locator('.intro-line').textContent(),/Two taps from Furnax/);
      else await page.waitForFunction(()=>document.querySelector('.intro-film video').readyState>=1);
    };
    const returned = async () => {
      await page.waitForSelector('.intro',{state:'detached',timeout:12000});
      assert.equal(await page.locator('.intro-wake,.awk,.lesson-open,body.intro-open').count(),0);
      assert(await page.locator('#battleMenu').evaluate(el => el===document.activeElement && !el.closest('[inert]')));
      assert.deepEqual(await snapshot(),before);
    };
    await watch();
    const movie = page.locator('.intro-film video');
    assert.equal(await movie.count(),1);
    if (mobile) {
      assert.equal(await movie.getAttribute('src'),null);
    } else {
      await page.waitForFunction(()=>document.querySelector('.intro-film video').currentTime>.2);
      assert.match(await movie.getAttribute('src'),/third-tap\/kalyra\.mp4$/);
      assert(Math.abs(await movie.evaluate(v=>v.duration) - 201.208)<.1);
      await page.waitForSelector('.intro[data-watching]');
      await page.mouse.move(110,100);
      await page.waitForSelector('.intro:not([data-watching])');
      assert(!await movie.evaluate(v=>v.paused));
      await click('.intro-pause');
      assert(await movie.evaluate(v=>v.paused));
      await click('.intro-pause');
      await click('.intro-fwd');
      await page.waitForFunction(()=>document.querySelector('.intro-film video').currentTime>=32);
      await click('.intro-fwd');
      await page.waitForFunction(()=>document.querySelector('.intro-line').textContent.includes('Hollow'));
    }
    await click('.intro-skip'); await returned();
    await watch(); await page.keyboard.press('Escape'); await returned();
    await watch(); await click('.intro-fwd'); await click('.intro-prev'); await click('.intro-prev'); await returned();
    await watch();
    for(let i=0;i<5;i++) await click('.intro-fwd');
    assert.match(await page.locator('.intro-fwd').textContent(),/Done/);
    await click('.intro-fwd'); await returned();
    await watch();
    // Reduced motion defaults to self-paced reading. Opt in, then let the media clock end the story.
    if (mobile) {
      await click('.intro-retry');
      await page.waitForFunction(()=>document.querySelector('.intro-film video').currentTime>.2);
      assert.match(await movie.getAttribute('src'),/third-tap\/kalyra-portrait\.mp4$/);
    }
    await page.waitForFunction(()=>document.querySelector('.intro-film video').readyState>=2);
    await movie.evaluate(v=>v.currentTime=v.duration-.6);
    await returned();
    assert.deepEqual(errors,[]);
    console.log(mobile?'Mobile':'Desktop', 'Story replay, navigation, automatic ending, focus and saved progress passed.');
    await page.close();
  }
} finally { await browser.close(); }
