import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';
import './wayhome-cards.js';
import './wayhome-text.js';
import './wayhome-assets.js';

const root = dirname(fileURLToPath(import.meta.url));
const text = globalThis.AnimythHomeText;
const roster = globalThis.AnimythHomeCards;
const read = file => readFileSync(file, 'utf8');

test('The Way Home has 50 voices, 150 story scenes and 25 friendships across realms', () => {
  const legends = Object.values(text);
  assert.equal(legends.length, 50);
  assert.deepEqual(Object.keys(text), roster.map(([, , name]) => name.toLowerCase()));
  const realms = Object.fromEntries(roster.map(([, realm, name]) => [name.toLowerCase(), realm]));
  for (const [id, story] of Object.entries(text)) {
    for (const key of ['title','line','home','loves','fears','secret','sound','lifeName','lifeLine']) {
      assert.ok(story[key]?.trim(), id + '.' + key);
    }
    assert.equal(story.story.length, 3, id);
    assert.ok(story.story.every(scene => scene.h.trim() && scene.p.trim()), id);
    assert.equal(story.memories.length, 3, id);
    assert.ok(story.memories.every(memory => memory.trim()), id);
    assert.ok(story.ability.name && story.ability.timing && story.ability.text, id);
    const friend = text[story.friend];
    assert.equal(friend?.friend, id);
    assert.notEqual(realms[id], realms[story.friend]);
    assert.equal([story.crossing, friend.crossing].filter(Boolean).length, 1, id);
  }
  for (const key of ['lifeName','lifeLine','line','title']) {
    assert.equal(new Set(legends.map(story => story[key])).size, legends.length, key);
  }
  assert.equal(new Set(legends.flatMap(story => story.memories)).size, 150);
  assert.equal(new Set(legends.flatMap(story => story.story.map(scene => scene.p))).size, 150);
  assert.equal(text.tovo.friend, 'marn');
  assert.equal(text.tovo.memories[2], 'It rained last night. I had to ask.');
});

