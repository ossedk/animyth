// Run against the local game with node tools/unbox-keyboard-check.mjs http://127.0.0.1:8080/
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const url = new URL(process.argv[2] || 'http://127.0.0.1:8080/');
assert(['localhost','127.0.0.1','[::1]'].includes(url.hostname));
const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH, args:['--enable-unsafe-swiftshader']});
try {
  const page = await browser.newPage({viewport:{width:1280,height:800}});
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.route('**/*', route => new URL(route.request().url()).origin === url.origin ? route.continue() : route.abort());
  await page.addInitScript(() => localStorage.setItem('animyth.intro.v1','1'));
  await page.goto(url.href,{waitUntil:'domcontentloaded'});
  await page.waitForSelector('.world-play');
  await page.evaluate(() => {
    let packs = 2;
    const find = rarity => Object.keys(Animyth.cards).find(id => Animyth.cards[id].rarity === rarity);
    Animyth.unbox.open({
      title:'Legend Pack', total:2, locked:true, remaining:() => packs,
      next:() => {
        packs--;
        return ['common','common','legendary','common'].map(rarity => ({id:find(rarity),finish:'standard',copies:1}));
      },
    });
  });
  const key = page.keyboard;
  const flipCount = () => page.locator('.unbox-card:disabled').count();
  const open = async () => {
    await page.locator('#unboxActions [data-unbox=open]').click();
    await page.waitForSelector('[data-unbox=flip]');
  };
  await open();
  assert(await page.locator('.unbox-key').isVisible());
  await key.press('Control+Space');
  assert.equal(await flipCount(),0);
  await key.down('Space');
  await key.down('Space');
  await key.down('Space');
  await key.up('Space');
  assert.equal(await flipCount(),1);
  await page.locator('.unbox-card[data-index="3"]').click();
  assert.equal(await flipCount(),2);
  await page.locator("#unboxTitle").click();
  await key.press('Space');
  assert.equal(await flipCount(),3);
  assert(await page.locator('.unbox-card[data-index="1"]:disabled').count());
  await key.down('Space');
  await page.waitForSelector('[data-unbox=next]');
  await key.down('Space');
  await key.up('Space');
  assert.equal(await page.locator('#unboxDialog').getAttribute('data-phase'),'revealed');
  assert.equal(await page.locator('[data-unbox=inspect]').count(),4);
  await page.locator('[data-unbox=next]').click();
  await open();
  await page.locator('[data-unbox=all]').focus();
  await key.press('Space');
  assert.equal(await flipCount(),1);
  await key.press('Space');
  await key.press('Space');
  await key.press('Space');
  assert.equal(await page.locator('.unbox-card[data-state=charging]').count(),1);
  await page.waitForSelector('[data-unbox=close]');
  assert.equal(await page.locator('[data-unbox=inspect][data-state=flipped]').count(),4);
  await page.locator('[data-unbox=close]').click();
  await page.waitForSelector('#unboxDialog',{state:'hidden'});
  assert.deepEqual(errors,[]);
  console.log('Single presses, held Space, mixed clicks, multiple packs and rare reveals passed.');
} finally {
  await browser.close();
}
