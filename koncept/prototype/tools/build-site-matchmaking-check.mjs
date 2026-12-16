// Run with the Playwright setup used by crossings-site-check.mjs. No requests reach the live site.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { existsSync, mkdirSync, realpathSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { launch } from './isolated-game.mjs';

const { webkit } = createRequire(import.meta.url)('playwright');
const root = resolve(import.meta.dirname, '..');
const output = resolve(process.argv[2] || join(root, '../../reports/Animyth-ai/site'));
const host = 'https://animyth.gg', game = 'https://play.animyth.gg';
const cards = 'ombi.askefroe.revling.mossum.plumm.skifer.bulo.tuffel.olumo.agerly.vexara.kazrith'.split('.');
const decks = [{cards,call:'twin'},{cards:cards.toReversed(),call:null}];
const leagues = ['Spark', 'Kindle', 'Blaze', 'Radiant', 'Legend'];
mkdirSync(output, { recursive: true });

// Public responses contain no account identifiers. The first two share a rank.
function board(league) {
  const points = 100 + 300 * league;
  return { league, leagueName: leagues[league], rows: [
    { rank: 1, name: ['River', 'hunter'], look: 'tan-braids-brown-ember-rillik', points },
    { rank: 1, name: null, look: null, points },
    { rank: 3, name: ['Sky', 'catcher'], look: 'olive-scarf-black-veil-ombi', points: points - 10 },
  ] };
}
function worldBoard() {
  const rows = Array.from({length:100}, (_, i) => {
    const points = i < 2 ? 1500 : (100 - i) * 15, league = Math.min(4, Math.floor(points / 300));
    const row = board(league).rows[i % 3];
    return {...row, name:i === 0 ? 'Stormwanderer' : row.name, rank:i < 2 ? 1 : i + 1,
      points, league, leagueName:leagues[league], tier:league === 4 ? null : 1 + Math.floor(points % 300 / 100)};
  });
  return {total:117, rows};
}

