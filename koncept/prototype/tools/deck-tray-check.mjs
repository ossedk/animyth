// Run from prototype with node tools/deck-tray-check.mjs [screenshot directory].
// The game and saves are local to a muted, disposable browser context.
import assert from 'node:assert/strict';
import {mkdirSync} from 'node:fs';
import {createRequire} from 'node:module';
import {join,resolve} from 'node:path';
import {freshPage,launch} from './isolated-game.mjs';
import {mutePage} from './local-rival-test.mjs';

const {webkit}=createRequire(import.meta.url)('playwright');
const output=resolve(process.argv[2] || '../../reports/Animyth-ai/deck-tray/qa');
mkdirSync(output,{recursive:true});

async function checkFullscreen(browser) {
  const {page,errors}=await freshPage(browser,1440,900,{},false,'',mutePage);
  try {
    await page.evaluate(()=>document.addEventListener('keydown',()=>document.documentElement.requestFullscreen(),{once:true}));
    await page.keyboard.press('f');
    await page.waitForFunction(()=>!!document.fullscreenElement);
    await page.evaluate(()=>{
      const {starterDeck:deck,collection}=Animyth;
      const cards=Object.fromEntries(deck.map(id=>[id,{copies:1,finish:'premium'}]));
      localStorage.setItem('animyth.collection.v3',JSON.stringify({...collection.read(),cards,deck,slot:0,decks:[{cards:deck}]}));
      Animyth.book.show('deck');
      return document.fonts.ready;
    });
    for(const [width,height] of [[1440,900],[2880,1800],[1920,1080]]) {
      await page.setViewportSize({width,height});
      const frames=await page.evaluate(()=>{
        const dialog=document.querySelector('#archiveDialog'), grid=document.querySelector('#deckGrid');
        const effects=dialog.getAnimations({subtree:true}).filter(a=>['finish-turn','aura-breathe'].includes(a.animationName));
        if(!effects.some(a=>a.animationName==='finish-turn'))throw Error('Missing animated premium cards');
        for(const a of effects)a.pause();
        // Sample the rotating foil at its narrowest and widest, plus the glow at peak scale.
        return [0,1125,2100,2250].map(ms=>{
          for(const a of effects)a.currentTime=ms;
          return [dialog.scrollWidth-dialog.clientWidth,dialog.scrollHeight-dialog.clientHeight,
            grid.scrollWidth-grid.clientWidth,grid.clientWidth,grid.scrollHeight];
        });
      });
      for(const frame of frames)assert.deepEqual(frame,[0,0,0,...frames[0].slice(3)],width+'px animated deck overflow');
    }
    // Removing the Owned filter should add vertical scrolling without resizing the cards.
    const grid=page.locator('#deckGrid');
    const before=await grid.evaluate(el=>[el.clientWidth,el.scrollHeight>el.clientHeight]);
    await page.locator('#deckView [data-filter=owned]').click();
    assert.equal(before[1],false);
    assert.deepEqual(await grid.evaluate(el=>[el.clientWidth,el.scrollHeight>el.clientHeight]),[before[0],true]);
    await grid.locator('.deck-tile').last().scrollIntoViewIfNeeded();
    assert(await grid.evaluate(el=>el.scrollTop>0));
    assert.deepEqual(errors,[]);
    console.log(browser.browserType().name(),'fullscreen deck passed');
  } finally { await page.context().close(); }
}

