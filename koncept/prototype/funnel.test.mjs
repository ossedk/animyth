import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const script=readFileSync(new URL('./funnel.js',import.meta.url),'utf8');

function open({origin='https://play.animyth.gg',portal=false,packaged=false,framed=false,blocked=false}={}) {
  const calls=[],probes=[],events={};
  const control = () => ({
    checked:false,hidden:true,
    addEventListener(name,fn){this[name]=fn;},
    focus(){},
  });
  const button=control(),checkbox=control(),status=control();
  const box={scrollIntoView(){},querySelector:s=>({input:checkbox,button,summary:status,'summary span':status})[s]};
  const window={};
  window.top=framed?{}:window;
  let attached=false;
  const page={
    window,location:{origin},Animyth:{portal:{active:portal}},AbortController,queueMicrotask,
    document:{
      documentElement:{hasAttribute:name=>packaged && name==='data-crazygames'},
      querySelector:s=>s==='#rulesDialog .rules-links'?{after:node=>{attached=node===box;}}:null,
      createElement:()=>box,
    },
    addEventListener(name,fn){events[name]=fn;},
    fetch(url,options){
      calls.push({url,options,body:JSON.parse(options.body)});
      if (blocked==='sync') throw new Error('unavailable');
      if (blocked) return Promise.reject(new Error('offline'));
      return Promise.resolve();
    },
  };
  for (const key of ['localStorage','sessionStorage','indexedDB','navigator','crypto',
    'performance','matchMedia','setTimeout','setInterval','Image','Date']) {
    Object.defineProperty(page,key,{get(){probes.push(key);throw new Error(key);}});
  }
  runInNewContext(script,page);
  return {api:page.Animyth.funnel,calls,probes,events,box,attached,status,button,checkbox,
    choose(on=true,trusted=true){
      const old=checkbox.checked;
      checkbox.checked=on;
      checkbox.click({isTrusted:trusted,preventDefault(){checkbox.checked=old;}});
    }};
}

test('the optional control is absent on portal pages, frames and any non-game host',()=>{
  for (const cfg of [{portal:true},{packaged:true},{framed:true},{origin:'https://animyth.gg'},
    {origin:'https://play.animyth.gg.other.example'},{origin:'http://127.0.0.1:8653'}]) {
    const {api,calls,probes,events,attached}=open(cfg);
    assert(!api && !attached);
    assert.deepEqual(events,{});
    assert.deepEqual(calls,[]);
    assert.deepEqual(probes,[]);
  }
});

test('first-party game starts off, does not queue earlier turns and sends no identity or metadata',async()=>{
  const {api,calls,probes,box,attached,button,checkbox,choose,status}=open();
  assert(attached);
  assert.match(box.innerHTML,/type="checkbox" autocomplete="off"/);
  assert(!checkbox.checked && button.hidden);
  assert.equal(api.sharing,false);
  assert.match(box.innerHTML,/18 or older/);
  assert.match(box.innerHTML,/60 days/);
  assert.match(box.innerHTML,/https:\/\/animyth\.gg\/privacy\//);
  api.count('solo_start');
  api.mark('battle_loaded');
  choose(true,false);
  api.count('solo_active');
  await Promise.resolve();
  assert(!checkbox.checked && button.hidden);
  assert.equal(api.sharing,false);
  assert.deepEqual(calls,[]);
  choose();
  assert(checkbox.checked && !button.hidden && status.textContent==='On');
  assert.equal(api.sharing,true);
  api.count('solo_round');
  api.count('campaign_tide_7_win');
  api.mark('battle_end',{step:'secret'});
  await Promise.resolve();
  assert.equal(calls.length,1);
  const {url,options,body}=calls[0];
  assert.equal(url,'https://play.animyth.gg/painter/rival/count');
  assert.equal(options.method,'POST');
  assert.equal(options.credentials,'omit');
  assert.equal(options.referrerPolicy,'no-referrer');
  assert.equal(options.mode,'cors');
  assert.equal(options.redirect,'error');
  assert.equal(options.cache,'no-store');
  assert.deepEqual(body,{events:['solo_round','campaign_tide_7_win']});
  assert.deepEqual(probes,[]);
});

test('withdrawal immediately releases pending events, cancels in-flight fetches and disables future events',async()=>{
  const {api,calls,choose,button,events,status,checkbox}=open();
  choose();
  api.count('solo_leave');
  button.click();
  choose();
  api.count('pack');
  await Promise.resolve();
  assert.deepEqual(calls.map(c=>c.body.events),[['pack']]);
  choose(false);
  assert.equal(calls[0].options.signal.aborted,true);
  api.count('story');
  choose();
  api.count('solo_loss');
  events.pagehide();
  events.pageshow({persisted:true});
  api.count('solo_draw');
  await Promise.resolve();
  assert(!checkbox.checked && button.hidden && status.textContent==='Off');
  assert.equal(api.sharing,false);
  assert.equal(calls.length,1);
});

test('only known events and campaign steps are allowed and batches never exceed 12',async()=>{
  const {api,calls,choose,probes}=open();
  choose();
  for (const key of ['campaign_tide_8_loss','campaign_user_1_start','campaign_tide_1_start?name','solo_start/extra',
    'mobile','desktop','bridge_touch','d7','__proto__',new String('story'),null,{}]) api.count(key);
  const keys=['solo_start','solo_round','solo_active','solo_win','solo_loss','solo_draw','solo_leave',
    'legends','awakening','pack','story','campaign_ember_1_start','campaign_grove_3_loss',
    'campaign_lumen_2_draw','campaign_veil_7_win','campaign_bastion_4_start'];
  for (const key of keys) api.count(key);
  await Promise.resolve();
  assert.deepEqual(calls.map(c=>c.body.events.length),[12,4]);
  assert.deepEqual(calls.flatMap(c=>c.body.events),keys);
  assert.deepEqual(probes,[]);
});

test('blocked requests never interrupt gameplay or cause background retries',async()=>{
  for (const blocked of ['sync','async']){
    const {api,calls,choose,probes}=open({blocked});
    choose();
    api.count('solo_active');
    await Promise.resolve();
    await Promise.resolve();
    assert.equal(calls.length,1);
    assert.deepEqual(probes,[]);
  }
});
