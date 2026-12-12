#!/usr/bin/env node
// Paints the Today popup's art with Gemini, in the same painted gold-metal style as the arena crests:
// one medallion per quest and a mark gem (on a green screen, cut out by tools/cut-today-art.sh) and a dawn banner.
//   node tools/today-art.mjs                 every piece without a raw file yet
//   node tools/today-art.mjs quest-win       redo named ones
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const raw = join(root, 'assets/generated/ui/today');
const style = join(root, 'assets/generated/ui/arena/crest-spark.jpeg');
const model = process.env.GEMINI_IMAGE_MODEL ?? 'gemini-nano-banana-3';
function key() {
  if (process.env.GEMINI_API_KEY) return process.env.GEMINI_API_KEY;
  const line = readFileSync(join(root, '../../.env'), 'utf8').split('\n').find(row => /^\s*GEMINI_API_KEY\s*=/.test(row));
  if (!line) throw new Error('No GEMINI_API_KEY');
  return line.split('=').slice(1).join('=').trim().replace(/^["']|["']$/g, '');
}

const screen = 'Alone in the centre with generous margin, on a perfectly flat, uniform pure green chroma key background #00FF00: '
  + 'no shadow, no glow, no sparks or particles on the green, no floor. No text, no letters, no numerals.';
const medal = (what, tone) => ({ aspect: '1:1', style: true,
  prompt: `AAA painted fantasy game quest icon in exactly the same painted gold-metal style, materials and lighting as the reference emblem: a round medallion with an ornate antique-gold rim and a deep ${tone} enamel centre, and on it, raised and glowing softly, ${what}. Front-on, crisp edges, rich detail, readable at small size. ${screen}` });
const pieces = {
  'quest-battles': medal('two crossed short swords', 'night-blue'),
  'quest-win': medal('a small golden crown above a rising sun', 'crimson'),
  'quest-lanes': medal('a stone bridge arch with three small glowing lanterns', 'teal'),
  'quest-wake': medal('a sleeping creature egg cracking open with warm light pouring out', 'violet'),
  'quest-realm': medal('a single bright eight-pointed star crystal', 'deep green'),
  'quest-wide': medal('a small globe ringed by six coloured gems (orange, blue, green, purple, steel grey, gold)', 'midnight blue'),
  'mark': { aspect: '1:1', style: true, prompt: `AAA painted fantasy game currency icon in exactly the same painted gold-metal style as the reference emblem: one faceted amber-gold rune gem set in a small gold claw mount, glowing warmly from inside. Front-on, crisp edges. ${screen}` },
  'pack': { aspect: '1:1', style: true, prompt: `AAA painted fantasy game reward icon in the same painted gold-metal style as the reference emblem: a sealed card pack, an upright tall rectangle of deep navy wrapping with gold foil corners, a glowing amber wax seal in its middle and a soft ribbon, tilted slightly. Front-on, crisp edges. ${screen}` },
  'banner': { aspect: '21:9', prompt: 'Wide painted fantasy key art banner, luminous storybook painting with rich light and depth: dawn over a magical land of floating islands, a winding golden path of small glowing waystones leading from the foreground toward a warm sunrise on the horizon, soft rose-gold clouds, a deep navy sky fading to amber, tiny lanterns along the path. The left half darker and calm for a title. No text, no letters, no characters, no UI, no frame.' },
  // One banner per realm for the week's expedition.
  ...Object.fromEntries(Object.entries({
    ember: 'a volcanic realm of black basalt cliffs, rivers of glowing orange lava and drifting embers under a smoky crimson dusk',
    tide: 'a sea realm of turquoise lagoons, coral arches and a sunken stone gate, glowing jellyfish, under a twilight sky',
    grove: 'an ancient forest realm of giant mossy trees, tree-houses with warm lanterns, fireflies and soft green light rays',
    bastion: 'a mountain realm of grey stone fortresses and great walls on steep cliffs, banners, warm torchlight at dusk',
    lumen: 'a sun realm of white and gold temples, crystal spires and floating light motes in a radiant golden morning',
    veil: 'a dream realm of violet mists, floating star-lit islands, a huge pale moon and glowing purple flowers at night',
  }).map(([realm, place]) => [`expedition-${realm}`, { aspect: '21:9', prompt: `Wide painted fantasy key art banner, luminous storybook painting with rich light and depth: ${place}. A small winding path leads into the scene. The top-left calmer and darker for a title. No text, no letters, no characters, no UI, no frame.` }])),
};

async function paint(name) {
  const piece = pieces[name], parts = [];
  if (piece.style) parts.push({ text: 'Style reference: a finished emblem from the same game.' }, { inlineData: { mimeType: 'image/jpeg', data: readFileSync(style).toString('base64') } });
  parts.push({ text: piece.prompt });
  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: 'POST', headers: { 'x-goog-api-key': key(), 'content-type': 'application/json' },
    body: JSON.stringify({ contents: [{ parts }], generationConfig: { responseModalities: ['IMAGE'], imageConfig: { aspectRatio: piece.aspect, imageSize: piece.aspect === '1:1' ? '1K' : '2K' } } }),
  });
  const json = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(`${name}: ${response.status} ${json.error?.message ?? response.statusText}`);
  const found = json.candidates?.[0]?.content?.parts?.find(item => item.inlineData ?? item.inline_data), image = found?.inlineData ?? found?.inline_data;
  if (!image) throw new Error(`${name}: no image (${json.candidates?.[0]?.finishReason ?? 'unknown'})`);
  const file = join(raw, `${name}.${(image.mimeType ?? image.mime_type ?? 'image/png').split('/')[1]}`);
  writeFileSync(file, Buffer.from(image.data, 'base64'));
  return file;
}

mkdirSync(raw, { recursive: true });
const asked = process.argv.slice(2);
const names = asked.length ? asked : Object.keys(pieces).filter(name => !['png', 'jpeg', 'webp'].some(ext => existsSync(join(raw, `${name}.${ext}`))));
const results = await Promise.allSettled(names.map(paint));
results.forEach((result, index) => console.log(names[index], result.status === 'fulfilled' ? 'ok ' + result.value.split('/').pop() : 'FAILED ' + result.reason.message));
