// Run from koncept/prototype with NODE_PATH, CHROMIUM_PATH and WebKit installed.
// Isolated fixtures, no accounts or remote assets. Both browser engines stay muted.
import {createRequire} from 'node:module';
import {readFileSync,existsSync,writeFileSync,mkdirSync,realpathSync,unlinkSync} from 'node:fs';
import {resolve,join} from 'node:path';
import assert from 'node:assert/strict';
const {chromium,webkit}=createRequire(import.meta.url)('playwright');
const qa=resolve('../../reports/Animyth-six/bond');mkdirSync(qa,{recursive:true});
const origin='http://127.0.0.1:8137',active=process.argv.slice(2);
const runs=[
 ['small','webkit',320,568,false,false],
 ['landscape','chromium',780,360,false,false],
 ['site-mobile','webkit',402,714,false,true],
 ['site-desktop','chromium',1440,900,false,true],
 ['portal-mobile','chromium',390,844,true,true],
 ['portal-desktop','webkit',1280,800,true,true],
];
for(const [name,engine,width,height,portal,realBattle] of runs){
 if(active.length&&!active.includes(name))continue;
 const browser=await(engine==='webkit'?webkit.launch():chromium.launch({executablePath:process.env.CHROMIUM_PATH,
 args:['--mute-audio','--enable-unsafe-swiftshader','--disable-background-networking']}));
 const mobile=width<=820, errors=[],checks=[];
 const p=await browser.newPage({viewport:{width,height},screen:{width,height},isMobile:mobile,hasTouch:mobile,
  deviceScaleFactor:1,reducedMotion:'reduce',serviceWorkers:'block'});
 p.setDefaultTimeout(22000);
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
 await p.addInitScript(portal=>{
   window.AudioContext=window.webkitAudioContext=undefined;
   HTMLMediaElement.prototype.play=async function(){this.muted=true};
   window.addEventListener('animyth:boot',()=>{if(window.Animyth?.soundscape?.on())Animyth.soundscape.muteToggle()},{once:true});
   if(portal)window.CrazyGames={SDK:{init:async()=>{},environment:'local',user:{getUser:async()=>null},
     data:{getItem:key=>localStorage.getItem('mock-'+key),setItem:(key,v)=>localStorage.setItem('mock-'+key,v)},
     game:{settings:{muteAudio:true},addSettingsChangeListener(){},loadingStart(){},loadingStop(){},gameplayStart(){},gameplayStop(){}}}};
 },portal);
 await p.route('**/*',r=>{
   const u=new URL(r.request().url());
   if(u.protocol==='data:'||(u.protocol==='blob:'&&u.origin===origin))return r.continue();
   if(u.origin!==origin||r.request().method()!=='GET'||u.pathname.includes('/audio/'))return r.abort();
   if(u.pathname==='/'){
    const html=readFileSync('index.html','utf8');
    return r.fulfill({contentType:'text/html',body:portal?html.replace('<html ','<html data-crazygames '):html});
   }
   if(!realBattle&&u.pathname.endsWith('.bundle.js'))return r.abort();
   const path=resolve('.'+decodeURIComponent(u.pathname));
   if(!existsSync(path)||!realpathSync(path).startsWith(process.cwd()+'/'))return r.abort();
   return r.fulfill({path});
 });
 const tap=sel=>p.locator(sel).first()[mobile?'tap':'click']();
 const snap=async label=>{await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:join(qa,name+'-'+label+'.jpg'),quality:91})};
 const check=async label=>{
   await p.waitForSelector('.life-book[open]');
   await p.waitForFunction(()=>[...document.querySelectorAll('.life-book img')].every(i=>i.complete&&i.naturalWidth));
   const metrics=await p.evaluate(()=>{
     const d=document.querySelector('.life-book'),s=d.querySelector('.life-paper');
     return {width:d.offsetWidth,height:d.offsetHeight,overflow:s.scrollWidth-s.clientWidth,
       smallButtons:[...d.querySelectorAll('button:not([hidden])')].filter(el=>el.clientHeight<42||el.clientWidth<42).map(el=>el.outerHTML.slice(0,90)),
       text:d.innerText.slice(0,300)};
   });
   assert(metrics.width<=width&&metrics.height<=height&&metrics.overflow<=1,JSON.stringify(metrics));
   assert.deepEqual(metrics.smallButtons,[]);assert(!/undefined|\{\w+\}|life[A-Z]/.test(metrics.text));
   checks.push({label,...metrics});
 };
 try{
   await p.goto(origin+'/?trial=AB',{waitUntil:'domcontentloaded'});
   await p.waitForSelector('[data-starter]');
   if(realBattle){
     await tap('[data-starter=ombi]');await tap('.first-confirm');await p.waitForSelector('.is-planned');
     const press=async n=>{await tap('#commit'); if(n<3)await p.waitForFunction(n=>document.querySelector('#rounds').textContent.includes((n+1)+'/3')&&!document.querySelector('#commit').disabled,n)};
     await press(1);await p.waitForSelector('#roundCoach[data-second]');
     await tap('#hand button:not([aria-disabled])');await tap('.rear-slot .placement-target');
     await press(2);await press(3);await p.waitForSelector('#resultDialog[open]');
     await snap('result');
     const recap=await p.locator('#resultRecap').innerText();
     if(/your star/i.test(recap))assert.match(recap,/damage dealt/i);
     if(await p.locator('#resultRecap .recap-star').count())
       assert.equal(await p.locator('#resultRecap [data-life]').getAttribute('data-life'),'ombi');
     checks.push({label:'result',recap});
     await tap('#resultRecap [data-life]');
     await check('first match');await snap('first');
     await tap('[data-life-close]');await p.waitForSelector('#resultDialog[open]');
     await p.waitForSelector('.life-book',{state:'detached'});
     await tap('#rematch');await p.waitForSelector('body:not(.opening) #hand button');
     assert.match(await p.textContent('#rounds'),/1\/4/);
     assert.equal(await p.evaluate(()=>Animyth.collection.read().matches),1);
   }
   // Fabricated event history solely to inspect all earned pages in a mature profile.
   await p.evaluate(()=>{
     const c=Animyth.collection, ids=['ombi','mossum'];
     c.gift(ids.map(id=>({id,finish:'standard'})));
     for(const [index,realm] of Object.keys(Animyth.factions).entries()){
       const history=[{round:1,lanes:[{}, {winner:-1}],events:[{type:'play',side:0,id:'mossum',lane:1}]},
       {round:2,lanes:[{}, {winner:1}],events:[{type:'play',side:0,id:'ombi',lane:1,protectedId:'mossum'},
         {type:'wake',side:0,id:'ombi',lane:1},
         {type:'hit',lane:1,ids:['ombi','forgepup'],lifeBefore:[4,3],damage:[3,3],fallen:[false,true]}]}];
       c.addBond(ids,history,realm,'fixture-'+index);
     }
     Animyth.book.show('album');
   });
   await tap('#archiveGrid [data-card=ombi]');
   await tap('#archiveInspect [data-life=ombi]');await check('first page');await snap('book');
   const target=async page=>{
     for(let i=0;i<14;i++){
       if(await p.locator('.life-book').getAttribute('data-page')===page)return;
       await tap('[data-life-page="1"]');
     }
     assert.fail('missing page '+page);
   };
   await target('last');await check('last heart');await snap('heart');
   await tap('[data-life-wear]');
   assert.equal(await p.evaluate(()=>Animyth.collection.read().books.ombi.life.title),'last');
   await target('duo');await check('duo');await snap('duo');
   await tap('[data-life-visit]');await check('partner');
   await tap('[data-life-back]');assert.equal(await p.locator('.life-book').getAttribute('data-page'),'duo');
   await target('cover');await check('relay');await snap('relay');
   await tap('[data-life-visit]');await check('sheltered');
   assert.equal(await p.locator('.life-book').getAttribute('data-page'),'sheltered');
   await tap('[data-life-back]');assert.equal(await p.locator('.life-book').getAttribute('data-page'),'cover');
   await tap('.life-book [data-keepsake]');await p.waitForSelector('.ks-dialog[open]');
   await tap('.ks-dialog [data-exit]');await check('returned from keepsakes');
   await tap('[data-life-earned]');
   assert.equal(await p.locator('.life-book').getAttribute('data-page'),'voyage');
   await check('journey');
   const canvas=await p.evaluate(async()=>{const c=await Animyth.book.picture('ombi');return [c.width,c.height]});
   assert.deepEqual(canvas,[900,1200]);
   await tap('[data-life-close]');await p.waitForSelector('#archiveDialog[open]');
   assert.match(await p.textContent('#archiveInspect [data-life-name]'),/Last Heart/);
   assert(await p.evaluate(portal=>{
     const key='animyth.collection.v3';
     const direct=localStorage.getItem(key),sdk=localStorage.getItem('mock-animyth.save');
     return (!!Animyth.portal.active===portal) && (portal?!direct:!sdk)
       && JSON.parse(portal?JSON.parse(sdk)[key]:direct).books.ombi.life.title==='last';
   },portal));
   await p.reload({waitUntil:'domcontentloaded'});await p.waitForFunction(()=>!!window.Animyth?.collection);
   assert.equal(await p.evaluate(()=>Animyth.collection.read().books.ombi.life.title),'last');
   assert.deepEqual(errors,[]);
   if(existsSync(join(qa,name+'-error.jpg')))unlinkSync(join(qa,name+'-error.jpg'));
   console.log(name,checks.length,'OK');
   writeFileSync(join(qa,name+'.json'),JSON.stringify({name,engine,width,height,portal,realBattle,checks,errors},null,2));
 }catch(e){await snap('error');console.error((await p.locator('body').innerText()).slice(-320));throw e}
 finally{await browser.close()}
}
