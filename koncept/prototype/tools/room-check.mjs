// Start a static server in koncept/prototype and run node tools/room-check.mjs http://127.0.0.1:8080/ [webkit]
// Set ANIMYTH_TRIALS=1 to run the private overtime + service restart scenario.
// Real game, real anonymous rival service. Every request is confined to the local machine.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { isolatedArena, mutePage } from './local-rival-test.mjs';
import '../cards.js';
const {chromium, webkit} = createRequire(import.meta.url)('playwright');
const url = new URL(process.argv[2]);
assert(['127.0.0.1','localhost','[::1]'].includes(url.hostname));
const arena = isolatedArena(), useWebKit = process.argv[3] === 'webkit', desktopKit=process.argv[4] === 'webkit';
const errors = [], shots = process.env.ANIMYTH_SHOTS;
let browser, phone, pages=[];
async function shot(page, name) {
  if (shots) await page.screenshot({path:shots+'/'+name+'.png',timeout:8000});
}
try {
  let endpoint = arena.start();
  await endpoint;
  const launch = kit=>kit ? webkit.launch() : chromium.launch({executablePath:process.env.CHROMIUM_PATH, args:['--enable-unsafe-swiftshader','--mute-audio']});
  browser = await launch(desktopKit);
  phone = useWebKit===desktopKit ? browser : await launch(useWebKit);
  const host = await browser.newPage({viewport:{width:1366,height:768},reducedMotion:'reduce'});
  const guest = await phone.newPage({viewport:{width:402,height:714},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
  pages = [host,guest];
  const both = fn => Promise.all(pages.map(fn));
  const hit = async (p,selector) => p.locator(selector).first()[p===host?'click':'tap']();
  const snapshots = () => both(p=>p.evaluate(()=>{
    const {matches,wins,cards,bond,packs}=Animyth.collection.read();
    return {matches,wins,cards,bond,packs};
  }));
  const open = async p => {
    await p.waitForSelector('.world-play');
    if (!await p.locator('[data-rival]').first().isVisible() && await p.locator('.journey-toggle').first().isVisible()) await hit(p,'.journey-toggle');
    await hit(p, '[data-rival]');
    await hit(p,'[data-room]');
  };
  let failNext = false;
  await both(async (p,i)=>{
    p.setDefaultTimeout(22000);
    await mutePage(p);
    // Faults operate on the browser fetch promise, preserving the real AbortController and timer.
    // "after" lets the server accept a plan but withholds its reply. "before" drops the request.
    await p.addInitScript(()=>{
      const network=window.fetch.bind(window);
      const stall=(signal,f)=>{
        f.stalled++;
        return new Promise((resolve,reject)=>{
          const aborted=()=>{f.aborted++;reject(new DOMException('Aborted','AbortError'));};
          if(signal?.aborted) aborted(); else signal?.addEventListener('abort',aborted,{once:true});
        });
      };
      window.fetch=async (path,options)=>{
        const f=window.fault;
        if(!f || typeof path!=='string' || !path.includes('/live/')) return network(path,options);
        if(path.endsWith('/live/plan')) {
          f.plans++;
          if (f.plans===1) {
            if(f.drop==='after') await network(path,options);
            return stall(options.signal,f);
          }
          f.checked=f.events.some(step=>step==='confirmed open');
        }
        if(path.endsWith('/live/poll') && f.plans) {
          if (f.terminal==='idle') return new Response('{"idle":true}',{status:200});
          if (f.terminal) return new Response('{"error":"closed"}',{status:f.terminal});
          if(f.dropPoll) { f.dropPoll=false; return stall(options.signal,f); }
          const check=f.aborted>0;
          const response=await network(path,options);
          if(check) {
            const answer=await response.clone().json();
            if(answer.round===1 && !answer.locked[0] && !answer.decided) f.events.push('confirmed open');
          }
          return response;
        }
        return network(path,options);
      };
    });
    p.on('pageerror', e=>{ errors.push(e.message); console.error('page',i,e.message); });
    await p.addInitScript(deck=>{
      localStorage.setItem('animyth.rival.base','/rival');
      if(localStorage.getItem('animyth.intro.v1')) return;
      localStorage.setItem('animyth.awakener.v1',JSON.stringify({name:[3,10],realm:'grove',call:'twin',sigil:'star',companion:'mossum',portrait:'assets/awakener/ready/tan-curly-chestnut-grove-mossum.webp'}));
      localStorage.setItem('animyth.collection.v3',JSON.stringify({starterOpened:6,deck,matches:48,wins:42,packs:0,favorite:'ombi',cards:Object.fromEntries(deck.map(id=>[id,{copies:1,finish:id==='ombi'?'foil':'standard'}]))}));
      for(const key of ['intro','cardLesson','packLesson','elementLesson','awakenLesson']) localStorage.setItem('animyth.'+key+'.v1','1');
    },globalThis.Animyth.starterDeck);
    await p.route('**/*',async r=>{
      const req=r.request(), u=new URL(req.url());
      if (u.origin!==url.origin) return r.abort();
      if (req.method()==='POST' && u.pathname.startsWith('/rival/')) {
        const path=u.pathname.slice('/rival'.length);
        if (['/live/room','/live/enter','/live/room-ready','/live/replay'].includes(path) && req.postDataJSON()?.roomProtocol!==2) errors.push([path,'room protocol marker missing']);
        if (failNext && i===1 && path==='/live/poll') { failNext=false; return r.abort(); }
        const response=await fetch((await endpoint).origin+path,{method:'POST',headers:{authorization:req.headers().authorization??'', 'content-type':'application/json','x-forwarded-for':'seat-'+i},body:req.postData()});
        const data=await response.json();
        if (response.status!==200) errors.push([path,response.status,data.error]);
        return r.fulfill({status:response.status,json:data});
      }
      if(req.method()!=='GET'||u.pathname.startsWith('/painter/')) return r.abort();
      return r.continue();
    });
    await p.goto(url.href,{waitUntil:'domcontentloaded'});
    await open(p);
  });
  async function join(mode) {
    if(mode==='coop') await hit(host,'[data-room-realms]');
    await hit(host,mode==='coop'?'[data-room-make=coop][data-realm=grove]':`[data-room-make=${mode}]`);
    const code = (await host.locator('.room-code b').textContent()).trim();
    await guest.locator('[data-room-code]').fill(code);
    await hit(guest,'[data-room-join]');
    await both(p=>p.waitForSelector('[data-room-ready]'));
    assert((await both(p=>p.evaluate(()=>!Animyth.live.session()))).every(Boolean));
  }
  async function start() {
    await hit(host,'[data-room-ready]');
    await host.waitForSelector('[data-room-ready][aria-pressed=true]');
    assert.equal(await guest.evaluate(()=>Animyth.live.session()),null);
    await hit(guest,'[data-room-ready]');
    await both(p=>p.waitForFunction(()=>Animyth.live.session()?.have===1 && document.querySelector('#commit')?.offsetWidth && !document.querySelector('#commit').disabled));
    const sessions=await both(p=>p.evaluate(()=>Animyth.live.session().match));
    assert(sessions[0] && sessions[0]===sessions[1]);
  }
  const fault=(p,settings)=>p.evaluate(options=>{window.fault={events:[],plans:0,stalled:0,aborted:0,...options};},settings);
  async function play(testRetry=false) {
    await both(async p=>{
      await hit(p,'#hand button:not(.insufficient):not([aria-disabled=true])');
      await hit(p,'.placement-target[data-lane="1"]');
      await p.waitForSelector('.is-planned');
    });
    if(testRetry){
      await fault(host,{drop:'after'});
      await fault(guest,{drop:'before',dropPoll:true});
    }
    for(let n=1;n<=9;n++){
      await both(async p=>{
        await hit(p,'#commit');
        if(await p.locator('#passConfirm').isVisible()) await hit(p,'#passConfirm');
        await p.waitForFunction(step=>document.querySelector('#resultDialog[open]') ||
          (Animyth.live.session()?.have===step && !document.querySelector('#commit').disabled),n+1);
      });
      if(await host.locator('#resultDialog[open]').count()){
        assert(n>=6);
        assert(await guest.locator('#resultDialog[open]').count());
        break;
      }
      if(n===1 && testRetry) {
        const [left,right]=await both(p=>p.evaluate(()=>{const f=window.fault; window.fault=null; return f;}));
        assert.equal(left.plans,1); assert.equal(right.plans,2);
        assert.equal(right.checked,true); assert.equal(right.aborted,2);
        console.log('PASS stalled plan and poll, only missing plan sent again after fresh unlocked poll');
        const prior=await guest.evaluate(()=>Animyth.live.session().view.history[0].events.filter(e=>e.side===0 && e.type==='play').map(e=>e.id));
        await guest.reload({waitUntil:'domcontentloaded'});
        await hit(guest,'[data-live-return]');
        await guest.waitForFunction(()=>Animyth.live.session()?.have===2 && !document.querySelector('#commit').disabled);
        const restored=await guest.evaluate(()=>{
          const {run,view}=Animyth.live.session();
          return {played:view.history[0].events.filter(e=>e.side===0 && e.type==='play').map(e=>e.id),own:run.ownedPlays};
        });
        assert.deepEqual(restored.played,prior);
        assert.equal(restored.own.length,1);
        assert(prior.includes(restored.own[0]));
        console.log('PASS Web reload restored co-op history and exactly one owned play');
      }
    }
  }
  async function trials() {
    const snapshot = p=>p.evaluate(()=>{
      const {view,match}=Animyth.live.session();
      const [mine,enemy]=view.sides;
      return {match,round:view.round,count:view.history.length,hand:mine.hand,energy:mine.energy,wakes:mine.wakes,
        trial:view.bridges,ot:view.overtime,hidden:[...enemy.hand,...enemy.deck,...mine.deck].every(c=>c.hidden)};
    });
    const ready = (p,round)=>p.waitForFunction(n=>Animyth.live.session()?.view?.round===n &&
      !Animyth.live.session().showing && !document.querySelector('#commit').disabled,round);
    const commit = async p=>{
      await hit(p,'#commit');
      if (await p.locator('#passConfirm').isVisible()) await hit(p,'#passConfirm');
    };
    const phoneSize=guest.viewportSize();
    await guest.setViewportSize({width:320,height:568});
    const fits = p=>p.locator('[data-room-make=duel]').evaluate(async el=>{
      await document.fonts.ready;
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
      const {x,right,height}=el.getBoundingClientRect();
      const fits = x>0 && right<innerWidth && height>=44 && el.scrollWidth<=el.clientWidth+1;
      if (!fits) throw Error(JSON.stringify({x,right,height,innerWidth,scroll:el.scrollWidth,width:el.clientWidth}));
      return fits;
    });
    assert(await fits(guest));
    await shot(guest,'trials-narrow');
    await guest.setViewportSize(phoneSize);
    await both(async (p,i)=>{assert(await fits(p));await shot(p,'trials-hub-'+i);});
    await join('duel');
    await both(async (p,i)=>{
      assert.match(await p.locator('.room-pair').innerText(),/Overtime/i);
      assert(await p.locator('.room-trial-rules').isVisible());
      await shot(p,'trials-consent-'+i);
    });
    await start();
    for (let round=1;round<=6;round++) {
      await both(commit);
      await both(p=>ready(p,round+1));
      console.log('PASS both seats completed trial round',round);
    }
    const before = await both(snapshot);
    for (const seat of before) {
      assert(seat.trial && seat.ot && seat.hidden);
      assert.deepEqual([seat.round,seat.count,seat.hand.length,seat.energy,seat.wakes],[7,6,4,6,1]);
    }
    await both(async (p,i)=>{
      await p.locator('.live-status').filter({hasText:'Win more bridges'}).waitFor();
      await shot(p,'trials-overtime-'+i);
    });
    endpoint = arena.start();
    await endpoint;
    await guest.reload({waitUntil:'domcontentloaded'});
    await hit(guest,'[data-live-return]');
    await ready(guest,7);
    assert.deepEqual(await both(snapshot),before);
    console.log('PASS server restart and phone reconnect preserved overtime');
    await both(commit);
    await both(p=>ready(p,8));
    for (const seat of await both(snapshot)) assert.deepEqual([seat.count,seat.hand.length,seat.energy],[7,5,7]);
    await hit(guest,'#hand button:not(.insufficient):not([aria-disabled=true])');
    await hit(guest,'.placement-target[data-lane="1"]');
    await guest.waitForSelector('.is-planned');
    await both(commit);
    await both(p=>p.waitForSelector('#resultDialog[open]'));
    await both((p,i)=>shot(p,'trials-result-'+i));
    const result = arena.inspect(db=>db.prepare('select data,done from live').all());
    assert.equal(result.length,1);
    assert.equal(result[0].done,1);
    const {state,results}=JSON.parse(result[0].data);
    assert.deepEqual([state.round,state.outcome,state.history.length],[8,-1,8]);
    assert(results.every(r=>r.friendly && r.change===0));
    console.log('PASS winning overtime play ends both clients and awards no ranked points');
  }
  if (process.env.ANIMYTH_TRIALS==='1') await trials();
  else {
  // The same switch is forced off when the portal disables chat.
  await guest.evaluate(()=>localStorage.setItem('animyth.live.v1',JSON.stringify({emotes:false})));
  await join('duel');
  assert.deepEqual(await both(p=>p.locator('[data-mascot]').count()),[1,0]);
  await guest.evaluate(()=>localStorage.removeItem('animyth.live.v1'));
  await hit(guest,'[data-live-cancel]');
  await host.locator('#rivalTitle').filter({hasText:'left the room'}).waitFor();
  console.log('PASS disabled social controls and declined duel');
  await hit(host,'[data-room]'); await hit(guest,'[data-room]');
  await join('coop');
  failNext=true;
  await guest.locator('[data-room-status]').filter({hasText:'Connection lost'}).waitFor();
  await guest.locator('[data-room-status]').filter({hasText:'friend is here'}).waitFor();
  await hit(host,'[data-mascot]');
  await hit(host,'[data-room-ready]');
  await guest.locator('[data-room-status]').filter({hasText:'friend is ready'}).waitFor();
  assert.equal(await host.locator('[data-mascot]').getAttribute('aria-pressed'),'true');
  await hit(guest,'[data-room-role=shield]');
  await host.waitForSelector('[data-room-role=spark][aria-pressed=true]');
  assert.equal(await host.locator('[data-room-ready]').getAttribute('aria-pressed'),'false');
  await guest.reload({waitUntil:'domcontentloaded'});
  await guest.waitForSelector('[data-room-role=shield][aria-pressed=true]');
  console.log('PASS network recovery, role consent reset, guest reload');
  assert.deepEqual(await both(p=>p.locator('[data-mascot-select]').inputValue()),['ombi','ombi']);
  assert.deepEqual(await both(p=>p.locator('[data-mascot]').getAttribute('aria-pressed')),['false','false']);
  await guest.locator('[data-mascot-select]').selectOption('mossum');
  await both(p=>hit(p,'[data-mascot][aria-pressed=false]'));
  for(const [w,h] of [[320,568],[844,390],[402,714]]) {
    await guest.setViewportSize({width:w,height:h});
    await guest.waitForTimeout(300);
    await shot(guest,'role-'+w);
    assert(await guest.locator('.arena-body').evaluate(el=>el.scrollWidth<=el.clientWidth+1),'width '+w);
    assert(await guest.locator('[data-loan] img').evaluateAll(imgs=>imgs.length===12&&imgs.every(i=>i.naturalWidth>0)));
  }
  await shot(host,'role-desktop');
  const hands=await both(p=>p.locator('[data-loan]').evaluateAll(els=>els.map(el=>[el.dataset.loan,Number(el.querySelector('b').textContent)])));
  const before=await snapshots();
  await start();
  const decks=await both(p=>p.evaluate(()=>{
    const mine=Animyth.live.session().view.sides[0];
    return [...mine.hand,...mine.deck].map(id=>[id,Animyth.cards[id].cost]);
  }));
  assert.deepEqual(decks,hands);
  console.log('PASS agreed first hands and prices');
  await both(p=>hit(p,'.live-emote-open'));
  await guest.locator('#liveEmotes .friend-medal').filter({hasText:'Ombi'}).filter({hasText:'Foil'}).waitFor();
  await host.locator('#liveEmotes .friend-medal').filter({hasText:'Mossum'}).waitFor();
  await shot(guest,'mascot-phone'); await shot(host,'mascot-desktop');
  await both(p=>hit(p,'.live-emote-open'));
  console.log('PASS both mascots, collection finish and emote tray');
  await play(true);
  assert.deepEqual(await snapshots(),before);
  await both(p=>p.locator('#resultPath').filter({hasText:'Loaned cards'}).waitFor());
  assert.deepEqual(await both(p=>p.locator('#resultDialog > .result-reward[hidden]').count()),[1,1]);
  assert.deepEqual(await both(p=>p.locator('.result-details[hidden]').count()),[1,1]);
  console.log('PASS full co-op, no permanent rewards');
  await both(p=>p.waitForSelector('#friendResult .friend-scene'));
  const [ours,theirs]=await both(p=>p.locator('.friend-scene').innerText());
  assert.equal(ours,theirs);
  const moment=await host.evaluate(()=>Animyth.live.session().celebration.moment);
  if (moment.kind==='together') {
    assert.equal(moment.lane,1);
    assert(moment.points>0 && hands.every(hand=>hand.some(([id])=>moment.ids.includes(id))));
  }
  console.log('PASS matching co-op moment',moment.kind,'round',moment.round);
  await hit(host,'[data-give-star]');
  await guest.locator('#friendResult [role=status]').filter({hasText:'sent you a star'}).waitFor();
  await shot(guest,'star-phone');
  assert(await guest.locator('[data-give-star]').evaluate(el=>{const b=el.getBoundingClientRect();return b.height>=44 && b.top>=0 && b.bottom<=document.querySelector('#rematch').getBoundingClientRect().top;}));
  await hit(guest,'#friendDetails summary');
  await guest.waitForSelector('#friendDetails[open] #resultRecap');
  await hit(guest,'#friendDetails summary');
  await hit(guest,'[data-give-star]');
  await host.locator('#friendResult [role=status]').filter({hasText:'both sent'}).waitFor();
  await shot(host,'star-desktop');
  await hit(host,'#rematch');
  await guest.locator('#friendResult [role=status]').filter({hasText:'wants a rematch'}).waitFor();
  await shot(guest,'replay-phone');
  await hit(guest,'#rematch');
  console.log('PASS shared highlight, mutual star and rematch notice');
  await both(p=>p.waitForSelector('[data-room-ready][aria-pressed=false]'));
  assert.deepEqual(await both(p=>p.locator('[data-loan]').count()),[12,12]);
  assert.deepEqual(await both(p=>p.locator('[data-mascot]').getAttribute('aria-pressed')),['false','false']);
  await hit(host,'[data-room-ready]');
  await guest.locator('[data-room-status]').filter({hasText:'friend is ready'}).waitFor();
  await hit(guest,'[data-live-cancel]');
  await host.locator('#rivalTitle').filter({hasText:'left the room'}).waitFor();
  assert.deepEqual(await snapshots(),before);
  console.log('PASS co-op rematch is reviewed again and can be declined');
  await both(p=>hit(p,'[data-room]'));
  await join('duel');
  await start();
  assert.deepEqual(await both(p=>p.locator('.live-emote-open img').count()),[0,0]);
  await play();
  await both(p=>p.waitForSelector('#friendResult .friend-scene'));
  await shot(guest,'duel-phone');
  await shot(host,'duel-desktop');
  await both(async p=>{
    const rewards=p.locator('#resultDialog .result-details');
    const trigger='#resultDialog .result-details summary';
    await hit(p,trigger);
    await rewards.locator('.result-reward #resultRewardText').waitFor();
    assert((await rewards.locator('#resultRewardText').innerText()).trim().length>0);
    await hit(p,trigger);
    for(const id of ['#resultHome','#rematch']) {
      assert(await p.locator(id).evaluate(el=>{const b=el.getBoundingClientRect();return b.height>=44 && b.top>=0 && b.bottom<=innerHeight+1;}));
    }
  });
  console.log('PASS pack information under rewards, duel controls visible');
  await both(p=>hit(p,'#resultHome'));
  assert.deepEqual(await both(p=>p.locator('#friendResult,#friendDetails').count()),[0,0]);
  assert.deepEqual(await both(p=>p.locator('#resultDialog > #resultRecap').count()),[1,1]);
  console.log('PASS full duel, no automatic mascot sharing, result cleanup');
  await both(open); await join('duel'); await start();
  await fault(host,{terminal:desktopKit?401:404});
  await fault(guest,{terminal:'idle'});
  await both(async p=>{
    await hit(p,'#commit');
    if(await p.locator('#passConfirm').isVisible()) await hit(p,'#passConfirm');
    await p.waitForFunction(()=>!Animyth.live.session() && document.body.classList.contains('world-open'));
    assert.equal(await p.evaluate(()=>window.fault.plans),1);
  });
  console.log('PASS idle and HTTP '+(desktopKit?401:404)+' wake both waiting players');
  }
  assert.deepEqual(errors,[]);
  console.log('PASS '+(desktopKit?'WebKit':'Chromium')+' desktop + '+(useWebKit?'WebKit':'Chromium')+' phone emulation, audio muted');
} catch(error) {
  for(const [i,p] of pages.entries()) {
    await shot(p,'failure-'+i).catch(()=>{});
    console.log(i,await p.evaluate(()=>[window.fault,document.body.innerText.trim().slice(-280)]).catch(()=>''));
  }
  throw error;
} finally {
  if(phone && phone!==browser) await phone.close();
  await browser?.close();
  await arena.close();
}
