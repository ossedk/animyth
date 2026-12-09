#!/usr/bin/env node
// Draws one reference picture per structure of a realm's battlefield (bridge, gate, lantern and three set pieces),
// for 3D modelling. Results go to assets/generated/places/<realm>-<piece>.<ext>.
//   node tools/place-source.mjs bastion lumen           every piece of those realms that has no picture yet
//   node tools/place-source.mjs tide:gate               one piece, redone
// The key is read from GEMINI_API_KEY or the project's .env file, like tools/generate-art.mjs.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'assets', 'generated', 'places');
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
  const response = await fetch(`${api}/${path}`, { method: body ? 'POST' : 'GET', headers: { 'x-goog-api-key': key(), 'content-type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
  const json = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(`${response.status} ${json.error?.message ?? response.statusText}`);
  return json;
}
async function pickModel() {
  if (process.env.GEMINI_IMAGE_MODEL) return process.env.GEMINI_IMAGE_MODEL;
  const found = []; let token = '';
  do { const page = await call(`models?pageSize=200${token ? `&pageToken=${token}` : ''}`); found.push(...(page.models ?? [])); token = page.nextPageToken ?? ''; } while (token);
  const names = found.map(model => model.name.replace('models/', '')).filter(name => /image/.test(name) && /gemini/.test(name) && !/embedding/.test(name));
  const version = name => Number(name.match(/gemini-(\d+(?:\.\d+)?)/)?.[1] ?? 0);
  const score = name => Number(/pro/.test(name)) * 100 - Number(/preview|lite/.test(name)) * 10 + version(name);
  return names.sort((a, b) => score(b) - score(a))[0];
}

// What each realm is made of, then its six structures. The bridge is one straight span seen from the side, three
// times as long as it is wide, flat on top so creatures can stand on it.
const realms = {
  bastion: { look: 'a mountain fortress in snow: pale blue-grey granite blocks, dark riveted iron, frost and icicles, cobalt blue banners with a silver shield, cold blue-white light',
    bridge: 'a straight fortress wall-walk bridge: a flat paved stone deck between two low battlement parapets with crenellations, iron braces underneath, three heavy pointed stone arches below, snow on the ledges and icicles hanging from the arches',
    gate: 'a mighty fortress gatehouse: two round towers with pointed slate roofs joined by a heavy arch, a raised iron portcullis in the opening, a large silver shield above the arch, blue banners, snow on every roof',
    lantern: 'a wrought-iron fortress brazier on a short stone pillar, holding a calm blue-white flame, frost on the iron',
    tall: 'a tall slender stone watchtower with a pointed slate roof, a balcony ring, narrow windows glowing warm, a blue pennant on top, snow on the roof',
    mid: 'a giant stone statue of a kneeling armoured guardian holding a great tower shield, half buried in a snowdrift, frost on its shoulders',
    small: 'a cluster of sharp pale-blue ice crystals growing out of a snowy rock, softly glowing from inside' },
  lumen: { look: 'a temple of the sun high above the clouds: white and cream marble, polished gold inlay and trim, amber sun crystals that glow, warm golden light',
    bridge: 'a straight ceremonial marble bridge: a flat white marble deck with a gold sunray inlay down the middle, low gold balustrades with small sun discs, three elegant round arches below, each keystone a glowing amber crystal',
    gate: 'a monumental sun gate: two fluted white marble pylons joined by a great golden sun disc with long rays, an open doorway beneath it, amber crystals set in the pylons, gold steps',
    lantern: 'a golden stand shaped like cupped rays holding a floating glowing amber sun crystal, on a short white marble base',
    tall: 'a tall white marble obelisk capped with gold, wrapped by a spiral of gold sunrays, with a large glowing amber crystal floating just above the tip',
    mid: 'a great golden sundial on a round white marble dais, its gnomon a stylised sunray, with rings of gold around it like an armillary sphere',
    small: 'a cluster of faceted amber and clear prism crystals on a small gold-veined marble rock, glowing warmly' },
  veil: { look: 'a moonlit court of dreams: deep violet and indigo stone with silver filigree inlay, crescent moons, pale glowing moonstone, magenta and lilac blossoms, soft violet light',
    bridge: 'a straight moonlit court bridge: a flat deck of dark violet stone inlaid with a silver line of moon phases, low silver filigree railings with crescent finials, three pointed arches below draped with hanging wisteria blossoms',
    gate: 'a great moon gate: a perfectly round doorway inside a tall crescent-moon arch of dark violet stone and silver, thin silver curtains of chains at the sides, a pale glowing moonstone at the top, masks carved on the pillars',
    lantern: 'a slender silver crook-shaped post from which hangs a glowing pale-violet crescent moon lantern',
    tall: 'a tall weeping wisteria tree with a twisted silver-grey trunk and long hanging curtains of glowing violet and pink blossoms',
    mid: 'a giant serene stone mask of a sleeping face, half sunk in the ground and tilted, with silver filigree on its brow and small glowing violet flowers growing from its cracks',
    small: 'a cluster of pale glowing moonstone orbs and tall violet bell flowers on a small dark rock' },
  tide: { look: 'a reef city at the edge of the sea: sea-worn pale sandstone, pink and orange living coral, pearly giant shells, turquoise glass, barnacles and seaweed, bright turquoise light',
    bridge: 'a straight reef causeway bridge: a flat deck of pale sea-worn stone slabs edged with pearly scallop shells, low railings of branching pink coral, three round arches below crusted with barnacles and coral, seaweed hanging down',
    gate: 'a grand reef gate: two towering spiral seashells joined by an arch of orange and pink branching coral, a giant open pearl clam at the top holding a glowing pearl, starfish and barnacles on the base',
    lantern: 'a lamp made of a spiral conch shell on a coral stalk, holding a softly glowing turquoise pearl',
    tall: 'a towering coral tree: a thick pale trunk branching into huge fans of pink, orange and violet coral, with small glowing turquoise polyps at the tips',
    mid: 'the bow of an old sunken wooden ship lying tilted on a rock, overgrown with coral, barnacles and seaweed, a small glowing lantern still hanging from it',
    small: 'a cluster of sea anemones, a giant open clam with a glowing pearl and small corals on a rock' },
};
const prompt = (realm, piece) => `One reference picture for a 3D game model of a single fantasy building piece: ${realms[realm][piece]}. ` +
  `It belongs to ${realms[realm].look}. ` +
  (piece === 'bridge' ? 'The bridge is seen from the side and slightly above, in three-quarter view, its whole length in the picture; it is about three times as long as it is wide, and both ends are cut clean and flat. ' : 'Seen from the front, turned slightly to one side, from a little above. ') +
  `The whole object is inside the picture with space around it; nothing is cropped. One single solid object, chunky and readable, with bold shapes. ` +
  `Highly detailed stylised hand-painted 3D game render in the style of a premium fantasy card game, rich saturated colours, sharp focus, soft even studio light, no strong shadows. ` +
  `Plain flat light-grey background. No ground plane, no scenery, no creatures, no people, no floating particles, no light halos, no text, no frame.`;

mkdirSync(out, { recursive: true });
const model = await pickModel();
console.log('model', model);
const pieces = ['bridge', 'gate', 'lantern', 'tall', 'mid', 'small'];
const jobs = process.argv.slice(2).flatMap(arg => { const [realm, piece] = arg.split(':'); return piece ? [[realm, piece, true]] : pieces.map(name => [realm, name, false]); });
await Promise.all(jobs.map(async ([realm, piece, redo]) => {
  const name = `${realm}-${piece}`;
  if (!realms[realm]?.[piece]) { console.log(name, 'unknown'); return; }
  if (!redo && readdirSync(out).some(file => file.startsWith(name + '.'))) { console.log(name, 'kept'); return; }
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      const result = await call(`models/${model}:generateContent`, { contents: [{ parts: [{ text: prompt(realm, piece) }] }], generationConfig: { responseModalities: ['IMAGE'], imageConfig: { aspectRatio: '1:1' } } });
      const part = result.candidates?.[0]?.content?.parts?.find(item => item.inlineData ?? item.inline_data);
      const image = part?.inlineData ?? part?.inline_data;
      if (!image) throw new Error(`no image returned (${result.candidates?.[0]?.finishReason ?? 'unknown reason'})`);
      writeFileSync(join(out, `${name}.${(image.mimeType ?? image.mime_type ?? 'image/png').split('/')[1]}`), Buffer.from(image.data, 'base64'));
      console.log(name, 'ok'); return;
    } catch (error) { console.log(name, 'retry', String(error.message).slice(0, 120)); await new Promise(wait => setTimeout(wait, 4000 * (attempt + 1))); }
  }
}));
