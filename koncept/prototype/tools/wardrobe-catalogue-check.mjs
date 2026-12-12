// Verify the public surface without sending player data or calling external services.
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const {chromium}=createRequire(import.meta.url)('playwright');
const site=new URL(process.argv[2]||'http://127.0.0.1:18855/');
assert(['localhost','127.0.0.1'].includes(site.hostname));
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--enable-unsafe-swiftshader','--mute-audio']});
const errors=[];
try {
 const p=await browser.newPage({viewport:{width:1440,height:900}});
 await p.route('**/*',r=>new URL(r.request().url()).origin===site.origin?r.continue():r.abort());
 // Chromium may abort a cross-document view transition when automation navigates
// mid-animation. It carries no stack and does not come from page code.
p.on('pageerror',e=>{if(!/^Transition was aborted/.test(e.message)||e.stack?.includes('.js'))errors.push(e.message)});
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 const shot=async label=>{if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/catalogue-'+label+'.jpg',quality:94})};
 await p.goto(site.href,{waitUntil:'domcontentloaded'});
 await p.locator('a[href="awakener/#studio"]').first().click();
 await p.waitForSelector('#studio');
 assert.equal(await p.locator('script[src*="wardrobe.bundle"]').count(),0);
 const {forge,cards,outfits}=await p.evaluate(()=>JSON.parse(document.querySelector('#studio-catalogue').textContent));
 for(const [id,card] of Object.entries(cards)){
   const page=await readFile(new URL('../site/legends/'+id+'/index.html',import.meta.url),'utf8');
   assert(page.includes('awakener/?legend='+id+'#studio'),id);
   assert((await readFile(new URL('../assets/'+card.art,import.meta.url))).length>0);
 }
 const roster=JSON.parse(await readFile(new URL('../assets/awakener/ready.json',import.meta.url),'utf8'));
 for(const hero of roster)for(const id of Object.keys(outfits)){
   const key=[hero.skin,hero.hair,hero.color,hero.realm,hero.companion].join('-')+(id===hero.realm?'':'-o-'+id);
   assert((await readFile(new URL('../assets/awakener/ready/'+key+'.webp',import.meta.url))).length>0,key);
 }
 console.log(roster.length*Object.keys(outfits).length,'painted outfit combinations present.');
 const gears=[];
 for(const a of Object.keys(forge.materials))for(const b of Object.keys(forge.shapes))for(const c of forge.realms)gears.push(a+'-'+b+'-'+c);
 assert.equal(gears.length,480);
 const checks=await p.evaluate(async keys=>{
   const broken=[];
   for(let i=0;i<keys.length;i+=8)await Promise.all(keys.slice(i,i+8).map(async key=>{
     const image=new Image();image.src='/assets/awakener/forge/'+key+'.webp';
     try{await image.decode()}catch{broken.push(key)}
   }));
   return broken;
 },gears);
 assert.deepEqual(checks,[]);
 console.log('All 480 forge combinations decode and all 150 Legend pages link to the right species.');
 await p.goto(new URL('awakener/?legend=forgepup#studio',site).href,{waitUntil:'domcontentloaded'});
 await p.evaluate(()=>localStorage.setItem('animyth.collection.v3','unchanged'));
 await p.waitForSelector('.ks-dialog[open] [data-field=legend]');
 assert.equal(await p.locator('[data-field=legend]').inputValue(),'forgepup');
 assert.match(await p.locator('.ks-memory').textContent(),/Round 5 .*Mirrow/);
 await p.keyboard.press('Escape');
 await p.locator('.ks-dialog').waitFor({state:'detached'});
 assert(await p.locator('[data-try-studio]').evaluate(el=>document.activeElement===el));
 await p.locator('[data-try-studio]').click();
 assert.equal(await p.locator('[data-field=legend]').inputValue(),'forgepup');
 assert.equal(await p.locator('script[src*="wardrobe.bundle"]').count(),0);
 for(const id of Object.keys(cards)){
   await p.selectOption('[data-field=legend]',id);
   await p.locator('.ks-frame img').evaluate(image=>image.decode());
   assert.equal(await p.locator('.ks-frame img').getAttribute('alt'),cards[id].name);
 }
 await p.selectOption('[data-field=legend]','forgepup');
 await shot('forgepup');
 await p.locator('nav [data-tab=figure]').click();
 for(const [i,key] of ['dragonscale','grove','veil'].entries()){
   if(i===2)await p.selectOption('[data-field=hero]',{index:1});
   await p.locator('[data-cloak='+key+']').click();
   await p.waitForSelector('canvas[data-ready]');
   await p.waitForSelector('.ks-seal:not([hidden])');
   await p.waitForTimeout(300);
   await shot(key);
   const calls=await p.locator('.ks-stage canvas').getAttribute('data-calls');
   assert(Number(calls)>0 && Number(calls)<=8);
   await p.locator('[data-turn="1"]').first().click();
   await p.waitForTimeout(230);await shot(key+'-side');
   for(let turn=0;turn<4;turn++)await p.locator('[data-turn="1"]').first().click();
   await p.waitForSelector('.ks-seal',{state:'hidden'});
   await p.locator('[data-turn="0"]').click();
   console.log(key,calls,'draw calls with brooch');
 }
 await p.keyboard.press('Escape');
 assert.equal(await p.evaluate(()=>localStorage.getItem('animyth.collection.v3')),'unchanged');
 assert.deepEqual(errors,[]);
}finally{await browser.close()}