async function check(browser,width,height) {
  const engine=browser.browserType().name(), name=engine+'-'+width, mobile=width<500;
  const {page,errors}=await freshPage(browser,width,height,{},true,'',mutePage);
  const hit=locator=>mobile ? locator.tap() : locator.click();
  const tray=page.locator('#deckTray');
  const buttons=tray.locator('.tray-card[data-deck-card]');
  const card=id=>tray.locator('.tray-card[data-deck-card="'+id+'"]');
  const pool=id=>page.locator('#deckGrid .deck-add[data-deck-card="'+id+'"]');
  const undo=tray.locator('[data-deck=undo]');
  const shot=state=>page.screenshot({path:join(output,name+'-'+state+'.png')});

  try {
    // Work in slot two so an edit accidentally applied to the first slot is detectable.
    const original=await page.evaluate(()=>{
      const {starterDeck:deck,collection}=Animyth;
      const cards=Object.fromEntries([...deck,'forgepup','pyrrit'].map(id=>[id,{copies:1,finish:'standard'}]));
      localStorage.setItem('animyth.collection.v3',JSON.stringify({...collection.read(),cards,deck,slot:1,lastDeck:deck,
        decks:[{cards:['forgepup']},{name:'My legends',cards:deck},{cards:[]}]}));
      Animyth.book.show('album');
      return deck;
    });
    await hit(page.locator('#archiveDialog [data-book=deck]'));
    assert(await tray.isVisible(),name+' selected deck should start open');
    await page.evaluate(()=>document.fonts.ready);

    async function verify(deck) {
      const state=await page.evaluate(()=>{
        const saved=JSON.parse(localStorage.getItem('animyth.collection.v3'));
        return {current:Animyth.collection.read().deck,playing:Animyth.collection.deck(),
          saved:saved.deck,slot:saved.slot,slots:saved.decks.map(d=>d.cards)};
      });
      assert.deepEqual(state,{current:deck,playing:deck.length===12?deck:original,
        saved:deck,slot:1,slots:[['forgepup'],deck,[]]},name+' deck and playable fallback');
      assert(await tray.isVisible(),name+' tray closed after edit');
      assert.equal((await tray.locator('.tray-tools strong').innerText()).trim(),deck.length+'/12');
      const shown=await buttons.evaluateAll(nodes=>nodes.map(el=>el.dataset.deckCard));
      assert.deepEqual(shown.sort(),[...deck].sort(),name+' displayed cards');
      assert.equal(await tray.locator('.tray-card.empty').count(),12-deck.length);
    }

    await verify(original);
    await shot('full');
    const chosen=card('cindrel');
    assert.match(await chosen.getAttribute('aria-label'),/remove.*cindrel/i);
    if(mobile && engine==='chromium') {
      // Real touch release includes the synthetic click that must be swallowed after a hold.
      const session=await page.context().newCDPSession(page);
      await chosen.scrollIntoViewIfNeeded();
      const box=await chosen.boundingBox(), point={x:box.x+box.width/2,y:box.y+box.height/2};
      await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point]});
      const tip=page.locator('.deck-ability.touch');
      await tip.waitFor({timeout:3000});
      await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
      assert.match(await tip.innerText(),/cinder spit/i);
      await shot('hold');
      await verify(original);
    }
    const remaining=original.filter(id=>id!=='cindrel');
    await chosen.scrollIntoViewIfNeeded();
    const spot=await chosen.boundingBox();
    await hit(chosen);
    // A second tap on the same spot must not remove the next card in the row.
    if(mobile)await page.touchscreen.tap(spot.x+spot.width/2,spot.y+spot.height/2);
    await verify(remaining);
    assert.match(await tray.locator('.tray-tools').innerText(),/cindrel removed/i);
    assert.equal(await pool('cindrel').getAttribute('aria-pressed'),'false');
    await shot('removed');
    assert(await undo.isVisible(),name+' Undo missing');
    assert(await undo.evaluate(el=>{
      const r=el.getBoundingClientRect();
      return r.left>=0 && r.right<=innerWidth && r.top>=0 && r.bottom<=innerHeight &&
        el.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2));
    }),name+' Undo must be reachable without scrolling');
    await hit(undo);
    await verify(original);
    assert.equal(await pool('cindrel').getAttribute('aria-pressed'),'true');

    // Use a non-final save position to distinguish replacement from appending.
    const id='rillik';
    const slots=()=>tray.locator('.tray-card').evaluateAll(nodes=>nodes.map(el=>el.dataset.deckCard??null));
    const positions=await slots();
    if(mobile)await hit(card(id));
    else await card(id).press('Enter');
    const edited=original.filter(other=>other!==id);
    await verify(edited);
    assert.deepEqual(await slots(),positions.map(other=>other===id?null:other));
    await hit(pool('forgepup'));
    await verify(original.map(other=>other===id?'forgepup':other));
    assert.deepEqual(await slots(),positions.map(other=>other===id?'forgepup':other));
    assert.equal(await pool('forgepup').getAttribute('aria-pressed'),'true');
    await hit(undo);
    await verify(original);
    assert.equal(await pool('forgepup').getAttribute('aria-pressed'),'false');

    // The part of the minus badge beyond the card border is also a target.
    await chosen.scrollIntoViewIfNeeded();
    const badge=await chosen.boundingBox();
    const x=badge.x+badge.width-5,y=badge.y-1;
    if(mobile)await page.touchscreen.tap(x,y);
    else await page.mouse.click(x,y);
    await verify(remaining);
    // An edit elsewhere while the builder is closed must invalidate the old Undo.
    await page.evaluate(()=>{
      Animyth.book.show('album');
      Animyth.collection.toggleDeck('pyrrit');
      Animyth.book.show('deck');
    });
    await verify([...remaining,'pyrrit']);
    assert.equal(await undo.count(),0);
    assert.deepEqual(errors,[]);
    console.log(name,'passed');
  } catch(error) {
    await shot('failure').catch(()=>{});
    throw error;
  } finally { await page.context().close(); }
}

for(const [start,sizes] of [[launch,[[1440,850],[402,714]]],[()=>webkit.launch(),[[402,714],[320,568]]]]) {
  const browser=await start();
  try {
    await checkFullscreen(browser);
    for(const [width,height] of sizes)await check(browser,width,height);
  }
  finally { await browser.close(); }
}
