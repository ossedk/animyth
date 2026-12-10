// Paints the Forge's artifacts: every material × shape × realm, one picture each (480 in all).
//   node tools/forge-art.mjs [how many at once] [only these ids...]     run from prototype/; skips what is already painted
// The lists here are the same ones the game shows on the Forge's wheels (cards.js: forge).
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, rmSync } from 'node:fs';
import sharp from 'sharp';
export const materials = {
  gold: 'warm polished gold with fine engraving', silver: 'bright moon-silver with delicate filigree', crystal: 'clear faceted crystal that catches the light',
  oak: 'ancient carved oak wood with living grain', stone: 'smooth grey rune-stone with carved lines', pearl: 'shimmering mother-of-pearl and sea shell',
  copper: 'burnished copper with a green patina in the grooves', starglass: 'deep blue glass with tiny stars drifting inside it',
};
export const shapes = {
  owl: 'a small wise owl figurine with big round eyes', key: 'a large ornate key with a looped handle', horn: 'a curved calling horn with a carrying band',
  lantern: 'a small hand lantern with a round window', compass: 'an open pocket compass with a floating needle', feather: 'a single large feather quill standing upright',
  bell: 'a hand bell with a short handle', hourglass: 'a small hourglass in a round frame', dragon: 'a small friendly curled dragon figurine', star: 'a solid, chunky five-pointed star amulet on a short chain (a filled star, never an outline, never interlaced lines)',
};
export const realms = {
  ember: 'its core glowing with orange ember fire, with tiny sparks rising from it', tide: 'its core glowing with swirling turquoise water, with tiny droplets circling it',
  grove: 'its core glowing green, with small leaves and blossoms growing from it', veil: 'its core glowing with violet moonlight, with tiny stars and wisps of mist around it',
  bastion: 'its core glowing steel-blue, with a small shield crest set into it', lumen: 'its core glowing white-gold, with small crystals and rays shining from it',
};
const prompt = (m, s, r) => `A single magical artifact for a children's fantasy card game, rich hand-painted digital illustration with warm rim light, one large object centered and filling about four fifths of the frame, floating in empty space on a pure solid black background that fills the whole square image edge to edge with no panel, no vignette, no frame and no lighter area. Not a photo, no paper, no table, no border, no text, no letters, no characters, no hands. Wondrous, friendly, highly detailed. The artifact: ${shapes[s]}, made of ${materials[m]}, and ${realms[r]}. The background is pure black (#000000) everywhere, like an object lit in a dark room: never white, never grey, never a coloured or glowing backdrop.`;
const run = (command, args) => new Promise(done => spawn(command, args, { stdio: 'ignore' }).on('close', code => done(code === 0)));
if (process.argv[1]?.endsWith('forge-art.mjs')) {
  const out = 'assets/awakener/forge', tmp = '/private/tmp/claude-501/s/076153635225/scratchpad/forge-raw';
  mkdirSync(out, { recursive: true }); mkdirSync(tmp, { recursive: true });
  const at = Number(process.argv[2]) || 6, only = process.argv.slice(3);
  const all = Object.keys(materials).flatMap(m => Object.keys(shapes).flatMap(s => Object.keys(realms).map(r => [m, s, r])));
  const todo = all.filter(([m, s, r]) => (!only.length || only.includes(`${m}-${s}-${r}`)) && !existsSync(`${out}/${m}-${s}-${r}.webp`));
  let done = 0, failed = [];
  const worker = async () => { for (let job; (job = todo.shift());) { const [m, s, r] = job, id = `${m}-${s}-${r}`, raw = `${tmp}/${id}.png`;
    const ok = await run('node', ['tools/paint.mjs', raw, '1:1', '-', prompt(m, s, r)]) && await sharp(raw).resize(320, 320, { fit: 'cover' }).webp({ quality: 80 }).toFile(`${out}/${id}.webp`).then(() => true, () => false);
    rmSync(raw, { force: true }); if (ok) done++; else failed.push(id); if ((done + failed.length) % 20 === 0) console.log(`${done} painted, ${failed.length} failed, ${todo.length} left`); } };
  await Promise.all(Array.from({ length: at }, worker));
  console.log(`finished: ${done} painted, ${failed.length} failed${failed.length ? ': ' + failed.join(' ') : ''}`);
}
