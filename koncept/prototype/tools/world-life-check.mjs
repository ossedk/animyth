// Local, muted checks with a temporary campaign. Requests are fulfilled only
// from this prototype by isolated-game, with service workers blocked.
import {createRequire} from 'node:module';
import {writeFileSync,mkdirSync} from 'node:fs';
import {resolve,join} from 'node:path';
import assert from 'node:assert/strict';
import {launch,freshPage} from './isolated-game.mjs';
const {webkit}=createRequire(import.meta.url)('playwright');
const out=resolve(process.argv[2]||'../../reports/Animyth-six/world');
mkdirSync(out,{recursive:true});
const kind=process.argv[3]||'chromium';
const browser=kind==='webkit'?await webkit.launch():await launch();
const realms=['ember','grove','bastion','lumen','veil','tide'];
const start={ember:7,grove:4,bastion:0,lumen:0,veil:0,tide:0,routes:{ember:'bridges'}};
try{
  for(const [w,h] of [[402,874],[1440,900],[320,568],[844,390]]){
    if(process.argv[4] && Number(process.argv[4])!==w)continue;
    const {page,errors}=await freshPage(browser,w,h,start,true);
    const name=kind+'-'+w;
    page.setDefaultTimeout(16000);
    page.on('console',msg=>{if(msg.type()==='error'&&/shader|GLSL|Uncaught/.test(msg.text()))errors.push(msg.text().slice(-800))});
    const click=async selector=>page.locator(selector).first().click();
    const snap=async code=>{await page.waitForTimeout(380);await page.screenshot({path:join(out,name+'-'+code+'.jpg'),quality:88})};
    const select=async id=>{
      if(await page.isVisible('.world-index'))await click('.world-index');
      await click('.world-label[data-realm="'+id+'"]');
      await page.waitForSelector('#world[data-survey] .world-reading');
    };
    const mode=()=>page.evaluate(()=>document.getElementById('world').hasAttribute('data-still')?'still':'WebGL');
    const campaign=()=>page.evaluate(()=>localStorage.getItem('animyth.campaign.v1'));
    const record={name,mode:await mode(),steps:[],errors};
    try {
      console.log(name,record.mode);
      await snap('world');
      await select('grove');
      await snap('now');
      await click('[data-world-before]');
      await snap('before');
      await click('[data-world-now]');
      assert.equal(await page.inputValue('[data-world-time]'),'4');
      await click('.world-wild');
      await page.waitForSelector('.world-creatures [data-creature]');
      await click('.world-creatures [data-creature]');
      await page.waitForSelector('.world-portrait');
      await click('.world-back');
      await click('.world-back');
      await page.waitForSelector('.world-label');
      if(w===402||w===1440){
        // The game deals and resolves every card. Fix only the solo deal, so
        // the next stop will be reachable on this particular six-round run.
        await page.evaluate(()=>{
          const J=Animyth.journey,start=J.start,advance=J.advance;
          J.start=(...args)=>{
            const original=crypto.getRandomValues;
            crypto.getRandomValues=function(arr){
              original.call(this,arr);
              if(arr instanceof Uint32Array&&arr.length===2)arr[0]=821;
              return arr;
            };
            try{return window.actual=start(...args);}
            finally{delete crypto.getRandomValues;}
          };
          J.advance=(plan,next)=>{window.actual=next;return advance(plan,next)};
        });
        await select('grove');
        await click('[data-world-before]');
        await click('.world-play');
        await page.waitForSelector('body:not(.opening) #hand button');
        for(let turn=1;turn<=6;turn++){
          await page.waitForFunction(turn=>window.actual?.round===turn && !document.getElementById('commit').disabled,turn);
          await page.evaluate(()=>{
            const click=selector=>{
              const button=document.querySelector(selector);
              if(!button||button.disabled)throw Error(selector);
              button.click();
            };
            const plan=Animyth.battle.choosePlan(window.actual,0);
            for(const {id,lane} of plan.plays){
              click('#hand [data-card="'+id+'"]');
              click('[data-action="lane"][data-lane="'+lane+'"]');
            }
            if(plan.wake)click('.wake-control[data-card="'+plan.wake+'"]');
            if(plan.call!=null){
              click('#callButton');
              click('[data-action="call-lane"][data-lane="'+plan.call+'"]');
            }
            click('#commit');
          });
        }
        await page.waitForSelector('#resultDialog[open]');
        record.won=await page.evaluate(()=>({rounds:window.actual.history.length,score:window.actual.sides.map(s=>s.points),
          next:Animyth.campaign.node().name,grove:Animyth.campaign.progress().grove}));
        console.log(name,record.won);
        assert.equal(record.won.grove,5);
        await click('#resultHome');
        await page.waitForSelector('#world:not([hidden]) .world-play');
        await select('grove');
        assert.equal(await page.inputValue('[data-world-time]'),'5');
        await snap('won');
        await click('.world-back');
        await page.evaluate(start=>{localStorage.setItem('animyth.campaign.v1',JSON.stringify(start));Animyth.world.refresh();},start);
      }
      const saved=await campaign();
      for(const [i,id] of realms.entries()){
        await page.evaluate(({i,realms,id})=>{
          const state=Object.fromEntries(realms.map((name,index)=>[name,index<=i?7:0]));
          state.routes={[id]:i%2?'bridges':'card'};
          if(id==='tide')state.tideRoute='channel';
          localStorage.setItem('animyth.campaign.v1',JSON.stringify(state));
          Animyth.world.refresh();
        },{i,realms,id});
        const untouched=await campaign();
        await select(id);
        const captions=[];
        for(let n=0;n<8;n++){
          await page.locator('[data-world-time]').fill(String(n));
          captions.push(await page.locator('.world-reading p').innerText());
          if(i===5 && n===2)assert.match(captions[n],/deep channel/);
        }
        assert.equal(new Set(captions).size,8);
        assert.match(captions[7],i%2?/other bridges/:/from the card/);
        if(w===402||w===1440)await snap(id);
        await click('[data-world-before]');
        assert.equal(await page.inputValue('[data-world-time]'),'0');
        await click('[data-world-now]');
        assert.equal(await page.inputValue('[data-world-time]'),'7');
        const info=await page.locator('.world-realm').evaluate(el=>({width:el.clientWidth,over:el.scrollWidth-el.clientWidth,
          excess:el.scrollHeight-el.clientHeight,playGap:document.querySelector('.world-actions').getBoundingClientRect().top-el.getBoundingClientRect().bottom}));
        assert(info.over<=1 && info.playGap>=-1,JSON.stringify(info));
        record.steps.push({id,...info,stops:captions.length});
        assert.equal(await campaign(),untouched);
        await click('.world-back');
      }
      await page.evaluate(value=>{localStorage.setItem('animyth.campaign.v1',value);Animyth.world.refresh()},saved);
      await select('tide');assert.match(await page.innerText('.world-objective'),/Heal Veil/);
      await click('.world-back');
      await page.emulateMedia({reducedMotion:'no-preference'});
      await select('grove');await page.waitForTimeout(1000);
      await page.emulateMedia({reducedMotion:'reduce'});
      await click('.world-back');
      await page.addInitScript(()=>{
        const get=HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext=function(name,...args){return name==='webgl2'||name==='webgl'?null:get.call(this,name,...args)};
      });
      await page.reload({waitUntil:'domcontentloaded'});
      await page.waitForSelector('.world[data-still] .world-label');
      await select('grove');await snap('still');
      await click('[data-world-before]');await click('[data-world-now]');
      await click('.world-play');
      await page.waitForSelector('body:not(.opening) #hand button');
      record.started=await page.evaluate(()=>Animyth.campaign.node().name);
      assert.equal(record.started,'The Old Crossing');
      assert.deepEqual(errors,[]);
      console.log(name,'48 positions, fallback, campaign start OK');
    }catch(error){
      await snap('failure');console.error(errors,await page.evaluate(()=>document.querySelector('#world')?.outerHTML.slice(0,350)));throw error;
    }finally{
      writeFileSync(join(out,name+'.json'),JSON.stringify(record,null,2)+'\n');
      await page.close();
    }
  }
}finally{await browser.close()}
