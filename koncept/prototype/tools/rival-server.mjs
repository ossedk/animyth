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
const { cards, battle, gifts, calls, keepers, factions, outfits, playable } = globalThis.Animyth;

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

const now = () => Date.now();
const weekOf = (time = now()) => { const day = new Date(time); day.setUTCHours(0, 0, 0, 0); day.setUTCDate(day.getUTCDate() - ((day.getUTCDay() + 6) % 7)); return day.toISOString().slice(0, 10); };
const hash = secret => createHash('sha256').update(secret).digest('hex');
const seeded = seed => { let value = seed >>> 0; return () => ((value = (value * 1664525 + 1013904223) % 4294967296) / 4294967296); };
const publicPlayer = row => ({ ...standing(row.points), week: row.week === weekOf() ? row.week_matches : 0, weekGoal: 3, wins: row.wins, matches: row.matches, defended: row.defended, hidden: Boolean(row.hidden) });

function who(request) {
  const [id, secret] = String(request.headers.authorization ?? '').replace(/^Bearer /, '').split('.');
  if (!id || !secret) return null;
  const row = db.prepare('select * from players where id = ?').get(id);
  if (!row) return null;
  const a = Buffer.from(row.secret, 'hex'), b = Buffer.from(hash(secret), 'hex');
  return a.length === b.length && timingSafeEqual(a, b) ? row : null;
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

const routes = {
  // A new anonymous account. The secret is shown once and kept on the device.
  'POST /account': (body, request) => {
    if (!allowed('new:' + (request.headers['x-forwarded-for'] ?? request.socket.remoteAddress), 6, 3600e3)) return [429, { error: 'slow' }];
    const id = randomBytes(9).toString('base64url'), secret = randomBytes(24).toString('base64url');
    db.prepare('insert into players (id, secret, created, seen) values (?, ?, ?, ?)').run(id, hash(secret), now(), now());
    return [200, { id, secret }];
  },
  'POST /deck': (body, request, player) => {
    const deck = cleanDeck(body), look = cleanLook(body);
    if (!deck || !look) return [400, { error: 'deck' }];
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
    const found = findRival(player, mine), league = leagueOf(player.points), seed = randomBytes(4).readUInt32LE(0);
    // No fitting deck: a training rival, and it is always told as one.
    const keeper = keepers[Math.min(keepers.length - 1, league)];
    const foe = found ? JSON.parse(found.deck) : keeper.deck, foeBuild = found ? JSON.parse(found.build) : [], foeCall = found ? found.call : null;
    const rival = found
      ? { training: false, name: found.hidden ? null : [found.name0, found.name1], look: found.hidden ? null : found.look, realm: found.realm, ...standing(found.points) }
      : { training: true, keeper: keeper.name, ...standing(league * 300) };
    const state = battle.createMatch(player.matches, {
      deck: JSON.parse(mine.deck), foe, random: seeded(seed), gifts: [JSON.parse(mine.build), foeBuild], calls: [mine.call, foeCall],
      realms: [player.realm, found?.realm ?? null], foeName: 'Rival',
    });
    const id = randomBytes(12).toString('base64url');
    // One open match at a time: an abandoned one is closed without a result.
    db.prepare('update matches set done = 1 where player = ? and done = 0').run(player.id);
    db.prepare('insert into matches (id, player, rival, training, state, started) values (?, ?, ?, ?, ?, ?)').run(id, player.id, found?.player ?? null, found ? 0 : 1, JSON.stringify(state), now());
    db.prepare('update players set seen = ? where id = ?').run(now(), player.id);
    return [200, { match: id, state, rival }];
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
    const won = outcome === 1, before = standing(player.points), week = weekOf(), result = outcome === 0 ? null : score(player, won);
    const foe = row.rival ? db.prepare('select rating, rd from players where id = ?').get(row.rival) : null;
    const rated = rate(player, foe ?? { rating: player.rating, rd: 200 }, outcome === 1 ? 1 : outcome === 0 ? 0.5 : 0);
    const weekMatches = (player.week === week ? player.week_matches : 0) + 1;
    db.prepare('update players set points = ?, streak = ?, shield = ?, rating = ?, rd = ?, vol = ?, week = ?, week_matches = ?, wins = wins + ?, matches = matches + 1, seen = ? where id = ?')
      .run(result?.points ?? player.points, result?.streak ?? player.streak, result?.shield ?? player.shield, rated.rating, rated.rd, rated.vol, week, weekMatches, won ? 1 : 0, now(), player.id);
    // The rival is told their deck defended itself; it never costs them anything.
    if (row.rival && outcome === -1) db.prepare('update players set defended = defended + 1 where id = ?').run(row.rival);
    const after = db.prepare('select * from players where id = ?').get(player.id);
    return [200, { bot, outcome, result: { change: result?.change ?? 0, promoted: Boolean(result?.promoted), streak: after.streak, shielded: (result?.change ?? 0) === 0 && !won && outcome !== 0 && before.league >= 2, before, me: publicPlayer(after), weekDone: weekMatches === 3 } }];
  },
  // Hide my name and look from others, or show them again.
  'POST /hide': (body, request, player) => { db.prepare('update players set hidden = ? where id = ?').run(body?.hidden ? 1 : 0, player.id); return [200, { hidden: Boolean(body?.hidden) }]; },
  // Delete everything about this account, at once.
  'POST /forget': (body, request, player) => {
    for (const sql of ['delete from matches where player = ?', 'delete from decks where player = ?', 'delete from players where id = ?']) db.prepare(sql).run(player.id);
    db.prepare('update matches set rival = null where rival = ?').run(player.id);
    return [200, { forgotten: true }];
  },
};

// Accounts nobody has used for a year are deleted, with their decks and matches. Finished matches are kept 30 days.
function sweep() {
  const old = now() - 365 * 864e5;
  db.prepare('delete from decks where player in (select id from players where seen < ?)').run(old);
  db.prepare('delete from matches where player in (select id from players where seen < ?) or started < ?').run(old, now() - 30 * 864e5);
  db.prepare('delete from players where seen < ?').run(old);
}

export function handle(method, path, body, request) {
  const route = routes[`${method} ${path}`];
  if (!route) return [404, { error: 'unknown' }];
  if (path === '/account') return route(body, request);
  const player = who(request);
  if (!player) return [401, { error: 'account' }];
  return route(body, request, player);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  sweep(); setInterval(sweep, 6 * 3600e3).unref();
  createServer((request, response) => {
    const chunks = []; let size = 0;
    request.on('data', chunk => { size += chunk.length; if (size > 20000) request.destroy(); else chunks.push(chunk); });
    request.on('end', () => {
      let body = null, status = 400, answer = { error: 'body' };
      try { body = chunks.length ? JSON.parse(Buffer.concat(chunks).toString()) : {}; } catch { body = null; }
      if (body) try { [status, answer] = handle(request.method, request.url.split('?')[0], body, request); } catch (error) { console.error(new Date().toISOString(), request.url, error.message); status = 500; answer = { error: 'server' }; }
      response.writeHead(status, { 'content-type': 'application/json', 'cache-control': 'no-store' });
      response.end(JSON.stringify(answer));
    });
  }).listen(PORT, '127.0.0.1', () => console.log(`Rival server ready on http://127.0.0.1:${PORT}`));
}
