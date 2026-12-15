// Mirrors both origins locally. Never contact either hosted app, the SDK or a player.
import {createRequire} from 'node:module';
import {existsSync,realpathSync,statSync,mkdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve,join} from 'node:path';
import assert from 'node:assert/strict';
import {launch} from './isolated-game.mjs';
const {webkit}=createRequire(import.meta.url)('playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const dir=resolve(process.argv[2]||'../../reports/Animyth-49');mkdirSync(dir,{recursive:true});
const home='https://animyth.gg', game='https://play.animyth.gg';
for(const [w,h,engine] of [[402,714,'webkit'],[1440,900,'chromium'],[320,568,'chromium']]){
 const browser=await(engine==='webkit'?webkit.launch():launch());
 const p=await browser.newPage({viewport:{width:w,height:h},isMobile:w<480,hasTouch:w<480,reducedMotion:'reduce',serviceWorkers:'block'});
 const errors=[];const counts=[];
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
 await p.addInitScript(()=>{globalThis.AudioContext=globalThis.webkitAudioContext=undefined;
   HTMLMediaElement.prototype.play=async function(){this.muted=true}});
 await p.route('**/*',r=>{
   const url=new URL(r.request().url());
   if(['blob:','data:'].includes(url.protocol))return r.continue();
   if(![home,game].includes(url.origin))return r.abort();
   if(url.pathname==='/painter/rival/count'){
     const event=r.request().postDataJSON()?.cohort;
     if(event)counts.push(event);
     return r.fulfill({json:{accepted:event?.events.length??0}});
   }
   if(r.request().method()!=='GET'||url.pathname.includes('/audio/'))return r.abort();
   const base=url.origin===home&&!url.pathname.startsWith('/assets/')?join(root,'site'):root;
   const path=resolve(base,'.'+url.pathname+(url.pathname.endsWith('/')?'index.html':''));
   return existsSync(path)&&realpathSync(path).startsWith(root)&&statSync(path).isFile()?r.fulfill({path}):r.abort();
 });
 const snap=label=>p.screenshot({path:join(dir,'site-'+engine+'-'+w+'-'+label+'.jpg'),quality:86});
 try{
  await p.goto(home+'/');await p.locator('.wave-call').scrollIntoViewIfNeeded();
  await p.waitForTimeout(300);await snap('board');
  const links=p.locator('.wave-links a');assert.equal(await links.count(),2);
  for(const a of await links.all()){const box=await a.boundingBox(); assert(box.height>=44&&box.x>=0&&box.x+box.width<=w)}
  const choice=w===402?1:0;
  await links.nth(choice).click();await p.waitForURL(game+'/?challenge=wave-'+(choice+1));
  await p.waitForSelector('.echo-bridges button');
  await p.waitForFunction(()=>document.querySelector('#arenaStage')?.dataset.legends?.split(' ').length>=3);
  await snap('puzzle');
  await p.locator('[data-echo="1"]').click();await p.waitForSelector('[data-echo=play]');
  await snap('answer');await p.locator('[data-echo=play]').click();
  await p.waitForSelector('button[data-starter]');await p.locator('[data-starter=mossum]').click();
  await p.locator('.first-confirm').click();await p.locator('#commit').click();
  await p.waitForFunction(()=>document.querySelector('#rounds').textContent.includes('2/3'));
  await p.evaluate(()=>Animyth.experiments.flush());
  const steps=new Set(counts.flatMap(b=>b.events.map(([name])=>name)));
  assert.deepEqual(steps,new Set(['challenge','picked','continue','played']));assert.deepEqual(errors,[]);
  console.log(w,engine,'OK',...steps);
 } catch(e){await snap('error');console.error(await p.locator('body').innerText().then(s=>s.slice(-240)));throw e}
 finally{await browser.close()}
}