test('both site builds preserve original URLs and numbers, with the expansion only on request', t => {
  // The generator replaces site/legends and writes game files too. Run a private
  // copy with its own output directories, including its own assets/story.
  const temp = mkdtempSync(join(tmpdir(), 'animyth-codex-'));
  t.after(() => rmSync(temp, { recursive: true, force: true }));
  for (const file of ['tools/build-site.mjs', 'cards.js', 'locale.js', 'locale-en.js',
    'wayhome-assets.js', 'wayhome-cards.js', 'wayhome-text.js', 'site/stories',
    'battle.js', 'wayhome.js', 'wayhome-chapters.js', 'wayhome-effects.js', 'site/living.js', 'site/living.css',
    'site/parents/index.html', 'site/privacy/index.html', 'site/terms/index.html']) {
    cpSync(join(root, file), join(temp, file), { recursive: true });
  }
  mkdirSync(join(temp, 'assets/story'), { recursive: true });
  // Make only one model available, even when the full art pack is installed.
  const staged = Object.keys(text).find(id => globalThis.AnimythHomeAssets[id]?.model);
  if (staged) {
    const file = 'assets/' + staged + '-tripo.glb';
    assert.ok(existsSync(join(root, file)), file);
    symlinkSync(join(root, file), join(temp, file));
  }
  const get = path => read(join(temp, path));
  const generate = enabled => {
    execFileSync(process.execPath, ['tools/build-site.mjs'], {
      cwd: temp, env: { ...process.env, ANIMYTH_WAY_HOME: enabled ? '1' : '0' },
    });
    const lines = { Animyth: {} };
    runInNewContext(get('legend-lines.js'), lines);
    const list = JSON.parse(get('site/legends.json'));
    const bonds = JSON.parse(get('assets/story/bonds.json'));
    const map = get('site/sitemap.xml');
    const ids = list.map(item => item.id);
    assert.equal(list.length, enabled ? 200 : 150);
    assert.deepEqual(Object.keys(lines.Animyth.legendLines), ids);
    assert.equal(Object.keys(lines.Animyth.crossings).length, enabled ? 62 : 12);
    assert.equal(Object.keys(bonds).length, ids.length);
    for (const [index, item] of list.entries()) {
      const { id } = item;
      const page = get('site/legends/' + id + '/index.html');
      assert.ok(page.includes('No. ' + String(index + 1).padStart(3, '0')), id);
      assert.ok(map.includes('/legends/' + id + '/'), id);
      assert.match(page, /href="https:\/\/animyth\.gg\/play"/);
      assert.ok(!page.includes('/play?wayhome='), id);
      assert.equal(bonds[id].line, item.line, id);
      if (!text[id]) continue;
      assert.equal(item.line, text[id].line);
      assert.equal(lines.Animyth.crossings[id].friend, text[id].friend);
      assert.ok(page.includes('href="../' + text[id].friend + '/"'), id);
      assert.equal(page.match(/class="friend rise"/g)?.length, 1, id);
      assert.equal(page.match(/class="chapter rise"/g)?.length, 3, id);
      assert.ok(page.includes(text[id].ability.name) && page.includes(text[id].ability.text), id);
      assert.equal(page.includes('data-home-model'), id === staged, id);
      assert.equal(page.includes('href="#awake"'), id === staged, id);
      assert.equal(page.includes('href="#story"'), id !== staged, id);
      assert.ok(!page.includes('undefined'), id);
    }
    assert.equal(get('site/index.html').includes('legends/?wayhome=1'), enabled);
    const home = get('site/index.html');
    const shelf = home.match(/<template id="home-reels">([\s\S]*?)<\/template>/)?.[1];
    assert.equal(Boolean(shelf),enabled);
    assert.equal((home.replace(shelf??'','').match(/data-reel="/g)??[]).length,8);
    if (enabled) {
      assert.deepEqual([...shelf.matchAll(/data-reel="home-([a-z]+)"/g)].map(m=>m[1]),
        ['bastion','ember','grove','lumen','veil','tide','haven']);
      assert.equal(shelf.match(/class="reel-time">\d+:\d\d</g)?.length,7);
      assert.equal(shelf.match(/home-\w+-tile\.jpg/g)?.length,7);
      assert.doesNotMatch(shelf,/\.mp4/);
    }
    for (const page of [home, get('site/arena/index.html'), get('site/awakener/index.html'), get('site/legends/index.html')]) {
      assert.match(page, /href="https:\/\/animyth\.gg\/play"/);
      assert.doesNotMatch(page, /\/play\?wayhome=/);
    }
    for (const wave of [1,2]) assert.ok(home.includes('href="https://animyth.gg/play?challenge=wave-' + wave + '"'));
    assert.ok(ids.every(id => /^[a-z]{4,10}$/.test(id)), 'all IDs pass the /play deck allowlist');
    assert.deepEqual([...home.matchAll(/href="https:\/\/play\.animyth\.gg\/([^"]*)"/g)].map(m=>m[1]),
      enabled ? ['?wayhome=1&amp;trial=4', '?wayhome=1&amp;trial=0'] : []);
    assert.equal(home.includes('id="tactics"'), enabled);
    assert.equal(home.includes('&amp;trial='), enabled);
    if (enabled) {
      assert.match(home, /href="#tactics"/);
      // These totals distinguish holding a bridge from scoring its Power.
      const outcomes = [...home.matchAll(/data-outcome="(\w+)" data-counter="(\w+)"( hidden)?>([\s\S]*?)<p class="tactic-why">([^<]+)<\/p>/g)];
      assert.deepEqual(outcomes.map(([, choice, counter, hidden, page]) => [
        choice, counter, !hidden, page.match(/class="tactic-score".*?<b>(.*?)<\/b>/)[1],
      ]), [
        ['scoriax', 'false', true, '6 – 3'], ['mirrow', 'false', false, '0 – 3'],
        ['behind', 'false', true, '0 – 2'], ['cover', 'false', false, '2 – 0'],
        ['behind', 'true', false, '0 – 2'], ['cover', 'true', false, '0 – 0'],
      ]);
      assert.deepEqual(outcomes.slice(0, 2).map(row => [...row[4].matchAll(/<strong>([^<]+)<\/strong>/g)].map(m => m[1])),
        [['0 – 3', '4 – 2', '5 – 0'], ['0 – 3', '2 – 2', '3 – 3']]);
      assert.deepEqual(outcomes.slice(2).map(row => row[5].match(/(\d – \d) in Power/)[1]), ['2 – 4','6 – 4','2 – 6','6 – 6']);
      assert.match(outcomes[5][4], /thumbs\/cindrel\.webp/);
    }
    assert.equal(get('site/legends/index.html').includes('data-wayhome-only'), enabled);
    assert.equal(get('site/legends/index.html').match(/data-wayhome="1"/g)?.length ?? 0, enabled ? 50 : 0);
    return ids;
  };
  const base = generate(false);
  assert.deepEqual(generate(true), [...base, ...Object.keys(text)]);
  assert.deepEqual(generate(false), base);
  assert.ok(!existsSync(join(temp, 'site/legends/tovo')));
  const before = ['site/index.html', 'legend-lines.js', 'assets/story/bonds.json'].map(get);
  const result = execFileSync(process.execPath, ['tools/build-site.mjs', '--preview'], {
    cwd: temp, encoding: 'utf8', env: { ...process.env, TMPDIR: temp, ANIMYTH_WAY_HOME: '1',
      ANIMYTH_PREVIEW_PLAY_URL: 'http://127.0.0.1:8080/' },
  });
  const preview = result.match(/Preview directory (.+)/)[1];
  assert.equal(dirname(preview), temp);
  assert.match(read(join(preview, 'index.html')), /href="http:\/\/127\.0\.0\.1:8080\/\?wayhome=1&amp;trial=4"/);
  assert.match(read(join(preview, 'index.html')), /href="http:\/\/127\.0\.0\.1:8080\/\?wayhome=1&amp;trial=0"/);
  assert.match(read(join(preview, 'index.html')), /href="http:\/\/127\.0\.0\.1:8080\/\?wayhome=1&amp;challenge=wave-2"/);
  assert.match(read(join(preview, 'legends/tovo/index.html')), /href="http:\/\/127\.0\.0\.1:8080\/\?wayhome=1"/);
  assert.ok(existsSync(join(preview, 'living.js')));
  assert.deepEqual(['site/index.html', 'legend-lines.js', 'assets/story/bonds.json'].map(get), before);
});
