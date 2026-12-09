#!/usr/bin/env node
// Draws a clean reference picture for 3D modelling from a legend's card art: the same character,
// whole body, neutral pose, plain background. The result goes to assets/generated/<id>-model.<ext>.
//   node tools/model-source.mjs ombi tuffel ...
// The key is read from GEMINI_API_KEY or the project's .env file, like tools/generate-art.mjs.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const assets = join(root, 'assets');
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
async function call(path, body) {
  const response = await fetch(`${api}/${path}`, {
    method: body ? 'POST' : 'GET',
    headers: { 'x-goog-api-key': key(), 'content-type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const json = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(`${response.status} ${json.error?.message ?? response.statusText}`);
  return json;
}
async function pickModel() {
  if (process.env.GEMINI_IMAGE_MODEL) return process.env.GEMINI_IMAGE_MODEL;
  const found = []; let token = '';
  do {
    const page = await call(`models?pageSize=200${token ? `&pageToken=${token}` : ''}`);
    found.push(...(page.models ?? [])); token = page.nextPageToken ?? '';
  } while (token);
  const names = found.map(model => model.name.replace('models/', '')).filter(name => /image/.test(name) && /gemini/.test(name) && !/embedding/.test(name));
  const version = name => Number(name.match(/gemini-(\d+(?:\.\d+)?)/)?.[1] ?? 0);
  const score = name => Number(/pro/.test(name)) * 100 - Number(/preview|lite/.test(name)) * 10 + version(name);
  return names.sort((a, b) => score(b) - score(a))[0];
}

const stance = {
  biped: 'standing upright on two legs in a relaxed neutral pose, arms held a little away from the body, feet apart',
  quad: 'standing on all four legs in a calm neutral pose, head up, tail visible',
  dragon: 'standing proud on all four legs in a calm powerful pose, chest out, head high, both wings raised and half spread to the sides, tail curving behind',
  floater: 'hovering in a calm neutral pose, fins or ribbons spread a little away from the body',
  bird: 'standing upright on its two taloned feet in a calm neutral pose, both wings raised and half spread to the sides, clear of the body',
};
// Card art, body plan and anything particular to carry over.
const legends = {
  olumo: { art: ['olumo.webp'], body: 'bird', note: 'A small star owl: deep indigo-violet feathers, cream face and chest, big amber eyes, golden swept-back brow tufts, and wings whose feathers carry glowing golden constellation lines and gold edges. On top of the head sits one thick silver crescent horn that grows directly out of the skull with a wide solid base, firmly attached, never floating or separate. Keep the colours deep and saturated as on the card.' },
  kazrith: { art: ['kazrith.webp'], body: 'dragon', note: 'A mighty, imposing ember dragon, large and muscular, not a baby: dark volcanic rock plates with bright molten cracks, a crown of flame-shaped horns, glowing eyes, large leathery wings with glowing orange membranes and heavy clawed feet. Keep the proportions of the card: long strong neck and body, big wings.' },
  ombi: { art: ['ombi.webp', 'duel-ombi-art.webp'], body: 'quad', note: 'A small baby dragon of cracked dark basalt with glowing molten seams, big warm amber eyes and a crest of flame-shaped crystal plates on the head. Ignore the card frame and text in the first picture.' },
  askefroe: { art: ['askefroe.webp'], body: 'biped', note: 'Keep the pointed leaf-like hood with its curled flame tip, the scarf and the big clawed feet.' },
  revling: { art: ['revling.webp'], body: 'quad', note: 'The body is deep saturated teal water-glass, bright and luminous as on the card, never grey or dark; the swept-back fins have pale silver-white edges; keep the long curled tail and the pale glowing eyes.' },
  mossum: { art: ['mossum.webp'], body: 'biped', note: 'Keep the chestnut-shell helmet, leaf cloak and the wooden staff, held upright in one hand only, away from the body.' },
  plumm: { art: ['plumm.webp'], body: 'floater', note: 'A slim nimble imp in deep plum and dark magenta with gold trim, exactly the card colours, not lilac. Keep the large crescent-horned hood, the thin gold mask line around big glowing violet eyes, the dark wrapped limbs with gold edges and the long gold ribbons trailing behind. Legs hang relaxed below the body. It has no wings, no feathers and no cape; only the hood and the ribbons.' },
  skifer: { art: ['skifer.webp'], body: 'quad', note: 'Deep slate-blue stone as on the card, not pale grey. Keep the broad angular plated shell that juts forward over the face like a helmet, the brass rivets, the glowing amber eyes and the four stout stone legs. It has no tail, and no runes, letters or symbols anywhere.' },
  bulo: { art: ['bulo.webp'], body: 'floater', note: 'A small round flying whale in deep navy and rich teal, as dark and saturated as on the card, with bright cyan glowing vein markings painted on the skin, big emerald eyes, translucent turquoise fins and tail, and a mossy island with a bonsai tree on its back.' },
  tuffel: { art: ['tuffel.webp'], body: 'biped', note: 'A stone golem with a helmet-like head, a keyhole on the chest and moss on one shoulder. Both big fists hang at its sides; it does not lean on them.' },
};

const prompt = id => `Redraw this exact character as one reference picture for a 3D game model. ` +
  `Same design, proportions, colours, materials and every distinctive feature as in the picture. ${legends[id].note} ` +
  `The character is ${stance[legends[id].body]}. Seen from the front, turned very slightly to one side, at eye level. ` +
  `The whole body is inside the picture with space around it; nothing is cropped. ` +
  `Highly detailed stylised 3D render, sharp focus, soft even studio light, no strong shadows; colours as rich and saturated as on the card, with its glowing markings painted on the surface. ` +
  `Plain flat light-grey background. No ground, no rocks, no base, no scenery, no floating particles, no light halos, no text, no frame.`;

const model = await pickModel();
console.log('model', model);
for (const id of process.argv.slice(2)) {
  if (!legends[id]) { console.log(id, 'unknown'); continue; }
  const parts = [{ text: prompt(id) }, ...legends[id].art.map(file => ({ inline_data: { mime_type: 'image/webp', data: readFileSync(join(assets, file)).toString('base64') } }))];
  let done = false;
  for (let attempt = 0; attempt < 3 && !done; attempt += 1) {
    try {
      const result = await call(`models/${model}:generateContent`, { contents: [{ parts }], generationConfig: { responseModalities: ['IMAGE'], imageConfig: { aspectRatio: '1:1' } } });
      const part = result.candidates?.[0]?.content?.parts?.find(item => item.inlineData ?? item.inline_data);
      const image = part?.inlineData ?? part?.inline_data;
      if (!image) throw new Error(`no image returned (${result.candidates?.[0]?.finishReason ?? 'unknown reason'})`);
      const extension = (image.mimeType ?? image.mime_type ?? 'image/png').split('/')[1];
      const file = join(assets, 'generated', `${id}-model.${extension}`);
      writeFileSync(file, Buffer.from(image.data, 'base64'));
      console.log(id, 'ok', file.split('/').pop());
      done = true;
    } catch (error) {
      console.log(id, 'retry', String(error.message).slice(0, 120));
      await new Promise(wait => setTimeout(wait, 4000 * (attempt + 1)));
    }
  }
}
