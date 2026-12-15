// Local-only. node tools/arena-capacity.mjs 200 1800   (players, seconds)
// One real HTTP server per process. Isolated database, synthetic identities, mail disabled.
import { isolatedArena } from './local-rival-test.mjs';
import assert from 'node:assert/strict';
import { setTimeout as wait } from 'node:timers/promises';
import '../cards.js';
const { starterDeck: deck, cards } = globalThis.Animyth;
const count = Number(process.argv[2] ?? 4), seconds = Number(process.argv[3] ?? 10), quick = seconds < 60;
assert(Number.isInteger(count) && count > 0 && count <= 200 && count % 2 === 0);
assert(Number.isFinite(seconds) && seconds > 0 && seconds <= 3600);
const arena = isolatedArena(true);
const pass = { plays: [], wake: null };
let server, origin, pending = 0, peak = 0, started;
const durations = new Map(), expected = { ranked: 0, coop: 0, duel: 0, rejoined: 0, duplicatesRefused: 0 };
let queued = Promise.resolve();
const queueDelays = [], dropped = [];
async function request(path, user, body = {}, duplicate = false, number = 0) {
  const before = performance.now(); peak = Math.max(peak, ++pending);
  try {
    const response = await fetch(origin + path, { method: 'POST', headers: { 'content-type': 'application/json',
      'x-forwarded-for': 'local-' + (user?.number ?? number), authorization: user ? 'Bearer ' + user.id + '.' + user.secret : '' },
      body: JSON.stringify(body), signal: AbortSignal.timeout(45000) });
    const data = await response.json();
    if (duplicate) { assert.equal(response.status, 409); expected.duplicatesRefused++; }
    else assert.equal(response.status, 200, [path, response.status, data.error].join(' '));
    if (!durations.has(path)) durations.set(path, []);
    durations.get(path).push(performance.now() - before);
    return data;
  } catch (error) {
    console.error('First failed request', {path, elapsedMs:performance.now()-before, pending, metrics:server.meter()});
    throw error;
  } finally { pending--; }
}
async function account(number) {
  const user = { ...await request('/account', null, {}, false, number), number };
  await request('/collection', user, { cards: Object.fromEntries(deck.map(id => [id, { copies: 1, finish: 'standard' }])) });
  await request('/deck', user, { deck, build: [], call: null, realm: 'ember', name: [3, 7], portrait: 'tan-braids-brown-ember-rillik' });
  return user;
}
const pause = ms => wait(quick ? 20 : ms);
const summary = samples => {
  const sorted = samples.toSorted((a, b) => a - b);
  const at = p => +sorted[Math.floor((sorted.length - 1) * p)].toFixed(2);
  return { requests: sorted.length, p50ms: at(.5), p95ms: at(.95), p99ms: at(.99), maxMs: at(1), over1s: sorted.filter(ms => ms > 1000).length, over8s: sorted.filter(ms => ms > 8000).length };
};
async function runPair(a, b, index) {
  const pair = [a, b], both = fn => Promise.all(pair.map(fn));
  await pause((index * 191) % 5000);
  for (let game = 0; performance.now() - started < seconds * 1000 || game === 0; game++) {
    const mode = ['ranked', 'coop', 'duel'][(index + game) % 3];
    let match;
    if (mode === 'ranked') {
      // Serialize only queue entry, to pair known opponents and verify their final records.
      const enqueued = performance.now();
      queued = queued.catch(()=>{}).then(async () => {
        assert((await request('/live/join', a)).waiting);
        match = (await request('/live/join', b)).match;
        if(!match) {
          await both(user=>request('/live/leave',user));
          assert.fail('Known pair did not match immediately, check heartbeat and rating');
        }
        queueDelays.push(performance.now()-enqueued);
      });
      await queued;
    } else {
      // Friends take turns hosting. The public 10-entry / 10-minute limit is enforced unchanged.
      const [maker, visitor] = mode==='coop' ? [a,b] : [b,a];
      const {room: code} = await request('/live/room', maker, { mode, realm: 'ember', roomProtocol:2 });
      await pause(7300); // Host tabs out to share the invite.
      const guest = await request('/live/enter', visitor, { code, roomProtocol:2 });
      const host = await request('/live/poll', maker, { room: code });
      assert(host.paired && guest.paired); expected.rejoined++;
      await pause(1100);
      const ready = await both(user => {
        const {revision, role} = user === maker ? host : guest;
        return request('/live/room-ready', user, {code, revision, role, accept:true, roomProtocol:2});
      });
      match = ready.find(x => x.match)?.match; assert(match);
    }
    let answered = false;
    for (let round = 1; round <= 6; round++) {
      const poll = (user, view) => request('/live/poll', user, { match, view, ready:round });
      const answers = await both(user => poll(user, true));
      for (const x of answers) assert.equal(x.match, match);
      await pause(1550);
      await both(user => poll(user, false));
      await pause(1550);
      const turns = await both((user, i) => {
        const mine = answers[i].state.sides[0], lane = mode === 'coop' ? answers[i].coop.home : 1;
        const id = mine.hand.find(id => cards[id].cost <= mine.energy);
        // Alternate the attacking seat in ranked matches so a scripted winning streak cannot
        // move a fixed pair beyond the ±350 immediate matchmaking band and invalidate this workload.
        const attacks = mode !== 'ranked' || Math.floor(game / 3) % 2 === i;
        const plan = attacks && round === 1 && id ? { plays:[{id, lane}], wake:null } : pass;
        return request('/live/plan', user, {match, round, plan});
      });
      const results = await both(user => request('/live/poll', user, { match, have:round }));
      assert(results.every(x => x.decided?.round === round));
      if (turns.some(x => x.over)) {
        assert(results.every(x => x.over && x.result));
        await request('/live/plan', a, {match, round, plan:pass}, true);
        expected[mode]++; answered = true; break;
      }
      await pause(1150);
    }
    assert(answered);
    await pause(6300);
  }
}
function totals() {
  return arena.inspect(db => {
    const one = q => db.prepare(q).get().n;
    return { accounts: one('select count(*) n from players'), done: one('select count(*) n from live where done=1'),
      open: one('select count(*) n from live where done=0'),
      rankedDone: one("select count(*) n from live where done=1 and json_extract(data,'$.friendly')=0"), scored: one('select sum(matches) n from players'),
      versions: one('select coalesce(sum(matches),0) n from deck_scores'),
      rewards: one('select count(*) n from prizes'), saves: one('select count(*) n from saves') };
  });
}
try {
  server = await arena.start(); origin = server.origin;
  const users = [];
  for (let i=0; i<count; i+=4) users.push(...await Promise.all(Array.from({length:Math.min(count-i,4)}, (_,j) => account(i+j))));
  const player = users[0], data = {'animyth.test':'local'};
  await request('/save/code', player); await request('/save/put', player, {base:0, data});
  durations.clear(); started = performance.now();
  const marks = [];
  let lastCount=0;
  function checkpoint() {
    const all=durations.get('/live/plan')??[];
    const mark={elapsed:Math.round((performance.now()-started)/1000), ...expected, failedPairs:dropped.length, ...server.meter(),
      recentPlan:all.length>lastCount ? summary(all.slice(lastCount)) : null};
    lastCount=all.length;
    marks.push(mark);console.error(JSON.stringify(mark));
  }
  const interval = setInterval(checkpoint,300000).unref();
  // A missed deadline must not erase the other players' measurements. Mark the run as failed,
  // keep measuring the remaining pairs, and still perform the database/rollback checks.
  await Promise.all(Array.from({length:count/2}, (_,i) => runPair(users[2*i], users[2*i+1], i).catch(err=>{
    const report={pair:i, afterSeconds:Math.round((performance.now()-started)/1000), error:err.message.slice(0,200)};
    console.error(JSON.stringify(report)); dropped.push(report); process.exitCode=1;
  })));
  clearInterval(interval);
  const elapsed = (performance.now() - started)/1000;
  const {cpu, seconds:cpuSeconds, rss, maxLoopMs, p99LoopMs} = server.meter();
  const workload = Object.fromEntries([...durations].map(([key, arr]) => [key, summary(arr)]));
  const latency = summary([...durations.values()].flat());
  const before = totals();
  if(!dropped.length) {
    assert.equal(before.done, expected.ranked+expected.duel+expected.coop);
    assert.equal(before.open, 0);
    assert.equal(before.rankedDone, expected.ranked);
  }
  assert.equal(before.scored, 2*before.rankedDone); assert.equal(before.versions, before.scored);
  // A real older binary uses the new database, reads new saves and writes the next save.
  origin = (await arena.start('previous')).origin;
  assert.deepEqual((await request('/save/get', player)).data, data);
  const me = (await request('/me', player)).me;
  const updated = {'animyth.test':'after rollback'};
  await request('/save/put', player, {base:1, data:updated});
  origin = (await arena.start()).origin;
  const restored = await request('/save/get', player);
  assert.deepEqual(restored.data, updated); assert.equal(restored.version, 2);
  assert.equal((await request('/me', player)).me.matches, me.matches);
  assert.deepEqual(totals(), before);
  console.log(JSON.stringify({ date:new Date().toISOString(), serverHash: arena.digest, rollbackCommit:arena.rollbackCommit, players:count,
    requestedSeconds:seconds, elapsedSeconds:+elapsed.toFixed(2), errors:dropped.length, dropped, maxInflight:peak, localQueueToMatch:queueDelays.length ? summary(queueDelays) : null, latency, workload, peakLoopMs:maxLoopMs,
    p99LoopMs, lastRSS:rss, meanCPUPercentOfCore:cpu ? +((cpu.user+cpu.system)/cpuSeconds/10000).toFixed(2) : null,
    marks, ...expected, db:before, rollbackSaveVersion:restored.version, rollbackTotalsIntact:true },null,2));
} finally { await arena.close(); }
