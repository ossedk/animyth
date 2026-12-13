// Exercise mobile album navigation with a disposable browser profile.
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright');
const url=new URL(process.argv[2]||'http://127.0.0.1:8080/');
assert(['localhost','127.0.0.1'].includes(url.hostname));
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--enable-unsafe-swiftshader']});
const errors=[];
try {
  const page=await browser.newPage({viewport:{width:402,height:714},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
  page.setDefaultTimeout(7500);
  page.on('pageerror',err=>errors.push(err.message));
  await page.route('**/*',r=>new URL(r.request().url()).origin===url.origin?r.continue():r.abort());
  await page.addInitScript(()=>{
    localStorage.setItem('animyth.intro.v1','1');
    localStorage.setItem('animyth.awakener.v1',JSON.stringify({name:[3,10],outfit:'dragonscale',realm:'grove',call:'twin',sigil:'star',companion:'mossum',portrait:'assets/awakener/ready/tan-curly-chestnut-grove-mossum.webp'}));
    localStorage.setItem('animyth.collection.v3',JSON.stringify({starterOpened:6,matches:32,wins:52,packs:2}));
  });
  const click=selector=>page.locator(selector).tap();
  const shot=async label=>{
    if(!process.env.SHOTS)return;
    await page.waitForTimeout(300);
    await page.screenshot({path:process.env.SHOTS+'/'+label+'.jpg',quality:94});
  };
  await page.goto(url.href,{waitUntil:'domcontentloaded'});
  await page.waitForSelector('.world-dock');
  await page.evaluate(()=>{
    const cards=Object.fromEntries(Object.keys(Animyth.cards).filter(id=>id!=='tuffel').map(id=>[id,{copies:1,finish:'standard'}]));
    localStorage.setItem('animyth.collection.v3',JSON.stringify({...Animyth.collection.read(),cards,deck:Object.keys(cards).filter(x=>x!=='forgepup').slice(0,12)}));
    Animyth.world.refresh();
  });
  await click('.journey-toggle');
  const dialog=page.locator('#archiveDialog');
  const cdp=await page.context().newCDPSession(page);
  async function swipe(dx,dy=0) {
    const box=await page.locator('#archiveInspect .atlas-figure').boundingBox();
    const x=box.x+box.width/2,y=box.y+box.height/2;
    const touch=(type,i)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x:x+dx*i/5,y:y+dy*i/5}]});
    await touch('touchStart',0);
    for(let i=1;i<=5;i++)await touch('touchMove',i);
    await touch('touchEnd',5);
    await page.waitForTimeout(90);
  }
  const current=()=>page.locator('#archiveGrid [aria-pressed=true][data-card]').getAttribute('data-card');
  for(const [width,height] of [[402,714],[320,568],[844,390],[768,1024]]) {
    await page.setViewportSize({width,height});
    await page.waitForTimeout(220);
    const frame=await page.locator('.world-hero-card').boundingBox();
    const panel=await page.locator('.world-journey').boundingBox();
    assert(frame.y>=panel.y && frame.y+frame.height<=panel.y+panel.height,'Profile card clipped at '+width);
    await shot('profile'+width);
    await page.evaluate(()=>Animyth.book.show('album'));
    await shot('album'+width);
    if(width>height){
      const grid=await page.locator('#archiveGrid').boundingBox();
      const card=await page.locator('#archiveGrid .atlas-tile').first().boundingBox();
      assert(card.height<=grid.height,'Landscape album row clipped');
      assert(await page.locator('#albumBar [data-filters]').isVisible());
    }
    const tile='#archiveGrid [data-card=forgepup]';
    await page.locator(tile).scrollIntoViewIfNeeded();
    const scroll=()=>page.locator('#archiveGrid').evaluate(g=>g.scrollTop);
    const top=await scroll();
    await click(tile);
    await shot('detail'+width);
    assert(await page.locator('#archiveDialog .close').isHidden());
    assert(await page.locator('#backToGrid').isVisible());
    assert.equal(await current(),'forgepup');
    await click('[data-legend-step="1"]');
    const next=await current();
    assert.notEqual(next,'forgepup');
    await click('[data-legend-step="-1"]');
    assert.equal(await current(),'forgepup');
    await swipe(-84);
    assert.equal(await current(),next);
    await swipe(84);
    assert.equal(await current(),'forgepup');
    await swipe(3,-68);
    assert.equal(await current(),'forgepup');
    await click('#backToGrid');
    assert(await dialog.isVisible());
    assert(Math.abs(await scroll()-top)<3,'Album scroll lost at '+width);
    await click('#archiveDialog .close');
    assert(await dialog.isHidden());
    console.log(width,'passed');
  }
  await page.setViewportSize({width:390,height:720});
  await page.evaluate(()=>Animyth.book.show('album'));
  await click('#archiveGrid [data-card=tuffel]');
  assert(await page.locator('#archiveInspect .atlas-figure-locked').isVisible());
  await click('[data-legend-step="1"]');
  assert.notEqual(await current(),'tuffel');
  await click('#backToGrid');
  await click('[data-filters]');
  await click('[data-album=ember]');
  await click('[data-album-owned]');
  const ids=await page.evaluate(()=>Animyth.book.albumIds());
  await click('#archiveGrid [data-card="'+ids.at(-1)+'"]');
  await page.keyboard.press('ArrowRight');
  assert.equal(await current(),ids[0]);
  await page.keyboard.press('Escape');
  assert(await dialog.isVisible());
  assert.deepEqual(await page.evaluate(()=>Animyth.book.albumIds()),ids);
  await click('#archiveGrid [data-card=forgepup]');
  await click('#archiveInspect [data-favorite]');
  assert.equal(await page.evaluate(()=>Animyth.collection.read().favorite),'forgepup');
  await click('#archiveInspect [data-edit-deck]');
  assert(await page.locator('#deckView').isVisible());
  // A hold should be safe even on a card that a normal tap removes from the deck.
  const deck=()=>page.evaluate(()=>Animyth.collection.read().deck);
  const before=await deck();
  const tip=page.locator('.deck-ability');
  for(const id of ['ombi','bulo','askefroe']){
    const tile=page.locator('.deck-tile[data-drag="'+id+'"]');
    await tile.scrollIntoViewIfNeeded();
    const box=await tile.boundingBox();
    await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:box.x+box.width/2,y:box.y+box.height/2}]});
    await page.waitForTimeout(550);
    await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
    const ability=await page.evaluate(id=>Animyth.ui.cardText(id).ability,id);
    if(ability){
      const text=await tip.textContent();
      for(const field of [ability.name,ability.timing,ability.text])assert(text.includes(field));
      const rect=await tip.boundingBox();
      assert(rect.x>=0 && rect.x+rect.width<=390 && rect.y>=0 && rect.y+rect.height<=720);
      await tip.tap();
    }
    assert(await tip.isHidden());
    assert.deepEqual(await deck(),before);
  }
  assert.deepEqual(errors,[]);
  console.log('Filtered wrapping, keyboard, favourite and deck ability previews passed');
}finally{await browser.close()}
