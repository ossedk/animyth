// Local, isolated Tide scene. This intercepts every URL and only loads local scripts, CSS and art.
// No profile, service, network, sound or hardware renderer is required.
import {createRequire} from 'node:module';
import {readFileSync,existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve,join} from 'node:path';
import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const origin='http://127.0.0.1:8653';
const css=Array.from(readFileSync(join(root,'index.html'),'utf8').matchAll(/<link rel="stylesheet" href="([^"?]+)/g),m=>m[1]);
const head=Array.from(new Set([...css,'tide.css'])).map(f=>'<link rel="stylesheet" href="'+f+'">').join('');
const scripts=['art-ready','cards','battle','campaign','tide'].map(f=>'<script src="'+f+'.js"></script>').join('');
const html='<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'+head+'<body>'+scripts+
  '<script>Animyth.experiments={enabled:()=>true};window.call=()=>{Animyth.tide.before(Animyth.campaign.node(),()=>{window.calls++})};window.calls=0</script></body>';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--mute-audio','--enable-unsafe-swiftshader']});
try {
  const page=await browser.newPage({reducedMotion:'reduce'});
  page.setDefaultTimeout(5000);
  const errors=[];
  page.on('pageerror',err=>errors.push(err.message));
  let real=false;
  await page.route('**/*',r=>{
    const url=new URL(r.request().url()), path=resolve(root,'.'+url.pathname);
    if(url.origin!==origin||(!path.startsWith(root)&&url.pathname!=='/')||r.request().method()!=='GET')return r.abort();
    if(url.pathname==='/')return real ? r.fulfill({path:join(root,'index.html')}) : r.fulfill({contentType:'text/html',body:html});
    return existsSync(path) && !url.pathname.includes('/audio/') ? r.fulfill({path}) : r.abort();
  });
  await page.goto(origin);
  async function load(index) {
    await page.evaluate(i=>{
      localStorage.setItem('animyth.campaign.v1',JSON.stringify({ember:7,grove:7,bastion:7,lumen:7,veil:7,tide:i}));
      window.call();
    },index);
    await page.waitForSelector('.tide-panel[open]');
  }
  async function check(name) {
    const {over,small}=await page.locator('.tide-panel').evaluate(d=>({
      over:d.scrollWidth-d.clientWidth,
      small:[...d.querySelectorAll('button')].filter(b=>b.getBoundingClientRect().height<44).map(b=>b.textContent)
    }));
    assert(over<=1,name+' horizontal overflow '+over);
    assert.deepEqual(small,[]);
    if(process.argv[2])await page.screenshot({path:join(process.argv[2],name+'.png')});
  }
  for(const [width,height] of [[320,568],[402,874],[844,390],[1440,900]]) {
    await page.setViewportSize({width,height});
    await load(1);await check('routes-'+width);
    await page.click('[data-tide-route="channel"]');
    await page.reload();
    assert.equal(await page.evaluate(()=>Animyth.campaign.progress().tideRoute),'channel');
    await page.evaluate(()=>window.call());
    await page.click('[data-tide-route="reef"]');
    assert.equal(await page.evaluate(()=>Animyth.campaign.progress().tideRoute),'reef');
    for(const i of [0,3,4,5,6]) {
      await load(i);
      if(i===5) {
        await page.click('[data-tide-loan]');await check('loan-'+width);
        for(const lane of [0,1,2]) await page.click('[data-tide-try="'+lane+'"]');
        assert.match(await page.locator('.tide-panel [role=status]').innerText(),/You 2/);
      }
      await page.click('[data-tide-continue]');
    }
    const before=await page.evaluate(()=>{
      document.body.insertAdjacentHTML('beforeend',Animyth.tide.haven());
      return localStorage.getItem('animyth.campaign.v1');
    });
    await page.click('[data-tide-haven]');
    await page.click('[data-tide-route="channel"]');
    await check('practice-'+width);
    for(let i=0;i<6;i++) {
      const first=page.locator('.tide-hand [data-card]:enabled').first();
      if(await first.count()){
        await first.click();
        await page.locator('.tide-panel [data-place]:enabled').first().click();
      }
      await page.click('.tide-panel [data-play]');
    }
    await page.click('[data-tide-continue]');
    assert.equal(await page.evaluate(()=>localStorage.getItem('animyth.campaign.v1')),before);
    console.log(width,height,'both routes + reload, six encounters, Skimmit, six practice rounds');
  }
  real=true;
  page.setDefaultTimeout(18000);
  await page.addInitScript(()=>{
    globalThis.AudioContext=undefined; globalThis.webkitAudioContext=undefined;
    localStorage.clear();
    localStorage.setItem('animyth.collection.v3',JSON.stringify({starterOpened:6,matches:29,wins:23,packs:2}));
    for (const k of ['intro','cardLesson','packLesson','elementLesson','awakenLesson'])localStorage.setItem('animyth.'+k+'.v1','1');
    localStorage.setItem('animyth.campaign.v1',JSON.stringify({ember:7,grove:7,bastion:7,lumen:7,veil:7,tide:1}));
  });
  for(const branch of ['reef','channel']) {
    await page.setViewportSize(branch==='reef'?{width:402,height:874}:{width:1440,height:900});
    await page.goto(origin+'/?trial=all',{waitUntil:'domcontentloaded'});
    await page.waitForSelector('.world-play');
    await page.evaluate(()=>{
      const start=Animyth.journey.start;
      Animyth.journey.start=(...args)=>{
        const state=start(...args);
        window.entrance={route:state.tide.route,first:Animyth.battle.chooseBot(state).plays[0]};
        return state;
      };
    });
    await page.click('.world-play');
    await page.waitForSelector('.tide-panel[open]');
    await check('app-'+branch);
    await page.click('[data-tide-route="'+branch+'"]');
    await page.waitForSelector('body:not(.opening) #hand button');
    const entered=await page.evaluate(()=>window.entrance);
    assert.equal(entered.route,branch);
    assert.equal(entered.first.id,branch==='reef'?'pipple':'revling');
    console.log('App',entered);
  }
  assert.deepEqual(errors,[]);
} finally { await browser.close(); }
