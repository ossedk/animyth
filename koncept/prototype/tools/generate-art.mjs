#!/usr/bin/env node
// Generates card art with Gemini's image model and registers it in art-ready.js.
//
//   node tools/generate-art.mjs --list-models       show image-capable models for the key
//   node tools/generate-art.mjs --dry-run cindrel   print the prompt, call nothing
//   node tools/generate-art.mjs cindrel brazik      generate named cards
//   node tools/generate-art.mjs --wave 1            every wave-1 card that still has placeholder art
//   node tools/generate-art.mjs --all               all 150 (skips cards that already have art)
//
// The key is read from GEMINI_API_KEY, or from a .env file in the project root.
// Set GEMINI_IMAGE_MODEL to pick a model; otherwise the newest image model the key can use is chosen.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const assets = join(root, 'assets');
const raw = join(assets, 'generated');
const api = 'https://generativelanguage.googleapis.com/v1beta';
const args = process.argv.slice(2);
const flag = name => args.includes(name);
const option = name => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);

function key() {
  if (process.env.GEMINI_API_KEY) return process.env.GEMINI_API_KEY;
  for (const file of [join(root, '../../.env'), join(root, '.env')]) {
    if (!existsSync(file)) continue;
    const line = readFileSync(file, 'utf8').split('\n').find(row => /^\s*GEMINI_API_KEY\s*=/.test(row));
    if (line) return line.split('=').slice(1).join('=').trim().replace(/^["']|["']$/g, '');
  }
  return null;
}

const require = createRequire(import.meta.url);
require(join(root, 'cards.js'));
const { cards, factions, rarities } = globalThis.Animyth;

const mood = {
  ember: 'glowing embers, molten cracks, warm orange rim light, a ruined forge hall behind',
  tide: 'swirling teal water, sea spray, cool cyan rim light, a flooded moonlit aqueduct behind',
  grove: 'living leaves and moss, drifting spores, green-gold rim light, an overgrown ruin behind',
  veil: 'violet mist, drifting moths, purple rim light, a twilight crypt arcade behind',
  bastion: 'carved stone and bronze plating, dust motes, steel-blue rim light, a fortress rampart behind',
  lumen: 'soft starlight, floating motes, pale gold rim light, an observatory under a night sky behind',
};
const stature = {
  common: 'small, humble and charming',
  rare: 'confident, with one striking feature',
  epic: 'imposing, ornate, with layered detail',
  legendary: 'majestic and awe-inspiring, crowned or armoured, radiating power',
};

function prompt(id) {
  const card = cards[id];
  const faction = factions[card.faction];
  return [
    `Collectible card game character art of "${card.name}", ${card.look}.`,
    `${stature[card.rarity]}. ${faction.name} element: ${mood[card.faction]}.`,
    'Style: match the attached reference cards exactly — a high-end stylised 3D-painted fantasy creature, appealing proportions with a large head and big expressive glowing eyes, rich material detail, dramatic cinematic lighting, shallow depth of field, saturated colour.',
    'Composition: one creature only, full body, three-quarter view facing the viewer, centred, filling about three quarters of the image height with its head in the upper third, standing on the ground, with a little clear space around the silhouette.',
    'Portrait 2:3. No text, no letters, no numbers, no card frame, no border, no logo, no watermark. It is a non-human fantasy creature or elemental being for a family game: never a realistic human, never a human-proportioned adult figure, no exposed skin; spirits, sprites, golems and knights are small creature-like beings.',
    ...(card.wave === 2 ? ['Strict anatomical priority. Only borrow the rendering style and lighting from the reference images. Do not copy their shape or pose. The silhouette MUST be ' + card.look + '. Portrait illustration, full bleed edge to edge. No playing card graphics. No words, no lettering, no typography or graphic design of any kind.'] : []),
  ].join(' ');
}

function reference(file) {
  const data = readFileSync(join(assets, file));
  return { inline_data: { mime_type: 'image/webp', data: data.toString('base64') } };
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

async function imageModels() {
  const found = [];
  let token = '';
  do {
    const page = await call(`models?pageSize=200${token ? `&pageToken=${token}` : ''}`);
    found.push(...(page.models ?? []));
    token = page.nextPageToken ?? '';
  } while (token);
  return found.map(model => model.name.replace('models/', ''))
    .filter(name => /image/.test(name) && /gemini/.test(name) && !/embedding/.test(name));
}

async function pickModel() {
  if (process.env.GEMINI_IMAGE_MODEL) return process.env.GEMINI_IMAGE_MODEL;
  const names = await imageModels();
  if (!names.length) throw new Error('This key has no Gemini image model. Set GEMINI_IMAGE_MODEL.');
  // Prefer the Pro image model: it holds the house style best.
  const version = name => Number(name.match(/gemini-(\d+(?:\.\d+)?)/)?.[1] ?? 0);
  const score = name => Number(/pro/.test(name)) * 100 - Number(/preview|lite/.test(name)) * 10 + version(name);
  return names.sort((a, b) => score(b) - score(a))[0];
}

async function generate(id, model, references) {
  const body = {
    contents: [{ parts: [{ text: prompt(id) }, ...references] }],
    generationConfig: { responseModalities: ['IMAGE'], imageConfig: { aspectRatio: '2:3' } },
  };
  let lastError;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      const result = await call(`models/${model}:generateContent`, body);
      const part = result.candidates?.[0]?.content?.parts?.find(item => item.inlineData ?? item.inline_data);
      const image = part?.inlineData ?? part?.inline_data;
      if (!image) throw new Error(`no image returned (${result.candidates?.[0]?.finishReason ?? 'unknown reason'})`);
      const extension = (image.mimeType ?? image.mime_type ?? 'image/png').split('/')[1];
      const source = join(raw, `${id}.${extension}`);
      writeFileSync(source, Buffer.from(image.data, 'base64'));
      const target = join(assets, `${id}.webp`);
      execFileSync('cwebp', ['-quiet', '-q', '88', '-resize', '1024', '0', source, '-o', target]);
      return `${id}.webp`;
    } catch (error) {
      lastError = error;
      await new Promise(done => setTimeout(done, 4000 * (attempt + 1)));
    }
  }
  throw lastError;
}

function register(done) {
  const additions = Object.entries(done).filter(([id]) => cards[id].wave === 2);
  if (additions.length) {
    const manifest = join(root, 'wayhome-assets.js');
    const assets = JSON.parse(readFileSync(manifest, 'utf8').split(' = ')[1].trim().slice(0, -1));
    for (const [id, art] of additions) assets[id] = { ...assets[id], art };
    writeFileSync(manifest, 'globalThis.AnimythHomeAssets = ' + JSON.stringify(Object.fromEntries(Object.entries(assets).sort()), null, 2) + ';\n');
    done = Object.fromEntries(Object.entries(done).filter(([id]) => cards[id].wave !== 2));
    if (!Object.keys(done).length) return;
  }
  const file = join(root, 'art-ready.js');
  const current = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8').match(/AnimythArt = (\{[\s\S]*\});/)?.[1] ?? '{}') : {};
  const merged = Object.fromEntries(Object.entries({ ...current, ...done }).sort());
  writeFileSync(file, `// Written by tools/generate-art.mjs. Maps card id to its generated art file in assets/.\nglobalThis.AnimythArt = ${JSON.stringify(merged, null, 2)};\n`);
}

const pending = id => String(cards[id].art).startsWith('placeholder/') && !existsSync(join(assets, `${id}.webp`));
const named = args.filter(arg => cards[arg]);
const ids = named.length ? named
  : flag('--all') ? Object.keys(cards).filter(pending)
  : option('--wave') ? Object.keys(cards).filter(id => cards[id].wave === Number(option('--wave')) && pending(id))
  : [];

if (flag('--dry-run')) {
  for (const id of ids) console.log(`\n[${id}]\n${prompt(id)}`);
  console.log(`\n${ids.length} card(s).`);
} else if (!key()) {
  console.error('No GEMINI_API_KEY in the environment or in a .env file at the project root.');
  process.exit(1);
} else if (flag('--list-models')) {
  console.log((await imageModels()).join('\n'));
} else if (!ids.length) {
  console.log('Nothing to generate. Name cards, or pass --wave 1 or --all.');
} else {
  mkdirSync(raw, { recursive: true });
  const model = await pickModel();
  const references = ['ombi.webp', 'rillik.webp', 'kazrith.webp'].map(reference);
  console.log(`Model ${model} · ${ids.length} card(s)`);
  const width = Number(option('--concurrency') ?? 3);
  const done = {};
  const failed = [];
  const queue = [...ids];
  await Promise.all(Array.from({ length: width }, async () => {
    for (let id = queue.shift(); id; id = queue.shift()) {
      try {
        done[id] = await generate(id, model, cards[id].wave === 2 && flag('--shape') ? references.slice(0,1) : references);
        register(done);
        console.log(`ok   ${id}`);
      } catch (error) {
        failed.push(id);
        console.log(`fail ${id}: ${error.message}`);
      }
    }
  }));
  console.log(`\n${Object.keys(done).length} generated, ${failed.length} failed${failed.length ? `: ${failed.join(' ')}` : ''}`);
}
