// Test the world shortcuts with a disposable local collection, never a live account.
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright');
const url=new URL(process.argv[2]||'http://127.0.0.1:18854/');
assert(['localhost','127.0.0.1'].includes(url.hostname));
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--enable-unsafe-swiftshader']});
try {
 for(const [width,height] of [[1440,900],[390,740],[320,568],[844,390]]){
  const touch=width<900;
  const page=await browser.newPage({viewport:{width,height},isMobile:touch,hasTouch:touch,reducedMotion:'reduce'});
  page.setDefaultTimeout(7500);
  const errors=[];
  page.on('pageerror',err=>errors.push(err.message));
  page.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
  await page.route('**/*',r=>new URL(r.request().url()).origin===url.origin?r.continue():r.abort());
  await page.addInitScript(()=>{
    for(const key of ['intro','cardLesson','packLesson'])localStorage.setItem('animyth.'+key+'.v1','1');
    localStorage.setItem('animyth.campaign.v1',JSON.stringify({ember:7,grove:7,bastion:7,lumen:7,veil:7,tide:7,ended:true,place:'grove'}));
    localStorage.setItem('animyth.collection.v3',JSON.stringify({starterOpened:6,matches:32,wins:52,packs:2}));
    localStorage.setItem('animyth.awakener.v1',JSON.stringify({name:[3,10],outfit:'dragonscale',realm:'grove',call:'twin',sigil:'star',companion:'mossum',portrait:'assets/awakener/ready/tan-curly-chestnut-grove-mossum.webp'}));
  });
  const click=selector=>touch?page.locator(selector).tap():page.locator(selector).click();
  const legends='[data-journey-tile=legends]', packs='[data-journey-tile=packs]';
  const remaining=()=>page.evaluate(()=>Animyth.collection.waiting());
  await page.goto(url.href,{waitUntil:'domcontentloaded'});
  await page.waitForSelector('.world-dock',{state:'attached'});
  if(!await page.locator(legends).isVisible())await click('.journey-toggle');
  await page.waitForSelector(packs);
  await page.evaluate(()=>document.fonts.ready);
  const haven=await page.locator('.ch-haven').boundingBox();
  const hint=await page.locator('.world-hint').boundingBox();
  const panel=await page.locator('.world-journey').boundingBox();
  const play=await page.locator('.world-play').boundingBox();
  if(!touch)assert(hint && hint.y+hint.height+6<=haven.y,'Globe hint is covered');
  if(panel.x+panel.width>haven.x)assert(panel.y+panel.height+6<=haven.y,'Journey covers Haven');
  assert(haven.y+haven.height+4<=play.y && play.y+play.height<=height);
  await click('.ch-haven');
  await page.waitForSelector('.ch-book [data-scene=ending]');
  await click('.ch-book [data-close]');
  if(process.env.SHOTS)await page.screenshot({path:process.env.SHOTS+'/shortcuts-'+width+'.png'});
  for(const key of [legends,packs]){
    const rect=await page.locator(key).boundingBox();
    assert(rect.width>=44&&rect.height>=44);
    assert(await page.locator(key).evaluate(btn=>btn.scrollWidth<=btn.clientWidth+1),'Content overflow '+width);
  }
  await click(legends+' b');
  await page.waitForSelector('#archiveDialog[open][data-view=album]');
  await click('#archiveDialog .close');
  await page.locator(legends).focus();
  await page.keyboard.press('Tab');
  assert(await page.locator(packs).evaluate(el=>el===document.activeElement));
  await page.keyboard.press('Enter');
  await page.waitForSelector('#unboxDialog[open][data-phase=sealed]');
  assert.equal(await remaining(),2);
  await click('#unboxActions [data-unbox=close]');
  await page.waitForSelector('#unboxDialog',{state:'hidden'});
  await page.waitForFunction(()=>document.activeElement?.dataset.journeyTile==='packs');
  for(const left of [1,0]){
    await click(packs+' .icon');
    await page.waitForSelector('#unboxDialog[open][data-phase=sealed]');
    assert.equal(await remaining(),left+1);
    await click('#unboxActions [data-unbox=open]');
    await click('#unboxActions [data-unbox=all]');
    await click('#unboxDialog[data-phase=revealed] [data-unbox=close]');
    await page.waitForFunction(count=>{
      const tile=document.querySelector('[data-journey-tile=packs]');
      return count?tile.querySelector('b')?.textContent===String(count):tile.textContent.includes('Next pack');
    },left);
    assert.equal(await remaining(),left);
    if(await page.locator('.awk-got[open]').count())await click('.awk-got [data-close]');
  }
  if(touch)await click(packs);
  else await page.locator(packs).press('Space');
  if(process.env.SHOTS){
    await page.waitForTimeout(250);
    await page.screenshot({path:process.env.SHOTS+'/guide-'+width+'.png'});
  }
  await page.waitForSelector('#archiveDialog[open][data-view=guide] #guide-packs:not([hidden])');
  assert.deepEqual(errors,[]);
  console.log(width,'passed');
  await page.close();
 }
} finally {await browser.close()}
