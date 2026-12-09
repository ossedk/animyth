// Paints the ready-made Awakener gallery (three per realm). Usage: node tools/awakener-ready.mjs  (from prototype/)
import { spawnSync } from 'node:child_process';
import { existsSync, writeFileSync } from 'node:fs';
import { prompt, keyOf } from './awakener-prompt.mjs';
const art = { ombi: 'assets/duel-ombi-art.webp', mossum: 'assets/mossum.webp', rillik: 'assets/rillik.webp' };
const looks = [
  ['ember', 'brown', 'puffs', 'black', 'ombi'], ['ember', 'beige', 'short', 'copper', 'ombi'], ['ember', 'tan', 'braids', 'brown', 'rillik'],
  ['tide', 'olive', 'long', 'blue', 'rillik'], ['tide', 'ebony', 'short', 'black', 'rillik'], ['tide', 'porcelain', 'ponytail', 'blond', 'mossum'],
  ['grove', 'tan', 'curly', 'chestnut', 'mossum'], ['grove', 'ebony', 'braids', 'black', 'mossum'], ['grove', 'porcelain', 'bun', 'copper', 'ombi'],
  ['veil', 'beige', 'long', 'silver', 'rillik'], ['veil', 'brown', 'curly', 'rose', 'mossum'], ['veil', 'olive', 'scarf', 'black', 'ombi'],
  ['bastion', 'olive', 'short', 'brown', 'mossum'], ['bastion', 'porcelain', 'braids', 'blond', 'ombi'], ['bastion', 'ebony', 'bun', 'silver', 'rillik'],
  ['lumen', 'tan', 'ponytail', 'blond', 'ombi'], ['lumen', 'brown', 'scarf', 'black', 'rillik'], ['lumen', 'beige', 'curly', 'chestnut', 'mossum'],
].map(([realm, skin, hair, color, companion]) => ({ skin, hair, color, realm, companion }));
const jobs = looks.filter(look => !existsSync(`assets/awakener/ready/${keyOf(look)}.webp`));
const run = async look => {
  const key = keyOf(look), raw = `/private/tmp/claude-501/s/076153635225/scratchpad/aw-${key}.png`;
  const { spawn } = await import('node:child_process');
  await new Promise(done => spawn('node', ['tools/paint.mjs', raw, '2:3', art[look.companion], prompt(look)], { stdio: 'inherit' }).on('close', done));
  if (existsSync(raw)) spawnSync('magick', [raw, '-resize', '640x960^', '-gravity', 'center', '-extent', '640x960', '-quality', '84', `assets/awakener/ready/${key}.webp`]);
};
for (let i = 0; i < jobs.length; i += 6) await Promise.all(jobs.slice(i, i + 6).map(run));
writeFileSync('assets/awakener/ready.json', JSON.stringify(looks.filter(look => existsSync(`assets/awakener/ready/${keyOf(look)}.webp`))));
console.log('ready-made portraits:', looks.filter(look => existsSync(`assets/awakener/ready/${keyOf(look)}.webp`)).length, 'of', looks.length);
