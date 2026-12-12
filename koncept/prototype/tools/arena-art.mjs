#!/usr/bin/env node
// Paints the Rival Arena's own art with Gemini: the five league crests (on a green screen, cut out by
// tools/cut-arena-art.sh) and one painted banner per chapter. The crests follow the approved sheet in
// koncept/reference/ui/arena/league-crests.jpeg.
//   node tools/arena-art.mjs                 every piece without a raw file yet
//   node tools/arena-art.mjs crest-blaze     redo named ones
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const raw = join(root, 'assets/generated/ui/arena');
const sheet = resolve(root, '../reference/ui/arena/league-crests.jpeg');
const model = process.env.GEMINI_IMAGE_MODEL ?? 'gemini-nano-banana-3';
function key() {
  if (process.env.GEMINI_API_KEY) return process.env.GEMINI_API_KEY;
  const line = readFileSync(join(root, '../../.env'), 'utf8').split('\n').find(row => /^\s*GEMINI_API_KEY\s*=/.test(row));
  if (!line) throw new Error('No GEMINI_API_KEY');
  return line.split('=').slice(1).join('=').trim().replace(/^["']|["']$/g, '');
}

const screen = 'The crest sits alone in the centre with generous margin, on a perfectly flat, uniform pure green chroma key background #00FF00: '
  + 'no shadow, no glow, no sparks or particles on the green, no floor. No text, no letters, no numerals, no tier plate at the base.';
const crest = (name, look) => ({ aspect: '1:1', sheet: true,
  prompt: `Game rank emblem, AAA painted gold-metal game icon. Paint exactly the ${name} crest from the reference sheet (${look}), front-on, same design, same materials, crisp edges, rich detail. ${screen}` });
const pieces = {
  'crest-spark': crest('SPARK', 'bronze, one ember gem, small flame wings; the first crest from the left'),
  'crest-kindle': crest('KINDLE', 'copper and steel, twin-flame crystals, curled horns; the second crest'),
  'crest-blaze': crest('BLAZE', 'red-gold, dragon head crown, ruby fire core; the third crest'),
  'crest-radiant': crest('RADIANT', 'white-gold and sapphire, sunburst halo, feathered wings; the fourth crest'),
  'crest-legend': crest('LEGEND', 'black-gold and amethyst, star crown, orbiting golden rune ring; the fifth crest'),
  'chapter-1': { aspect: '21:9', prompt: 'Wide painted fantasy key art banner, luminous storybook painting with rich light and depth: a stormy night sea under a deep navy sky with a single huge cresting sea-blue wave curling in from the right, foam lit by moonlight and golden sparks, teal glow inside the wave. The left 45% of the image is calmer, darker open sea and sky, so text can sit on it. No people, no text, no letters, no watermark.' },
  'chapter-2': { aspect: '21:9', prompt: 'Wide painted fantasy key art banner, luminous storybook painting with rich light and depth: a night sky of towering storm clouds lit from within by violet-blue lightning, with giant glowing feathers drifting down through the wind like a storm of light, golden sparks. The left 45% of the image is calmer, darker sky, so text can sit on it. No people, no birds, no text, no letters, no watermark.' },
  // The site's arena page hero: the reference's bridge scene, with the real Wavecrest outfit on the young Awakener.
  'site-hero': { aspect: '16:9', refs: [['The approved page layout; paint only its hero picture, without any text or buttons.', '../reference/ui/arena/site-arena.jpeg'], ['The Awakener and outfit to paint, exactly this child and this sea-blue Wavecrest outfit.', 'assets/awakener/ready/tan-curly-chestnut-grove-mossum-o-wavecrest.webp']],
    prompt: 'Wide painted fantasy key art, luminous storybook painting with rich light and depth, the same painterly style as the reference: a night arena of ancient pale stone stairs, arches and blue banners, a glowing stone bridge lined with small candle flames leading to a rune circle, a huge cresting sea-blue wave rising behind under a starry navy sky, a few golden glowing cards drifting on light trails. In the lower left foreground the young Awakener from the second reference, seen three-quarter from behind, walks toward the bridge in the Wavecrest outfit, a small leafy creature on the shoulder. A faraway rival silhouette waits on the bridge. Keep the centre of the upper half calm and dark enough for a large title. No text, no letters, no logo, no buttons, no UI, no frame.' },
};

async function paint(name) {
  const piece = pieces[name], parts = [];
  if (piece.sheet) parts.push({ text: 'Reference: the approved league crest sheet.' }, { inlineData: { mimeType: 'image/jpeg', data: readFileSync(sheet).toString('base64') } });
  for (const [said, file] of piece.refs ?? []) parts.push({ text: said }, { inlineData: { mimeType: file.endsWith('.webp') ? 'image/webp' : 'image/jpeg', data: readFileSync(join(root, file)).toString('base64') } });
  parts.push({ text: piece.prompt });
  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: 'POST', headers: { 'x-goog-api-key': key(), 'content-type': 'application/json' },
    body: JSON.stringify({ contents: [{ parts }], generationConfig: { responseModalities: ['IMAGE'], imageConfig: { aspectRatio: piece.aspect, imageSize: '2K' } } }),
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
