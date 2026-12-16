// Render the real, authenticated admin response and synthetic history. No network or player data.
// Run with --webkit to check touch layouts on WebKit instead of Chromium.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {DatabaseSync} from 'node:sqlite';
import {fileURLToPath} from 'node:url';
import {launch,origin} from './isolated-game.mjs';
import {activity} from './activity.mjs';
process.env.RIVAL_DB=':memory:';
process.env.RIVAL_ADMIN_KEY='check-bridges';
const {handle}=await import('./rival-server.mjs');
const db=new DatabaseSync(':memory:');
const at=Date.parse('2026-01-03T11:24:00Z');
const measures=activity(db,()=>Date.parse('2025-11-30T13:00:00Z'),globalThis.Animyth.cards);
db.exec('create table counts(day,source,step,n)');
const archive=db.prepare('insert into counts values(?,?,?,?)');
for(const step of ['undo','clear','draw_available','draw_used','ranked','ranked_end','ranked_round','ranked_clock','deck'])
  archive.run('2026-01-02','site','bridge_'+step,1);
const record=db.prepare('insert into activity_counts values(?,?,?,?)');
for(const [hour,source,metrics] of [
  ['2025-11-30T15','site',{page_home:500}], // older than the selected period
  ['2025-12-20T08','site',{page_home:50}],
  ['2026-01-02T08','site',{page_home:5}],
  ['2026-01-03T01','site',{page_legend_askefroe:8,page_home:6,source_crazygames:3,play:4,play_click:11,play_challenge:3,play_deck:2}],
  ['2026-01-03T02','game',{open:17,ready:12,arena:9,solo_start:7,solo_active:6,solo_round:11,solo_win:2,campaign_ember_7_start:3,campaign_ember_7_win:2,legends:4}],
  ['2026-01-03T03','server',{live_friend:1,live_human:3,live_ai:4,live_card_ombi:9,live_pair_ember_grove:1,
    live_active:4,live_complete:5,live_duration_ms:625000,live_wait_n:4,live_wait_ms:14000,live_vs_ember_loss:1,live_warden_grove_win:1,live_deck_grove:7,live_ability_spark:4,deck_start:2,deck_active:1,deck_card_mossum:3}]
]) for(const [key,n] of Object.entries(metrics))record.run(hour,source,key,n);
const counts=db.prepare('select * from counts').all();
const report=measures.report({online:13,queued:0,running:4});
const since=days=>Date.UTC(2026,0,4-days);
const profileStats={
  today:{since:since(1),active:16,newActive:7,existingActive:9,live:12,deck:6},
  deckPeriods:{
    1:{since:since(1),active:6,newActive:2,existingActive:4},
    7:{since:since(7),active:25,newActive:12,existingActive:13},
    30:{since:since(30),active:79,newActive:55,existingActive:24}
  },
  cohorts:{
    1:{since:since(1),created:8,one:0,two:0,three:0,ten:0},
    7:{since:since(7),created:78,one:6,two:4,three:2,ten:1},
    30:{since:since(30),created:231,one:120,two:72,three:48,ten:23}
  },
  all:{created:1200,one:1024,two:512,three:260,ten:120}
};
db.close();
const webkit=process.argv.includes('--webkit');
const browser=webkit?await createRequire(import.meta.url)('playwright').webkit.launch():await launch();
try{
  for(const [width,height] of [[320,600],[402,740],[1440,900]]) {
    const page=await browser.newPage({viewport:{width,height},isMobile:width<500,hasTouch:width<500});
    const errors=[];
    let empty=false;
    page.setDefaultTimeout(7500);
    page.on('pageerror',err=>errors.push(err.message));
    await page.route('**/*',r=>{
      const req=r.request(),url=new URL(req.url());
      if(url.origin===origin && ['/admin/','/cards.js','/assets/brand/icon-128.png'].includes(url.pathname)){
        const asset=url.pathname==='/admin/'?'admin/index.html':url.pathname.slice(1);
        return r.fulfill({path:fileURLToPath(new URL('../'+asset,import.meta.url))});
      }
      if(url.href==='http://127.0.0.1:8766/rival/admin/stats') {
        const headers={'access-control-allow-origin':origin,'access-control-allow-headers':'content-type, authorization','access-control-allow-methods':'POST, OPTIONS'};
        if(req.method()==='OPTIONS')return r.fulfill({status:200,headers});
        const [status,json]=handle('POST','/admin/stats',req.postDataJSON(),{headers:req.headers(),socket:{}});
        if(status===200) Object.assign(json,{at,counts,profileStats:empty?undefined:profileStats,activity:empty?{...report,hourly:[]}:report});
        return r.fulfill({status,json,headers});
      }
      errors.push('Unexpected request: '+url.pathname);
      return r.abort();
    });
    await page.addInitScript(()=>{
      globalThis.AudioContext=globalThis.webkitAudioContext=undefined;
      HTMLMediaElement.prototype.play=async function(){this.muted=true};
    });
    await page.goto(origin+'/admin/');
    await page.fill('#key','check-bridges');await page.press('#key','Enter');
    await page.waitForSelector('#activity');
    if(process.env.ADMIN_SHOTS) {
      const save=part=>page.screenshot({path:process.env.ADMIN_SHOTS+'/'+width+'-'+part+'.png'});
      await save('top');
      for (const id of ['engaged','profileProgress','traffic','journey','live','cards']) {
        await page.locator('#'+id).evaluate(e=>e.scrollIntoView());
        await save(id);
      }
    }
    await page.click('#archive > summary');
    await page.waitForSelector('#bridges tr');
    const text=await page.locator('#bridges').innerText();
    assert.match(text,/Live Match · startet \/ afsluttet\s+1 \/ 1/);
    assert.match(text,/Live Match · tidsudløb \/ runder\s+1 \/ 1/);
    assert.match(text,/Rivaldæk · startet \/ afsluttet\s+1 \/ 0/);
    assert.match(text,/Vennekampe · startet \/ afsluttet\s+0 \/ 0/);
    assert.match(text,/1 \/ 1 · 100 %/);
    assert.match(text,/1 \/ 0 · 100 % ja/);
    assert.deepEqual(await page.locator('#overviewTiles b').allTextContents(),['69','11','17','4','10','5']);
    assert.match(await page.innerText('#trafficTables'),/Almindeligt spil\s+6\s+Udfordring\s+3\s+Delt dæk\s+2/);
    assert.equal(await page.innerText('#activeProfiles strong'),'16');
    assert.deepEqual(await page.locator('#activeProfiles dd').allTextContents(),['7','9','12','6']);
    assert.ok(await page.locator('#activeProfiles .profileRows div').evaluateAll(lines=>lines.every(line=>
      Math.abs(line.querySelector('dt').getBoundingClientRect().top-line.querySelector('dd').getBoundingClientRect().top)<2)));
    assert.deepEqual(await page.locator('#profileProgress b').allTextContents(),['231','120','72','48','23']);
    assert.match(await page.innerText('#profileProgress strong'),/^60\s*%$/);
    assert.equal(await page.locator('#profileProgress .sampleWarning').count(),0);
    assert.match(await page.innerText('#matchTables'),/Unikke profiler\s+79/);
    await page.selectOption('#groupRange','all');
    assert.match(await page.innerText('#profileProgress strong'),/^50\s*%$/);
    await page.selectOption('#groupRange','period');
    await page.selectOption('#trendMetric',{label:'Play-klik'});
    assert.match(await page.innerText('#trendSummary'),/11 i alt/);
    await page.selectOption('#trendMetric',{label:'Sidevisninger'});
    assert.match(await page.innerText('#matchTables'),/2 min. 5 sek./);
    assert.match(await page.innerText('#trafficTables'),/Ashfrog/);
    assert.match(await page.innerText('#gameTables'),/Kazrith/);
    assert.match(await page.innerText('#liveTables'),/3,5 s/);
    assert.match(await page.innerText('#liveTables'),/Cindervale/);
    assert.match(await page.innerText('#cardTables'),/Ember \+ Grove/);
    assert.match(await page.innerText('#cardTables'),/Spark Trail/);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
    await page.selectOption('#trendUnit','week');
    assert.equal(await page.locator('#trendRows tbody tr').count(),5);
    await page.selectOption('#trendUnit','month');
    assert.equal(await page.locator('#trendRows tbody tr').count(),2);
    await page.selectOption('#trendUnit','hour');
    await page.selectOption('#trendDate','2025-12-20');
    assert.match(await page.innerText('#trendSummary'),/50 i alt/);
    await page.click('[data-days="7"]');
    await page.waitForFunction(()=>document.querySelector('#overviewTiles b')?.textContent==='19');
    assert.match(await page.innerText('#profileProgress strong'),/^66,7\s*%$/);
    assert.match(await page.innerText('#profileProgress'),/Lille datagrundlag/);
    assert.match(await page.innerText('#matchTables'),/Unikke profiler\s+25/);
    assert.equal(await page.innerText('#activeProfiles strong'),'16');
    await page.click('[data-days="1"]');
    await page.waitForFunction(()=>document.querySelector('#overviewTiles b')?.textContent==='14');
    assert.equal(await page.innerText('#profileProgress strong'),'–');
    assert.match(await page.innerText('#matchTables'),/Unikke profiler\s+6/);
    assert.doesNotMatch(await page.innerText('#profileProgress'),/NaN|Infinity|%/);
    assert.equal(await page.locator('#trendRows tbody tr').count(),12);
    assert.equal(await page.locator('#days tr').count(),2);
    assert.match(await page.innerText('#days'),/Ingen tællinger/);
    assert.equal(await page.evaluate(()=>localStorage.length),0);
    empty=true;
    await page.click('#again');
    await page.waitForFunction(()=>document.querySelector('#overviewTiles b')?.textContent==='–');
    assert.ok(await page.isHidden('#trendGraph'));
    assert.ok(await page.isHidden('#outcomes'));
    assert.ok(await page.isVisible('#noProfiles'));
    assert.equal(await page.locator('#liveTiles b').nth(1).textContent(),'0');
    await page.click('#out');
    assert.ok(await page.isVisible('#gate'));
    assert.equal(await page.locator('#players tr').count(),0);
    assert.equal(await page.locator('#profileProgress b').count(),0);
    assert.deepEqual(errors,[]);
    console.log('PASS',browser.browserType().name(),width,'UTC ranges, Play routes, unique active profiles, match milestones, trends, live, legacy, missing data and lock');
    await page.close();
  }
}finally{await browser.close()}
