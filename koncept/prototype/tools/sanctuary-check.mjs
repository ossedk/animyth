import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright');
const url=new URL(process.argv[2]||'http://127.0.0.1:8080/');
assert(['localhost','127.0.0.1'].includes(url.hostname));
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--enable-unsafe-swiftshader']});
const errors=[];
try {
 for(const [width,height] of [[390,720],[1366,768],[320,568],[844,390]]){
  const touch=width<1000;
  const p=await browser.newPage({viewport:{width,height},isMobile:touch,hasTouch:touch,reducedMotion:width===320?'reduce':'no-preference'});
  p.setDefaultTimeout(5800);
  p.on('pageerror',err=>errors.push(err.message));
  p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
  await p.route('**/*',r=>new URL(r.request().url()).origin===url.origin?r.continue():r.abort());
  await p.addInitScript(()=>{
    localStorage.setItem('animyth.intro.v1','1');
    localStorage.setItem('animyth.collection.v3',JSON.stringify({starterOpened:6,matches:32,wins:28,packs:2}));
    localStorage.setItem('animyth.campaign.v1',JSON.stringify({ember:7,grove:7,lumen:3}));
    localStorage.setItem('animyth.awakener.v1',JSON.stringify({name:[3,10],outfit:'dragonscale',realm:'grove',call:'twin',sigil:'star',companion:'mossum',artifact:{shape:'dragon',material:'gold',realm:'grove',name:[1,2]},portrait:'assets/awakener/ready/tan-curly-chestnut-grove-mossum.webp'}));
  });
  const click=s=>touch?p.locator(s).tap():p.locator(s).click();
  const hero=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('animyth.awakener.v1')));
  const snap=async label=>{if(process.env.SHOTS){await p.waitForTimeout(700);await p.screenshot({path:process.env.SHOTS+'/'+width+label+'.jpg',quality:88})}};
  await p.goto(url.href,{waitUntil:'domcontentloaded'});
  await p.waitForSelector('.world-story');
  await p.evaluate(()=>Animyth.awakener.show());
  await p.waitForSelector('.san-art');
  assert(await p.locator('.san-grid .mantle').evaluateAll(all=>all.length===10 && all.every(el=>el.clientWidth>=40)));
  await snap('san');
  await click('[data-awaken]');
  await p.waitForSelector('.sanctuary[data-risen] .san-art img[src*="-o-dragonscale.webp"]',{state:'attached'});
  assert(await p.evaluate(()=>Animyth.awakener.showing().portrait === Animyth.awakener.get().portrait &&
    Animyth.awakener.awakened().portrait === Animyth.awakener.get().portrait));
  await snap('risen');
  if (!touch) {
    await p.waitForSelector('.world-hero[data-awake] img[src*="dragonscale"]',{state:'attached'});
    await click('.san-close');
    await p.evaluate(()=>Animyth.awakener.show());
    await p.waitForSelector('.sanctuary[data-risen] .san-art img[src*="dragonscale"]',{state:'attached'});
  }
  await click('[data-awaken]');
  const before=await hero();
  await click('[data-outfit=starborn]');
  await p.waitForSelector('.san-art img[src*="starborn"]',{state:'attached'});
  await snap('star');
  assert.equal(await p.locator('[data-equip]').count(),0);
  await click('[data-revert]');
  await click('[data-outfit=ember]');
  assert.deepEqual(await hero(),before);
  await click('[data-equip]');
  assert.equal((await hero()).outfit,'ember');
  await click('[data-awaken]');
  await p.waitForSelector('.sanctuary[data-risen] .san-art img[src*="-o-ember.webp"]',{state:'attached'});
  await click('[data-card-view]');
  await p.waitForSelector('.san-portrait .awk-card');
  await p.waitForSelector('.san-portrait .awk-card .artwork img[src*="-o-ember.webp"]',{state:'attached'});
  assert.equal((await hero()).outfit,'ember');
  await snap('card');
  await click('[data-card-view]');
  await click('[data-awaken]');
  await click('[data-outfit=grove]');
  await click('[data-equip]');
  await click('[data-awaken]');
  await p.waitForSelector('.san-art img[src$="-awake.webp"]',{state:'attached'});
  await click('[data-awaken]');
  await click('button[data-section=call]');
  await click('[data-call=twin]');
  await click('[data-try=twin]');
  await snap('call');
  await click('button[data-section=artifact]');
  await click('[data-turn]');
  assert.equal(await p.locator('[data-turn]').getAttribute('aria-pressed'),'true');
  await snap('relic');
  await click('button[data-section=gifts]');
  await click('.san-body .awk-relic[data-gift]:nth-child(2) >> nth=0');
  assert((await hero()).gifts.dawn);
  await snap('gifts');
  await click('.san-close');
  await p.close();
  console.log(width,'passed',errors);
 }
 assert.deepEqual(errors,[]);
}finally{await browser.close()}
