import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright');
const url=new URL(process.argv[2]||'http://127.0.0.1:18854/');
assert(['localhost','127.0.0.1'].includes(url.hostname));
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--use-angle=metal','--enable-unsafe-swiftshader','--mute-audio']});
try {
 for(const [width,height] of [[1440,900],[390,740],[320,568],[844,390]]){
 const touch=width<1000,errors=[],requests=[];
 const p=await browser.newPage({viewport:{width,height},isMobile:touch,hasTouch:touch,...(width===390?{userAgent:'Mozilla/5.0 (Linux; Android 16)'}:{})});
 p.setDefaultTimeout(9000);
 p.on('pageerror',err=>{errors.push(err.message);console.log(err.message)});
 p.on('request',req=>requests.push(req.url()));
 p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,115))});
 await p.route('**/*',r=>new URL(r.request().url()).origin===url.origin?r.continue():r.abort());
 const click=s=>touch?p.locator(s).first().tap():p.locator(s).first().click();
 const shot=async label=>{if(process.env.SHOTS){await p.waitForTimeout(330);await p.screenshot({path:process.env.SHOTS+'/'+label+width+'.jpg',quality:94})}};
 await p.goto(url.href,{waitUntil:'domcontentloaded'});
 await p.evaluate(()=>{
   localStorage.setItem('animyth.intro.v1','1');
   localStorage.setItem('animyth.awakener.v1',JSON.stringify({name:[3,10],outfit:'dragonscale',realm:'grove',call:'twin',sigil:'star',companion:'mossum',portrait:'assets/awakener/ready/tan-curly-chestnut-grove-mossum.webp'}));
   localStorage.setItem('animyth.collection.v3',JSON.stringify({starterOpened:6,matches:32,wins:52,cards:{forgepup:{copies:1,finish:'foil'}},bond:{forgepup:10},books:{forgepup:{motif:'moon'}},pair:'forgepup'}));
 });
 await p.reload({waitUntil:'domcontentloaded'});await p.waitForSelector('.world-dock');
 await p.evaluate(()=>document.querySelector('#rulesDialog').showModal());
 await click('#rulesTab5');
 await shot('rules-bond');
 await click('#rulesGuide');
 await p.waitForSelector('.guide-pair');
 const before=await p.evaluate(()=>JSON.stringify(Animyth.collection.read()));
 await click('[data-try-mark=spark]');await click('[data-pair-test]');
 assert.equal(await p.locator('[data-example-mark] .ks-gem').count(),2);
 assert.equal(await p.evaluate(()=>JSON.stringify(Animyth.collection.read())),before);
 await shot('match');
 await click('.chapter-bond [data-keepsake]');
 await click('.ks-panel nav [data-tab=figure]');
 await p.waitForSelector('canvas[data-ready]');
 // Android opens the light camera sheet; the pieces live in the full 3D view.
 if(await p.locator('button[data-mode]').count()){
   await p.waitForSelector('.ks-window img[src*="hero-tan-curly-chestnut-grove-mossum-o-dragonscale-views"]');
   await click('button[data-mode]');
 }
 await p.waitForSelector('[data-stand] canvas[data-ready]:not([aria-busy])');
 assert(requests.some(r=>r.includes('hero-tan-curly-chestnut-grove-mossum-o-dragonscale.glb')));
 assert.equal(await p.locator('[data-garment]').count(),4);
 await shot('figure-own');
 const slots=['cape','belt','boots','cuffs'];
 for(const field of slots)await click('[data-garment='+field+']');
 await p.waitForTimeout(450);
 assert.equal(await p.locator('[data-garment][aria-pressed=true]').count(),4);
 const calls=Number(await p.locator('.ks-stage canvas').getAttribute('data-calls'));
 // one figure mesh drawn twice (own finish, then steel) rather than five cut pieces
 assert(calls<=8&&calls>=2);
 await shot('figure-steel');
 for(let i=0;i<5;i++)await click('[data-turn="1"]');
 await shot('figure-rear');
 await click('[data-turn="0"]');
 // Every hero wears the Leaf Cloak and Shield bracers on its own skeleton.
 assert(!requests.some(r=>r.includes('leaf-cloak.glb')));
 await click('[data-garment=cape]');
 await click('[data-garment=cuffs]');
 await p.waitForSelector('canvas[data-rig=tripo]:not([data-dressing])');
 assert(requests.some(r=>r.includes('leaf-cloak.glb'))&&requests.some(r=>r.includes('shield-bracer.glb')));
 assert.equal(await p.locator('[data-garment=cape]').getAttribute('data-style'),'leaf');
 assert.equal(await p.locator('[data-garment=cuffs]').getAttribute('data-style'),'shield');
 await shot('leaf');
 await click('[data-zoom]');
 await p.waitForTimeout(300);
 await shot('face');
 await click('[data-zoom]');
 await click('[data-salute]');
 await p.waitForSelector('canvas[data-greeting]');
 await p.waitForTimeout(1600);await shot('greeting');
 await p.waitForSelector('canvas:not([data-greeting])[data-rig=tripo]',{timeout:12000});
 for(let i=0;i<5;i++)await click('[data-turn="1"]');
 await shot('leaf-back');
 await click('[data-turn="0"]');
 await click('[data-garment=belt]');
 await click('[data-store]');
 await click('[data-apply]');
 await p.locator('.ks-dialog').waitFor({state:'detached'});
 await p.reload({waitUntil:'domcontentloaded'});
 const save=await p.evaluate(()=>Animyth.collection.read());
 for(const key of slots){
   assert.equal(save.wardrobe[key],{cape:'leaf',cuffs:'shield',boots:'silver',belt:'ruby'}[key]);
   assert.equal(save.looks[0][key],save.wardrobe[key]);
 }
 assert.deepEqual(errors,[]);
 console.log(width,'passed',calls,'draw calls');
 await p.close();
 }
}finally{await browser.close()}
