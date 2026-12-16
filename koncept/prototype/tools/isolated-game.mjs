// Playwright for local visual checks. Use only a temporary profile and fulfil every GET
// directly from the game directory. No web server, service worker, analytics or audio.
import {createRequire} from 'node:module';
import {existsSync,realpathSync,statSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve,join} from 'node:path';
const {chromium}=createRequire(import.meta.url)('playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
export const origin='http://127.0.0.1:8653';
export function launch() {
  return chromium.launch({executablePath:process.env.CHROMIUM_PATH,
    args:['--mute-audio','--disable-background-networking','--enable-unsafe-swiftshader']});
}
export async function freshPage(browser,width,height,campaign,reduce=false,trial='all',beforeLoad,{clockProbe=false}={}) {
  const page=await browser.newPage({viewport:{width,height},isMobile:width<500,hasTouch:width<500,
    reducedMotion:reduce?'reduce':'no-preference',serviceWorkers:'block'});
  page.setDefaultTimeout(45000);
  const errors=[],loads=new Set();
  page.on('pageerror',err=>{errors.push(err.message);console.error(err.message);});
  page.on('response',r=>{if(r.ok())loads.add(new URL(r.url()).pathname);});
  await page.context().route('**/*',r=>{
    const url=new URL(r.request().url()), path=url.pathname==='/'?join(root,'index.html'):resolve(root,'.'+url.pathname);
    // WebKit exposes embedded GLB textures as requests for local object URLs.
    // These are already in memory and do not reach the network.
    if(url.protocol==='blob:'&&url.origin===origin)return r.continue();
    const clock=clockProbe && url.pathname==='/assets/audio/live-clock.wav';
    if(url.origin!==origin||!path.startsWith(root)||r.request().method()!=='GET'||(!clock && url.pathname.includes('/audio/')))return r.abort();
    return existsSync(path)&&realpathSync(path).startsWith(root)&&statSync(path).isFile()?r.fulfill({path}):r.abort();
  });
  await page.addInitScript(({progress,clockProbe})=>{
    if (!clockProbe) globalThis.AudioContext=globalThis.webkitAudioContext=undefined;
    else {
      // The clock test measures the actual output mix just before this hard mute.
      // Only a zero-gain node can reach the device, including in WebKit.
      const connect=AudioNode.prototype.connect;
      AudioNode.prototype.connect=function(node,...args){
        if(node!==this.context.destination)return connect.call(this,node,...args);
        const silent=this.context.createGain();
        silent.gain.value=0;
        const meter=this.context.createAnalyser();
        meter.fftSize=8192;
        window.clockMeter=meter;
        connect.call(this,meter);
        connect.call(meter,silent);
        connect.call(silent,node);
        return node;
      };
    }
    HTMLMediaElement.prototype.play=async function(){this.muted=true};
    if(localStorage.getItem('trial-setup'))return;
    localStorage.setItem('trial-setup','yes');
    localStorage.setItem('animyth.collection.v3',JSON.stringify({starterOpened:6,matches:29,wins:23,packs:2}));
    for(const k of ['intro','cardLesson','packLesson','elementLesson','awakenLesson'])localStorage.setItem('animyth.'+k+'.v1','1');
    localStorage.setItem('animyth.campaign.v1',JSON.stringify(progress));
  },{progress:campaign,clockProbe});
  if(beforeLoad)await beforeLoad(page);
  await page.goto(origin+(trial?'/?trial='+encodeURIComponent(trial):'/'),{waitUntil:'domcontentloaded'});
  await page.waitForSelector('.world-play');
  return {page,errors,loads};
}
