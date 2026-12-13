// Reproduce a full hand and an own-side foil KO on High Ground against Kazrith.
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const require=createRequire(import.meta.url);
const {chromium}=require('playwright');
require('../cards.js');
const url=new URL(process.argv[2]||'http://127.0.0.1:18854/');
assert(['127.0.0.1','localhost'].includes(url.hostname));
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--use-angle=metal','--enable-unsafe-swiftshader']});
try {
 for(const [width,height] of [[1182,684],[390,740],[320,568],[568,320],[844,390],[907,510],[1024,540],[768,1024],[1440,840]]){
  const touch=width<900,errors=[];
  const p=await browser.newPage({viewport:{width,height},hasTouch:touch,isMobile:touch,reducedMotion:'no-preference'});
  await p.route('**/*',r=>new URL(r.request().url()).origin===url.origin?r.continue():r.abort());
  p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)});
  p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
  const click=selector=>touch?p.locator(selector).first().tap():p.locator(selector).first().click();
  await p.addInitScript(deck=>{
   if(localStorage.getItem('journey-start'))return;
   localStorage.setItem('journey-start','1');
   const put=(key,o)=>localStorage.setItem('animyth.'+key+'.v1',JSON.stringify(o));
   for(const k of ['intro','cardLesson','packLesson','elementLesson','awakenLesson'])put(k,1);
   put('campaign',{ember:6});
   put('awakener',{name:[3,10],outfit:'dragonscale',realm:'grove',call:'guard',sigil:'star',companion:'mossum',portrait:'assets/awakener/ready/tan-curly-chestnut-grove-mossum.webp'});
   localStorage.setItem('animyth.collection.v3',JSON.stringify({starterOpened:6,deck,matches:48,wins:52,cards:Object.fromEntries(deck.map(id=>[id,{copies:1,finish:'foil'}])),bond:{forgepup:9}}));
   const pass={plays:[],wake:null,call:null};
   put('solo',{seed:2,id:'17777777-2',index:0,path:'ember-6',deck,gifts:[],call:'guard',realm:'grove',rounds:Array(4).fill(pass),plan:{plays:[{id:'forgepup',lane:1}],wake:null,call:null}});
  },['forgepup',...Animyth.starterDeck.slice(1)]);
  await p.goto(url.href,{waitUntil:'domcontentloaded'});
  await p.waitForSelector('.world-play');
  await click('.world-play');
  p.setDefaultTimeout(7500);await p.waitForSelector('.is-planned');

  await p.waitForFunction(()=>window.Animyth?.arena?.film);
  await p.waitForSelector('#arenaStage[data-live] .board-unit [data-side="0"] .forecast-flag.is-ko');
  await p.evaluate(()=>document.fonts.ready);
  const own=p.locator('.board-unit [data-side="0"] .forecast-flag.is-ko').first();
  assert.equal(await own.innerText(),'K.O.?');
  assert.equal(await p.locator('.hand .mini-card').count(),8);
  assert.match(await p.locator('.lane-trait summary').nth(1).textContent(),/High Ground/);
  const shot=async label=>{
   if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/hud-'+label+'-'+width+'.png'});
  };
  // The label normally ignores taps. Enable hit testing just for the clipping probe.
  for(const finish of ['standard','gold','premium','foil']){
   const visible=await own.evaluate((flag,finish)=>{
    const card=flag.closest('.mini-card');
    card.dataset.finish=finish;
    flag.style.pointerEvents='auto';
    const b=flag.getBoundingClientRect();
    const seen=[b.left+4,b.right-4].every(x=>[b.top+3,b.bottom-3].every(y=>flag.contains(document.elementFromPoint(x,y))));
    flag.style.removeProperty('pointer-events');
    return seen;
   },finish);
   assert(visible,width+' '+finish+' forecast clipped');
  }
  await shot('ko');
  for(const lane of [1,0,2]){
   const summary=p.locator('.lane-trait summary').nth(lane);
   if(touch)await summary.tap();
   else if(lane===2)await summary.press('Enter');
   else await summary.click();
   const tip=p.locator('.lane-trait[open] .trait-description');
   await tip.waitFor({state:'visible'});
   await p.waitForFunction(()=>document.querySelector('.lane-trait[open] .trait-description')?.style.transform);
   const audit=await tip.evaluate(el=>{
    const b=el.getBoundingClientRect(),hud=el.closest('.lane-hud').getBoundingClientRect();
    for(const x of [b.left+8,b.right-8,b.left+b.width/2])for(const y of [b.top+6,b.bottom-6,b.top+b.height/2])
      if(!el.contains(document.elementFromPoint(x,y)))return 'rule covered at '+x+','+y;
    if(b.bottom>hud.top||b.left<7||b.right>document.querySelector('#arenaStage').getBoundingClientRect().right-7)return 'outside board';
    const flag=document.querySelector('.board-unit [data-side="0"] .forecast-flag').getBoundingClientRect();
    return b.left<flag.right&&b.right>flag.left&&b.top<flag.bottom&&b.bottom>flag.top?'KO covered':'OK';
   });
   if(lane===1)await shot('rule');
   assert.equal(audit,'OK',width+' lane '+lane+' '+audit);
   if(lane===0){
    // On a short phone the left tooltip can reach the left edge. Dismiss on the opposite side.
    const stage=await p.locator('#arenaStage').boundingBox();
    const point=[stage.x+stage.width-12,Math.floor(height/2)];
    if(touch)await p.touchscreen.tap(...point);
    else await p.mouse.click(...point);
   }else await p.keyboard.press('Escape');
   await tip.waitFor({state:'hidden'});
  }
  // Spend four energy on three fronts. All three rear targets must fit together.
  await click('#clear');
  await shot('pass');
  // On all three open bridges the line must reach the target behind the
  // nameplates, and hovering a front label must leave enemy stats readable.
  await click('#hand button[data-card="pipple"]');
  await p.waitForSelector('.placement-target');
  if(!touch)await p.locator('.placement-target[data-lane="1"]').hover();
  await p.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done))));
  const fronts=await p.evaluate(()=>{
    const z=selector=>Number(getComputedStyle(document.querySelector(selector)).zIndex);
    if(z('#placementTrails')>=z('#lanes'))throw Error('Trail above lane labels');
    if(matchMedia('(orientation:landscape) and (max-width:1024px) and (max-height:540px)').matches
      && document.querySelector('#placementTrails [data-available]')) throw Error('Crossing a side-hand target');
    return [...document.querySelectorAll('.placement-target')].map(button=>{
      const lane=button.closest('.lane');
      const label=button.querySelector('.placement-label').getBoundingClientRect();
      const enemy=lane.querySelector('[data-anchor^="seat-1-"]')?.getBoundingClientRect();
      return {inside:label.left>=0 && label.right<=innerWidth,clear:!enemy||enemy.bottom<=label.top};
    });
  });
  assert.equal(fronts.length,3);
  assert(fronts.every(t=>t.inside&&t.clear),width+' front placement '+JSON.stringify(fronts));
  await shot('front');
  for(const [lane,id] of ['pipple','askefroe','skifer'].entries()){
   if(lane)await click('#hand button[data-card="'+id+'"]');
   await click('.placement-target[data-lane="'+lane+'"]');
  }
  await click('#hand button[data-card="rillik"]');
  await p.waitForSelector('.rear-slot .placement-target');
  const targets=await p.locator('.rear-slot .placement-target').evaluateAll(nodes=>nodes.map(el=>{
   const box=el.getBoundingClientRect(), lane=el.closest('.lane');
   const front=lane.querySelector('[data-anchor^="seat-0-"]').getBoundingClientRect();
   const plate=lane.querySelector('.lane-hud').getBoundingClientRect();
   return {left:box.left,right:box.right,height:box.height,above:box.top-front.bottom,below:plate.top-box.bottom};
  }));
  assert.equal(targets.length,3);
  for(const [i,t] of targets.entries()){
   assert(t.height>=44 && t.above>=0 && t.below>=0 && (!i || t.left>targets[i-1].right),width+' '+JSON.stringify(targets));
  }
  await shot('rear');
  assert.deepEqual(errors,[]);
  console.log(width,'passed');
  await p.close();
 }
}finally{await browser.close()}
