// node tools/portal-live-check.mjs http://127.0.0.1:8080/
// Serve the unpacked portal build at that URL. Use real SDK local mode. Rival
// messages go only to this in-memory server, including on a failed assertion.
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
let mobile;
try {
  mobile = await webkit.launch();
  const host = await desktop.newPage({viewport:{width:1366,height:768}, reducedMotion:'reduce'});
  const guest = await mobile.newPage({viewport:{width:402,height:714}, userAgent:devices['iPhone 14'].userAgent, isMobile:true, hasTouch:true, reducedMotion:'reduce'});
  const both = fn => Promise.all([host,guest].map(fn));
  const hit = async (p,selector) => {
    const target = p.locator(selector).first();
    if (p === guest) await target.tap(); else await target.click();
  };
  await both(async (p,i) => {
    p.on('pageerror',err => errors.push(err.message));
    await mutePage(p);
    await p.route('**/painter/rival/**',async route => {
      const req = route.request(), path = new URL(req.url()).pathname.slice('/painter/rival'.length);
      const [status,data] = handle(req.method(),path,req.postDataJSON(),{
        headers:{authorization:req.headers().authorization, 'x-forwarded-for':'test-seat-'+i, 'x-animyth-source':'portal'}, socket:{},
      });
      if (path === '/trail' && req.postDataJSON().kind === 'lost') lostReports[i].push(req.postDataJSON());
      if (status !== 200) errors.push([path,status]);
      await route.fulfill({status,json:data,headers:{'access-control-allow-origin':'*',
        'access-control-allow-headers':'content-type, authorization'}});
    });
  });
  const ready = p => p.waitForFunction(() => window.Animyth?.live?.session() && Animyth.portal.state.playing &&
    document.querySelector('#commit')?.offsetWidth && !document.querySelector('#commit').disabled);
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
  await both(ready);
  const [a,b] = await both(state);
  assert(a.bridges && b.bridges);
  assert(a.match && a.match === b.match && a.friendly && b.friendly && a.untouched && b.untouched && !b.emotes);
  await both(async p => {
    await hit(p,'#hand button:not([aria-disabled])');
    await hit(p,'.placement-target');
    await p.waitForSelector('.is-planned');
    // A graphics reset must never reconnect, leave the room or submit a turn.
    const canvas = p.locator('#arenaStage[data-renderer=ready] #arenaCanvas');
    const planned = await p.locator('.is-planned').first().getAttribute('data-anchor');
    await canvas.evaluate(el=>el.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext());
    await p.waitForSelector('body.arena-offline');
    await canvas.waitFor();
    assert.equal((await state(p)).match,a.match);
    assert.equal(await p.locator('.is-planned').first().getAttribute('data-anchor'),planned);
    await hit(p,'#commit');
  });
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
  assert(next.bridges && other.bridges);
  assert(next.match && next.match !== a.match && next.match === other.match && next.untouched && other.untouched);
  assert.deepEqual(errors,[]);
  for (const reports of lostReports) {
    assert(reports.length, 'both players report their lost WebGL context');
    assert.deepEqual(Object.keys(reports[0].device),['form']);
    assert.equal(reports[0].trail.at(-1)[1],'gl-lost');
  }
  assert.deepEqual(lostReports.map(rows=>rows[0].device.form),['desktop','mobile']);
  console.log('PASS portal WebGL reports for desktop and mobile');
  console.log('PASS instant lobby, SDK invite, cards, WebGL recovery, reload, six rounds, rematch, chat setting and save isolation');
} finally {
  await desktop.close();
  await mobile?.close();
}
