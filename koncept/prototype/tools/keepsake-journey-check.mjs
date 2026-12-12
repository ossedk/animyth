// Restore a seeded Moon Court checkpoint and play the final two turns through the UI.
// Raw results are never written to the fixture. The real rules decide the fight.
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const require=createRequire(import.meta.url);
const {chromium}=require('playwright');
require('../cards.js');
const url=new URL(process.argv[2]||'http://127.0.0.1:18854/');
assert(['127.0.0.1','localhost'].includes(url.hostname));
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--enable-unsafe-swiftshader']});
try {
 for(const [width,height] of [[390,740],[1440,900]]){
  const touch=width<500,errors=[];
  const p=await browser.newPage({viewport:{width,height},hasTouch:touch,isMobile:touch,reducedMotion:touch?'reduce':'no-preference'});
  await p.route('**/*',r=>new URL(r.request().url()).origin===url.origin?r.continue():r.abort());
  p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)});
  p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
  const shot=async label=>{if(process.env.SHOTS){await p.waitForTimeout(500);await p.screenshot({path:process.env.SHOTS+'/moon-'+label+width+'.jpg',quality:94})}};
  const click=selector=>touch?p.locator(selector).first().tap():p.locator(selector).first().click();
  await p.addInitScript(deck=>{
   if(localStorage.getItem('journey-start'))return;
   localStorage.setItem('journey-start','1');
   const put=(key,o)=>localStorage.setItem('animyth.'+key+'.v1',JSON.stringify(o));
   for(const k of ['intro','cardLesson','packLesson','elementLesson','awakenLesson'])put(k,1);
   put('campaign',{ember:7,grove:7,bastion:7,lumen:7,veil:6});
   put('awakener',{name:[3,10],outfit:'dragonscale',realm:'grove',call:'guard',sigil:'star',companion:'mossum',portrait:'assets/awakener/ready/tan-curly-chestnut-grove-mossum.webp'});
   localStorage.setItem('animyth.collection.v3',JSON.stringify({starterOpened:6,deck,matches:48,wins:52,cards:Object.fromEntries(deck.map(id=>[id,{copies:1,finish:'foil'}])),bond:{forgepup:9}}));
   const pass={plays:[],wake:null,call:null};
   put('solo',{seed:2,id:'17777777-2',index:0,path:'veil-6',deck,gifts:[],call:'guard',realm:'grove',rounds:Array(4).fill(pass),plan:{plays:[{id:'forgepup',lane:0}],wake:null,call:0}});
  },['forgepup',...Animyth.starterDeck.slice(1)]);
  await p.goto(url.href,{waitUntil:'domcontentloaded'});
  await p.waitForSelector('.world-play');
  await click('.world-play');
  await p.waitForSelector('.is-planned');
  await shot('battle');
  await click('#commit');
  await p.waitForFunction(()=>document.querySelector('#rounds').textContent.includes('6/6')&&!document.querySelector('#commit').disabled,null,{timeout:60000});
  await click('#commit');
  await p.waitForSelector('#resultDialog[open]',{timeout:60000});
  const progress=await p.evaluate(()=>Animyth.collection.read());
  assert.deepEqual(progress.books.forgepup.first,{kind:'last',lane:0,round:5,realm:'veil',other:'mirrow'});
  if(!await p.locator('#resultBond').isVisible())await click('.result-details summary');
  await shot('result');
  assert.match(await p.locator('.ks-stand').innerText(),/1 Health/);
  const cta=await p.locator('#rematch').boundingBox();
  assert(cta && cta.y+cta.height<=height,'Rematch must remain visible');
  await click('#resultBond [data-keepsake=forgepup]');
  await p.waitForSelector('.ks-memory');
  assert.match(await p.locator('.ks-memory').textContent(),/1 Health against Mirrow/);
  await click('[data-mark=moon]');
  await click('[data-link]');
  await click('[data-pose=bow]');
  await click('[data-memory="0"]');
  await click('[data-share]');
  await click('.ks-panel nav [data-tab=figure]');
  await p.waitForSelector('.ks-seal:not([hidden])');
  await shot('paired');
  await click('[data-apply]');
  await p.reload({waitUntil:'domcontentloaded'});
  await p.waitForSelector('.world-play');
  const saved=await p.evaluate(()=>Animyth.collection.read());
  assert.equal(saved.bond.forgepup,10);
  assert.equal(saved.pair,'forgepup');
  assert.equal(saved.books.forgepup.pinned.other,'mirrow');
  assert.equal(saved.books.forgepup.share,true);
  assert.equal(saved.books.forgepup.motif,'moon');
  assert.equal(saved.books.forgepup.greeting,'bow');
  assert.deepEqual(errors,[]);
  console.log(width,'Moon Court → Guard on left → 1 Health against Mirrow → pinned after reload');
  await p.close();
 }
}finally{await browser.close()}
