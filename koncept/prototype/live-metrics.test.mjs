import test from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';

process.env.RIVAL_DB = ':memory:';
process.env.RIVAL_ADMIN_KEY = randomUUID();
process.env.RIVAL_MAIL = 'off';
process.env.RIVAL_AI_LIMIT = '100';

const pass = {plays:[]};
async function fixture(t) {
  t.mock.timers.enable({apis:['Date'],now:Date.UTC(2026,11,16,12)});
  const {handle, clock} = await import('./tools/rival-server.mjs?live-metrics=' + randomUUID());
  const {cards, playable} = globalThis.Animyth;
  const deck = playable.filter(id => cards[id].cost === 1).slice(0,12);
  const post = (who, path, body={}, expected=200) => {
    const authorization = who ? 'Bearer '+who.id+'.'+who.secret : path === '/admin/stats' ? 'Admin '+process.env.RIVAL_ADMIN_KEY : '';
    const [status,data] = handle('POST', path, body, {headers:{authorization}, socket:{remoteAddress:'local'}});
    assert.equal(status, expected, path+' '+(data?.error ?? ''));
    return data;
  };
  const make = () => {
    const p = post(null,'/account');
    post(p, '/collection', {cards:Object.fromEntries(deck.map(id => [id, {copies:1, finish:'standard'}]))});
    post(p, '/deck', {deck, realm:'ember', name:[1,2], build:[], call:null});
    return p;
  };
  const a = make(), b = make();
  const stats = () => {
    const {hourly, live} = post(null,'/admin/stats').activity;
    const counts = {};
    for (const row of hourly) {
      if (row.source !== 'server' || !row.key.startsWith('live_')) continue;
      assert.deepEqual(Object.keys(row).sort(), ['hour','key','n','source']);
      counts[row.key] = (counts[row.key] || 0) + row.n;
    }
    for (const p of [a,b]) assert(!JSON.stringify({hourly,live}).includes(p.id));
    return {live,counts};
  };
  const join = p => post(p, '/live/join', {visible:true,aiVersion:1,bridgeVersion:1});
  const poll = (p, more={}) => post(p, '/live/poll', {visible:true, view:true, aiVersion:1, bridgeVersion:1, ...more});
  const play = (p, match, round, plan=pass, expected=200) => post(p, '/live/plan', {match, round, plan, bridgeVersion:1}, expected);
  return {a,b,cards,stats,join,poll,play,post,wait:ms => { clock.shift += ms; }};
}

test('one public pairing counts two waits, one confirmed round and only legal, resolved human cards', async t => {
  const {a,b,cards,stats,join,poll,play,post,wait} = await fixture(t);
  post(null, '/live/presence', {visible:true},401);
  assert.deepEqual(stats().live,{online:0,queued:0,running:0});
  join(a); wait(800); join(a);
  assert.deepEqual(stats().live,{online:1,queued:1,running:0});
  wait(450);
  const {match} = join(b);
  const ids = poll(a).state.sides[0].hand.slice(0,2);
  play(a,match,1,{plays:[{id:'bogus-event',lane:1}]},400);
  play(a,match,1,{plays:ids.map((id,lane)=>({id,lane}))});
  play(a,match,1,pass,409);
  assert.equal(stats().counts.live_multi, undefined);
  assert.equal(stats().counts.live_active, undefined);
  play(b,match,1);
  poll(b,{have:1}); poll(a,{have:1});
  const events = poll(a).state.history[0].events;
  const {live,counts} = stats();
  assert.deepEqual(live,{online:2,queued:0,running:1});
  assert.equal(counts.live_human,1);
  assert.equal(counts.live_deck_ember,2);
  assert.equal(counts.live_wait_n,2);
  assert.equal(counts.live_wait_ms,1250);
  assert.equal(counts.live_wait_fast,2);
  assert.equal(counts.live_rounds,1);
  assert.equal(counts.live_active,1);
  assert.equal(counts.live_multi,1);
  assert.equal(counts['live_pair_' + ids.map(id=>cards[id].faction).sort().join('_')],1);
  assert.equal(Object.keys(counts).filter(key=>key.startsWith('live_card_')).length,2);
  for (const id of ids) assert.equal(counts['live_card_' + id],1);
  const abilityCount = Object.entries(counts).filter(([key])=>key.startsWith('live_ability_')).reduce((n,[,v])=>n+v,0);
  assert.equal(abilityCount, events.filter(e=>e.type==='ability' && e.kind!=='drainHeal').length);
  assert.equal(counts.live_timeout,undefined);
  assert(!JSON.stringify(counts).includes('bogus-event'));
  const another = poll(b).state.sides[0].hand[0];
  play(a,match,2); play(b,match,2,{plays:[{id:another,lane:2}]});
  assert.equal(stats().counts.live_active,1);
  wait(20000);
  assert.deepEqual(stats().live,{online:0,queued:0,running:1});
});

