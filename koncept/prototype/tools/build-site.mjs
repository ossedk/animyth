// Builds the website around the game: the home page, the codex of legends and one page for each legend.
//   node tools/build-site.mjs        (run from the prototype folder; then sh tools/build.sh for the 3D stage)
// The stories live in site/stories/<realm>.json; the cards come from cards.js, so the site never disagrees with the game.
import { readFileSync, writeFileSync, mkdirSync, existsSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = join(dirname(fileURLToPath(import.meta.url)), '..'), site = join(here, 'site');
globalThis.window = globalThis;
createRequire(import.meta.url)(join(here, 'cards.js'));
const { cards, factions, placeRules, outfits, calls, forge, leagues } = globalThis.Animyth;
const growHeroes = ['tan-braids-brown-ember-rillik', 'olive-scarf-black-veil-ombi', 'beige-curly-chestnut-lumen-mossum', 'ebony-braids-black-grove-mossum'];
const V = 19;   // bump when living.css, living.js or the stage change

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
    hollow: ['Under the forge sleeps Kazrith, Warden of Ember.', 'The Hollow took its fire. It left the rest.'] },
  grove: { place: 'The Rootway', warden: 'cindervale', about: 'Roots as wide as roads, moss that remembers footsteps, and lanterns hung in trees older than the realm.',
    hollow: ['High in the oldest tree sleeps Cindervale, the last warm glow of the Grove.', 'The Hollow asked what it was guarding. It had forgotten the word for home.'] },
  bastion: { place: 'The High Wall', warden: 'aegisaur', about: 'Blue stone, tall towers and gates that take their job very seriously. The legends here are patient, and they do not move first.',
    hollow: ['Across the great gate lies Aegisaur, who let nothing through for a thousand years.', 'The Hollow knocked so politely that it opened.'] },
  lumen: { place: 'The Sun Stair', warden: 'prismane', about: 'Marble steps, gold rails and star domes along the Sun Stair. By day the crystals drink the noon light, and by night the legends of Lumen read the sky.',
    hollow: ['Among the dark crystals kneels Prismane, whose mane once held every colour.', 'The Hollow has no colour. It only wanted to borrow one.'] },
  veil: { place: 'The Moon Court', warden: 'lunessa', about: 'Moonlight, mist and wisteria over a lake that never ripples. Dreams are kept here, carefully, like pressed flowers.',
    hollow: ['By the still lake sits Lunessa, who counted every sleeping thing.', 'The Hollow asked to be counted too. She had no number for it.'] },
  tide: { place: 'The Reef Gate', warden: 'bulo', about: 'Coral towers, pearl gates and currents that carry songs between the reefs. The sea here keeps what it is given.',
    hollow: ['Beside the whirlpool drifts Bulo, with a village asleep on its back.', 'The Hollow fell into the sea. The sea could not swallow it.'] },
};
const rarities = { common: ['Common', '#b9b4a8'], rare: ['Rare', '#6fb4ff'], epic: ['Epic', '#c48bff'], legendary: ['Legendary', '#ffc861'] };
const rank = { legendary: 0, epic: 1, rare: 2, common: 3 };

const stories = {};
for (const realm of order) {
  const file = join(site, 'stories', `${realm}.json`);
  if (existsSync(file)) Object.assign(stories, JSON.parse(readFileSync(file, 'utf8')));
}
const living = id => existsSync(join(here, 'assets', 'living', `${id}-depth.webp`));
const all = Object.entries(cards).map(([id, card], index) => {
  const story = stories[id] ?? {};
  return { id, no: index + 1, name: card.name, realm: card.faction, rarity: card.rarity, cost: card.cost, power: card.power, life: card.life, art: /\.webp$/.test(card.art) && existsSync(join(here, 'assets', card.art)) ? card.art : `${id}.webp`,
    living: living(id), ability: ability(id), title: story.title ?? '', line: story.line || oldLine(id) || `A legend of ${factions[card.faction].name}, asleep in its card.`,
    home: story.home ?? '', story: story.story ?? [], loves: story.loves ?? '', fears: story.fears ?? '', secret: story.secret ?? '', friend: cards[story.friend] ? story.friend : '', sound: story.sound ?? '' };
});
const by = Object.fromEntries(all.map(item => [item.id, item]));
const ofRealm = realm => all.filter(item => item.realm === realm).sort((a, b) => rank[a.rarity] - rank[b.rarity] || a.name.localeCompare(b.name));

