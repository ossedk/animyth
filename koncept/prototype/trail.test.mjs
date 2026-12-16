import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import {runInNewContext} from 'node:vm';

const script = readFileSync(new URL('./trail.js', import.meta.url), 'utf8');

// Each tab or frame has a separate JS realm, but shares origin storage and locks.
// Dropping the realm releases its locks without firing pagehide on a hard kill.
function browser() {
  const store = new Map(), held = new Map(), timers = [], reports = [];
  let now = 0, serial = 0;
  const storage = {
    get length() { return store.size; },
    key: i => [...store.keys()][i],
    getItem: key => store.get(key) ?? null,
    setItem: (key, value) => store.set(key, value),
    removeItem: key => store.delete(key),
  };
  function advance(ms) {
    const end = now + ms;
    for (;;) {
      timers.sort((a,b) => a.at - b.at);
      if (!timers.length || timers[0].at > end) break;
      const task = timers.shift();
      if (task.tab.dead) continue;
      now = task.at;
      task.fn();
      if (task.period) timers.push({...task, at:now + task.period});
    }
    now = end;
  }
  function open({portal=true, locks=true, hidden=false, denied=false, app=true}={}) {
    const listeners = {};
    const on = (name, fn) => { listeners[name] = fn; };
    const document = {hidden, addEventListener:on, documentElement:{hasAttribute:() => portal},
      querySelector:selector => selector.includes('app.js?v=')
        ? app && {href:'app.js?v=live-start-1&other=private'}
        : {src:'portal.js?v=lantern-1'}};
    const tab = {
      event: (name, event={}) => listeners[name](event),
      hide(value) { document.hidden = value; this.event('visibilitychange'); },
      kill() {
        this.dead = true;
        for (const [key, owner] of held) if (owner === this) held.delete(key);
      },
    };
    const manager = {async request(key, options, callback) {
      if (locks === 'blocked') throw new Error('restricted frame');
      if (held.has(key)) {
        assert(options.ifAvailable);
        return callback(null);
      }
      held.set(key,tab);
      try { return await callback({name:key}); }
      finally { if (held.get(key) === tab) held.delete(key); }
    }};
    const page = {document, addEventListener:on, Date:{now:() => now}, crypto:{randomUUID:() => 'slot-' + ++serial},
      innerWidth:1200, innerHeight:800, devicePixelRatio:1, matchMedia:() => ({matches:true}),
      navigator:{userAgent:'Macintosh', locks:locks ? manager : undefined}, location:{hostname:'play.animyth.gg'},
      localStorage:denied ? new Proxy({}, {get() { throw new Error('blocked'); }}) : storage,
      setInterval:(fn, period) => timers.push({fn, period, tab, at:now+period}),
      setTimeout:(fn, ms) => timers.push({fn, tab, at:now+ms}),
      fetch:async (url, opts) => reports.push({url, body:JSON.parse(opts.body)})};
    runInNewContext(script, page);
    tab.mark = page.Animyth.trail.mark;
    return tab;
  }
  return {open, advance, reports, store};
}

test('opening another frame cannot report a running battle as two crashes at 10 and 795 seconds', () => {
  const {open,advance,reports} = browser();
  const battle = open();
  advance(100); battle.mark('battle_resume');
  for (const delay of [6300,200,100,0]) { advance(delay); battle.mark('model'); }
  advance(3400); open();
  advance(784950); open();
  advance(20000);
  assert.deepEqual(reports.map(r=>r.body.lasted), []);
});

test('a hard kill is reported once, even with a surviving tab and two simultaneous launches', () => {
  const {open,advance,reports,store} = browser();
  const live = open(), lost = open();
  live.mark('world');
  lost.mark('battle_resume','private');
  advance(10200);
  lost.kill();
  open({portal:false});
  assert.equal(reports.length, 0);
  open();
  open();
  advance(20000);
  assert.deepEqual(reports, [{url:'https://play.animyth.gg/painter/rival/trail', body:{
    kind:'crash', version:'live-start-1', lasted:10, device:{form:'desktop'},
    trail:[[0,'boot',''],[0,'battle_resume','']],
  }}]);
  // save.js synchronizes animyth.* keys unless explicitly excluded.
  assert(![...store.keys()].some(key => key.startsWith('animyth.')));
});

test('the site and portal are separate, and non-preloaded builds keep the old version lookup', () => {
  const {open,reports} = browser();
  const site = open({portal:false, app:false});
  site.mark('battle_resume');
  site.kill();
  open();
  assert.equal(reports.length, 0);
  open({portal:false});
  assert.equal(reports.length, 1);
  assert.equal(reports[0].url, '/painter/rival/trail');
  assert.equal(reports[0].body.version, 'lantern-1');
  assert.equal(reports[0].body.device.w, 1200);
});

test('pagehide, hidden kills and initial background loads are quiet; bfcache restore resumes tracking', async () => {
  const {open,advance,reports} = browser();
  const hidden = open({hidden:true});
  hidden.mark('world'); hidden.kill();
  const away = open();
  away.mark('world'); away.hide(true); away.kill();
  const parked = open();
  parked.mark('world');
  parked.event('pagehide',{persisted:true});
  await new Promise(setImmediate);
  open();
  advance(20000);
  assert.equal(reports.length, 0);
  parked.event('pageshow',{persisted:true});
  parked.mark('battle_resume');
  parked.kill();
  open();
  assert.equal(reports.length, 1);
  assert.equal(reports[0].body.trail.at(-1)[1], 'battle_resume');
});

for (const locks of [false,'blocked']) test('heartbeat fallback with locks ' + locks, async () => {
  const {open,advance,reports} = browser();
  const first = open({locks});
  await Promise.resolve();
  first.mark('battle_resume');
  open({locks});
  await Promise.resolve();
  advance(20000);
  assert.equal(reports.length, 0);
  first.kill();
  open({locks});
  open({locks});
  await Promise.resolve();
  advance(20000);
  await Promise.resolve();
  assert.deepEqual(reports.map(r=>r.body.lasted), [20]);
});

test('legacy slots get a heartbeat grace period so an older open build is not reported', async () => {
  const {open,store,advance,reports} = browser();
  const old = {start:0,last:10000, device:{form:'desktop'}, steps:[[0,'boot',''],[1,'world','']]};
  const key = 'animyth.trail.portal.v1';
  store.set(key, JSON.stringify(old));
  open();
  await Promise.resolve();
  store.set(key, JSON.stringify({...old,last:15000}));
  advance(20000);
  assert.equal(reports.length, 0);
  await Promise.resolve();
  open();
  await Promise.resolve();
  advance(20000);
  assert.deepEqual(reports.map(r=>r.body.lasted), [15]);
  assert(!store.has(key));
});

test('storage denial still allows immediate error and graphics loss reports', () => {
  const {open,reports} = browser();
  const page = open({denied:true});
  page.event('error',{message:'private',error:new Error(),filename:'app.js',lineno:2});
  page.event('webglcontextlost',{target:{id:'arenaCanvas'}});
  assert.deepEqual(reports.map(r=>r.body.kind), ['error','lost']);
  assert(!JSON.stringify(reports).includes('private'));
});