test('AI is excluded from human gauges and card statistics, including cancelled pairings', async t => {
  const {a,b,stats,join,poll,post,wait} = await fixture(t);
  join(b); wait(7000);
  assert.equal(stats().live.queued,0);
  join(a); wait(5000);
  const {match,rival} = poll(a);
  assert(rival.ai);
  assert.deepEqual(stats().live,{online:2,queued:0,running:1});
  post(a,'/live/leave',{match});
  post(a,'/live/leave',{match});
  const {live, counts} = stats();
  assert.equal(live.running,0);
  assert.equal(counts.live_ai,1);
  assert.equal(counts.live_deck_ember,1);
  assert.equal(counts.live_wait_n,1);
  assert.equal(counts.live_wait_ms,5000);
  assert.equal(counts.live_wait_fast,undefined);
  assert.equal(counts.live_leave,1);
  assert.equal(counts.live_abandoned,1);
  assert.equal(counts.live_complete,undefined);
  assert.equal(counts.live_duration_ms,undefined);
  assert.equal(counts.live_active,undefined);
  assert(!Object.keys(counts).some(key=>key.startsWith('live_card_')));
});

test('a gap counts once, reconnecting clears it, a missing plan and a takeover are distinct', async t => {
  const {a,b,stats,join,poll,play,wait} = await fixture(t);
  join(a);
  const {match} = join(b);
  poll(a,{ready:1}); poll(b,{ready:1});
  for (let i=0;i<3;i++) { wait(5000); poll(a); }
  assert.equal(stats().counts.live_away,1);
  poll(b); poll(b);
  assert.equal(stats().counts.live_reconnect,1);
  play(a,match,1);
  for (let i=0;i<6;i++) { wait(5000); poll(a); }
  assert.equal(stats().counts.live_timeout,1);
  for (let i=0;i<5;i++) { wait(5000); poll(a); }
  const {counts} = stats();
  assert.equal(counts.live_away,2);
  assert.equal(counts.live_disconnect,1);
  assert.equal(counts.live_reconnect,1);
  assert.equal(counts.live_timeout,1);
});

test('a draw across nine rounds counts one overtime and one match on both screens together', async t => {
  const {a,b,stats,join,play,poll,wait} = await fixture(t);
  join(a);
  const {match} = join(b);
  for (let round=1;round<=9;round++) {
    wait(2000);
    play(a,match,round);
    play(b,match,round);
  }
  for (const person of [a,b]) assert.equal(poll(person,{match}).state.outcome,0);
  const {counts,live} = stats();
  assert.equal(live.running,0);
  assert.equal(counts.live_rounds,9);
  assert.equal(counts.live_overtime,1);
  assert.equal(counts.live_complete,1);
  assert.equal(counts.live_duration_ms,18000);
  assert.equal(counts.live_active,undefined);
  assert.equal(counts.live_vs_ember_draw,2);
  assert.equal(counts.live_abandoned,undefined);
});

test('private rooms never inflate public presence, a co-op result counts once and replay needs agreement', async t => {
  const {a,b,stats,play,post,poll} = await fixture(t);
  const {room} = post(a,'/live/room',{mode:'coop',realm:'grove'});
  poll(a,{room});
  assert.equal(post(a,'/live/presence',{visible:false}).online,0);
  const {match} = post(b,'/live/enter',{code:room});
  poll(a); poll(b);
  assert.deepEqual(stats().live,{online:2,queued:0,running:1});
  for (let round=1;round<=6;round++) { play(a,match,round); play(b,match,round); }
  const {counts} = stats();
  assert.equal(counts.live_coop,1);
  assert.equal(counts.live_complete,1);
  assert.equal(counts.live_warden_grove_loss,1);
  assert(!Object.keys(counts).some(key=>key.startsWith('live_card_')));
  assert(post(a,'/live/replay',{match}).waiting);
  assert.equal(stats().counts.live_rematch,undefined);
  assert.equal(stats().live.queued,0);
  assert(post(b,'/live/replay',{match}).match);
  assert.equal(stats().counts.live_rematch,1);
  assert.equal(stats().counts.live_coop,2);
});
