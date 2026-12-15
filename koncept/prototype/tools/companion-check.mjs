// Real arena, local-only data, silent. Run from koncept/prototype.
import {createRequire} from 'node:module';
import {existsSync,statSync,writeFileSync,mkdirSync} from 'node:fs';
import {resolve,join} from 'node:path';
import assert from 'node:assert/strict';
import {launch,origin} from './isolated-game.mjs';
const webkit=process.argv[2]==='webkit';
const browser=webkit?await createRequire(import.meta.url)('playwright').webkit.launch():await launch();
const root=resolve('.'), output=resolve('../../reports/Animyth-six/start');
mkdirSync(output,{recursive:true});
try {
  for (const [width,height,offline] of [[402,714],[1440,900],[320,568,true],[844,390]]) {
    const phone=width<900;
    const viewport={width,height},errors=[],files=[],times=[];
    const p=await browser.newPage({isMobile:phone,hasTouch:phone,screen:viewport,viewport,serviceWorkers:'block',reducedMotion:'no-preference'});
    p.setDefaultTimeout(25000);
    p.on('pageerror',err=>errors.push(err.message));
    const key=(webkit?'webkit':'chromium')+'-'+width;
    await p.route('**/*',r=>{
      const u=new URL(r.request().url()), path=resolve(root,u.pathname==='/'?'index.html':'.'+u.pathname);
      if(u.origin!==origin||r.request().method()!=='GET'||u.pathname.includes('/audio/'))return r.abort();
      if(u.protocol==='blob:')return r.continue();
      if(offline && path.endsWith('arena.bundle.js'))return r.abort();
      if(!path.startsWith(root+'/')||!existsSync(path)||!statSync(path).isFile())return r.abort();
      if(path.endsWith('.glb'))files.push({name:u.pathname.split('/').pop(),bytes:statSync(path).size});
      return r.fulfill({path});
    });
    await p.addInitScript(()=>{
      window.AudioContext=window.webkitAudioContext=undefined;
      HTMLMediaElement.prototype.play=async function(){this.muted=true};
    });
    const tap=async sel=>{
      const el=p.locator(sel).first();
      await el.waitFor({state:'visible'});
      const {x,y}=await el.evaluate(button=>{
        const r=button.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
        if(!button.contains(document.elementFromPoint(x,y)))throw Error('Obstructed '+button.outerHTML.slice(0,125));
        return {x,y};
      });
      if(phone)await p.touchscreen.tap(x,y);
      else await p.mouse.click(x,y);
    };
    const checkCards=async()=>{
      const out=await p.locator('[data-starter]').evaluateAll(list=>list.filter(el=>{
        const r=el.getBoundingClientRect();
        return r.x<0 || r.right>innerWidth+.5 || r.bottom>innerHeight+.5 || r.width<44 || r.height<44;
      }).map(el=>el.dataset.starter));
      assert.deepEqual(out,[]);
    };
    const snap=label=>p.screenshot({path:join(output,key+'-'+label+'.jpg'),quality:92});
    try{
      await p.goto(origin+'/?trial=AB',{waitUntil:'domcontentloaded'});
      await p.waitForFunction(()=>document.querySelector('.first-confirm') && !document.documentElement.classList.contains('loading-world'));
      await p.evaluate(()=>document.fonts.ready);
      for(const id of ['mossum','ombi','rillik']){
        const start=Date.now();
        await tap('[data-starter='+id+']');
        if(!offline){
          await p.waitForFunction(id=>document.querySelector('.first-stage[data-alive]')&&
            document.querySelector('#arenaStage').dataset.legends==='0-'+id,id);
          times.push({id,ms:Date.now()-start});
          await p.waitForTimeout(880);
        } else await p.waitForSelector('.first-stage img:visible');
        await checkCards();await snap(id);
        const box=await p.locator('.first-confirm').boundingBox();
        assert(box.height>=44 && box.y+box.height<=height);
        assert.equal(await p.evaluate(()=>Animyth.collection.read().starterOpened),0);
      }
      if(!offline){
        const rigs=files.filter(f=>/^(mossum|rillik|ombi)-/.test(f.name));
        assert.equal(rigs.length,3,JSON.stringify(rigs));
        assert.equal(rigs.filter(f=>f.name.includes('-full.')).length,2);
        // Rotate a warm viewport without reallocating the selected actor.
        if(width===402) {
          await p.setViewportSize({width:714,height:402}); await p.waitForTimeout(400); await checkCards();await snap('turn');
          await p.setViewportSize(viewport);
        }
      }
      await tap('.first-confirm');
      await p.waitForSelector('[data-anchor="seat-0-1-0"].is-planned');
      await tap('#commit');
      await p.waitForSelector('#roundCoach[data-second]');
      assert.equal(await p.evaluate(()=>Animyth.collection.read().starterPal),'rillik');
      await snap('round-two');
      assert.deepEqual(errors,[]);
      console.log(key,'OK',times);
    }catch(error){await snap('failure');throw error;}
    finally{
      writeFileSync(join(output,key+'.json'),JSON.stringify({viewport,key,times,offline,files,errors},null,2));
      await p.close();
    }
  }
}finally{await browser.close()}
