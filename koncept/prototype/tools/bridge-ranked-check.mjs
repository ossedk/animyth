// From prototype: node tools/bridge-ranked-check.mjs [--ai]
// Desktop Chromium and mobile WebKit, actual public matching with a disposable rival service.
// All game files come from this checkout. Only the local HTTP API receives requests.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { existsSync, realpathSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';
import { isolatedArena, mutePage } from './local-rival-test.mjs';
import '../cards.js';

const { chromium, webkit } = createRequire(import.meta.url)('playwright');
const root = realpathSync(resolve(import.meta.dirname, '..'));
const counter = 'http://127.0.0.1:8766/rival/count';
const { starterDeck, bridgeAbilities, cards } = globalThis.Animyth;
// At least one of the five cards in round eight has a new ability, for every shuffle.
const deck = [...Object.keys(bridgeAbilities), ...starterDeck.slice(0, 4)];
assert.equal(new Set(deck).size, 12);
const arena = isolatedArena(), errors = [], plans = new Map(), joins = new Map();
let origin, desktop, phone;
const hit = (p,selector) => p.locator(selector).first()[p===phone?'tap':'click']();
const shot = async (p,name) => {
  if (process.env.ANIMYTH_SHOTS) await p.screenshot({path:resolve(process.env.ANIMYTH_SHOTS, name+'.jpg'),quality:90,timeout:10000});
};
const stateOf = p => p.evaluate(()=>{
  const { match, view } = Animyth.live.session();
  const [mine,enemy] = view.sides;
  return {match,round:view.round,count:view.history.length,hand:mine.hand,energy:mine.energy,wakes:mine.wakes,
    bridges:view.bridges,ot:view.overtime,hidden:!enemy.peek && !enemy.discount &&
      [...enemy.hand,...enemy.deck,...mine.deck].every(c=>c.hidden && Object.keys(c).length===1)};
});
const ready = (p,round) => p.waitForFunction(n=>{
  const session = window.Animyth?.live?.session();
  return session?.view?.round===n && !session.showing &&
    document.querySelector('#commit')?.offsetWidth && !document.querySelector('#commit').disabled;
},round);
const commit = async p=>{
  await hit(p,'#commit');
  if (await p.locator('#passConfirm').isVisible()) await hit(p,'#passConfirm');
};
const place = async (p,id,lane)=>{
  const card = '#hand button[data-card="'+id+'"]';
  if (bridgeAbilities[id]) {
    const text = await p.locator(card).getAttribute('aria-label');
    assert(text.includes(bridgeAbilities[id].name), text+' should explain '+bridgeAbilities[id].name);
  }
  await hit(p,card);
  await hit(p,'.placement-target[data-lane="'+lane+'"]');
  await p.waitForSelector('.is-planned');
};
const record = match => arena.inspect(db=>{
  const {data} = db.prepare('select data from live where id=?').get(match);
  return JSON.parse(data);
});
async function open(p) {
  p.setDefaultTimeout(33000);
  p.on('pageerror', e=>errors.push(e.message));
  await mutePage(p);
  await p.addInitScript(deck=>{
    if (location.protocol!=='http:' || localStorage.getItem('animyth.intro.v1')) return;
    localStorage.setItem('animyth.rival.base','/rival');
    localStorage.setItem('animyth.awakener.v1',JSON.stringify({name:[3,10],realm:'grove',call:'twin',sigil:'star',companion:'mossum',portrait:'assets/awakener/ready/tan-curly-chestnut-grove-mossum.webp'}));
    localStorage.setItem('animyth.collection.v3',JSON.stringify({starterOpened:6,deck,matches:48,wins:42,packs:0,cards:Object.fromEntries(deck.map(id=>[id,{copies:1,finish:'standard'}]))}));
    for (const key of ['intro','cardLesson','packLesson','elementLesson','awakenLesson']) localStorage.setItem('animyth.'+key+'.v1','1');
  },deck);
  await p.route('**/*',async r=>{
    const req=r.request(), u=new URL(req.url());
    if (u.protocol==='blob:') return r.continue();
    // Send the native beacon to the disposable service. Browser Blob payloads
    // are not available through Playwright's postData() in every engine.
    if (u.href===counter && req.method()==='POST') return r.continue({url:origin+'/count'});
    if (u.origin!==origin) return r.abort();
    if (req.method()==='POST' && u.pathname.startsWith('/rival/')) {
      const path=u.pathname.slice('/rival'.length);
      const opts={method:'POST',headers:{authorization:req.headers().authorization??'', 'content-type':'application/json'},body:req.postData()};
      if (path==='/live/join') joins.set(p,Date.now());
      if (path==='/live/plan') plans.set(p,opts);
      if (['/live/join','/live/poll','/live/plan'].includes(path) && req.postDataJSON().bridgeVersion!==1) errors.push('Missing bridgeVersion for '+path);
      const response=await fetch(origin+path,opts);
      const data=await response.json();
      if (!response.ok) errors.push([path,response.status,data.error]);
      return r.fulfill({status:response.status,json:data});
    }
    const file=resolve(root,'.'+u.pathname+(u.pathname.endsWith('/')?'index.html':''));
    if (req.method()!=='GET'||u.pathname.includes('/audio/')||!existsSync(file)||!realpathSync(file).startsWith(root+'/')||!statSync(file).isFile()) return r.abort();
    return r.fulfill({path:file});
  });
  await p.goto(origin,{waitUntil:'domcontentloaded'});
  await p.waitForSelector('.world-play');
  if (!await p.locator('[data-rival]').first().isVisible() && await p.locator('.journey-toggle').first().isVisible()) await hit(p,'.journey-toggle');
  await hit(p,'[data-rival]');
  await p.waitForSelector('[data-live]');
}
async function humans() {
  const both = fn=>Promise.all([desktop,phone].map(fn));
  await both(open);
  await both(p=>hit(p,'[data-live]'));
  await both(p=>ready(p,1));
  assert.equal(joins.size,2);
  const [a,b]=await both(stateOf);
  assert.equal(a.match,b.match);
  const start=record(a.match);
  assert(!start.friendly && !start.ai && a.bridges && b.bridges && a.hidden && b.hidden,'Expected two human ranked seats with new rules and hidden hands');
  for (const side of start.state.sides) assert.deepEqual([...side.hand,...side.deck].sort(),deck.slice().sort());
  console.log('PASS desktop Chromium and mobile WebKit paired in public ranked play');
  for (let round=1;round<=6;round++) {
    await both(commit);
    await both(p=>ready(p,round+1));
  }
  const before=await both(stateOf);
  for (const seat of before) {
    assert(seat.bridges && seat.ot && seat.hidden);
    assert.deepEqual([seat.round,seat.count,seat.hand.length,seat.energy,seat.wakes],[7,6,4,6,1]);
  }
  await both(async (p,i)=>{
    await p.locator('.live-status').filter({hasText:'Win more bridges'}).waitFor();
    assert.match(await p.locator('#rounds').textContent(), /Overtime 1\/3/);
    await shot(p,'ranked-overtime-'+i);
  });
  await phone.reload({waitUntil:'domcontentloaded'});
  await hit(phone,'[data-live-return]');
  await ready(phone,7);
  assert.deepEqual(await both(stateOf),before);
  console.log('PASS both fresh hands and mobile reconnect in overtime');
  await both(commit);
  await both(p=>ready(p,8));
  const [host,mobile]=await both(stateOf);
  for (const seat of [host,mobile]) {
    assert(seat.hidden);
    assert.deepEqual([seat.count,seat.hand.length,seat.energy],[7,5,7]);
  }
  // Two different lanes keep both orders legal. Check the actual server plan,
  // not just the order of the thumbnails in the phone's preview.
  const id=mobile.hand.includes('gloamer') ? 'gloamer' : mobile.hand.find(id=>bridgeAbilities[id]);
  const first=mobile.hand.find(card=>card!==id && cards[card].cost+cards[id].cost<=mobile.energy);
  await place(phone,first,2);
  await place(phone,id,1);
  const move='#bridgeTools [data-first="1"]';
  await phone.locator(move).waitFor();
  await shot(phone,'ranked-reorder');
  await hit(phone,move);
  assert.match(await phone.locator('#bridgeTools [data-first="0"]').getAttribute('aria-label'), new RegExp(cards[id].name));
  await both(commit);
  await both(p=>p.waitForSelector('#resultDialog[open]'));
  await both(async (p,i)=>{
    assert.match(await p.locator('#resultDialog').innerText(),/Overtime 2\/3/i);
    await shot(p,'ranked-result-'+i);
    const vote=i?'clear':'unclear';
    await hit(p,'#tacticsQuestion button[value="'+vote+'"]');
    assert.match(await p.locator('#tacticsQuestion').innerText(),/Thanks/);
  });
  const keys=['bridge_clear','bridge_unclear','bridge_reorder'];
  const counted=()=>arena.inspect(db=>Object.fromEntries(db.prepare("select step,sum(n) as n from counts where source='site' group by step").all().map(row=>[row.step,row.n])));
  const deadline=Date.now()+12000;
  while (Date.now()<deadline && !keys.every(key=>counted()[key])) await wait(250);
  const votes=counted();
  for (const step of keys) assert.equal(votes[step],1,step);
  console.log('PASS mobile + desktop feedback and reorder telemetry reached the local service');
  const end=record(a.match);
  assert(end.done && end.state.overtime && end.state.bridges);
  assert.equal(end.state.history.length,8);
  assert(!end.bot.some(Boolean));
  const winner=end.shown.plans.findIndex(plan=>plan.plays.some(play=>play.id===id && play.lane===1));
  assert(winner>=0);
  assert.deepEqual(end.shown.plans[winner].plays.map(p=>[p.id,p.lane]),[[id,1],[first,2]]);
  assert.equal(end.state.outcome,winner===0?1:-1);
  assert(end.results.every(r=>!r.friendly && r.me.matches===1));
  assert(end.results[winner].change>0);
  const records = () => arena.inspect(db=>db.prepare('select p.points,p.matches,p.wins,d.matches as plays,d.wins as victories from players p join deck_scores d on d.player=p.id order by p.wins desc').all());
  const earned=records();
  assert.deepEqual(earned.map(r=>[r.matches,r.wins,r.plays,r.victories]),[[1,1,1,1],[1,0,1,0]]);
  assert.equal(earned[0].points,end.results[winner].me.points);
  for(const p of [desktop,phone]){
    assert.equal(JSON.parse(plans.get(p).body).round,8);
    const late=await fetch(origin+'/live/plan',plans.get(p));
    assert.equal(late.status,409);
    assert.equal((await late.json()).error,'late');
  }
  assert.deepEqual(records(),earned);
  console.log('PASS',id,'then',first,'reordered on phone, both clients finished, duplicate submissions left ranked and deck scores unchanged');
}
async function solo(p) {
  await open(p);
  await hit(p,'[data-live]');
  await ready(p,1);
  const first=await stateOf(p), start=record(first.match);
  assert(start.ai && !start.friendly && first.bridges && first.hidden);
  assert(start.created-joins.get(p)>=5000);
  const played=[];
  for (let round=1;round<=9;round++) {
    const candidates=await p.locator('#hand button:not([aria-disabled=true])').evaluateAll(nodes=>nodes.map(el=>el.dataset.card));
    const id=candidates.includes('gloamer') ? 'gloamer' : round<=3 && (candidates.find(id=>bridgeAbilities[id]) ?? candidates[0]);
    if (id) {
      const lane=await p.evaluate(()=>Animyth.live.session().view.sides[0].board.findIndex(lane=>!lane.length));
      if (lane>=0) {
        await place(p,id,lane);
        played.push(id);
      }
    }
    await commit(p);
    await p.waitForFunction(n=>document.querySelector('#resultDialog[open]') ||
      (window.Animyth.live.session()?.view?.round===n+1 && !Animyth.live.session().showing &&
       document.querySelector('#commit')?.offsetWidth && !document.querySelector('#commit').disabled),round);
    const row=record(first.match);
    assert(row.state.bridges && !row.shown.passed.some(Boolean));
    assert.equal(row.state.history.length,round);
    if (row.done) break;
    const next=await stateOf(p);
    assert(next.bridges && next.match===first.match && next.hidden && next.count===round);
    const peek=row.state.sides[0].peek;
    if (peek) {
      assert(row.state.sides[1].hand.includes(peek));
      const glimpse=p.locator('#bridgeTools .glimpse summary');
      await glimpse.waitFor();
      assert((await glimpse.textContent()).includes(cards[peek].name));
      await shot(p,'ranked-glimpse');
      console.log('PASS Gloamer showed exactly one card from the AI hand');
    }
  }
  await p.waitForSelector('#resultDialog[open]');
  const end=record(first.match);
  assert(end.done && end.ai && end.results[0].me.matches===1);
  assert(played.some(id=>bridgeAbilities[id]));
  assert.equal(arena.inspect(db=>db.prepare('select sum(matches) as total from live_ai').get().total),1);
  console.log('PASS ranked AI fallback after five seconds,',end.state.history.length,'rounds, both scores recorded once. Human played',played);
}
let chrome, safari;
try {
  ({origin}=await arena.start());
  chrome=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--enable-unsafe-swiftshader','--mute-audio','--disable-background-networking']});
  safari=await webkit.launch();
  const opts={reducedMotion:'reduce',serviceWorkers:'block'};
  desktop=await chrome.newPage({...opts,viewport:{width:1366,height:768}});
  phone=await safari.newPage({...opts,viewport:{width:402,height:714},isMobile:true,hasTouch:true});
  await humans();
  if (process.argv.includes('--ai')) {
    await Promise.all([desktop.close(),phone.close()]);
    await solo(await chrome.newPage({...opts,viewport:{width:1366,height:768}}));
  }
  assert.deepEqual(errors,[]);
} catch (error) {
  if (errors.length) console.error(errors);
  for (const [i,p] of [desktop,phone].entries()) if (p && !p.isClosed()) await shot(p,'ranked-failure-'+i).catch(()=>{});
  throw error;
} finally {
  await Promise.allSettled([chrome?.close(),safari?.close()]);
  await arena.close();
}
