// One real 40-second public round between two muted browsers on an isolated local server.
// Run from prototype using the same Playwright installation as live-queue-check.mjs.
import {strict as assert} from 'node:assert';
import {createRequire} from 'node:module';
import {mkdirSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {freshPage,launch,origin} from './isolated-game.mjs';
import {isolatedArena} from './local-rival-test.mjs';
import '../cards.js';

const {webkit}=createRequire(import.meta.url)('playwright');
const output=resolve(process.argv[2] || '../../reports/Animyth-ai/live-clock');
mkdirSync(output,{recursive:true});
const arena=isolatedArena(), browsers=[];
// Either player can place one card and still afford another regardless of the shuffle.
const deck=Animyth.playable.filter(id=>Animyth.cards[id].cost===1).slice(0,12);
const playable='#hand button:not(.insufficient):not([aria-disabled=true])';

async function player(browser,mobile,server) {
  const submitted=[];
  const {page,errors}=await freshPage(browser,mobile?402:1440,mobile?714:850,{},!mobile,'',async p=>{
    await p.addInitScript(({deck,mobile})=>{
      localStorage.setItem('animyth.rival.base','/rival');
      localStorage.setItem('animyth.awakener.v1',JSON.stringify({name:mobile?[3,10]:[7,14],realm:'grove',
        call:'twin',sigil:'star',companion:'mossum',portrait:'assets/awakener/ready/tan-curly-chestnut-grove-mossum.webp'}));
      localStorage.setItem('animyth.collection.v3',JSON.stringify({starterOpened:6,deck,matches:48,wins:42,packs:0,
        cards:Object.fromEntries(deck.map(id=>[id,{copies:1,finish:'standard'}]))}));
    },{deck,mobile});
    await p.route(origin+'/rival/**',async route=>{
      const request=route.request(), path=request.url().slice((origin+'/rival').length);
      const response=await fetch(server+path,{method:'POST',headers:{authorization:request.headers().authorization??'',
        'content-type':'application/json'},body:request.postData()});
      if(path==='/live/plan') submitted.push({status:response.status,plays:request.postDataJSON().plan.plays});
      await route.fulfill({status:response.status,json:await response.json()});
    });
  },{clockProbe:true});
  const hit=selector=>page.locator(selector).first()[mobile?'tap':'click']();
  if(!await page.locator('[data-rival]').first().isVisible()) await hit('.journey-toggle');
  await hit('[data-rival]');
  await page.waitForSelector('[data-live]');
  // Only count an actual start of the decoded short recording on a running
  // context. A request to play a sound is not evidence that it played.
  await page.evaluate(()=>{
    const start=AudioBufferSourceNode.prototype.start;
    window.clockTicks=[];
    window.clockLevels=[];
    AudioBufferSourceNode.prototype.start=function(...args){
      start.apply(this,args);
      if(Math.abs(this.buffer?.duration-.24325)>.001 || !this.buffer) return;
      const mine=Animyth.live.session();
      window.clockTicks.push({seconds:Number(document.querySelector('#liveHud .live-ring b').textContent),round:mine?.have,
        active:Boolean(this.context.state==='running' && mine && !mine.sent && !mine.locked[0] && !mine.showing && !mine.over)});
      const beat={time:performance.now(),rate:this.playbackRate.value};
      window.clockLevels.push(beat);
      setTimeout(()=>{
        const values=new Float32Array(clockMeter.fftSize);
        clockMeter.getFloatTimeDomainData(values);
        beat.peak=values.reduce((p,x)=>Math.max(p,Math.abs(x)),0);
      },125);
    };
  });
  const ticks=()=>page.evaluate(()=>window.clockTicks);
  const state=key=>page.waitForSelector('#liveHud[data-state="'+key+'"]');
  async function check(key) {
    await state(key);
    const info=await page.evaluate(()=>{
      const hud=document.querySelector('#liveHud'), button=document.querySelector('#commit');
      const box=hud.getBoundingClientRect();
      const overlaps=[...document.querySelectorAll('.scoreboard,#rounds,#placeRule,#hand,#commit')].filter(el=>{
        const rect=el.getBoundingClientRect();
        return rect.width && rect.height && rect.right>box.left && rect.left<box.right &&
          rect.bottom>box.top && rect.top<box.bottom;
      }).map(el=>el.id||el.className);
      return {time:Number(hud.querySelector('.live-ring b').textContent),warning:button.dataset.liveTime,
        fits:box.left>=0 && box.right<=innerWidth && box.top>=0 && box.bottom<=innerHeight,overlaps};
    });
    const round=await page.evaluate(()=>Animyth.live.session().have);
    const label=browser.browserType().name()+'-'+page.viewportSize().width+'-'+key+'-'+round;
    await page.screenshot({path:join(output,label+'.jpg'),quality:90});
    console.log(label,info);
    assert(info.fits && !info.overlaps.length,label);
    assert.equal(info.warning,['late','urgent'].includes(key)?key:undefined,label);
    if(key==='choosing') assert(info.time>10 && info.time<=40,label);
    if(key==='late') assert(info.time>5 && info.time<=10,label);
    if(key==='urgent') assert(info.time>0 && info.time<=5,label);
  }
  return {page,hit,errors,check,submitted,ticks};
}

try {
  const {origin:server}=await arena.start();
  browsers.push(await webkit.launch());
  browsers.push(await launch());
  const players=await Promise.all(browsers.map((browser,i)=>player(browser,i===0,server)));
  const [phone,desktop]=players;
  await Promise.all(players.map(async p=>{
    await p.hit('[data-live]');
    await p.page.waitForFunction(()=>window.clockMeter?.context.state==='running',null,{timeout:3500});
    await p.page.waitForSelector('#liveHud[data-state="choosing"]');
    p.placed=await p.page.locator(playable).first().getAttribute('data-card');
    await p.hit(playable);
    await p.hit('.placement-target[data-lane="1"]');
    await p.page.waitForSelector('.is-planned');
    await p.check('choosing');
    assert.deepEqual(await p.ticks(),[]);
  }));
  const matches=await Promise.all(players.map(p=>p.page.evaluate(()=>Animyth.live.session().match)));
  assert(matches[0] && matches[0]===matches[1]);
  await Promise.all(players.map(p=>p.check('late')));
  // A selected card with no lane disables Play. Expiry must still submit the earlier placement.
  const [early,late] = process.argv.includes('--phone-expiry') ? [desktop,phone] : [phone,desktop];
  await late.hit(playable);
  const pending=await late.page.locator('#hand [aria-pressed=true]').getAttribute('data-card');
  assert.notEqual(pending,late.placed);
  assert(await late.page.isDisabled('#commit'));
  for(const [width,height] of [[320,568],[844,390],[402,714]]) {
    await phone.page.setViewportSize({width,height});
    await phone.page.waitForTimeout(300);
    if(width!==402) await phone.check('late');
  }
  await Promise.all(players.map(p=>p.check('urgent')));
  await early.hit('#commit');
  await early.check('locked');
  const countdown=Array.from({length:10},(_,i)=>({seconds:10-i,round:1,active:true}));
  const atLock=await early.ticks();
  assert(atLock.length>=6,'Five-second warning before locking');
  assert.deepEqual(atLock,countdown.slice(0,atLock.length),'One cue per second before locking');
  assert.equal(late.submitted.length,0);
  await Promise.all(players.map(async p=>{
    await p.page.waitForFunction(()=>Animyth.live.session()?.have===2 && !Animyth.live.session().showing);
    await p.check('choosing');
    assert.deepEqual(p.submitted,[{status:200,plays:[{id:p.placed,lane:1}]}]);
    assert.deepEqual(p.errors,[]);
  }));
  assert.deepEqual(await early.ticks(),atLock,'No cues after locking or at the round change');
  assert.deepEqual(await late.ticks(),countdown,'One cue per second from ten to one, then silence');
  for (const p of players) {
    const levels=await p.page.evaluate(()=>window.clockLevels);
    console.log('Clock signal before mute',levels);
    for (const [i,beat] of levels.entries()) {
      if(i) {
        assert(beat.rate>levels[i-1].rate);
        assert(Math.abs(beat.time-levels[i-1].time-1000)<350);
      }
      if(p===late || i<levels.length-1) assert(beat.peak>.025 && beat.peak<1);
    }
    if(p===late) assert(levels.at(-1).peak>levels[0].peak);
  }
  assert.equal(await late.page.locator('#hand [data-card="'+pending+'"]').count(),1);
  console.log('PASS warning stages, countdown cues, rotation, lock, timeout with an unplaced selection and fresh round');
} finally {
  await Promise.all(browsers.map(browser=>browser.close()));
  await arena.close();
}