// ---- Shared pieces ------------------------------------------------------------------------------------------------
const head = ({ root, title, about, image, extra = '' }) => `<!doctype html>
<html lang="en" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(about)}">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#07090d">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(about)}">${image ? `<meta property="og:image" content="${image}">` : ''}
<link rel="icon" href="${root}assets/brand/icon-128.png">
<link rel="preload" href="${root}assets/fonts/cinzel.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${root}site/living.css?v=${V}">${extra}
</head>`;
const bar = (root, here) => `<a class="skip" href="#main">Skip to content</a>
<canvas class="motes" aria-hidden="true"></canvas><div class="glow" aria-hidden="true"></div>
<header class="bar">
  <a class="home" href="${root}site/" aria-label="Animyth, the world of Kalyra"><img src="${root}assets/brand/emblem.webp" alt="" width="42" height="42"><img class="word" src="${root}assets/brand/wordmark-560.webp" alt="Animyth" height="26"></a>
  <nav aria-label="Pages">
    <a href="${root}site/"${here === 'world' ? ' aria-current="page"' : ''}>World</a>
    <a href="${root}site/legends/"${here === 'legends' ? ' aria-current="page"' : ''}>Legends</a>
    <a class="wide-only" href="${root}site/parents/">Parents</a>
    <button type="button" class="sound" aria-pressed="false" aria-label="Sound"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor"/><path class="waves" d="M15 9a4.200 4.200 0 010 6M17.500 6.500a7.800 7.800 0 010 11" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round"/><path class="mute" d="M15.500 9.500l5 5M20.500 9.500l-5 5" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round"/></svg></button>
    <a class="play needs-play" href="${root}">Play</a>
  </nav>
</header>`;
const foot = root => `<footer>
  <img src="${root}assets/brand/emblem.webp" alt="" width="56" height="56" loading="lazy">
  <nav aria-label="More"><a href="${root}site/">The world</a><a href="${root}site/legends/">All legends</a><a href="${root}site/parents/">For parents</a><a href="${root}site/privacy/">Privacy</a><a class="needs-play" href="${root}">Play</a></nav>
  <p>Animyth · Every legend wakes.</p>
  <p class="imprint">Animyth is made by Appointed A/S · CVR 37496510 · Thorsgade 59, 2. sal, 2200 København N, Denmark · <a href="mailto:info@appointed.dk">info@appointed.dk</a> · <a href="tel:+4571743242">+45 71 74 32 42</a></p>
</footer>
<script src="${root}site/living.js?v=${V}" data-root="${root}"></script>
</body>
</html>`;
const gem = item => `<i class="gem" style="--rarity:${rarities[item.rarity][1]}" aria-hidden="true"></i>`;
const tile = (root, item, lazy = true) => `<a class="tile" href="${root}site/legends/${item.id}/" data-id="${item.id}" data-realm="${item.realm}" data-rarity="${item.rarity}" data-name="${esc(item.name.toLowerCase())}" style="--hue:${factions[item.realm].color};--rarity:${rarities[item.rarity][1]}">
  <img src="${root}assets/thumbs/${item.id}.webp" alt="" width="420" height="525"${lazy ? ' loading="lazy" decoding="async"' : ''}>${gem(item)}<span class="tile-name">${esc(item.name)}</span>${item.title ? `<span class="tile-title">${esc(item.title)}</span>` : ''}</a>`;
