// A whole match on a computer or a phone, and what is left of it: marks on the bridges, rivals who meet again, and the
// best duel seen once more, filmed, skipped and put away. Silent, in a temporary profile.
//   node tools/encore-check.mjs [desktop|phone] [folder for pictures]
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
import {freshPage,origin} from './isolated-game.mjs';
const {chromium}=createRequire(import.meta.url)('playwright');
const [size='desktop',out]=process.argv.slice(2),[width,height]=size==='phone'?[402,714]:[1366,768];
if(out)mkdirSync(out,{recursive:true});
const root=fileURLToPath(new URL('../',import.meta.url));
const app=readFileSync(root+'app.js','utf8').replace('Animyth.ui = {',`Animyth.ui = {
 enterChamber, info:()=>({round:state.round,outcome:state.outcome,resolving}),
 auto(){const p=battle.choosePlan(state,0);plans=p.plays;wake=p.wake??null;call=p.call??null;selected=null;callPick=false;render()},
 deal(d,f){step=null;activeSolo=false;hush();let n=11;state=battle.createMatch(0,{deck:d,foe:f,bridges:true,wayHome:true,random:()=>{n=(n*1664525+1013904223)%4294967296;return n/4294967296}});plans=[];render();},`);
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--mute-audio','--disable-background-networking','--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist']});
const {page,errors}=await freshPage(browser,width,height,{ember:6},false,'',async p=>{
  await p.addInitScript(()=>{globalThis.AnimythWayHome=true});
  await p.route(origin+'/app.js?*',r=>r.fulfill({contentType:'text/javascript',body:app}));
});
page.on('console',m=>{if(m.type()==='error'&&!/Failed to load/.test(m.text()))errors.push(m.text().slice(0,300))});
const photo=async name=>{if(out)await page.screenshot({path:`${out}/${size}-${name}.jpg`,type:'jpeg',quality:82})};
await page.evaluate(()=>{Animyth.world.close();Animyth.ui.enterChamber()});
await page.waitForSelector('#hand button');await page.waitForFunction(()=>Animyth.arena?.stats()?.triangles>100);
await page.evaluate(async()=>{
  const mine='ombi rillik kazrith cindrel solarch prismane mossum revling leviarch wicket brontik hushwing'.split(' '),
    theirs='skifer nyxie calderon lunessa solette archonel plumm murkit tuffel sparrax astralon bulo'.split(' ');
  Animyth.ui.deal(mine,theirs);await Animyth.arena.prepare([...mine,...theirs]);
  window.seen=[];const A=Animyth.arena,sync=A.sync.bind(A);
  A.sync=(view,phase,...rest)=>{const answer=sync(view,phase,...rest);if(phase?.name==='clash')seen.push(...phase.events.map(hit=>[view.round,hit.lane,hit.ids.join('×'),hit.damage.join('/'),hit.greeting??'-',Boolean(hit.brief)]));return answer};
  window.frames=[];let last=performance.now();(function tick(now){frames.push(now-last);last=now;requestAnimationFrame(tick)})(last);
});
for(const part of ['decidingBridge','tableOf','hurry','settled','finale'])assert.equal(await page.evaluate(name=>typeof Animyth.arena[name],part),'function',part);
const marks=[];
for(let round=1;round<=9;round++){
  if((await page.evaluate(()=>Animyth.ui.info())).outcome!==null)break;
  await page.evaluate(()=>Animyth.ui.auto());await page.waitForTimeout(150);await page.click('#commit');
  await page.waitForFunction(r=>{const i=Animyth.ui.info();return i.outcome!==null||(!i.resolving&&i.round>r)},round,{timeout:45000});
  marks.push(await page.evaluate(()=>Animyth.arena.marks().map(mark=>mark.kind)));
  await page.waitForTimeout(500);if(round>=5)await photo('round-'+round);
}
const frames=(await page.evaluate(()=>frames.slice(2))).sort((a,b)=>a-b),pace={median:frames[frames.length>>1],p99:frames[Math.floor(frames.length*.99)],slow:frames.filter(f=>f>50).length,all:frames.length};
console.log('duels',JSON.stringify(await page.evaluate(()=>seen)));console.log('marks',JSON.stringify(marks));console.log('frames',JSON.stringify(pace));
assert.ok(marks.at(-1).length>0,'heavy blows leave marks');assert.ok(marks.at(-1).length<=24);
for(let i=1;i<marks.length;i++)assert.ok(marks[i].length>=Math.min(marks[i-1].length,8),'marks stay for the whole match');
await page.waitForSelector('#resultDialog[open]');await page.waitForSelector('#watchBest');await page.waitForTimeout(700);
await page.locator('#watchBest').scrollIntoViewIfNeeded();await photo('offer');
// A pressed machine: the recorder is slow to begin. The duel waits for it, so the clip is still whole.
await page.evaluate(()=>{const start=MediaRecorder.prototype.start;MediaRecorder.prototype.start=function(...a){MediaRecorder.prototype.start=start;setTimeout(()=>start.apply(this,a),700)}});
await page.click('#watchBest');await page.waitForSelector('.reel-view[open]');
for(let n=0;n<7;n++){await page.waitForTimeout(500);await photo('reel-'+n)}
await page.waitForSelector('[data-reel=done]:not([hidden])',{timeout:15000});
const clip=await page.waitForSelector('[data-reel=save]:not([hidden])',{timeout:6000}).then(()=>true,()=>false);
assert.ok(clip,'the duel can be kept as a clip');
if(size==='desktop'){const [file]=await Promise.all([page.waitForEvent('download'),page.click('[data-reel=save]')]);const path=(out??process.env.TMPDIR??'/tmp')+'/'+file.suggestedFilename();await file.saveAs(path);const bytes=readFileSync(path).length;console.log('clip',path,bytes);assert.ok(bytes>50000)}
await photo('reel-end');
await page.click('[data-reel=again]');await page.waitForTimeout(700);
const cut=Date.now();await page.click('[data-reel=skip]');await page.waitForSelector('[data-reel=done]:not([hidden])');assert.ok(Date.now()-cut<900,'a tap ends it at once');
await page.click('[data-reel=done]');await page.waitForSelector('.reel-view',{state:'detached'});
assert.deepEqual(await page.evaluate(()=>Animyth.arena.marks().map(mark=>mark.kind)),marks.at(-1),'the board is put back as it was');
assert.ok(await page.evaluate(()=>document.querySelector('#arenaStage').isConnected&&!document.querySelector('.reel-view')&&document.querySelector('#resultDialog').open));
await page.emulateMedia({reducedMotion:'reduce'});assert.equal(await page.evaluate(()=>Animyth.arena.bestDuel()),null,'nothing moves for those who asked for calm');
assert.deepEqual(errors,[]);console.log('ok',size);await browser.close();
