// node --test tools/build-crazygames.test.mjs
// Audit both browser rosters without touching the actual release or the SDK.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { createContext, runInContext, Script } from 'node:vm';

const source = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = path => readFileSync(path, 'utf8');

test('portal keeps the SDK, scripts, artwork and first battle with both roster sizes', t => {
  const tmp = mkdtempSync(join(tmpdir(), 'animyth-portal-check-'));
  t.after(() => rmSync(tmp, { recursive: true, force: true }));
  execFileSync(process.execPath, ['tools/build-crazygames.mjs', tmp], { cwd: source });
  const local = join(tmp, 'prototype');
  const files = readdirSync(local, { recursive: true }).filter(file => statSync(join(local, file)).isFile());
  assert.ok(files.length <= 1300);
  assert.ok(!files.some(path => path.startsWith('assets/intro/film/')));
  assert.ok(files.includes('assets/film/third-tap/poster.webp'));
  for (const chapter of ['bastion', 'ember', 'grove', 'lumen', 'veil', 'tide', 'haven']) {
    for (const prefix of ['', 'home-']) {
      const base = 'assets/film/chapters/' + prefix + chapter;
      for (const suffix of ['-tile.jpg', '.vtt']) assert.ok(files.includes(base + suffix), base + suffix);
      assert.ok(!files.includes(base + '.mp4'));
    }
  }
  assert.ok(files.reduce((n, file) => n + statSync(join(local, file)).size, 0) <= 220000000);
  assert.ok(files.every(file => !/(^|\/)(?:\.env|generated|cache|.*\.sqlite|.*\.test\.)/.test(file)), 'private or development data in package');
  const html = read(join(local, 'index.html'));
  assert.equal(html.match(/crazygames-sdk-v3\.js/g)?.length, 1);
  assert.match(html, /<html data-crazygames /);
  const remote = new Set(JSON.parse(html.match(/id="portal-media">([^<]+)<\/script>/)[1]));
  for (const path of remote) {
    assert.ok(existsSync(join(source, path)), path);
    assert.ok(!files.includes(path), path);
  }
  const styles = page => Array.from(page.matchAll(/<link rel="stylesheet" href="([^"?]+)/g), m => m[1]);
  // Compare CSS bytes and order, ignoring only the new sheet boundaries.
  const raw = styles(read(join(source, 'index.html'))).map(file => read(join(source, file)));
  const bundle = styles(html).map(file => read(join(local, file))).join('\n');
  let end = 0;
  for (const sheet of raw) {
    const start = bundle.indexOf(sheet, end);
    assert.ok(start >= end, 'lost or reordered stylesheet');
    end = start + sheet.length;
  }
  for (const file of styles(html)) {
    for (const [, url] of read(join(local, file)).matchAll(/url\(\s*['"]?([^"')]+)/g)) {
      if (!/^(?:#|data:)/.test(url)) assert.ok(existsSync(join(local, dirname(file), url.split('?')[0])), url);
    }
  }
  const scripts = page => Array.from(page.matchAll(/data-game-script href="([^"?]+)/g), m => m[1]);
  const original = scripts(read(join(source, 'index.html')));
  assert.ok(scripts(html).every(file => files.includes(file)));
  for (const script of ['collection.js', 'app.js', 'stage.js', 'site/studio.js', 'funnel.js', 'trail.js'])
    assert.ok(scripts(html).includes(script), script);
  const js = scripts(html).map(file => {
    const body = read(join(local, file));
    new Script(body, { filename: file });
    return body;
  }).join('\n');
  const modules = new Map();
  end = 0;
  for (const file of original) {
    const body = read(join(source, file));
    const start = js.indexOf(body, end);
    assert.ok(start >= end, 'lost or reordered script ' + file);
    end = start + body.length;
    modules.set(file, js.slice(start, end));
  }
  for (const search of ['', '?wayhome=1']) {
    const page = createContext({ URLSearchParams, location: { search } });
    for (const [file, body] of modules) {
      if (['art-ready.js', 'art-stamps.js', 'wayhome-cards.js', 'wayhome-assets.js', 'wayhome-text.js', 'cards.js'].includes(file))
        runInContext(body, page, { filename: file });
    }
    const { cards, playable, starterDeck, keepers } = page.Animyth;
    assert.equal(playable.length, search ? 200 : 150);
    const pending = playable.filter(id => !files.includes('assets/audio/strikes/' + id + '.mp3'));
    assert.ok(files.length + pending.length <= 1300, 'leave room for all missing strikes');
    const first = new Set([...starterDeck, ...keepers[0].deck]);
    for (const id of playable) {
      const card = cards[id];
      assert.ok(files.includes('assets/thumbs/' + id + '.webp'), id);
      assert.ok(files.includes('assets/' + card.art.split('?')[0]), id);
      const clip = 'assets/audio/strikes/' + id + '.mp3';
      if (existsSync(join(source, clip))) assert.ok(files.includes(clip), clip);
      const glb = 'assets/' + id + '-tripo.glb';
      if (first.has(id)) assert.ok(files.includes(glb), id);
      else if (card.wave !== 2 || page.AnimythHomeAssets[id]?.model) assert.ok(remote.has(glb), id);
    }
  }
});
