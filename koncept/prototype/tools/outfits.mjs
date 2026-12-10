// Paints a hero portrait in another outfit: the same child, companion, pose and place; only the clothes change.
//   node tools/outfits.mjs <at once> <outfit ids, comma separated | all> <portrait.webp ...>   →  <portrait>-o-<outfit>.webp plus -depth and -blink layers
// A hero's own realm outfit is the portrait itself, so it is skipped. Run from prototype/. The list matches cards.js: outfits.
import { spawn } from 'node:child_process';
import { existsSync, rmSync } from 'node:fs';
import sharp from 'sharp';
import { layers } from './living-layers.mjs';
import { likeness } from './likeness.mjs';
export const outfits = {
  ember: 'an ember-orange and charcoal battle coat with glowing coal clasps, a short flame-edged cape and bronze bracers',
  tide: 'a teal and pearl sea-coat with wave embroidery, a spiral shell clasp and strings of small pearls',
  grove: 'a leaf-green forest cloak stitched with real leaves, a wooden acorn clasp and a belt of woven vines',
  veil: 'a violet cloak scattered with tiny silver stars, a crescent moon clasp and a deep starry lining',
  bastion: 'a steel-blue knightly mantle with polished silver shoulder plates and a small shield clasp',
  lumen: 'a pale gold and white robe with shining crystal clasps and fine golden embroidery',
  dragonscale: 'magnificent dragonscale armour in deep red and gold, each scale gleaming, with a high collar, small spiked shoulder guards (nothing on the head, no horns) and a cape lined with ember light',
  wavecrest: 'splendid sea-champion regalia in deep ocean blue and bright sea-foam white: a long coat whose hem curls like breaking waves, a shoulder mantle of overlapping mother-of-pearl scales, a clasp shaped like a cresting wave with one glowing aquamarine, silver coral trim, and a fine mist of sea spray drifting from the cuffs (nothing on the head)',
  stormfeather: 'magnificent storm-rider regalia in storm-grey, white and bright gold: a long coat with a mantle of large layered white and grey feathers over the shoulders, golden lightning-bolt embroidery along the hems, a clasp shaped like a small golden wing holding one glowing yellow stone, a sash that lifts as if in a strong wind, and tiny harmless sparks of light dancing around the cuffs (nothing on the head)',
  starborn: 'breathtaking regalia made of the night sky itself: a flowing mantle full of slowly drifting stars and a small nebula, silver-white trim, a circlet with one bright star, and soft stardust falling from the sleeves',
};
export const outfitPrompt = (outfit, covered = false) => `This exact picture, with this exact same child and this exact same small companion creature: the same face, the same face shape, eyes, nose and smile, the same skin tone, the same ${covered ? 'headscarf, worn exactly the same way and covering the hair completely, with no hair showing anywhere' : 'hair style and hair colour'}, the same age, the same creature design and colours. Keep the same framing, the same pose and the same background place: waist-up, looking at the viewer, one hand holding the stone-framed card, the creature on the shoulder. `
  + `Only the clothes change. The child now wears ${outfits[outfit]}${covered ? ', with the headscarf in a colour that matches it' : ''}. `
  + `Same rendering style as the picture: richly detailed, stylised, painterly 3D look, cinematic rim light. Vertical 2:3 portrait, the child's face in the upper middle, nothing important at the very edges. Friendly, heroic and wholesome, suitable for young children. No text, no letters, no numbers, no frame, no border, no watermark.`;
const run = (command, args) => new Promise(done => spawn(command, args, { stdio: 'ignore' }).on('close', code => done(code === 0)));
// For a child's own painted hero: the outfit is only kept when a second look says it is still the same child and companion.
// Up to three sewings; after that the hero keeps the look they had.
export async function dressedTrue(portrait, outfit, out, covered) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    rmSync(out, { force: true });
    if (!await dressed(portrait, outfit, out, covered, false)) continue;
    const seen = await likeness(portrait, out);
    console.log(`outfit ${outfit}, sewing ${attempt}: ${seen ? JSON.stringify(seen) : 'no answer'}`);
    if (seen?.same) return layers(out, out.replace(/\.webp$/, ''));
  }
  rmSync(out, { force: true });
  return false;
}
export async function dressed(portrait, outfit, out = portrait.replace(/\.webp$/, `-o-${outfit}.webp`), covered = portrait.split('/').pop().split('-')[1] === 'scarf', alive = true) {
  if (!outfits[outfit]) return false;
  if (!existsSync(out)) {
    const raw = out.replace(/\.webp$/, '.raw.png');
    const ok = await run('node', ['tools/paint.mjs', raw, '2:3', portrait, outfitPrompt(outfit, covered)])
      && await sharp(raw).resize(640, 960, { fit: 'cover' }).webp({ quality: 84 }).toFile(out).then(() => true, () => false);
    rmSync(raw, { force: true });
    if (!ok) return false;
  }
  return alive ? layers(out, out.replace(/\.webp$/, '')) : true;
}
if (process.argv[1]?.endsWith('outfits.mjs')) {
  const [at, which, ...files] = process.argv.slice(2);
  const ids = which === 'all' ? Object.keys(outfits) : which.split(',');
  const todo = files.flatMap(file => ids.filter(id => id !== file.split('/').pop().split('-')[3]).map(id => [file, id]));
  let done = 0; const failed = [];
  const worker = async () => { for (let job; (job = todo.shift());) { const ok = await dressed(...job); if (ok) done++; else failed.push(job[0].split('/').pop().slice(0, -5) + ':' + job[1]); if ((done + failed.length) % 10 === 0) console.log(`${done} dressed, ${failed.length} failed, ${todo.length} left`); } };
  await Promise.all(Array.from({ length: Number(at) || 4 }, worker));
  console.log(`finished: ${done} dressed, ${failed.length} failed${failed.length ? ': ' + failed.join(' ') : ''}`);
}
