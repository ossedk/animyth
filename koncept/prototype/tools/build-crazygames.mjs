// Optional CrazyGames package, including The Way Home. From the prototype:
//   sh tools/build.sh
//   node tools/build-crazygames.mjs /tmp/animyth-preview
// The output is /tmp/animyth-preview/prototype. No deployment or SDK requests.
// The hosted game defaults to 200. Embedded clients opt in independently
// with ?wayhome=1 and negotiate the rules with the match server.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { constants, copyFileSync, cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import '../wayhome-assets.js';
import '../wayhome-cards.js';
import '../art-ready.js';

const source = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const output = resolve(process.argv[2] || join(source, '../release-crazygames'));
const read = file => readFileSync(join(source, file), 'utf8');
const exists = file => existsSync(join(source, file));
const version = body => createHash('sha256').update(body).digest('hex').slice(0, 12);
const home = globalThis.AnimythHomeAssets;
for (const [, , name] of globalThis.AnimythHomeCards) {
  const id = name.toLowerCase();
  assert.ok(home[id]?.art && exists('assets/' + home[id].art), 'Missing portrait for ' + name);
  assert.ok(exists('assets/thumbs/' + id + '.webp'), 'Missing thumbnail for ' + name);
  if (home[id]?.model) assert.ok(exists('assets/' + id + '-tripo.glb'), 'Missing registered model for ' + name);
}

// Keep the packer's source separate from its destination. Its own guard
// protects the temporary input folder, so also protect the real game here.
mkdirSync(output, { recursive: true });
const dest = join(realpathSync(output), 'prototype');
assert.ok(!(source + sep).startsWith(dest + sep) && !dest.startsWith(source + sep),
  'Choose an output directory outside the game source');
const staging = mkdtempSync(join(tmpdir(), 'animyth-portal-'));
try {
  // Use the original release script and its file/byte limits and media
  // allowlist. It only copies the linked source files that the game uses.
  mkdirSync(join(staging, 'tools'));
  copyFileSync(join(source, 'tools/release.mjs'), join(staging, 'tools/release.mjs'));
  for (const file of ['site', 'vendor', ...readdirSync(source).filter(name => name.endsWith('.js'))]) {
    symlinkSync(join(source, file), join(staging, file));
  }
  // Skip the old placeholder drawings only where a real portrait exists.
  // Copy on write when supported. Leave development media out of staging
  // and let release.mjs pick the few local film frames and captions.
  const media = join(source, 'assets');
  cpSync(media, join(staging, 'assets'), {
    recursive: true, mode: constants.COPYFILE_FICLONE,
    filter(path) {
      const file = relative(media, path).split(sep).join('/');
      // The old intro stills serve the marketing site. The game uses
      // film/third-tap, staged below along with both series' local captions.
      if (/^(?:generated|share|film|intro\/film|gameplay|audio\/tales|awakener\/cache)$/.test(file)) return false;
      const drawing = /^placeholder\/([a-z]+)\.svg$/.exec(file);
      return !drawing || !exists('assets/' + globalThis.AnimythArt[drawing[1]]);
    },
  });
  symlinkSync(join(media, 'film'), join(staging, 'assets/film'));

  // Combine consecutive root styles without changing cascade order. Nested
  // sheets such as site/studio.css keep their original relative asset URLs.
  let group = 0;
  let html = read('index.html').replace(/(?:^[ \t]*<link rel="stylesheet" href="[\w.-]+\.css(?:\?[^"]*)?">[ \t]*\r?\n)+/gm, block => {
    const files = [...block.matchAll(/href="([^"?]+)/g)].map(match => match[1]);
    const css = files.map(file => {
      const body = read(file);
      assert.ok(!/^\s*@(import|charset|namespace)\b/im.test(body), 'Keep ' + file + ' in its own sheet');
      return '/* ' + file + ' */\n' + body;
    }).join('\n');
    const filename = 'portal-' + (++group) + '-' + version(css) + '.css';
    writeFileSync(join(staging, filename), css);
    return '  <link rel="stylesheet" href="' + filename + '">\n';
  });
  // Keep the loader's retryable save module, optional scripts, nested
  // paths and versioned stage loader independent. Other classic scripts
  // can share a request without changing their order or global scope.
  html = html.replace(/(?:^[ \t]*<link rel="preload" as="script" data-game-script href="(?!(?:collection|app|stage)\.js)[\w.-]+\.js(?:\?[^"]*)?">[ \t]*\r?\n)+/gm, block => {
    const files = [...block.matchAll(/href="([^"?]+)/g)].map(match => match[1]);
    const js = files.map(file => '// ' + file + '\n' + read(file)).join('\n;\n');
    const filename = 'portal-' + (++group) + '-' + version(js) + '.js';
    writeFileSync(join(staging, filename), js, { flag: 'wx' });
    return '  <link rel="preload" as="script" data-game-script href="' + filename + '">\n';
  });
  writeFileSync(join(staging, 'index.html'), html);
  // Register every available rig for remote routing. This flag lives only
  // in the build process and never changes the browser's roster or saves.
  execFileSync(process.execPath, ['tools/release.mjs', output], {
    cwd: staging, stdio: 'inherit', env: { ...process.env, ANIMYTH_WAY_HOME: '1' },
  });
} finally {
  rmSync(staging, { recursive: true, force: true });
}
