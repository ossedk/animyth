// Build a standalone upload directory. All media is byte-for-byte production art.
import { readFileSync, writeFileSync, readdirSync, mkdirSync, rmSync, existsSync, copyFileSync, statSync, renameSync, mkdtempSync } from 'node:fs';
import { dirname, resolve, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
process.chdir(fileURLToPath(new URL('../', import.meta.url)));
createRequire(import.meta.url)('../cards.js');
const { cards, starterDeck, keepers } = globalThis.Animyth;
const root = resolve(process.argv[2] || '../release');
const dest = join(root,'prototype');
if (existsSync(dest) && !existsSync(join(dest,'portal.js'))) throw Error('Refusing to overwrite an unrelated directory');
assert(!process.cwd().startsWith(dest), 'Choose a separate output directory');
mkdirSync(root,{recursive:true});
const tmp = mkdtempSync(join(root,'.portal-'));
const remote = [], local = new Set();
const first = new Set([...starterDeck,...keepers[0].deck]);

let size = 0;
function copy(name) {
  if (local.has(name)) return;
  const to = join(tmp,name);
  mkdirSync(dirname(to),{recursive:true});
  copyFileSync(name,to);
  size += statSync(name).size;
  local.add(name);
}
function visit(dir) {
  for (const f of readdirSync(dir,{withFileTypes:true})) {
    if (f.name.startsWith('.')) continue;
    const path = dir + '/' + f.name;
    if (f.isDirectory()) {
      if (!/^(?:assets\/(?:generated|root-road|share|film|gameplay|audio\/tales|awakener\/cache))$/.test(path)) visit(path);
      continue;
    }
    if (!f.isFile() || !/\.(?:png|webp|svg|jpe?g|woff2?|mp3|wav|glb|json|ogg|m4a|ttf)$/i.test(path)) continue;
    const rig = /^assets\/([a-z]+)-(?:tripo|full)(\.k1)?\.glb$/.exec(path);
    if (rig && cards[rig[1]] && !first.has(rig[1])) {
      remote.push(path);
    } else if (/^assets\/awakener\/(?:tripo\/(?:hero-|.*\.glb$)|forge\/)/.test(path) ||
      (/^assets\/awakener\/ready\/.*-o-/.test(path) && !/(?:tan-curly-chestnut-grove-mossum-o-dragonscale|tan-braids-brown-ember-rillik-o-wavecrest)\.webp$/.test(path))) {
      remote.push(path);
    } else copy(path);
  }
}
try {
  let html = readFileSync('index.html','utf8');
  // Experiments on the main domain are never entry points in this edition.
  html = html.replace(/^.*(?:root-road-launch\.js|root-road-link\.css).*\n/gm,'');
  for (const [,file] of html.matchAll(/<link rel="stylesheet" href="([^"?]+)/g)) copy(file);
  for (const [,file] of html.matchAll(/<link rel="preload" as="script" data-game-script href="([^"?]+)/g)) copy(file);
  html = html.replace(/<script defer src="([^"]+)"[^>]*><\/script>/g,(_,src) => {
    const file = src.split('?')[0];
    copy(file);
    if (file === 'portal.js') return '<script defer src="https://sdk.crazygames.com/crazygames-sdk-v3.js"></script>\n  <script defer src="'+src+'"></script>';
    return '<link rel="preload" as="script" data-game-script href="'+src+'">';
  });
  for (const file of ['arena.bundle.js','globe.bundle.js','site/wardrobe.bundle.js','vendor/basis/basis_transcoder.js','vendor/basis/basis_transcoder.wasm','assets/film/chapters/haven.jpg']) copy(file);
  // Keep the readable prologue local even if the streaming host is unavailable.
  for (const file of readdirSync('assets/film/third-tap')) {
    if (file.endsWith('.webp')) copy('assets/film/third-tap/'+file);
  }
  // Keep the chapter picker and native captions same-origin when streaming the films.
  for (const file of readdirSync('assets/film/chapters')) {
    if (file.endsWith('.vtt') || file.endsWith('-tile.jpg')) copy('assets/film/chapters/'+file);
  }
  visit('assets');
  assert(local.has('stage.js') && local.has('app.js') && local.has('portal.js'));
  assert.equal((html.match(/crazygames-sdk-v3/g)||[]).length,1);
  for (const id of first) for(const suffix of ['.glb','.k1.glb']) assert(local.has('assets/'+id+'-tripo'+suffix),id);
  for (const id of Object.keys(cards)) assert(local.has('assets/thumbs/'+id+'.webp'),id);
  assert(remote.every(path=>/^(?:assets\/[a-z]+-(?:tripo|full)(?:\.k1)?\.glb|assets\/awakener\/(?:tripo\/(?:[a-z-]+\.glb|hero-[a-z-]+-views\.webp)|forge\/[a-z-]+\.webp|ready\/[a-z-]+-o-[a-z-]+\.webp))$/.test(path)), 'Unsupported remote art');
  html = html.replace('<html lang=', '<html data-crazygames lang=').replace('</head>',
    '<script type="application/json" id="portal-media">'+JSON.stringify(remote.sort())+'</script>\n</head>');
  writeFileSync(join(tmp,'index.html'),html);
  size += Buffer.byteLength(html);
  const files = local.size+1;
  console.log({files,bytes:size,remoteArt:remote.length,firstBattleLegends:first.size});
  assert(size<=220000000 && files<=1300,'Portal reserve exceeded. Inspect the assets before shipping.');
  if (existsSync(dest)) rmSync(dest,{recursive:true});
  renameSync(tmp,dest);
  console.log('Upload contents of '+relative(process.cwd(),dest));
} finally { rmSync(tmp,{recursive:true,force:true}); }
