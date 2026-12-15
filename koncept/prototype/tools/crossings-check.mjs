// Muted Chromium. Local routes deliberately have no outbound connection.
import {launch,freshPage,origin} from './isolated-game.mjs';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
const dir=resolve(process.argv[2]||'../../reports/Animyth-49');
mkdirSync(dir,{recursive:true});
const rows=readFileSync(new URL('./fixtures/solo-rounds-v1.ndjson',import.meta.url),'utf8').trim().split('\n').map(l=>JSON.parse(l));
const evidence=[];
const browser=await launch();
try {
 for(const [w,h,reduce] of [[402,714,true],[1440,900,false],[320,568,false],[844,390,true],[768,1024,true]]){
  if (process.env.WIDTH&&!process.env.WIDTH.split(',').includes(String(w)))continue;
  const {page:p,errors}=await freshPage(browser,w,h,{},reduce);
  p.setDefaultTimeout(12000);
  const tap=async key=>{
    const button=p.locator('dialog[open] [data-echo="'+key+'"]').last();
    await (w<500?button.tap():button.click());
  };
  const snap=async label=>p.screenshot({path:resolve(dir,'crossing-'+w+'-'+label+'.jpg'),quality:86});
  const read=()=>p.evaluate(()=>Object.fromEntries(Object.keys(localStorage)
    .filter(k=>/^animyth\.(collection|campaign|solo|daily|achievements|rival|awakener)/.test(k)).sort().map(k=>[k,localStorage.getItem(k)])));
  const state=await read();
  try{
   const checkLayout=async()=>{
    const misses=await p.evaluate(()=>{
      const view=document.querySelector('.echo-view');
      return [...view.querySelectorAll('button')].map(b=>[b.dataset.echo,b.getBoundingClientRect()]).filter(([,r])=>
        r.width<44||r.height<44||r.left<0||r.right>innerWidth+1||r.bottom>innerHeight+1||r.top<0);
    });
    assert.deepEqual(misses,[],w+' cropped or small controls '+JSON.stringify(misses));
   };
   await p.goto(origin+'/?challenge=wave-1&trial=AB');
   await p.waitForSelector('.echo-view[data-practice="0"]');
   await p.waitForFunction(()=>document.querySelector('#arenaStage')?.dataset.legends?.split(' ').length>=3);
   await checkLayout(); await snap('opening');
   await p.evaluate(()=>{window.shared=[];Object.defineProperty(navigator,'share',{value:async d=>{window.shared.push(d.url);throw new DOMException('Cancel','AbortError')}})});
   await tap('share');
   assert.deepEqual(await p.evaluate(()=>window.shared),[origin+'/?challenge=wave-1']);
   assert.equal(await p.locator('.echo-text input').count(),0);
   const full=w===402||w===1440;
   let outcomes=[];
   for(let index=0;index<(full?4:1);index++){
    if(index){
     if(index!==3)await tap('reset');
     await tap('next');
     await p.waitForSelector('.echo-view[data-practice="'+index+'"]');
    }
    const expected=[[0,1,-1],[1,0,-1],[1,1,-1],[1,0,-1]][index];
    for(const lane of full?[0,1,2]:[1]){
      if(index===2 && lane>0)await tap('reset');
      await tap(lane);
      if(index===2)await tap('check');
      if(lane===1&&index===0){
        await p.waitForSelector('[data-beat="move"]');await snap('wave');
      }else if(lane!==0)await tap('skip');
      await p.waitForSelector('.echo-view [data-echo=reset]');
      const text=await p.locator('.echo-caption').textContent();
      const score=['Keeper wins · 4 – 6','Draw · 4 – 4','You win · 6 – 4'][1+expected[lane]];
      assert.equal(text,score);
      if(lane===1 && !index){
        assert.match(await p.locator('.echo-text').textContent(),/2 hearts/);
        await checkLayout();await snap('score');
      }
      outcomes.push(text);
      assert.deepEqual(await read(),state);
    }
   }
   if(full){
     await tap('play');
     await p.waitForURL(/fromCrossing/);await p.waitForSelector('.world-play');
     assert.deepEqual(await read(),state);
     await p.evaluate(()=>Animyth.chronicle.library());
     await p.waitForSelector('.echo-shelf');
     await tap('start');await p.waitForSelector('.echo-view[data-practice="0"]');
     await tap('0');await tap('back');await p.waitForTimeout(1700);
     assert.equal(await p.locator('.echo-view').count(),0);
     await p.locator('.ch-book [data-close]').first().click();
     await p.evaluate(tape=>{
       const el=document.querySelector('#resultEcho');el.replaceChildren();el.hidden=false;
       Animyth.echo.result(el,tape);document.querySelector('#resultDialog').showModal();
     },rows[1]);
     await p.locator('#resultEcho button').click();
     await p.waitForSelector('[data-echo="skip"]');await tap('skip');
     const alt=await p.locator('#echo-score').textContent();
     await tap('original');await tap('skip');
     assert.equal(await p.locator('#echo-score').textContent(),rows[1].result.points.join(' – '));
     assert.notEqual(alt,rows[1].result.points.join(' – '));
     await snap('alternate');await p.keyboard.press('Escape');
     assert(await p.locator('#resultDialog[open]').isVisible());
     assert.equal(await p.locator('#arenaStage').count(),1);
     assert.deepEqual(await read(),state);
     const who=await p.evaluate(tape=>{
       document.querySelector('#resultDialog').close();
       const who=Animyth.keepsakes.record(tape)[0].card;
       window.cardShelf=Animyth.echo.shelf(who);
       Animyth.chronicle.library();
       return who;
     },rows[38]);
     assert((await p.evaluate(()=>window.cardShelf)).includes(who));
     await p.context().setOffline(true);await tap('album');await tap('pin');await tap('watch');
     await tap('skip');await tap('back');await snap('album');await tap('close');
     await p.evaluate(()=>{
       const k='animyth-local.keepsakes.v1',m=JSON.parse(localStorage.getItem(k));for(const row of m)row.tape.version=0;localStorage.setItem(k,JSON.stringify(m));
     });
     await tap('album');await tap('watch');
     assert.equal(await p.locator('#echo-title').textContent(),'An earlier edition');
     await tap('back');await tap('delete');await tap('sure');await tap('close');
     assert.deepEqual(await read(),state);
     await p.context().setOffline(false);
   }
   assert.deepEqual(errors,[]);
   evidence.push({w,h,reduce,outcomes,replay:full,errors});
   console.log(w,JSON.stringify(evidence.at(-1)));
   writeFileSync(resolve(dir,'crossing-check.json'),JSON.stringify(evidence,null,2));
  }catch(e){console.error('At '+w,await p.locator('body').innerText().then(t=>t.slice(-320)));await snap('failure');throw e}
  finally{await p.close()}
 }
}finally{await browser.close()}
