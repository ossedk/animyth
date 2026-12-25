// Rival matches: step 0 and 1 of the PvP plan.
// An anonymous device account, a stored deck, and matches against other players' stored decks, played by the computer.
// The server holds the match and decides it: the client sends only its plan for each round.
// Nothing personal is stored: a random id, the two name words the Awakener already has (as numbers), a ready-made look,
// the deck, and the league. No free text, no address, no pictures from the child. Idle accounts are deleted after a year.
import { activity } from './activity.mjs';
import { profileStats, profileReader } from './profile-stats.mjs';
import { cohorts } from './cohorts.mjs';
import { createServer } from 'node:http';
import { DatabaseSync } from 'node:sqlite';
import { createRequire } from 'node:module';
import { randomBytes, randomInt, createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { spawn } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { liveRoutes, deckVersion, cleanPlan, duelView, compatibleDeck, wayHomeClient } from './rival-live.mjs';
import { livePool } from './live-pool.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
if (process.argv[1] === fileURLToPath(import.meta.url)) process.env.ANIMYTH_WAY_HOME ??= '1';
// In production .js files run as ES modules. Shared browser scripts cannot
// rely on the CommonJS require inside cards or battle in that environment.
if (process.env.ANIMYTH_WAY_HOME === '1' || globalThis.AnimythWayHome === true) {
  require('../wayhome-cards.js');
  require('../wayhome-text.js');
  require('../wayhome-assets.js');
}
require('../cards.js');
if (globalThis.Animyth.wayHomeEnabled) {
  require('../wayhome.js');
  require('../wayhome-effects.js');
}
require('../battle.js');
// The pack odds are the game's own published ones: collection.js is loaded once, with nowhere to save, to read them.
globalThis.localStorage ??= { getItem: () => null, setItem() {} };
require('../collection.js');
if (globalThis.Animyth.wayHomeEnabled) require('../wayhome-chapters.js');
const { cards, battle, gifts, calls, keepers, factions, outfits, playable, starters, finishes, editions, forge, collection } = globalThis.Animyth;
const { odds, packSize } = collection;
const { wayHome } = globalThis.Animyth;
const packCards = playable.filter(id => cards[id].wave === 1);

const PORT = Number(process.env.RIVAL_PORT ?? 8767);
const database = process.env.RIVAL_DB ?? join(here, '..', 'rival.sqlite');
const db = new DatabaseSync(database);
const serving = process.argv[1] === fileURLToPath(import.meta.url);
const readProfiles = serving && database !== ':memory:' ? profileReader(database) : null;
db.exec(`
  pragma journal_mode = wal;
  create table if not exists players (
    id text primary key, secret text not null, name0 integer, name1 integer, look text, realm text,
    rating real not null default 1500, rd real not null default 350, vol real not null default 0.06,
    points integer not null default 0, streak integer not null default 0, shield integer not null default 0,
    week text, week_matches integer not null default 0, wins integer not null default 0, matches integer not null default 0,
    defended integer not null default 0, hidden integer not null default 0, created integer not null, seen integer not null);
  create table if not exists decks (player text primary key, deck text not null, build text not null, call text, strength integer not null, updated integer not null);
  create index if not exists world_points on players (points desc, id) where name0 is not null or matches > 0;
  create table if not exists matches (id text primary key, player text not null, rival text, training integer not null, state text not null, started integer not null, done integer not null default 0);
  create index if not exists matches_player on matches (player, started);
  -- The collection, kept by the server: what a player owns, and how long since the last epic and legendary.
  create table if not exists owned (player text primary key, cards text not null, since_epic integer not null default 0, since_legendary integer not null default 0,
    imported integer not null default 0, day text, day_added integer not null default 0, day_packs integer not null default 0);
  -- Packs whose contents the server has decided, waiting to be opened.
  create table if not exists sealed (id text primary key, player text not null, pulls text not null, opened integer not null default 0, made integer not null);
  create index if not exists sealed_player on sealed (player, opened);
  -- Prizes: one piece of the chapter's outfit for a week with three matches, and one chosen card when a chapter ends.
  create table if not exists prizes (player text not null, kind text not null, chapter integer not null, week text not null, league integer not null, options text, chosen text, made integer not null, primary key (player, kind, chapter, week));
`);

// ---- The leagues of the plan: five leagues, three tiers each, 100 points a tier; Legend is an open ladder. ----
export const leagueNames = ['Spark', 'Kindle', 'Blaze', 'Radiant', 'Legend'];
const lossCost = [0, 0, 4, 6, 8];
export const leagueOf = points => Math.min(4, Math.floor(points / 300));
export const standing = points => {
  const league = leagueOf(points);
  return { league, leagueName: leagueNames[league], tier: league === 4 ? null : Math.floor((points % 300) / 100) + 1, into: league === 4 ? points - 1200 : points % 100, points };
};
// What one result does to the visible points. Pure, so it can be tested.
export function score(player, won) {
  const before = leagueOf(player.points);
  let { points, streak, shield } = player, change = 0;
  if (won) {
    streak += 1;
    change = 10 + (before <= 2 ? streak === 2 ? 3 : streak >= 3 ? 6 : 0 : 0);
  } else {
    streak = 0;
    // A fresh league is shielded for three matches, and nobody drops out of a league they reached.
    change = shield > 0 ? 0 : 0 - Math.min(lossCost[before], points - before * 300);
  }
  if (shield > 0) shield -= 1;
  points += change;
  const after = leagueOf(points), promoted = after > before;
  if (promoted) shield = 3;
  return { points, streak, shield, change, promoted };
}

// ---- The hidden strength number (Glicko-2, one match at a time). It never resets and is never shown. ----
export function rate(player, foe, result) {
  const scale = 173.7178, tau = 0.5;
  const mu = (player.rating - 1500) / scale, phi = player.rd / scale, muJ = (foe.rating - 1500) / scale, phiJ = foe.rd / scale;
  const g = 1 / Math.sqrt(1 + 3 * phiJ * phiJ / (Math.PI * Math.PI)), E = 1 / (1 + Math.exp(-g * (mu - muJ)));
  const v = 1 / (g * g * E * (1 - E)), delta = v * g * (result - E), a = Math.log(player.vol * player.vol);
  const f = x => Math.exp(x) * (delta * delta - phi * phi - v - Math.exp(x)) / (2 * (phi * phi + v + Math.exp(x)) ** 2) - (x - a) / (tau * tau);
  let A = a, B = delta * delta > phi * phi + v ? Math.log(delta * delta - phi * phi - v) : (() => { let k = 1; while (f(a - k * tau) < 0) k += 1; return a - k * tau; })();
  let fA = f(A), fB = f(B);
  for (let turn = 0; turn < 60 && Math.abs(B - A) > 1e-6; turn += 1) {
    const C = A + (A - B) * fA / (fB - fA), fC = f(C);
    if (fC * fB <= 0) { A = B; fA = fB; } else fA /= 2;
    B = C; fB = fC;
  }
  const vol = Math.exp(A / 2), phiStar = Math.sqrt(phi * phi + vol * vol), phiNew = 1 / Math.sqrt(1 / (phiStar * phiStar) + 1 / v);
  return { rating: 1500 + scale * (mu + phiNew * phiNew * g * (result - E)), rd: Math.max(60, phiNew * scale), vol };
}

// ---- What a client may send ----
const rarityWeight = { common: 1, rare: 2, epic: 3, legendary: 4 };
export const strength = deck => deck.reduce((sum, id) => sum + rarityWeight[cards[id].rarity], 0);
const giftSlots = Object.keys(gifts), canPlay = new Set(playable);
// Equal footing between two players: a gift counts only in a slot both of them have filled, so more wins never
// carry a built-in edge into a match against someone else. A build stays a way to play, not a way to be stronger.
export function evenBuilds(a, b) {
  const slotOf = id => giftSlots.find(slot => gifts[slot][id]);
  const shared = new Set(a.map(slotOf).filter(slot => b.some(id => slotOf(id) === slot)));
  return [a.filter(id => shared.has(slotOf(id))), b.filter(id => shared.has(slotOf(id)))];
}
// The element a deck plays most, shown before the match so the rival's element never comes as a blind surprise.
export function leadFaction(deck) {
  const count = {};
  for (const id of deck) count[cards[id].faction] = (count[cards[id].faction] ?? 0) + 1;
  return Object.entries(count).sort((x, y) => y[1] - x[1])[0]?.[0] ?? null;
}
function cleanDeck(body) {
  const deck = body?.deck;
  // Twelve different legends, each one a card that can be played.
  if (!Array.isArray(deck) || deck.length !== 12 || new Set(deck).size !== 12 || deck.some(id => typeof id !== 'string' || !canPlay.has(id))) return null;
  const build = Array.isArray(body.build) ? body.build.filter((id, index) => typeof id === 'string' && giftSlots.some(slot => gifts[slot][id]) && body.build.indexOf(id) === index).slice(0, 3) : [];
  // One gift from each slot at most.
  const slots = new Set(build.map(id => giftSlots.find(slot => gifts[slot][id])));
  if (slots.size !== build.length) return null;
  const call = typeof body.call === 'string' && calls[body.call] ? body.call : null;
  return { deck, build, call };
}
// The look is one of the ready-made portraits, or the realm alone. A child's own painted picture never leaves the device.
function cleanLook(body) {
  const realm = typeof body?.realm === 'string' && Object.hasOwn(factions, body.realm) ? body.realm : null, name = body?.name;
  if (!realm || !Array.isArray(name) || name.length !== 2 || name.some(n => !Number.isInteger(n) || n < 0 || n > 23)) return null;
  const portrait = typeof body.portrait === 'string' && /^[a-z]+-[a-z]+-[a-z]+-[a-z]+-[a-z]+(-o-[a-z]+)?$/.test(body.portrait) ? body.portrait : null;
  const outfit = portrait?.includes('-o-') ? portrait.split('-o-')[1] : null;
  if (outfit && !Object.hasOwn(outfits, outfit)) return null;
  return { realm, name, look: portrait };
}

// Cosmetic snapshot at deck submission. Gear and bond are local unlocks, never battle inputs.
// Accept only preset choices. Finishes come from the server collection, editions from starter packs.
function deckDisplay(body, deck, owned) {
  const item = body.artifact;
  const artifact = item && typeof item.material === 'string' && Object.hasOwn(forge.materials, item.material)
    && typeof item.shape === 'string' && Object.hasOwn(forge.shapes, item.shape) && forge.realms.includes(item.realm)
    && Array.isArray(item.name) && item.name.length === 2 && item.name.every((n,i) => Number.isInteger(n) && n >= 0 && n < forge.names[i].length)
    ? { material: item.material, shape: item.shape, realm: item.realm, name: item.name } : null;
  const copies = {};
  for (const id of deck) {
    const { bond, edition, serial } = body.copies?.[id] ?? {};
    const finish = owned[id]?.finish;
    const copy = { finish: typeof finish === 'string' && Object.hasOwn(finishes, finish) ? finish : 'standard' };
    if (Number.isSafeInteger(bond) && bond > 0) copy.bond = Math.min(99999, bond);
    const pin=body.copies?.[id]?.keepsake;
    // A public emblem is cosmetic. Never accept descriptions, private memories or custom art.
    if(!body.hidden && copy.bond>=10 && collection.motifs.includes(pin?.motif))
      copy.keepsake={motif:pin.motif,linked:pin.linked===true,
        greeting:['leap','bow'].includes(pin.greeting)?pin.greeting:null,
        realm:typeof pin.realm==='string' && Object.hasOwn(factions,pin.realm)?pin.realm:null};
    if (edition === 'first' && starters.includes(id)) copy.edition = edition;
    if (edition === 'founder' && id === 'ombi' && Number.isInteger(serial) && serial > 0 && serial <= editions.founder.limit) {
      copy.edition = edition; copy.serial = serial;
    }
    copies[id] = copy;
  }
  const sigil = ['star','moon','leaf','wave','flame','peak','eye','wing'].includes(body.sigil) ? body.sigil : 'star';
  return { artifact, copies, sigil };
}

// Additive changes only. A match from an older release has no reliable deck snapshot.
if (!db.prepare('pragma table_info(matches)').all().some(column => column.name === 'deck_version')) db.exec('alter table matches add column deck_version text');
db.exec(`create table if not exists deck_scores (
  player text not null, version text not null, wins integer not null, matches integer not null,
  primary key (player, version)
)`);
const versionRecord = db.prepare('select wins, matches from deck_scores where player = ? and version = ?');
const recordOf = (id, version) => versionRecord.get(id, version) ?? { wins: 0, matches: 0 };
function deckRecords(row) {
  const active = db.prepare('select deck from decks where player = ?').get(row.id);
  const known = db.prepare('select sum(wins) wins, sum(matches) matches from deck_scores where player = ?').get(row.id);
  return { deckRecord: active ? recordOf(row.id, deckVersion(JSON.parse(active.deck))) : null,
    earlierRecord: { wins: row.wins - (known.wins ?? 0), matches: row.matches - (known.matches ?? 0) } };
}
function expireDeckCache() {
  for (const key of publicCache.keys()) if (key.startsWith('decks:')) publicCache.delete(key);
}
// Later additions to the first tables.
for (const sql of ['alter table decks add column display text', 'alter table matches add column display text', 'alter table matches add column bridge text',
  'alter table owned add column packs integer not null default 0', 'alter table owned add column counted integer not null default 0', 'alter table owned add column claimed_at integer not null default 0',
  'alter table owned add column home_progress text',
  'alter table players add column chapter_no integer not null default 0', 'alter table players add column chapter_matches integer not null default 0',
  'alter table players add column code text', 'alter table players add column login text', 'alter table matches add column friendly integer not null default 0', 'alter table players add column public_name integer not null default 0']) { try { db.exec(sql); } catch {} }
db.exec(`
  create unique index if not exists players_code on players (code);
  create index if not exists players_login on players (login);
  -- Other devices signed in with the save code. Each has its own key.
  create table if not exists devices (secret text primary key, player text not null, made integer not null);
  -- The saved game, only for players who asked for a save code.
  create table if not exists saves (player text primary key, data text not null, version integer not null, updated integer not null);
  -- Friends are one-way: the codes I typed in.
  create table if not exists friends (player text not null, friend text not null, made integer not null, primary key (player, friend));
  -- A parent's e-mail for a saved game. Only a keyed hash of the address is kept: enough to recognise it when the parent types it again.
  create table if not exists parents (player text not null, email text not null, token text, wants text, confirmed integer not null default 0, made integer not null, primary key (player, email));
  create index if not exists parents_email on parents (email);
`);
export const clock = { shift: 0 };
const now = () => Date.now() + clock.shift;
const totals = activity(db, now, cards);
const { metric } = totals;
// Chapters run for eight weeks. Outfit rewards are optional, card qualification works in every chapter.
const EPOCH = Date.UTC(2026, 11, 7), WEEK = 7 * 864e5;
export const chapterOutfits = { 1: 'wavecrest', 2: 'stormfeather' };
export const PIECES = 3;
const chapterOf = (time = now()) => Math.floor((time - EPOCH) / (8 * WEEK)) + 1;
const chapterEnds = chapter => EPOCH + chapter * 8 * WEEK;
const dayOf = (time = now()) => new Date(time).toISOString().slice(0, 10);
const weekOf = (time = now()) => { const day = new Date(time); day.setUTCHours(0, 0, 0, 0); day.setUTCDate(day.getUTCDate() - ((day.getUTCDay() + 6) % 7)); return day.toISOString().slice(0, 10); };
const hash = secret => createHash('sha256').update(secret).digest('hex');
const seeded = seed => { let value = seed >>> 0; return () => ((value = (value * 1664525 + 1013904223) % 4294967296) / 4294967296); };
// The pieces of the current chapter's outfit, each with the league it was won in, and a finished chapter's card waiting to be chosen.
function prizesOf(id) {
  const chapter = chapterOf(), rows = db.prepare("select chapter, week, league from prizes where player = ? and kind = 'piece' order by week").all(id);
  const qualifications = rows.filter(row => row.chapter === chapter).map(row => row.league);
  const pieces = chapterOutfits[chapter] ? qualifications : [];
  // Every chapter whose outfit is complete stays owned.
  const earned = Object.entries(chapterOutfits).filter(([number]) => rows.filter(row => row.chapter === Number(number)).length >= PIECES).map(([, outfit]) => outfit);
  return { chapter, chapterOutfit: chapterOutfits[chapter] ?? null, pieces, pickRarity: qualifications.length ? pickTier(Math.max(...qualifications)) : null, piecesNeeded: PIECES, weeksLeft: Math.max(0, Math.ceil((chapterEnds(chapter) - now()) / WEEK)), outfits: earned, pick: pickFor(id, rows) };
}
// A chapter's Call: ten rival matches in the chapter open it for that player; when the chapter is over it is open to everyone.
export const CALL_MATCHES = 10;
const chapterCall = chapter => Object.keys(calls).find(id => calls[id].chapter === chapter) ?? null;
function callsOf(row) {
  const chapter = chapterOf(), earned = new Set(db.prepare("select chapter from prizes where player = ? and kind = 'call'").all(row.id).map(prize => prize.chapter));
  const open = Object.keys(calls).filter(id => calls[id].chapter && (calls[id].chapter < chapter || earned.has(calls[id].chapter))), now = chapterCall(chapter);
  return { calls: open, callProgress: now && !open.includes(now) ? { id: now, played: row.chapter_no === chapter ? row.chapter_matches : 0, needed: CALL_MATCHES } : null };
}
// When a chapter is over, everyone who won a piece in it chooses one card of three. The three are drawn once and kept.
const pickTier = league => league >= 4 ? 'legendary' : league >= 2 ? 'epic' : 'rare';
function pickFor(id, rows) {
  const chapter = chapterOf(), past = [...new Set(rows.filter(row => row.chapter < chapter).map(row => row.chapter))];
  for (const number of past) {
    let row = db.prepare("select * from prizes where player = ? and kind = 'pick' and chapter = ?").get(id, number);
    if (row?.chosen) continue;
    if (!row) {
      const league = Math.max(...rows.filter(piece => piece.chapter === number).map(piece => piece.league)), tier = pickTier(league), mine = ownedOf(id).cards;
      const all = packCards.filter(card => cards[card].rarity === tier), fresh = all.filter(card => !mine[card]), pool = [...(fresh.length >= 3 ? fresh : all)], options = [];
      while (options.length < 3) options.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
      db.prepare("insert into prizes (player, kind, chapter, week, league, options, made) values (?, 'pick', ?, '', ?, ?, ?)").run(id, number, league, JSON.stringify(options), now());
      row = { options: JSON.stringify(options) };
    }
    return { chapter: number, options: JSON.parse(row.options) };
  }
  return null;
}
const publicPlayer = row => ({ ...standing(row.points), ...deckRecords(row), projectedRarity: pickTier(leagueOf(row.points)), week: row.week === weekOf() ? row.week_matches : 0, weekGoal: 3, wins: row.wins, matches: row.matches, defended: row.defended, hidden: Boolean(row.hidden), publicName: Boolean(row.public_name), ...prizesOf(row.id), ...callsOf(row) });

// ---- The collection on the server ----
const finishRank = finish => finishes[finish]?.order ?? 0;
function ownedOf(id) {
  const row = db.prepare('select * from owned where player = ?').get(id);
  return row ? { ...row, cards: JSON.parse(row.cards) } : { player: id, cards: {}, since_epic: 0, since_legendary: 0, imported: 0, day: null, day_added: 0, day_packs: 0, packs: 0, counted: 0, claimed_at: 0 };
}
function saveOwned(mine) {
  db.prepare(`insert into owned (player, cards, since_epic, since_legendary, imported, day, day_added, day_packs, packs, counted, claimed_at, home_progress) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    on conflict(player) do update set cards = excluded.cards, since_epic = excluded.since_epic, since_legendary = excluded.since_legendary, imported = excluded.imported, day = excluded.day, day_added = excluded.day_added, day_packs = excluded.day_packs,
      packs = excluded.packs, counted = excluded.counted, claimed_at = excluded.claimed_at, home_progress = excluded.home_progress`)
    .run(mine.player, JSON.stringify(mine.cards), mine.since_epic, mine.since_legendary, mine.imported, mine.day, mine.day_added, mine.day_packs, mine.packs, mine.counted, mine.claimed_at, mine.home_progress??null);
}
const today = mine => { if (mine.day !== dayOf()) { mine.day = dayOf(); mine.day_added = 0; mine.day_packs = 0; } return mine; };
// The thirty starter legends belong to everyone.
const owns = (mine, id) => starters.includes(id) || Boolean(mine.cards[id]);
// Tovo joins on opening the story. Replay each subsequent crossing once,
// in order, and keep only the verified progress alongside the cards.
function importHome(player,mine,raw) {
  const requested=wayHome.clean(raw);
  if (!requested.step) return;
  const done=wayHome.clean(JSON.parse(mine.home_progress??'null'));
  const grant=()=>{
    for (const id of wayHome.earned(done)) mine.cards[id]??={copies:1,finish:'standard'};
  };
  const check=(crossing,slot=crossing)=>globalThis.Animyth.homeChapters.verify(crossing,
    requested.proofs?.[slot],id=>owns(mine,id),id=>!calls[id].chapter || callsOf(player).calls.includes(id));
  if (!done.step) done.step=1;
  grant();
  for (let realm=0;realm<6;realm++) {
    const sameChoices=()=>done.picks[realm].every((id,k)=>requested.picks[realm][k]===id);
    for (let j=0;j<3;j++) {
      const crossing=3*realm+j;
      if (done.step===crossing+1 && requested.step>done.step && check(crossing)) {
        done.step++;
        grant();
      }
      const choice=requested.picks[realm][j];
      if (done.step>crossing+1 && done.picks[realm].length===j && choice && sameChoices()) {
        done.picks[realm].push(choice);
        grant();
      }
    }
    if (done.picks[realm].length!==3 || !sameChoices()) continue;
    for (const badge of [0,1]) {
      const bit=1<<badge;
      if ((requested.badges[realm]&bit) && !(done.badges[realm]&bit) && check(3*realm+badge,18+2*realm+badge)) {
        done.badges[realm]|=bit;
        grant();
      }
    }
  }
  if (done.step===19 && !done.companion && requested.companion) {
    done.companion=requested.companion;
    grant();
  }
  mine.home_progress=JSON.stringify(done);
}
function give(mine, pulls) {
  for (const { id, finish } of pulls) {
    const before = mine.cards[id];
    mine.cards[id] = { copies: (before?.copies ?? 0) + 1, finish: !before || finishRank(finish) > finishRank(before.finish) ? finish : before.finish };
  }
}
// One pack, by the game's published odds and pity, favouring legends the player has fewest of.
export function rollPack(mine, random = Math.random) {
  const pick = (table, roll) => { let edge = 0; for (const [value, share] of table) { edge += share; if (roll < edge) return value; } return table.at(-1)[0]; };
  const taken = [];
  return Array.from({ length: packSize }, (_, slot) => {
    let rarity = pick(slot === packSize - 1 ? odds.chance : odds.slot, random());
    if (slot === packSize - 1) {
      if (mine.since_legendary + 1 >= odds.legendaryPity) rarity = 'legendary';
      else if (mine.since_epic + 1 >= odds.epicPity && rarity === 'rare') rarity = 'epic';
      mine.since_legendary = rarity === 'legendary' ? 0 : mine.since_legendary + 1;
      mine.since_epic = rarity === 'rare' ? mine.since_epic + 1 : 0;
    }
    const all = packCards.filter(id => cards[id].rarity === rarity), have = id => (mine.cards[id]?.copies ?? 0) + taken.filter(other => other === id).length;
    const least = Math.min(...all.map(have)), pool = all.filter(id => have(id) === least), roll = random();
    let edge = 0;
    const finish = odds.finish.find(([, share]) => roll < (edge += share))?.[0] ?? 'standard', id = pool[Math.floor(random() * pool.length)];
    taken.push(id);
    return { id, finish };
  });
}
// How much a device may add in a day. Packs are earned by playing, and nobody plays this much.
export const limits = { packsADay: 24, cardsADay: 25, packsHeld: 30, firstPacks: 24, packMinutes: 2, packsAtOnce: 3 };
// The server keeps the count of earned, unopened packs. A device tells how many it has earned in all; the server adds the
// new ones to its own count, but never faster than a game can be played: one for every two minutes, and at most a few
// saved up at once. What does not fit waits and is added later. Returns how many were added now.
export function creditPacks(mine, earned, have = 0) {
  const total = Math.max(0, Math.floor(Number(earned) || 0));
  // The first time, only the packs the game holds right now are new to the server: everything before them is already opened.
  if (!mine.claimed_at) mine.counted = Math.max(0, total - Math.max(0, Math.floor(Number(have) || 0)));
  const fresh = total - mine.counted;
  if (fresh <= 0) return 0;
  const step = limits.packMinutes * 60e3, first = !mine.claimed_at;
  const room = first ? limits.firstPacks : Math.min(limits.packsAtOnce, Math.floor((now() - mine.claimed_at) / step));
  const added = Math.max(0, Math.min(fresh, room, limits.packsHeld - mine.packs));
  mine.packs += added; mine.counted += added;
  // What was more than the hold can take is not owed later: the hold is the most anyone keeps unopened.
  if (mine.packs >= limits.packsHeld) mine.counted = total;
  // `claimed_at` is the moment the saved-up room was last empty.
  mine.claimed_at = first ? now() : Math.max(mine.claimed_at, now() - limits.packsAtOnce * step) + added * step;
  return added;
}

function who(request) {
  const [id, secret] = String(request.headers.authorization ?? '').replace(/^Bearer /, '').split('.');
  if (!id || !secret) return null;
  const row = db.prepare('select * from players where id = ?').get(id);
  if (!row) return null;
  const a = Buffer.from(row.secret, 'hex'), b = Buffer.from(hash(secret), 'hex');
  if (a.length === b.length && timingSafeEqual(a, b)) return row;
  // A device that signed in with the save code has its own key.
  return db.prepare('select 1 from devices where secret = ? and player = ?').get(hash(secret), id) ? row : null;
}

// Rate limits, in memory: new accounts per address, and match starts per player.
const recent = new Map();
function allowed(key, limit, windowMs) {
  const list = (recent.get(key) ?? []).filter(time => now() - time < windowMs);
  if (list.length >= limit) { recent.set(key, list); return false; }
  list.push(now()); recent.set(key, list);
  return true;
}

function findRival(player, mine, home) {
  // Same collection band first; the strength number may be up to 350 apart, or 700 while there are few players.
  const near = reach => db.prepare(`select d.*, p.rating, p.rd, p.points, p.name0, p.name1, p.look, p.realm, p.hidden from decks d join players p on p.id = d.player
    where d.player != ? and abs(d.strength - ?) <= 6 and abs(p.rating - ?) <= ? order by abs(p.rating - ?) limit 8`).all(player.id, mine.strength, player.rating, reach, player.rating)
    .filter(row => compatibleDeck(JSON.parse(row.deck), home));
  let rows = near(350);
  if (!rows.length) rows = near(700);
  // Not the same rival twice in a row.
  const last = db.prepare('select rival from matches where player = ? order by started desc limit 1').get(player.id)?.rival;
  const pool = rows.filter(row => row.player !== last);
  return (pool.length ? pool : rows)[Math.floor(Math.random() * (pool.length || rows.length))] ?? null;
}

const dealRandom = () => randomInt(2 ** 32) / 2 ** 32;
function start(player, mine, found, friendly, body) {
  const bridges = body?.bridgeVersion === 1, home = wayHomeClient(body);
  if ((body?.wayHomeVersion !== undefined && !home) || !compatibleDeck(JSON.parse(mine.deck), home) ||
      (found && !compatibleDeck(JSON.parse(found.deck), home))) return [409, { error: 'room-version' }];
  const league = leagueOf(player.points);
  // No fitting deck: a training rival, and it is always told as one.
  const keeper = keepers[Math.min(keepers.length - 1, league)];
  const foe = found ? JSON.parse(found.deck) : keeper.deck, foeCall = found ? found.call : null;
  // Against another player both builds are evened out; a training rival has none, and the player keeps theirs.
  const [myBuild, foeBuild] = found ? evenBuilds(JSON.parse(mine.build), JSON.parse(found.build)) : [JSON.parse(mine.build), []];
  const display = found?.display && !found.hidden ? JSON.parse(found.display) : {};
  const rival = found
    ? { training: false, friendly, name: found.hidden ? null : [found.name0, found.name1], look: found.hidden ? null : found.look, artifact: display.artifact, sigil: display.sigil, realm: found.realm, faction: leadFaction(foe), ...standing(found.points) }
    : { training: true, keeper: keeper.name, faction: leadFaction(foe), ...standing(league * 300) };
  const state = battle.createMatch(player.matches, {
    deck: JSON.parse(mine.deck), foe, random: dealRandom, bridges, wayHome: home, gifts: [myBuild, foeBuild], calls: [mine.call, foeCall],
    realms: [player.realm, found?.realm ?? null], foeName: 'Rival',
  });
  const id = randomBytes(12).toString('base64url');
  // One open match at a time: an abandoned one is closed without a result.
  db.prepare('update matches set done = 1, bridge = null where player = ? and done = 0').run(player.id);
  // Both deck snapshots survive edits and restarts. Never attach them to a client view.
  const bridge = bridges ? JSON.stringify({ rivalVersion: deckVersion(foe) }) : null;
  db.prepare('insert into matches (id, player, rival, training, state, started, friendly, display, deck_version, bridge) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)').run(id, player.id, found?.player ?? null, found ? 0 : 1, JSON.stringify(state), now(), friendly ? 1 : 0, JSON.stringify(display.copies ?? {}), deckVersion(JSON.parse(mine.deck)), bridge);
  db.prepare('update players set seen = ? where id = ?').run(now(), player.id);
  metric('deck_start');
  return [200, { match: id, state: bridges ? duelView(state, 0) : state, rival }];
}
// A finished match that counts: points, the hidden strength number, the week's three matches, the chapter's outfit piece
// and the chapter's Call. `outcome` is 1, 0 or -1 as this player saw it; `rivalId` is the other player, if there was one.
export function settle(player, outcome, rivalId = null, version = null, computer = null) {
  const won = outcome === 1, before = standing(player.points), week = weekOf(), chapter = chapterOf(), result = outcome === 0 ? null : score(player, won);
  const foe = computer ?? (rivalId ? db.prepare('select rating, rd from players where id = ?').get(rivalId) : null);
  const rated = rate(player, foe ?? { rating: player.rating, rd: 200 }, outcome === 1 ? 1 : outcome === 0 ? 0.5 : 0);
  const weekMatches = (player.week === week ? player.week_matches : 0) + 1, chapterMatches = (player.chapter_no === chapter ? player.chapter_matches : 0) + 1;
  db.prepare('update players set points = ?, streak = ?, shield = ?, rating = ?, rd = ?, vol = ?, week = ?, week_matches = ?, chapter_no = ?, chapter_matches = ?, wins = wins + ?, matches = matches + 1, seen = ? where id = ?')
    .run(result?.points ?? player.points, result?.streak ?? player.streak, result?.shield ?? player.shield, rated.rating, rated.rd, rated.vol, week, weekMatches, chapter, chapterMatches, won ? 1 : 0, now(), player.id);
  refreshBoards();
  if (version) {
    db.prepare(`insert into deck_scores (player, version, wins, matches) values (?, ?, ?, 1)
      on conflict (player, version) do update set wins = wins + excluded.wins, matches = matches + 1`).run(player.id, version, won ? 1 : 0);
    expireDeckCache();
  }
  // The weekly row qualifies the player for a chapter pick even if there is no outfit.
  let prize = null, call = null;
  if (weekMatches === 3) {
    const league = leagueOf(result?.points ?? player.points);
    db.prepare("insert or ignore into prizes (player, kind, chapter, week, league, made) values (?, 'piece', ?, ?, ?, ?)").run(player.id, chapter, week, league, now());
    const have = db.prepare("select count(*) as n from prizes where player = ? and kind = 'piece' and chapter = ?").get(player.id, chapter).n;
    if (chapterOutfits[chapter]) prize = { chapter, outfit: chapterOutfits[chapter], piece: have, needed: PIECES, league, complete: have === PIECES };
  }
  // Ten matches in a chapter open its Call, whatever the league and whoever won.
  if (chapterMatches === CALL_MATCHES && chapterCall(chapter)) {
    db.prepare("insert or ignore into prizes (player, kind, chapter, week, league, made) values (?, 'call', ?, '', ?, ?)").run(player.id, chapter, leagueOf(result?.points ?? player.points), now());
    call = chapterCall(chapter);
  }
  const after = db.prepare('select * from players where id = ?').get(player.id);
  return { prize, call, change: result?.change ?? 0, promoted: Boolean(result?.promoted), streak: after.streak, shielded: (result?.change ?? 0) === 0 && !won && outcome !== 0 && before.league >= 2, before, me: publicPlayer(after), weekDone: weekMatches === 3 };
}
// Codes are typed by children: no letters or digits that look alike, and spaces, dashes and case never matter.
const LETTERS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const code = length => Array.from(randomBytes(length), byte => LETTERS[byte % LETTERS.length]).join('');
const tidy = value => String(value ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 16);
function friendCode(player) {
  if (player.code) return player.code;
  for (let tries = 0; tries < 8; tries += 1) { const mine = code(6); try { db.prepare('update players set code = ? where id = ?').run(mine, player.id); return mine; } catch {} }
  return null;
}
const friendsOf = id => db.prepare(`select p.code, p.name0, p.name1, p.look, p.hidden, p.realm, p.points, (select count(*) from decks d where d.player = p.id) as deck from friends f join players p on p.id = f.friend where f.player = ? order by f.made`).all(id)
  .map(row => ({ code: row.code, name: row.hidden || row.name0 == null ? null : [row.name0, row.name1], look: row.hidden ? null : row.look, realm: row.realm, ready: Boolean(row.deck), ...standing(row.points) }));
export const BOARD = 40, SAVE_LIMIT = 1_800_000;

// ---- A parent's e-mail for a saved game ----
// The address itself is never stored: only a keyed hash, enough to recognise it when the parent types it again.
// The key lives beside the database and never leaves the server.
const keyFile = process.env.RIVAL_DB === ':memory:' ? null : join(dirname(process.env.RIVAL_DB ?? join(here, '..', 'rival.sqlite')), 'parent.key');
const parentKey = (() => {
  if (!keyFile) return randomBytes(32);
  if (!existsSync(keyFile)) writeFileSync(keyFile, randomBytes(32).toString('hex'), { mode: 0o600 });
  return Buffer.from(readFileSync(keyFile, 'utf8').trim(), 'hex');
})();
const cleanEmail = value => { const text = String(value ?? '').trim().toLowerCase(); return text.length <= 254 && /^[^\s@<>"',;:\\]+@[^\s@<>"',;:\\]+\.[a-z0-9-]{2,}$/.test(text) ? text : null; };
const emailHash = email => createHmac('sha256', parentKey).update(email).digest('hex');
const SITE = process.env.RIVAL_SITE ?? 'https://animyth.gg';
// Mail goes out through the server's own sendmail. Tests and a server without mail replace `mail.send`.
export const mail = {
  from: process.env.RIVAL_MAIL_FROM ?? 'Animyth <no-reply@animyth.gg>',
  send(to, subject, text) {
    const child = spawn(process.env.RIVAL_SENDMAIL ?? '/usr/sbin/sendmail', ['-t', '-i'], { stdio: ['pipe', 'ignore', 'ignore'] });
    child.on('error', error => console.error(new Date().toISOString(), 'mail', error.message));
    child.stdin.end(`From: ${mail.from}\nTo: ${to}\nSubject: ${subject}\nMIME-Version: 1.0\nContent-Type: text/plain; charset=utf-8\nAuto-Submitted: auto-generated\n\n${text}\n`);
  },
};
const signature = '\n\nAnimyth\nThis mail was sent because someone typed this address on the "For parents" page. We never send news or adverts to it.';
// Every answer is the same whether or not the address is known, so the page cannot be used to find out who plays.
const SENT = [200, { sent: true }];

// ---- The public Arena page: no account, nothing that points to a player. ----
// The two name words, as the game shows them (awakener.js; the test checks the lists stay the same).
export const nameWords = [
  ['Ember', 'Moon', 'Star', 'River', 'Storm', 'Thorn', 'Sun', 'Frost', 'Sky', 'Stone', 'Dawn', 'Shadow', 'Wild', 'Silver', 'Bright', 'Cloud', 'Iron', 'Spark', 'Tide', 'Leaf', 'Mist', 'Gold', 'Swift', 'Brave'],
  ['walker', 'keeper', 'heart', 'song', 'runner', 'whisper', 'guard', 'seeker', 'rider', 'weaver', 'finder', 'dancer', 'caller', 'watcher', 'wing', 'bloom', 'shield', 'light', 'wanderer', 'dreamer', 'friend', 'tamer', 'sage', 'spark'],
];
// A name and look appear only for a player who switched "show me on the Arena page" on, and never while they hide.
const shown = row => Boolean(row.public_name) && !row.hidden;
const publicName = row => shown(row) && row.name0 != null ? `${nameWords[0][row.name0] ?? nameWords[0][0]}${nameWords[1][row.name1] ?? nameWords[1][0]}` : null;
// Every public answer is kept five minutes, so the page costs the server almost nothing.
export const publicCache = new Map();
const cached = (key, make) => {
  const hit = publicCache.get(key);
  if (hit && now() - hit.at < 300e3) return hit.answer;
  if (publicCache.size > 200) publicCache.clear();
  const answer = make(); publicCache.set(key, { at: now(), answer });
  return answer;
};
const ACTIVE = 14 * 864e5;
const leagueArg = (value, optional = false) => value == null && optional ? null : Number.isInteger(value) && value >= 0 && value <= 4 ? value : undefined;
const pointsIn = league => [league * 300, league === 4 ? 1e9 : league * 300 + 299];
const pool = livePool({db, now, score, strength, seeded});

// A successful /deck sets name0 when the player first enters Rivals. Accounts made
// only for saves never take a place, and the same account has one place on all devices.
const WORLD = 100;
const entrants = 'from players where (name0 is not null or matches > 0)';
const worldSize = db.prepare('select count(*) n ' + entrants);
const worldLeaders = db.prepare('select id,name0,name1,look,points,hidden,public_name ' + entrants + ' order by points desc, id limit ?');
const worldAhead = db.prepare('select count(*) n ' + entrants + ' and points > ?');
function refreshBoards() {
  for (const key of publicCache.keys()) if (key.startsWith('board:') || key.startsWith('season:')) publicCache.delete(key);
}
function worldBoard(viewer) {
  const people = worldSize.get().n;
  const rivals = pool.world(WORLD - people);
  const leaders = worldLeaders.all(WORLD);
  // Stable sort preserves human priority on equal scores. Ties share the same rank.
  leaders.push(...rivals);
  leaders.sort((a,b) => b.points - a.points);
  let rank = 0;
  const rows = leaders.map((row, i) => {
    if (!i || leaders[i-1].points !== row.points) rank = i + 1;
    return { ...row, rank };
  });
  // Beyond the first 100 everyone is human. Compute the viewer's exact rank in
  // the index, including a tie spanning the cutoff, without sending every account.
  if (viewer && people > WORLD && (viewer.name0 != null || viewer.matches > 0) && !rows.some(row => row.id === viewer.id)) {
    rows.push({ ...viewer, rank: worldAhead.get(viewer.points).n + 1 });
  }
  return { total:people + rivals.length, rows:rows.map(row => {
    const place = { rank:row.rank, ...standing(row.points) };
    if (!viewer) return { ...place, name:publicName(row), look:shown(row) ? row.look : null };
    const me = row.id === viewer.id, visible = me || !row.hidden;
    return { ...place, me, name:visible && row.name0 != null ? [row.name0,row.name1] : null, look:visible ? row.look : null };
  }) };
}
// Older clients and the website's per-league tabs still show recent results only.
// Retired rivals must not return through one of these views.
function leagueRivals(low, high, slots) {
  if (slots <= 0) return [];
  const limit = pool.limit(), since = now() - ACTIVE;
  return pool.world(WORLD - worldSize.get().n)
    .filter(row => row.played > since && row.index < limit && row.points >= low && row.points <= high)
    .sort((a,b) => b.points - a.points || a.index - b.index).slice(0, slots);
}

const routes = {
  // A new anonymous account. The secret is shown once and kept on the device.
  // Sign in on another device with the save code. The device gets its own key; the code itself is never stored.
  'POST /login': (body, request) => {
    if (!allowed('login:' + (request.headers['x-forwarded-for'] ?? request.socket.remoteAddress), 8, 3600e3)) return [429, { error: 'slow' }];
    const typed = tidy(body?.code), player = typed.length === 12 ? db.prepare('select id from players where login = ?').get(hash(typed)) : null;
    if (!player) return [404, { error: 'code' }];
    const secret = randomBytes(24).toString('base64url');
    db.prepare('insert into devices (secret, player, made) values (?, ?, ?)').run(hash(secret), player.id, now());
    const row = db.prepare('select data, version from saves where player = ?').get(player.id);
    return [200, { id: player.id, secret, version: row?.version ?? 0, data: row ? JSON.parse(row.data) : null }];
  },
  'POST /account': (body, request) => {
    if (!allowed('new:' + (request.headers['x-forwarded-for'] ?? request.socket.remoteAddress), 6, 3600e3)) return [429, { error: 'slow' }];
    const id = randomBytes(9).toString('base64url'), secret = randomBytes(24).toString('base64url');
    db.prepare('insert into players (id, secret, created, seen) values (?, ?, ?, ?)').run(id, hash(secret), now(), now());
    return [200, { id, secret }];
  },
  'POST /deck': (body, request, player) => {
    const deck = cleanDeck(body), look = cleanLook(body);
    if (!deck || !look) return [400, { error: 'deck' }];
    if (!compatibleDeck(deck.deck,wayHomeClient(body))) return [409, { error: 'room-version' }];
    // Only legends the server knows this player owns. The game answers by sending what it has, within the day's limit.
    const mine = ownedOf(player.id), missing = deck.deck.filter(id => !owns(mine, id));
    if (missing.length) return [409, { error: 'cards', missing }];
    // A chapter's Call only once it is open for this player; until then the deck is stored with Guard.
    if (deck.call && calls[deck.call].chapter && !callsOf(player).calls.includes(deck.call)) deck.call = 'guard';
    // A cached deck on another device cannot opt someone back in. Only the explicit /hide switch may do that.
    const hidden = Boolean(player.hidden || body.hidden);
    if (hidden && !player.hidden) publicCache.clear();
    if (player.name0 == null || player.name0 !== look.name[0] || player.name1 !== look.name[1] ||
        player.look !== look.look || player.seen <= now() - ACTIVE) refreshBoards();
    db.prepare('update players set name0 = ?, name1 = ?, look = ?, realm = ?, hidden = ?, seen = ? where id = ?').run(look.name[0], look.name[1], look.look, look.realm, hidden ? 1 : 0, now(), player.id);
    db.prepare('insert into decks (player, deck, build, call, strength, updated, display) values (?, ?, ?, ?, ?, ?, ?) on conflict(player) do update set deck = excluded.deck, build = excluded.build, call = excluded.call, strength = excluded.strength, updated = excluded.updated, display = excluded.display')
      .run(player.id, JSON.stringify(deck.deck), JSON.stringify(deck.build), deck.call, strength(deck.deck), now(), JSON.stringify(deckDisplay({ ...body,hidden }, deck.deck, mine.cards)));
    expireDeckCache();
    return [200, { me: publicPlayer(db.prepare('select * from players where id = ?').get(player.id)) }];
  },
  'POST /me': (body, request, player) => routes['GET /me'](body, request, player),
  'GET /me': (body, request, player) => {
    const defended = player.defended;
    if (defended) db.prepare('update players set defended = 0 where id = ?').run(player.id);
    return [200, { me: { ...publicPlayer(player), defended } }];
  },
  'POST /match': (body, request, player) => {
    const mine = db.prepare('select * from decks where player = ?').get(player.id);
    if (!mine) return [400, { error: 'deck' }];
    if (!allowed('match:' + player.id, 12, 600e3)) return [429, { error: 'slow' }];
    return start(player, mine, findRival(player, mine, wayHomeClient(body)), false, body);
  },
  // A friendly match against a friend's stored deck. It changes no points, no league and no weekly count.
  'POST /friend/match': (body, request, player) => {
    const mine = db.prepare('select * from decks where player = ?').get(player.id);
    if (!mine) return [400, { error: 'deck' }];
    if (!allowed('match:' + player.id, 12, 600e3)) return [429, { error: 'slow' }];
    const found = db.prepare(`select d.*, p.rating, p.rd, p.points, p.name0, p.name1, p.look, p.realm, p.hidden from friends f join players p on p.id = f.friend join decks d on d.player = p.id
      where f.player = ? and p.code = ?`).get(player.id, tidy(body?.code));
    return found ? start(player, mine, found, true, body) : [404, { error: 'friend' }];
  },
  // One round: the player's plan in, the rival's plan out. The server's own copy of the match is the one that counts.
  'POST /round': (body, request, player) => {
    const row = db.prepare('select * from matches where id = ? and player = ?').get(String(body?.match ?? ''), player.id);
    if (!row) return [404, { error: 'match' }];
    const state = JSON.parse(row.state), bridge = row.bridge && JSON.parse(row.bridge);
    if (bridge) {
      if (body.bridgeVersion !== 1 || (state.wayHome && !wayHomeClient(body))) return [409, { error: 'room-version' }];
      // Lost answer on a phone? Return exactly the locked turn (including the
      // original plan), never play a second turn or reroll an overtime hand.
      if (bridge.turn === body.round && bridge.answer)
        return [200, { ...bridge.answer, next: duelView(state, 0) }];
      if (body.round !== state.round) return [409, { error: 'round' }];
    }
    if (row.done) return [404, { error: 'match' }];
    const mine = cleanPlan(body.plan, state.bridges, state.wayHome);
    if (!mine) return [400, { error: 'plan' }];
    let bot, next;
    try { bot = battle.choosePlan(state, 1); next = battle.resolveRound(state, [mine, bot], false); } catch { return [400, { error: 'plan' }]; }
    const display = JSON.parse(row.display ?? '{}');
    const copies = Object.fromEntries(bot.plays.filter(play => display[play.id]).map(({ id }) => [id, display[id]]));
    const answer = { bot, copies };
    if (bridge) {
      const [own, foe] = state.sides;
      answer.mine = mine;
      answer.draws = own.deck.slice(0, own.deck.length - next.state.sides[0].deck.length);
      if (bot.plays.some(play => play.id === foe.discount)) answer.discount = foe.discount;
      if (state.round === 6 && next.state.outcome === 0)
        next.state = battle.openOvertime(next.state, [row.deck_version.split('.'), bridge.rivalVersion.split('.')], dealRandom);
      bridge.turn = state.round;
      bridge.answer = answer;
    }
    const outcome = next.state.outcome;
    // Keep the result, standings and retry receipt in a single durable commit.
    db.exec('begin immediate');
    try {
      if (outcome === null) answer.round = next.state.round;
      else {
        answer.outcome = outcome;
        if (row.friendly) answer.result = { friendly: true, change: 0, me: publicPlayer(player) };
        else {
          if (row.rival && outcome === -1) db.prepare('update players set defended = defended + 1 where id = ?').run(row.rival);
          answer.result = settle(player, outcome, row.rival, row.deck_version);
        }
      }
      db.prepare('update matches set state = ?, done = ?, bridge = ? where id = ?')
        .run(JSON.stringify(next.state), Number(outcome !== null), bridge ? JSON.stringify(bridge) : null, row.id);
      db.exec('commit');
    } catch (error) { db.exec('rollback'); throw error; }
    // Count only accepted, committed rounds. Retried requests returned above.
    metric('deck_round');
    const plays = next.state.history.at(-1)?.events?.filter(e=>e.type==='play' && e.side===0 && Object.hasOwn(cards,e.id)) ?? [];
    if (plays.length && !state.history.some(r=>r.events.some(e=>e.type==='play' && e.side===0))) metric('deck_active');
    for (const e of plays) metric('deck_card_'+e.id);
    const pairs=new Set();
    for(let i=0;i<plays.length;i++) for(let j=i+1;j<plays.length;j++)
      pairs.add([cards[plays[i].id].faction,cards[plays[j].id].faction].sort().join('_'));
    for (const pair of pairs) metric('deck_pair_'+pair);
    if(outcome!==null)metric(outcome===1?'deck_win':outcome===-1?'deck_loss':'deck_draw');
    if (bridge) answer.next = duelView(next.state, 0);
    return [200, answer];
  },
  // What the game on this device owns, sent the first time whole, and later only as a small top-up for packs opened offline.
  'POST /collection': (body, request, player) => {
    const mine = today(ownedOf(player.id)), sent = body?.cards;
    if (!sent || typeof sent !== 'object' || Array.isArray(sent)) return [400, { error: 'cards' }];
    let room = mine.imported ? limits.cardsADay - mine.day_added : Infinity, held = 0;
    for (const id of packCards) {
      const entry = sent[id]; if (!entry) continue;
      const copies = Math.min(99, Math.max(0, Math.floor(Number(entry.copies) || 0))), finish = finishes[entry.finish] ? entry.finish : 'standard';
      const before = mine.cards[id], extra = copies - (before?.copies ?? 0);
      if (extra <= 0) continue;
      const take = Math.min(extra, room);
      if (take <= 0) { held += extra; continue; }
      if (take < extra) held += extra - take;
      // A top-up never brings a finer finish than the server gave: those come from packs the server rolled.
      mine.cards[id] = { copies: (before?.copies ?? 0) + take, finish: mine.imported ? before?.finish ?? 'standard' : finish };
      if (mine.imported) { room -= take; mine.day_added += take; }
    }
    if (wayHome && wayHomeClient(body) && body.wayHome) importHome(player,mine,body.wayHome);
    mine.imported = 1;
    saveOwned(mine);
    return [200, { owned: Object.keys(mine.cards).length, held }];
  },
  // Decide the contents of the packs the player has earned. Packs already decided and not yet opened come back unchanged.
  'POST /packs/seal': (body, request, player) => {
    const asked = Math.min(6, Math.max(0, Math.floor(Number(body?.count) || 0))), mine = today(ownedOf(player.id));
    const waiting = db.prepare('select id, pulls from sealed where player = ? and opened = 0 order by made').all(player.id).map(row => ({ id: row.id, pulls: JSON.parse(row.pulls) }));
    // The count that matters is the server's own. `earned` is every pack this game has ever earned; an older game sends only how many it holds.
    const have = Math.max(0, Math.floor(Number(body?.have ?? asked) || 0) - waiting.length);
    creditPacks(mine, body?.earned ?? mine.counted + Math.max(0, asked - waiting.length - mine.packs), have);
    const want = Math.min(asked, waiting.length + mine.packs);
    // Later packs are rolled as if the earlier ones were already opened, so duplicate protection holds across them.
    const ahead = structuredClone(mine); for (const pack of waiting) give(ahead, pack.pulls);
    while (waiting.length < want && mine.day_packs < limits.packsADay) {
      const pulls = rollPack(ahead), id = randomBytes(9).toString('base64url');
      give(ahead, pulls); mine.since_epic = ahead.since_epic; mine.since_legendary = ahead.since_legendary; mine.day_packs += 1; mine.packs -= 1;
      db.prepare('insert into sealed (id, player, pulls, made) values (?, ?, ?, ?)').run(id, player.id, JSON.stringify(pulls), now());
      waiting.push({ id, pulls });
    }
    saveOwned(mine);
    return [200, { packs: waiting.slice(0, want), held: mine.packs + waiting.length }];
  },
  'POST /packs/open': (body, request, player) => {
    const row = db.prepare('select * from sealed where id = ? and player = ? and opened = 0').get(String(body?.id ?? ''), player.id);
    if (!row) return [404, { error: 'pack' }];
    const mine = ownedOf(player.id); give(mine, JSON.parse(row.pulls)); saveOwned(mine);
    db.prepare('update sealed set opened = 1 where id = ?').run(row.id);
    metric('pack_open');
    return [200, { opened: true }];
  },
  // The card chosen when a chapter ends: one of the three that were drawn for this player.
  'POST /pick': (body, request, player) => {
    const row = db.prepare("select * from prizes where player = ? and kind = 'pick' and chapter = ? and chosen is null").get(player.id, Number(body?.chapter));
    const id = String(body?.id ?? '');
    if (!row || !JSON.parse(row.options).includes(id)) return [400, { error: 'pick' }];
    const mine = ownedOf(player.id); give(mine, [{ id, finish: 'foil' }]); saveOwned(mine);
    db.prepare("update prizes set chosen = ? where player = ? and kind = 'pick' and chapter = ?").run(id, player.id, row.chapter);
    return [200, { card: { id, finish: 'foil' }, me: publicPlayer(db.prepare('select * from players where id = ?').get(player.id)) }];
  },
  // ---- Friends: a six-character code, typed in. Nobody can be searched for. ----
  'POST /friends': (body, request, player) => [200, { code: friendCode(player), friends: friendsOf(player.id) }],
  'POST /friend/add': (body, request, player) => {
    if (!allowed('friend:' + player.id, 10, 3600e3)) return [429, { error: 'slow' }];
    const friend = db.prepare('select id from players where code = ?').get(tidy(body?.code));
    if (!friend || friend.id === player.id) return [404, { error: 'friend' }];
    if (db.prepare('select count(*) as n from friends where player = ?').get(player.id).n >= 30) return [409, { error: 'full' }];
    db.prepare('insert or ignore into friends (player, friend, made) values (?, ?, ?)').run(player.id, friend.id, now());
    return [200, { code: friendCode(player), friends: friendsOf(player.id) }];
  },
  'POST /friend/remove': (body, request, player) => {
    db.prepare('delete from friends where player = ? and friend = (select id from players where code = ?)').run(player.id, tidy(body?.code));
    return [200, { code: friendCode(player), friends: friendsOf(player.id) }];
  },
  // World standings and the previous weekly group for older game clients.
  'POST /board': (body, request, player) => {
    const league = leagueOf(player.points), low = league * 300, high = league === 4 ? 1e9 : low + 299, week = weekOf();
    if (body?.scope === 'world') return [200, {
      league, leagueName: leagueNames[league], publicName: Boolean(player.public_name), hidden: Boolean(player.hidden), ...worldBoard(player),
    }];
    const all = db.prepare('select id, name0, name1, look, points, hidden from players where points between ? and ? and (matches > 0 or id = ?) and seen > ?').all(low, high, player.id, now() - 14 * 864e5);
    // Groups of forty, shuffled anew each week.
    const order = all.map(row => [hash(row.id + week), row]).sort((a, b) => a[0] < b[0] ? -1 : 1).map(pair => pair[1]);
    const group = Math.floor(order.findIndex(row => row.id === player.id) / BOARD), rows = order.slice(group * BOARD, (group + 1) * BOARD);
    rows.push(...leagueRivals(low,high,BOARD-rows.length));
    rows.sort((a,b)=>b.points-a.points);
    return [200, { league, leagueName: leagueNames[league], publicName: Boolean(player.public_name), hidden: Boolean(player.hidden), rows: rows.map(row => ({ me: row.id === player.id, name: row.hidden && row.id !== player.id ? null : row.name0 == null ? null : [row.name0, row.name1], look: row.hidden && row.id !== player.id ? null : row.look, ...standing(row.points) })) }];
  },
  // ---- Saving the game, only for those who ask: a save code moves it to another device or browser. ----
  'POST /save/code': (body, request, player) => {
    if (!allowed('code:' + player.id, 5, 3600e3)) return [429, { error: 'slow' }];
    const mine = code(12);
    db.prepare('update players set login = ? where id = ?').run(hash(mine), player.id);
    return [200, { code: mine.replace(/(.{4})(?=.)/g, '$1-') }];
  },
  'POST /save/put': (body, request, player) => {
    if (!player.login) return [403, { error: 'code' }];
    const data = body?.data;
    if (!data || typeof data !== 'object' || Array.isArray(data) || !Object.entries(data).every(([key, value]) => key.startsWith('animyth.') && key.length < 60 && typeof value === 'string')) return [400, { error: 'save' }];
    const text = JSON.stringify(data);
    if (text.length > SAVE_LIMIT) return [413, { error: 'large' }];
    const have = db.prepare('select version from saves where player = ?').get(player.id)?.version ?? 0;
    // Another device saved in between: this one must take that save first.
    if (Number(body.base) !== have) return [409, { error: 'behind', version: have }];
    db.prepare('insert into saves (player, data, version, updated) values (?, ?, ?, ?) on conflict(player) do update set data = excluded.data, version = excluded.version, updated = excluded.updated').run(player.id, text, have + 1, now());
    return [200, { version: have + 1 }];
  },
  'POST /save/get': (body, request, player) => {
    const row = db.prepare('select data, version from saves where player = ?').get(player.id);
    const parent = Boolean(db.prepare('select 1 from parents where player = ? and confirmed = 1').get(player.id));
    if (!row) return [200, { version: 0, saving: Boolean(player.login), parent }];
    return [200, body?.only === 'version' ? { version: row.version, saving: Boolean(player.login), parent } : { version: row.version, saving: Boolean(player.login), parent, data: JSON.parse(row.data) }];
  },
  // Stop saving: the save, the code and every other device's key are removed. This device keeps playing.
  'POST /save/stop': (body, request, player) => {
    db.prepare('delete from saves where player = ?').run(player.id); db.prepare('delete from devices where player = ?').run(player.id); db.prepare('delete from parents where player = ?').run(player.id);
    db.prepare('update players set login = null where id = ?').run(player.id);
    return [200, { stopped: true }];
  },
  // ---- A parent's e-mail, typed on the "For parents" page (never in the game) ----
  // Connect: the save code proves which save, and a link in a mail proves the address. Nothing is kept until the link is opened.
  'POST /parent/add': (body, request) => {
    const email = cleanEmail(body?.email), typed = tidy(body?.code);
    if (!email || typed.length !== 12) return [400, { error: 'form' }];
    const player = db.prepare('select id from players where login = ?').get(hash(typed));
    if (!player) return [404, { error: 'code' }];
    if (!allowed('mail:' + emailHash(email), 3, 3600e3) || !allowed('mail', 60, 3600e3)) return [429, { error: 'slow' }];
    const token = randomBytes(18).toString('base64url');
    db.prepare(`insert into parents (player, email, token, wants, confirmed, made) values (?, ?, ?, 'add', 0, ?)
      on conflict(player, email) do update set token = excluded.token, wants = 'add', made = excluded.made`).run(player.id, emailHash(email), hash(token), now());
    mail.send(email, 'Confirm your e-mail for an Animyth save', `Someone asked to connect this address to a saved Animyth game, so that a new save code can be sent here if the code is lost.\n\nIf that was you, open this link within 24 hours:\n${SITE}/parents/?confirm=${token}\n\nIf it was not you, do nothing. The address is not kept.${signature}`);
    return SENT;
  },
  // The link from a mail: it confirms an address, or removes it.
  'POST /parent/confirm': body => {
    const row = db.prepare('select * from parents where token = ? and made > ?').get(hash(String(body?.token ?? '')), now() - 864e5);
    if (!row) return [404, { error: 'link' }];
    if (row.wants === 'remove') { db.prepare('delete from parents where email = ?').run(row.email); return [200, { removed: true }]; }
    db.prepare('update parents set confirmed = 1, token = null, wants = null where player = ? and email = ?').run(row.player, row.email);
    return [200, { confirmed: true }];
  },
  // A lost save code: every save this address is confirmed for gets a new code, sent to the address. The old codes stop working;
  // devices that are already signed in keep their own keys.
  'POST /parent/lost': body => {
    const email = cleanEmail(body?.email);
    if (!email) return [400, { error: 'form' }];
    if (!allowed('mail:' + emailHash(email), 3, 3600e3) || !allowed('mail', 60, 3600e3)) return [429, { error: 'slow' }];
    const rows = db.prepare('select p.id, p.name0, p.name1, p.points from parents x join players p on p.id = x.player where x.email = ? and x.confirmed = 1 and p.login is not null limit 6').all(emailHash(email));
    if (!rows.length) return SENT;
    const lines = rows.map(row => {
      const fresh = code(12);
      db.prepare('update players set login = ? where id = ?').run(hash(fresh), row.id);
      return `${row.name0 == null ? 'A saved game' : nameWords[0][row.name0] + nameWords[1][row.name1]} (${standing(row.points).leagueName} league): ${fresh.replace(/(.{4})(?=.)/g, '$1-')}`;
    });
    mail.send(email, 'Your new Animyth save code', `Here ${lines.length === 1 ? 'is a new save code' : 'are new save codes'} for the saved ${lines.length === 1 ? 'game' : 'games'} connected to this address:\n\n${lines.join('\n')}\n\nIn the game, open Save and choose "I have a save code". The old ${lines.length === 1 ? 'code no longer works' : 'codes no longer work'}. Devices that are already signed in keep working.\n\nIf you did not ask for this, someone typed your address on our page. They did not see the ${lines.length === 1 ? 'code' : 'codes'}; ${lines.length === 1 ? 'it was' : 'they were'} only sent here.${signature}`);
    return SENT;
  },
  // Take the address away again: a link in a mail, so nobody else can do it.
  'POST /parent/remove': body => {
    const email = cleanEmail(body?.email);
    if (!email) return [400, { error: 'form' }];
    if (!allowed('mail:' + emailHash(email), 3, 3600e3) || !allowed('mail', 60, 3600e3)) return [429, { error: 'slow' }];
    const known = db.prepare('select 1 from parents where email = ? and confirmed = 1').get(emailHash(email));
    if (!known) return SENT;
    const token = randomBytes(18).toString('base64url');
    db.prepare("update parents set token = ?, wants = 'remove', made = ? where email = ? and confirmed = 1").run(hash(token), now(), emailHash(email));
    mail.send(email, 'Remove your e-mail from Animyth', `Open this link within 24 hours to remove this address from every saved Animyth game it is connected to:\n${SITE}/parents/?confirm=${token}\n\nThe saved games themselves are not touched. If you did not ask for this, do nothing.${signature}`);
    return SENT;
  },
  // Hide my name and look from others, or show them again.
  'POST /hide': (body, request, player) => { db.prepare('update players set hidden = ? where id = ?').run(body?.hidden ? 1 : 0, player.id); publicCache.clear(); return [200, { hidden: Boolean(body?.hidden) }]; },
  // Show my name and hero on the public Arena page. Off until the player turns it on.
  'POST /public-name': (body, request, player) => { db.prepare('update players set public_name = ? where id = ?').run(body?.on === true ? 1 : 0, player.id); publicCache.clear(); return [200, { publicName: body?.on === true }]; },
  // ---- The public Arena page. Open to anyone: no ids, codes, strength numbers or times, and names only for those who asked. ----
  'POST /public/season': () => [200, cached('season:' + weekOf(), () => {
    const week = weekOf(), chapter = chapterOf(), counts = [0, 0, 0, 0, 0];
    for (const row of db.prepare('select points from players where matches > 0 and seen > ?').all(now() - ACTIVE)) counts[leagueOf(row.points)] += 1;
    return { week, weekEnds: Date.parse(week) + WEEK, chapter, chapterOutfit: chapterOutfits[chapter] ?? null, weeksLeft: Math.max(0, Math.ceil((chapterEnds(chapter) - now()) / WEEK)),
      leagues: leagueNames.map((name, league) => ({ league, name, players: counts[league] })) };
  })],
  'POST /public/board': body => {
    if (body?.scope === 'world') return [200, cached('board:world', () => worldBoard())];
    const league = leagueArg(body?.league);
    if (league === undefined) return [400, { error: 'league' }];
    return [200, cached('board:' + league + ':' + pool.limit(), () => {
      const rows = db.prepare('select name0, name1, look, points, hidden, public_name from players where points between ? and ? and matches > 0 and seen > ? order by points desc limit 100').all(...pointsIn(league), now() - ACTIVE);
      rows.push(...leagueRivals(...pointsIn(league),100-rows.length));
      rows.sort((a,b)=>b.points-a.points);
      // Equal points share a place.
      let rank = 0;
      return { league, leagueName: leagueNames[league], week: weekOf(), rows: rows.map((row, index) => {
        if (!index || rows[index - 1].points !== row.points) rank = index + 1;
        const { tier, into } = standing(row.points);
        return { rank, name: publicName(row), look: shown(row) ? row.look ?? null : null, points: row.points, tier, into };
      }) };
    })];
  },
  'POST /public/decks': body => {
    const league = leagueArg(body?.league, true);
    if (league === undefined) return [400, { error: 'league' }];
    const home = wayHomeClient(body);
    return [200, cached('decks:' + (home ? 'home:' : '') + league, () => {
      const [low, high] = league === null ? [0, 1e9] : pointsIn(league);
      const rows = db.prepare('select d.deck, d.call, p.points, p.id from decks d join players p on p.id = d.player where p.matches > 0 and p.seen > ? and p.points between ? and ? order by p.points desc, p.wins desc limit 300').all(now() - ACTIVE, low, high);
      // The same twelve legends are one deck, whoever plays them; its wins and matches are those of everyone who does.
      const decks = new Map();
      for (const row of rows) {
        const cardsOf = JSON.parse(row.deck), key = deckVersion(cardsOf), have = decks.get(key);
        if (!compatibleDeck(cardsOf, home)) continue;
        const { wins, matches } = recordOf(row.id, key);
        if (have) { have.wins += wins; have.matches += matches; continue; }
        if (decks.size >= 12) continue;
        const { league: at, leagueName } = standing(row.points);
        decks.set(key, { cards: cardsOf, call: row.call ?? null, league: at, leagueName, wins, matches });
      }
      return { week: weekOf(), decks: [...decks.values()] };
    })];
  },
  // Delete everything about this account, at once.
  'POST /forget': (body, request, player) => {
    forgetLive(player.id);
    for (const sql of ['delete from deck_scores where player = ?', 'delete from matches where player = ?', 'delete from decks where player = ?', 'delete from owned where player = ?', 'delete from sealed where player = ?', 'delete from prizes where player = ?', 'delete from saves where player = ?', 'delete from devices where player = ?', 'delete from parents where player = ?', 'delete from friends where player = ? or friend = ?', 'delete from live where a = ? or b = ?', 'delete from players where id = ?']) db.prepare(sql).run(...Array(sql.split('?').length - 1).fill(player.id));
    db.prepare('update matches set rival = null where rival = ?').run(player.id);
    publicCache.clear();
    return [200, { forgotten: true }];
  },
};

// Live matches (two players at the same time) have their own file.
const { forgetLive, liveSummary, ...liveHandlers } = liveRoutes({ db, now, metric, allowed, tidy, standing, settle, publicPlayer, battle, seeded, evenBuilds, leadFaction, pool,
  refreshBoards,
});
Object.assign(routes, liveHandlers);

// Keep the legacy report schema for the archive. New diagnostics keep only
// the last technical fault, without hardware, UA, play history or account.
db.exec('create table if not exists trails (id integer primary key, at integer, kind text, version text, device text, lasted integer, trail text)');
const short = (value, most) => String(value ?? '').replace(/[^\x20-\x7e]/g, '').slice(0, most);
function formOf(device) {
  if (['mobile','desktop','tablet','unknown'].includes(device.form)) return device.form;
  const ua = device.ua ?? '';
  if (/iPad|Tablet|Android(?!.*Mobile)/i.test(ua)) return 'tablet';
  if (/Mobile|iPhone|iPod|Android/i.test(ua)) return 'mobile';
  return /Windows|Macintosh|Linux|CrOS|X11/i.test(ua) ? 'desktop' : 'unknown';
}
// Keep only known release files, including when a legacy tab sends a free-form message.
const diagnosticScripts = new Set([
  'app.js','arena.bundle.js','art-ready.js','art-stamps.js','awakener.js','battle.js',
  'book.js','campaign.js','card-face.js','card-lesson.js','cards.js','chapter-cinema.js',
  'chapter-score.js','chronicle.js','collection.js','crossings.js','daily.js','deck-tools.js',
  'depth-card.js','echo.js','experiments.js','funnel.js','ghost.js','globe.bundle.js',
  'intro.js','journey.js','legend-lines.js','live.js','living-portraits.js','locale-en.js',
  'locale.js','lore.js','placement.js','portal.js','replay.js','rival.js',
  'rules.js','save.js','showcase.js','sound.js','stage.js','studio.js',
  'tide.js','trail.js','unbox.js','wayhome.js','wayhome-effects.js','wayhome-cards.js','wayhome-text.js',
  'wayhome-assets.js','wayhome-combos.js','wayhome-chapters.js','compat.js','highlight.js','home-arrival.js',
]);
// The CrazyGames package joins its scripts into files named after their contents. Their names say nothing of a player.
const knownScript = name => diagnosticScripts.has(name) || /^portal-\d{1,2}-[0-9a-f]{12}\.js$/.test(name);
const errorClass = /^(?:Type|Syntax|Range|Reference|URI|Eval)?Error$/;
function fault(kind, steps) {
  if(kind==='crash')return [0,'crash',''];
  if(kind==='lost') {
    const canvas=steps.findLast(e=>e?.[1]==='gl-lost')?.[2];
    return [0,'gl-lost',['world-canvas','arenaCanvas'].includes(canvas)?canvas:'canvas'];
  }
  const last=steps.findLast(e=>['load-failed','error','rejected','model-failed'].includes(e?.[1]));
  const note=short(last?.[2],100);
  if(last?.[1]==='model-failed')return [0,'model-failed',''];
  if(last?.[1]==='load-failed')return [0,'load-failed',knownScript(note)?note:''];
  if(last?.[1]==='rejected')return [0,'rejected',errorClass.test(note)?note:'Error'];
  const hit=/^(\w+) @ ([a-z0-9.-]+):(\d{1,6})$/.exec(note);
  return [0,'error',hit && errorClass.test(hit[1]) && (hit[2]==='page' || knownScript(hit[2]))?note:'Error'];
}
export function trail(body, request) {
  if (!['crash','error','lost'].includes(body?.kind) || !Array.isArray(body.trail) || !body.trail.length) return [400,{error:'trail'}];
  // Short-lived abuse prevention only. No such key reaches either database table.
  if (!allowed('diagnostic:'+(request?.headers?.['x-forwarded-for'] ?? request?.socket?.remoteAddress),20,60e3)) return [429,{error:'many'}];
  const source = request?.headers?.['x-animyth-source']==='portal'?'portal':'site';
  const version = /^[a-z][a-z-]{0,15}-\d{1,3}$/.test(body.version) ? body.version : '';
  db.prepare('insert into trails (at, kind, version, device, lasted, trail) values (?, ?, ?, ?, ?, ?)')
    .run(now(),body.kind,version,JSON.stringify({source,form:formOf({form:request?.headers?.['x-fault-platform']})}),0,JSON.stringify([fault(body.kind,body.trail.slice(-40))]));
  return [200,{kept:true}];
}

// The old counters and small-group suppression remain readable, but new
// browsers never contribute to the old day/device or receipt-based cohorts.
db.exec('create table if not exists counts (day text not null, source text not null, step text not null, n integer not null default 0, primary key (day, source, step))');
const acquisition = cohorts(db);
const countDay = (at = now()) => new Date(at).toISOString().slice(0, 10);
export function count(body, request) {
  if(request?.headers?.['x-animyth-source']==='portal')return [403,{error:'source'}];
  if (!allowed('count:' + (request?.headers?.['x-forwarded-for'] ?? request?.socket?.remoteAddress),90,60e3)) return [429, {error:'slow'}];
  const counted=totals.playtest(body);
  return counted ? [200,{counted}] : [400,{error:'events'}];
}

// The owner's panel. Its key lives beside the database (admin.key, made on first start) and never leaves the server
// in an answer; whoever holds it may read the figures below. Nothing here can change a player or the game.
const adminKeyFile = process.env.RIVAL_DB === ':memory:' ? null : join(dirname(process.env.RIVAL_DB ?? join(here, '..', 'rival.sqlite')), 'admin.key');
const adminKey = (() => {
  if (!adminKeyFile) return process.env.RIVAL_ADMIN_KEY ?? randomBytes(24).toString('base64url');
  if (!existsSync(adminKeyFile)) writeFileSync(adminKeyFile, randomBytes(24).toString('base64url') + '\n', { mode: 0o600 });
  return readFileSync(adminKeyFile, 'utf8').trim();
})();
function reports(filter, at) {
  const since = Math.max(at - 31*864e5, Number(filter?.since) || 0);
  const counts = {site:0,portal:0,crash:0,lost:0,error:0};
  const trails = [];
  // Filter before limiting details. Older reports predate CrazyGames reporting.
  const detail = db.prepare('select version,lasted,trail from trails where id = ?');
  for (const row of db.prepare('select id,at,kind,device from trails where at >= ? order by id desc').iterate(since)) {
    const device = JSON.parse(row.device);
    const source = device.source === 'portal' ? 'portal' : 'site';
    const form = formOf(device);
    if ((filter?.source && source !== filter.source) || (filter?.form && form !== filter.form) || (filter?.kind && row.kind !== filter.kind)) continue;
    counts[source]++;
    counts[row.kind]++;
    if (trails.length >= 60) continue;
    const {version,lasted,trail} = detail.get(row.id);
    trails.push({at:row.at,kind:row.kind,version,lasted,source,form,
      screen:device.w && device.h ? device.w+'×'+device.h+(device.dpr ? '@'+device.dpr : '') : '',
      browser:device.ua ?? '',last:JSON.parse(trail).slice(-4).map(step=>(step[1]+' '+step[2]).trim())});
  }
  return {trails,reportCounts:counts};
}
export function adminStats(body, request) {
  if (!allowed('admin:' + (request?.headers?.['x-forwarded-for'] ?? request?.socket?.remoteAddress), 30, 60e3)) return [429, { error: 'slow' }];
  const given = Buffer.from(String(request?.headers?.authorization ?? '').replace(/^Admin\s+/, '')), key = Buffer.from(adminKey);
  if (given.length !== key.length || !timingSafeEqual(given, key)) return [401, { error: 'key' }];
  const one = (sql, ...values) => Object.values(db.prepare(sql).get(...values) ?? { n: 0 })[0] ?? 0;
  const at = now(), day = 864e5;
  const owns = text => { try { const cards = JSON.parse(text); return Array.isArray(cards) ? cards.length : Object.keys(cards).length; } catch { return 0; } };
  const players = db.prepare(`select p.name0, p.name1, p.realm, p.points, p.rating, p.wins, p.matches, p.defended, p.hidden, p.public_name, p.created, p.seen, p.login is not null as code,
    o.cards, (select count(*) from sealed s where s.player = p.id and s.opened = 1) as packs, (select count(*) from parents x where x.player = p.id and x.confirmed = 1) as parent,
    (select count(*) from friends f where f.player = p.id) as friends from players p left join owned o on o.player = p.id order by p.seen desc limit 1000`).all()
    .map(({ cards, ...row }) => ({ ...row, rating: Math.round(row.rating), league: leagueNames[leagueOf(row.points)], cards: owns(cards) }));
  const panel = {
    at, version: process.env.RIVAL_VERSION ?? '', matchmaking: pool.stats(),
    activity: totals.report(liveSummary()),
    totals: {
      players: one('select count(*) from players'), today: one('select count(*) from players where seen > ?', at - day), week: one('select count(*) from players where seen > ?', at - 7 * day),
      month: one('select count(*) from players where seen > ?', at - 30 * day), newWeek: one('select count(*) from players where created > ?', at - 7 * day),
      withCode: one('select count(*) from players where login is not null'), parents: one('select count(*) from parents where confirmed = 1'),
      matches: one('select coalesce(sum(matches), 0) from players'), liveRunning: one('select count(*) from live where done = 0'), packsOpened: one('select count(*) from sealed where opened = 1'),
      saves: one('select count(*) from saves'), crashesWeek: one("select count(*) from trails where kind = 'crash' and at > ?", at - 7 * day), errorsWeek: one("select count(*) from trails where kind != 'crash' and at > ?", at - 7 * day),
    },
    players,
    cohorts: acquisition.report(at),
    counts: db.prepare('select day, source, step, n from counts where day >= ? order by day desc').all(countDay(at - 60 * day)),
    ...reports(body?.reports, at),
  };
  const report = profileStats => [200, {...panel, profileStats}];
  return readProfiles ? readProfiles(at).then(report) : report(profileStats(db, at));
}

// Accounts nobody has used for a year are deleted, with their decks and matches. Finished matches are kept 30 days.
function sweep() {
  const old = now() - 365 * 864e5;
  db.prepare('delete from friends where friend in (select id from players where seen < ?)').run(old);
  db.prepare('delete from parents where confirmed = 0 and made < ?').run(now() - 864e5);
  for (const table of ['decks', 'deck_scores', 'owned', 'sealed', 'prizes', 'saves', 'devices', 'parents', 'friends']) db.prepare(`delete from ${table} where player in (select id from players where seen < ?)`).run(old);
  db.prepare('delete from sealed where opened = 1 and made < ?').run(now() - 30 * 864e5);
  db.prepare('delete from matches where player in (select id from players where seen < ?) or started < ?').run(old, now() - 30 * 864e5);
  if (db.prepare('delete from players where seen < ?').run(old).changes) publicCache.clear();
  acquisition.prune(now());
  totals.prune();
  db.prepare('delete from counts where day < ?').run(countDay(now() - 400 * 864e5));
  db.prepare('delete from trails where at < ? or id <= (select max(id) from trails) - 5000').run(now() - 60 * 864e5);
}

export function handle(method, path, body, request) {
  if (method === 'POST' && path === '/trail') return trail(body, request);
  if (method === 'POST' && path === '/count') return count(body, request);
  if (method === 'POST' && path === '/admin/stats') return adminStats(body, request);
  const route = routes[`${method} ${path}`];
  if (!route) return [404, { error: 'unknown' }];
  if (path === '/account' || path === '/login') return route(body, request);
  // The parent mails can be switched off on a server that cannot send mail.
  if (path.startsWith('/parent/') && process.env.RIVAL_MAIL === 'off') return [503, { error: 'mail' }];
  if (path.startsWith('/public/') || path.startsWith('/parent/')) {
    if (!allowed('public:' + (request.headers['x-forwarded-for'] ?? request.socket.remoteAddress), 120, 60e3)) return [429, { error: 'slow' }];
    return route(body, request);
  }
  const player = who(request);
  if (!player) return [401, { error: 'account' }];
  return route(body, request, player);
}

if (serving) {
  sweep(); setInterval(sweep, 6 * 3600e3).unref();
  const service=createServer((request, response) => {
    // Loopback only. Public /painter/rival/ forwards POSTs, never this GET.
    if(request.method==='GET' && request.url==='/_play'){
      const location=totals.play(request.headers['x-play-choice']);
      response.writeHead(302,{location,'cache-control':'private, no-store'}).end();
      return;
    }
    if(request.method==='GET' && request.url==='/_activity'){
      totals.page(request.headers);
      response.writeHead(204).end();
      return;
    }
    const chunks = []; let size = 0;
    request.on('data', chunk => { size += chunk.length; if (size > (request.url.startsWith('/save/put') ? SAVE_LIMIT + 2000 : 20000)) request.destroy(); else chunks.push(chunk); });
    request.on('end', async () => {
      let body = null, status = 400, answer = { error: 'body' };
      try { body = chunks.length ? JSON.parse(Buffer.concat(chunks).toString()) : {}; } catch { body = null; }
      if (body) try { [status, answer] = await handle(request.method, request.url.split('?')[0], body, request); } catch (error) { console.error(new Date().toISOString(), request.url, error.message); status = 500; answer = { error: 'server' }; }
      response.writeHead(status, { 'content-type': 'application/json', 'cache-control': 'no-store' });
      response.end(JSON.stringify(answer));
    });
  }).listen(PORT, '127.0.0.1', () => console.log(`Rival server ready on http://127.0.0.1:${PORT}`));
  process.once('SIGTERM',()=>service.close(()=>{totals.flush();process.exit(0);}));
}
