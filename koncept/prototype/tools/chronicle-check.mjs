// Run against a local build. Reconstruct the last turn from legal plans, never from a saved outcome.
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const url = new URL(process.argv[2] || 'http://127.0.0.1:8080/');
assert(['localhost','127.0.0.1','[::1]'].includes(url.hostname));
let starter;
globalThis.Animyth = { intro:{ companion:()=>starter } };
for (const f of ['cards','battle','campaign']) require('../'+f+'.js');
const { campaign:c, starterDeck:deck, battle } = Animyth;
const cases = [
  ['veil',3,'ombi','missing',17], ['veil',3,'rillik','missing',1], ['veil',3,'mossum','missing',1],
  ['bastion',6,'ombi','bridges',2], ['bastion',6,'mossum','card',1], ['tide',6,'rillik','win',11],
  ['lumen',3,'ombi','loss',14], ['lumen',3,'mossum','draw',62], ['veil',3,'mossum','loss',9],
];
function fixture([realm,i,pal,mode,seed]) {
  starter = pal;
  const n = Math.min(4,c.order.indexOf(realm)), gifts = ['bold','steadfast'];
  const builds = [[],['bold'],['bold','steadfast'],['scout','vanguard'],['caller','mender','stand']];
  const calls = [null,null,'gale','guard','twin'];
  let x = seed;
  const config = {...c.paths[realm][i].match(),deck,place:realm,keeper:0,gifts:[gifts,builds[n]],
    calls:['guard',calls[n]],realms:['ember',realm],random:()=>((x=(Math.imul(x,1664525)+1013904223)>>>0)/4294967296)};
  let state = battle.createMatch(0,config);
  const rounds = [];
  while (state.outcome === null) {
    const plan = battle.choosePlan(state,0);
    rounds.push(plan);
    state = battle.resolveRound(state,[plan,battle.chooseBot(state,plan)],false).state;
  }
  assert.equal(state.outcome,mode === 'loss' ? -1 : mode === 'draw' ? 0 : 1);
  if (mode === 'missing') assert(!state.history.some(r=>r.events.some(e=>e.type==='play' && e.id===c.rivalPal() && e.side===1)));
  const campaign = Object.fromEntries(c.order.map((id,j)=>[id,id===realm ? i : j<c.order.indexOf(realm) ? 7 : 0]));
  const solo = {id:'17777777-2',index:0,path:realm+'-'+i,realm:'ember',call:'guard',seed,gifts,deck,plan:rounds.pop(),rounds};
  return {campaign,solo,pal};
}
const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--enable-unsafe-swiftshader']});
try {
  for (const [j,test] of cases.entries()) {
    const [realm,i,pal,mode] = test, touch = j%2 === 0;
    const page = await browser.newPage({viewport:touch?{width:390,height:700}:{width:1366,height:768},isMobile:touch,hasTouch:touch,reducedMotion:'reduce'});
    const errors = [];
    page.setDefaultTimeout(18000);
    page.on('pageerror',err=>{errors.push(err.message);console.error(err.stack)});
    await page.route('**/*',r=>new URL(r.request().url()).origin===url.origin?r.continue():r.abort());
    await page.addInitScript(({campaign,solo,pal})=>{
      if(localStorage.getItem('animyth.intro.v1')) return;
      const put=(key,o)=>localStorage.setItem('animyth.'+key+'.v1',JSON.stringify(o));
      for(const k of ['intro','cardLesson','packLesson','elementLesson','awakenLesson'])put(k,1);
      put('campaign',campaign); put('solo',solo);
      localStorage.setItem('animyth.companion.v1',pal);
      put('awakener',{name:[3,10],realm:'ember',call:'guard',sigil:'star',companion:pal,portrait:'assets/awakener/ready/tan-curly-chestnut-grove-mossum.webp'});
      localStorage.setItem('animyth.collection.v3',JSON.stringify({starterOpened:6,deck:solo.deck,matches:48,wins:52,cards:Object.fromEntries(solo.deck.map(id=>[id,{copies:1,finish:'standard'}]))}));
    },fixture(test));
    const click = selector => touch ? page.locator(selector).first().tap() : page.locator(selector).first().click();
    const shot = async name=>{if(process.env.SHOTS)await page.screenshot({path:process.env.SHOTS+'/'+name+'.png'})};
    const save = ()=>page.evaluate(()=>Animyth.campaign.progress());
    const next = ()=>click('.ch-go');
    try {
      await page.goto(url.href,{waitUntil:'domcontentloaded'});
      await click('.world-play');
      await page.waitForSelector('.ch-witness');
      if(mode==='missing') assert.equal(await page.locator('.ch-witness img').getAttribute('alt'), Animyth.cards[c.rivalPal()].name);
      if(j<2)await shot('rescue-'+j);
      await click('#commit');
      await page.waitForSelector('.chronicle[open],#resultDialog[open]',{timeout:60000});
      if(mode==='missing'){
        assert.equal(await page.locator('.chronicle').getAttribute('data-effect'),'call');
        await next();
        assert.match(await page.locator('.ch-shell p').textContent(),new RegExp(Animyth.cards[pal].name));
        await next(); await next();
      }
      if(realm==='lumen'){
        assert.equal(await page.locator('.chronicle').getAttribute('data-effect'),'silence');
        await next();await next();
      }
      if(realm==='bastion'){
        assert.equal((await save()).routes.bastion,mode);
        await next(); await click('.chronicle [data-next]'); await next(); await next();
      }
      if(realm==='tide'){
        await next(); await click('.chronicle [data-place=grove]');
        await page.reload({waitUntil:'domcontentloaded'});
        await next();
        assert.match(await page.locator('.ch-sign').textContent(),/My little door/);
        await next();await next();await next();
        await click('.world-play'); await page.waitForSelector('.ch-go');
        for(let k=0;k<4;k++)await next();
        await page.reload({waitUntil:'domcontentloaded'});
        await click('.world-play');
        await page.waitForSelector('[data-effect=silence]');
        for(let k=4;k<7;k++)await next();
        await click('.ch-first');await next();await next();
        await page.waitForSelector('.ch-haven');
        assert.equal((await save()).ended,true);
        const snapshot=()=>page.evaluate(()=>['campaign.v1','collection.v3','companion.v1'].map(id=>localStorage.getItem('animyth.'+id)));
        const before=await snapshot();
        await click('.ch-haven');await click('[data-scene=ending]');await next();await click('.chronicle [data-skip]');await click('.chronicle [data-close]');
        assert.deepEqual(await snapshot(),before);
      } else {
        await page.waitForSelector('#resultDialog[open]');
        const won = !['loss','draw'].includes(mode);
        assert.equal((await save())[realm],i+Number(won));
        assert.equal((await save()).pendingScene,undefined);
        if(mode==='loss'&&realm==='veil')assert.match(await page.locator('#resultPath').innerText(),/heard you/);
        if(realm==='bastion') {await click('#rematch');await page.waitForSelector('.world-healed')}
      }
      assert.deepEqual(errors,[]);
      console.log(touch?'Phone':'Desktop',...test,'passed');
    }catch(e){await shot('failed');throw e}
    finally{await page.close()}
  }
} finally { await browser.close(); }
