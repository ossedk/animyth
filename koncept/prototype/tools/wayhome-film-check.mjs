// Run from the prototype with Playwright available. --fixtures can exercise
// navigation against the original cuts in a checkout without the new films.
// All audio is muted. No HTTP listener, external requests or player accounts.
import assert from 'node:assert/strict';
import {closeSync,existsSync,mkdirSync,openSync,readSync,realpathSync,statSync} from 'node:fs';
import {createRequire} from 'node:module';
import {resolve} from 'node:path';
import {launch,origin} from './isolated-game.mjs';
import {mutePage} from './local-rival-test.mjs';

const fixtures=process.argv.includes('--fixtures'), webkit=process.argv.includes('--webkit'), site=process.argv.includes('--site');
const root=realpathSync(resolve(import.meta.dirname,'..')), out=process.env.HOME_SHOTS;
if (out) mkdirSync(out,{recursive:true});
const browser=webkit?await createRequire(import.meta.url)('playwright').webkit.launch():await launch();
const ids=['bastion','ember','grove','lumen','veil','tide','haven'].map(id=>'home-'+id);

async function checkEnding(page,selector) {
  // Exercise an actual byte-range seek, the final frames and the native ended
  // event. Both the SD and HD versions must finish without a stalled player.
  await page.locator(selector).evaluate(v=>{v.currentTime=v.duration-.6;});
  await page.waitForFunction(selector=>{
    const v=document.querySelector(selector);
    return v.ended && v.muted && !v.error && v.currentTime>v.duration-.1;
  },selector);
}

async function publicLibrary({page,files,click,capture,width,all}) {
  const visit=async hash=>page.goto(origin+'/site/index.html#film-'+hash,{waitUntil:'domcontentloaded'});
  const names=()=>page.locator('.reel').evaluateAll(bs=>bs.map(b=>b.dataset.reel));
  const playing=async key=>{
    const url=key+(width<760?'-sm':'')+'.mp4';
    await page.waitForFunction(url=>{
      const v=document.querySelector('.story-film');
      return v.currentSrc.includes('/'+url) && v.muted && !v.paused && v.currentTime>.15 &&
        v.textTracks[0].mode==='showing' && v.textTracks[0].cues?.length>0;
    },url);
    assert(files.has(key+'.vtt'));
    assert.equal(await page.locator('.reel[aria-pressed=true]').getAttribute('data-reel'),
      key==='veil-rillik'?'veil':key);
    assert(await page.locator('.story-film').evaluate(v=>{
      const frame=v.getBoundingClientRect();
      return frame.top>=-1 && frame.bottom<=innerHeight+1 && document.body.scrollWidth<=innerWidth+1;
    }));
    if(!fixtures && key.startsWith('home-')) assert(await page.locator('.story-film').evaluate(v=>{
      const sec=Math.round(v.duration);
      return document.querySelector('.reel[aria-pressed=true] .reel-time').textContent===Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');
    }));
  };
  await visit('veil-rillik');
  await page.waitForSelector('[data-reel=veil][aria-pressed=true]');
  assert.equal((await names()).length,8);
  assert(![...files].some(n=>n.startsWith('home-')));
  await click('[data-film-series=home]');
  assert.deepEqual(await names(),ids);
  assert(await page.locator('.film-friends').isHidden());
  assert(![...files].some(n=>n.endsWith('.mp4')));
  assert(page.url().endsWith('#film-home-bastion'));
  await page.evaluate(()=>document.fonts.ready);
  await page.locator('#film .head').evaluate(el=>el.scrollIntoView({block:'start',behavior:'instant'}));
  await page.waitForTimeout(500);
  await capture('library');
  await click('.film-cc');
  await click('.cinema-play');
  await playing(ids[0]);
  if(all) for(const key of ids.slice(1,6)) {
    await click('.film-next');
    await playing(key);
    assert(page.url().endsWith('#film-'+key));
  }
  await click('[data-reel=home-haven]');
  assert(await page.locator('.cinema-play').isVisible());
  assert.match(await page.locator('.cinema-play').textContent(),/Reveals the ending/);
  assert(![...files].some(n=>n.startsWith('home-haven') && n.endsWith('.mp4')));
  await click('.cinema-play');
  await playing(ids[6]);
  await checkEnding(page,'.story-film');
  await page.waitForSelector('.cinema-play:visible');
  assert.match(await page.locator('.cinema-play').textContent(),/Watch again/);
  await click('.film-next');
  await playing(ids[0]);
  await click('[data-film-series=lights]');
  assert.equal((await names()).length,8);
  assert(await page.locator('[data-film-friend=rillik][aria-pressed=true]').isVisible());
  await click('[data-reel=veil]');
  await playing('veil-rillik');
  await page.goto('about:blank');
  files.clear();
  await visit('home-haven');
  await page.waitForSelector('[data-reel=home-haven][aria-pressed=true]');
  assert.deepEqual(await names(),ids);
  assert(![...files].some(n=>n.endsWith('.mp4')));
  assert(await page.evaluate(()=>!localStorage.getItem('animyth.collection.v3') && !localStorage.getItem('animyth.campaign.v1')));
}

