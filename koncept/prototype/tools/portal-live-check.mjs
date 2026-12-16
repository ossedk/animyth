// node tools/portal-live-check.mjs http://127.0.0.1:8080/
// Serve the unpacked portal build at that URL. Use real SDK local mode. Rival
// messages go only to this in-memory server, including on a failed assertion.
// Add --late-arena to delay the desktop bundle and phone terrain past turn one
// becoming interactive, then release them with a card planned on each device.
// Or --retry-arena to drop each first request and check automatic recovery.
// --lost-ready drops the desktop response and phone request for the first Ready.
// --motion also requires an animated cross-device clash on the middle bridge.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {mutePage} from './local-rival-test.mjs';
process.env.RIVAL_DB = ':memory:';
process.env.RIVAL_MAIL = 'off';
const {handle} = await import('./rival-server.mjs');
const {chromium, webkit, devices} = createRequire(import.meta.url)('playwright');
const url = new URL(process.argv[2]);
assert(['127.0.0.1', 'localhost', '[::1]'].includes(url.hostname));
url.searchParams.set('useLocalSdk','true');
const desktop = await chromium.launch({executablePath:process.env.CHROMIUM_PATH, args:['--enable-unsafe-swiftshader','--mute-audio']});
const errors = [];
const lostReports = [[],[]];
const lateArena = process.argv.includes('--late-arena');
const motion = process.argv.includes('--motion');
const reducedMotion = motion ? 'no-preference' : 'reduce';
const retryArena = process.argv.includes('--retry-arena');
const lostReady = process.argv.includes('--lost-ready'), attempts = [0,0];
const blocked = [0,0], accepted = [false,false];
let release;
const held = new Promise(resolve => { release = resolve; });
const started = Date.now();
let beat = started, longestGap = 0;
const watchdog = setInterval(() => {
  const at = Date.now();
  longestGap = Math.max(longestGap, at - beat);
  beat = at;
}, 1000);
console.log('Portal lobby', new Date(started).toISOString(), lateArena ? 'late arena' : retryArena ? 'retry arena' : 'regular');
let mobile;
try {
  mobile = await webkit.launch();
  const host = await desktop.newPage({viewport:{width:1366,height:768}, reducedMotion});
  const guest = await mobile.newPage({viewport:{width:402,height:714}, userAgent:devices['iPhone 14'].userAgent, isMobile:true, hasTouch:true, reducedMotion});
  const both = fn => Promise.all([host,guest].map(fn));
  const hit = async (p,selector) => {
    const target = p.locator(selector).first();
    if (p === guest) await target.tap(); else await target.click();
  };
  await both(async (p,i) => {
    p.on('pageerror',err => errors.push(err.message));
    await mutePage(p);
    if (lateArena || retryArena) await p.route(i === 0 ? '**/arena.bundle.js*' : '**/askebroen-tripo.glb*', async route => {
      blocked[i]++;
      if (retryArena && blocked[i] === 1) return route.abort();
      if (lateArena) await held;
      if (!p.isClosed()) await route.fallback();
    });
    await p.route('**/painter/rival/**',async route => {
      const req = route.request(), path = new URL(req.url()).pathname.slice('/painter/rival'.length);
      if (path === '/count') { errors.push('Unexpected browser counter'); return route.abort(); }
      const drop = lostReady && path === '/live/room-ready' && ++attempts[i] === 1;
      if (drop && i === 1) return route.abort();
      const [status,data] = handle(req.method(),path,req.postDataJSON(),{
        headers:{authorization:req.headers().authorization, 'x-forwarded-for':'test-seat-'+i, 'x-animyth-source':'portal'}, socket:{},
      });
      if (path === '/trail' && req.postDataJSON().kind === 'lost') lostReports[i].push(req.postDataJSON());
      if (path === '/live/room-ready') accepted[i] = status === 200 && Boolean(data.accepted || data.match);
      if (status !== 200) errors.push([path,status]);
      if (drop) return route.abort();
      await route.fulfill({status,json:data,headers:{'access-control-allow-origin':'*',
        'access-control-allow-headers':'content-type, authorization'}});
    });
  });
  async function ready(p) {
    try {
      await p.waitForFunction(() => window.Animyth?.live?.session() && Animyth.portal.state.playing &&
        document.querySelector('#commit')?.offsetWidth && !document.querySelector('#commit').disabled);
    } catch (error) {
      // Capture both seats, without credentials, invite links or hand contents.
      const seats = await both(page => page.evaluate(() => {
        const a = window.Animyth, commit = document.querySelector('#commit');
        return {round:a?.live?.session()?.have ?? null, playing:a?.portal?.state.playing,
          visible:!document.hidden, renderer:document.querySelector('#arenaStage')?.dataset.renderer ?? 'pending',
          commitVisible:Boolean(commit?.offsetWidth), disabled:commit?.disabled, dialog:Boolean(document.querySelector('dialog[open]'))};
      }).catch(() => null));
      console.error('Portal startup', {failed:p === host ? 'desktop' : 'mobile', accepted, seats,
        elapsed:Date.now()-started, longestGap:Math.max(longestGap,Date.now()-beat), errors});
      throw error;
    }
  }
  const state = p => p.evaluate(async () => {
    const session = Animyth.live.session(), sdk = await Animyth.portal.ready;
    const saved = JSON.parse(sdk.data.getItem('animyth.save'));
    return {match:session.match, round:session.have, friendly:session.friendly, bridges:session.view.bridges,
      emotes:Animyth.live.settings().emotes, untouched:!saved['animyth.collection.v3'] &&
        !saved['animyth.awakener.v1'] && !JSON.stringify(saved).includes('secret')};
  });
  await host.goto(url.href+'&instantJoin=true');
  const code = (await host.locator('.room-code b').textContent()).trim();
  const invite = new URL(await host.evaluate(room => Animyth.portal.inviteLink(room),code));
  assert.equal(new URLSearchParams(invite.searchParams.get('czy_invite_params')).get('room'),code);
  await guest.goto(url.href+'&disableChat=true&'+invite.searchParams.toString());
  await both(p => hit(p, '[data-room-ready]'));
  if (lostReady) {
    await host.waitForSelector('[data-room-ready][aria-pressed=true]:enabled');
    await guest.getByText(/Still not ready/).waitFor();
    assert.deepEqual(accepted,[true,false]);
    assert.deepEqual(attempts,[1,1]);
    await hit(guest,'[data-room-ready]');
  }
  await both(ready);
  if (lostReady) assert.deepEqual(attempts,[1,2]);
  assert.deepEqual(accepted,[true,true]);
  if (lateArena) {
    assert.deepEqual(blocked,[1,1]);
    await both(p => p.waitForSelector('body.arena-offline'));
  }
  console.log('Both playable after',Date.now()-started,'ms');
  const [a,b] = await both(state);
  assert(a.bridges && b.bridges);
  assert(a.match && a.match === b.match && a.friendly && b.friendly && a.untouched && b.untouched && !b.emotes);
  const planned = await both(async p => {
    await hit(p,'#hand button:not([aria-disabled])');
    await hit(p,motion ? '.placement-target[data-lane="1"]' : '.placement-target');
    await p.waitForSelector('.is-planned');
    return p.locator('.is-planned').first().getAttribute('data-anchor');
  });
  release();
  await both(async (p,i) => {
    // Both cold startup and context restoration must preserve the turn.
    const canvas = p.locator('#arenaStage[data-renderer=ready] #arenaCanvas');
    await canvas.waitFor();
    await p.waitForFunction(() => Animyth.arena.stats()?.triangles > 100);
    if (retryArena) assert.equal(blocked[i],2, 'only the failed resource is retried once');
    assert.equal((await state(p)).match,a.match);
    assert.ok(planned[i]);
    assert.equal(await p.locator('.is-planned').first().getAttribute('data-anchor'),planned[i]);
    await canvas.evaluate(el=>el.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext());
    await p.waitForSelector('body.arena-offline');
    await canvas.waitFor();
    assert.equal((await state(p)).match,a.match);
    assert.equal(await p.locator('.is-planned').first().getAttribute('data-anchor'),planned[i]);
    await hit(p,'#commit');
  });
  if (motion) {
    await both(p=>p.waitForFunction(()=>{
      const {renderer,shot,legends}=document.querySelector('#arenaStage').dataset;
      return renderer==='ready' && shot?.startsWith('clash-') && shot.endsWith('-1') &&
        legends?.includes('0-') && legends.includes('1-') && Animyth.arena.stats()?.triangles>100;
    }));
    console.log('PASS animated clash with both actors on both clients');
  }
  const round = (p,number) => p.waitForFunction(n => Animyth.live.session()?.have === n && !document.querySelector('#commit').disabled, number);
  await both(p => round(p,2));
  await guest.reload({waitUntil:'domcontentloaded'});
  await ready(guest);
  const back = await state(guest);
  assert.equal(back.match,a.match);
  assert.equal(back.round,2);
  for (let n=2; n<=9; n++) {
    await both(async p => {
      await hit(p,'#commit');
      if (await p.locator('#passConfirm').isVisible()) await hit(p,'#passConfirm');
    });
    if (n<6) await both(p => round(p,n+1));
    else {
      await both(p=>p.waitForFunction(next=>document.querySelector('#resultDialog[open]') ||
        (Animyth.live.session()?.have===next && !document.querySelector('#commit').disabled),n+1));
      if (await host.locator('#resultDialog[open]').count()) break;
    }
  }
  await both(p => hit(p,'#resultDialog[open] #rematch'));
  await both(ready);
  const [next,other] = await both(state);
  await both(async p => assert.equal(await p.locator('#rulesDialog .playtest').count(),0));
  assert(next.bridges && other.bridges);
  assert(next.match && next.match !== a.match && next.match === other.match && next.untouched && other.untouched);
  assert.deepEqual(errors,[]);
  for (const reports of lostReports) {
    assert(reports.length, 'both players report their lost WebGL context');
    for (const report of reports) {
      assert.deepEqual(Object.keys(report).sort(), ['kind','trail','version']);
      assert.equal(report.trail.length, 1);
      assert.equal(report.trail[0][0], 0);
      assert.equal(report.trail[0][1], 'gl-lost');
    }
  }
  console.log('PASS WebGL reports from desktop and phone omit device information and player activity');
  console.log('PASS instant lobby, SDK invite, cards, WebGL recovery, reload, match result, rematch, chat setting and save isolation');
} finally {
  clearInterval(watchdog);
  release();
  await desktop.close();
  await mobile?.close();
}
