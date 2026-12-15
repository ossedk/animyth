// Run from prototype. Real HTTP server and a disposable SQLite database per browser.
// Optional second argument: unpacked portal build. Only its SDK script can use
// the network. The SDK runs in local mode and no game data goes to production.
import {strict as assert} from 'node:assert';
import {createRequire} from 'node:module';
import {mkdirSync, existsSync, realpathSync, statSync} from 'node:fs';
import {resolve, join} from 'node:path';
import {isolatedArena, mutePage} from './local-rival-test.mjs';
import '../cards.js';
const {chromium,webkit} = createRequire(import.meta.url)('playwright');
const root = realpathSync('.'), url = 'http://127.0.0.1:8653';
const portal = process.argv[3] && realpathSync(process.argv[3]);
const entry = url + (portal ? '/?useLocalSdk=true' : '/');
const output = resolve(process.argv[2] || '../../reports/Animyth-ai/browser');
mkdirSync(output,{recursive:true});
async function run(mobile) {
  const name = mobile ? 'webkit' : 'chromium', arena = isolatedArena(), errors = [];
  let browser, page;
  const shot = label=>page.screenshot({path:join(output,name+'-'+label+'.jpg'),quality:88,timeout:10000});
  const hit = selector=>page.locator(selector).first()[mobile?'tap':'click']();
  let joined, elapsed, rival, match, board, origin, score, first;
  try {
    ({origin} = await arena.start());
    browser = mobile ? await webkit.launch() : await chromium.launch({executablePath:process.env.CHROMIUM_PATH,
      args:['--mute-audio','--enable-unsafe-swiftshader','--disable-background-networking']});
    page = await browser.newPage({viewport:mobile?{width:402,height:714}:{width:1440,height:850},
      isMobile:mobile,hasTouch:mobile,serviceWorkers:'block',reducedMotion:'reduce'});
    page.setDefaultTimeout(25000);
    page.on('pageerror',err=>errors.push(err.message));
    await mutePage(page);
    await page.addInitScript(deck=>{
      if (location.protocol!=='http:') return;
      if(localStorage.getItem('animyth.intro.v1')) return;
      localStorage.setItem('animyth.rival.base','/rival');
      localStorage.setItem('animyth.awakener.v1',JSON.stringify({name:[3,10],realm:'grove',call:'twin',sigil:'star',companion:'mossum',portrait:'assets/awakener/ready/tan-curly-chestnut-grove-mossum.webp'}));
      localStorage.setItem('animyth.collection.v3',JSON.stringify({starterOpened:6,deck,matches:48,wins:42,packs:0,cards:Object.fromEntries(deck.map(id=>[id,{copies:1,finish:'standard'}]))}));
      for(const key of ['intro','cardLesson','packLesson','elementLesson','awakenLesson'])localStorage.setItem('animyth.'+key+'.v1','1');
    },globalThis.Animyth.starterDeck);
    await page.route('**/*',async r=>{
      const req=r.request(),u=new URL(req.url());
      if (u.protocol==='blob:') return r.continue();
      if (portal && u.href==='https://sdk.crazygames.com/crazygames-sdk-v3.js' && req.method()==='GET') return r.continue();
      const base = portal ? 'https://play.animyth.gg/painter/rival' : url+'/rival';
      const headers = {'access-control-allow-origin':url,'access-control-allow-headers':'content-type, authorization','access-control-allow-methods':'POST, OPTIONS'};
      if(req.method()==='OPTIONS' && u.href.startsWith(base+'/')) return r.fulfill({status:200,headers});
      if (req.method()==='POST' && u.href.startsWith(base+'/')) {
        const path=u.href.slice(base.length);
        if(path==='/live/join') joined=Date.now();
        const response=await fetch(origin+path,{method:'POST',headers:{authorization:req.headers().authorization??'', 'content-type':'application/json'},body:req.postData()}).catch(()=>null);
        if(!response) return r.abort();
        const data=await response.json();
        if (!response.ok) errors.push([path,response.status,data.error]);
        if (path==='/live/join') first=data;
        if (path==='/live/poll' && data.match && !match) {
          match=data.match;elapsed=Date.now()-joined;rival=data.rival;
          console.log(name,'matched',elapsed,rival?.leagueName,rival?.name);
        }
        if (data.result) score=data.result;
        if (path==='/board') board=data.rows;
        return r.fulfill({status:response.status,json:data,headers});
      }
      const remote = portal && u.href.startsWith('https://play.animyth.gg/painter/art/assets/');
      if (u.origin!==url && !remote) return r.abort();
      const folder = remote ? root : portal || root;
      const file=resolve(folder,'.'+(remote ? u.pathname.slice('/painter/art'.length):u.pathname)+(u.pathname.endsWith('/')?'index.html':''));
      if (req.method()!=='GET'||u.pathname.includes('/audio/')||!existsSync(file)||!realpathSync(file).startsWith(folder+'/')||!statSync(file).isFile()) return r.abort();
      return r.fulfill({path:file,headers});
    });
    const ready = number=>page.waitForFunction(n=>window.Animyth?.live?.session()?.have===n &&
      document.querySelector('#commit')?.offsetWidth && !document.querySelector('#commit').disabled,number,{timeout:42000});
    await page.goto(entry,{waitUntil:'domcontentloaded'});
    if (portal) {
      const local = await page.evaluate(async ()=>{
        const sdk=await Animyth.portal.ready;
        if(sdk?.environment!=='local') return false;
        const saved=Object.fromEntries(Object.entries(localStorage).filter(([k])=>/^animyth\.(awakener|collection|intro|cardLesson|packLesson|elementLesson|awakenLesson)\./.test(k)));
        sdk.data.setItem('animyth.save',JSON.stringify(saved));
        return true;
      });
      assert(local,'The portal must run in SDK local mode');
      await page.reload({waitUntil:'domcontentloaded'});
    }
    await page.waitForSelector('.world-play');
    if(!await page.locator('[data-rival]').first().isVisible() && await page.locator('.journey-toggle').first().isVisible())await hit('.journey-toggle');
    await hit('[data-rival]');
    await page.waitForSelector('[data-live]');
    await page.locator('[data-live]').first().scrollIntoViewIfNeeded();
    assert.match(await page.locator('#liveMatchRules').innerText(),/Match terms/i);
    assert.equal(await page.locator('#liveMatchRules a').count(),portal?0:1);
    if (portal) {
      await hit('#liveMatchRules summary');
      assert.match(await page.locator('#liveMatchRules p').innerText(),/AI opponent/);
      await hit('#liveMatchRules summary');
    } else assert.equal(await page.locator('#liveMatchRules a').getAttribute('href'),'site/terms/#live');
    await shot('entry');
    await hit('[data-live]');
    await page.waitForSelector('.live-versus');
    assert(first.waiting && first.aiAfterMs>0 && first.aiAfterMs<=5000);
    assert(rival.ai && elapsed>=5000 && elapsed<8000);
    await page.waitForFunction(()=>[...document.querySelectorAll('.live-versus img')].every(i=>i.naturalWidth>0));
    assert(!/\bAI\b|here now|plays their own/i.test(await page.locator('.live-versus').innerText()));
    await shot('match');
    for(let n=1;n<=6;n++){
      await ready(n);
      if (n===2) {
        // Cross a real process restart with the same DB, then recover the same client seat.
        await page.goto('about:blank');
        ({origin}=await arena.start());
        await page.goto(entry,{waitUntil:'domcontentloaded'});
        await hit('[data-live-return]');
        await ready(n);
        assert.equal(await page.evaluate(()=>Animyth.live.session().match),match);
        console.log(name,'restored');
      }
      if(n===1 || n===2){
        await hit('#hand button:not(.insufficient):not([aria-disabled=true])');
        await page.waitForFunction(()=> {
          const slots=[...document.querySelectorAll('.placement-target')];
          return slots.length===3 && slots.every(node=>{
            const {x,y,width,height}=node.getBoundingClientRect();
            return document.elementFromPoint(x+width/2,y+height/2)?.closest('.placement-target')===node;
          });
        });
        await hit('.placement-target[data-lane="'+(n-1)+'"]');
        await page.waitForSelector('.is-planned');
      }
      if(n===1){
        assert(!(await page.locator('#liveHud .live-emote-open').isVisible()));
        await shot('battle');
      }
      await hit('#commit');
      if(await page.locator('#passConfirm').isVisible()) await hit('#passConfirm');
      console.log(name,'played',n);
    }
    await page.waitForSelector('#resultDialog[open] #rematch');
    await shot('result');
    assert.equal(score.me.matches,1);
    await hit('#rematch');
    await hit('[data-board]');
    await page.waitForSelector('.rival-board .is-me');
    await shot('board');
    assert(!/\bAI\b/.test(await page.locator('.rival-board').innerText()));
    assert.equal(board.length,100);
    const mine=board.find(row=>row.me);
    assert.equal(mine.points,score.me.points);
    assert.equal(mine.rank,1+board.filter(row=>row.points>mine.points).length);
    const scores=await page.locator('.rival-board .board-score').allTextContents();
    assert.deepEqual(scores.map(text=>Number(text.replace(/\D/g,''))),board.map(row=>row.points));
    await hit('[data-board-jump=me]');
    await page.waitForFunction(()=> {
      const el=document.querySelector('.rival-board .is-me'), box=el.getBoundingClientRect();
      return el.contains(document.elementFromPoint(box.x+box.width/2,box.y+box.height/2));
    });
    await shot('my-rank');
    await hit('[data-board-jump=top]');
    await page.waitForFunction(()=>document.querySelector('.board-scroll').scrollTop===0);
    const world=await fetch(origin+'/public/board',{method:'POST',body:JSON.stringify({scope:'world'})}).then(r=>r.json());
    assert.deepEqual(world.rows.map(r=>[r.rank,r.points]),board.map(r=>[r.rank,r.points]));
    const record = arena.inspect(db=>db.prepare('select points,matches from live_ai').get());
    assert.equal(record.matches,1);
    if(Math.floor(record.points/300)===score.me.league)assert(board.some(row=>!row.me&&row.look===rival.look));
    const pub=await fetch(origin+'/public/board',{method:'POST',body:JSON.stringify({league:Math.min(4,Math.floor(record.points/300))})}).then(r=>r.json());
    assert(pub.rows.some(row=>row.look===rival.look&&row.points===record.points));
    assert.deepEqual(errors,[]);
    console.log('PASS',name,'queue, portrait, six rounds, restart, score, world standings, rank navigation and public board');
  } catch(e) {
    if(page){await shot('failed').catch(()=>{});console.error(name,errors,(await page.locator('body').innerText().catch(()=>'' )).slice(-470));}
    throw e;
  } finally {await browser?.close();await arena.close();}
}
const devices=process.argv[4]==='desktop'?[false]:process.argv[4]==='mobile'?[true]:[false,true];
const results=await Promise.allSettled(devices.map(run));
for(const check of results) if(check.status==='rejected'){console.error(check.reason); process.exitCode=1;}
