#!/usr/bin/env node
// Paints look references for interface screens before they are built. The pictures are targets to build after,
// never shipped: they land in koncept/reference/ui/, outside the published folder.
//   node tools/reference-ui.mjs            every reference that does not exist yet
//   node tools/reference-ui.mjs rules-wide redo named ones
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = resolve(root, '../reference/ui');
const model = process.env.GEMINI_IMAGE_MODEL ?? 'gemini-nano-banana-3';
function key() {
  if (process.env.GEMINI_API_KEY) return process.env.GEMINI_API_KEY;
  const line = readFileSync(join(root, '../../.env'), 'utf8').split('\n').find(row => /^\s*GEMINI_API_KEY\s*=/.test(row));
  if (!line) throw new Error('No GEMINI_API_KEY');
  return line.split('=').slice(1).join('=').trim().replace(/^["']|["']$/g, '');
}

const house = 'UI design mockup for a AAA fantasy collectible card battle game for families, final shipped quality, pixel-sharp. '
  + 'Visual language: dark volcanic basalt and deep navy panels, polished antique gold inlay lines and chamfered corners, warm ember glow, '
  + 'painted fantasy illustrations of cute but heroic creatures. Headings in an engraved roman serif capital typeface in pale gold, '
  + 'body text in a warm humanist serif in cream. Generous spacing, clear hierarchy, big friendly touch targets, nothing cramped, '
  + 'so a seven-year-old understands it from the pictures alone. Flat front-on screenshot of the interface, no device frame, no hands, no watermark.';

const rules = 'The screen is a "HOW TO PLAY" popup over a dimmed 3D battle board. Instead of a wall of text it teaches with five illustrated steps. '
  + 'Header: the title HOW TO PLAY with a small gold ornament and a round close button. Under it a row of five numbered step tabs with gold icons: '
  + '1 PLAY CARDS, 2 AWAKEN, 3 FIGHT, 4 SCORE, 5 COLLECT; step 1 is selected and lit. '
  + 'The body shows the selected step: on one side a large painted illustration panel in a gold frame showing three stone bridges (lanes) seen from above '
  + 'with a glowing card being dragged onto the middle bridge by a pointing hand; on the other side a big step number, a short heading "Play cards into lanes", '
  + 'one short sentence, and three small icon bullet chips (an energy bolt chip reading "2 energy", a "front and back" chip, a "tap to take back" chip). '
  + 'Below: a slim ribbon showing energy growing across six rounds as six gems labelled 2 3 4 5 6 7. '
  + 'Footer: dot pager, a large gold primary button "NEXT", a quiet button "BACK TO MATCH", and a small secondary row with "CARD GUIDE" and "RESTART MATCH".';

const guide = 'The screen is the "CARD GUIDE" page of the game\'s collection book. '
  + 'Top: slim navigation bar with tabs BATTLE, LEGENDS, DECK, GUIDE (GUIDE lit) and a close button. Under it a horizontal chapter rail of seven round gold medallion icons with labels: '
  + 'READ A CARD, ELEMENTS, RARITY, FINISHES, PACKS, WORDS, PARENTS; the first is selected. '
  + 'The main area is the chapter "How to read a card" laid out as a museum display: in the centre a large, beautiful collectible card of a blue otter creature standing on a lit stone pedestal with soft glow, '
  + 'with six thin gold callout lines running from the card to six labelled tiles arranged around it, three on each side: ENERGY COST, POWER, HEALTH, ELEMENT, ABILITY, RARITY. '
  + 'Each tile has a gold icon, the label, the value and one short line; one tile is highlighted and its part of the card glows. '
  + 'Below the display: a row of four illustrated "watch the lesson" cards with play icons and thumbnails. '
  + 'At the bottom edge a peek of the next chapter: a ring of six glowing element emblems (fire, leaf, stone, sun, moon-shadow, water) with arrows showing which beats which.';

const pieces = {
  'rules-wide': { aspect: '16:9', prompt: `${house} Desktop layout, landscape. ${rules} The popup is wide, about two thirds of the screen, illustration left and text right.` },
  'rules-phone': { aspect: '9:16', prompt: `${house} Phone layout, portrait, one-hand use. ${rules} The popup fills the phone screen as a sheet: step tabs as a compact icon row at the top, illustration above, text below, buttons pinned at the bottom.` },
  'guide-wide': { aspect: '16:9', prompt: `${house} Desktop layout, landscape. ${guide}` },
  'guide-phone': { aspect: '9:16', prompt: `${house} Phone layout, portrait, one-hand use. ${guide} On the phone the chapter rail scrolls sideways, the card sits at the top centre with numbered gold pins on it, and the six tiles form a two-column grid below it.` },
};

async function paint(name) {
  const piece = pieces[name];
  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: 'POST', headers: { 'x-goog-api-key': key(), 'content-type': 'application/json' },
    body: JSON.stringify({ contents: [{ parts: [{ text: piece.prompt }] }], generationConfig: { responseModalities: ['IMAGE'], imageConfig: { aspectRatio: piece.aspect, imageSize: '2K' } } }),
  });
  const json = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(`${name}: ${response.status} ${json.error?.message ?? response.statusText}`);
  const part = json.candidates?.[0]?.content?.parts?.find(item => item.inlineData ?? item.inline_data), image = part?.inlineData ?? part?.inline_data;
  if (!image) throw new Error(`${name}: no image (${json.candidates?.[0]?.finishReason ?? 'unknown'})`);
  const file = join(out, `${name}.${(image.mimeType ?? image.mime_type ?? 'image/png').split('/')[1]}`);
  writeFileSync(file, Buffer.from(image.data, 'base64'));
  return file;
}

mkdirSync(out, { recursive: true });
const asked = process.argv.slice(2);
const names = asked.length ? asked : Object.keys(pieces).filter(name => !['png', 'jpeg', 'webp'].some(ext => existsSync(join(out, `${name}.${ext}`))));
const results = await Promise.allSettled(names.map(paint));
results.forEach((result, index) => console.log(names[index], result.status === 'fulfilled' ? 'ok ' + result.value.split('/').pop() : 'FAILED ' + result.reason.message));
