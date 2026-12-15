// A real, muted campaign match from The Two Gates. Run from the prototype:
//   node tools/relay-check.mjs chromium
//   node tools/relay-check.mjs webkit
// The same initial seed, saved plan and opposing move are used for both
// branches. Browser files are fulfilled locally by isolated-game.mjs.
import {createRequire} from 'node:module';
import {writeFileSync,mkdirSync,unlinkSync,existsSync} from 'node:fs';
import {resolve,join} from 'node:path';
import assert from 'node:assert/strict';
import {launch,freshPage} from './isolated-game.mjs';
const {webkit}=createRequire(import.meta.url)('playwright');
const kind=process.argv[2]||'chromium',out=resolve('../../reports/Animyth-six/battle');
mkdirSync(out,{recursive:true});
const browser=kind==='webkit'?await webkit.launch():await launch();
const seed=821, start={ember:1,grove:0,bastion:0,lumen:0,veil:0,tide:0};
const control='Halowl can take the front for Mossum.';
const swapped='Halowl now leads. Mossum stands behind.';
async function run(w,h,cover) {
  const motion=process.env.QA_MOTION==='1';
  const name='relay-'+kind+'-'+w+(cover?'':'-control')+(motion?'-motion':'');
  const {page,errors}=await freshPage(browser,w,h,start,!motion,'');
  page.setDefaultTimeout(motion?40000:20000);
  const record={name,browser:browser.version(),viewport:[w,h],seed,start:'The Two Gates',cover,errors,rounds:[],ui:[]};
  const snap=async id=>{await page.waitForTimeout(300);await page.screenshot({path:join(out,name+'-'+id+'.jpg'),quality:90})};
  const click=async selector=>{
    const button=page.locator(selector).first();
    if(w<500)await button.tap();else await button.click();
  };
  const save=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('animyth.solo.v1')));
  const play=async (id,lane)=>{
    await click('#hand [data-card="'+id+'"]');
    await click('[data-action="lane"][data-lane="'+lane+'"]');
  };
  const watch=async()=>page.evaluate(()=>{
    const J=Animyth.journey,advance=J.advance;
    J.advance=(plan,next)=>{
      const turn=next.history.at(-1);
      window.lastCommit={plan,turn:turn.round,points:next.sides.map(s=>s.points),
        plays:turn.events.filter(e=>e.type==='play').map(({id,side,lane,protectedId})=>({id,side,lane,...(protectedId&&{protectedId})})),
        middle:next.sides[0].board[1].map(u=>[u.id,u.life]),relay:next.relay,outcome:next.outcome};
      return advance(plan,next);
    };
  });
  const commit=async turn=>{
    await click('#commit');
    if(turn===2 && cover){
      const honour=page.locator('.turn-honour[data-kind=relay]');
      await honour.waitFor();
      assert.match(await honour.innerText(),/Mossum held on/i);
      await snap('honour');
    }
    await page.waitForFunction(n=>window.lastCommit?.turn===n,turn);
    if(turn!==4)await page.waitForSelector('#commit:enabled');
    else await page.waitForSelector('#resultDialog[open]');
    const report=await page.evaluate(()=>window.lastCommit);
    record.rounds.push(report);
    return report;
  };
  const verify=async (stage,active)=>{
    const selector='.take-front[data-lane="1"][aria-pressed="'+active+'"]';
    await page.waitForSelector(selector);
    await page.waitForTimeout(200);
    const ui=await page.locator(selector).evaluate(el=>{
      const r=el.getBoundingClientRect(),p=document.getElementById('prompt'),b=p.getBoundingClientRect();
      const hit=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);
      const positions=[0,1].map(row=>document.querySelector('[data-anchor="seat-0-1-'+row+'"] [data-card]')?.dataset.card);
      return {text:el.innerText,spoken:el.getAttribute('aria-label'),prompt:p.textContent,positions,
        title:document.getElementById('actionTitle').textContent,renderer:document.getElementById('arenaStage').dataset.renderer,
        promptVisible:b.width>0&&b.height>0,overflowX:p.scrollWidth-p.clientWidth,overflowY:p.scrollHeight-p.clientHeight,
        x:Math.round(r.x),y:Math.round(r.y),height:Math.round(r.height),width:Math.round(r.width),
        hit:el.contains(hit),inside:r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight};
    });
    record.ui.push({stage,...ui});
    assert.equal(ui.renderer,'ready');
    assert.deepEqual(ui.positions,active?['halowl','mossum']:['mossum','halowl']);
    assert(ui.promptVisible&&ui.overflowX<=1&&ui.overflowY<=1,JSON.stringify(ui));
    assert.equal(ui.title,active?'Ashbridge':'Once per battle');
    assert.equal(ui.prompt,active?swapped:control);
    assert(ui.spoken.includes(ui.prompt));
    assert(ui.spoken.includes(active?'Undo swap':'Take front'));
    assert(ui.hit&&ui.inside&&ui.height>=44&&ui.width>=44);
    const saved=await save();
    assert.equal(saved.seed,seed);assert.equal(saved.relay,true);
    assert.equal(saved.rounds.length,1);assert.equal(saved.plan.plays.length,1);
    assert.equal(!!saved.plan.plays[0].cover,active);
  };
  try{
    // Fix only the browser's deal, not the board, score, outcome or saved game.
    await page.evaluate(seed=>{
      const J=Animyth.journey,start=J.start;
      J.start=(...args)=>{
        const original=crypto.getRandomValues;
        crypto.getRandomValues=function(arr){original.call(this,arr);if(arr instanceof Uint32Array&&arr.length===2)arr[0]=seed;return arr};
        try{return start(...args)}finally{delete crypto.getRandomValues;}
      };
    },seed);
    await watch();
    await click('.world-play');
    await page.waitForSelector('body:not(.opening) #hand button');
    await page.waitForSelector('#arenaStage[data-renderer="ready"]');
    await play('mossum',1);
    assert.equal(await page.locator('.take-front').count(),0);
    const first=await commit(1);
    assert.deepEqual(first.middle.map(r=>r[0]),['mossum']);
    await play('halowl',1);
    await verify('offer',false);
    if(cover){
      await snap('offer');
      await click('.take-front');await verify('swap',true);
      await click('.take-front');await verify('button-undo',false);
      await click('.take-front');await verify('reswap',true);
      await click('#clear');await verify('plan-undo',false);
      await click('.take-front');await verify('chosen',true);
      await snap('chosen');
      const original=await save();
      await page.reload({waitUntil:'domcontentloaded'});
      await page.waitForSelector('#world[data-resume]:not([hidden]) .world-play');
      await watch();await click('.world-play');
      await page.waitForSelector('#arenaStage[data-renderer="ready"]');
      await verify('restored',true);
      assert.deepEqual(await save(),original);
      record.resume='identical';
      await snap('restored');
    }
    const second=await commit(2);
    assert.deepEqual(second.middle,cover?[['mossum',4]]:[['halowl',3]]);
    assert.equal(second.relay,!cover);
    assert(second.plays.some(p=>p.side===1 && p.id==='brazik'&&p.lane===1));
    assert.equal(second.plays.find(p=>p.id==='halowl').protectedId,cover?'mossum':undefined);
    assert.equal((await save()).rounds[1].plays[0].cover,cover||undefined);
    record.log=await page.locator('#history').textContent();
    if(cover)assert.match(record.log,/Halowl took the front for Mossum/);
    await snap('resolved');
    // Both branches still have exactly one survivor. A new teammate should
    // only be able to volunteer if the opportunity was NOT used in round 2.
    await play('bulo',1);
    record.round3Offers=await page.locator('.take-front').count();
    assert.equal(record.round3Offers,cover?0:1);
    await click('#clear');
    await play('bulo',0);await play('askefroe',0);
    assert.equal(await page.locator('.take-front').count(),0);
    await commit(3);
    await play('kazrith',1);
    if(cover)assert.equal(await page.locator('.take-front').count(),0);
    const last=await commit(4);
    assert.deepEqual(last.points,[6,4]);assert.equal(last.outcome,1);
    record.ember=await page.evaluate(()=>Animyth.campaign.progress().ember);
    assert.equal(record.ember,2);
    assert.equal(await save(),null);
    await snap('result');
    assert.deepEqual(errors,[]);
    record.finished=true;
    const oldFailure=join(out,name+'-failure.jpg');
    if(existsSync(oldFailure))unlinkSync(oldFailure);
    console.log(name,second.middle,last.points,record.resume??'control','errors',errors.length);
    return record;
  }catch(e){
    await snap('failure');record.failure=e.message.split('\n')[0];
    console.error(name,record.failure,await page.evaluate(()=>({prompt:document.getElementById('prompt').textContent,
      dialog:document.querySelector('dialog[open]')?.innerText?.slice(0,200),last:window.lastCommit}))); throw e;
  }finally{
    writeFileSync(join(out,name+'.json'),JSON.stringify(record,null,2)+'\n');
    await page.close();
  }
}
try {
  for(const [w,h] of [[402,874],[1440,900]]){
    if(process.argv[3] && Number(process.argv[3])!==w)continue;
    const changed=await run(w,h,true);
    const plain=await run(w,h,false);
    assert.deepEqual(changed.rounds[0],plain.rounds[0]);
    const moves=branch=>branch.rounds.map(round=>round.plays.map(({id,lane,side})=>({id,lane,side})));
    assert.deepEqual(moves(changed),moves(plain));
  }
} finally {await browser.close()}
