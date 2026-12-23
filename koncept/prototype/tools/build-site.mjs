// Builds the website around the game: the home page, the codex of legends and one page for each legend.
//   node tools/build-site.mjs        (run from the prototype folder; then sh tools/build.sh for the 3D stage)
// The original stories live in site/stories/<realm>.json. Set ANIMYTH_WAY_HOME=0
// only to build a classic edition without The Way Home.
// To preview without updating the site or the in-game data, start a local game,
// then serve the printed directory on loopback. Change the game port as needed.
//   ANIMYTH_WAY_HOME=1 ANIMYTH_PREVIEW_PLAY_URL=http://127.0.0.1:8080/ node tools/build-site.mjs --preview
//   python3 -m http.server 8081 --bind 127.0.0.1 --directory <printed directory>
import { copyFileSync, cpSync, mkdtempSync, readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync, rmSync, symlinkSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = join(dirname(fileURLToPath(import.meta.url)), '..'), source = join(here, 'site');
const preview = process.argv.includes('--preview');
const site = preview ? mkdtempSync(join(tmpdir(), 'animyth-site-')) : source;
if (preview) {
  for (const name of readdirSync(source).filter(name => /\.(css|js)$/.test(name))) {
    copyFileSync(join(source, name), join(site, name));
  }
  symlinkSync(join(here, 'assets'), join(site, 'assets'));
  for (const name of ['parents', 'privacy', 'terms']) cpSync(join(source, name), join(site, name), { recursive: true });
  console.log('Preview directory ' + site);
}
process.env.ANIMYTH_WAY_HOME ??= '1';
globalThis.window = globalThis;
createRequire(import.meta.url)(join(here, 'cards.js'));
// Use the game's generated descriptions for the newer cards and alternate
// rules. The original, hand-written entries still come from locale-en below.
createRequire(import.meta.url)(join(here, 'locale.js'));
const locale = globalThis.AnimythLocale;
locale.register('en', { cards: {} });
const { cards, factions, placeRules, outfits, calls, forge, leagues, wayHomeEnabled } = globalThis.Animyth;
const wayHome = wayHomeEnabled ? globalThis.AnimythHomeText : {};
const newCount = Object.keys(wayHome).length;
const growHeroes = ['tan-braids-brown-ember-rillik', 'olive-scarf-black-veil-ombi', 'beige-curly-chestnut-lumen-mossum', 'ebony-braids-black-grove-mossum'];
const V = wayHomeEnabled ? '31-home' : 28;
const arenaVersion = V + '-world-board-1';
// Link previews need whole addresses, so shared pictures point at the live site.
const SITE = 'https://animyth.gg/';
// The website is the top of its own domain (the site folder is what the web server serves there), and the game lives beside it.
// `root` is the way from a page up to the game's folder, for its pictures; `at(root)` is the way to the top of the website.
// The /play redirect accepts only the existing wave and public deck queries.
// The two borrowed rounds need an explicit invitation on the game origin.
let localGame;
if (preview && process.env.ANIMYTH_PREVIEW_PLAY_URL) {
  const local = new URL(process.env.ANIMYTH_PREVIEW_PLAY_URL);
  if (!['http:', 'https:'].includes(local.protocol) || !['localhost', '127.0.0.1', '[::1]'].includes(local.hostname) ||
      local.username || local.password || local.search || local.hash) throw Error('Use a local game URL without a query or fragment');
  localGame = local.href;
}
const PLAY = localGame ? localGame + (wayHomeEnabled ? '?wayhome=1' : '') : SITE + 'play';
const challenge = PLAY + (PLAY.includes('?') ? '&amp;' : '?') + 'challenge=';
const trialGame = (localGame ?? 'https://play.animyth.gg/') + '?wayhome=1&amp;trial=';
const at = root => root.slice(3) || './';
// A picture's fingerprint goes into its address (rillik.webp?v=1a2b3c4d): the web cache keeps a picture for hours under
// one address, so a repainted legend gets a new one and shows at once. `pic` takes a path inside assets/.
const prints = new Map();
const print = path => {
  if (!prints.has(path)) prints.set(path, existsSync(join(here, 'assets', path)) ? createHash('sha1').update(readFileSync(join(here, 'assets', path))).digest('hex').slice(0, 8) : '');
  return prints.get(path);
};
const pic = path => print(path) ? `${path}?v=${print(path)}` : path;
const thumb = id => pic(`thumbs/${id}.webp`);
// The pages in the top bar: the world, the legends, your hero, the arena and the page for grown-ups.
const pages = [['world', 'World', ''], ['legends', 'Legends', 'legends/'], ['awakener', 'Awakener', 'awakener/'], ['arena', 'Arena', 'arena/'], ['parents', 'Parents', 'parents/']];

const esc = text => String(text ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const words = readFileSync(join(here, 'locale-en.js'), 'utf8');
function ability(id) {
  const row = words.match(new RegExp(`\\n\\s*${id}: \\{([^\\n]*)`))?.[1] ?? '';
  const found = row.match(/name: '((?:[^'\\]|\\.)*)', timing: '((?:[^'\\]|\\.)*)', text: '((?:[^'\\]|\\.)*)'/);
  return found ? { name: found[1].replace(/\\'/g, "'"), timing: found[2], text: found[3].replace(/\\'/g, "'") } : null;
}
// A story recording is named after the legend as the card shows it (Reefling, not revling).
const taleFile = item => String(item.name).toLowerCase().replace(/[^a-z0-9]/g, '');
const oldLine = id => (words.match(new RegExp(`\\n\\s*${id}: \\{ lore: '((?:[^'\\\\]|\\\\.)*)'`))?.[1] ?? '').replace(/\\'/g, "'");

const order = ['ember', 'grove', 'bastion', 'lumen', 'veil', 'tide'];
const realms = {
  ember: { place: 'The Ash Chamber', warden: 'kazrith', about: 'Forges, warm stone and stubborn little flames. Everything here was made by hand and by heat, and nothing stays cold for long.',
    hollow: ['Under the forge sleeps Kazrith, Warden of Ember.', 'Without its fire, the sky sits on the chimneys. A pup waits in the ash.'] },
  grove: { place: 'The Rootway', warden: 'cindervale', about: 'Roots as wide as roads, moss that remembers footsteps, and lanterns hung in trees older than the realm.',
    hollow: ['High in the oldest tree sleeps Cindervale, the last warm glow of the Grove.', 'A letter has lost its address. Who can remember the word for home?'] },
  bastion: { place: 'The High Wall', warden: 'aegisaur', about: 'Blue stone, tall towers and gates that take their job very seriously. The legends here are patient, and they do not move first.',
    hollow: ['Across the great gate lies Aegisaur, who let nothing through for a thousand years.', 'Three polite knocks. It opened. Now it cannot remember how to close.'] },
  lumen: { place: 'The Sun Stair', warden: 'prismane', about: 'Marble steps, gold rails and star domes along the Sun Stair. By day the crystals drink the noon light, and by night the legends of Lumen read the sky.',
    hollow: ['Among the dark crystals kneels Prismane, whose mane once held every colour.', 'The Hollow took them one by one. Under the mane, a striped tail moved.'] },
  veil: { place: 'The Moon Court', warden: 'lunessa', about: 'Moonlight, mist and wisteria over a lake that never ripples. Dreams are kept here, carefully, like pressed flowers.',
    hollow: ['By the still lake sits Lunessa, who counted every sleeping thing.', 'The Hollow asked to be counted too. As she paused, it stole her number.'] },
  tide: { place: 'The Reef Gate', warden: 'bulo', about: 'Coral towers, pearl gates and currents that carry songs between the reefs. The sea here keeps what it is given.',
    hollow: ['A single tree grows on Bulo’s back. Each leaf holds the memory of a place.', 'The Hollow took the street names. One by one the houses slipped away.'] },
};
const rarities = { common: ['Common', '#b9b4a8'], rare: ['Rare', '#6fb4ff'], epic: ['Epic', '#c48bff'], legendary: ['Legendary', '#ffc861'] };
const rank = { legendary: 0, epic: 1, rare: 2, common: 3 };

const stories = {};
for (const realm of order) {
  const file = join(source, 'stories', `${realm}.json`);
  if (existsSync(file)) Object.assign(stories, JSON.parse(readFileSync(file, 'utf8')));
}
Object.assign(stories, wayHome);
// The in-game bond album reads just these short details, even when the site is hosted separately.
const bonds = Object.fromEntries(Object.entries(stories).map(([id, { line, home, loves, secret }]) => [id, { line, home, loves, secret }]));
if (!preview) writeFileSync(join(here, 'assets/story/bonds.json'), JSON.stringify(bonds, null, 2) + '\n');
// Keep the game independent of the site host. No long stories or audio in the opening download.
const crossings = [
  ['cindervale','furnax','The smith draws a little house on the letters. The moth knows where to fly.'],
  ['gatelin','revenor','A button rolls out of the gate. Across the mist, a coil catches it.'],
  ['thalmora','loamy','Thalmora sends one small cloud inland. Two mushrooms tip their caps.'],
  ['glintor','wardstone','A piece of the old gate is still on duty. Look at the dent in Glintor’s armour.'],
  ['lullamoth','solette','A jar of daylight stays open for the fifth line. “You belong here.”'],
  ['skimmit','scoriax','The spark crosses the sea in a ring of ripples. Someone is saving it a place.'],
  ...Object.entries(wayHome).filter(([, story]) => story.crossing)
    .map(([id, { friend, crossing }]) => [id, friend, crossing]),
];
const roads = {};
for (const [a,b,text] of crossings) {
  if (cards[a].faction === cards[b].faction || roads[a] || roads[b]) throw new Error('Bad story crossing ' + a);
  roads[a] = {friend:b,text}; roads[b] = {friend:a,text};
}
const lines = Object.fromEntries(Object.keys(cards).map(id => {
  if (!stories[id]?.line || /[<>]/.test(stories[id].line)) throw new Error('Missing or unsafe card line ' + id);
  if (cards[id].wave === 2 && (!roads[id] || roads[id].friend !== stories[id].friend))
    throw new Error('Missing or mismatched Way Home friendship for ' + id);
  return [id, stories[id].line];
}));
if (!preview) writeFileSync(join(here,'legend-lines.js'), '// Generated by tools/build-site.mjs from the illustrated stories.\nAnimyth.legendLines = ' +
  JSON.stringify(lines,null,2) + ';\nAnimyth.crossings = ' + JSON.stringify(roads,null,2) + ';\n');
const living = id => existsSync(join(here, 'assets', 'living', `${id}-depth.webp`));
const all = Object.entries(cards).map(([id, card], index) => {
  const story = stories[id] ?? {};
  return { id, no: index + 1, name: card.name, realm: card.faction, rarity: card.rarity, cost: card.cost, power: card.power, life: card.life, art: /\.webp$/.test(card.art) && existsSync(join(here, 'assets', card.art)) ? card.art : `${id}.webp`,
    living: living(id), ability: wayHome[id]?.ability ?? ability(id), title: story.title ?? '', line: story.line || oldLine(id) || `A legend of ${factions[card.faction].name}, asleep in its card.`,
    home: story.home ?? '', story: story.story ?? [], loves: story.loves ?? '', fears: story.fears ?? '', secret: story.secret ?? '', friend: cards[story.friend] ? story.friend : '', sound: story.sound ?? '' };
});
const by = Object.fromEntries(all.map(item => [item.id, item]));
const ofRealm = realm => all.filter(item => item.realm === realm).sort((a, b) => rank[a.rarity] - rank[b.rarity] || a.name.localeCompare(b.name));

// ---- Shared pieces ------------------------------------------------------------------------------------------------
// Search engines: the site stays out of search results until INDEX is true; everything else (canonical addresses,
// link previews, structured data, the sitemap) is ready either way, so opening it is one change here.
const INDEX = !preview;
const robots = INDEX ? 'index, follow, max-image-preview:large' : 'noindex';
const head = ({ root, title, about, path, share, ld, extra = '' }) => {
  const url = `${SITE}${path}`, picture = `${SITE}assets/${pic(`share/${share}.jpg`)}`;
  return `<!doctype html>
<html lang="en" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(about)}">
<meta name="robots" content="${robots}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#07090d">
<meta property="og:type" content="website"><meta property="og:site_name" content="Animyth"><meta property="og:locale" content="en_GB">
<meta property="og:url" content="${url}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(about)}">
<meta property="og:image" content="${picture}"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(title)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(about)}"><meta name="twitter:image" content="${picture}">
<link rel="icon" href="${root}assets/brand/icon-128.png"><link rel="apple-touch-icon" href="${root}assets/brand/icon-192.png">
${ld ? `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>\n` : ''}<link rel="preload" href="${root}assets/fonts/cinzel.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${at(root)}living.css?v=${path === 'arena/' ? arenaVersion : V}${path === '' ? '-crossing1' : ''}-bridges1">${extra}
</head>`;
};
// Structured data: who makes the game, and where a page sits.
const maker = { '@type': 'Organization', name: 'Appointed A/S', url: SITE, address: { '@type': 'PostalAddress', addressLocality: 'København', addressCountry: 'DK' } };
const crumbs = (...steps) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Animyth', ''], ...steps].map(([name, path], index) => ({ '@type': 'ListItem', position: index + 1, name, item: `${SITE}${path}` })) });
const bar = (root, here) => `<a class="skip" href="#main">Skip to content</a>
<canvas class="motes" aria-hidden="true"></canvas><div class="glow" aria-hidden="true"></div>
<header class="bar">
  <a class="home" href="${at(root)}" aria-label="Animyth, the world of Kalyra"><img src="${root}assets/brand/emblem.webp" alt="" width="42" height="42"><img class="word" src="${root}assets/brand/wordmark-560.webp" alt="Animyth" height="26"></a>
  <nav aria-label="Pages">
    <div class="pages" id="pages">${pages.map(([id, label, path]) => `<a href="${at(root)}${path}"${here === id ? ' aria-current="page"' : ''}>${label}</a>`).join('')}</div>
    <button type="button" class="menu" aria-expanded="false" aria-controls="pages" aria-label="Menu"><i aria-hidden="true"></i></button>
    <button type="button" class="sound" aria-pressed="false" aria-label="Sound"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor"/><path class="waves" d="M15 9a4.200 4.200 0 010 6M17.500 6.500a7.800 7.800 0 010 11" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round"/><path class="mute" d="M15.500 9.500l5 5M20.500 9.500l-5 5" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round"/></svg></button>
    <a class="play needs-play" href="${PLAY}">Play</a>
  </nav>
</header>`;
const foot = (root, version = V, { showTerms = false } = {}) => `<footer>
  <img src="${root}assets/brand/emblem.webp" alt="" width="56" height="56" loading="lazy">
  <nav aria-label="More"><a href="${at(root)}">The world</a><a href="${at(root)}legends/">All legends</a><a href="${at(root)}parents/">For parents</a>${showTerms ? `<a href="${at(root)}terms/">Terms &amp; Conditions</a>` : ''}<a href="${at(root)}privacy/">Privacy</a><a class="needs-play" href="${PLAY}">Play</a></nav>
  <p>Animyth · Every legend wakes.</p>
  <p class="imprint">Animyth is made by Appointed A/S · CVR 37496510 · Thorsgade 59, 2. sal, 2200 København N, Denmark · <a href="mailto:info@appointed.dk">info@appointed.dk</a> · <a href="tel:+4571743242">+45 71 74 32 42</a></p>
</footer>
<script src="${at(root)}living.js?v=${version}-play1" data-root="${root}"></script>
</body>
</html>`;
const gem = item => `<i class="gem" style="--rarity:${rarities[item.rarity][1]}" aria-hidden="true"></i>`;
const tile = (root, item, lazy = true) => `<a class="tile" href="${at(root)}legends/${item.id}/" data-id="${item.id}"${wayHome[item.id] ? ' data-wayhome="1"' : ''} data-realm="${item.realm}" data-rarity="${item.rarity}" data-name="${esc(item.name.toLowerCase())}" style="--hue:${factions[item.realm].color};--rarity:${rarities[item.rarity][1]}">
  <img src="${root}assets/${thumb(item.id)}" alt="" width="420" height="525"${lazy ? ' loading="lazy" decoding="async"' : ''}>${gem(item)}<span class="tile-name">${esc(item.name)}</span>${item.title ? `<span class="tile-title">${esc(item.title)}</span>` : ''}</a>`;
// A living portrait: a canvas that gives the painting depth and lets it blink; the picture itself is what shows without scripts.
const portrait = (root, item, cls = '', lazy = false) => `<div class="alive ${cls}" data-art="${root}assets/${pic(item.art)}"${item.living ? ` data-depth="${root}assets/${pic(`living/${item.id}-depth.webp`)}" data-blink="${root}assets/${pic(`living/${item.id}-blink.webp`)}"` : ''}><img src="${root}assets/${pic(item.art)}" alt="${esc(item.name)}, a legend of ${factions[item.realm].name}" width="660" height="990"${lazy ? ' loading="lazy" decoding="async"' : ''}><i class="sheen" aria-hidden="true"></i></div>`;

// ---- The home page ------------------------------------------------------------------------------------------------
const awakeners = ['beige-short-copper-ember-ombi', 'ebony-braids-black-grove-mossum', 'beige-long-silver-veil-rillik', 'brown-puffs-black-ember-ombi', 'brown-scarf-black-lumen-rillik', 'ebony-bun-silver-bastion-rillik']
  .filter(name => existsSync(join(here, 'assets', 'awakener', 'ready', `${name}.webp`)));
// Public edits follow one complete, spoiler-marked route. Player progress belongs
// to the game and is never read, written or required by the film library.
const chapterFilms = [
  ['kalyra','Prologue','The Third Tap','3:21','Two taps mean “Are you there?” When the bridge breaks, how can Forgepup answer his friend?'],
  ['ember','Ember','One Warm Breath','2:24','The bridge is gone. Can Forgepup get the last coal across before the wind blows it out?'],
  ['grove','Grove','The Hundred and First Door','2:28','A letter from Ember has a drawing of a house where the address should be.'],
  ['bastion','Bastion','A Willing Gate','2:26','Aegisaur remembers opening the Great Gate. What came next?'],
  ['lumen','Lumen','The First Stripe','2:26','Prismane stands perfectly still. A striped tail flicks beneath the silver mane.'],
  ['veil','Veil','Through the Mist','2:35','Two taps on a lantern used to bring a third. Can Ombi find the missing voice?'],
  ['tide','Tide','A Place to Land','2:33','Every leaf Bulo loses is a place forgotten. Who is the second bowl of soup for?'],
  ['haven','Finale','The Seventh Light','2:37','Six boats answer the bell. Kes stays on the shore with her lantern.'],
];
// Rounded running times, in story order from Bastion through Haven.
const homeFilmSeconds = [118,126,118,118,113,132,145];
const homeFilms = [
  ['bastion','One boot too many','Gatelin opens a little door. Beside a spoon and a glove sits a very familiar boot.'],
  ['ember','A coal in the hem','Can the heat of a single coal soften a knot as hard as stone?'],
  ['grove','Indoor weather','Not a drop of rain has fallen in the forest. Why does Tovo need a cup beside his bed?'],
  ['lumen','An address in pinholes','Hold the boot up to the light. Can you see what the needle wrote?'],
  ['veil','A button worth keeping','Revenor has kept a silver button warm for years. Will he let Kes borrow it?'],
  ['tide','The light at the quay','Someone is waiting at the harbour with a little toolbox.'],
  ['haven','A little room','Two knocks at a tiny door. Tovo has one question for his visitor.'],
].map(([key,title,blurb],i)=>{
  const seconds=homeFilmSeconds[i];
  const duration=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
  return ['home-'+key, key==='haven'?'Finale':factions[key].name, title, duration, blurb];
});
function filmLibrary(root) {
  const film = root+'assets/film/';
  const [,,title,duration,blurb] = chapterFilms[0];
  const cards = list => list.map(([key,realm,name,length,copy],i)=>{
    const home = list===homeFilms, version=home?'home1':'seven2';
    const poster = key==='kalyra' ? film+'third-tap/poster.webp' : film+'chapters/'+key+'.jpg?v='+version;
    const thumb = key==='kalyra' ? poster : film+'chapters/'+key+'-tile.jpg?v='+version;
    const number = home ? i+1 : i;
    const label = number && number<7 ? 'Chapter '+number+' · '+realm : realm;
    return `<button type="button" class="reel" data-reel="${key}" data-label="${label}" data-copy="${esc(copy)}" data-still="${poster}" aria-pressed="${i===0}" aria-controls="kalyra-screen" style="--tint:${factions[key.replace(/^home-/,'')]?.color||'#efc77d'}">
        <img alt="" src="${thumb}" width="360" height="180" loading="lazy" decoding="async">
        <span class="reel-copy"><small>${number && number<7 ? '0'+number+' · ' : ''}${realm}</small><strong>${esc(name)}</strong></span>
        <span class="reel-time">${length}</span>
      </button>`;
  }).join('\n      ');
  return `<section class="story seasons" id="film" aria-labelledby="story-title">
  <div class="wrap">
    <div class="head rise">
      ${wayHomeEnabled ? `<h2 id="story-title">The films of Kalyra</h2>
      <div class="film-series" role="group" aria-label="Choose a story">
        <button type="button" data-film-series="lights" aria-pressed="true" aria-controls="film-choices">The Seven Lights</button>
        <button type="button" data-film-series="home" aria-pressed="false" aria-controls="film-choices">The Way Home</button>
      </div>
      <p class="film-after" hidden>Seven more films follow Tovo’s journey after Haven. Watch The Seven Lights first to avoid spoilers.</p>` :
      '<p class="eyebrow">The films of Kalyra</p><h2 id="story-title">The Seven Lights</h2>'}
      <p class="film-before">Choose who walks beside Kes. Your friend changes the films in Ember, Veil and the finale.</p>
    </div>
    <div class="film-friends" role="group" aria-label="Choose your first friend for the films">
      ${['ombi','mossum','rillik'].map(id=>`<button type="button" data-film-friend="${id}" aria-pressed="${id==='ombi'}">
        <img src="${root}assets/${thumb(id)}" alt="" width="56" height="56" loading="lazy" decoding="async">
        <span>${by[id].name}</span></button>`).join('\n      ')}
    </div>
    <div class="screening rise">
      <div class="feature">
        <figure class="cinema" id="kalyra-screen">
          <video class="story-film" playsinline preload="none" aria-labelledby="film-name" poster="${film}third-tap/poster.webp" data-mp4="${film}third-tap/kalyra.mp4" data-mp4-small="${film}third-tap/kalyra-small.mp4"><track kind="subtitles" srclang="en" label="English" src="${film}third-tap/kalyra.vtt"></video>
          <button type="button" class="cinema-play" aria-label="Play The Third Tap"><i aria-hidden="true"></i><span>Play the film<small>${duration} · sound on</small></span></button>
        </figure>
        <div class="film-bar">
          <span class="reel-label">Prologue</span>
          <button class="film-cc" type="button" aria-pressed="false" aria-label="English subtitles" title="English subtitles">CC</button>
          <button class="film-next" type="button">Next film <span aria-hidden="true">→</span></button>
        </div>
        <div class="film-description" aria-live="polite"><h3 id="film-name">${title}</h3><p>${blurb}</p></div>
        <button type="button" class="friend-cue" hidden><span aria-hidden="true">▶</span> <span></span></button>
        <p class="film-status" role="status" hidden></p>
      </div>
      <div class="reels" id="film-choices" role="group" aria-label="Choose a film">
      ${cards(chapterFilms)}
      </div>
      ${wayHomeEnabled ? `<template id="home-reels">${cards(homeFilms)}</template>` : ''}
    </div>
  </div>
</section>`;
}


// Resolve the same one-turn positions as the loan games. The public page
// only needs the illustrated results and the buttons to switch between them.
function tactics(root) {
  const require = createRequire(import.meta.url);
  for (const name of ['battle', 'wayhome', 'wayhome-chapters']) require(join(here, name + '.js'));
  const { battle, homeChapters } = globalThis.Animyth;
  const picture = id => `<img src="${root}assets/${thumb(id)}" alt="" width="420" height="525" loading="lazy" decoding="async">`;
  const row = (label, id, note, badge = '') =>
    `<div class="tactic-slot"><small>${label}</small><div>${picture(id)}${badge}</div><b>${cards[id].name}</b>${note}</div>`;
  function outcome(trial, plays, choice, counter = false) {
    const { state, foe } = homeChapters.exercise(trial);
    if (counter) {
      state.sides[1].hand.push('cindrel');
      foe.plays.push({ id: 'cindrel', lane: 1 });
    }
    const { lanes, scored } = battle.resolveRound(state, [{ plays }, foe]).state.history.at(-1);
    const power = lane => lanes[lane].totals.join(' – ');
    let rows, reason;
    if (trial === 4) {
      rows = ['West', 'Middle', 'East'].map((label, lane) => {
        const n = plays.findIndex(p => p.lane === lane);
        const rival = cards[foe.plays.find(p => p.lane === lane).id];
        return row(label, plays[n].id, `<span>vs ${rival.name}</span><strong>${power(lane)}</strong>`,
          `<em><span class="sr">Reveal </span>${n + 1}</em>`);
      }).join('');
      reason = choice === 'scoriax'
        ? 'Scoriax wounds Reefling. Pyrrit spots the hit next door and gains 2 Power. Mirrow copies the bonus. Scoriax falls, but both friends hold their bridges with one Health left.'
        : 'Mirrow finds no bonus to copy. Pyrrit sees no damage yet. Scoriax bites too late, so you lose the west and tie the other two bridges.';
    } else {
      const front = choice === 'cover';
      const stats = id => {
        const ally = state.sides[0].board[1].find(unit => unit.id === id);
        return `<span>${ally ? battle.power(ally, state.sides[1].board[1]) : cards[id].power} Power<br>${ally?.life ?? cards[id].life} Health</span>`;
      };
      const rear = front ? 'mossum' : 'skifer', lead = front ? 'skifer' : 'mossum';
      rows = row('Your rear', rear, stats(rear)) + row('Your front', lead, stats(lead)) +
        row('Rival', 'pearlback', stats('pearlback'), counter ? `<i>${picture('cindrel')}<span class="sr">with Cindrel</span></i>` : '');
      reason = counter ? 'Cindrel strikes first and adds 2 Power from the rear. ' : '';
      reason += front
        ? `Shaleback survives with ${counter ? 1 : 2} Health. Mossum keeps all 4 Power behind the shell.`
        : 'Pearlback hits Mossum for 4. Mossum falls, leaving Shaleback alone.';
      reason += ` The bridge ends ${power(1)} in Power.`;
    }
    return `<div data-outcome="${choice}" data-counter="${counter}"${choice === 'mirrow' || choice === 'cover' || counter ? ' hidden' : ''}>
      <div class="tactic-board">${rows}</div>
      <p class="tactic-key">${trial === 4 ? 'Power after the clash · You vs rival' : 'Before the clash' + (counter ? ' · Cindrel backs Pearlback' : '')}</p>
      <p class="tactic-score"><span>You</span> <b>${scored.join(' – ')}</b> <span>Rival</span> <small>Round points</small></p>
      <p class="tactic-why">${reason}</p>
    </div>`;
  }
  const order = ['scoriax', 'pyrrit', 'mirrow'].map((id, lane) => ({ id, lane }));
  const tryIt = (trial, label) => `<a class="play needs-play" href="${trialGame}${trial}">${label}</a>`;
  return `
<section class="tactics" id="tactics" aria-labelledby="tactics-title">
  <div class="head"><p class="eyebrow">The Way Home</p><h2 id="tactics-title">Two turns to try</h2>
    <p>Change one decision and follow the points. Then play the round with borrowed cards. No account needed.</p>
  </div>
  <div class="tactic-pair">
    <article id="chain" class="tactic" aria-labelledby="chain-title">
      <p class="eyebrow">Round 6 · 5 of 7 Energy</p><h3 id="chain-title">Who goes first?</h3>
      <p>Each bridge is worth three points. Keep the cards in place and switch the reveal order.</p>
      <div class="tactic-choices" role="group" aria-label="Reveal order">
        <button type="button" aria-pressed="true" data-choice="scoriax">Scoriax first</button>
        <button type="button" aria-pressed="false" data-choice="mirrow">Mirrow first</button>
      </div>
      <div aria-live="polite" aria-atomic="true">
        ${outcome(4, order, 'scoriax')}
        ${outcome(4, [...order].reverse(), 'mirrow')}
      </div>
      ${tryIt(4, 'Play the chain')}
    </article>
    <article id="footprint" class="tactic" aria-labelledby="footprint-title">
      <p class="eyebrow">Round 3 · Middle bridge</p><h3 id="footprint-title">Who takes the hit?</h3>
      <p>Ombi fell last round. Can Shaleback take that footprint in front of Mossum?</p>
      <div class="tactic-choices" role="group" aria-label="Shaleback’s position">
        <button type="button" aria-pressed="true" data-choice="behind">Play behind</button>
        <button type="button" aria-pressed="false" data-choice="cover">Protect Mossum</button>
      </div>
      <div aria-live="polite" aria-atomic="true">
        ${[false, true].map(counter => outcome(0, [{ id: 'skifer', lane: 1 }], 'behind', counter) +
          outcome(0, [{ id: 'skifer', lane: 1, cover: true }], 'cover', counter)).join('')}
      </div>
      <button type="button" data-add-cindrel aria-pressed="false">Rival plays Cindrel</button>
      ${tryIt(0, 'Play the footprint')}
    </article>
  </div>
</section>`;
}

function home() {
  const root = '../';
  const realmBlock = (realm, index) => {
    const data = realms[realm], hue = factions[realm].color, warden = by[data.warden], list = ofRealm(realm);
    return `<section class="realm" id="${realm}" data-realm="${realm}" style="--hue:${hue}">
  <div class="realm-back" data-back="${root}assets/story/${realm}.webp"></div>
  <div class="wrap realm-in${index % 2 ? ' flip' : ''}">
    <a class="realm-warden rise" href="legends/${warden.id}/" aria-label="${esc(warden.name)}, Warden of ${factions[realm].name}">${portrait(root, warden, '', true)}<span class="plate"><b>${esc(warden.name)}</b>Warden of ${factions[realm].name}</span></a>
    <div class="realm-words">
      <p class="eyebrow rise">Realm ${index + 1} of 6 · ${esc(data.place)}</p>
      <h2 class="rise">${factions[realm].name}</h2>
      <p class="rise">${esc(data.about)}</p>
      <blockquote class="hollow rise"><span>${esc(data.hollow[0])}</span><span>${esc(data.hollow[1])}</span></blockquote>
      <div class="realm-row rise">${list.filter(item => item.id !== warden.id).slice(0, 6).map(item => `<a href="legends/${item.id}/" title="${esc(item.name)}" style="--rarity:${rarities[item.rarity][1]}"><img src="${root}assets/${thumb(item.id)}" alt="${esc(item.name)}" width="84" height="105" loading="lazy" decoding="async"></a>`).join('')}</div>
      <a class="ghost rise" href="legends/?realm=${realm}">Meet all ${list.length} legends of ${factions[realm].name}</a>
    </div>
  </div>
</section>`;
  };
  const handIds = ['kazrith', 'calderon', 'lunessa'].filter(id => by[id]);
  const castIds = all.filter(item => item.rarity === 'legendary' || item.rarity === 'epic').sort((x, y) => rank[x.rarity] - rank[y.rarity] || x.no - y.no).slice(0, 12).map(item => item.id);
  const sleepers = ['ombi', 'mossum', 'rillik', 'plumm', 'tuffel', 'olumo', 'kazrith', 'lunessa', 'aegisaur', 'bulo', 'cindrel', 'pipple', 'vexara', 'agerly', 'brontik', 'yggrum'].filter(id => by[id]);
  return `${head({ root, extra:'<link rel="stylesheet" href="./chapter-films.css?v=4">', title: `Animyth · Collect ${all.length} legends, battle in 3D`, about: `A free card battle game in your browser. Collect ${all.length} legends, play a card and watch your legend leap out of it to battle across three bridges. Nothing to install, nothing to buy.`, path: '', share: 'home', ld: [{ '@context': 'https://schema.org', '@type': 'VideoGame', name: 'Animyth', url: SITE, image: `${SITE}assets/share/home.jpg`, description: `A free collectible card battle game in the browser: collect ${all.length} legends and watch them leap out of their cards to battle in 3D.`, genre: ['Collectible card game', 'Strategy'], gamePlatform: ['Web browser', 'Phone', 'Tablet', 'Computer'], applicationCategory: 'Game', operatingSystem: 'Any', inLanguage: 'en', isAccessibleForFree: true, offers: { '@type': 'Offer', price: 0, priceCurrency: 'EUR' }, publisher: maker, author: maker }, { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Animyth', url: `${SITE}site/` }, { '@context': 'https://schema.org', '@type': 'VideoObject', name: 'The Third Tap', description: 'The bridge is gone. Can a little iron puppy send a message across the gap? The prologue to The Seven Lights.', thumbnailUrl: `${SITE}assets/film/third-tap/poster.webp`, uploadDate: '2026-12-13', duration: 'PT3M21S', contentUrl: `${SITE}assets/film/third-tap/kalyra.mp4`, inLanguage: 'en', isFamilyFriendly: true, publisher: maker }] })}
<body class="page-home">${bar(root, 'world')}
<main id="main">
<section class="hero">
  <video class="hero-film" muted loop playsinline preload="none" poster="${root}assets/intro/film/whole-wide.webp" data-wide="${root}assets/intro/film/whole-wide.mp4" data-tall="${root}assets/intro/film/whole-tall.mp4" data-poster-tall="${root}assets/intro/film/whole-tall.webp"></video>
  <div class="hero-in">
    <img class="mark" src="${root}assets/brand/wordmark-560.webp" srcset="${root}assets/brand/wordmark-560.webp 560w, ${root}assets/brand/wordmark.webp 1400w" sizes="min(760px, 88vw)" alt="Animyth" width="1400" height="394" fetchpriority="high">
    <h1>Every legend wakes</h1>
    <p class="lede">Collect ${all.length} legends. Play a card, and watch your legend leap out of it to battle.</p>
    <div class="actions"><a class="play big needs-play" href="${PLAY}">Play free</a><a class="ghost watch" href="#film" data-watch><i aria-hidden="true"></i>Watch the films</a></div>
    <p class="note">Free in your browser. No in-game purchases. <a class="battle-link" href="#battle">See real gameplay ↓</a></p>
    <div class="hero-hand" aria-hidden="true">${handIds.map((id, index) => `<a class="hand-card" href="legends/${id}/" tabindex="-1" style="--i:${index - 1};--rarity:${rarities[by[id].rarity][1]}"><img src="${root}assets/${thumb(id)}" alt="" width="420" height="525" decoding="async"></a>`).join('')}</div>
  </div>
</section>

<section class="battle" id="battle">
  <div class="wrap">
    <div class="head rise"><p class="eyebrow">How a battle goes</p><h2>Three bridges. One brave idea.</h2><p>Easy to learn in one match. Hard to master.${wayHomeEnabled ? ' <a href="#tactics">Try two tactics ↓</a>' : ''}</p></div>
    <figure class="board rise">
      <div class="game-screen">
        <picture><source media="(max-aspect-ratio: 20/23)" srcset="${root}assets/gameplay/battle-tall.webp?v=ash4" width="1080" height="1920"><img src="${root}assets/gameplay/battle-wide.webp?v=ash4" alt="Kazrith and Aegisaur face each other on Ashbridge in the Ash Chamber." width="1920" height="1080" loading="lazy" decoding="async"></picture>
        <video class="play-film" muted loop playsinline preload="none" aria-label="Kazrith defends Ashbridge with two hearts left and Riverfinder takes the lead, six to four." data-wide="${root}assets/gameplay/battle-wide.mp4?v=ash4" data-tall="${root}assets/gameplay/battle-tall.mp4?v=ash4"></video>
      </div>
      <figcaption>
        <span>Real gameplay</span>
        <div class="game-controls" hidden>
          <button type="button" data-toggle-film aria-label="Play gameplay"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4L20 12 7 20Z"/><path d="M7 5V19M17 5V19" stroke-width="4"/></svg></button>
          <button type="button" data-toggle-audio aria-label="Unmute gameplay"><svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="3,9 7,9 12,5 12,19 7,15 3,15"/><path d="M16 10L21 15M21 10L16 15"/><path d="M16 9Q19 12 16 15M19 6Q25 12 19 18"/></svg></button>
          <button type="button" data-expand-film hidden aria-label="Full screen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10V4H10 M14 4H20V10 M20 14V20H14 M10 20H4V14"/></svg></button>
        </div>
      </figcaption>
    </figure>
    <aside class="wave-call rise" aria-labelledby="wave-title">
      <img src="${root}assets/thumbs/bulo.webp" width="420" height="525" alt="Bulo, Warden of Tide" loading="lazy" decoding="async">
      <div><p class="eyebrow">One turn left · No sign-up</p><h3 id="wave-title">Where would you play Bulo?</h3>
        <p>It’s tied at 2–2. One wave could clear the middle, but where will the other legend land?</p></div>
      <div class="wave-links"><a class="play needs-play" href="${challenge}wave-1">Try the wave</a><a class="ghost needs-play" href="${challenge}wave-2">Try a new rival</a></div>
    </aside>
    <div class="steps">
      <div class="step rise" style="--i:0"><b>1</b><h3>Play a card</h3><p>Each round brings a little more Energy. Spend it to send a legend to one of the three bridges.</p></div>
      <div class="step rise" style="--i:1"><b>2</b><h3>Watch it step out</h3><p>Your legend leaves its card, in full 3D, and meets whoever stands across from it.</p></div>
      <div class="step rise" style="--i:2"><b>3</b><h3>Hold the bridge</h3><p>The side with the most Power on a bridge scores it. Later rounds count for more, so a comeback is always possible.</p></div>
    </div>
${wayHomeEnabled ? tactics(root) : ''}
  </div>
</section>

${filmLibrary(root)}

<section class="wake" id="wake">
  <div class="wrap wake-in">
    <div class="head rise"><p class="eyebrow">You are the Awakener</p><h2>Hold a card. Believe in it.</h2><p>Every card holds a sleeping legend. Press and hold the card, and see who has been waiting for you.</p></div>
    <div class="wake-table">
      <button type="button" class="sleeper" aria-label="Press and hold to wake a legend" data-ids="${sleepers.join(',')}" data-stamps='${JSON.stringify(Object.fromEntries(sleepers.map(id => [id, print(`thumbs/${id}.webp`)])))}'>
        <span class="sleeper-turn">
          <span class="sleeper-back"><img src="${root}assets/brand/emblem.webp" alt="" width="120" height="120"><i class="ring"></i></span>
          <span class="sleeper-face"><img alt="" width="420" height="525"></span>
        </span>
        <i class="burst"></i>
      </button>
      <div class="woken" aria-live="polite" hidden><p class="eyebrow"></p><h3></h3><p class="woken-line"></p><div class="actions"><a class="play" href="#">Read its story</a><button type="button" class="ghost again">Wake another</button></div></div>
      <p class="wake-hint">Press and hold</p>
    </div>
  </div>
</section>

<section class="cast" id="legends">
  <div class="wrap">
    <div class="head rise"><p class="eyebrow">${all.length} legends, six realms</p><h2>Who will you wake first?</h2></div>
    <div class="cast-row rise">${castIds.map(id => tile(root, by[id])).join('\n')}</div>
    <div class="closing rise"><a class="ghost" href="legends/">Meet all ${all.length} legends</a>${wayHomeEnabled ? `<a class="ghost" href="legends/?wayhome=1">The Way Home · ${newCount} new legends</a>` : ''}</div>
  </div>
</section>

<section class="tease" id="awakener">
  <div class="wrap tease-in">
    <a class="tease-card rise" href="awakener/#studio" style="--hue:#c4a0e3">
      <div class="tease-art"><img src="${root}assets/awakener/ready/${awakeners[0]}.webp" alt="" width="660" height="990" loading="lazy" decoding="async"></div>
      <div class="tease-words"><p class="eyebrow">Your hero</p><h2>Your wardrobe</h2><p>Pick one of 18 Awakeners and watch them come alive in 3D. Try on a cloak and match a brooch with a legend. All ${all.length} legends can remember their battles with you.</p><span class="ghost">Try the wardrobe</span></div>
    </a>
    <a class="tease-card rise" href="arena/" style="--hue:#7fd0ff">
      <div class="tease-art arena-art"><img src="${root}assets/awakener/ready/${growHeroes[0]}-o-wavecrest.webp" alt="" width="640" height="960" loading="lazy" decoding="async"></div>
      <div class="tease-words"><p class="eyebrow">The Arena</p><h2>Climb the leagues</h2><p>Play a ranked match, test your deck against a friend or team up to face a Warden together.</p><span class="ghost">Open the Arena</span></div>
    </a>
  </div>
</section>



<div class="realms-head wrap"><div class="head rise"><p class="eyebrow">Six realms</p><h2>A world in six pieces</h2><p>A card keeps a memory safe. Awaken it for strength in battle. Win the Warden battle to give a realm back what it lost.</p></div>
  <nav class="realm-jump rise" aria-label="Realms">${order.map(realm => `<a href="#${realm}" style="--hue:${factions[realm].color}">${factions[realm].name}</a>`).join('')}</nav></div>
<div class="realms">${order.map(realmBlock).join('\n')}</div>
<p class="realms-swipe" aria-hidden="true">Swipe for the next realm</p>

<section class="promise" id="promise">
  <div class="wrap">
    <div class="head rise"><p class="eyebrow">Made for families</p><h2>What we promise</h2></div>
    <div class="vows">
      <div class="vow rise" style="--i:0"><h3>Earned, never bought</h3><p>Card packs come from playing. There is nothing to buy in the game.</p></div>
      <div class="vow rise" style="--i:1"><h3>No chat</h3><p>Players can send eight fixed emotes during live battles. You can turn off emotes or live play in the Arena.</p></div>
      <div class="vow rise" style="--i:2"><h3>No account</h3><p>No sign-up and no name. The game never asks your child for an e-mail. Progress is saved in the browser on your own device.</p></div>
      <div class="vow rise" style="--i:3"><h3>No pressure to return</h3><p>Missing a day costs nothing. There are no streaks to lose and nothing is ever taken away.</p></div>
    </div>
    <div class="closing rise"><a class="play big needs-play" href="${PLAY}">Play free</a><a href="parents/">Read more on the page for parents</a></div>
  </div>
</section>
</main>
${foot(root, V + '-arena3-home-films1', { showTerms: true })}`;
}

// ---- Your Awakener: the hero, the looks, the Call, the Forge and the outfit leagues ------------------------------------
function awakenerPage() {
  const catalogue={cards:Object.fromEntries(all.map(({id,name,art,realm})=>[id,{name,art,faction:realm}])),forge,factions,outfits};

  const root = '../../';
  return `${head({ root, title: 'Your Awakener · Animyth', extra:`<link rel="stylesheet" href="${at(root)}studio.css?v=7">`, about: 'Your hero in Animyth: choose your look and realm, win outfits, learn a Call and forge an artifact that is yours alone. Nothing can be bought.', path: 'awakener/', share: 'awakener', ld: crumbs(['Awakener', 'awakener/']) })}
<body class="page-awakener">${bar(root, 'awakener')}
<main id="main">
<section class="page-head"><div class="wrap">
  <p class="eyebrow">Your hero</p><h1>The Awakener</h1><p class="lede">Every card holds a sleeping legend, and you are the one who wakes them. Here is everything your hero can become. All of it is earned by playing.</p>
  <nav class="jump" aria-label="On this page"><a href="#studio">Wardrobe</a><a href="#you">Your look</a><a href="#grow">Outfits</a><a href="#call">Your Call</a><a href="#forge">The Forge</a><a href="#leagues">Leagues</a></nav>
</div></section>
<section id="studio">
  <div class="wrap ks-pitch">
    <div><p class="eyebrow">Wardrobe · ${all.length} legends</p><h2>Wear a memory together</h2>
      <p>Pick any of the 18 Awakeners. Each stands in 3D in the outfit of their own realm and breathes and moves like the legends in battle. Tap a medal to change the cape, bracers, belt or boots: Steel, Leaf Cloak or Shield. Choose Greet for a bow when motion is on, or Inspect for a close look. Drag to turn, or tap Front to start over. Other outfits use painted portraits.</p>
      <p>Picture Forgepup holding the bridge with one last point of Health. Pin a silver moon to its card and pick a matching brooch for your Awakener.</p>
      <p>Each legend remembers its first battle with you. Choose a greeting after three battles, uncover more designs at six and pin a favourite memory at ten. Wins and losses both count.</p>
      <button class="ks-open" type="button" data-try-studio>Try the wardrobe</button>
    </div>
    <div class="ks-sample" aria-hidden="true"><img src="${root}assets/awakener/ready/tan-curly-chestnut-grove-mossum-o-dragonscale.webp" alt=""><span class="ks-gem" style="--jewel:#c5b6ff">☾</span><img src="${root}assets/${pic(by.forgepup.art)}" alt=""></div>
  </div>
</section>
<script type="application/json" id="studio-catalogue">${JSON.stringify(catalogue).replace(/</g,'\\u003c')}</script>
<script defer src="${at(root)}studio.js?v=14"></script>
<section class="you" id="you">
  <div class="wrap you-in">
    <div class="you-stage rise">
      <div class="alive you-portrait" data-set='${JSON.stringify(awakeners.map(name => ({ art: `${root}assets/awakener/ready/${name}.webp`, depth: `${root}assets/awakener/ready/${name}-depth.webp`, blink: `${root}assets/awakener/ready/${name}-blink.webp` })))}'><img src="${root}assets/awakener/ready/${awakeners[0]}.webp" alt="An Awakener with a companion legend" width="660" height="990"></div>
      <div class="you-dots" role="group" aria-label="See another Awakener">${awakeners.map((_, index) => `<button type="button" aria-label="Awakener ${index + 1}" aria-pressed="${index === 0}"></button>`).join('')}</div>
    </div>
    <div class="you-words">
      <p class="eyebrow rise">The Awakener</p><h2 class="rise">This one is you</h2>
      <p class="rise">You choose how your Awakener looks, which realm you come from and which small legend walks beside you. No two are the same.</p>
      <ul class="gifts">
        <li class="rise" style="--i:0"><b>Dawn gift</b><span>How you begin. A spark of extra energy, a keener eye, a bolder first step.</span></li>
        <li class="rise" style="--i:1"><b>Heart gift</b><span>Who you are all match long. A mender, a vanguard, kin of your realm.</span></li>
        <li class="rise" style="--i:2"><b>Dusk gift</b><span>What you do when it matters most. A last rally, a last stand, a crown.</span></li>
      </ul>
      <p class="rise small">Three gifts, five choices each. That is 125 ways to play before you have picked a single card.</p>
    </div>
  </div>
</section>

<section class="grow" id="grow">
  <div class="wrap">
    <div class="head rise"><p class="eyebrow">Your hero grows with you</p><h2>See who you can become</h2><p>Every battle you play makes your Awakener more your own. Tap to try it all, right here.</p></div>
    <div class="grow-hero">
      <div class="grow-stage rise">
        <div class="grow-frame" data-rarity="start"><img class="grow-art" src="${root}assets/awakener/ready/${growHeroes[0]}.webp" alt="An Awakener, as they look in the chosen outfit" width="640" height="960"><img class="grow-art next" alt="" aria-hidden="true" width="640" height="960"><i class="grow-flash" aria-hidden="true"></i></div>
        <div class="you-dots grow-who" role="group" aria-label="See it on another Awakener">${growHeroes.map((name, index) => `<button type="button" data-hero="${name}" aria-label="Awakener ${index + 1}" aria-pressed="${index === 0}"></button>`).join('')}</div>
      </div>
      <div class="grow-words">
        <p class="grow-tier rise" aria-live="polite">Where you begin</p><h3 class="grow-name rise">You, today</h3><p class="grow-how rise">This is your Awakener on day one, in the clothes of the realm you come from.</p>
        <div class="grow-looks rise" role="group" aria-label="Choose a look">
          <button type="button" data-look="" data-rarity="start" aria-pressed="true"><b>Today</b><small>Start</small></button>
          <button type="button" data-look="awake" data-rarity="awake" data-how="Win two battles and you learn the Call. When you use it in a match, your hero rises in this shining form."><b>Awakened</b><small>The Call</small></button>
          ${Object.entries(outfits).map(([id, item]) => `<button type="button" data-look="o-${id}" data-realm="${item.realm ?? ''}" data-rarity="${item.rarity}" data-how="${item.chapter ? (item.chapter > 1 ? `Chapter ${item.chapter} of the rival matches brings it.` : 'Win it in rival matches: three matches in a week earn one piece, and three pieces make the outfit.') : item.league ? `Reach the ${leagues.find(step => step.id === item.league).name}, or find it very rarely in a pack you earned.` : `Heal the realm of ${factions[item.realm].name}, or find it in a pack you earned.`}"><b>${item.name}</b><small>${item.rarity}</small></button>`).join('')}
        </div>
        <p class="rise small">The rarer the outfit, the wilder it looks. Outfits never make you stronger, and nothing here can be bought.</p>
      </div>
    </div>
    <div class="grow-pair">
      <div class="grow-card rise" id="call">
        <p class="eyebrow">Once a match</p><h3>Your Call</h3>
        <div class="grow-calls" role="group" aria-label="The four Calls">${Object.entries(calls).map(([id, item], index) => `<button type="button" data-call="${id}" data-text="${item.text}" aria-pressed="${index === 0}"><img src="${root}assets/awakener/calls/${id}.webp" alt="" width="160" height="160" loading="lazy"><b>${item.name}</b></button>`).join('')}</div>
        <p class="grow-call-text" aria-live="polite">${Object.values(calls)[0].text}</p>
      </div>
      <div class="grow-card grow-forge rise" id="forge">
        <p class="eyebrow">Yours alone</p><h3>The Forge</h3>
        <div class="forge-try">
          <div class="forge-try-art"><img src="${root}assets/awakener/forge/gold-owl-ember.webp" alt="The artifact you are forging" width="320" height="320" loading="lazy"><strong>Emberheart</strong><span>Gold owl of Ember</span></div>
          <div class="forge-try-wheels">
            ${[['material', 'Made of', Object.entries(forge.materials)], ['shape', 'Shape', Object.entries(forge.shapes)], ['realm', 'Realm', forge.realms.map(id => [id, factions[id].name])]].map(([key, label, options]) => `<div class="forge-try-row" role="group" aria-label="${label}" data-key="${key}"><em>${label}</em>${options.map(([id, text], index) => `<button type="button" data-pick="${id}" data-text="${text}" aria-pressed="${index === 0}">${text}</button>`).join('')}</div>`).join('')}
          </div>
        </div>
        <p class="small">Three wheels, 480 artifacts. Wake your first Warden and the Forge opens. Your Call shines from the one you make.</p>
      </div>
    </div>
    <div class="grow-leagues rise" id="leagues">
      <p class="eyebrow">Climb at your own pace</p><h3>Five leagues</h3>
      <ol>${leagues.map((step, index) => `<li data-league="${step.id}" style="--i:${index}"><i aria-hidden="true"></i><b>${step.name.replace(' League', '')}</b><span>${step.wins ? `${step.wins} wins` : 'Everyone starts here'}</span>${Object.values(outfits).find(item => item.league === step.id) ? `<small>${Object.values(outfits).find(item => item.league === step.id).name} outfit</small>` : ''}</li>`).join('')}</ol>
      <p class="small">You never lose a league you have reached, and there is nothing to do every day. Play when you want to.</p>
    </div>
    <div class="closing rise"><a class="play big needs-play" href="${PLAY}">Make my Awakener</a></div>
  </div>
</section>

</main>
${foot(root)}`;
}

// ---- The Arena: the season, World and league boards, this week's top decks, and friends by code ----------------------
const arenaLeagues = ['Spark', 'Kindle', 'Blaze', 'Radiant', 'Legend'];
// Static rewards work offline. The live season response selects optional outfit and Call templates.
const arenaChapters = { 1: 'The Wavecrest Tide', 2: 'The Stormfeather Sky' };
function arenaPrizes(root) {
  const hero = id => `${root}assets/awakener/ready/tan-curly-chestnut-grove-mossum-o-${id}.webp`;
  const legends = ['rare','epic','legendary'].map(rarity => order.flatMap(ofRealm).find(item => item.rarity === rarity));
  const prize = (art, name, how, extra = '') => `<li class="win-prize rise"${extra}><span class="win-art">${art}</span><b>${name}</b><small>${how}</small></li>`;
  return [
    ...Object.entries(outfits).filter(([,item]) => item.chapter).map(([id,item]) =>
      `<template data-season-outfit="${id}">${prize(`<img alt="" loading="lazy" src="${hero(id)}">`, `${item.name} outfit`, 'Play three ranked matches in a week for a piece. Collect three pieces.')}</template>`),
    ...Object.entries(calls).filter(([,item]) => item.chapter).map(([id,item]) =>
      `<template data-season-call="${item.chapter}">${prize(`<img class="is-round" alt="" loading="lazy" src="${root}assets/awakener/calls/${id}.webp">`, `The ${item.name} Call`, 'Play ten ranked matches this chapter, win or lose.')}</template>`),
    ...Object.keys(outfits).filter(id => outfits[id].rival != null).sort((a, b) => outfits[a].rival - outfits[b].rival).map(id => prize(
      `<img alt="" loading="lazy" src="${hero(id)}"><img class="win-crest" alt="" loading="lazy" src="${root}assets/arena/crest-${arenaLeagues[outfits[id].rival].toLowerCase()}.webp">${outfits[id].rarity === 'legendary' ? '<em>Legendary</em>' : ''}`,
      `${outfits[id].name} outfit`, `Reach ${arenaLeagues[outfits[id].rival]}`)),
    legends.length && prize(`<span class="win-fan">${legends.map(item => `<img alt="" loading="lazy" src="${root}assets/${thumb(item.id)}">`).join('')}</span><em>Foil</em>`, 'A legend to keep', 'Play three ranked matches in a week. At chapter end, choose one of three foils.', ' data-big'),
  ].filter(Boolean).join('');
}
function arenaPage() {
  const root = '../../';
  const callNames = Object.fromEntries(Object.entries(calls).map(([id, item]) => [id, item.name]));
  return `${head({ root, title: 'The Arena · Animyth', about: 'Battle live across five leagues in Animyth. Invite a friend to a private duel or join forces against a Warden. Players can use eight fixed emotes.', path: 'arena/', share: 'arena', ld: crumbs(['Arena', 'arena/']), extra: '<style>@media(min-width:901px){.win-list{grid-template-columns:repeat(auto-fit,minmax(16%,1fr))}}</style>' })}
<body class="page-arena">${bar(root, 'arena')}
<main id="main" class="arena" data-api="/painter/rival" data-calls='${JSON.stringify(callNames)}'>
<section class="page-head arena-hero"><picture class="arena-hero-art" aria-hidden="true"><source media="(max-width: 900px)" srcset="${root}assets/arena/site-hero-1200.webp"><img alt="" src="${root}assets/arena/site-hero.webp" fetchpriority="high"></picture><div class="wrap">
  <p class="eyebrow">Rival matches</p><h1>The Arena</h1><p class="lede">Climb from Spark to Legend, try another player’s deck or face a Warden with a friend.</p>
  <div class="arena-hero-go"><a class="play big needs-play" href="${PLAY}">Play free</a><a class="ghost" href="#win">What you can win</a></div>
  <div class="season rise" aria-live="polite"><div><span>This week ends in</span><b class="season-left">–</b></div><div><span>Chapter</span><b class="season-chapter" data-titles='${JSON.stringify(arenaChapters)}'>–</b></div><div><span>Players in the last 14 days</span><b class="season-players">–</b></div></div>
</div></section>

<section class="arena-win" id="win"><div class="wrap">
  <div class="head rise"><p class="eyebrow" data-season-title>Rival matches</p><h2>What you can win</h2><p>Your best league when you finish a weekly goal sets your foil’s rarity. Spark and Kindle earn Rare, Blaze and Radiant earn Epic, and Legend earns Legendary.</p></div>
  <ol class="win-ladder rise" aria-label="The five leagues">${arenaLeagues.map((name, index) => `<li data-league="${index}"><img alt="" loading="lazy" src="${root}assets/arena/crest-${name.toLowerCase()}.webp"><b>${name}</b></li>`).join('')}</ol>
  <ul class="win-list">${arenaPrizes(root)}</ul>
</div></section>

<section class="arena-board" id="board" aria-labelledby="board-title"><div class="wrap narrow">
  <div class="head rise"><p class="eyebrow">Top 100</p><h2 id="board-title">Arena standings</h2><p>Your name and hero stay hidden here unless you choose to show them. Tied scores share a place.</p></div>
  <div class="tabs league-tabs" role="group" aria-label="Standings">
    <button type="button" data-scope="world" aria-pressed="true">World</button>
    ${arenaLeagues.map((name, index) => `<button type="button" data-league="${index}" aria-pressed="false">${name}</button>`).join('')}
  </div>
  <p class="board-scope" role="status">Reading the board…</p>
  <div class="board-columns" aria-hidden="true" hidden><span>Rank</span><span>Awakener</span><span>Points</span></div>
  <ol class="board-list" id="standings" aria-label="World standings"></ol>
  <button type="button" class="ghost board-more" aria-controls="standings" aria-expanded="false" hidden>Show all</button>
</div></section>

<section class="arena-decks" id="decks"><div class="wrap">
  <div class="head rise"><p class="eyebrow">In the Arena</p><h2>Top decks to try</h2><p>Each record counts games played with those twelve legends. Pick a deck to try with the cards you own.</p></div>
  <div class="deck-list"><p class="board-wait">Looking for active decks…</p></div>
</div></section>

<section class="arena-friend" id="friends"><div class="wrap">
  <div class="friend-box rise">
    <div><p class="eyebrow">Friends</p><h2>Play a friend's deck</h2><p>Got a six-letter friend code from someone you know? Open it in the game and press Add. There is no searching for strangers.</p></div>
    <form class="friend-find" action="${root}" method="get"><label><span class="sr">Friend code</span><input name="friend" required minlength="6" maxlength="6" pattern="[A-Za-z0-9]{6}" autocapitalize="characters" autocomplete="off" spellcheck="false" placeholder="ABC123"></label><button class="play" type="submit">Open in the game</button></form>
  </div>
</div></section>

<section class="arena-how" id="how"><div class="wrap">
    <div class="grow-rival rise">
      <img alt="A young Awakener in the sea-blue Wavecrest outfit" loading="lazy" src="${root}assets/awakener/ready/${growHeroes[0]}-o-wavecrest.webp">
      <div>
        <p>When the cards turn, look for a matching mark on a legend and its Awakener. At ten battles with that legend, you can choose to share your mark, greeting, link and realm in live play. Your memory stays private. <a href="../awakener/?legend=forgepup#studio">Try a pair with Forgepup</a></p>
        <p class="eyebrow">Rival matches</p><h3>Choose your opponent</h3>
        <p>Once you’ve played three battles and created your Awakener, open Rivals. Choose <b>Live match</b> for ranked duels with 40 seconds per round. We look for a player first. After five seconds you may face an AI under the same rules. Choose <b>Rival deck</b> for a ranked battle against a saved deck played by the computer. <a href="../terms/#live">How matchmaking works</a></p>
        <p>Choose <b>Play a friend → Play each other</b> for a private duel with the same rules as Live match. You can also team up against a Warden. Share the five-character room code within ten minutes. On CrazyGames you can use the invite link. Both of you choose when you’re ready. Private matches leave your league unchanged.</p>
        <ul>
          <li><b>Bridge abilities.</b> Use the same combos in solo battles after the first lesson, ranked matches and friendly duels. Let <a href="../legends/cindrel/">Cindrel</a> land a hit, then play <a href="../legends/pyrrit/">Pyrrit</a> next door and <a href="../legends/mirrow/">Mirrow</a> on the far side. Tap a numbered portrait to change who goes first. Practise in Legends → Card guide → Bridges.</li>
          <li><b>Overtime.</b> Tied after six rounds in a live match, a friendly duel or a battle against a saved deck? Keep your points and clear the board. Draw four fresh cards from your original deck and get one Awakening. No Calls, Gifts or lane traits. Each bridge earns one point. Take the lead at the end of a round to win. Still tied after three extra rounds? Higher total Power wins, or it’s a draw.</li>
          <li><b>Classic.</b> Co-op and matches marked Classic use the original abilities. Look for this label before a match if a player has an older version. Classic and solo battles skip overtime.</li>
          <li><b>Face a Warden together.</b> Shield defends and Spark attacks. Review your first four cards and energy costs, or swap roles before you start. Loan cards stay in the room.</li>
          <li><b>Friends and rivals.</b> Swap six-character friend codes to play against a friend’s deck. Check the <a href="#board">World board</a> to see who leads across all five leagues.</li>
          <li><b>One legend to keep.</b> Finish three ranked matches in a week to choose a foil when the eight-week chapter ends.</li>
          <li><b>Fair packs.</b> Every pack follows the same published odds for everyone, and once you play rival matches our server decides what is in it before it is opened. Packs are only ever earned by playing.</li>
        </ul>
      </div>
    </div>
  <div class="closing rise"><a class="play big needs-play" href="${PLAY}">Play free</a><a href="../parents/">How we keep it safe, for parents</a></div>
</div></section>
</main>
${foot(root, arenaVersion, { showTerms: true })}`;
}

// ---- The codex ----------------------------------------------------------------------------------------------------
function codex() {
  const root = '../../';
  return `${head({ root, title: `All ${all.length} legends · Animyth`, about: wayHomeEnabled ? `Explore ${all.length} legends of Animyth, including ${newCount} from The Way Home. Read their stories, meet their friends and see how they fight.` : `All ${all.length} legends of Animyth, realm by realm: their stories, read aloud, and how they fight. Choose one and meet it in 3D.`, path: 'legends/', share: 'legends', ld: crumbs(['Legends', 'legends/']) })}
<body class="page-codex">${bar(root, 'legends')}
<main id="main">
<section class="codex-head"><div class="wrap">
  <p class="eyebrow">The Codex</p><h1>${all.length} legends are asleep</h1><p class="lede">Each one has a story. Choose a realm, or go looking for a name.</p>
  <div class="filters">${wayHomeEnabled ? `
    <div class="tabs" role="group" aria-label="Story"><button type="button" data-wayhome-only aria-pressed="false">The Way Home · ${newCount}</button></div>` : ''}
    <div class="tabs" role="group" aria-label="Realm"><button type="button" data-realm="" aria-pressed="true">All</button>${order.map(realm => `<button type="button" data-realm="${realm}" style="--hue:${factions[realm].color}" aria-pressed="false">${factions[realm].name}</button>`).join('')}</div>
    <div class="tabs rar" role="group" aria-label="Rarity"><button type="button" data-rarity="" aria-pressed="true">Every rarity</button>${Object.entries(rarities).reverse().map(([id, [name, tone]]) => `<button type="button" data-rarity="${id}" style="--hue:${tone}" aria-pressed="false">${name}</button>`).join('')}</div>
    <label class="find"><span class="sr">Find a legend by name</span><input type="search" placeholder="Find a legend" autocomplete="off" spellcheck="false"></label>
  </div>
  <p class="count" aria-live="polite"></p>
</div></section>
<section class="codex-grid"><div class="wrap">
${order.map(realm => `<div class="shelf" data-realm="${realm}" style="--hue:${factions[realm].color}"><h2>${factions[realm].name}<span>${esc(realms[realm].place)}</span></h2><div class="grid">${ofRealm(realm).map(item => tile(root, item)).join('\n')}</div></div>`).join('\n')}
<p class="none" hidden>No legend answers to that name.</p>
</div></section>
</main>
${foot(root)}`;
}

// ---- One legend ---------------------------------------------------------------------------------------------------
function legend(item) {
  const root = '../../../', realm = item.realm, hue = factions[realm].color, [rarity, tone] = rarities[item.rarity];
  const kin = ofRealm(realm), at = kin.findIndex(entry => entry.id === item.id), before = kin.at(at - 1), after = kin[(at + 1) % kin.length];
  const road = roads[item.id], traveller = by[road?.friend];
  const friend = item.friend !== traveller?.id && by[item.friend], numerals = ['1', '2', '3'];
  const isWarden = realms[realm].warden === item.id;
  const fromHome = Boolean(wayHome[item.id]);
  const hasStage = !fromHome || (globalThis.AnimythHomeAssets[item.id]?.model && existsSync(join(here, 'assets', item.id + '-tripo.glb')));
  const hasTale = existsSync(join(here, 'assets', 'audio', 'tales', `${taleFile(item)}.mp3`));
  const effect = cards[item.id].ability?.id;
  const alternate = Object.hasOwn(globalThis.Animyth.bridgeAbilities, item.id) || effect === 'drain';
  const classic = item.ability ?? ((alternate || ['tempo', 'stjernekort'].includes(effect)) ? locale.card(item.id).ability : null);
  const bridge = alternate ? locale.card(item.id, true).ability : null;
  const facts = [['Home', item.home], ['Loves', item.loves], ['A little afraid of', item.fears], ['Secret', item.secret]].filter(([, text]) => text);
  return `${head({ root, title: `${item.name}${item.title ? ', ' + item.title : ''} · Animyth`, about: `${item.line} A ${rarity.toLowerCase()} legend of ${factions[realm].name} in Animyth: its story${hasTale ? ', read aloud,' : ''} and how it fights.`, path: `legends/${item.id}/`, share: existsSync(join(here, 'assets', 'share', 'legends', `${item.id}.jpg`)) ? `legends/${item.id}` : 'legends', ld: crumbs(['Legends', 'legends/'], [item.name, `legends/${item.id}/`]) })}
<body class="page-legend" data-id="${item.id}" data-realm="${realm}" data-big="${item.rarity === 'epic' || item.rarity === 'legendary'}" style="--hue:${hue};--rarity:${tone}">${bar(root, 'legends')}
<main id="main">
<section class="lg-hero">
  <div class="lg-back" style="background-image:url(${root}assets/${thumb(item.id)})"></div>
  <div class="wrap lg-hero-in">
    <div class="lg-art">${portrait(root, item, 'lg-portrait')}</div>
    <div class="lg-words">
      <p class="eyebrow"><a href="../?realm=${realm}">${factions[realm].name}</a> · <span style="color:${tone}">${rarity}</span> · No. ${String(item.no).padStart(3, '0')}${fromHome ? ' · <a href="../?wayhome=1">The Way Home</a>' : ''}</p>
      <h1>${esc(item.name)}</h1>
      ${item.title ? `<p class="lg-title">${esc(item.title)}</p>` : ''}${isWarden && !/^Warden/i.test(item.title) ? `<p class="lg-warden">Warden of ${factions[realm].name}</p>` : ''}
      <blockquote class="lg-line">${esc(item.line)}</blockquote>
      <dl class="lg-stats"><div><dt>Energy</dt><dd>${item.cost}</dd></div><div><dt>Power</dt><dd>${item.power}</dd></div><div><dt>Health</dt><dd>${item.life}</dd></div></dl>
      <div class="actions"><button type="button" class="play cry"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor"/><path d="M15 9a4.200 4.200 0 010 6M17.500 6.500a7.800 7.800 0 010 11" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round"/></svg>Hear ${esc(item.name)}</button>${hasStage ? '<a class="ghost" href="#awake">See it awake</a>' : '<a class="ghost" href="#story">Read the story</a>'}</div>
      <p><a class="ghost" href="../../awakener/?legend=${item.id}#studio">Explore ${esc(item.name)}’s keepsakes ›</a></p>
      ${item.sound ? `<p class="lg-sound" aria-hidden="true">${esc(item.sound)}</p>` : ''}
    </div>
  </div>
</section>

${hasStage ? `<section class="lg-stage" id="awake">
  <div class="wrap">
    <div class="head rise"><p class="eyebrow">Out of the card</p><h2>${esc(item.name)}, awake</h2><p>This is how ${esc(item.name)} looks when it steps onto the bridge. Drag to turn it around.</p></div>
    <div class="stage rise" data-id="${item.id}"${fromHome ? ' data-home-model' : ''}${existsSync(join(here, 'assets', 'audio', 'strikes', item.id + '.mp3')) ? '' : ' data-no-strike-clip'}><div class="stage-scene" style="background-image:url(${root}assets/story/${realm}.webp)"></div>
      <canvas aria-label="${esc(item.name)} in 3D"></canvas>
      <button type="button" class="play stage-wake">Wake ${esc(item.name)}</button>
      <p class="stage-wait" hidden>Waking…</p>
      <div class="stage-moves" hidden><button type="button" data-move="cheer">Cheer</button><button type="button" data-move="attack">Strike</button><button type="button" data-move="hit">Brace</button></div>
    </div>
  </div>
</section>` : ''}

${item.story.length ? `<section class="lg-story" id="story">
  <div class="wrap"><div class="head rise"><p class="eyebrow">The story of ${esc(item.name)}</p><h2>${esc(item.title || item.name)}</h2>${hasTale ? `<button type="button" class="ghost listen" data-tale="${root}assets/audio/tales/${taleFile(item)}.mp3" aria-pressed="false"><i aria-hidden="true"></i><span>Listen to the story</span></button>` : ''}</div></div>${isWarden || item.id === 'heartwood' ? `
  <div class="wrap"><p class="lede rise">${isWarden ? 'The card remembers the day its Warden returns. Play that memory in any battle. At the end of the realm’s path, help it come true.' : 'The card holds a glimpse of a year still to come. Watch for the missing ring on your journey through Kalyra.'}</p></div>` : ''}
  <div class="wrap tale">
    <aside class="keepsake" data-part="0" aria-hidden="true"><div class="keepsake-card"><img src="${root}assets/${thumb(item.id)}" alt="" width="420" height="525" loading="lazy"><i></i></div><p>${fromHome ? item.story.map(part => `<span>${esc(part.h)}</span>`).join('') : '<span>Awake in Kalyra</span><span>Asleep in a card</span><span>Awake again</span>'}</p></aside>
    <div class="chapters">
    ${item.story.map((part, index) => `<article class="chapter rise" data-part="${index}"><p class="numeral" aria-hidden="true">${numerals[index] ?? ''}</p><h3>${esc(part.h)}</h3><p class="prose">${esc(part.p)}</p></article>`).join('\n    ')}
    </div>
  </div>
</section>` : ''}

${facts.length || classic || bridge ? `<section class="lg-facts">
  <div class="wrap">
    <div class="facts">${facts.map(([label, text], index) => `<div class="fact rise" style="--i:${index}"><h3>${label}</h3><p>${esc(text)}</p></div>`).join('')}</div>
    ${bridge ? `<div class="power rise"><p class="eyebrow">Solo &amp; Rivals · ${esc(bridge.timing)}</p><h3>${esc(bridge.name)}</h3><p>${item.id === 'pyrrit' ? 'Starts at 2 Power. ' : ''}${esc(bridge.text)}</p><p>Try this after the first solo lesson or in <a href="../../arena/#how">ranked matches and friendly duels</a>.</p>${classic ? '' : `<p>Classic · ${item.id === 'pyrrit' ? cards[item.id].power+' Power · ' : ''}No ability.</p>`}</div>` : ''}${classic ? `<div class="power rise"><p class="eyebrow">${bridge ? 'Classic' : 'In battle'} · ${esc(classic.timing)}</p><h3>${esc(classic.name)}</h3><p>${esc(classic.text)}</p></div>` : ''}
  </div>
</section>` : ''}

<section class="lg-kin">
  <div class="wrap">
${friend ? `    <a class="friend rise" href="../${friend.id}/" style="--hue:${factions[friend.realm].color}"><img src="${root}assets/${thumb(friend.id)}" alt="" width="420" height="525" loading="lazy"><span><em>${esc(item.name)}'s best friend</em><b>${esc(friend.name)}</b>${friend.title ? `<i>${esc(friend.title)}</i>` : ''}<u>Read ${esc(friend.name)}'s story</u></span></a>` : ''}${traveller ? `
    <a class="friend rise" href="../${traveller.id}/" style="--hue:${factions[traveller.realm].color}"><img src="${root}assets/${thumb(traveller.id)}" alt="" width="420" height="525" loading="lazy"><span><em>Across the bridge · ${factions[traveller.realm].name}</em><b>${esc(traveller.name)}</b><i>${esc(road.text)}</i><u>Read ${esc(traveller.name)}’s story</u></span></a>` : ''}
    <div class="head rise"><p class="eyebrow">Also from ${factions[realm].name}</p><h2>Who sleeps nearby</h2></div>
    <div class="grid small">${kin.filter(entry => entry.id !== item.id).slice(0, 12).map(entry => tile(root, entry)).join('\n')}</div>
    <nav class="pager rise" aria-label="More legends"><a href="../${before.id}/"><span>Before</span>${esc(before.name)}</a><a href="../?realm=${realm}">All of ${factions[realm].name}</a><a href="../${after.id}/"><span>Next</span>${esc(after.name)}</a></nav>
    <div class="closing rise"><p class="lede">${esc(item.name)} is still asleep in its card.</p><a class="play big needs-play" href="${PLAY}">${fromHome ? 'Play The Way Home' : 'Play free and wake it'}</a></div>
  </div>
</section>
</main>
${foot(root, V + '-rig1')}`;
}

// ---- Write everything ---------------------------------------------------------------------------------------------
const put = (path, text) => { mkdirSync(dirname(path), { recursive: true }); writeFileSync(path, text); };
put(join(site, 'index.html'), home());
if (process.argv.includes('--home-only')) process.exit(0);
put(join(site, 'awakener', 'index.html'), awakenerPage());
put(join(site, 'arena', 'index.html'), arenaPage());
rmSync(join(site, 'legends'), { recursive: true, force: true });
put(join(site, 'legends', 'index.html'), codex());
for (const item of all) put(join(site, 'legends', item.id, 'index.html'), legend(item));
put(join(site, 'legends.json'), JSON.stringify(all.map(({ id, name, realm, rarity, title, line, sound }) => ({ id, name, realm, rarity, title, line, sound, t: print(`thumbs/${id}.webp`) }))));
// The sitemap and robots file live at the top of the domain, next to the game.
// These pages are maintained by hand. Keep the same robots policy as the generated pages.
for (const name of ['parents','privacy','terms']) {
  const page = join(site,name,'index.html');
  put(page,readFileSync(page,'utf8').replace(/<meta name="robots" content="[^"]+">/,`<meta name="robots" content="${robots}">`));
}
const pagesForMap = ['', 'legends/', 'awakener/', 'arena/', 'parents/', 'privacy/', 'terms/', ...all.map(item => `legends/${item.id}/`)];
put(join(site, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pagesForMap.map(path => `<url><loc>${SITE}${path}</loc></url>`).join('\n')}\n</urlset>\n`);
put(join(site, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /painter/\nDisallow: /site/\n\nSitemap: ${SITE}sitemap.xml\n`);
// The game's own domain: the game may be found, its services, the owner's panel and its copy of the website may not.
if (!preview) {
  put(join(here, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /painter/\nDisallow: /admin/\nDisallow: /site/\n`);
  rmSync(join(here, 'sitemap.xml'), { force: true });
}
console.log(`site built: ${all.length} legends, ${all.filter(item => item.story.length).length} with a story, ${all.filter(item => item.living).length} living portraits`);