// A living portrait: a canvas that gives the painting depth and lets it blink; the picture itself is what shows without scripts.
const portrait = (root, item, cls = '') => `<div class="alive ${cls}" data-art="${root}assets/${item.art}"${item.living ? ` data-depth="${root}assets/living/${item.id}-depth.webp" data-blink="${root}assets/living/${item.id}-blink.webp"` : ''}><img src="${root}assets/${item.art}" alt="${esc(item.name)}, a legend of ${factions[item.realm].name}" width="660" height="990"><i class="sheen" aria-hidden="true"></i></div>`;

// ---- The home page ------------------------------------------------------------------------------------------------
const shots = [['whole', 'Kalyra was whole, and every legend was awake.'], ['shatter', 'Then the Hollow came, and the world broke apart.'],
  ['asleep', 'Its legends fell asleep inside cards.'], ['found', 'Until someone found them.']];
const awakeners = ['beige-short-copper-ember-ombi', 'ebony-braids-black-grove-mossum', 'beige-long-silver-veil-rillik', 'brown-puffs-black-ember-ombi', 'brown-scarf-black-lumen-rillik', 'ebony-bun-silver-bastion-rillik']
  .filter(name => existsSync(join(here, 'assets', 'awakener', 'ready', `${name}.webp`)));
function home() {
  const root = '../';
  const realmBlock = (realm, index) => {
    const data = realms[realm], hue = factions[realm].color, warden = by[data.warden], rule = placeRules?.[realm], list = ofRealm(realm);
    return `<section class="realm" id="${realm}" data-realm="${realm}" style="--hue:${hue}">
  <div class="realm-back" style="background-image:url(${root}assets/story/${realm}.webp)"></div>
  <div class="wrap realm-in${index % 2 ? ' flip' : ''}">
    <a class="realm-warden rise" href="legends/${warden.id}/" aria-label="${esc(warden.name)}, Warden of ${factions[realm].name}">${portrait(root, warden)}<span class="plate"><b>${esc(warden.name)}</b>Warden of ${factions[realm].name}</span></a>
    <div class="realm-words">
      <p class="eyebrow rise">Realm ${index + 1} of 6 · ${esc(data.place)}</p>
      <h2 class="rise">${factions[realm].name}</h2>
      <p class="rise">${esc(data.about)}</p>
      <blockquote class="hollow rise"><span>${esc(data.hollow[0])}</span><span>${esc(data.hollow[1])}</span></blockquote>
      ${rule ? `<p class="rule-chip rise"><b>${esc(rule.name)}</b>${esc(rule.text)}</p>` : ''}
      <div class="realm-row rise">${list.filter(item => item.id !== warden.id).slice(0, 6).map(item => `<a href="legends/${item.id}/" title="${esc(item.name)}" style="--rarity:${rarities[item.rarity][1]}"><img src="${root}assets/thumbs/${item.id}.webp" alt="${esc(item.name)}" width="84" height="105" loading="lazy" decoding="async"></a>`).join('')}</div>
      <a class="ghost rise" href="legends/?realm=${realm}">Meet all ${list.length} legends of ${factions[realm].name}</a>
    </div>
  </div>
</section>`;
  };
  const sleepers = ['ombi', 'mossum', 'rillik', 'plumm', 'tuffel', 'olumo', 'kazrith', 'lunessa', 'aegisaur', 'bulo', 'cindrel', 'pipple', 'vexara', 'agerly', 'brontik', 'yggrum'].filter(id => by[id]);
  return `${head({ root, title: 'Animyth · Every legend wakes', about: 'Kalyra broke apart and its legends fell asleep inside cards. Step into the six realms, meet all 150 legends and read their stories. A free card battle adventure for families.', image: `${root}assets/world/hero.webp` })}
<body class="page-home">${bar(root, 'world')}
<main id="main">
<section class="hero">
  <video class="hero-film" muted loop playsinline preload="none" poster="${root}assets/intro/film/whole-wide.webp" data-wide="${root}assets/intro/film/whole-wide.mp4" data-tall="${root}assets/intro/film/whole-tall.mp4" data-poster-tall="${root}assets/intro/film/whole-tall.webp"></video>
  <div class="hero-in">
    <img class="mark" src="${root}assets/brand/wordmark.webp" alt="Animyth" width="1400" height="394" fetchpriority="high">
    <h1>Every legend wakes</h1>
    <p class="lede">A world broke apart. Its legends fell asleep inside cards. You are the one who can wake them.</p>
    <div class="actions"><a class="play big needs-play" href="${root}">Play free</a><button type="button" class="ghost enter">Enter with sound</button></div>
    <p class="note">Plays in your browser on phone, tablet and computer. Nothing to install, nothing to buy.</p>
  </div>
  <a class="down" href="#film" aria-label="Scroll to the story"><i></i></a>
</section>

<section class="film" id="film" aria-label="The story of Kalyra">
  <div class="film-stage">
    ${shots.map(([name], index) => `<video class="shot" muted playsinline preload="none" loop poster="${root}assets/intro/film/${name}-wide.webp" data-wide="${root}assets/intro/film/${name}-wide.mp4" data-tall="${root}assets/intro/film/${name}-tall.mp4" data-poster-tall="${root}assets/intro/film/${name}-tall.webp" data-line="${root}assets/audio/film/line-${name}.mp3"${index ? '' : ' data-on'}></video>`).join('\n    ')}
    <div class="film-shade"></div>
    <div class="film-words">${shots.map(([, line], index) => `<p${index ? '' : ' data-on'}>${line.split(' ').map((word, at) => `<span style="--w:${at}">${word}</span>`).join(' ')}</p>`).join('')}</div>
    <ol class="film-dots" aria-hidden="true">${shots.map((_, index) => `<li${index ? '' : ' data-on'}></li>`).join('')}</ol>
  </div>
  ${shots.map(() => '<div class="film-step"></div>').join('')}
</section>

<section class="wake" id="wake">
  <div class="wrap wake-in">
    <div class="head rise"><p class="eyebrow">You are the Awakener</p><h2>Hold a card. Believe in it.</h2><p>Every card holds a sleeping legend. Press and hold the card, and see who has been waiting for you.</p></div>
    <div class="wake-table">
      <button type="button" class="sleeper" aria-label="Press and hold to wake a legend" data-ids="${sleepers.join(',')}">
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

<div class="realms-head wrap"><div class="head rise"><p class="eyebrow">Six realms</p><h2>A world in six pieces</h2><p>The Hollow took something from every realm. Travel through all six, wake the Warden at the end of each path, and watch the realm heal.</p></div>
  <nav class="realm-jump rise" aria-label="Realms">${order.map(realm => `<a href="#${realm}" style="--hue:${factions[realm].color}">${factions[realm].name}</a>`).join('')}</nav></div>
${order.map(realmBlock).join('\n')}

<section class="you" id="awakener">
  <div class="wrap you-in">
    <div class="you-stage rise">
      <div class="alive you-portrait" data-set='${JSON.stringify(awakeners.map(name => ({ art: `${root}assets/awakener/ready/${name}.webp`, depth: `${root}assets/awakener/ready/${name}-depth.webp`, blink: `${root}assets/awakener/ready/${name}-blink.webp` })))}'><img src="${root}assets/awakener/ready/${awakeners[0]}.webp" alt="An Awakener with a companion legend" width="660" height="990" loading="lazy"></div>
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
      <div class="grow-card rise">
        <p class="eyebrow">Once a match</p><h3>Your Call</h3>
        <div class="grow-calls" role="group" aria-label="The four Calls">${Object.entries(calls).map(([id, item], index) => `<button type="button" data-call="${id}" data-text="${item.text}" aria-pressed="${index === 0}"><img src="${root}assets/awakener/calls/${id}.webp" alt="" width="160" height="160" loading="lazy"><b>${item.name}</b></button>`).join('')}</div>
        <p class="grow-call-text" aria-live="polite">${Object.values(calls)[0].text}</p>
      </div>
      <div class="grow-card grow-forge rise">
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
    <div class="grow-leagues rise">
      <p class="eyebrow">Climb at your own pace</p><h3>Five leagues</h3>
      <ol>${leagues.map((step, index) => `<li data-league="${step.id}" style="--i:${index}"><i aria-hidden="true"></i><b>${step.name.replace(' League', '')}</b><span>${step.wins ? `${step.wins} wins` : 'Everyone starts here'}</span>${Object.values(outfits).find(item => item.league === step.id) ? `<small>${Object.values(outfits).find(item => item.league === step.id).name} outfit</small>` : ''}</li>`).join('')}</ol>
      <p class="small">You never lose a league you have reached, and there is nothing to do every day. Play when you want to.</p>
    </div>
    <div class="grow-rival rise">
      <img alt="A young Awakener in the sea-blue Wavecrest outfit" loading="lazy" src="${root}assets/awakener/ready/${growHeroes[0]}-o-wavecrest.webp">
      <div>
        <p class="eyebrow">Rival matches</p><h3>Meet another player's deck</h3>
        <p>When you have played three battles, the rival arena opens. You meet a deck another child built, and the computer plays it for them. Nobody talks to anybody, a lost match takes nothing from your collection, and you can never fall out of a league you reached.</p>
        <ul>
          <li><span class="grow-pieces" aria-hidden="true"><i></i><i></i><i></i></span><b>A piece a week.</b> Three matches in a week win one piece of the chapter's outfit. Three pieces make it yours: this chapter, the Wavecrest.</li>
          <li><b>Friends and a league board.</b> Swap six-letter friend codes to play a friendly match against a friend's deck, and see a small group from your own league. No chat, no searching for strangers.</li>
          <li><b>One legend to keep.</b> When a chapter ends after eight weeks, everyone who won a piece chooses one legend of three.</li>
          <li><b>Fair packs.</b> Every pack follows the same published odds for everyone, and once you play rival matches our server decides what is in it before it is opened. Packs are only ever earned by playing.</li>
        </ul>
      </div>
    </div>
    <div class="closing rise"><a class="play big needs-play" href="${root}">Make my Awakener</a></div>
  </div>
</section>

<section class="battle" id="battle">
  <div class="wrap">
    <div class="head rise"><p class="eyebrow">How a battle goes</p><h2>Three bridges. One brave idea.</h2><p>Simple enough for a seven-year-old to follow, with room for a grown-up to think.</p></div>
    <figure class="board rise"><img src="${root}assets/landing-board-wide.webp" alt="Three bridges in the Ash Chamber, seen from the player's side" loading="lazy" decoding="async"></figure>
    <div class="steps">
      <div class="step rise" style="--i:0"><b>1</b><h3>Play a card</h3><p>Each round brings a little more Energy. Spend it to send a legend to one of the three bridges.</p></div>
      <div class="step rise" style="--i:1"><b>2</b><h3>Watch it step out</h3><p>Your legend leaves its card, in full 3D, and meets whoever stands across from it.</p></div>
      <div class="step rise" style="--i:2"><b>3</b><h3>Hold the bridge</h3><p>The side with the most Power on a bridge scores it. Later rounds count for more, so a comeback is always possible.</p></div>
    </div>
  </div>
</section>

<section class="promise" id="promise">
  <div class="wrap">
    <div class="head rise"><p class="eyebrow">Made for families</p><h2>What we promise</h2></div>
    <div class="vows">
      <div class="vow rise" style="--i:0"><h3>Earned, never bought</h3><p>Card packs come from playing. There is nothing to buy in the game.</p></div>
      <div class="vow rise" style="--i:1"><h3>No chat with strangers</h3><p>Every opponent is played by the game. Nobody can write to your child.</p></div>
      <div class="vow rise" style="--i:2"><h3>No account</h3><p>No sign-up, no e-mail, no name. Progress is saved in the browser on your own device.</p></div>
      <div class="vow rise" style="--i:3"><h3>No pressure to return</h3><p>Missing a day costs nothing. There are no streaks to lose and nothing is ever taken away.</p></div>
    </div>
    <div class="closing rise"><a class="play big needs-play" href="${root}">Play free</a><a href="parents/">Read more on the page for parents</a></div>
  </div>
</section>
</main>
${foot(root)}`;
}

