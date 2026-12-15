// Local, muted checks. Only the intercepted copy has setup and inspection hooks.
import { launch,freshPage,origin } from './isolated-game.mjs';
import { strict as assert } from 'node:assert';
import { readFileSync,mkdirSync } from 'node:fs';
import {createRequire} from 'node:module';
import {resolve} from 'node:path';
const motion=process.env.BRIDGE_MOTION==='1';
const {webkit}=createRequire(import.meta.url)('playwright');
const source=readFileSync(new URL('../app.js',import.meta.url),'utf8').replace('Animyth.ui = {',`Animyth.ui = {
  enterChamber,
  snapshot:()=>structuredClone({plans,selected,state}),
  setup(type) {
    step=null; activeSolo=false; selected=null; plans=[]; wake=null; call=null; callPick=false; undo=[]; hush();
    state=battle.createMatch(0,{bridges:true,traits:[],random:()=>.91});
    state.round=5;
    const me=state.sides[0], foe=state.sides[1];
    const put=(id,lane,hp=cards[id].life)=>{
      me.hand=[id]; me.energy=7;
      const unit=battle.preview(state,0,[{id,lane}]).sides[0].board[lane].at(-1);
      delete unit.planned; unit.life=hp; me.board[lane].push(unit);
    };
    if(type==='rescue') {
      put('aegisaur',0); put('harbrook',0); put('pebblo',1,1);
      me.hand=['swashle']; foe.hand=['slagmaw'];
    } else {
      me.hand=['pyrrit','cindrel','mirrow']; foe.hand=['revling','skifer','mossum'];
    }
    if(type==='spy') {me.peek='mossum'; me.seen=true; me.discount='mirrow';}
    for(const seat of state.sides) {seat.energy=7; seat.deck=['halowl','zipzap'];}
    battle.refresh(state);
    battle.chooseBot=()=>({plays:foe.hand.slice(0,type==='rescue'?1:3).map((id,i)=>({id,lane:type==='rescue'?1:i})),wake:null});
    render();
  },
`);
const out=resolve(process.env.BRIDGE_CHECK ?? '../../reports/Animyth-bridges');
mkdirSync(out,{recursive:true});
for (const engine of (process.env.BRIDGE_ENGINE || 'chromium,webkit').split(',')) {
 const browser=engine==='webkit'?await webkit.launch():await launch();
 try {
  for (const [w,h] of (motion ? [[402,714],[1440,850]] : engine==='webkit'?[[390,740],[320,568]]:[[402,714],[1440,850],[320,568],[844,390]])) {
   const {page,errors}=await freshPage(browser,w,h,{ember:6},!motion,'',p=>p.route(origin+'/app.js?*',r=>r.fulfill({contentType:'text/javascript',body:source})));
   page.setDefaultTimeout(4800);
   const get=()=>page.evaluate(()=>Animyth.ui.snapshot());
   const setup=type=>page.evaluate(t=>Animyth.ui.setup(t),type);
   const capture=name=>page.screenshot({path:out+'/'+engine+'-'+w+'-'+name+'.png'});
   const touch=async sel=>{
     const node=page.locator(sel).first();
     if (w<500) await node.tap(); else await node.click();
   };
   const play=async(id,lane)=>{
     await touch('#hand button[data-card="'+id+'"]');
     assert.equal((await get()).selected,id);
     await touch('button.placement-target[data-lane="'+lane+'"]');
     assert.equal((await get()).plans.at(-1)?.lane,lane);
   };
   const finish=async()=>{
     await touch('#commit');
     await page.waitForFunction(()=>Animyth.ui.snapshot().state.round===6,null,{timeout:21000});
     const events=(await get()).state.history.at(-1).events;
     assert.ok(!JSON.stringify(events).includes('undefined'));
     return events;
   };
   try {
    await page.evaluate(()=>{Animyth.world.close();Animyth.ui.enterChamber()});
    await page.waitForSelector('#hand button');await page.evaluate(()=>document.fonts.ready);
    await page.waitForTimeout(1000);
    await setup('rescue');
    await play('swashle',1);await touch('[data-swap="0"]');
    assert.equal((await get()).plans[0].destination,0);
    await capture('swap');
    await touch('[data-swap="0"]');
    assert.equal((await get()).plans[0].destination,undefined);
    await touch('[data-swap="0"]');
    const rescue=await finish();
    assert.deepEqual(rescue.find(e=>e.kind==='exchange').targets,['pebblo','aegisaur']);
    assert.equal(rescue.find(e=>e.kind==='haven').amount,2);
    await setup('chain');
    await play('pyrrit',1); await play('cindrel',0); await play('mirrow',2);
    await touch('[data-first="1"]');
    assert.deepEqual((await get()).plans.map(p=>p.id),['cindrel','pyrrit','mirrow']);
    await capture('order');
    const chain=await finish();
    assert.equal(chain.find(e=>e.kind==='reflect').target,'pyrrit');
    await setup('spy');
    await touch('#bridgeTools summary');
    assert.equal(await page.locator('#hand .is-discount').count(),1);
    const box=await page.locator('#bridgeTools details > div').boundingBox();
    assert.ok(box.x>=0 && box.x+box.width<=w && box.y+box.height<=h,JSON.stringify(box));
    await page.waitForTimeout(450);
    await capture('spy');
    const ink=await page.locator('#bridgeTools .stat-piece').allTextContents();
    assert.deepEqual(ink,['3','4']);
    assert.deepEqual(errors,[]);
    console.log(engine,w,h,'swap, undo, rescue, reorder, reflect, glimpse, discount OK');
   } catch(e) {await capture('failed');throw e;}
   finally {await page.close();}
  }
 } finally {await browser.close();}
}
