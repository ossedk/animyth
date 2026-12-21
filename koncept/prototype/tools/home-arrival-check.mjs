// Disposable browser profiles. By default serve only local game files.
// --public allows read-only GETs against the deployed client. No account or analytics writes.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {existsSync, readFileSync, realpathSync, statSync, mkdirSync} from 'node:fs';
import {resolve} from 'node:path';
import {mutePage} from './local-rival-test.mjs';
import {launch} from './isolated-game.mjs';
const webkit=process.argv.includes('--webkit'), real=process.argv.includes('--public');
const browser=webkit?await createRequire(import.meta.url)('playwright').webkit.launch():await launch();
const origin='https://play.animyth.gg';
const game=realpathSync(resolve(import.meta.dirname,'..'));
const out=process.env.HOME_SHOTS;
if(out) mkdirSync(out,{recursive:true});
const all={ember:7,grove:7,bastion:7,lumen:7,veil:7,tide:7,place:'bastion'};

async function run(kind,width,height) {
  const film=kind==='film', returning=kind==='old'||kind==='offline', mobile=width<750 || width<height;
  const page=await browser.newPage({viewport:{width,height},hasTouch:mobile,isMobile:mobile,
    reducedMotion:film||kind==='offline'?'no-preference':'reduce',serviceWorkers:'block'});
  const errors=[], clips=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.setDefaultTimeout(18000);
  await mutePage(page);
  await page.addInitScript(({saved,kind})=>{
    globalThis.AudioContext=globalThis.webkitAudioContext=undefined;
    if(localStorage.getItem('trial-setup')) return;
    localStorage.setItem('trial-setup','yes');
    localStorage.setItem('animyth.collection.v3',JSON.stringify({starterOpened:6,matches:48,wins:42,packs:0}));
    for(const k of ['intro','cardLesson','packLesson','elementLesson','awakenLesson'])localStorage.setItem('animyth.'+k+'.v1','1');
    localStorage.setItem('animyth.campaign.v1',JSON.stringify(saved));
  },{saved:{...all,...(returning?{ended:true}:{finalePage:8})},kind});
  await page.route('**/*',r=>{
    const req=r.request(),u=new URL(req.url());
    if (u.protocol==='blob:'&&u.origin===origin) return r.continue();
    if(u.origin!==origin||req.method()!=='GET'||u.pathname.includes('/audio/'))return r.abort();
    if(u.pathname.includes('tovo-arrival')) {
      clips.push(u.pathname);
      if(kind==='offline')return r.abort();
    }
    if(real)return r.continue();
    const path=resolve(game,'.'+u.pathname+(u.pathname.endsWith('/')?'index.html':''));
    if(!existsSync(path)||!realpathSync(path).startsWith(game+'/')||!statSync(path).isFile())return r.abort();
    if(path.endsWith('.mp4') && req.headers().range) {
      const file=readFileSync(path),[a,b]=req.headers().range.slice(6).split('-');
      const end=Math.min(b?+b:file.length-1,file.length-1);
      return r.fulfill({status:206,contentType:'video/mp4',body:file.subarray(+a,end+1),
        headers:{'accept-ranges':'bytes','content-range':'bytes '+a+'-'+end+'/'+file.length}});
    }
    return r.fulfill({path});
  });
  const button=s=>page.locator(s).first();
  const tap=async s=>button(s)[mobile?'tap':'click']();
  const wait=s=>page.waitForSelector(s);
  const title=async()=>button('#home-title').innerText();
  const prefix=[real?'public':'local',webkit?'webkit':'chrome',width,kind].join('-');
  const capture=async n=>{
    if(!out)return;
    await page.waitForTimeout(380);
    await page.screenshot({path:out+'/'+prefix+'-'+n+'.png',timeout:6500});
  };
  const progress=()=>page.evaluate(()=>{
    const d=Animyth.collection.read(),s=Animyth.campaign.progress();
    return [s.ended,d.packs,d.wayHome.step,d.cards.tovo?.copies??0,Boolean(s.tovoArrival)];
  });
  const layout=async selector=>{
    const issues=await page.locator(selector).evaluate(node=>{
      const errors=[];
      for(const b of node.querySelectorAll('button')){
        const r=b.getBoundingClientRect();
        if (!r.height) continue;
        if(r.width<44 || r.height<44 || r.left<0 || r.right>innerWidth+1 || b.scrollWidth>b.clientWidth+1 ||
          (node.classList.contains('arrival')&&(r.bottom>innerHeight+1||r.top<0))) errors.push(b.innerText+' '+JSON.stringify(r));
      }
      if(node.scrollWidth>node.clientWidth+2) errors.push('horizontal overflow');
      return errors;
    });
    assert.deepEqual(issues,[]);
  };
  try {
    await page.goto(origin+'/',{waitUntil:'domcontentloaded'});
    await wait('.world-play');
    if(!returning){
      assert.equal(await page.locator('[data-home-continue]').count(),0);
      await tap('.world-play');
      await wait('.ch-shell footer [data-next]');
      assert.match(await button('.ch-shell section p').innerText(),/boat lights up/);
      await tap('.ch-shell footer [data-next]');
      assert.match(await button('.ch-shell footer [data-next]').textContent(),/Follow the light/);
      if(kind==='skip') {
        await tap('.chronicle [data-skip]');
        await wait('[data-home-continue]');
        assert.deepEqual(await progress(),[true,1,0,0,true]);
        assert.equal(clips.length,0);
        await tap('[data-home-continue]');
        await tap('[data-go="begin"]');
        assert.deepEqual(await progress(),[true,1,1,1,true]);
        console.log('PASS',prefix,'skip, free pack, resume');return;
      }
      await tap('.ch-shell footer [data-next]');
    }
    if(film){
      await wait('.arrival[data-ready]');
      await layout('.arrival');
      await tap('[data-a="pause"]');
      await wait('.arrival[data-paused]');
      assert(await page.locator('.arrival video').evaluate(v=>v.paused && v.muted && v.playsInline));
      await tap('[data-a="pause"]');
      await page.waitForFunction(()=>document.querySelector('.arrival video')?.currentTime>=3.7);
      await capture('footsteps');
      await page.waitForFunction(()=>document.querySelector('.arrival video')?.currentTime>=6.5);
      await capture('reveal');
      assert(clips[0].endsWith(height>width?'tovo-arrival-portrait.mp4':'tovo-arrival.mp4'));
    }
    await wait('.arrival [data-a="meet"]');
    if(!film&&kind!=='offline')assert.equal(clips.length,0,'reduced motion downloaded a film');
    assert.equal(await page.locator('.arrival-note').isVisible(),kind==='offline');
    await layout('.arrival');
    await capture('choice');
    const packs=returning?0:1;
    assert.deepEqual(await progress(),[true,packs,0,0,true]);
    if(returning){
      if(kind==='offline')await tap('[data-a="back"]');
      await page.reload({waitUntil:'domcontentloaded'});
      await wait('[data-home-continue]');
      await page.waitForTimeout(1100);
      assert.equal(await page.locator('.arrival').count(),0);
      await capture('globe');
      await tap('[data-home-continue]');
      await tap('[data-go="begin"]');
    }else{
      await tap('[data-a="meet"]');
    }
    await wait('[data-go="trial-0"]');
    assert.match(await title(),/One boot too many/i);
    assert.deepEqual(await progress(),[true,packs,1,1,true]);
    await capture('chapter');
    await tap('[data-go="close"]');
    await wait('[data-home-continue]');
    await tap('.ch-haven');
    await wait('[data-home-film]');
    await capture('shelf');
    await layout('.ch-book');
    if(film){
      await tap('[data-home-film]');
      await wait('.arrival[data-ready]');
      await tap('[data-a="skip"]');
      await tap('[data-a="meet"]');
      await wait('.ch-book');
      assert.deepEqual(await progress(),[true,1,1,1,true]);
    }
    await tap('[data-close]');
    await tap('[data-home-continue]');
    await wait('[data-go="trial-0"]');
    assert.deepEqual(await progress(),[true,packs,1,1,true]);
    if(film) {
      await tap('[data-go="trial-0"]');
      await wait('.battle-live #hand [data-card="skifer"]');
      await tap('#hand [data-card="skifer"]');
      await tap('[data-action="lane"][data-lane="1"]');
      await tap('[data-action="relay"]');
      await tap('#commit');
      await page.waitForSelector('#resultDialog[open]',{timeout:35000});
      assert.deepEqual(await progress(),[true,1,2,1,true]);
    }
    console.log('PASS',prefix,'arrival, chapter, award, replay safety, globe navigation');
  }catch(e){await capture('failed').catch(()=>{});console.error(prefix,errors,await page.evaluate(()=>document.body.innerText.slice(-215)).catch(()=>''));throw e}
  finally{await page.close()}
  assert.deepEqual(errors,[]);
}
try {
  const cases=process.argv.slice(2).filter(n=>!n.startsWith('--'));
  const [w,h]=webkit?[390,744]:[1366,768];
  for(const [kind,x,y] of [['old',w,h],['small',320,568],['skip',390,744],['offline',667,320],['film',w,h]]) {
    if(!cases.length||cases.includes(kind))await run(kind,x,y);
  }
}finally{await browser.close()}
