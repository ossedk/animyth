// Exercise the real Rules control in both engines. All requests are intercepted.
// No production calls, original player profiles, speaker output or saved identifiers.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {existsSync,realpathSync,statSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {launch} from './isolated-game.mjs';
import {mutePage} from './local-rival-test.mjs';

const root=realpathSync(resolve(import.meta.dirname,'..'));
const {webkit}=createRequire(import.meta.url)('playwright');
const origin='https://play.animyth.gg';
for (const [width,height,phone] of [[1366,768,false],[402,714,true],[320,568,true]]) {
  const browser=phone ? await webkit.launch() : await launch();
  const page=await browser.newPage({viewport:{width,height},isMobile:phone,hasTouch:phone,
    serviceWorkers:'block',reducedMotion:'reduce'});
  const calls=[], errors=[];
  page.setDefaultTimeout(18000);
  const hit=async selector=>page.locator(selector).first()[phone?'tap':'click']();
  const snap=async label=>{if(process.env.QA_DIR)await page.screenshot({
    path:join(process.env.QA_DIR,'consent-'+width+'-'+label+'.jpg'),quality:90});};
  page.on('pageerror',err=>errors.push(err.message));
  await mutePage(page);
  await page.route('**/*',async r=>{
    const req=r.request(),url=new URL(req.url());
    if(url.protocol==='data:' || (url.protocol==='blob:' && url.origin===origin))return r.continue();
    if(url.origin!==origin)return r.abort();
    if(url.pathname==='/painter/rival/count'){
      const headers=await req.allHeaders();
      calls.push({payload:req.postDataJSON(),cookie:headers.cookie,referrer:headers.referer,origin:headers.origin});
      return r.fulfill({json:{counted:1}});
    }
    const path=resolve(root,'.'+url.pathname+(url.pathname==='/'?'index.html':''));
    if(req.method()!=='GET'||url.pathname.includes('/audio/')||!existsSync(path)||
       !realpathSync(path).startsWith(root+'/')||!statSync(path).isFile()) return r.abort();
    return r.fulfill({path});
  });
  const control='#rulesDialog .playtest';
  const check=page.locator(control+' input');
  const bottom=page.locator(control+' button');
  const ask=async()=>{
    if(!await page.locator('#openRules').isVisible())await hit('#battleMenu');
    await hit('#openRules');
    await page.waitForSelector(control);
  };
  const emit=()=>page.evaluate(()=>{
    Animyth.funnel.count('solo_round');
    Animyth.funnel.count('campaign_ember_1_start');
    Animyth.funnel.count('private-value');
  });
  try {
    await page.goto(origin+'/?trial=control&utm_source=secret',{waitUntil:'domcontentloaded'});
    await hit('[data-starter=mossum]');
    await hit('.first-confirm');
    await page.waitForSelector('.is-planned');
    await ask();
    assert.equal(await check.isChecked(),false);
    assert(!await bottom.isVisible());
    await hit(control+' summary');
    await snap('off');
    await emit();
    await page.evaluate(()=>document.querySelector('.playtest input').click());
    assert(!await check.isChecked());
    assert.deepEqual(calls,[]);
    await hit(control+' label');
    assert(await check.isChecked());
    assert(await bottom.isVisible());
    await page.waitForTimeout(100);
    assert.deepEqual(calls,[]);
    await snap('on');
    const metrics=()=>calls.flatMap(c=>c.payload.events);
    const press=async (round,total) => {
      await hit('#commit');
      if (round===total) return page.waitForSelector('#resultDialog[open]');
      await page.waitForFunction(([n,count])=>document.querySelector('#rounds').textContent.includes(n+'/'+count)
        && !document.querySelector('#commit').disabled,[round+1,total]);
    };
    // Adult opt-in occurred after the first placement. Its start must never
    // be reconstructed from a checkpoint. Only subsequent events are sent.
    await hit(control+' summary');
    await hit('#rulesDialog .close');
    await press(1,3);
    await page.waitForSelector('#roundCoach[data-second]');
    await hit('#hand button:not([aria-disabled])');
    await hit('.rear-slot .placement-target');
    await press(2,3);
    await press(3,3);
    await hit('#rematch');
    await page.waitForSelector('body:not(.opening) #hand button');
    await ask();
    assert.deepEqual(metrics(),['solo_round','solo_active','solo_round','solo_round','solo_win',
      'campaign_ember_1_win','solo_start','campaign_ember_2_start']);
    assert(calls.every(c=>c.cookie===undefined && c.referrer===undefined && c.origin===origin &&
      Object.keys(c.payload).join()==='events'));
    await hit(control+' button');
    assert(!await check.isChecked());
    const total=calls.length;
    await emit();
    await hit('#rulesDialog .close');
    await press(1,4);
    await ask();
    assert.equal(calls.length,total);
    await hit(control+' summary');
    await hit(control+' label');
    assert(await check.isChecked());
    await page.reload({waitUntil:'domcontentloaded'});
    await page.waitForSelector(control+' input',{state:'attached'});
    assert(!await check.isChecked());
    await emit();
    assert.equal(calls.length,total);
    assert.deepEqual(await page.context().cookies(),[]);
    assert.deepEqual(await page.evaluate(()=>[...Object.keys(localStorage),...Object.keys(sessionStorage)]
      .filter(k=>/funnel|consent|playtest|animyth-local.start|animyth-trail/.test(k))),[]);
    assert.deepEqual(errors,[]);
    console.log('PASS',width,'first journey, optional adult choice, withdrawal, reload and payload');
  }catch(e){await snap('failure');console.error(calls.map(c=>[c.payload.events,c.origin]));throw e;}
  finally{await browser.close();}
}
