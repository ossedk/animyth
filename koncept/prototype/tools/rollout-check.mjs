// UI-level test. Every HTTP request is fulfilled by a fixture or the in-memory service.
import { existsSync, statSync, mkdirSync } from 'node:fs';
import { join,resolve } from 'node:path';
import { randomUUID } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { cohorts } from './cohorts.mjs';
import assert from 'node:assert/strict';
import {launch,origin} from './isolated-game.mjs';
process.env.RIVAL_DB=':memory:';
process.env.RIVAL_MAIL='off';
process.env.RIVAL_ADMIN_KEY=randomUUID();
const {handle}=await import('./rival-server.mjs');
const dir=resolve(process.argv[2]||'../../reports/Animyth-49');mkdirSync(dir,{recursive:true});
const today=new Date(Date.now()-10*86400000).toISOString().slice(0,10);
// Keep coverage for the read-only historical archive without asking a
// client to create tracking records or re-enabling a retired endpoint.
const archive = new DatabaseSync(':memory:');
const history = cohorts(archive);
const store = archive.prepare('insert into cohorts(start,arm,form,source,step,n) values(?,?,?,?,?,?)');
for(const [arm,source,form] of [['A','portal','mobile'],['A0','site','desktop'],['challenge','site','mobile']]){
  const steps=arm==='challenge'?['challenge','picked','continue','played']:['start','first','result','won','pack','second','d1','d7','error'];
  for(const step of steps) store.run(today,arm,form,source,step,step==='error'?4:18);
}
const historical = history.report(Date.now());
archive.close();
const browser=await launch();
try{
 for(const [width,height] of [[402,714],[1440,900]]){
  const p=await browser.newPage({viewport:{width,height},isMobile:width<500,hasTouch:width<500,reducedMotion:'reduce'});
  const errors=[];
  p.setDefaultTimeout(15000);
  p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
  await p.addInitScript(()=>{globalThis.AudioContext=globalThis.webkitAudioContext=undefined;
     HTMLMediaElement.prototype.play=async function(){this.muted=true}});
  await p.route('**/*',r=>{
    const url=new URL(r.request().url());
    if(url.href==='http://127.0.0.1:8766/rival/admin/stats'){
      const headers={'access-control-allow-origin':origin,'access-control-allow-headers':'content-type, authorization','access-control-allow-methods':'POST, OPTIONS'};
      if(r.request().method()==='OPTIONS')return r.fulfill({status:200,headers});
      const [status,data]=handle('POST','/admin/stats',r.request().postDataJSON(),{headers:r.request().headers()});
      if (status===200) data.cohorts=historical;
      return r.fulfill({json:data,status,headers});
    }
    if (url.pathname.endsWith('/rival/count')) errors.push('Unexpected browser counter');
    if(url.origin!==origin || r.request().method()!=='GET')return r.abort();
    const path=resolve('.'+url.pathname+(url.pathname.endsWith('/')?'index.html':''));
    return path.startsWith(process.cwd()+'/')&&existsSync(path)&&statSync(path).isFile()?r.fulfill({path}):r.abort();
  });
  const snap=id=>p.screenshot({path:join(dir,'rollout-'+width+'-'+id+'.jpg'),quality:86});
  try{
   await p.goto(origin+'/admin/');await p.fill('#key',process.env.RIVAL_ADMIN_KEY);await p.press('#key','Enter');
   if(await p.locator('#archive:not([open])').count())await p.locator('#archive summary').click();
   await p.waitForSelector('#mature-cohorts tr:nth-child(3)');await p.locator('#mature-cohorts').scrollIntoViewIfNeeded();
   const table=await p.innerText('#cohorts');
   assert(table.includes('CrazyGames')&&table.includes('Mobil')&&table.includes('Desktop')&&table.includes('<10'));
   assert((await p.innerText('#mature-cohorts')).includes('18 / 18'));
   assert((await p.innerText('#challenges')).includes('18'));
   await snap('admin');
   await p.locator('[data-days="7"]').click();await p.waitForFunction(()=>document.querySelector('#mature-cohorts').textContent.includes('For få'));
   for(const study of ['shell','reed']){
     await p.goto(origin+'/?study='+study+'&trial=control');
     await p.waitForSelector('.echo-bridges button');
     const button=k=>p.locator('[data-echo="'+k+'"]');
     assert.equal(await button('share').count(),0);
     await button(0).click();await button('check').click();
     const before=await p.innerText('.echo-caption');
     assert.equal(before,'West Gate');assert(await button(1).isDisabled());
     await snap('blind-'+study);
     await button('show').click();await button('skip').click();
     assert.equal((await p.innerText('.echo-text')).startsWith('Exactly.'),study==='reed');
     await button('back').click();
     assert(await p.locator('.echo-album').isVisible());
   }
   await p.goto(origin+'/?challenge=wave-3&trial=control');
   await p.waitForSelector('.intro-skip');
   assert.equal(await p.locator('.echo-view').count(),0);
   assert.deepEqual(await p.context().cookies(),[]);
   assert.deepEqual(await p.evaluate(() => Object.keys(localStorage).filter(k=>
     /^animyth(?:-local\.start|-trail:|\.trail\.|\.funnel\.)/.test(k))),[]);
   assert.deepEqual(errors,[]);
   console.log(width,'admin • masked cells • mature periods • two blind problems • unknown link OK');
  }catch(e){await snap('failure');throw e}
  finally{await p.close()}
 }
}finally{await browser.close()}