// Return modest ranges so opening 14 cuts never reads 14 entire movies into memory.
function video(route,path,range) {
  const size=statSync(path).size;
  const [a,b]=range.slice(6).split('-'), start=Number(a);
  const end=Math.min(b?Number(b):size-1,start+1024*1024-1,size-1);
  if (end<start) return route.fulfill({status:416});
  const body=Buffer.alloc(end-start+1), file=openSync(path,'r');
  try { readSync(file,body,0,body.length,start); } finally { closeSync(file); }
  return route.fulfill({status:206,contentType:'video/mp4',body,headers:{
    'accept-ranges':'bytes','content-range':'bytes '+start+'-'+end+'/'+size}});
}

async function check(width,height,all) {
  const mobile=width<500, reduced=mobile;
  const page=await browser.newPage({viewport:{width,height},hasTouch:mobile,isMobile:mobile,
    reducedMotion:reduced?'reduce':'no-preference',serviceWorkers:'block'});
  page.setDefaultTimeout(14000);
  const errors=[], files=new Set(), routed=new Set();
  let refuse=false;
  page.on('pageerror',err=>errors.push(err.message));
  await mutePage(page);
  await page.addInitScript(site=>{
    globalThis.AudioContext=globalThis.webkitAudioContext=undefined;
    if (site) return;
    globalThis.AnimythWayHome=true;
    if(localStorage.getItem('trial-setup')) return;
    localStorage.setItem('trial-setup','yes');
    localStorage.setItem('animyth.collection.v3',JSON.stringify({starterOpened:6,matches:48,wins:42,packs:2}));
    localStorage.setItem('animyth.companion.v1','rillik');
    for(const k of ['intro','cardLesson','packLesson','elementLesson','awakenLesson']) localStorage.setItem('animyth.'+k+'.v1','1');
    localStorage.setItem('animyth.campaign.v1',JSON.stringify({ember:7,grove:7,bastion:7,lumen:7,veil:7,tide:7,ended:true,tovoArrival:true}));
  },site);
  await page.route('**/*',route=>{
    const req=route.request(), u=new URL(req.url());
    if(u.protocol==='blob:' && u.origin===origin) return route.continue();
    if(u.origin!==origin || req.method()!=='GET' || u.pathname.includes('/audio/')) return route.abort();
    let name=u.pathname;
    if(name.includes('/film/chapters/')) {
      files.add(name.split('/').at(-1));
      if(u.searchParams.get('packaged')==='1') routed.add(name.split('/').at(-1));
      if(refuse && name.endsWith('.mp4')) return route.abort();
      if(fixtures) name=name.replace('/chapters/home-','/chapters/');
    }
    const path=resolve(root,'.'+(name==='/'?'/index.html':name));
    if(!existsSync(path)||!realpathSync(path).startsWith(root+'/')||!statSync(path).isFile()) return route.abort();
    if(path.endsWith('.mp4') && req.headers().range) return video(route,path,req.headers().range);
    return route.fulfill({path});
  });
  const click=async selector=>{
    const b=page.locator(selector).first();
    await b.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
    await b[mobile?'tap':'click']();
  };
  const capture=async name=>{
    if(out) await page.screenshot({path:out+'/'+(webkit?'webkit':'chrome')+'-'+width+'-'+name+'.jpg',quality:90});
  };
  const saved=()=>page.evaluate(()=>['campaign.v1','collection.v3','companion.v1'].map(k=>localStorage.getItem('animyth.'+k)));
  const layout=async selector=>assert.deepEqual(await page.locator(selector).evaluate(node=>{
    const errors=[];
    if(node.scrollWidth>node.clientWidth+1) errors.push('horizontal overflow');
    for(const el of node.querySelectorAll('button.home-watch,.home-films summary,.ch-player button,video')) {
      const r=el.getBoundingClientRect();
      if(el.matches('.home-watch') && r.height>100) errors.push('film tile stacks vertically');
      if(r.height && (r.width<44 || r.height<44 || r.left<0 || r.right>innerWidth+1 || el.scrollWidth>el.clientWidth+1))
        errors.push(el.outerHTML.slice(0,120));
    }
    return errors;
  }),[]);
  const movie=id=>'[data-chapter-film="'+id+'"]';
  const play=async (id,{error=false,escape=false}={})=>{
    const before=await saved(), button=movie(id);
    const tile=page.locator(button+' img');
    if(id.startsWith('home-') && await tile.isVisible()) {
      await tile.scrollIntoViewIfNeeded();
      await tile.evaluate(el=>el.decode());
      assert(files.has(id+'-tile.jpg'));
    }
    refuse=error;
    await click(button);
    if(error) {
      await page.waitForSelector('.ch-player [data-retry]');
      assert(files.has(id+'-sm.mp4'));
      await capture('fallback');
      refuse=false;
      await click('.ch-player [data-retry]');
    }
    const cut=id==='haven'?'haven-rillik':id;
    const url=cut+(error||mobile?'-sm':'')+'.mp4';
    await page.waitForFunction(url=>{
      const v=document.querySelector('.ch-player video');
      return v?.currentSrc.includes('/'+url) && v.muted && v.playsInline && !v.paused && v.currentTime>.15 &&
        v.textTracks[0].mode==='showing' && v.textTracks[0].cues?.length>0;
    },url);
    assert(files.has(cut+'.vtt'));
    if(id.startsWith('home-')) {
      assert(files.has(id+'.jpg'));
      if(!fixtures) assert.equal(await page.locator('.ch-player video').evaluate(v=>{
        const sec=Math.round(v.duration);
        return document.querySelector('#ch-film-title small').textContent.endsWith(Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0'));
      }),true);
    }
    await layout('.ch-player');
    if(all && id.startsWith('home-') && !escape && !error) {
      await checkEnding(page,'.ch-player video');
      assert(await page.locator('.ch-player [role=status]').isHidden());
    }
    if(escape) {
      await page.locator('.ch-player video').evaluate(v=>v.pause());
      await click('[data-cc]');
      assert.equal(await page.locator('[data-cc]').getAttribute('aria-pressed'),'false');
      await click('[data-cc]');
      await page.locator('.ch-player video').evaluate(v=>v.play());
      await page.waitForFunction(()=>!document.querySelector('.ch-player video').paused);
      await capture('film');
      await page.keyboard.press('Escape');
    } else await click('[data-leave]');
    await page.waitForSelector('.ch-player',{state:'detached'});
    assert(await page.locator(button).evaluate(b=>document.activeElement===b));
    assert.deepEqual(await saved(),before);
  };

  try {
    if(site) {
      await publicLibrary({page,files,click,capture,width,all});
      assert.deepEqual(errors,[]);
      console.log(webkit?'webkit':'chromium',width,height,fixtures?'fixtures':'finished media','public shelves, playback and deep links passed');
      return;
    }
    await page.goto(origin+'/',{waitUntil:'domcontentloaded'});
    await click('.ch-haven');
    assert.equal(await page.locator('.home-films').count(),0);
    await click('.ch-book [data-close]');
    for(let i=0;i<6;i++) {
      await page.evaluate(i=>{
        const {collection:C,wayHome:H}=Animyth;
        if(!i) C.homeAction({type:'begin'});
        for(let j=0;j<3;j++) {
          C.homeAction({type:'clear',index:3*i+j});
          if(j<2) C.homeAction({type:'choose',index:i,card:H.options(i)[j]});
        }
      },i);
      await click('[data-home-continue]');
      assert.equal(await page.locator('.home-watch').count(),0);
      await click('.home-picks button');
      assert.equal(await page.locator('.home-watch').getAttribute('data-chapter-film'),ids[i]);
      await layout('.home-map');
      if(!i) await capture('reward');
      if(i!==5) await click('[data-go=close]');
    }
    assert(![...files].some(name=>name.startsWith('home-haven')||name.endsWith('.mp4')));
    await click('[data-go=walk-clapper]');
    for(let knock=0;knock<3;knock++) {
      assert.equal(await page.locator(movie('home-haven')).count(),0);
      await click('[data-go=knock]');
    }
    await layout('.home-map');
    await capture('dawn');
    await play('home-haven');
    assert.equal(await page.evaluate(()=>Animyth.collection.read().cards.marn.copies),1);
    await click('[data-go=visit-0]');
    await play('home-bastion',{escape:true});
    await click('[data-go=close]');
    await page.reload({waitUntil:'domcontentloaded'});
    await click('.ch-haven');
    await click('.home-films summary');
    await layout('.ch-book');
    assert.deepEqual(await page.locator('.home-films button').evaluateAll(bs=>bs.map(b=>b.dataset.chapterFilm)),ids);
    await capture('shelf');
    if(all) {
      for(const id of ids) await play(id);
      // The first campaign still selects the original companion cut.
      await play('haven');
      assert(files.has('haven-rillik'+(mobile?'-sm':'')+'.mp4'));
      await page.evaluate(()=>{Animyth.portal={muted:true,movie:path=>path+'&packaged=1'};});
      await play('home-tide',{error:true});
      assert(routed.has('home-tide-sm.mp4'));
      if(!mobile) assert(routed.has('home-tide.mp4'));
      assert(!routed.has('home-tide.vtt'));
    }
    assert.deepEqual(errors,[]);
    console.log(webkit?'webkit':'chromium',width,height,fixtures?'fixtures':'finished media','rewards, replay and navigation passed');
  } catch(e) { await capture('failure').catch(()=>{}); console.error(errors,[...files].slice(-8)); throw e; }
  finally {await page.close();}
}
try {
  for(const dims of [[390,844,true],[1366,800,true],[320,568,false],[844,390,false]]) await check(...dims);
} finally { await browser.close(); }
