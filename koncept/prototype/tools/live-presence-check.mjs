// Run from prototype with the Playwright setup used by live-clock-check.mjs.
// The two browsers share a temporary game server. No traffic goes to production.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {mkdirSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {freshPage,launch,origin} from './isolated-game.mjs';
import {isolatedArena,mutePage} from './local-rival-test.mjs';
import '../cards.js';

const {webkit}=createRequire(import.meta.url)('playwright');
const output=resolve(process.argv[2] || '../../reports/Animyth-ai/live-presence');
mkdirSync(output,{recursive:true});
const arena=isolatedArena(), browsers=[];
const statusPath='/live/presence', base=origin+'/rival';

async function player(browser,mobile,server) {
  const replies=[];
  let fixture;
  const {page,errors}=await freshPage(browser,mobile?402:1440,mobile?714:850,{},!mobile,'',async p=>{
    await mutePage(p);
    await p.addInitScript(({deck,mobile})=>{
      localStorage.setItem('animyth.rival.base','/rival');
      localStorage.setItem('animyth.awakener.v1',JSON.stringify({name:mobile?[3,10]:[7,14],realm:'grove',
        call:'twin',sigil:'star',companion:'mossum',portrait:'assets/awakener/ready/tan-curly-chestnut-grove-mossum.webp'}));
      localStorage.setItem('animyth.collection.v3',JSON.stringify({starterOpened:6,deck,matches:48,wins:42,packs:0,
        cards:Object.fromEntries(deck.map(id=>[id,{copies:1,finish:'standard'}]))}));
    },{deck:Animyth.starterDeck,mobile});
    await p.route(base+'/**',async route=>{
      const request=route.request(), path=request.url().slice(base.length);
      if(path===statusPath && fixture) {
        replies.push(fixture.json);
        return route.fulfill(fixture);
      }
      const response=await fetch(server+path,{method:request.method(),headers:{
        authorization:request.headers().authorization??'', 'content-type':'application/json'},body:request.postData()});
      const json=await response.json();
      if(path===statusPath) replies.push(json);
      await route.fulfill({status:response.status,json});
    });
  });
  const hit=selector=>page.locator(selector).first()[mobile?'tap':'click']();
  const actions=page.locator('.rival-panel .arena-body[data-view=league] .arena-foot .rival-actions');
  const button=actions.locator('[data-live]');
  const label=button.locator('[data-live-presence]');
  const next=()=>page.waitForResponse(r=>r.url()===base+statusPath,{timeout:16000});
  const respond=json=>{fixture=json && {status:200,json};};
  async function open(sample) {
    respond(sample);
    if(!await page.locator('[data-rival]').first().isVisible()) await hit('.journey-toggle');
    const [response]=await Promise.all([next(),hit('[data-rival]')]);
    assert.equal(response.status(),200);
    await button.waitFor();
    await button.scrollIntoViewIfNeeded();
    const rules=page.locator('#liveMatchRules a');
    assert.match(await rules.innerText(),/match rules|terms/i);
    assert.match(await rules.getAttribute('href'),/terms/);
  }
  async function close() {
    await hit('.rival-panel [data-close]');
    await page.waitForSelector('.rival-panel[open]',{state:'detached'});
  }
  async function shot(state) {
    const name=browser.browserType().name()+'-'+page.viewportSize().width+'-'+state;
    await page.screenshot({path:join(output,name+'.jpg'),quality:90});
    console.log(name,await button.innerText());
  }
  async function checkActions() {
    const buttons=await actions.locator('button').evaluateAll(nodes=>nodes.map(node=>{
      const {top,right,bottom,left,width,height}=node.getBoundingClientRect();
      return {id:['live','room','find'].find(key=>node.hasAttribute('data-'+key)),
        primary:node.classList.contains('primary'),top,right,bottom,left,width,height,layoutHeight:node.offsetHeight};
    }));
    assert.deepEqual(buttons.map(b=>b.id),['live','room','find'],'Keyboard order must follow the visual order');
    assert.deepEqual(buttons.map(b=>b.primary),[true,false,false],'Only Live Match is primary');
    const [live,friend,deck]=buttons;
    assert(live.layoutHeight>=66,'Live Match must be at least 66px tall');
    for (const other of [friend,deck]) {
      assert(live.bottom<=other.top && other.height>0 && other.width>0,'Live Match must sit above both secondary buttons');
      assert(live.height>other.height && live.height*live.width>other.height*other.width,'Live Match must be the largest button');
    }
    if(mobile) assert(friend.right<=deck.left && Math.abs(friend.top-deck.top)<=1,'Play a friend must sit left of Rival deck');
    else assert(friend.bottom<=deck.top,'Play a friend must sit above Rival deck on desktop');
  }
  async function check(humans,state) {
    const {online,decks}=replies.at(-1);
    assert.equal(online,humans);
    const rotation=humans<50 && decks>0, count=rotation ? decks : humans;
    if(rotation) assert(Number.isInteger(decks) && decks<=100);
    const detail=rotation ? /decks in rotation/i : /players online/i;
    await label.filter({hasText:detail}).waitFor({timeout:3000});
    await label.locator('b').filter({hasText:new RegExp('^'+count+'$')}).waitFor({timeout:3000});
    assert.doesNotMatch(await label.innerText(),rotation ? /players online/i : /decks in rotation/i);
    await button.scrollIntoViewIfNeeded();
    const fits=await label.evaluate(el=>{
      const box=el.getBoundingClientRect(), door=el.closest('[data-live]').getBoundingClientRect();
      const rules=document.querySelector('#liveMatchRules').getBoundingClientRect();
      return el.scrollWidth<=el.clientWidth+1 && box.left>=door.left-1 && box.right<=door.right+1 && box.top>=door.top-1 && box.bottom<=door.bottom+1
        && door.left>=0 && door.top>=0 && door.right<=innerWidth+1 && door.bottom<=innerHeight+1
        && rules.top>=door.bottom-1 && Boolean(document.elementFromPoint(box.x+box.width/2,box.y+box.height/2)?.closest('[data-live]'));
    });
    await shot(state);
    await checkActions();
    assert(fits,'The count must fit inside the tappable button above the rules link');
  }
  return {page,errors,replies,open,close,button,label,shot,check,next,respond,
    fail:()=>{fixture={status:503,json:{error:'unavailable'}};}};
}

