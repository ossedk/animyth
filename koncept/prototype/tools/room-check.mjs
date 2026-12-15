// Start a static server in koncept/prototype and run node tools/room-check.mjs http://127.0.0.1:8080/ [webkit]
// Real game, real anonymous rival service. Every request is confined to the local machine.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { isolatedArena, mutePage } from './local-rival-test.mjs';
import '../cards.js';
const {chromium, webkit} = createRequire(import.meta.url)('playwright');
const url = new URL(process.argv[2]);
assert(['127.0.0.1','localhost','[::1]'].includes(url.hostname));
const arena = isolatedArena(), useWebKit = process.argv[3] === 'webkit';
const errors = [], shots = process.env.ANIMYTH_SHOTS;
let browser, phone, pages=[];
async function shot(page, name) {
  if (shots) await page.screenshot({path:shots+'/'+name+'.png',timeout:8000});
}
try {
  const {origin} = await arena.start();
  browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH, args:['--enable-unsafe-swiftshader','--mute-audio']});
  phone = useWebKit ? await webkit.launch() : browser;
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
    p.on('pageerror', e=>{ errors.push(e.message); console.error('page',i,e.message); });
    await p.addInitScript(deck=>{
      localStorage.setItem('animyth.rival.base','/rival');
      if(localStorage.getItem('animyth.intro.v1')) return;
      localStorage.setItem('animyth.awakener.v1',JSON.stringify({name:[3,10],realm:'grove',call:'twin',sigil:'star',companion:'mossum',portrait:'assets/awakener/ready/tan-curly-chestnut-grove-mossum.webp'}));
      localStorage.setItem('animyth.collection.v3',JSON.stringify({starterOpened:6,deck,matches:48,wins:42,packs:0,cards:Object.fromEntries(deck.map(id=>[id,{copies:1,finish:'standard'}]))}));
      for(const key of ['intro','cardLesson','packLesson','elementLesson','awakenLesson']) localStorage.setItem('animyth.'+key+'.v1','1');
    },globalThis.Animyth.starterDeck);
    await p.route('**/*',async r=>{
      const req=r.request(), u=new URL(req.url());
      if (u.origin!==url.origin) return r.abort();
      if (req.method()==='POST' && u.pathname.startsWith('/rival/')) {
        const path=u.pathname.slice('/rival'.length);
        if (['/live/room','/live/enter','/live/room-ready','/live/replay'].includes(path) && req.postDataJSON()?.roomProtocol!==2) errors.push([path,'room protocol marker missing']);
        if (failNext && i===1 && path==='/live/poll') { failNext=false; return r.abort(); }
        const response=await fetch(origin+path,{method:'POST',headers:{authorization:req.headers().authorization??'', 'content-type':'application/json','x-forwarded-for':'seat-'+i},body:req.postData()});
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
    await hit(host,mode==='coop'?'[data-room-make=coop][data-realm=grove]':'[data-room-make=duel]');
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
  async function play() {
    await both(async (p,i)=>{
      await hit(p,'#hand button:not(.insufficient):not([aria-disabled=true])');
      await hit(p,'.placement-target[data-lane="'+(i===0?0:2)+'"]');
      await p.waitForSelector('.is-planned');
    });
    for(let n=1;n<=6;n++){
      await both(async p=>{
        await hit(p,'#commit');
        if(await p.locator('#passConfirm').isVisible()) await hit(p,'#passConfirm');
        if(n<6) await p.waitForFunction(step=>Animyth.live.session()?.have===step && !document.querySelector('#commit').disabled,n+1);
        else await p.waitForSelector('#resultDialog[open]');
      });
    }
  }
  await join('duel');
  await hit(guest,'[data-live-cancel]');
  await host.locator('#rivalTitle').filter({hasText:'left the room'}).waitFor();
  console.log('PASS declined duel');
  await hit(host,'[data-room]'); await hit(guest,'[data-room]');
  await join('coop');
  failNext=true;
  await guest.locator('[data-room-status]').filter({hasText:'Connection lost'}).waitFor();
  await guest.locator('[data-room-status]').filter({hasText:'friend is here'}).waitFor();
  await hit(host,'[data-room-ready]');
  await guest.locator('[data-room-status]').filter({hasText:'friend is ready'}).waitFor();
  await hit(guest,'[data-room-role=shield]');
  await host.waitForSelector('[data-room-role=spark][aria-pressed=true]');
  assert.equal(await host.locator('[data-room-ready]').getAttribute('aria-pressed'),'false');
  await guest.reload({waitUntil:'domcontentloaded'});
  await guest.waitForSelector('[data-room-role=shield][aria-pressed=true]');
  console.log('PASS network recovery, role consent reset, guest reload');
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
  await play();
  assert.deepEqual(await snapshots(),before);
  await both(p=>p.locator('#resultPath').filter({hasText:'Loaned cards'}).waitFor());
  console.log('PASS full co-op, no permanent rewards');
  await both(p=>hit(p,'#rematch'));
  await both(p=>p.waitForSelector('[data-room-ready][aria-pressed=false]'));
  assert.deepEqual(await both(p=>p.locator('[data-loan]').count()),[12,12]);
  await hit(host,'[data-room-ready]');
  await guest.locator('[data-room-status]').filter({hasText:'friend is ready'}).waitFor();
  await hit(guest,'[data-live-cancel]');
  await host.locator('#rivalTitle').filter({hasText:'left the room'}).waitFor();
  assert.deepEqual(await snapshots(),before);
  console.log('PASS co-op rematch is reviewed again and can be declined');
  await both(p=>hit(p,'[data-room]'));
  await join('duel');
  await start(); await play();
  console.log('PASS six rounds in duel');
  assert.deepEqual(errors,[]);
  console.log('PASS Chromium desktop + '+(useWebKit?'WebKit':'Chromium')+' phone emulation, audio muted');
} catch(error) {
  for(const [i,p] of pages.entries()) {
    await shot(p,'failure-'+i).catch(()=>{});
    console.log(i,await p.evaluate(()=>document.body.innerText.trim().slice(-440)).catch(()=>''));
  }
  throw error;
} finally {
  if(phone && phone!==browser) await phone.close();
  await browser?.close();
  await arena.close();
}
