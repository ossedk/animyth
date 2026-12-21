const test = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {runInNewContext} = require('node:vm');

// Run both client scripts with a controllable network and clock, no browser or audio.
const settle = () => new Promise(resolve => setImmediate(resolve));
function fixture(replies = []) {
  const requests = [], timers = new Set(), ready = {setAttribute() {}}, status = {}, swap = {};
  const controls = {'#rivalTitle': {focus() {}}, '[data-room-time]': {}, '[data-room-status]': status,
    '[data-room-ready]': ready, '[data-room-role][aria-pressed=false]': swap};
  const dialog = Object.assign(new EventTarget(), {
    open:false, showModal() { this.open = true; },
    querySelector: key => controls[key] ?? null, querySelectorAll: () => [ready, swap],
  });
  const document = Object.assign(new EventTarget(), {
    readyState:'complete', hidden:false, body:{classList:{contains: name => name === 'world-open'}},
    getElementById: () => null, querySelector: () => dialog.open ? dialog : null,
  });
  const A = {awakener:{get: () => ({})}, collection:{read: () => ({matches:3})}, cards:{kazrith:{name:'Kazrith'}}};
  const env = {
    document, window:{Animyth:A, addEventListener() {}}, location:{hostname:'localhost', search:''}, URLSearchParams,
    localStorage:{getItem:key => key === 'animyth.rival.v1' ? '{"id":"test"}' : null},
    performance, AbortController, setInterval() {}, MutationObserver:class { observe() {} },
    setTimeout(fn, ms) { const task = {fn, ms}; timers.add(task); return task; },
    clearTimeout: task => timers.delete(task),
    async fetch(url, {signal, body}) {
      requests.push({path:url.split('/rival')[1], body:JSON.parse(body)});
      const reply = replies.shift();
      if (typeof reply === 'function') return reply(signal);
      if (reply instanceof Error) throw reply;
      if (!reply) throw Error('Unexpected request');
      return {ok:!reply.status, status:reply.status, json:async () => reply};
    }
  };
  const load = name => runInNewContext(readFileSync(require.resolve(name), 'utf8'), env);
  load('./rival.js');
  A.rival.ui.panel = () => dialog;
  async function step(ms) {
    const [task] = timers;
    assert.equal(task?.ms, ms);
    timers.delete(task);
    task.fn();
    await settle();
  }
  return {A, requests, timers, step, document, dialog, ready, swap, status, boot:() => load('./live.js')};
}

test('setup deadlines include headers and response bodies, without retrying writes', async () => {
  const stall = signal => new Promise((resolve, reject) => signal.addEventListener('abort', () => reject(signal.reason)));
  for (const path of ['/account', '/collection', '/deck', '/me']) {
    for (const block of [stall, signal => ({ok:true, json:() => stall(signal)})]) {
      const {A, requests, timers, step} = fixture([block]);
      const aborted = assert.rejects(A.rival.api.ask(path), {name:'AbortError'});
      await settle();
      await step(8000);
      await aborted;
      assert.deepEqual(requests.map(r => r.path), [path]);
      assert.equal(timers.size, 0);
    }
  }
});

const active = {match:'current', state:{}, round:3};
const paired = {room:'ABCDE', roomProtocol:2, paired:true, revision:1, here:true, accepted:false, left:60000};
test('recovery retries lost polls and server errors, without joining a new match', async () => {
  const sim = fixture([new TypeError('offline'), {status:503}, active]);
  sim.boot();
  for (const ms of [2500, 1000, 2000]) await sim.step(ms);
  assert.match(sim.dialog.innerHTML, /data-live-return/);
  assert.deepEqual(sim.requests, Array(3).fill({path:'/live/poll', body:{view:true, visible:true}}));
  assert.equal(sim.timers.size, 0);
});