// ---- The codex ----------------------------------------------------------------------------------------------------
function codex() {
  const root = '../../';
  return `${head({ root, title: 'The legends of Kalyra · Animyth', about: 'All 150 legends of Animyth, realm by realm. Choose one and read its story.', image: `${root}assets/world/hero.webp` })}
<body class="page-codex">${bar(root, 'legends')}
<main id="main">
<section class="codex-head"><div class="wrap">
  <p class="eyebrow">The Codex</p><h1>150 legends are asleep</h1><p class="lede">Each one has a story. Choose a realm, or go looking for a name.</p>
  <div class="filters">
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
  const friend = by[item.friend], numerals = ['1', '2', '3'];
  const isWarden = realms[realm].warden === item.id;
  const facts = [['Home', item.home], ['Loves', item.loves], ['A little afraid of', item.fears], ['Secret', item.secret]].filter(([, text]) => text);
  return `${head({ root, title: `${item.name}${item.title ? ', ' + item.title : ''} · Animyth`, about: item.line, image: `${root}assets/${item.art}` })}
<body class="page-legend" data-id="${item.id}" data-realm="${realm}" data-big="${item.rarity === 'epic' || item.rarity === 'legendary'}" style="--hue:${hue};--rarity:${tone}">${bar(root, 'legends')}
<main id="main">
<section class="lg-hero">
  <div class="lg-back" style="background-image:url(${root}assets/thumbs/${item.id}.webp)"></div>
  <div class="wrap lg-hero-in">
    <div class="lg-art">${portrait(root, item, 'lg-portrait')}</div>
    <div class="lg-words">
      <p class="eyebrow"><a href="../?realm=${realm}">${factions[realm].name}</a> · <span style="color:${tone}">${rarity}</span> · No. ${String(item.no).padStart(3, '0')}</p>
      <h1>${esc(item.name)}</h1>
      ${item.title ? `<p class="lg-title">${esc(item.title)}</p>` : ''}${isWarden && !/^Warden/i.test(item.title) ? `<p class="lg-warden">Warden of ${factions[realm].name}</p>` : ''}
      <blockquote class="lg-line">${esc(item.line)}</blockquote>
      <dl class="lg-stats"><div><dt>Energy</dt><dd>${item.cost}</dd></div><div><dt>Power</dt><dd>${item.power}</dd></div><div><dt>Health</dt><dd>${item.life}</dd></div></dl>
      <div class="actions"><button type="button" class="play cry"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor"/><path d="M15 9a4.200 4.200 0 010 6M17.500 6.500a7.800 7.800 0 010 11" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round"/></svg>Hear ${esc(item.name)}</button><a class="ghost" href="#awake">See it awake</a></div>
      ${item.sound ? `<p class="lg-sound" aria-hidden="true">${esc(item.sound)}</p>` : ''}
    </div>
  </div>
</section>

<section class="lg-stage" id="awake">
  <div class="wrap">
    <div class="head rise"><p class="eyebrow">Out of the card</p><h2>${esc(item.name)}, awake</h2><p>This is how ${esc(item.name)} looks when it steps onto the bridge. Drag to turn it around.</p></div>
    <div class="stage rise" data-id="${item.id}"><div class="stage-scene" style="background-image:url(${root}assets/story/${realm}.webp)"></div>
      <canvas aria-label="${esc(item.name)} in 3D"></canvas>
      <button type="button" class="play stage-wake">Wake ${esc(item.name)}</button>
      <p class="stage-wait" hidden>Waking…</p>
      <div class="stage-moves" hidden><button type="button" data-move="cheer">Cheer</button><button type="button" data-move="attack">Strike</button><button type="button" data-move="hit">Brace</button></div>
    </div>
  </div>
</section>

${item.story.length ? `<section class="lg-story" id="story">
  <div class="wrap"><div class="head rise"><p class="eyebrow">The story of ${esc(item.name)}</p><h2>${esc(item.title || item.name)}</h2>${existsSync(join(here, 'assets', 'audio', 'tales', `${taleFile(item)}.mp3`)) ? `<button type="button" class="ghost listen" data-tale="${root}assets/audio/tales/${taleFile(item)}.mp3" aria-pressed="false"><i aria-hidden="true"></i><span>Listen to the story</span></button>` : ''}</div></div>
  <div class="wrap tale">
    <aside class="keepsake" data-part="0" aria-hidden="true"><div class="keepsake-card"><img src="${root}assets/thumbs/${item.id}.webp" alt="" width="420" height="525" loading="lazy"><i></i></div><p><span>Awake in Kalyra</span><span>Asleep in a card</span><span>Awake again</span></p></aside>
    <div class="chapters">
    ${item.story.map((part, index) => `<article class="chapter rise" data-part="${index}"><p class="numeral" aria-hidden="true">${numerals[index] ?? ''}</p><h3>${esc(part.h)}</h3><p class="prose">${esc(part.p)}</p></article>`).join('\n    ')}
    </div>
  </div>
</section>` : ''}

${facts.length || item.ability ? `<section class="lg-facts">
  <div class="wrap">
    <div class="facts">${facts.map(([label, text], index) => `<div class="fact rise" style="--i:${index}"><h3>${label}</h3><p>${esc(text)}</p></div>`).join('')}</div>
    ${item.ability ? `<div class="power rise"><p class="eyebrow">In battle · ${esc(item.ability.timing)}</p><h3>${esc(item.ability.name)}</h3><p>${esc(item.ability.text)}</p></div>` : ''}
  </div>
</section>` : ''}

<section class="lg-kin">
  <div class="wrap">
    ${friend ? `<a class="friend rise" href="../${friend.id}/" style="--hue:${factions[friend.realm].color}"><img src="${root}assets/thumbs/${friend.id}.webp" alt="" width="420" height="525" loading="lazy"><span><em>${esc(item.name)}'s best friend</em><b>${esc(friend.name)}</b>${friend.title ? `<i>${esc(friend.title)}</i>` : ''}<u>Read ${esc(friend.name)}'s story</u></span></a>` : ''}
    <div class="head rise"><p class="eyebrow">Also from ${factions[realm].name}</p><h2>Who sleeps nearby</h2></div>
    <div class="grid small">${kin.filter(entry => entry.id !== item.id).slice(0, 12).map(entry => tile(root, entry)).join('\n')}</div>
    <nav class="pager rise" aria-label="More legends"><a href="../${before.id}/"><span>Before</span>${esc(before.name)}</a><a href="../?realm=${realm}">All of ${factions[realm].name}</a><a href="../${after.id}/"><span>Next</span>${esc(after.name)}</a></nav>
    <div class="closing rise"><p class="lede">${esc(item.name)} is still asleep in its card.</p><a class="play big needs-play" href="${root}">Play free and wake it</a></div>
  </div>
</section>
</main>
${foot(root)}`;
}

// ---- Write everything ---------------------------------------------------------------------------------------------
const put = (path, text) => { mkdirSync(dirname(path), { recursive: true }); writeFileSync(path, text); };
put(join(site, 'index.html'), home());
rmSync(join(site, 'legends'), { recursive: true, force: true });
put(join(site, 'legends', 'index.html'), codex());
for (const item of all) put(join(site, 'legends', item.id, 'index.html'), legend(item));
put(join(site, 'legends.json'), JSON.stringify(all.map(({ id, name, realm, rarity, title, line, sound }) => ({ id, name, realm, rarity, title, line, sound }))));
console.log(`site built: ${all.length} legends, ${all.filter(item => item.story.length).length} with a story, ${all.filter(item => item.living).length} living portraits`);
