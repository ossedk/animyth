// Local renderer rehearsal. Exercise all environments and Calls against real rigs,
// independently of random draws, without changing any player saves.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright');
const url=new URL(process.argv[2]||'http://127.0.0.1:8080/');
assert(['localhost','127.0.0.1','[::1]'].includes(url.hostname));
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--enable-unsafe-swiftshader']});
const errors=[];
try {
 const p=await browser.newPage({viewport:{width:1280,height:720}});
 p.setDefaultTimeout(30000);
 p.on('pageerror',err=>errors.push(err.message));
 p.on('console',x=>{if(/WebGLProgram|GL_INVALID|shader error/i.test(x.text()))errors.push(x.text())});
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 await p.route('**/*',r=>new URL(r.request().url()).origin===url.origin?r.continue():r.abort());
 await p.addInitScript(()=>{
   localStorage.setItem('animyth.collection.v3',JSON.stringify({starterOpened:6,matches:9,wins:4,packs:2}));
   for(const k of ['intro','cardLesson','packLesson','elementLesson','awakenLesson'])localStorage.setItem('animyth.'+k+'.v1','1');
 });
 await p.goto(new URL('?place=lumen',url).href,{waitUntil:'domcontentloaded'});
 await p.locator('.world-play').click();
 await p.waitForSelector('#arenaStage[data-renderer=ready]');
 const styles=await p.evaluate(async()=>{
    const a=Animyth.arena;
    await a.prepare(['mossum','solarch','rillik','ombi','wispin','duskit']);
    a.setSpeed(2);
    return Object.keys(Animyth.cards).map(id=>a.style(id).kind);
 });
 assert(styles.every(Boolean));
 console.log(styles.length,'legend styles resolved');
 const snap=async label=>{if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/'+label+'.jpg',quality:92})};
 const realms=['lumen','tide','grove','bastion','veil','ember'];
 for(const [i,realm] of realms.entries()){
    if(i===3)await p.setViewportSize({width:390,height:720});
    const kind=['twin','restore','guard','gale','crest','twin'][i];
    const lane=[1,0,2,1,2,0][i];
    await p.evaluate(({realm,lane,i})=>{
      const a=Animyth.arena;
      a.setPlace(realm);
      const side=id=>({points:3,board:[0,1,2].map(n=>n===lane?[{id,life:5,power:3,awake:false}]:[])});
      window.sceneCheck={round:i+1,rounds:6,outcome:null,sides:i===4?[side('wispin'),side('duskit')]:[side(i%2?'rillik':'mossum'),side(i%2?'ombi':'solarch')]};
      a.sync(window.sceneCheck);
    },{realm,lane,i});
    await p.waitForTimeout(1000);
    await p.evaluate(({kind,lane})=>{
      const a=Animyth.arena,view=window.sceneCheck;
      const event={type:'call',kind,lane,side:0,ids:kind==='crest'?[]:[view.sides[kind==='gale'?1:0].board[lane][0].id]};
      a.sync(view,{name:'call',events:[event]});
      a.cast(event);
    },{kind,lane});
    await p.waitForTimeout(175);
    await snap('cast-'+realm);
    await p.evaluate(({kind,lane})=>{
      const a=Animyth.arena,view=window.sceneCheck;
      const hit={type:'hit',lane,ids:view.sides.map(s=>s.board[lane][0].id),lifeBefore:[5,5],damage:[2,4],fallen:[false,false]};
      if(kind==='guard'){hit.guarded=[true,false];hit.damage[0]=6}
      if(kind==='twin')hit.twin=[true,false];
      a.sync(view,{name:'clash',events:[hit]});
    },{kind,lane});
    const label=await p.locator('#cinemaLabel').textContent();
    assert(!/undefined|^\s*·|·\s*$/.test(label), 'Incomplete duel caption: '+label);
    if(i===4) assert(label.startsWith('Wispin ')&&label.includes(' · Duskit'),label);
    await p.waitForTimeout(550);
    await snap('clash-'+realm);
    const stats=await p.evaluate(async()=>{
      const a=Animyth.arena;
      a.hurry();await a.settled();
      a.sync(window.sceneCheck);
      return a.stats();
    });
    assert(stats?.triangles>0);
    console.log(realm,kind,stats.calls,'calls');
    assert.deepEqual(errors,[]);
 }
}finally{await browser.close()}
