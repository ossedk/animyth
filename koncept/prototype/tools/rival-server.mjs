// Rival matches: step 0 and 1 of the PvP plan.
// An anonymous device account, a stored deck, and matches against other players' stored decks, played by the computer.
// The server holds the match and decides it: the client sends only its plan for each round.
// Nothing personal is stored: a random id, the two name words the Awakener already has (as numbers), a ready-made look,
// the deck, and the league. No free text, no address, no pictures from the child. Idle accounts are deleted after a year.
import { createServer } from 'node:http';
import { DatabaseSync } from 'node:sqlite';
import { createRequire } from 'node:module';
import { randomBytes, createHash, timingSafeEqual } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
require('../cards.js');
require('../battle.js');
// The pack odds are the game's own published ones: collection.js is loaded once, with nowhere to save, to read them.
globalThis.localStorage ??= { getItem: () => null, setItem() {} };
require('../collection.js');
const { cards, battle, gifts, calls, keepers, factions, outfits, playable, starters, finishes, collection } = globalThis.Animyth;
const { odds, packSize } = collection;

const PORT = Number(process.env.RIVAL_PORT ?? 8767);
const db = new DatabaseSync(process.env.RIVAL_DB ?? join(here, '..', 'rival.sqlite'));
db.exec(`
  pragma journal_mode = wal;
  create table if not exists players (
    id text primary key, secret text not null, name0 integer, name1 integer, look text, realm text,
    rating real not null default 1500, rd real not null default 350, vol real not null default 0.06,
    points integer not null default 0, streak integer not null default 0, shield integer not null default 0,
    week text, week_matches integer not null default 0, wins integer not null default 0, matches integer not null default 0,
    defended integer not null default 0, hidden integer not null default 0, created integer not null, seen integer not null);
  create table if not exists decks (player text primary key, deck text not null, build text not null, call text, strength integer not null, updated integer not null);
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
  const realm = factions[body?.realm] ? body.realm : null, name = body?.name;
  if (!realm || !Array.isArray(name) || name.length !== 2 || name.some(n => !Number.isInteger(n) || n < 0 || n > 23)) return null;
  const portrait = typeof body.portrait === 'string' && /^[a-z]+-[a-z]+-[a-z]+-[a-z]+-[a-z]+(-o-[a-z]+)?$/.test(body.portrait) ? body.portrait : null;
  const outfit = portrait?.includes('-o-') ? portrait.split('-o-')[1] : null;
  if (outfit && !outfits[outfit]) return null;
  return { realm, name, look: portrait };
}

// Later additions to the first tables.
for (const sql of ['alter table players add column code text', 'alter table players add column login text', 'alter table matches add column friendly integer not null default 0', 'alter table players add column public_name integer not null default 0']) { try { db.exec(sql); } catch {} }
db.exec(`
  create unique index if not exists players_code on players (code);
  create index if not exists players_login on players (login);
  -- Other devices signed in with the save code. Each has its own key.
  create table if not exists devices (secret text primary key, player text not null, made integer not null);
  -- The saved game, only for players who asked for a save code.
  create table if not exists saves (player text primary key, data text not null, version integer not null, updated integer not null);
  -- Friends are one-way: the codes I typed in.
  create table if not exists friends (player text not null, friend text not null, made integer not null, primary key (player, friend));
`);
export const clock = { shift: 0 };
const now = () => Date.now() + clock.shift;
// Chapters: eight weeks each, counted from Monday 7 December 2026. Each has one outfit, earned a piece a week.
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
  const pieces = rows.filter(row => row.chapter === chapter).map(row => row.league);
  // Every chapter whose outfit is complete stays owned.
  const earned = Object.entries(chapterOutfits).filter(([number]) => rows.filter(row => row.chapter === Number(number)).length >= PIECES).map(([, outfit]) => outfit);
  return { chapter, chapterOutfit: chapterOutfits[chapter] ?? null, pieces, piecesNeeded: PIECES, weeksLeft: Math.max(0, Math.ceil((chapterEnds(chapter) - now()) / WEEK)), outfits: earned, pick: pickFor(id, rows) };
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
      const all = playable.filter(card => cards[card].rarity === tier), fresh = all.filter(card => !mine[card]), pool = [...(fresh.length >= 3 ? fresh : all)], options = [];
      while (options.length < 3) options.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
      db.prepare("insert into prizes (player, kind, chapter, week, league, options, made) values (?, 'pick', ?, '', ?, ?, ?)").run(id, number, league, JSON.stringify(options), now());
      row = { options: JSON.stringify(options) };
    }
    return { chapter: number, options: JSON.parse(row.options) };
  }
  return null;
}
const publicPlayer = row => ({ ...standing(row.points), week: row.week === weekOf() ? row.week_matches : 0, weekGoal: 3, wins: row.wins, matches: row.matches, defended: row.defended, hidden: Boolean(row.hidden), publicName: Boolean(row.public_name), ...prizesOf(row.id) });

// ---- The collection on the server ----
const finishRank = finish => finishes[finish]?.order ?? 0;
function ownedOf(id) {
  const row = db.prepare('select * from owned where player = ?').get(id);
  return row ? { ...row, cards: JSON.parse(row.cards) } : { player: id, cards: {}, since_epic: 0, since_legendary: 0, imported: 0, day: null, day_added: 0, day_packs: 0 };
}
function saveOwned(mine) {
  db.prepare(`insert into owned (player, cards, since_epic, since_legendary, imported, day, day_added, day_packs) values (?, ?, ?, ?, ?, ?, ?, ?)
    on conflict(player) do update set cards = excluded.cards, since_epic = excluded.since_epic, since_legendary = excluded.since_legendary, imported = excluded.imported, day = excluded.day, day_added = excluded.day_added, day_packs = excluded.day_packs`)
    .run(mine.player, JSON.stringify(mine.cards), mine.since_epic, mine.since_legendary, mine.imported, mine.day, mine.day_added, mine.day_packs);
}
const today = mine => { if (mine.day !== dayOf()) { mine.day = dayOf(); mine.day_added = 0; mine.day_packs = 0; } return mine; };
// The thirty starter legends belong to everyone.
const owns = (mine, id) => starters.includes(id) || Boolean(mine.cards[id]);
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
    const all = playable.filter(id => cards[id].rarity === rarity), have = id => (mine.cards[id]?.copies ?? 0) + taken.filter(other => other === id).length;
    const least = Math.min(...all.map(have)), pool = all.filter(id => have(id) === least), roll = random();
    let edge = 0;
    const finish = odds.finish.find(([, share]) => roll < (edge += share))?.[0] ?? 'standard', id = pool[Math.floor(random() * pool.length)];
    taken.push(id);
    return { id, finish };
  });
}
// How much a device may add in a day. Packs are earned by playing, and nobody plays this much.
export const limits = { packsADay: 24, cardsADay: 25 };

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

function findRival(player, mine) {
  // Same collection band first; the strength number may be up to 350 apart, or 700 while there are few players.
  const near = reach => db.prepare(`select d.*, p.rating, p.rd, p.points, p.name0, p.name1, p.look, p.realm, p.hidden from decks d join players p on p.id = d.player
    where d.player != ? and abs(d.strength - ?) <= 6 and abs(p.rating - ?) <= ? order by abs(p.rating - ?) limit 8`).all(player.id, mine.strength, player.rating, reach, player.rating);
  let rows = near(350);
  if (!rows.length) rows = near(700);
  // Not the same rival twice in a row.
  const last = db.prepare('select rival from matches where player = ? order by started desc limit 1').get(player.id)?.rival;
  const pool = rows.filter(row => row.player !== last);
  return (pool.length ? pool : rows)[Math.floor(Math.random() * (pool.length || rows.length))] ?? null;
}

function start(player, mine, found, friendly) {
  const league = leagueOf(player.points), seed = randomBytes(4).readUInt32LE(0);
  // No fitting deck: a training rival, and it is always told as one.
  const keeper = keepers[Math.min(keepers.length - 1, league)];
  const foe = found ? JSON.parse(found.deck) : keeper.deck, foeBuild = found ? JSON.parse(found.build) : [], foeCall = found ? found.call : null;
  const rival = found
    ? { training: false, friendly, name: found.hidden ? null : [found.name0, found.name1], look: found.hidden ? null : found.look, realm: found.realm, ...standing(found.points) }
    : { training: true, keeper: keeper.name, ...standing(league * 300) };
  const state = battle.createMatch(player.matches, {
    deck: JSON.parse(mine.deck), foe, random: seeded(seed), gifts: [JSON.parse(mine.build), foeBuild], calls: [mine.call, foeCall],
    realms: [player.realm, found?.realm ?? null], foeName: 'Rival',
  });
  const id = randomBytes(12).toString('base64url');
  // One open match at a time: an abandoned one is closed without a result.
  db.prepare('update matches set done = 1 where player = ? and done = 0').run(player.id);
  db.prepare('insert into matches (id, player, rival, training, state, started, friendly) values (?, ?, ?, ?, ?, ?, ?)').run(id, player.id, found?.player ?? null, found ? 0 : 1, JSON.stringify(state), now(), friendly ? 1 : 0);
  db.prepare('update players set seen = ? where id = ?').run(now(), player.id);
  return [200, { match: id, state, rival }];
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
const friendsOf = id => db.prepare(`select p.code, p.name0, p.name1, p.look, p.realm, p.points, (select count(*) from decks d where d.player = p.id) as deck from friends f join players p on p.id = f.friend where f.player = ? order by f.made`).all(id)
  .map(row => ({ code: row.code, name: row.name0 == null ? null : [row.name0, row.name1], look: row.look, realm: row.realm, ready: Boolean(row.deck), ...standing(row.points) }));
export const BOARD = 40, SAVE_LIMIT = 1_800_000;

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
    // Only legends the server knows this player owns. The game answers by sending what it has, within the day's limit.
    const mine = ownedOf(player.id), missing = deck.deck.filter(id => !owns(mine, id));
    if (missing.length) return [409, { error: 'cards', missing }];
    db.prepare('update players set name0 = ?, name1 = ?, look = ?, realm = ?, hidden = ?, seen = ? where id = ?').run(look.name[0], look.name[1], look.look, look.realm, body.hidden ? 1 : 0, now(), player.id);
    db.prepare('insert into decks (player, deck, build, call, strength, updated) values (?, ?, ?, ?, ?, ?) on conflict(player) do update set deck = excluded.deck, build = excluded.build, call = excluded.call, strength = excluded.strength, updated = excluded.updated')
      .run(player.id, JSON.stringify(deck.deck), JSON.stringify(deck.build), deck.call, strength(deck.deck), now());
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
    return start(player, mine, findRival(player, mine), false);
  },
  // A friendly match against a friend's stored deck. It changes no points, no league and no weekly count.
  'POST /friend/match': (body, request, player) => {
    const mine = db.prepare('select * from decks where player = ?').get(player.id);
    if (!mine) return [400, { error: 'deck' }];
    if (!allowed('match:' + player.id, 12, 600e3)) return [429, { error: 'slow' }];
    const found = db.prepare(`select d.*, p.rating, p.rd, p.points, p.name0, p.name1, p.look, p.realm, 0 as hidden from friends f join players p on p.id = f.friend join decks d on d.player = p.id
      where f.player = ? and p.code = ?`).get(player.id, tidy(body?.code));
    return found ? start(player, mine, found, true) : [404, { error: 'friend' }];
  },
  // One round: the player's plan in, the rival's plan out. The server's own copy of the match is the one that counts.
  'POST /round': (body, request, player) => {
    const row = db.prepare('select * from matches where id = ? and player = ? and done = 0').get(String(body?.match ?? ''), player.id);
    if (!row) return [404, { error: 'match' }];
    const state = JSON.parse(row.state), plan = body.plan;
    if (!plan || !Array.isArray(plan.plays) || plan.plays.length > 12) return [400, { error: 'plan' }];
    const mine = { plays: plan.plays.map(play => ({ id: String(play?.id), lane: Number(play?.lane) })), wake: typeof plan.wake === 'string' ? plan.wake : null, call: Number.isInteger(plan.call) ? plan.call : null };
    if (mine.call === null) delete mine.call;
    let bot, next;
    try { bot = battle.choosePlan(state, 1); next = battle.resolveRound(state, [mine, bot], false); } catch { return [400, { error: 'plan' }]; }
    const outcome = next.state.outcome;
    if (outcome === null) {
      db.prepare('update matches set state = ? where id = ?').run(JSON.stringify(next.state), row.id);
      return [200, { bot, round: next.state.round }];
    }
    db.prepare('update matches set state = ?, done = 1 where id = ?').run(JSON.stringify(next.state), row.id);
    if (row.friendly) return [200, { bot, outcome, result: { friendly: true, change: 0, me: publicPlayer(player) } }];
    const won = outcome === 1, before = standing(player.points), week = weekOf(), result = outcome === 0 ? null : score(player, won);
    const foe = row.rival ? db.prepare('select rating, rd from players where id = ?').get(row.rival) : null;
    const rated = rate(player, foe ?? { rating: player.rating, rd: 200 }, outcome === 1 ? 1 : outcome === 0 ? 0.5 : 0);
    const weekMatches = (player.week === week ? player.week_matches : 0) + 1;
    db.prepare('update players set points = ?, streak = ?, shield = ?, rating = ?, rd = ?, vol = ?, week = ?, week_matches = ?, wins = wins + ?, matches = matches + 1, seen = ? where id = ?')
      .run(result?.points ?? player.points, result?.streak ?? player.streak, result?.shield ?? player.shield, rated.rating, rated.rd, rated.vol, week, weekMatches, won ? 1 : 0, now(), player.id);
    // The rival is told their deck defended itself; it never costs them anything.
    if (row.rival && outcome === -1) db.prepare('update players set defended = defended + 1 where id = ?').run(row.rival);
    // Three matches in a week earn one piece of the chapter's outfit, marked with the league it was won in.
    let prize = null;
    if (weekMatches === 3) {
      const chapter = chapterOf(), league = leagueOf(result?.points ?? player.points);
      db.prepare("insert or ignore into prizes (player, kind, chapter, week, league, made) values (?, 'piece', ?, ?, ?, ?)").run(player.id, chapter, week, league, now());
      const have = db.prepare("select count(*) as n from prizes where player = ? and kind = 'piece' and chapter = ?").get(player.id, chapter).n;
      prize = { chapter, outfit: chapterOutfits[chapter] ?? null, piece: have, needed: PIECES, league, complete: have === PIECES };
    }
    const after = db.prepare('select * from players where id = ?').get(player.id);
    return [200, { bot, outcome, result: { prize, change: result?.change ?? 0, promoted: Boolean(result?.promoted), streak: after.streak, shielded: (result?.change ?? 0) === 0 && !won && outcome !== 0 && before.league >= 2, before, me: publicPlayer(after), weekDone: weekMatches === 3 } }];
  },
  // What the game on this device owns, sent the first time whole, and later only as a small top-up for packs opened offline.
  'POST /collection': (body, request, player) => {
    const mine = today(ownedOf(player.id)), sent = body?.cards;
    if (!sent || typeof sent !== 'object' || Array.isArray(sent)) return [400, { error: 'cards' }];
    let room = mine.imported ? limits.cardsADay - mine.day_added : Infinity, held = 0;
    for (const id of playable) {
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
    mine.imported = 1;
    saveOwned(mine);
    return [200, { owned: Object.keys(mine.cards).length, held }];
  },
  // Decide the contents of the packs the player has earned. Packs already decided and not yet opened come back unchanged.
  'POST /packs/seal': (body, request, player) => {
    const want = Math.min(6, Math.max(0, Math.floor(Number(body?.count) || 0))), mine = today(ownedOf(player.id));
    const waiting = db.prepare('select id, pulls from sealed where player = ? and opened = 0 order by made').all(player.id).map(row => ({ id: row.id, pulls: JSON.parse(row.pulls) }));
    // Later packs are rolled as if the earlier ones were already opened, so duplicate protection holds across them.
    const ahead = structuredClone(mine); for (const pack of waiting) give(ahead, pack.pulls);
    while (waiting.length < want && mine.day_packs < limits.packsADay) {
      const pulls = rollPack(ahead), id = randomBytes(9).toString('base64url');
      give(ahead, pulls); mine.since_epic = ahead.since_epic; mine.since_legendary = ahead.since_legendary; mine.day_packs += 1;
      db.prepare('insert into sealed (id, player, pulls, made) values (?, ?, ?, ?)').run(id, player.id, JSON.stringify(pulls), now());
      waiting.push({ id, pulls });
    }
    saveOwned(mine);
    return [200, { packs: waiting.slice(0, want) }];
  },
  'POST /packs/open': (body, request, player) => {
    const row = db.prepare('select * from sealed where id = ? and player = ? and opened = 0').get(String(body?.id ?? ''), player.id);
    if (!row) return [404, { error: 'pack' }];
    const mine = ownedOf(player.id); give(mine, JSON.parse(row.pulls)); saveOwned(mine);
    db.prepare('update sealed set opened = 1 where id = ?').run(row.id);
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
  // ---- The board: a small group in my own league, this week. No prizes hang on it. ----
  'POST /board': (body, request, player) => {
    const league = leagueOf(player.points), low = league * 300, high = league === 4 ? 1e9 : low + 299, week = weekOf();
    const all = db.prepare('select id, name0, name1, look, points, hidden from players where points between ? and ? and (matches > 0 or id = ?) and seen > ?').all(low, high, player.id, now() - 14 * 864e5);
    // Groups of forty, shuffled anew each week.
    const order = all.map(row => [hash(row.id + week), row]).sort((a, b) => a[0] < b[0] ? -1 : 1).map(pair => pair[1]);
    const group = Math.floor(order.findIndex(row => row.id === player.id) / BOARD), rows = order.slice(group * BOARD, (group + 1) * BOARD).sort((a, b) => b.points - a.points);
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
    if (!row) return [200, { version: 0, saving: Boolean(player.login) }];
    return [200, body?.only === 'version' ? { version: row.version, saving: Boolean(player.login) } : { version: row.version, saving: Boolean(player.login), data: JSON.parse(row.data) }];
  },
  // Stop saving: the save, the code and every other device's key are removed. This device keeps playing.
  'POST /save/stop': (body, request, player) => {
    db.prepare('delete from saves where player = ?').run(player.id); db.prepare('delete from devices where player = ?').run(player.id);
    db.prepare('update players set login = null where id = ?').run(player.id);
    return [200, { stopped: true }];
  },
  // Hide my name and look from others, or show them again.
  'POST /hide': (body, request, player) => { db.prepare('update players set hidden = ? where id = ?').run(body?.hidden ? 1 : 0, player.id); publicCache.clear(); return [200, { hidden: Boolean(body?.hidden) }]; },
  // Show my name and hero on the public Arena page. Off until the player turns it on.
  'POST /public-name': (body, request, player) => { db.prepare('update players set public_name = ? where id = ?').run(body?.on === true ? 1 : 0, player.id); publicCache.clear(); return [200, { publicName: body?.on === true }]; },
  // ---- The public Arena page. Open to anyone: no ids, codes, strength numbers or times, and names only for those who asked. ----
  'POST /public/season': () => [200, cached('season', () => {
    const week = weekOf(), chapter = chapterOf(), counts = [0, 0, 0, 0, 0];
    for (const row of db.prepare('select points from players where matches > 0 and seen > ?').all(now() - ACTIVE)) counts[leagueOf(row.points)] += 1;
    return { week, weekEnds: Date.parse(week) + WEEK, chapter, chapterOutfit: chapterOutfits[chapter] ?? null, weeksLeft: Math.max(0, Math.ceil((chapterEnds(chapter) - now()) / WEEK)),
      leagues: leagueNames.map((name, league) => ({ league, name, players: counts[league] })) };
  })],
  'POST /public/board': body => {
    const league = leagueArg(body?.league);
    if (league === undefined) return [400, { error: 'league' }];
    return [200, cached('board:' + league, () => {
      const rows = db.prepare('select name0, name1, look, points, hidden, public_name from players where points between ? and ? and matches > 0 and seen > ? order by points desc limit 100').all(...pointsIn(league), now() - ACTIVE);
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
    return [200, cached('decks:' + league, () => {
      const [low, high] = league === null ? [0, 1e9] : pointsIn(league);
      const rows = db.prepare('select d.deck, d.call, p.points, p.wins, p.matches from decks d join players p on p.id = d.player where p.matches > 0 and p.seen > ? and p.points between ? and ? order by p.points desc, p.wins desc limit 300').all(now() - ACTIVE, low, high);
      // The same twelve legends are one deck, whoever plays them; its wins and matches are those of everyone who does.
      const decks = new Map();
      for (const row of rows) {
        const cardsOf = JSON.parse(row.deck), key = [...cardsOf].sort().join('.'), have = decks.get(key);
        if (have) { have.wins += row.wins; have.matches += row.matches; continue; }
        if (decks.size >= 12) continue;
        const { league: at, leagueName } = standing(row.points);
        decks.set(key, { cards: cardsOf, call: row.call ?? null, league: at, leagueName, wins: row.wins, matches: row.matches });
      }
      return { week: weekOf(), decks: [...decks.values()] };
    })];
  },
  // Delete everything about this account, at once.
  'POST /forget': (body, request, player) => {
    for (const sql of ['delete from matches where player = ?', 'delete from decks where player = ?', 'delete from owned where player = ?', 'delete from sealed where player = ?', 'delete from prizes where player = ?', 'delete from saves where player = ?', 'delete from devices where player = ?', 'delete from friends where player = ? or friend = ?', 'delete from players where id = ?']) db.prepare(sql).run(...Array(sql.split('?').length - 1).fill(player.id));
    db.prepare('update matches set rival = null where rival = ?').run(player.id);
    return [200, { forgotten: true }];
  },
};

// Crash trails: what a game was doing when its page died. No account, no key, nothing that names a player:
// the last steps of the session, the screen and the browser family. Kept 60 days, at most 5000.
db.exec('create table if not exists trails (id integer primary key, at integer, kind text, version text, device text, lasted integer, trail text)');
const trailHits = new Map();
const short = (value, most) => String(value ?? '').replace(/[^\x20-\x7e]/g, '').slice(0, most);
export function trail(body, request) {
  const from = String(request?.headers?.['x-forwarded-for'] ?? request?.socket?.remoteAddress ?? ''), day = Math.floor(now() / 864e5);
  const key = `${day}:${from}`, count = (trailHits.get(key) ?? 0) + 1;
  if (trailHits.size > 5000) trailHits.clear();
  trailHits.set(key, count);
  if (count > 20) return [429, { error: 'many' }];
  const steps = Array.isArray(body?.trail) ? body.trail.slice(-40).map(step => [Math.round((Number(step?.[0]) || 0) * 10) / 10, short(step?.[1], 24), short(step?.[2], 140)]) : [];
  if (!steps.length) return [400, { error: 'trail' }];
  const device = { ua: short(request?.headers?.['user-agent'], 160), ...Object.fromEntries(['w', 'h', 'dpr', 'mem', 'cores', 'gpu', 'lite'].map(name => [name, short(body?.device?.[name], 60)])) };
  db.prepare('insert into trails (at, kind, version, device, lasted, trail) values (?, ?, ?, ?, ?, ?)')
    .run(now(), ['crash', 'error', 'lost'].includes(body?.kind) ? body.kind : 'crash', short(body?.version, 20), JSON.stringify(device), Math.round(Number(body?.lasted) || 0), JSON.stringify(steps));
  return [200, { kept: true }];
}

// Accounts nobody has used for a year are deleted, with their decks and matches. Finished matches are kept 30 days.
function sweep() {
  const old = now() - 365 * 864e5;
  db.prepare('delete from friends where friend in (select id from players where seen < ?)').run(old);
  for (const table of ['decks', 'owned', 'sealed', 'prizes', 'saves', 'devices', 'friends']) db.prepare(`delete from ${table} where player in (select id from players where seen < ?)`).run(old);
  db.prepare('delete from sealed where opened = 1 and made < ?').run(now() - 30 * 864e5);
  db.prepare('delete from matches where player in (select id from players where seen < ?) or started < ?').run(old, now() - 30 * 864e5);
  db.prepare('delete from players where seen < ?').run(old);
  db.prepare('delete from trails where at < ? or id <= (select max(id) from trails) - 5000').run(now() - 60 * 864e5);
}

export function handle(method, path, body, request) {
  if (method === 'POST' && path === '/trail') return trail(body, request);
  const route = routes[`${method} ${path}`];
  if (!route) return [404, { error: 'unknown' }];
  if (path === '/account' || path === '/login') return route(body, request);
  if (path.startsWith('/public/')) {
    if (!allowed('public:' + (request.headers['x-forwarded-for'] ?? request.socket.remoteAddress), 120, 60e3)) return [429, { error: 'slow' }];
    return route(body, request);
  }
  const player = who(request);
  if (!player) return [401, { error: 'account' }];
  return route(body, request, player);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  sweep(); setInterval(sweep, 6 * 3600e3).unref();
  createServer((request, response) => {
    const chunks = []; let size = 0;
    request.on('data', chunk => { size += chunk.length; if (size > (request.url.startsWith('/save/put') ? SAVE_LIMIT + 2000 : 20000)) request.destroy(); else chunks.push(chunk); });
    request.on('end', () => {
      let body = null, status = 400, answer = { error: 'body' };
      try { body = chunks.length ? JSON.parse(Buffer.concat(chunks).toString()) : {}; } catch { body = null; }
      if (body) try { [status, answer] = handle(request.method, request.url.split('?')[0], body, request); } catch (error) { console.error(new Date().toISOString(), request.url, error.message); status = 500; answer = { error: 'server' }; }
      response.writeHead(status, { 'content-type': 'application/json', 'cache-control': 'no-store' });
      response.end(JSON.stringify(answer));
    });
  }).listen(PORT, '127.0.0.1', () => console.log(`Rival server ready on http://127.0.0.1:${PORT}`));
}
