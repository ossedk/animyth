// Run the real web invites on an empty profile, then the end of each chapter
// and the final interaction on a returning one. No external requests or sound.
import {createRequire} from 'node:module';
import {mkdirSync} from 'node:fs';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
import {launch,freshPage,origin} from './isolated-game.mjs';
import {mutePage} from './local-rival-test.mjs';
const webkit=process.argv.includes('--webkit');
const browser=webkit?await createRequire(import.meta.url)('playwright').webkit.launch():await launch();
const out=resolve(process.env.HOME_SHOTS || '/tmp/animyth-wayhome-check');
mkdirSync(out,{recursive:true});
const campaign={ended:true,tovoArrival:true,ember:7,grove:7,bastion:7,lumen:7,veil:7,tide:7,place:'bastion'};
async function play(width,height) {
  const {page,errors}=await freshPage(browser,width,height,campaign,true,'',mutePage);
  const write=async label=>page.screenshot({path:out+'/'+(webkit?'webkit':'chrome')+'-'+width+'-'+label+'.png',timeout:8000});
  async function click(selector) {
    const button=page.locator(selector).first();
    await button.waitFor({state:'visible', timeout:12000});
    // WebKit can leave the bottom half of a control behind the native
    // dialog rim in landscape. Scroll as a player would before tapping.
    if(selector.startsWith('[data-go')) await button.evaluate(b=>b.scrollIntoView({block:'center',behavior:'instant'}));
    if (width<500) await button.tap({timeout:8000}); else await button.click({timeout:8000});
  }
  const go=key=>click('[data-go="'+key+'"]');
  async function move(id,lane){
    await click('#hand [data-card="'+id+'"]');
    await click('[data-action="lane"][data-lane="'+lane+'"]');
  }
  async function finish(){
    await click('#commit');
    await page.waitForSelector('#resultDialog[open]',{timeout:32000});
    assert.equal(await page.evaluate(()=>Animyth.rivalRun.home.success),true);
  }
  try {
    await page.evaluate(()=>{localStorage.clear();localStorage.setItem('trial-setup','yes');});
    await page.goto(origin+'/?wayhome=1&trial=4',{waitUntil:'domcontentloaded'});
    await go('trial-4');
    await move('scoriax',0);
    await move('pyrrit',1);
    await move('mirrow',2);
    await finish();
    const path=await page.locator('#resultRecap .home-chain b').allTextContents();
    assert.deepEqual(path,['Scoriax','Pyrrit','Mirrow']);
    await write('chain');
    await click('#rematch');
    await go('trial-0');
    await move('skifer',0);
    await click('#commit');
    await page.waitForSelector('#resultDialog[open]',{timeout:32000});
    assert.equal(await page.locator('#resultHome').textContent(),'Back to trials');
    await click('#resultHome');
    await go('trial-0');
    // Both sides score zero. Tovo protected Mossum, so the trial is solved.
    await move('tovo',1);
    await click('[data-action="relay"]');
    await finish();
    assert.equal(await page.locator('#resultDialog').getAttribute('data-outcome'),'win');
    assert.equal(await page.locator('#rematch span').textContent(),'Try another');
    assert.match(await page.locator('#resultRecap').innerText(),/Mossum/);
    await click('#rematch');
    assert.deepEqual(await page.evaluate(()=>{const d=Animyth.collection.read();return [d.matches,d.wayHome.step,Object.keys(d.cards).length,d.starterOpened];}),[0,0,0,0]);
    console.log(width,'both trials, including fresh guest and chain');
    await page.evaluate(progress=>{
      localStorage.setItem('animyth.collection.v3',JSON.stringify({starterOpened:6,matches:29,wins:23,packs:2}));
      for(const k of ['intro','cardLesson','packLesson','elementLesson','awakenLesson'])localStorage.setItem('animyth.'+k+'.v1','1');
      localStorage.setItem('animyth.campaign.v1',JSON.stringify(progress));
      const {collection:C,wayHome:H}=Animyth;
      C.homeAction({type:'begin'});
      for(let index=0;index<16;index++){
        const i=Math.floor(index/3);
        C.homeAction({type:'clear',index});
        C.homeAction({type:'choose',index:i,card:H.options(i)[index%3]});
      }
    },campaign);
    await page.goto(origin+'/',{waitUntil:'domcontentloaded'});
    await page.waitForSelector('.world-play');
    await page.evaluate(()=>Animyth.chronicle.library());
    await click('[data-way-home]');
    await go('trial-16');
    await click('[data-action="wake"][data-card="moorla"]');
    await finish();
    await click('#rematch');
    await click('.home-picks button');
    await page.evaluate(()=>{
      const {collection:C,wayHome:H}=Animyth;
      document.querySelector('.home-map').close();
      C.homeAction({type:'clear',index:17});
      C.homeAction({type:'choose',index:5,card:H.options(5).find(id=>!C.read().cards[id])});
      Animyth.homeChapters.open();
    });
    await write('return');
    await go('walk-clapper');
    for(let i=0;i<3;i++) {
      if(i===2) {
        await page.evaluate(async()=>{const im=new Image();im.src='assets/story/home-mend.webp';await im.decode();});
        await write('mend');
      }
      await go('knock');
    }
    await page.waitForFunction(()=>document.querySelector('.home-illustration')?.style.cssText.includes('home-dawn'));
    await page.waitForFunction(async()=>{const im=new Image();im.src='assets/story/home-dawn.webp';await im.decode();return true;});
    await write('dawn');
    assert.equal(await page.evaluate(()=>Animyth.collection.read().cards.marn?.copies),1);
    for(let j=0;j<6;j++){
      await go('visit-'+j);
      assert.equal(await page.locator('.home-map').evaluate(el=>el.scrollWidth-el.clientWidth<3),true);
    }
    assert.deepEqual(errors,[]);
    console.log(width,'guest, returning campaign, Moorla, Marn, quay, six revisits PASS');
  }catch(e){await write('path-error');console.log(await page.evaluate(()=>[...document.querySelectorAll('dialog[open]')].map(d=>d.innerText.slice(0,200))));throw e;}
  finally {await page.close();}
}
try{for(const dims of (process.argv.includes('--quick')?[[402,714]]:process.argv.includes('--compact')?[[844,390],[320,568]]:[[402,714],[1280,720],[844,390],[320,568]]))await play(...dims);}
finally{await browser.close();}
