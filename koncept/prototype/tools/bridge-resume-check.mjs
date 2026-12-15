// Complete The Two Gates' opening reveal and reload before playing its bonus.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {launch,freshPage} from './isolated-game.mjs';
const {webkit}=createRequire(import.meta.url)('playwright');
for (const [width,height,safari] of [[402,714,false],[1440,850,false],[390,740,true]]) {
  const browser=safari?await webkit.launch():await launch();
  try {
    const {page,errors}=await freshPage(browser,width,height,{ember:1},true,'');
    page.setDefaultTimeout(7500);
    const act=sel=>page.locator(sel).first()[width<500?'tap':'click']();
    const card=async()=>{
      await page.locator('#hand .draw-bonus').waitFor();
      const mark=page.locator('#hand button:has(.draw-bonus)');
      assert.equal(await mark.count(),1);
      assert.match(await mark.getAttribute('aria-label'),/Halowl drew/);
      return mark.getAttribute('data-card');
    };
    try {
      await act('.world-play');
      await act('#hand button[data-card="halowl"]');
      await act('.placement-target[data-lane="1"]');
      await act('#commit');
      const bonus=await card();
      await page.reload({waitUntil:'domcontentloaded'});
      await act('.world-play');
      assert.equal(await card(),bonus);
      assert.deepEqual(errors,[]);
      console.log(browser.browserType().name(),width,'PASS bonus after reload');
    }catch(error) {
      console.log((await page.locator('body').innerText()).slice(-400));
      throw error;
    }
  }finally{await browser.close();}
}
