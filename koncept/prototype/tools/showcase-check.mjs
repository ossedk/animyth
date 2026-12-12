// Local two-player smoke test. Both browsers go through the real live routes in memory.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const url = new URL(process.argv[2] || 'http://127.0.0.1:8080/');
assert(['127.0.0.1','localhost','[::1]'].includes(url.hostname), 'Use a local build');
process.env.RIVAL_DB = ':memory:';
const { handle } = await import('./rival-server.mjs');
const browser = await chromium.launch({ executablePath:process.env.CHROMIUM_PATH, args:['--enable-unsafe-swiftshader'] });
const errors = [];
async function player(phone) {
  const page = await browser.newPage({ viewport:phone ? {width:390,height:780} : {width:1440,height:840}, isMobile:phone, hasTouch:phone });
  page.on('pageerror', e => errors.push(e.message));
  page.on('response', r => { if (r.status() >= 400) errors.push(r.url()); });
  await page.route('**/*', async route => {
    const req = route.request(), path = new URL(req.url());
    if (path.origin !== url.origin) return route.abort();
    if (!path.pathname.startsWith('/rival/')) return route.continue();
    const [status,json] = handle(req.method(), path.pathname.slice(6), req.postDataJSON(), { headers:req.headers(), socket:{} });
    await route.fulfill({ status,json });
  });
  await page.addInitScript(({phone,deck}) => {
    localStorage.setItem('animyth.rival.base','/rival');
    localStorage.setItem('animyth.collection.v3',JSON.stringify({ starterOpened:6, matches:12, wins:10, deck,
      cards:Object.fromEntries(deck.map(id => [id,{copies:1,finish:'foil'}])), bond:Object.fromEntries(deck.map(id => [id,18])),
      books:Object.fromEntries(deck.map(id=>[id,{share:true,motif:phone?'moon':'spark',greeting:'bow',first:{kind:'lead',realm:'veil',lane:1,round:2}}])) }));
    for (const key of ['intro','cardLesson','packLesson','elementLesson','awakenLesson']) localStorage.setItem('animyth.'+key+'.v1','1');
    const hero = phone ? {realm:'veil',name:[2,9],portrait:'assets/awakener/ready/beige-long-silver-veil-rillik.webp'}
      : {realm:'ember',name:[1,3],portrait:'assets/awakener/ready/beige-short-copper-ember-ombi.webp'};
    localStorage.setItem('animyth.awakener.v1', JSON.stringify({...hero,sigil:'moon',artifact:{realm:hero.realm,material:'gold',shape:'owl',name:[0,1]}}));
  }, {phone,deck:globalThis.Animyth.starterDeck});
  await page.goto(url.href, {waitUntil:'domcontentloaded'});
  await page.waitForSelector('.world-play');
  await page.evaluate(() => { void Animyth.live.look(); });
  await page.waitForSelector('#liveHud:visible');
  await page.waitForSelector('#arenaStage[data-renderer=ready]');
  await page.locator('#rivalProfile').click();
  await page.waitForSelector('.rp-wait');
  assert.equal(await page.locator('[data-pick]').count(),0);
  await page.locator('.rp-close').click();
  const hand = page.locator('#hand button:not(.insufficient)').first();
  const id = await hand.getAttribute('data-card');
  await hand.click();
  await page.locator('.placement-target[data-lane="' + (phone ? 1 : 0) + '"]').click();
  await page.waitForSelector('.is-planned');
  await page.evaluate(() => {
    window.revealed = [];
    new MutationObserver(changes => {
      for (const change of changes) for (const node of change.addedNodes) {
        if (node.matches?.('.play-reveal')) window.revealed.push([...node.querySelectorAll('.play-print')].map(print => ({
          side:print.closest('.play-side').dataset.side, id:print.querySelector('.grand-card').dataset.legend,
          pin:print.querySelector('.ks-gem')?.getAttribute('aria-label'), finish:print.querySelector('.grand-card').dataset.finish, bond:print.querySelector('em')?.textContent,
        })));
      }
    }).observe(document.body,{childList:true});
  });
  return { page, id };
}
try {
  const players = await Promise.all([player(false),player(true)]);
  for (const {page} of players) assert.equal(await page.locator('.play-reveal').count(),0);
  await Promise.all(players.map(({page}) => page.locator('#commit').click()));
  if(process.env.SHOTS) await Promise.all(players.map(async ({page},i)=>{
    await page.waitForSelector('.play-versus');
    await page.waitForTimeout(420);
    await page.screenshot({path:process.env.SHOTS+'/versus'+i+'.jpg',quality:94});
  }));
  for (const [i,{page}] of players.entries()) {
    await page.waitForFunction(() => document.querySelector('#rounds').textContent.includes('2/6') && !document.querySelector('#commit').disabled);
    const id = players[1-i].id;
    assert.deepEqual(await page.evaluate(() => window.revealed), [[
      {side:'0',id:players[i].id,pin:i?'Moon keepsake':'Spark keepsake',finish:'foil',bond:'Bond IV'},
      {side:'1',id,pin:i?'Spark keepsake':'Moon keepsake',finish:'foil',bond:'Bond IV'},
    ]]);
    assert.equal(await page.locator('.play-reveal').count(),0);
    await page.locator('#rivalProfile').click();
    await page.waitForSelector('.rp-figure.is-alive');
    assert.equal(await page.locator('.rp-figure .ks-gem').getAttribute('aria-label'),i?'Spark keepsake':'Moon keepsake');
    assert.equal(await page.locator('.rp-figure').getAttribute('data-figure'),id);
    assert.match(await page.locator('.rp-bond').innerText(),/18 battles/i);
    assert.equal(await page.locator('.rp-plays [data-finish=foil].grand-card').count(),1);
    await page.locator('.rp-gear [data-gear="1"]').click();
    await page.waitForSelector('.rp-note:visible');
    await page.locator('.rp-bond').click();
    await page.locator('[data-memory="3"]').click();
    await page.waitForSelector('.rp-story p:not(:empty)');
    await page.waitForSelector('.rival-portrait [data-clock]:not(:empty)');
    await page.locator('.rp-close').click();
  }
  for(let turn=2;turn<=6;turn++){
    if(await players[0].page.locator('#resultDialog[open]').count())break;
    await Promise.all(players.map(async ({page})=>{
      await page.waitForFunction(n=>document.querySelector('#rounds').textContent.includes(n+'/6')&&!document.querySelector('#commit').disabled,turn);
      const hand=page.locator('#hand button:not(.insufficient)').first();
      if(await hand.count()){
        await hand.click();
        const target=page.locator('.placement-target').first();
        if(await target.count())await target.click();else await hand.click();
      }
      await page.locator('#commit').click();
    }));
    await Promise.all(players.map(({page})=>page.waitForFunction(n=>document.querySelector('#resultDialog[open]') ||
      (document.querySelector('#rounds').textContent.includes((n+1)+'/6')&&!document.querySelector('#commit').disabled),turn,{timeout:55000})));
  }
  for(const {page,id} of players){
    await page.waitForSelector('#resultDialog[open]');
    const state=await page.evaluate(key=>{
      const c=Animyth.collection.read();return [c.bond[key],c.books[key]?.first?.kind,c.books[key]?.motif,c.matches]
    },id);
    assert.equal(state[0],19);assert.equal(state[1],'lead');assert.equal(state[3],13);
  }
  console.log('Both players reached the result, retained their pin and advanced Bond once.');
  assert.deepEqual(errors,[]);
  console.log('Live reveal, equipped profiles, hidden choices, bond memories and round clock passed on desktop and phone.');
} finally { await browser.close(); }
