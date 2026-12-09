#!/usr/bin/env node
// Makes the two extra pictures a living card needs from a card's own art:
//   assets/living/<id>-depth.webp  a depth map (white = near), used for the parallax depth feel
//   assets/living/<id>-blink.webp  the same art with the eyes closed, kept only where it differs (the eyes)
//   node tools/living-assets.mjs kazrith lunessa ...     (--force to redo)
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const assets = join(root, 'assets'), raw = join(assets, 'generated', 'living'), out = join(assets, 'living');
mkdirSync(raw, { recursive: true }); mkdirSync(out, { recursive: true });
const api = 'https://generativelanguage.googleapis.com/v1beta';
function key() {
  if (process.env.GEMINI_API_KEY) return process.env.GEMINI_API_KEY;
  for (const file of [join(root, '../../.env'), join(root, '.env')]) {
    if (!existsSync(file)) continue;
    const line = readFileSync(file, 'utf8').split('\n').find(row => /^\s*GEMINI_API_KEY\s*=/.test(row));
    if (line) return line.split('=').slice(1).join('=').trim().replace(/^["']|["']$/g, '');
  }
  throw new Error('No GEMINI_API_KEY');
}
const require = createRequire(import.meta.url);
require(join(root, 'cards.js'));
const { cards } = globalThis.Animyth;
const model = process.env.GEMINI_IMAGE_MODEL ?? 'gemini-3-pro-image';
const prompts = {
  depth: 'Create an accurate depth map of this exact picture. Same framing and composition, every shape in exactly the same place and size. Pure greyscale: white is nearest to the viewer, black is farthest away. The creature is bright, with its nearest parts (snout, claws, anything reaching forward) brightest; the far background is nearly black. Smooth soft shading only: no outlines, no texture, no details, no text.',
  blink: 'Return this exact picture, unchanged in every detail, composition, colour and lighting, with one single difference: the creature\'s eyes are now gently closed, the eyelids made of the same skin or material as the face around them. Change nothing else at all.',
};
async function make(file, prompt, ratio) {
  const body = { contents: [{ parts: [{ text: prompt }, { inline_data: { mime_type: 'image/webp', data: readFileSync(file).toString('base64') } }] }],
    generationConfig: { responseModalities: ['IMAGE'], imageConfig: { aspectRatio: ratio } } };
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      const response = await fetch(`${api}/models/${model}:generateContent`, { method: 'POST', headers: { 'x-goog-api-key': key(), 'content-type': 'application/json' }, body: JSON.stringify(body) });
      const json = await response.json();
      if (!response.ok) throw new Error(`${response.status} ${json.error?.message}`);
      const part = json.candidates?.[0]?.content?.parts?.find(item => item.inlineData ?? item.inline_data);
      const image = part?.inlineData ?? part?.inline_data;
      if (!image) throw new Error('no image');
      return Buffer.from(image.data, 'base64');
    } catch (error) { console.log('  retry', String(error.message).slice(0, 100)); await new Promise(wait => setTimeout(wait, 4000 * (attempt + 1))); }
  }
  return null;
}
const force = process.argv.includes('--force');
for (const id of process.argv.slice(2).filter(arg => !arg.startsWith('--'))) {
  const art = join(assets, id === 'ombi' ? 'duel-ombi-art.webp' : `${id}.webp`);
  if (!cards[id] || !existsSync(art)) { console.log(id, 'no art'); continue; }
  const size = execFileSync('magick', ['identify', '-format', '%w %h', art]).toString().split(' ').map(Number);
  const ratio = size[0] / size[1] > .85 ? '1:1' : '2:3';
  const small = `512x${Math.round(512 * size[1] / size[0])}!`, large = `768x${Math.round(768 * size[1] / size[0])}!`;
  for (const kind of ['depth', 'blink']) {
    const source = join(raw, `${id}-${kind}.png`);
    if (force || !existsSync(source)) { const data = await make(art, prompts[kind], ratio); if (!data) { console.log(id, kind, 'FAILED'); continue; } writeFileSync(source, data); }
    const target = join(out, `${id}-${kind}.webp`);
    if (kind === 'depth') execFileSync('magick', [source, '-resize', small, '-colorspace', 'Gray', '-blur', '0x3', '-quality', '86', target]);
    else {
      // Keep the closed-eyes picture only where it really differs from the art: the eyes.
      const mask = join(raw, `${id}-mask.png`);
      execFileSync('magick', [art, '-resize', large, '(', source, '-resize', large, ')', '-compose', 'difference', '-composite', '-colorspace', 'Gray', '-blur', '0x4.5', '-threshold', '22%', '-morphology', 'Open', 'Disk:5', '-morphology', 'Dilate', 'Disk:15', '-blur', '0x7', mask]);
      execFileSync('magick', [source, '-resize', large, mask, '-alpha', 'off', '-compose', 'CopyOpacity', '-composite', '-quality', '88', target]);
    }
    console.log(id, kind, 'ok');
  }
}
