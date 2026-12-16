// Render the real admin document against an isolated service in memory.
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {launch,origin} from './isolated-game.mjs';
process.env.RIVAL_DB=':memory:';
process.env.RIVAL_ADMIN_KEY='check-bridges';
const {handle}=await import('./rival-server.mjs');
const post=(path,body)=>handle('POST',path,body,{headers:{authorization:'Admin check-bridges'},socket:{}});
assert.equal(post('/count',{source:'site',steps:['bridge_undo','bridge_clear','bridge_draw_available','bridge_draw_used']})[1].counted,4);
assert.equal(post('/count',{source:'site',steps:['bridge_ranked','bridge_ranked_end','bridge_ranked_round','bridge_ranked_clock','bridge_deck']})[1].counted,5);
const browser=await launch();
try{
  for(const [width,height] of [[390,740],[1440,900]]) {
    const page=await browser.newPage({viewport:{width,height},isMobile:width<500});
    const errors=[];
    page.on('pageerror',err=>errors.push(err.message));
    await page.route('**/*',r=>{
      const req=r.request(),url=new URL(req.url());
      if(url.href===origin+'/admin/') return r.fulfill({path:fileURLToPath(new URL('../admin/index.html',import.meta.url))});
      if(url.hostname==='127.0.0.1' && url.pathname==='/rival/admin/stats') {
        const [status,json]=post('/admin/stats',req.postDataJSON() ?? {});
        return r.fulfill({status,json,headers:{'Access-Control-Allow-Origin':origin}});
      }
      return r.abort();
    });
    await page.addInitScript(()=>sessionStorage.setItem('animyth.admin','check-bridges'));
    await page.goto(origin+'/admin/');
    await page.waitForSelector('#bridges tr',{timeout:5500});
    const text=await page.locator('#bridges').innerText();
    assert.match(text,/Live Match · startet \/ afsluttet\s+1 \/ 1/);
    assert.match(text,/Live Match · tidsudløb \/ runder\s+1 \/ 1/);
    assert.match(text,/Rivaldæk · startet \/ afsluttet\s+1 \/ 0/);
    assert.match(text,/Vennekampe · startet \/ afsluttet\s+0 \/ 0/);
    assert.match(text,/1 \/ 1 · 100 %/);
    assert.match(text,/1 \/ 0 · 100 % ja/);
    assert.deepEqual(errors,[]);
    console.log('PASS',width,'feedback, counters, no errors');
    await page.close();
  }
}finally{await browser.close()}
