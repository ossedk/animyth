// Muted Chromium / mobile WebKit, local files and a disposable in-memory Rival service.
// Fix only the deal and defender's decisions so the same combinations are always reachable.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { launch, freshPage, origin } from './isolated-game.mjs';
const { webkit } = createRequire(import.meta.url)('playwright');
process.env.RIVAL_DB = ':memory:';
const { handle } = await import('./rival-server.mjs');
const { battle, starterDeck } = globalThis.Animyth;
const deck = ['flarrow', 'halowl', 'swashle', 'gloamer', ...starterDeck.filter(id => id !== 'halowl').slice(-8)];
const createMatch = battle.createMatch;
battle.createMatch = (n, options) => createMatch(n, { ...options, order: deck, traits: [] });
battle.choosePlan = () => ({ plays: [], wake: null });

async function check(browser, phone) {
  const width = phone ? 402 : 1366, height = phone ? 714 : 768;
  const turns = [], failures = [];
  let lost;
  const { page, errors } = await freshPage(browser, width, height, { ember: 6 }, true, '', async p => {
    await p.addInitScript(deck => {
      localStorage.setItem('animyth.rival.base', '/rival');
      localStorage.setItem('animyth.awakener.v1', JSON.stringify({ name: [3, 10], realm: 'grove', call: 'twin',
        sigil: 'star', companion: 'mossum', portrait: 'assets/awakener/ready/tan-curly-chestnut-grove-mossum.webp' }));
      localStorage.setItem('animyth.collection.v3', JSON.stringify({ starterOpened: 6, deck, matches: 48, wins: 42, packs: 0,
        cards: Object.fromEntries(deck.map(id => [id, { copies: 1, finish: 'standard' }])) }));
    }, deck);
    await p.route(origin + '/rival/**', async route => {
      const req = route.request(), path = new URL(req.url()).pathname.slice('/rival'.length);
      const [status, data] = handle(req.method(), path, req.postDataJSON(), { headers: req.headers(), socket: {} });
      if (status !== 200) failures.push([path, status, data.error]);
      if (path === '/round') {
        if (req.postDataJSON().round === 3 && !lost) {
          lost = data;
          return route.abort();
        }
        turns.push(data);
      }
      return route.fulfill({ status, json: data });
    });
  });
  const hit = selector => page.locator(selector).first()[phone ? 'tap' : 'click']();
  const shot = async name => {
    if (process.env.ANIMYTH_SHOTS) await page.screenshot({ path: resolve(process.env.ANIMYTH_SHOTS, 'stored-' + width + '-' + name + '.png') });
  };
  const play = async (id, lane, swap) => {
    await hit('#hand button[data-card="' + id + '"]');
    await hit('button.placement-target[data-lane="' + lane + '"]');
    if (swap != null) {
      await hit('[data-swap="' + swap + '"]');
      await Promise.all([page.waitForEvent('requestfailed', req => req.url().endsWith('/rival/round')), hit('#commit')]);
    }
    await hit('#commit');
    await page.waitForFunction(card => !document.querySelector('#commit').disabled &&
      !document.querySelector('#hand button[data-card="' + card + '"]'), id);
    await page.waitForFunction(() => document.querySelectorAll('#hand button[data-card]').length > 0);
    const turn = turns.at(-1);
    assert.deepEqual(turn.mine.plays, [{ id, lane, ...(swap != null && { destination: swap }) }]);
    const [own, foe] = turn.next.sides;
    assert([...own.deck, ...foe.hand, ...foe.deck].every(c => c.hidden));
    assert.deepEqual(await page.locator('#hand button[data-card]').evaluateAll(nodes => nodes.map(n => n.dataset.card).sort()), [...own.hand].sort());
  };
  try {
    if (!await page.locator('[data-rival]').first().isVisible() && await page.locator('.journey-toggle').first().isVisible()) await hit('.journey-toggle');
    await hit('[data-rival]');
    await hit('[data-find]');
    await page.waitForSelector('[data-battle]');
    await shot('match');
    await hit('[data-battle]');
    await page.waitForSelector('#hand button');
    assert(await page.evaluate(() => Animyth.ui.usesBridges()));
    await play('flarrow', 0);
    await play('halowl', 1);
    await page.waitForSelector('#hand .is-discount');
    assert.equal(turns[1].draws.length, 2);
    await shot('draw');
    await play('swashle', 1, 0);
    assert.deepEqual(turns[2], lost);
    assert.equal(turns[2].next.sides[0].board[0][0].id, 'halowl');
    await play('gloamer', 2);
    await hit('#bridgeTools summary');
    const rect = await page.locator('#bridgeTools details > div').boundingBox();
    assert(rect.x >= 0 && rect.x + rect.width <= width && rect.y >= 0 && rect.y + rect.height <= height);
    await page.waitForTimeout(500);
    await shot('glimpse');
    await hit('#bridgeTools summary');
    await hit('#commit');
    await page.waitForFunction(() => document.querySelectorAll('#rounds .past').length === 5 && !document.querySelector('#commit').disabled);
    await hit('#commit');
    await page.waitForSelector('#resultDialog[open]');
    assert.equal(turns.length, 6);
    assert.equal(turns.at(-1).result.me.matches, 1);
    await shot('result');
    assert.deepEqual(failures, []);
    assert.deepEqual(errors, []);
    console.log('PASS', width, height, 'stored Rival deck, Flarrow, Halowl, Crosscurrent, lost response retry, Eavesdrop, ranked result');
  } catch (error) {
    await shot('failure');
    console.error(failures, errors);
    throw error;
  } finally { await page.close(); }
}
for (const phone of [false, true]) {
  const browser = phone ? await webkit.launch() : await launch();
  try { await check(browser, phone); } finally { await browser.close(); }
}
