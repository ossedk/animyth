// Choose a deterministic deal before play. All points, cards and outcomes are
// the game's. Exercise the resulting match by touch and mouse, sound disabled.
import {createRequire} from 'node:module';
import {writeFileSync,mkdirSync} from 'node:fs';
import {resolve,join} from 'node:path';
import assert from 'node:assert/strict';
import {launch,freshPage} from './isolated-game.mjs';
const mobile=process.argv[2]==='webkit';
const browser=mobile?await createRequire(import.meta.url)('playwright').webkit.launch():await launch();
const out=resolve('../../reports/Animyth-six/battle'), tag=mobile?'webkit-390':'chromium-1366';
mkdirSync(out,{recursive:true});
try {
  const {page,errors}=await freshPage(browser,mobile?390:1366,mobile?844:768,{ember:1,grove:0,bastion:0,lumen:0,veil:0,tide:0},false,'');
  // The Two Gates. Two passes yield a lead to the Keeper. Rillik backs
  // Shaleback on West Gate, and Cindrel can claim Ashbridge in the last round.
  const row={seed:182958,plans:[
    {plays:[],score:[0,0]},
    {plays:[],score:[0,1]},
    {plays:[{id:'skifer',lane:0},{id:'rillik',lane:0}],highlight:{kind:'together'},score:[2,3]},
    {plays:[{id:'agerly',lane:1},{id:'cindrel',lane:1}],highlight:{kind:'comeback'},score:[4,3]}
  ]};
  await page.evaluate(seed=>{
    const J=Animyth.journey,start=J.start;
    J.start=(...args)=>{
      const original=crypto.getRandomValues;
      crypto.getRandomValues=function(arr){original.call(this,arr);if(arr instanceof Uint32Array&&arr.length===2)arr[0]=seed;return arr};
      try{return start(...args)}finally{delete crypto.getRandomValues}
    };
  },row.seed);
  const click=sel=>page.locator(sel).first()[mobile?'tap':'click']();
  const snap=id=>page.screenshot({path:join(out,tag+'-'+id+'.jpg'),quality:92});
  await click('.world-play');
  await page.waitForSelector('body:not(.opening) #hand button');

  console.log(tag,JSON.stringify(row));
  for(const [index,turn] of row.plans.entries()) {
    await page.waitForSelector('#commit:enabled');
    for(const {lane,id} of turn.plays){
      await click('#hand [data-card="'+id+'"]');
      await click('[data-action=lane][data-lane="'+lane+'"]');
    }
    await click('#commit');
    if(turn.highlight){
      const honour=page.locator('.turn-honour[data-kind="'+turn.highlight.kind+'"]');
      await honour.waitFor();
      if(turn.highlight.kind==='comeback') {
        assert.deepEqual(await page.evaluate(()=>['playerScore','botScore'].map(id=>Number(document.getElementById(id).textContent))),turn.score);
      }
      await page.waitForTimeout(380);
      for(const label of await page.locator('.lane-taken b,.lane-tie').all()){
        const rect=await label.boundingBox();
        if(rect)assert(rect.x>=0 && rect.x+rect.width<=page.viewportSize().width,JSON.stringify(rect));
      }
      await snap(turn.highlight.kind);
      const visible=await honour.evaluate(el=>{
        const r=el.getBoundingClientRect();
        return r.left>=0 && r.right<=innerWidth && r.top>=0 && r.bottom<=innerHeight &&
          !Array.from(document.querySelectorAll('#bark:not([hidden]),.round-call')).some(e=>getComputedStyle(e).visibility==='visible');
      });
      assert(visible);
    }
    if(index===3)await page.waitForSelector('#resultDialog[open]');
    else await page.waitForFunction(n=>document.querySelector('#rounds').textContent.includes(n+'/4')&&!document.querySelector('#commit').disabled,index+2);
    const points=await page.evaluate(()=>['playerScore','botScore'].map(id=>Number(document.getElementById(id).textContent)));
    assert.deepEqual(points,turn.score);
    assert.equal(await page.locator('.turn-honour').count(),0);
  }
  assert.deepEqual(errors,[]);
  await snap('victory');
  writeFileSync(join(out,tag+'-turn.json'),JSON.stringify({...row,errors},null,2));
  console.log(tag,'PASS');
}finally{await browser.close()}
