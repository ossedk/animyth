// Run with the Playwright setup in tools/isolated-game.mjs. Fresh, muted storage per viewport.
import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { freshPage, launch } from './isolated-game.mjs';

const out = process.env.HOME_SHOTS;
if (out) mkdirSync(out, { recursive: true });
const campaign = { ended:true,tovoArrival:true, ember:7, grove:7, bastion:7, lumen:7, veil:7, tide:7 };
const browser = await launch();
async function check(width, height) {
  const { page, errors } = await freshPage(browser, width, height, campaign, true, '', p =>
    p.addInitScript(() => { globalThis.AnimythWayHome = true; }));
  page.setDefaultTimeout(4000);
  const el = selector => page.locator(selector).first();
  const tap = selector => width < 500 ? el(selector).tap() : el(selector).click();
  const shot = name => out && page.screenshot({path:join(out, 'book-'+width+'-'+name+'.png')});
  const readDeck = () => page.evaluate(() => Animyth.collection.read().deck);
  const more = async () => {
    if (!await el('[data-deck=share]').isVisible()) await tap('[data-deck=more]');
  };
  try {
    const data = await page.evaluate(() => {
      const { playable, cards, wayHome:H, collection:C, starterDeck, deckTools } = Animyth;
      const owned = Object.fromEntries(playable.slice(0,150).map(id => [id, {copies:1}]));
      const profile = {...C.read(), cards:owned, deck:starterDeck, bond:{tovo:10}};
      localStorage.setItem('animyth.collection.v3', JSON.stringify(profile));
      C.homeAction({type:'begin'});
      for (let index=0; index<18; index++) {
        const realm=Math.floor(index/3);
        C.homeAction({type:'clear',index});
        C.homeAction({type:'choose',index:realm,card:H.options(realm)[index%3]});
        if (index%3===2) for (const badge of [0,1]) C.homeAction({type:'badge',index:realm,badge});
      }
      C.homeAction({type:'finish',card:'clapper'});
      const state = C.read();
      for (const id of playable) if (deckTools.decode(deckTools.encode([id]))?.[0] !== id)
        throw Error('Deck code mismatch for '+id);
      Animyth.book.show('album');
      return { owned:Object.keys(state.cards).length, earned:H.earned(state.wayHome).length, starterDeck,
        common:playable.filter(id=>cards[id].faction==='tide'&&cards[id].rarity==='common').length };
    });
    assert.equal(data.owned, 200);
    assert.equal(data.earned, 50);
    assert.equal(await page.locator('#archiveGrid [data-card]').count(), 200);
    for (const selector of ['[data-album=tide]','#albumRarity']) {
      if (!await el(selector).isVisible()) await tap('[data-filters]');
      if (selector==='#albumRarity') await el(selector).selectOption('common');
      else await tap(selector);
    }
    assert.equal(await page.locator('#archiveGrid [data-card]').count(),data.common);
    await tap('#archiveGrid [data-card=tovo]');
    const recipe='#archiveInspect details:has-text("Try a combination")';
    await tap(recipe+' summary');
    assert.match(await el(recipe+' p').innerText(),/Protect Mossum/);
    await shot('recipe');
    await tap(recipe+' summary');
    const art=el('#archiveInspect .home-keepsake img');
    await art.scrollIntoViewIfNeeded();
    assert.match(await art.getAttribute('src'),/home-dawn.webp/);
    await art.evaluate(img=>img.decode());
    const last=page.locator('#archiveInspect .atlas-memories .open').last();
    await last.scrollIntoViewIfNeeded();
    assert.equal(await last.innerText(),'It rained last night. I had to ask.');
    assert.ok(await last.evaluate(item => parseFloat(getComputedStyle(item).fontSize)>=15));
    await shot('memory');
    if (await el('#backToGrid').isVisible()) await tap('#backToGrid');
    await tap('[data-book=deck]');
    assert.equal(await page.locator('#deckGrid .deck-add').count(),200);
    await more();
    await tap('[data-deck=share]');
    const original = await el('.share-code').innerText();
    assert.match(original,/^AM2-[A-Z0-9]{24}$/);
    assert.ok(!(await el('[data-copy^="http"]').getAttribute('data-copy')).includes('wayhome'));
    if (await el('[data-deck=more]').isVisible()) await tap('[data-deck=more]');
    await tap('.deck-add[data-deck-card=ombi]');
    assert.equal((await readDeck()).length,11);
    await tap('[data-filter=element][data-value=tide]');
    assert.equal(await page.locator('#deckGrid .deck-add').count(),34);
    await tap('.deck-add[data-deck-card=tovo]');
    const mixed = await readDeck();
    assert.deepEqual(mixed,data.starterDeck.map(id=>id==='ombi'?'tovo':id));
    await shot('edited');
    await more();
    await tap('[data-deck=share]');
    const code = await el('.share-code').innerText();
    const link = await el('[data-copy^="http"]').getAttribute('data-copy');
    assert.match(code,/^AM2-[A-Z0-9]{24}$/);
    assert.equal(new URL(link).searchParams.get('wayhome'),'1');
    assert.equal(new URL(link).searchParams.get('deck'),code);
    await el('.share-code').scrollIntoViewIfNeeded();
    await shot('share');
    for (const [text, expected] of [[original,data.starterDeck],[link,mixed],[original,data.starterDeck],[code,mixed]]) {
      await more();
      await tap('[data-deck=paste]');
      await el('#deckCode').fill(text);
      await tap('[data-deck=import]');
      assert.deepEqual(await readDeck(),expected);
    }
    await tap('#archiveDialog .close');
    await page.evaluate(()=>document.getElementById('rulesDialog').showModal());
    await tap('#rulesTabs button:has-text("Footprints")');
    assert.equal(await el('#rulesBody').getAttribute('data-step'),'footprint');
    assert.match(await el('#rulesBody .rules-text').innerText(),/Tap Protect/);
    await el('#rulesBody img').evaluate(img=>img.decode());
    const rows = await page.locator('#rulesTabs button').evaluateAll(tabs=>new Set(tabs.map(tab=>tab.offsetTop)).size);
    assert.equal(rows, width<500?2:1);
    await shot('footprints');
    assert.deepEqual(errors,[]);
    console.log(width,'verified 200 cards, Tovo, mixed AM2 and Footprints');
  } catch (error) {
    await shot('failed');
    console.error(width,errors);
    throw error;
  } finally { await page.close(); }
}
try {
  for (const [w,h] of [[320,568],[390,740],[1300,900]]) await check(w,h);
} finally { await browser.close(); }
