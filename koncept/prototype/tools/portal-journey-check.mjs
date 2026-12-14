// Run against the unpacked upload over a local static server with byte-range support.
// node tools/portal-journey-check.mjs http://127.0.0.1:8080/ chromium 402 714 mossum
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {join} from 'node:path';
const [base,engine='chromium',w='402',h='714',pal='mossum'] = process.argv.slice(2);
const url = new URL(base);
assert(['127.0.0.1','localhost','[::1]'].includes(url.hostname));
url.searchParams.set('useLocalSdk','true');
const viewport = {width:+w,height:+h}, mobile = +w<=820;
const playwright = createRequire(import.meta.url)('playwright');
const browser = await playwright[engine].launch(engine==='chromium' ? {
  executablePath:process.env.CHROMIUM_PATH, args:['--enable-unsafe-swiftshader']
}:{});
const errors=[];
const page=await browser.newPage({viewport,screen:viewport,deviceScaleFactor:1,isMobile:mobile,hasTouch:mobile,
  userAgent:mobile ? playwright.devices[engine==='webkit'?'iPhone 14':'Pixel 7'].userAgent : undefined,
  reducedMotion:process.env.CALM ? 'reduce' : 'no-preference'});
const shot=async label=>{if(process.env.QA_DIR)await page.screenshot({path:join(process.env.QA_DIR,engine+w+pal+label+'.jpg'),quality:92})};
const tap=async selector=>{
  const target=page.locator(selector).first();
  if (mobile) await target.tap(); else await target.click();
};
page.setDefaultTimeout(16000);
// Never upload test diagnostics to production.
await page.route('**/painter/rival/trail', route => route.fulfill({json:{kept:true},headers:{'access-control-allow-origin':'*'}}));
page.on('pageerror',err=>errors.push(err.message));
page.on('response',r=>{if(r.status()>=400)errors.push([r.status(),r.url()])});
page.on('requestfailed',r=>{if(!/cancel|abort|interrupted/i.test(r.failure()?.errorText??''))errors.push([r.failure(),r.url()])});
const status = playing=>page.waitForFunction(value=>window.Animyth?.portal?.state?.playing===value,playing);
const profile=()=>page.evaluate(()=>{
  const {matches,firstJourney,starterOpened,packs,bond,starterPal}=Animyth.collection.read();
  return [matches,firstJourney,starterOpened,packs,bond[starterPal],Animyth.campaign.node()?.name,starterPal];
});
try{
  await page.addInitScript(()=>performance.setResourceTimingBufferSize(4000));
  await page.goto(url.href,{waitUntil:'domcontentloaded'});
  await page.waitForSelector('[data-starter]');
  await status(true);
  assert.equal(await page.locator('[data-starter]').count(),3);
  assert(await page.evaluate(()=>Animyth.portal.state.mirror),'SDK Data was unavailable');
  const bytes=await page.evaluate(()=>performance.getEntriesByType('resource').reduce((n,r)=>n+r.transferSize,0));
  console.log(engine,w,h,pal,'First playable cards',bytes,'bytes',await page.evaluate(()=>Math.round(performance.now())),'ms');
  assert(bytes<=20000000);
  assert(!await page.evaluate(()=>performance.getEntriesByType('resource').some(r=>/\.mp4/.test(r.name))));
  await page.waitForSelector('#arenaStage[data-renderer=ready]');
  assert(await page.evaluate(()=>[...document.querySelectorAll('[data-starter]')].every(button=>{
    const rect=button.getBoundingClientRect();
    return rect.x>=0 && rect.right<=innerWidth && rect.y>=0 && rect.bottom<=innerHeight;
  })), 'A companion is outside the viewport');
  await page.evaluate(() => document.fonts.ready.then(() => true));
  await page.waitForTimeout(500);
  await shot('choice');
  await tap('[data-starter="'+pal+'"]');
  const plan='.is-planned[data-anchor="seat-0-1-0"]';
  await page.waitForSelector(plan);
  await page.waitForTimeout(600);
  await shot('move');
  assert.equal((await profile()).at(-1),pal);
  if (await page.locator('#battleMenu').isVisible()) {
    await tap('#battleMenu');await status(false);
    assert(!await page.locator('#developerSite').isVisible());
    await tap('#battleMenu');await status(true);
  }
  await page.reload({waitUntil:'domcontentloaded'});
  await page.waitForSelector(plan);
  await status(true);
  await page.waitForSelector('#arenaStage[data-renderer=ready]');
  assert.equal(await page.locator('.first-play').count(),0);
  assert.equal(await page.locator('#hand button').count(),3);
  await tap('#clear');
  // On touch devices the click that undoes a restored plan can follow touchend.
  await page.waitForSelector('#commit[data-must-place]',{state:'attached',timeout:2000});
  assert(!await page.locator('#commit').isVisible());
  await tap('#hand button[data-card="'+pal+'"]');
  await tap('.placement-target');
  await page.waitForSelector(plan);
  for(let round=1;round<=3;round++){
    if(round===2){
      await page.waitForSelector('#roundCoach[data-second]');
      assert.match(await page.textContent('#coachCount'),/Round 2 of 3/);
      await shot('round-two');
      const hand='#hand [data-coach-target]';
      await tap(hand);
      const target='.rear-slot .placement-target[data-coach-target]';
      await page.waitForSelector(target);
      await shot('second');
      const box=await page.locator(target).boundingBox();
      assert(box.height>=43&&box.width>=43,JSON.stringify(box));
      await tap(target);
      await page.waitForSelector('.is-planned[data-anchor="seat-0-1-1"]');
    }
    await tap('#commit');
    if(round<3)await page.waitForFunction(n=>document.querySelector('#rounds').textContent.includes(n+'/3')&&!document.querySelector('#commit').disabled,round+1,{timeout:35000});
  }
  await page.waitForSelector('#resultDialog[open]',{timeout:40000});await status(false);
  assert.match(await page.textContent('#resultRecap'),/Led Ashbridge in [1-3] rounds?/);
  assert.match(await page.textContent('#resultScore'),/The Hollowed/);
  const win=[1,'reserved',1,1,1,'The Two Gates',pal];
  assert.deepEqual(await profile(),win);
  await page.waitForTimeout(450);
  await shot('result');
  await tap('.first-film');
  await page.waitForSelector('.intro-skip');
  if(!process.env.CALM)await page.waitForFunction(()=>document.querySelector('.intro video')?.currentTime>.15);
  await tap('.intro-skip');
  await page.waitForSelector('#resultDialog[open]');
  assert.deepEqual(await profile(),win);
  await tap('#resultDialog .ch-memory:not(.first-film)');
  await page.waitForSelector('.chronicle .ch-go');
  if(!process.env.CALM)await page.waitForFunction(()=>Array.from(document.querySelectorAll('.chronicle video')).some(v=>v.currentTime>.1));
  await tap('.chronicle .ch-go');await tap('.chronicle .ch-go');
  await page.waitForSelector('#resultDialog[open]');
  assert.deepEqual(await profile(),win);
  await tap('#rematch');await tap('[data-unbox=open]');
  await tap('[data-unbox=all]');await tap('[data-unbox=close]');
  await page.waitForSelector('.awk [data-ready]');
  await page.reload({waitUntil:'domcontentloaded'});
  await tap('.awk [data-ready]');
  for(let i=0;i<4;i++)await tap('.awk .awk-actions .awk-next');
  const finished=[1,null,1,1,1,'The Two Gates',pal];
  await page.waitForSelector('.world-play');
  await status(false);assert.deepEqual(await profile(),finished);
  await page.reload({waitUntil:'domcontentloaded'});
  await page.waitForSelector('.world-play');
  assert.deepEqual(await profile(),finished);
  await shot('world');
  assert(!await page.locator('#developerSite').isVisible());
  await tap('#battleMenu');
  await page.waitForSelector('#developerSite');
  await shot('developer-menu');
  // Exercise the gesture without creating a real referral in production.
  await page.evaluate(()=>{window.open=(...args)=>{window.destination=args;};});
  await tap('#developerSite');
  assert.deepEqual(await page.evaluate(()=>window.destination),
    ['https://animyth.gg/?from=portal&utm_source=crazygames&utm_medium=game_menu','_blank','noopener,noreferrer']);
  await page.waitForSelector('#developerSite',{state:'hidden'});
  if(!await page.locator('.world-hero').isVisible())await tap('.journey-toggle');
  await tap('.world-hero');
  await tap('[data-wardrobe]');
  await page.waitForSelector('.ks-stage canvas[data-ready]',{timeout:30000});
  assert(await page.locator('.ks-fallback').isHidden());
  await shot('wardrobe');
  await tap('[data-exit]');
  await tap('.san-close');
  await tap('.world-play');
  await page.waitForSelector('body.battle-live:not(.world-open) #hand button',{timeout:30000});
  await status(true);
  assert.match(await page.textContent('#rounds'),/1\s*\/\s*4/);
  const loaded = await page.evaluate(async () => {
    await Animyth.arena.prepare(['leviarch','lunessa']);
    return performance.getEntriesByType('resource').filter(r=>r.name.includes('/painter/art/assets/')&&/leviarch|lunessa/.test(r.name)).length;
  });
  assert(loaded>=2);
  await shot('gates');
  await tap('#hand button:not([aria-disabled])');
  await tap('.placement-target');
  await page.waitForSelector('.is-planned');
  await tap('#commit');
  await page.waitForFunction(()=>document.querySelector('#rounds').textContent.includes('2/4')&&!document.querySelector('#commit').disabled,null,{timeout:35000});
  assert.equal((await profile())[0],1);
  assert.deepEqual(errors,[]);
  console.log('PASS',engine,w,pal,'battle, reload, undo, menu events, companion, chapter, prologue, pack, creator, wardrobe, world and Two Gates.');
}catch(error){
  console.log('Errors',errors.slice(0,8),await page.evaluate(()=>[document.body.className,document.body.innerText.slice(0,300)]));
  await shot('fail');throw error;
}finally{await browser.close()}
