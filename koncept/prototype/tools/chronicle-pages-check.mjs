// Check the in-game chapter list with a pre-Chronicle save, including its one-time sign choice.
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
const { chromium } = createRequire(import.meta.url)('playwright');
const url = new URL(process.argv[2] || 'http://127.0.0.1:8080/');
assert(['localhost','127.0.0.1','[::1]'].includes(url.hostname));
const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--enable-unsafe-swiftshader']});
try {
  const page = await browser.newPage({viewport:{width:390,height:700},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
  page.setDefaultTimeout(9000);
  const errors = [];
  page.on('pageerror',error=>errors.push(error.message));
  await page.route('**/*',r=>new URL(r.request().url()).origin===url.origin?r.continue():r.abort());
  await page.addInitScript(()=>{
    localStorage.setItem('animyth.intro.v1','1');
    localStorage.setItem('animyth.companion.v1','mossum');
    localStorage.setItem('animyth.collection.v3',JSON.stringify({starterOpened:6,matches:48,wins:42,packs:2}));
    localStorage.setItem('animyth.campaign.v1',JSON.stringify({ember:7,grove:7,bastion:7,lumen:7,veil:7,tide:7,ended:true}));
  });
  await page.goto(url.href,{waitUntil:'domcontentloaded'});
  await page.locator('#battleMenu').tap();
  await page.locator('#openStory').tap();
  await page.locator('.ch-open').tap();
  assert.equal(await page.locator('.ch-book [data-scene]').count(),43);
  const before = await page.evaluate(()=>Animyth.campaign.progress());
  await page.locator('[data-sign]').click();
  await page.locator('.chronicle [data-place=lumen]').tap();
  assert.deepEqual(await page.evaluate(()=>Animyth.campaign.progress()),{...before,place:'lumen'});
  assert.equal(await page.locator('[data-sign]').count(),0);
  await page.locator('.chronicle [data-close]').tap();
  for (const [width,height] of [[390,700],[320,520],[844,390],[1366,768]]) {
    await page.setViewportSize({width,height});
    const result = await page.evaluate(async()=>{
      await document.fonts.ready;
      const c=Animyth.campaign, errors=[], key=localStorage.getItem('animyth.campaign.v1');
      const steps=c.order.flatMap(realm=>c.paths[realm].map((s,index)=>({...s,realm,index}))).concat({realm:'tide',ending:true});
      let count=0;
      for(const step of steps){
        Animyth.chronicle.show(step,()=>{},{replay:true});
        let d;
        while((d=document.querySelector('.chronicle')) && count<160){
          count++;
          const button=d.querySelector('.ch-go');
          if (d.scrollWidth>d.clientWidth+1 || d.scrollHeight>d.clientHeight+1 || button.scrollWidth>button.clientWidth+1)
            errors.push([step.realm,step.index,d.dataset.effect,d.scrollWidth-d.clientWidth,d.scrollHeight-d.clientHeight]);
          button.click();
        }
      }
      return {count,errors,unchanged:key===localStorage.getItem('animyth.campaign.v1')};
    });
    assert.equal(result.count,111);
    assert.deepEqual(result.errors,[]);
    assert(result.unchanged);
    console.log(width,height,'All pages fit. No save changes.');
  }
  assert.deepEqual(errors,[]);
} finally { await browser.close(); }
