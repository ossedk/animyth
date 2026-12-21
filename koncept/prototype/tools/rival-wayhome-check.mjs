// Run from prototype with Playwright available and CHROMIUM_PATH if needed.
// Two disposable, muted contexts use the in-memory rival server's actual
// request handlers. No TCP listener, external request or player account.
import assert from 'node:assert/strict';
import { existsSync, realpathSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { mutePage } from './local-rival-test.mjs';
import { launch, origin } from './isolated-game.mjs';
import { completedHome } from './wayhome-proof-fixture.mjs';
process.env.RIVAL_DB = ':memory:';
process.env.RIVAL_MAIL = 'off';
process.env.ANIMYTH_WAY_HOME = '1';
const {handle} = await import('./rival-server.mjs');
const {battle:B, cards, wayHome} = globalThis.Animyth;
const root = realpathSync(resolve(import.meta.dirname,'..'));
const browser = await launch();
const errors = [], sent = [[],[]], adopted = [new Map(),new Map()];
const clients = [
  { width:1366, height:768, deck:['revling','askefroe','kettlekit','scuttlejaw','flintail','sparrax','quillow','cindrel','magmole','brontik','slagmaw','rillik'] },
  { width:390, height:844, deck:['tovo','clapper','wicket','pennykin','snuffin','mossum','reedpip','silkin','sootveil','dewlap','lenslet','ombi'] },
];
const progress = await completedHome(globalThis.Animyth);
const pages = [];
const both = fn => Promise.all(pages.map(fn));
const press = (p,selector) => p.locator(selector).first()[p===pages[1]?'tap':'click']();
const info = p => p.evaluate(()=>Animyth.live.session()?.view);
const ready = (p,round) => p.waitForFunction(n => {
  const s = window.Animyth?.live?.session();
  return s?.view?.round===n && !s.showing && document.querySelector('#commit')?.offsetWidth && !document.querySelector('#commit').disabled;
},round);
const commit = async p => {
  await press(p,'#commit');
  if (await p.locator('#passConfirm').isVisible()) await press(p,'#passConfirm');
};
async function place(p,id,lane) {
  await press(p,'#hand button[data-card="'+id+'"]');
  await press(p,'.placement-target[data-lane="'+lane+'"]');
  await p.waitForSelector('.is-planned');
}
async function open(p,i) {
  p.setDefaultTimeout(28000);
  p.on('pageerror',error=>errors.push(error.message));
  await mutePage(p);
  await p.addInitScript(({deck,progress})=>{
    globalThis.AudioContext = globalThis.webkitAudioContext = undefined;
    HTMLMediaElement.prototype.play=async function(){this.muted=true};
    if (localStorage.getItem('animyth.intro.v1')) return;
    localStorage.setItem('animyth.rival.base','/rival');
    localStorage.setItem('animyth.awakener.v1',JSON.stringify({name:[3,10],realm:'grove',call:'twin',sigil:'star',companion:'mossum',portrait:'assets/awakener/ready/tan-curly-chestnut-grove-mossum.webp'}));
    localStorage.setItem('animyth.collection.v3',JSON.stringify({starterOpened:6,deck,matches:48,wins:42,packs:0,wayHome:progress,
      cards:Object.fromEntries(deck.map(id=>[id,{copies:1,finish:'standard'}]))}));
    for (const key of ['intro','cardLesson','packLesson','elementLesson','awakenLesson']) localStorage.setItem('animyth.'+key+'.v1','1');
  },{deck:clients[i].deck,progress});
  await p.route('**/*',async r=>{
    const req=r.request(), u=new URL(req.url());
    if (u.protocol==='blob:' && u.origin===origin) return r.continue();
    if (u.origin!==origin || u.pathname.includes('/audio/')) return r.abort();
    if (req.method()==='POST' && u.pathname.startsWith('/rival/')) {
      const path=u.pathname.slice('/rival'.length);
      const body=req.postDataJSON();
      if (path.startsWith('/live/') && (body.bridgeVersion!==1 || body.wayHomeVersion!==1)) errors.push('Missing rule version on '+path);
      if (path==='/live/plan') sent[i].push(body);
      const [status,data]=handle('POST',path,body,{headers:{...req.headers(),'x-forwarded-for':'trial-'+i},socket:{}});
      if (data.decided) adopted[i].set(data.decided.round,structuredClone(data.decided));
      if (status>=400) errors.push([path,status,data.error]);
      return r.fulfill({status,json:data});
    }
    const file=resolve(root,'.'+u.pathname+(u.pathname.endsWith('/')?'index.html':''));
    if (req.method()!=='GET'||!existsSync(file)||!realpathSync(file).startsWith(root+'/')||!statSync(file).isFile()) return r.abort();
    return r.fulfill({path:file});
  });
  await p.goto(origin+'/?wayhome=1',{waitUntil:'domcontentloaded'});
  await p.waitForSelector('.world-play');
  if (!await p.locator('[data-rival]').first().isVisible() && await p.locator('.journey-toggle').first().isVisible()) await press(p,'.journey-toggle');
  await press(p,'[data-rival]');
  await press(p,'[data-room]');
}

// Both test players cooperate. Search only their current hands and use
// legal actions. No fixed shuffle, server state edits or synthetic plays.
function position(views) {
  const state=structuredClone(views[1]);
  state.sides[1]=views[0].sides[0];
  const [ours,theirs]=state.sides;
  const found=[];
  for (const lane of [1,0,2]) for (const first of ours.hand) for (const ally of ours.hand) {
    if (first===ally || cards[first].cost+cards[ally].cost>ours.energy) continue;
    for (const enemy of theirs.hand) {
      if (!B.canPlay(state,1,enemy,lane)) continue;
      const next=B.resolveRound(state,[{plays:[{id:first,lane},{id:ally,lane}]},{plays:[{id:enemy,lane}]}],false).state;
      if (!B.canCover(next,0,lane)) continue;
      const volunteer=ours.hand.find(id=>id!==first && id!==ally && cards[id].wave===2);
      if (volunteer) found.push({lane,first,ally,enemy,volunteer});
    }
  }
  return found.sort((a,b)=>cards[b.enemy].wave-cards[a.enemy].wave)[0];
}

async function verify(round) {
  await both(p=>ready(p,round));
  const views=await both(info);
  for (const [i,v] of views.entries()) {
    assert(v.bridges && v.wayHome);
    const [mine,enemy]=v.sides;
    assert([...mine.deck,...enemy.hand,...enemy.deck].every(c=>c?.hidden));
    assert(!enemy.deckPeek && !enemy.discount && !enemy.peek);
    assert.deepEqual(mine.board,views[1-i].sides[1].board);
    assert.equal(mine.points,views[1-i].sides[1].points);
    if (round>1) {
      const expected=adopted[i].get(round-1).next;
      assert.deepEqual(v.sides,expected.sides);
      assert.equal(v.history.length,round-1);
    }
  }
  return views;
}
try {
  for (const [i,{width,height}] of clients.entries()) {
    pages.push(await browser.newPage({viewport:{width,height},isMobile:!!i,hasTouch:!!i,reducedMotion:'reduce',serviceWorkers:'block'}));
  }
  const [desktop,mobile]=pages;
  await both(open);
  await press(desktop,'[data-room-make=duel]');
  const code=(await desktop.locator('.room-code b').textContent()).trim();
  await mobile.locator('[data-room-code]').fill(code);
  await press(mobile,'[data-room-join]');
  await both(p=>p.waitForSelector('[data-room-ready]'));
  await press(desktop,'[data-room-ready]');
  await desktop.waitForSelector('[data-room-ready][aria-pressed=true]');
  await press(mobile,'[data-room-ready]');
  let round=1;
  let views=await verify(round);
  console.log('PASS Desktop and mobile both accepted a private Way Home trial.');
  let setup;
  while (!setup && round<5) {
    await both(commit);
    views=await verify(++round);
    setup=position(views);
  }
  assert(setup,'No legal footprint in this deal');
  const {lane,first,ally,enemy,volunteer}=setup;
  await place(mobile,first,lane);
  await place(mobile,ally,lane);
  await place(desktop,enemy,lane);
  await both(commit);
  views=await verify(++round);
  assert(B.canCover(views[1],0,lane));
  console.log('PASS',first,'fell against',enemy,'leaving',ally,'and a public footprint.');
  await mobile.reload({waitUntil:'domcontentloaded'});
  await press(mobile,'[data-live-return]');
  const restored=await verify(round);
  assert.deepEqual(restored[1].sides,views[1].sides);
  const control='.take-front[data-lane="'+lane+'"]';
  await place(mobile,volunteer,lane);
  await mobile.locator(control).waitFor();
  assert.match(await mobile.locator(control).innerText(),/protect/i);
  await press(mobile,control);
  await mobile.waitForSelector(control+'[aria-pressed=true]');
  console.log('PASS Reconnected mobile seat restored history and selected Protect with',volunteer);
  await both(commit);
  views=await verify(++round);
  const choice=sent[1].find(p=>p.round===round-1).plan.plays[0];
  assert.deepEqual(choice,{id:volunteer,lane,cover:true});
  for (const [seat,v] of views.entries()) {
    const event=v.history.at(-1).events.find(e=>e.type==='play' && e.side===1-seat && e.id===volunteer);
    assert.equal(event.protectedId,ally);
  }
  console.log('PASS Both clients adopted the server result and recorded the same protected ally.');
  while (round<=9) {
    await both(commit);
    await both(p=>p.waitForFunction(n=>document.querySelector('#resultDialog[open]') ||
      (window.Animyth.live.session()?.view?.round===n+1 && !Animyth.live.session().showing &&
       !document.querySelector('#commit').disabled),round));
    if (await desktop.locator('#resultDialog[open]').count()) break;
    await verify(++round);
  }
  await both(p=>p.waitForSelector('#resultDialog[open]'));
  assert.equal(adopted[0].get(round).next.outcome,0-adopted[1].get(round).next.outcome);
  assert.deepEqual(errors,[]);
  console.log('PASS Both final results after',round,'rounds with no page or service errors.');
} catch (error) {
  console.error('Errors',errors);
  for (const page of pages) if (!page.isClosed()) console.error((await page.locator('body').innerText({timeout:2000}).catch(()=>'' )).slice(-600));
  throw error;
} finally {
  await browser.close();
}