try {
  const {origin:server}=await arena.start();
  browsers.push(await webkit.launch());
  browsers.push(await launch());
  const [phone,desktop]=await Promise.all(browsers.map((browser,i)=>player(browser,i===0,server)));
  assert.deepEqual([...phone.replies,...desktop.replies],[]);
  await phone.open();
  assert(phone.replies[0].decks>=50);
  await phone.check(1,'alone');
  await desktop.open();
  // The phone saw the newcomer through a refresh, without reopening the panel.
  if(phone.replies.at(-1).online===1) await phone.next();
  await Promise.all([phone.check(2,'online'),desktop.check(2,'online')]);
  assert(phone.replies.length>=2);
  await phone.page.setViewportSize({width:320,height:568});
  await phone.check(2,'online');
  await phone.close();
  const stopped=phone.replies.length;
  await phone.page.waitForTimeout(9000);
  assert.equal(phone.replies.length,stopped);
  // Synthetic responses cover the switch on the smallest screen. They never
  // reach the arena, so the real desktop will also see the phone expire.
  await phone.open({online:49,decks:100});
  await phone.check(49,'threshold-49');
  for(const online of [50,101]) {
    phone.respond({online,decks:100});
    await phone.next();
    await phone.check(online,'threshold-'+online);
  }
  await phone.close();
  await phone.open({online:2,decks:0});
  await phone.check(2,'no-decks');
  await phone.close();
  await phone.open({online:1,decks:0});
  assert(await phone.label.isHidden());
  await phone.close();
  for(let i=0;i<4 && desktop.replies.at(-1).online!==1;i++) await desktop.next();
  await desktop.check(1,'expired');
  desktop.fail();
  const failed=await desktop.next();
  assert.equal(failed.status(),503);
  await desktop.label.waitFor({state:'hidden',timeout:3000});
  assert(await desktop.button.isEnabled());
  await desktop.shot('unavailable');
  assert.deepEqual([...phone.errors,...desktop.errors],[]);
  console.log('PASS deck count, shared refresh, mobile and desktop layout, 49/50/101 switch, expiry, closed panel and failed refresh');
} finally {
  await Promise.all(browsers.map(browser=>browser.close()));
  await arena.close();
}
