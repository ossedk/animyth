// Local, muted checks for Story. Use the same sandboxed saves as the crossing tests.
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { launch, freshPage } from './isolated-game.mjs';

const engine = process.argv[2] || 'chromium';
const browser = await (engine === 'webkit' ? createRequire(import.meta.url)('playwright').webkit.launch() : launch());
const complete = {ember:7,grove:7,bastion:7,lumen:7,veil:7,tide:7,ended:true,place:'grove'};
const tape = JSON.parse(readFileSync(new URL('./fixtures/solo-rounds-v1.ndjson',import.meta.url),'utf8').trim().split('\n')[38]);
try {
  for (const [width,height] of [[320,568],[402,714],[844,390],[1440,900]]) {
    const {page,errors} = await freshPage(browser,width,height,complete,true,'all',
      p=>p.addInitScript(()=>localStorage.setItem('animyth.companion.v1','mossum')));
    page.setDefaultTimeout(9000);
    const tap = selector=>width<500 ? page.locator(selector).tap() : page.locator(selector).click();
    const snapshot = ()=>page.evaluate(()=>localStorage.getItem('animyth.campaign.v1'));
    const initial = await snapshot();
    await page.evaluate(async () => { Animyth.chronicle.library(); await document.fonts.ready; });
    const close = page.locator('.ch-book [data-close]');
    const top = await close.boundingBox();
    assert.equal(await page.locator('.ch-book [data-chapter-film]').count(),7);
    assert.equal(await page.locator('.ch-book [data-scene]').count(),43);
    const check = async () => {
      const failures = await page.locator('.ch-book').evaluate(book=>{
        const issues = [];
        for (const el of book.querySelectorAll('button,summary,.ch-shelf')) {
          const r = el.getBoundingClientRect();
          if (!r.height) continue;
          if (r.height<44 || r.width<44 || r.left<0 || r.right>innerWidth+1 || el.scrollWidth>el.clientWidth+1)
            issues.push(el.textContent.slice(0,40));
        }
        for (const [a,b] of [['[data-chapter-film=haven]','[data-scene=ending]'],['[data-tide-haven]','[data-echo=start]']]) {
          const first = book.querySelector(a).getBoundingClientRect();
          const second = book.querySelector(b).getBoundingClientRect();
          if (first.right+6>second.left || Math.abs(first.top-second.top)>1) issues.push(a+' overlaps or stacks with '+b);
        }
        return issues;
      });
      assert.deepEqual(failures,[],engine+' '+width+' shelf controls');
    };
    await check();
    await tap('[data-tide-haven]');
    await tap('.tide-panel [data-tide-continue]');
    await tap('.ch-book [data-scene=ending]');
    await tap('.ch-shell [data-skip]');
    await page.waitForSelector('.ch-book');
    assert(await page.locator('[data-scene=ending]').evaluate(el=>document.activeElement===el));
    await tap('.ch-book [data-echo=start]');
    await tap('.echo-view [data-echo=back]');
    await page.locator('.ch-shelf').evaluate(e=>e.scrollTop=e.scrollHeight);
    assert.deepEqual(await close.boundingBox(),top);
    await tap('.ch-book [data-close]');
    assert.equal(await snapshot(),initial);
    await page.evaluate(t=>{ Animyth.keepsakes.record(t); Animyth.chronicle.library(); },tape);
    await check();
    await tap('.ch-book [data-echo=album]');
    await tap('.echo-album [data-echo=close]');
    await tap('.ch-book [data-close]');
    await page.evaluate(()=>{
      localStorage.setItem('animyth.campaign.v1',JSON.stringify({ember:7,grove:3}));
      Animyth.chronicle.library();
    });
    assert.equal(await page.locator('.ch-shelf > :first-child').getAttribute('class'),'ch-chapters');
    assert.equal(await page.locator('.ch-shelf [data-chapter-film]').count(),1);
    assert(await page.locator('details[open] [data-watch-realm=grove]').isVisible());
    assert.deepEqual(errors,[]);
    await page.close();
    console.log(engine,width,height,'Story layout, navigation and save checks passed');
  }
} finally { await browser.close(); }
