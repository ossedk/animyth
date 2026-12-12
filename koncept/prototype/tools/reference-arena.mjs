#!/usr/bin/env node
// Paints look references for the Rival Arena upgrade: the arena popup, new league crests, the arena tease in the game
// and the arena section of the landing site. Targets to build after, never shipped: they land in koncept/reference/ui/arena/.
//   node tools/reference-arena.mjs               every reference that does not exist yet
//   node tools/reference-arena.mjs arena-wide    redo named ones
// Each piece is painted from the current screen (before.webp), the hero's outfit art and the globe hero, the look target.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = resolve(root, '../reference/ui/arena');
const model = process.env.GEMINI_IMAGE_MODEL ?? 'gemini-nano-banana-3';
function key() {
  if (process.env.GEMINI_API_KEY) return process.env.GEMINI_API_KEY;
  const line = readFileSync(join(root, '../../.env'), 'utf8').split('\n').find(row => /^\s*GEMINI_API_KEY\s*=/.test(row));
  if (!line) throw new Error('No GEMINI_API_KEY');
  return line.split('=').slice(1).join('=').trim().replace(/^["']|["']$/g, '');
}

const hero = 'assets/awakener/ready/tan-curly-chestnut-grove-mossum';
const art = {
  before: join(out, 'before.webp'),
  hub: join(out, 'style-hub.jpg'),
  awakener: join(out, 'style-awakener.jpg'),
  home: join(out, 'style-site-home.jpg'),
  sitearena: join(out, 'style-site-arena.jpg'),
  emblem: join(root, 'assets/brand/emblem.webp'),
  globe: resolve(root, '../art/globe/globe-hero.webp'),
  wavecrest: join(root, `${hero}-o-wavecrest.webp`),
  dragonscale: join(root, `${hero}-o-dragonscale.webp`),
  starborn: join(root, `${hero}-o-starborn.webp`),
  crest: join(root, 'assets/awakener/calls/crest.webp'),
  crests: join(out, 'league-crests.jpeg'),
};
const said = {
  before: 'A screenshot of the CURRENT Rival Arena popup in the game. Keep its panel style, fonts, colours and content; the new version must look like the same game, only richer and more exciting.',
  hub: 'A screenshot of the game\'s world hub today. This is the design line to follow: fonts, panels, buttons, icons and colours.',
  awakener: 'A screenshot of the game\'s Awakener page today, with the outfit tiles. Follow its tile, panel and filigree style.',
  home: 'A screenshot of the game\'s website front page today. Follow its look exactly.',
  sitearena: 'A screenshot of the website\'s current arena page today: same site, same nav, same type.',
  emblem: 'The game\'s brand emblem: follow its painted gold-metal rendering for emblems and crests.',
  globe: 'The globe key art the team loves: painterly light and depth for the painted parts.',
  wavecrest: 'The player\'s Awakener (curly-haired young hero with a small moss creature on the shoulder) in the sea-blue Wavecrest outfit, the Chapter I prize. Keep this exact character and outfit.',
  dragonscale: 'The same Awakener in the Dragonscale outfit, the Blaze league prize. Keep the outfit design.',
  starborn: 'The same Awakener in the legendary Starborn outfit, the Legend league prize. Keep the outfit design.',
  crest: 'The icon of Crest, the Chapter I Call: a new wave move for the Awakener.',
  crests: 'The NEW league crests: Spark, Kindle, Blaze, Radiant, Legend. Use exactly these crest designs every time a league is shown, large or small. Never draw a plain shield.',
};

// The design line of the game as it is today, taken from style.css, polish.css and the screenshots.
const house = 'Final shipped-quality UI screenshot of the fantasy card game shown in the reference screenshots, a new screen in EXACTLY the same design system, as if made by the same art team. '
  + 'Design system: deep night background (near-black warm charcoal #111312 and midnight navy) with floating golden dust motes and soft starlight; '
  + 'panels are dark translucent glass (#181916 at about 85%) with rounded corners about 14 px and one thin warm-gold hairline border (#3a342a to #dcac72), soft inner glow, never heavy carved metal frames, never stone walls; '
  + 'only large sheets get the delicate gold baroque filigree corners seen on the Awakener page. '
  + 'Typography: headings in Cinzel (classic roman capitals with generous letter-spacing) in a pale-gold to amber gradient; small labels in Cinzel small caps, widely tracked, muted gold #b6aa94; body text in Alegreya in warm parchment cream #f0e2c7. '
  + 'Primary buttons are rounded honey-gold pills with a light-to-amber gradient, soft glow and dark Cinzel text; secondary buttons are dark pills with a gold hairline; icons are thin gold line icons in small round dark buttons. '
  + 'Item tiles are rounded squares with a dark fill, a gold hairline, a painted item inside and a tiny gold lock badge when locked, like the outfit tiles. '
  + 'The excitement comes from painted art and light (the Awakener portrait, glowing items, sea-blue magic and ember sparks), not from busy chrome. Elegant, calm, premium, luminous storybook. '
  + 'Flat front-on screenshot, no device frame, no hands, no watermark, no currencies or coins or gems, no player levels, no real brand names, all text spelled correctly in English.';

const crestLine = 'League crests are painted gold-metal emblems rendered like the brand emblem, each with its own silhouette that grows grander league by league, a tier numeral on a small plate at the base: '
  + 'SPARK (bronze, one ember gem, small flame wings), KINDLE (copper and steel, twin-flame crystal, curled horns), BLAZE (red-gold, dragon crown, ruby fire core), '
  + 'RADIANT (white-gold and sapphire, sunburst halo, feathered wings), LEGEND (black-gold and amethyst, star crown, orbiting rune ring).';

const arena = 'The screen is the RIVAL ARENA popup: a large rounded glass sheet with gold filigree corners over the dimmed world. Keep the existing layout logic of the current popup but make it richer and more exciting. '
  + 'HEADER: small tracked label "THE RIVAL ARENA" with an ember diamond at left, the segmented pill tabs LEAGUE (lit gold), FRIENDS, BOARD in the centre, round close button at right. '
  + 'CHAPTER BANNER right under the header, full width, impossible to miss: a painted panel of a stormy sea with a huge cresting sea-blue wave, small tracked label "CHAPTER I OF THE RIVAL SEASON", the big Cinzel title "THE WAVECREST TIDE", '
  + 'and a slim timeline of eight small round week pips with week 2 lit gold and the label "WEEK 2 OF 8 · 6 WEEKS LEFT". '
  + 'LEFT: the player\'s Awakener portrait card (painted, in the sea-blue Wavecrest outfit) with name RIVERFINDER under it in Cinzel; beside it the SPARK crest glowing, the label "YOUR LEAGUE", the big title "SPARK I", and a slim glowing ember progress bar "23 / 100 · 77 points to Spark II". '
  + 'CENTRE, "WHAT YOU CAN WIN": a row of five rounded item tiles linked by a thin gold line, one per league with its crest small underneath: a season badge (Spark), a sea-blue cape (Kindle), the Dragonscale outfit (Blaze), a radiant suit (Radiant) and the legendary Starborn outfit (Legend) glowing brightest with a small gold "LEGENDARY" tag. Future prizes are in full colour with a tiny lock badge. '
  + 'RIGHT: the action stack as in the current popup: a big honey-gold pill "RIVAL DECK" with a shield icon and line "League · computer plays a rival\'s deck", then dark pills "LIVE MATCH" (small green online dot) and "PLAY A FRIEND". One short calm line under it. '
  + 'BOTTOM ROW: three glass tiles: "CHAPTER I OUTFIT · WAVECREST" with the Awakener in Wavecrest and three outfit-piece tiles (helm, mantle, gauntlets), the first won and glowing, the line "Three matches in a week win a piece"; '
  + '"CHAPTER I CALL · CREST" with the wave icon in a glowing ring and a thin progress arc "1 of 10 matches", line "A new move for your Awakener"; '
  + '"THIS WEEK" with three round gold pips, two checked, line "1 match to the next piece. The week ends Sunday." '
  + 'A tiny tracked link "PRIVACY AND MY RECORD". No player names, no chat. ' + crestLine;

const tease = 'The screen is the game\'s world hub exactly as in the hub screenshot (the painted globe of Kalyra in the centre, title THE WORLD OF KALYRA, the REALMS pill, the journey panel at left, the gold PLAY pill at the bottom), '
  + 'with ONE addition that pushes rival matches: on the right side, mirroring the journey panel, a new glass card "RIVAL ARENA" in the same panel style. '
  + 'The card has a painted header strip of the cresting sea-blue wave with "CHAPTER I · THE WAVECREST TIDE" and "WEEK 2 OF 8", the SPARK crest with "SPARK I" and a slim progress bar, '
  + 'a row of three outfit-piece tiles (one won, glowing), a small line "1 match to the next Wavecrest piece", and a honey-gold pill button "ENTER THE ARENA". '
  + 'The small RIVALS button in the journey panel gets a tiny ember notification dot. Everything else stays as in the screenshot. ' + crestLine;

const site = 'A tall page of the game\'s website, the Arena page, in exactly the same style as the website screenshots: same top nav (emblem and ANIMYTH wordmark at left; WORLD, LEGENDS, AWAKENER, ARENA underlined, PARENTS; a mute button and a gold PLAY pill at right), '
  + 'same deep night-navy background with golden dust, same Cinzel gradient-gold headings and Alegreya body. '
  + 'HERO: a painted cinematic scene in the same painterly light as the globe art: the Awakener in the sea-blue Wavecrest outfit facing a rival Awakener seen only as a dark silhouette across a glowing three-bridge arena over a chasm, a huge sea-blue wave rising behind, cards orbiting in light, '
  + 'fading softly into the night background. Over it: small tracked blue label "RIVAL MATCHES", huge title "THE ARENA", one line "Meet decks other players built, climb from Spark to Legend, and win your Awakener\'s outfit, a piece every week.", a gold pill "PLAY FREE" and a dark pill "HOW IT WORKS". '
  + 'Under the hero, the existing three-part strip as slim glass boxes: "THIS WEEK ENDS IN 3 DAYS", "CHAPTER I · THE WAVECREST TIDE", "PLAYERS THIS WEEK". '
  + 'SECTION "WHAT YOU CAN WIN": five tall glass cards in a row, each with a league crest at top, the league name, and a painted image of the Awakener wearing what that league opens, ending with the legendary Starborn outfit glowing brightest. '
  + 'SECTION "A PIECE A WEEK": the Wavecrest outfit shown big with its three pieces and three short steps. '
  + 'SECTION three small glass cards with thin gold line icons: "A NEW CALL EACH CHAPTER", "NO CHAT, NO PRESSURE", "PLAY ON ANY SCREEN". Simple quiet footer. ' + crestLine;

const pieces = {
  'arena-wide': { aspect: '16:9', images: ['before', 'crests', 'awakener', 'hub', 'wavecrest', 'starborn', 'crest'], prompt: `${house} Desktop layout, landscape. ${arena}` },
  'arena-phone': { aspect: '9:16', images: ['before', 'crests', 'awakener', 'hub', 'wavecrest', 'starborn', 'crest'], prompt: `${house} Phone layout, portrait, one-hand use. ${arena} On the phone: the chapter banner at the top, the Awakener and Spark crest under it, the prize row scrolls sideways, the three bottom tiles stack as compact rows, and RIVAL DECK is pinned as a big gold pill at the bottom with LIVE MATCH and PLAY A FRIEND as two smaller dark pills side by side above it.` },
  // Paint league-crests first: the popup pieces take it as input.
  'league-crests': { aspect: '16:9', images: ['emblem', 'hub', 'globe'], prompt: `Game rank emblem sheet for the fantasy card game shown in the references, painted in exactly the same gold-metal rendering as the brand emblem. ${crestLine} Five crests in a row from Spark to Legend on the game's deep night-navy background with faint golden dust, each with its name under it in Cinzel capitals with wide letter-spacing in pale gold gradient. Below, the Spark crest small three times with tiers I, II and III, each a little richer. Restrained and elegant, not cartoony, no watermark, text spelled correctly.` },
  'hub-tease': { aspect: '16:9', images: ['hub', 'before', 'emblem', 'wavecrest'], prompt: `${house} Desktop layout, landscape. ${tease}` },
  'site-arena': { aspect: '9:16', images: ['sitearena', 'home', 'globe', 'emblem', 'wavecrest', 'dragonscale', 'starborn'], prompt: `Full tall website page shown whole. ${house} ${site}` },
};

function part(name) {
  const file = art[name];
  const mime = { '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg' }[extname(file)];
  return { inlineData: { mimeType: mime, data: readFileSync(file).toString('base64') } };
}

async function paint(name) {
  const piece = pieces[name];
  const parts = piece.images.flatMap((image, index) => [{ text: `Image ${index + 1}: ${said[image]}` }, part(image)]);
  parts.push({ text: piece.prompt });
  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: 'POST', headers: { 'x-goog-api-key': key(), 'content-type': 'application/json' },
    body: JSON.stringify({ contents: [{ parts }], generationConfig: { responseModalities: ['IMAGE'], imageConfig: { aspectRatio: piece.aspect, imageSize: '2K' } } }),
  });
  const json = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(`${name}: ${response.status} ${json.error?.message ?? response.statusText}`);
  const found = json.candidates?.[0]?.content?.parts?.find(item => item.inlineData ?? item.inline_data), image = found?.inlineData ?? found?.inline_data;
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