test('recovery stops on permanent failures, exhaustion or player interaction', async () => {
  for (const status of [401, 404, 409, 429, 503]) {
    const sim = fixture(Array(3).fill({status}));
    sim.boot();
    await sim.step(2500);
    if (status === 503) { await sim.step(1000); await sim.step(2000); }
    assert.equal(sim.timers.size, 0);
    assert.equal(sim.dialog.open, false);
  }
  const sim = fixture([new TypeError('offline'), active]);
  sim.boot();
  await sim.step(2500);
  sim.A.live.room();
  await sim.step(1000);
  assert.equal(sim.requests.length, 1);
  assert.match(sim.dialog.innerHTML, /room-hub/);
});

test('a hidden tab discards its pending result and checks again on resume', async () => {
  const sim = fixture([() => {
    sim.document.hidden = true;
    return {ok:true, json:async () => active};
  }, {idle:true}]);
  sim.boot();
  await sim.step(2500);
  assert.equal(sim.dialog.open, false);
  assert.equal(sim.timers.size, 0);
  sim.document.hidden = false;
  sim.document.dispatchEvent(new Event('visibilitychange'));
  await settle();
  assert.equal(sim.requests.length, 2);
  assert.equal(sim.dialog.open, false);
});

test('a late poll cannot restore a stale match after wake or over a new game', async () => {
  for (const wake of [true, false]) {
    let reply;
    const sim = fixture([() => new Promise(resolve => { reply = resolve; }), {idle:true}]);
    sim.boot();
    await sim.step(2500);
    if (wake) {
      for (const hidden of [true, false]) {
        sim.document.hidden = hidden;
        sim.document.dispatchEvent(new Event('visibilitychange'));
      }
    } else sim.A.rivalRun = {match:'different'};
    reply({ok:true, json:async () => active});
    await settle();
    assert.equal(sim.requests.length, wake ? 2 : 1);
    assert.equal(sim.dialog.open, false);
    assert.equal(sim.timers.size, 0);
  }
});

test('a lost Ready requires a fresh click only if the server still needs it', async () => {
  for (const accepted of [true, false]) {
    const result = {...paired, accepted};
    const sim = fixture([paired, new TypeError('offline'), result, result, {...paired, accepted:true}]);
    sim.boot();
    await sim.step(2500);
    sim.ready.onclick();
    await settle();
    assert.equal(sim.ready.disabled, true);
    for (let i=0; i<2; i++) {
      await sim.step(1000);
      assert.equal(sim.ready.disabled, false);
      assert.equal(sim.status.textContent.includes('again'), !accepted);
    }
    assert.equal(sim.requests.filter(r => r.path === '/live/room-ready').length, 1);
    if (!accepted) {
      sim.ready.onclick();
      await settle();
      assert.equal(sim.requests.at(-1).body.accept, true);
    }
    assert.equal(sim.ready.textContent, 'roomUndo');
    assert.equal(sim.status.textContent, 'roomAwait');
  }
});

test('a lost Undo or Swap never carries consent across role changes', async () => {
  for (const action of ['ready', 'swap']) {
    const deal = {...paired, accepted:true, role:'shield', realm:'ember', loans:{shield:[], spark:[]}};
    const sim = fixture([deal, new TypeError('offline'), deal, {...deal, role:'spark', revision:2, accepted:false}]);
    sim.boot();
    await sim.step(2500);
    sim[action].onclick();
    await settle();
    await sim.step(1000);
    assert.match(sim.status.textContent, action === 'ready' ? /roomUndo/ : /roomSwap/);
    await sim.step(1000);
    assert.equal(sim.status.textContent, 'roomReview');
    assert.equal(sim.ready.textContent, 'roomReady');
    assert.equal(sim.requests.filter(r => r.path === '/live/room-ready').length, 1);
  }
});

test('the Haven invitation waits for live recovery and never covers a live seat or room', async () => {
  for (const [result, idle] of [[active,false], [paired,false], [{idle:true},true], [{status:401},true]]) {
    const sim = fixture([result]);
    let calls = 0;
    sim.A.homeArrival = { afterRecovery() {
      assert.equal(sim.A.live.checkingReturn(),false);
      calls++;
    }};
    sim.boot();
    assert.equal(sim.A.live.checkingReturn(),true);
    await sim.step(2500);
    assert.equal(calls,idle ? 1 : 0);
    assert.equal(sim.requests.length,1);
  }
});