for (const [width, height, engine] of [[402, 714, 'webkit'], [320, 568, 'chromium'], [1440, 900, 'chromium']]) {
  const browser = await (engine === 'webkit' ? webkit.launch() : launch());
  try {
    const mobile = width < 500, errors = [];
    const page = await browser.newPage({ viewport: { width, height }, isMobile: mobile, hasTouch: mobile,
      reducedMotion: 'reduce', serviceWorkers: 'block' });
    page.setDefaultTimeout(10_000);
    page.on('pageerror', e => errors.push([page.url(), e.message]));
    await page.addInitScript(() => {
      globalThis.AudioContext = globalThis.webkitAudioContext = undefined;
      HTMLMediaElement.prototype.play = async function () { this.muted = true; };
    });
    // Deliberately allow an older Legend response to arrive after Kindle.
    const first = Promise.withResolvers(), requests = [];
    await page.route('**/*', async route => {
      const req = route.request(), url = new URL(req.url());
      if (['data:', 'blob:'].includes(url.protocol)) return route.continue();
      if (![host, game].includes(url.origin)) return route.abort();
      if (url.pathname === '/painter/rival/public/season') return route.fulfill({ json: { chapter: 1,
        leagues: leagues.map((name, league) => ({ name, league, players: league === 1 ? 2 : 0 })) } });
      if (url.pathname === '/painter/rival/public/board') {
        const body = req.postDataJSON(), { league } = body;
        requests.push(body);
        if (body.scope === 'world') return route.fulfill({ json: worldBoard() });
        if (league === 4) await first.promise;
        return route.fulfill({ json: league === 3 ? {league, leagueName:leagues[league], rows:[]} : board(league) });
      }
      if (url.pathname === '/painter/rival/public/decks') return route.fulfill({ json: { decks } });
      if (req.method() !== 'GET' || url.pathname.includes('/audio/')) return route.abort();
      const base = url.origin === game || url.pathname.startsWith('/assets/') ? root : join(root, 'site');
      const path = resolve(base, '.' + url.pathname + (url.pathname.endsWith('/') ? 'index.html' : ''));
      return existsSync(path) && realpathSync(path).startsWith(root + '/') && statSync(path).isFile()
        ? route.fulfill({ path }) : route.abort();
    });
    const hit = selector => page.locator(selector)[mobile ? 'tap' : 'click']();
    const fits = async () => {
      await page.evaluate(() => document.fonts.ready);
      assert(await page.evaluate(() => Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) <= innerWidth),
        'Horizontal overflow on ' + page.url());
    };
    const shot = async label => {
      // WebKit can capture a page transition mid-scroll even after the anchor has settled.
      await page.waitForTimeout(400);
      return page.screenshot({ path: join(output, width + '-' + label + '.jpg'), quality: 90 });
    };
    await page.goto(host + '/arena/', { waitUntil: 'domcontentloaded' });
    const playDeck = page.locator('.deck-list a.needs-play');
    await playDeck.first().waitFor();
    assert.deepEqual(await playDeck.evaluateAll(links => links.map(a => a.href)), [
      host + '/play?deck=' + cards.join('.') + '&call=twin',
      host + '/play?deck=' + cards.toReversed().join('.'),
    ]);
    for (const asset of ['link[href*="living.css?v="]', 'script[src*="living.js?v="]']) {
      const version = await page.locator(asset).evaluate(el => new URL(el.href || el.src).searchParams.get('v'));
      assert.match(version, /world-board-/);
    }
    const points = page.locator('.board-list .pts').first();
    await points.filter({ hasText: '1500' }).waitFor();
    await page.waitForFunction(() => document.querySelector('.season-players').innerText === '2');
    assert.deepEqual(requests, [{scope:'world'}]);
    assert.equal(await page.locator('.league-tabs [aria-pressed=true]').getAttribute('data-scope'), 'world');
    assert.equal(await page.locator('.board-list li:visible').count(), 10);
    assert.equal(await page.locator('.board-list li').count(), 100);
    assert.equal(await page.locator('.board-list .division').first().innerText(), 'Legend');
    assert.equal(await page.locator('.board-list li:nth-child(2) .who.hidden').count(), 1);
    const ranks = await page.locator('.board-list .rank').allTextContents();
    assert.deepEqual(ranks.slice(0, 3), ['Rank 1','Rank 1','Rank 3']);
    await page.locator('#board').evaluate(el => el.scrollIntoView({ block: 'start' }));
    await page.waitForFunction(() => document.querySelector('.board-list img').naturalWidth > 0);
    await fits();
    await shot('world');
    await hit('.board-more');
    assert.equal(await page.locator('.board-list li:visible').count(), 100);
    assert.equal(await page.locator('.board-list .division').last().innerText(), 'Spark I');
    assert(await page.locator('.board-list li').evaluateAll(rows => rows.every(el => {
      const rect = part => el.querySelector(part).getBoundingClientRect();
      return rect('.rank').left >= 0 && rect('.rank').right <= rect('.face').left &&
        rect('.identity').right <= rect('.pts').left && rect('.pts').right <= innerWidth &&
        el.scrollWidth <= el.clientWidth;
    })), 'Rank, identity and points must fit on every row');
    await hit('.board-more');
    assert.equal(await page.locator('.board-list li:visible').count(), 10);
    const older = page.waitForResponse(r => r.url().endsWith('/public/board') && r.request().postDataJSON().league === 4);
    await hit('.league-tabs [data-league="4"]');
    await hit('.league-tabs [data-league="1"]');
    await points.filter({ hasText: '400' }).waitFor();
    first.resolve();
    await (await older).finished();
    await page.locator('#board').scrollIntoViewIfNeeded();
    await page.waitForFunction(() => [...document.querySelectorAll('.board-list img')].every(img => img.naturalWidth));
    await fits();
    assert.equal(await points.textContent(), '400 points');
    assert.match(await page.locator('.board-scope').innerText(), /14 days/);
    assert(!await page.locator('.board-more').isVisible());
    assert.equal(await page.locator('.season-players').innerText(), '2');
    assert.equal(await page.locator('.board-list .who.hidden').count(), 1);
    assert.doesNotMatch(await page.locator('.board-list').innerText(), /\bAI\b/);
    await shot('board');
    await hit('.league-tabs [data-league="2"]');
    await points.filter({ hasText: '700' }).waitFor();
    await hit('.league-tabs [data-league="3"]');
    await page.locator('.board-scope').filter({ hasText: 'No active Radiant' }).waitFor();
    assert(!await page.locator('.board-columns').isVisible());
    await hit('.league-tabs [data-league="0"]');
    await points.filter({ hasText: '100' }).waitFor();
    await hit('.league-tabs [data-scope=world]');
    await points.filter({ hasText: '1500' }).waitFor();
    assert.deepEqual(requests, [{scope:'world'}, {league:4}, {league:1}, {league:2}, {league:3}, {league:0}, {scope:'world'}]);
    assert.equal(await page.locator('.board-list li:visible').count(), 10);
    for (const from of ['arena', 'privacy', 'parents', 'game']) {
      if (from === 'game') await page.goto(game + '/site/terms/#live');
      else {
        if (from !== 'arena') await page.goto(host + '/' + from + '/');
        if (from === 'privacy') {
          assert.match(await page.locator('main').innerText(), /World board/);
          assert.equal(await page.locator('a[href="../terms/#standings"]').count(), 1);
        }
        await hit('a[href="../terms/#live"]');
        await page.waitForURL(host + '/terms/#live');
      }
      await fits();
      await page.waitForFunction(() => {
        const bar = document.querySelector('.bar'), title = document.querySelector('#live');
        return title.getBoundingClientRect().top >= bar.getBoundingClientRect().bottom
          && document.querySelector('.aside').getBoundingClientRect().bottom <= innerHeight;
      });
      const terms = await page.locator('main').innerText();
      for (const rule of [/five seconds/, /AI opponent/, /100 AI/, /45 seconds/, /rewards/, /private/i, /league board/,
        /World board/, /registered deck/, /14 days/, /year of inactivity/, /100 people/, /Equal points share a rank/])
        assert.match(terms, rule);
      if (from === 'arena') await shot('live');
    }
    await page.goto(host + '/terms/');
    await fits();
    await shot('terms');
    if (mobile) {
      await hit('.bar .menu');
      assert.equal(await page.locator('.bar .pages a:visible').count(), 5);
      await page.keyboard.press('Escape');
      assert(!await page.locator('.bar .pages').isVisible());
    }
    await page.goto(host + '/terms/?from=portal#live');
    assert.equal(await page.locator('a.play:visible').count(), 0);
    await page.goto(host + '/awakener/?legend=forgepup#studio');
    const wardrobeLink = page.getByRole('link',{name:'Play Animyth',exact:true});
    await wardrobeLink.waitFor();
    assert.equal(await wardrobeLink.getAttribute('href'),host + '/play');
    assert.deepEqual(errors, []);
    console.log('PASS', engine, width, height, 'World top 100, ties, league response order, active count, Terms, mobile links, portal');
  } finally { await browser.close(); }
}
