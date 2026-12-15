// Local, muted, offline-capable fixture. Run from koncept/prototype with
// NODE_PATH set to Playwright's parent and CHROMIUM_PATH set to Chrome.
// QA_DIR=../../reports/Animyth-49 node tools/first-choice-check.mjs [case...]
import {createRequire} from 'node:module';
import {readFileSync,existsSync,mkdirSync,writeFileSync} from 'node:fs';
import {resolve,join} from 'node:path';
import assert from 'node:assert/strict';
const playwright=createRequire(import.meta.url)('playwright');
const engine=process.env.QA_ENGINE||'chromium';
const tag=engine==='chromium'?'':'webkit-';
const origin='http://127.0.0.1:8137', qa=process.env.QA_DIR;
if (qa) mkdirSync(qa,{recursive:true});
const browser=await playwright[engine].launch(engine==='chromium'?{executablePath:process.env.CHROMIUM_PATH,
  args:['--mute-audio','--enable-unsafe-swiftshader','--disable-background-networking']}:{});
const cases=[
  ['bridge-mobile',402,714,'mossum','AB','site','retry'],
  ['bridge-desktop',1440,900,'rillik','AB','site','return'],
  ['portal-touch',375,667,'ombi','AB','portal','return'],
  ['portal-desktop',1280,800,'mossum','AB','portal','tabs'],
  ['bridge-only',390,844,'rillik','A','site','control'],
  ['result-only',1366,768,'ombi','B','site','offline'],
  ['control',402,714,'mossum','control','site','control'],
  ['portal-control',1280,800,'ombi','control','portal','control'],
  ['saved-profile',402,714,'mossum','AB','site','save'],
  ['two-tabs',1280,800,'rillik','AB','site','tabs'],
  ['landscape',780,360,'ombi','AB','site','start'],
  ['small-mobile',320,568,'mossum','AB','site','start'],
  ['portal-resume',402,714,'rillik','AB','portal','resume'],
  ['site-resume',1366,768,'ombi','AB','site','resume'],
  ['portal-offline',390,844,'mossum','B','portal','offline'],
  ['mobile-retry',375,667,'rillik','AB','site','retry'],
  ['desktop-retry',1280,800,'mossum','AB','site','retry'],
  ['portal-bridge',402,714,'rillik','A','portal','control'],
  ['portal-retry',402,714,'ombi','AB','portal','retry'],
  ['portal-wide',1366,768,'rillik','AB','portal','offline'],
];
const active=process.argv.slice(2);
const results=[];
async function run([name,width,height,pal,trial,mode,scenario]){
  const phone=width<=820, portal=mode==='portal', bridge=trial.includes('A'), result=trial.includes('B');
  const errors=[], viewport={width,height}, calm=scenario!=='return'||phone;
  const context=await browser.newContext({viewport,screen:viewport,deviceScaleFactor:1,hasTouch:phone,isMobile:phone,
    reducedMotion:calm?'reduce':'no-preference',serviceWorkers:'block'});
  context.setDefaultTimeout(25000);
  await context.addInitScript(()=>{
    // Both WebKit and Chromium stay silent, including new media elements.
    for (const key of ['AudioContext','webkitAudioContext']) Object.defineProperty(window,key,{value:undefined});
    const play=HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play=function(...args){this.muted=true;return play.apply(this,args)};
    window.addEventListener('animyth:boot',()=>{if(window.Animyth?.soundscape?.on())Animyth.soundscape.muteToggle()},{once:true});
  });
  context.on('page',page=>page.on('pageerror',error=>{errors.push(error.message);console.error(error.stack?.slice(0,320))}));
  // A local SDK fixture whose storage is shared by the same browser's tabs.
  if(portal) await context.addInitScript(()=>{
    window.CrazyGames={SDK:{init:async()=>{},environment:'local',user:{getUser:async()=>null},
      data:{getItem:key=>localStorage.getItem('mock-'+key),setItem:(key,v)=>localStorage.setItem('mock-'+key,v)},
      game:{settings:{muteAudio:true},addSettingsChangeListener(){},loadingStart(){},loadingStop(){},gameplayStart(){},gameplayStop(){}}}};
  });
  const url=origin+'/?trial='+trial;
  let offline=false, saved=null;
  await context.route('**/*',async r=>{
    const u=new URL(r.request().url());
    // Fulfil every allowed request from a local file or fixture. No live traffic.
    // GLB embedded textures use temporary blob URLs. WebKit routes those
    // through Playwright as well. They are in-memory, not network requests.
    if(u.protocol==='data:'||(u.protocol==='blob:'&&u.origin===origin))return r.continue();
    if(offline)return r.abort('internetdisconnected');
    if(u.origin!==origin) {
      if(scenario==='save'&&u.origin==='http://127.0.0.1:8766'){
        const data=u.pathname==='/rival/login'?{id:'local',secret:'fixture',version:1,data:saved}
          :u.pathname==='/rival/save/get'?{saving:true,version:1,data:saved}:null;
        if(data)return r.fulfill({json:data,headers:{'access-control-allow-origin':'*',
          'access-control-allow-headers':'*','access-control-allow-methods':'GET,POST,OPTIONS'}});
      }
      return r.abort();
    }
    if(u.pathname==='/'){
      const html=readFileSync('index.html','utf8');
      return r.fulfill({contentType:'text/html',body:portal?html.replace('<html ','<html data-crazygames '):html});
    }
    const path=resolve('.'+decodeURIComponent(u.pathname));
    if(!path.startsWith(process.cwd()+'/')||!existsSync(path))return r.fulfill({status:404});
    return r.fulfill({path});
  });
  const p=await context.newPage();
  const tap=async(sel,page=p)=>page.locator(sel).first()[phone?'tap':'click']();
  const snap=async label=>{if(qa)await p.screenshot({path:join(qa,tag+name+'-'+label+'.jpg'),quality:91})};
  const get=async (page=p)=>page.evaluate(()=>{
    const c=Animyth.collection, s=c.read();
    return {pal:s.starterPal,matches:s.matches,opened:s.starterOpened,earned:s.earned,waiting:c.waiting(),journey:s.firstJourney,
      gift:s.firstGift,step:Animyth.campaign.node()?.name,hero:!!Animyth.awakener.get(),first:c.firstPulls().map(({id,serial,copies})=>[id,serial,copies])};
  });
  const press=async(round,total)=>{
    await tap('#commit');
    if(round<total)await p.waitForFunction(([n,count])=>document.querySelector('#rounds').textContent.includes(n+'/'+count)
      && !document.querySelector('#commit').disabled,[round+1,total]);
    else await p.waitForSelector('#resultDialog[open]');
  };
  const again=async()=>{
    await p.reload({waitUntil:'domcontentloaded'});
    await p.waitForSelector('.world-play');
    if(!await p.locator('[data-journey-tile=packs]').isVisible())await tap('.journey-toggle');
    await p.waitForSelector('[data-journey-tile=packs]');
  };
  try{
    await p.goto(url,{waitUntil:'domcontentloaded'});
    await p.waitForSelector('.intro-skip, [data-starter]');
    assert.equal(await p.locator('[data-starter]').count(),bridge||portal?3:0);
    if(bridge){
      assert.equal(await p.locator('.first-options [data-save]').count(),portal?0:1);
      assert.equal(await p.locator('.first-confirm').isDisabled(),true);
      assert.match(await p.locator('[data-first-film]').innerText(),/3:21/);
      if(name==='bridge-mobile'){
        await tap('[data-first-film]');
        await p.waitForFunction(()=>Number.isFinite(document.querySelector('.intro video')?.duration));
        assert.equal(await p.evaluate(()=>Animyth.intro.filmTime()),'3:21');
        await tap('.intro-skip');
        await tap('.first-options [data-save]');await p.waitForSelector('[data-typed]');await tap('.save-panel [data-close]');
      }
      if(!portal && pal!=='ombi')await snap('start');
      for(const id of ['ombi','mossum','rillik',pal])await tap('[data-starter='+id+']');
      assert.equal((await get()).opened,0);
      assert.equal(await p.locator('[data-starter][aria-pressed=true]').count(),1);
      const rect=await p.locator('.first-confirm').boundingBox();
      assert(rect.height>=44&&rect.y+rect.height<=height,JSON.stringify(rect));
      await p.waitForTimeout(450);await snap('preview');
      if(scenario==='start')return;
      if(scenario==='tabs'){
        const other=await context.newPage();
        await other.goto(url,{waitUntil:'domcontentloaded'});
        await tap('[data-starter=ombi]',other);
        await tap('.first-confirm');
        await p.waitForSelector('.is-planned');
        await tap('.first-confirm',other);
        await other.waitForSelector('.world-play, .is-planned');
        assert.equal((await get(other)).pal,pal);assert.equal((await get(other)).opened,1);
        await other.close();
      }else await tap('.first-confirm');
    }else if(portal)await tap('[data-starter='+pal+']');
    else{
      await tap('.intro-skip');await tap('.intro-wake [data-id='+pal+']');await tap('.intro-wake [data-id='+pal+']');
      await tap('body:not(.opening) #hand button[data-card='+pal+']');await tap('.placement-target');
    }
    await p.waitForSelector('.is-planned');
    const before=await get();
    assert.equal(before.opened,1);assert.equal(before.pal,pal);
    if(scenario==='resume'){
      await p.reload({waitUntil:'domcontentloaded'});
      if(!portal)await tap('.world-play');
      await p.waitForSelector('.is-planned');
      assert.deepEqual(await get(),before);
    }
    if(scenario==='offline')offline=true;
    await press(1,3);
    if(scenario==='resume'){
      await p.reload({waitUntil:'domcontentloaded'});
      if(!portal)await tap('.world-play');
      await p.waitForSelector('#roundCoach[data-second]');
      assert.deepEqual(await get(),before);
    }
    await p.waitForSelector('#roundCoach[data-second]');
    assert.match(await p.textContent('#coachTitle'),new RegExp('behind '+pal,'i'));
    assert((await p.locator('#commit.pass').boundingBox()).height>=44);
    if(name.startsWith('bridge-'))await snap('round2');
    await tap('#hand button:not([aria-disabled])');
    const target=p.locator('.rear-slot .placement-target');
    assert.match(await target.getAttribute('aria-label'),new RegExp('Behind.*'+pal,'i'));
    if(name.startsWith('bridge-'))await snap('target');
    await tap('.rear-slot .placement-target');
    if(scenario==='resume'){
      await p.reload({waitUntil:'domcontentloaded'});
      if(!portal)await tap('.world-play');
      await p.waitForSelector('[data-anchor="seat-0-1-1"].is-planned');
      assert.deepEqual(await get(),before);
    }
    await press(2,3);await press(3,3);
    const won=await get();
    assert.equal(won.step,'The Two Gates');assert.equal(won.matches,1);assert.equal(won.earned,1);
    assert.deepEqual(won.first,before.first);
    if(portal||bridge||result)assert.match(await p.textContent('.first-film'),/3:21/);
    await snap('result');
    if(!result){
      assert.equal(won.journey,'reserved');await tap('#rematch');
      await p.waitForSelector('#unboxDialog[open]');return;
    }
    assert.equal(won.journey,null);assert.equal(won.gift.shown,false);assert.equal(won.hero,false);
    assert.equal(won.waiting,7); // first reveal + five starter packs + one earned pack
    assert.equal(await p.textContent('#rematch span'),'Play The Two Gates');
    if(scenario==='resume'){
      await p.reload({waitUntil:'domcontentloaded'});
      await p.waitForSelector('.world-play');
      assert.deepEqual(await get(),won);return;
    }
    if(scenario==='save'){
      saved=await p.evaluate(()=>Object.fromEntries(Object.entries(localStorage).filter(([k])=>k.startsWith('animyth.')&&k!=='animyth.solo.v1')));
      await p.evaluate(()=>localStorage.clear()); await p.reload({waitUntil:'domcontentloaded'});
      await tap('.first-options [data-save]');await p.fill('[data-typed]','LOCALTEST');await tap('[data-signin]');
      await p.waitForSelector('.world-play');assert.deepEqual(await get(),won);return;
    }
    if(scenario==='return'||scenario==='tabs'){
      await tap('#resultPack');await p.waitForSelector('#unboxDialog[open]');
      await again();assert.deepEqual(await get(),won);
      await tap('[data-journey-tile=packs]');await tap('[data-unbox=open]');
      await tap('[data-unbox=flip]');await again();assert.deepEqual(await get(),won);
      await snap('later');
      await tap('[data-journey-tile=packs]');await tap('[data-unbox=open]');await tap('[data-unbox=all]');
      await p.waitForSelector('#unboxDialog[data-phase=revealed]');
      await p.waitForFunction(()=>Animyth.collection.read().firstGift.shown);
      await again();
      const shown=await get();
      assert.deepEqual(shown.first,won.first);assert.equal(shown.waiting,won.waiting-1);assert.equal(shown.gift.shown,true);
      await tap('.first-creator');await p.waitForSelector('.awk [data-ready]');
      await tap('.awk [data-ready]');
      for(let i=0;i<4;i++)await tap('.awk .awk-actions .awk-next');
      await p.waitForFunction(()=>!!Animyth.awakener.get());
      assert.equal(await p.evaluate(()=>Animyth.awakener.get().companion),pal);
      return;
    }
    // Closing the result leaves the same action on the board, inside a narrower gold frame.
    if (name==='desktop-retry' || name==='mobile-retry') {
      await p.evaluate(()=>document.getElementById('resultDialog').close());
      await p.waitForSelector('#commit[data-post-match]');
      assert.equal(await p.textContent('#commit'),'Play The Two Gates');
      for (const size of [phone ? {width:320,height:568} : {width:1920,height:1080}, viewport]) {
        await p.setViewportSize(size);
        const fits=await p.locator('#commit').evaluate(async button=>{
          await document.fonts.ready;
          const range=document.createRange(), box=button.getBoundingClientRect();
          range.selectNodeContents(button);
          const ink=range.getBoundingClientRect();
          return ink.left>=box.left+12 && ink.right<=box.right-12 &&
            ink.top>=box.top+6 && ink.bottom<=box.bottom-6 && range.getClientRects().length<=2;
        });
        assert(fits,'Campaign button exceeds gold frame at '+size.width);
      }
      await tap('#commit');
    } else await tap('#rematch');
    await p.waitForSelector('body:not(.opening) #hand button');
    assert.equal(await p.locator('#commit[data-post-match]').count(),0);
    assert.match(await p.textContent('#rounds'),/1\/4/);assert.match(await p.textContent('#announcement'),/1 of 4/);
    assert.deepEqual(await get(),won);
    if(scenario==='retry'){
      for(let r=1;r<=4;r++)await press(r,4);
      assert.equal(await p.textContent('#rematch span'),'Try again');
      await tap('.first-tip summary');await snap('loss');
      // One win quest, one "play twice" quest and one loss mark make
      // another regular pack. The five first cards and receipt are untouched.
      const lost=await get();assert.equal(lost.matches,2);assert.equal(lost.earned,2);
      assert.equal(lost.opened,1);assert.deepEqual(lost.gift,won.gift);assert.deepEqual(lost.first,won.first);
      await tap('#rematch');assert.deepEqual(await get(),lost);
      await tap('#hand button:not([aria-disabled])');
      await p.waitForSelector('.placement-target');
      assert.equal(await p.locator('.placement-target').count(),2);
    }
  } catch(e) {
    await snap('failed');throw e;
  } finally{
    await context.close();
    assert.deepEqual(errors,[]);
  }
}
try {
  for(const entry of cases){
    if(active.length&&!active.includes(entry[0]))continue;
    try{await run(entry);results.push({case:entry,passed:true});console.log('PASS',entry[0]);}
    catch(e){console.error(entry[0],e.stack?.slice(0,830));results.push({case:entry,passed:false,error:e.message.slice(0,300)});process.exitCode=1;}
    if(qa)writeFileSync(join(qa,tag+'first-choices.json'),JSON.stringify(results,null,2));
  }
  assert(results.length,'Unknown test name');
} finally { await browser.close(); }
