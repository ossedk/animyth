// Read the ordinary game tables only. No linkage to visits, save codes,
// devices, clicks or IP addresses. Only numeric totals leave this module.
import {DatabaseSync} from 'node:sqlite';
import {Worker, isMainThread, parentPort, workerData} from 'node:worker_threads';

const day = 86_400_000;
const periods = [1, 7, 30];
const milestones = () => ({created:0, one:0, two:0, three:0, ten:0});
const active = since => ({since, active:0, newActive:0, existingActive:0});
function addResult(row, matches) {
  row.created++;
  if (matches >= 1) row.one++;
  if (matches >= 2) row.two++;
  if (matches >= 3) row.three++;
  if (matches >= 10) row.ten++;
}
function addPlayer(row, created) {
  row.active++;
  if (created >= row.since) row.newActive++;
  else row.existingActive++;
}

// Finished Live records expire after 24 hours. Never present a weekly
// estimate based on these rows. Count only resolved plays attributable to
// a specific human. A seat taken over by a bot has ambiguous play history.
function livePlayers(db, since, at) {
  const active = new Set();
  for (const {a,b,data,pairing} of db.prepare(
    'SELECT a,b,data,pairing FROM live WHERE started BETWEEN ? AND ?'
  ).iterate(since, at)) {
    let match;
    try { match = JSON.parse(data); } catch { continue; }
    if (!Array.isArray(match?.state?.history)) continue;
    for (const side of [0,1]) {
      if (match.bot?.[side] !== false || (side === 1 && (match.ai || pairing === 'ai'))) continue;
      // The Warden is side 1 in co-op. Both teammates play on side 0.
      if (match.state.history.some(r => r?.events?.some?.(event => event?.type === 'play' &&
          (match.coop ? event.side === 0 && event.owner === side : event.side === side))))
        active.add(side ? b : a);
    }
  }
  return active;
}

export function profileStats(db, at) {
  const midnight = Math.floor(at / day) * day;
  const today = {...active(midnight), live:0, deck:0};
  const cohorts = {}, deckPeriods = {}, all = milestones();
  for (const length of periods) {
    const since = midnight - (length - 1) * day;
    cohorts[length] = {since, ...milestones()};
    deckPeriods[length] = active(since);
  }
  const live = livePlayers(db, midnight, at);
  // matches_player(player,started) lets SQLite stop at the most recent
  // qualifying rival-deck game for each profile. The retained round events
  // survive overtime, whereas sides[0].played resets with the new hand.
  const people = db.prepare(`
    SELECT p.id, p.created, p.matches, (
      SELECT m.started FROM matches m
      WHERE m.player = p.id AND m.started BETWEEN ? AND ? AND EXISTS (
        SELECT 1 FROM json_each(CASE WHEN json_valid(m.state) THEN m.state END, '$.history') r,
                      json_each(r.value, '$.events') e
        WHERE json_extract(e.value, '$.type') = 'play' AND json_extract(e.value, '$.side') = 0
      )
      ORDER BY m.started DESC LIMIT 1
    ) AS deck FROM players p WHERE p.created <= ?`);
  // players.matches is the game's cumulative ranked record, including
  // scores after a public opponent takes over a seat, excluding friend
  // and co-op rounds. The computer standings live in a separate table.
  for (const {id,created,matches,deck} of people.iterate(deckPeriods[30].since, at, at)) {
    addResult(all, matches);
    for (const length of periods) {
      const cohort = cohorts[length];
      if (created >= cohort.since) addResult(cohort, matches);
      if (deck != null && deck >= cohort.since) addPlayer(deckPeriods[length], created);
    }
    const inLive = live.has(id), inDeck = deck != null && deck >= midnight;
    if (inLive) today.live++;
    if (inDeck) today.deck++;
    if (inLive || inDeck) addPlayer(today, created);
  }
  return {today, cohorts, deckPeriods, all};
}

// Keep history reads off the gameplay thread. Use one read-only WAL
// snapshot, shared across overlapping refreshes. An unavailable report
// must never look like zero activity or disable the rest of the panel.
export function profileReader(path, timeoutMs = 5000) {
  let pending;
  return at => {
    if (pending) return pending;
    let worker;
    try {
      worker = new Worker(new URL(import.meta.url), {
        workerData:{mode:'profile-stats', path, at}, env:{}, execArgv:[],
      });
    } catch { return Promise.resolve(null); }
    pending = new Promise(resolve => {
      const timeout = setTimeout(() => {
        resolve(null);
        void worker.terminate().catch(() => {});
      }, timeoutMs);
      worker.once('message', resolve);
      worker.once('error', () => resolve(null));
      worker.once('exit', () => {
        clearTimeout(timeout);
        pending = null;
        resolve(null);
      });
    });
    return pending;
  };
}

if (!isMainThread && workerData?.mode === 'profile-stats') {
  const db = new DatabaseSync(workerData.path, {readOnly:true});
  try {
    db.exec('PRAGMA query_only=ON; PRAGMA temp_store=MEMORY; PRAGMA busy_timeout=1000; BEGIN');
    const result = profileStats(db, workerData.at);
    db.exec('COMMIT');
    parentPort.postMessage(result);
  } finally { db.close(); }
}
