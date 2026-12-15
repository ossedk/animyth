// Optional poster regeneration. Capture the empty playable Ashbridge from
// the game itself. Never replace a reviewed poster as part of a routine build.
import {launch,origin} from './isolated-game.mjs';
import {existsSync} from 'node:fs';
import {resolve,join} from 'node:path';
import assert from 'node:assert/strict';
const dir=process.argv[2];assert(dir,'Pass a temporary directory to inspect both captures first');
const browser=await launch();
try{
 for(const [w,h,mobile] of [[402,714,true],[1440,900,false]]){
  const viewport={width:w,height:h};
  const page=await browser.newPage({viewport,screen:viewport,deviceScaleFactor:mobile?2:1,isMobile:mobile,hasTouch:mobile,reducedMotion:'reduce'});
  page.setDefaultTimeout(22000);
  await page.addInitScript(()=>{globalThis.AudioContext=globalThis.webkitAudioContext=undefined;HTMLMediaElement.prototype.play=async()=>{}});
  await page.route('**/*',r=>{
    const url=new URL(r.request().url()),path=resolve(url.pathname==='/'?'index.html':'.'+url.pathname);
    if(url.origin!==origin||!path.startsWith(process.cwd()+'/')||!existsSync(path)||r.request().method()!=='GET')return r.abort();
    return r.fulfill({path});
  });
  await page.goto(origin+'/?trial=A');await page.waitForSelector('.first-bridge');
  await page.waitForSelector('#arenaStage[data-renderer="ready"][data-live="1"]');
  await page.waitForTimeout(1200);
  assert.equal(await page.locator('#arenaStage').getAttribute('data-legends')||'','');
  await page.addStyleTag({content:'html body *:not(#arenaCanvas){visibility:hidden!important}html body #arenaCanvas{visibility:visible!important;opacity:1!important}'});
  await page.screenshot({path:join(dir,'ashbridge-'+(mobile?'portrait':'wide')+'.jpg'),type:'jpeg',quality:90});
  await page.close();
 }
}finally{await browser.close()}
