// Exercise both routes through the actual application's campaign, all 72 turns.
// Select reproducible winning deals before the game starts. Never assign points,
// outcomes, campaign progress or saved plans after the initial fixture.
import {mkdirSync,writeFileSync} from 'node:fs';
import {resolve,join} from 'node:path';
import assert from 'node:assert/strict';
import {launch,freshPage} from './isolated-game.mjs';
const dir=resolve(process.argv[2]||'../../reports/Animyth-49/kamera');
mkdirSync(dir,{recursive:true});
const browser=await launch();
const checkEcho=process.env.CHECK_ECHO==='1';
try {
  for(const [route,w,h] of [['reef',402,874],['channel',1440,900]]){
    if(process.argv[3] && route!==process.argv[3])continue;
    const {page,errors}=await freshPage(browser,w,h,{ember:7,grove:7,bastion:7,lumen:7,veil:7,tide:0},true);
    page.setDefaultTimeout(22000);
    try {
      await page.evaluate(checkEcho=>{
        const A=Animyth,B=A.battle;
        const start=A.journey.start,advance=A.journey.advance;
        const random=seed=>()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
        window.matches=[];
        // Only the two random numbers used to start the match are fixed.
        // Look up a winning deal so this checks progress independently of win rate.
        A.journey.start=(i,opt,node)=>{
          let seed,s,plans,turn;
          for(let k=0;k<200;k++){
            seed=821+7919*k;
            s=B.createMatch(i,{...opt,random:random(seed),tactics:A.experiments.enabled('tactics')});
            plans=[];
            while(s.outcome===null) {
              const plan=B.choosePlan(s,0);
              plans.push(plan);
              const before=s, pair=[plan,B.chooseBot(s,plan)];
              s=B.resolveRound(s,pair,false).state;
              if(checkEcho&&s.outcome===1)turn=A.replay.turn(A.replay.capture(before,pair,s,{solo:true}));
            }
            if(s.outcome===1&&(!checkEcho||turn))break;
          }
          if(s.outcome!==1)throw Error('Missing fixture for '+node.name);
          const original=crypto.getRandomValues;
          crypto.getRandomValues=function(arr){
            original.call(this,arr);
            if(arr instanceof Uint32Array&&arr.length===2)arr[0]=seed;
            return arr;
          };
          try {
            const real=start(i,opt,node);
            window.matches.push({step:node.index,title:node.name,seed,route:real.tide.route,
              expectedOpening:real.tide.opening,plans,expected:s.sides.map(side=>side.points),rounds:[]});
            return real;
          } finally {delete crypto.getRandomValues;}
        };
        A.journey.advance=(plan,next)=>{
          const current=window.matches.at(-1),turn=next.history.at(-1);
          current.rounds.push({plan,foe:turn.events.filter(e=>e.type==='play'&&e.side===1).map(({id,lane})=>({id,lane})),
            points:next.sides.map(side=>side.points),outcome:next.outcome});
          return advance(plan,next);
        };
        setInterval(()=>{
          if(document.body.hasAttribute('data-skippable'))
            document.dispatchEvent(new KeyboardEvent('keydown',{key:' ',bubbles:true}));
        },120);
      },checkEcho);
      const click=async selector=>page.locator(selector).first().click();
      const skip=()=>click('dialog[open] [data-skip]');
      await click('.world-play');
      for(const index of [0,1,3,4,5,6]){
        if(index===3)await skip(); // story between the second boat and Kes
        await page.waitForSelector('.tide-panel[open]');
        await click(index===1?'[data-tide-route="'+route+'"]':'.tide-panel[open] [data-tide-continue]');
        await page.waitForFunction(i=>window.matches.at(-1)?.step===i&&!document.body.classList.contains('opening'),index);
        const first=await page.evaluate(()=>window.matches.at(-1));
        console.log(route,index,first.title,first.seed,first.expected);
        assert.equal(first.plans.length,6);
        if(index>=1)assert.equal(first.route,route);
        for(const [n,plan] of first.plans.entries()){
          await page.waitForFunction(()=>!document.getElementById('commit').disabled&&!document.querySelector('dialog[open]'));
          await page.evaluate(plan=>{
            const push=query=>{
              const button=document.querySelector(query);
              if(!button||button.disabled)throw Error('Missing or disabled '+query);
              button.click();
            };
            for(const {id,lane} of plan.plays) {
              push('#hand [data-card="'+id+'"]');
              push('[data-action="lane"][data-lane="'+lane+'"]');
            }
            if(plan.wake)push('.wake-control[data-card="'+plan.wake+'"]');
            if(plan.call!=null) {
              push('#callButton');
              push('[data-action="call-lane"][data-lane="'+plan.call+'"]');
            }
            push('#commit');
          },plan);
          await page.waitForFunction(n=>window.matches.at(-1).rounds.length>n,n);
          const round=await page.evaluate(()=>window.matches.at(-1).rounds.at(-1));
          assert.deepEqual(round.plan.plays,plan.plays);
          assert.equal(round.plan.wake,plan.wake??null);
          assert.equal(round.plan.call,plan.call??null);
          if(n<2)assert.deepEqual(round.foe,[first.expectedOpening[n]]);
          if(n===5){assert.equal(round.outcome,1);assert.deepEqual(round.points,first.expected);}
        }
        if(index===3||index===6)await skip();
        if(index===6){
          await click('dialog[open] .ch-choices [data-place="grove"]');
          await skip();
        }
        await page.waitForSelector('#resultDialog[open]');
        if(checkEcho) {
          const snapshot=()=>page.evaluate(()=>JSON.stringify(Object.entries(localStorage)
            .filter(([k])=>/^animyth\.(collection|campaign|daily|solo|rival|awakener)/.test(k)).sort()));
          const before=await snapshot();
          const original=first.expected.join(' – ');
          await click('#resultEcho button');
          await click('.echo-view [data-echo=skip]');
          const difference=await page.innerText('#echo-score');
          assert.notEqual(difference,original);
          await page.screenshot({path:join(dir,'turn-'+w+'.jpg'),quality:90});
          await click('.echo-view [data-echo=original]');await click('.echo-view [data-echo=skip]');
          assert.equal(await page.innerText('#echo-score'),original);
          await click('.echo-view [data-echo=back]');
          assert.equal(await snapshot(),before);
          assert(await page.isVisible('#resultDialog[open]'));
          await click('#rematch');
          await page.waitForSelector('.tide-panel[open]');
          assert.deepEqual(errors,[]);
          console.log(route,original,'alternative',difference,'original restored, progress unchanged, following scene opened');
          break;
        }
        const record=await page.evaluate(()=>{
          const progress=Animyth.campaign.progress(),m=window.matches.at(-1);
          m.progress=progress.tide;
          m.boats=Animyth.tide.boatCount(progress);
          return {matches:window.matches,progress};
        });
        assert.equal(record.progress.tide,index+1);
        assert.equal(record.matches.at(-1).boats,record.matches.length);
        if(index>=1)assert.equal(record.progress.tideRoute,route);
        writeFileSync(join(dir,'tide-'+route+'.json'),JSON.stringify({width:w,height:h,...record,errors},null,2)+'\n');
        if(index===6) {
          assert.equal(record.progress.place,'grove');
          assert.equal(record.progress.fresh,'tide');
          await page.screenshot({path:join(dir,'tide-'+route+'.jpg'),quality:86});
        }
        await click('#rematch');
      }
      if(checkEcho)continue;
      await page.waitForSelector('#world:not([hidden])');
      assert.deepEqual(errors,[]);
      console.log(route,'36 turns, 6 boats, returned to world');
    }catch(error){
      console.error(await page.evaluate(()=>({progress:Animyth.campaign.progress(),last:window.matches.at(-1),
        dialog:document.querySelector('dialog[open]')?.innerText,commit:document.getElementById('commit')?.outerHTML})));
      await page.screenshot({path:join(dir,'failure-'+route+'.jpg')});
      throw error;
    }finally{await page.close();}
  }
}finally{await browser.close();}
