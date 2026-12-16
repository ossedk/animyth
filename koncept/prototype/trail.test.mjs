import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const script=readFileSync(new URL('./trail.js',import.meta.url),'utf8');

function open({portal=false,host='play.animyth.gg',app=true,blocked=false}={}) {
  const probes=[],reports=[],events={};
  const page={
    location:{hostname:host},
    document:{
      documentElement:{hasAttribute:k=>k==='data-crazygames' && portal},
      querySelector:s=>s.includes('app.js?v=') ? app && {href:'app.js?v=clash-1&private=secret'} : {src:'portal.js?v=portal-1'},
      querySelectorAll:()=>[{href:'https://play.animyth.gg/collection.js?v=stable'}],
    },
    addEventListener(name,fn){events[name]=fn;},
    fetch(url,options){
      if (blocked==='sync') throw new Error('offline');
      if (blocked) return Promise.reject(new Error('offline'));
      reports.push({url,options,body:JSON.parse(options.body)});
      return Promise.resolve();
    },
  };
  for (const key of ['localStorage','sessionStorage','navigator','crypto','matchMedia','setTimeout',
    'setInterval','innerWidth','innerHeight','devicePixelRatio','Date','indexedDB','screen','performance']) {
    Object.defineProperty(page,key,{get(){ probes.push(key);throw new Error(key); }});
  }
  runInNewContext(script,page);
  return {api:page.Animyth.trail,fire:(type,evt)=>events[type]?.(evt),events,probes,reports};
}

for (const portal of [false,true]) {
  const label=portal?'portal':'standalone';
  test(label+' reports only the current failure on our own server without identifiers or free text',()=>{
    const {api,fire,reports,probes}=open({portal});
    api.mark('world','secret');
    api.mark('model','privateId');
    api.mark('battle_resume','secret');
    fire('error',{message:'secret',error:new TypeError('secret'),filename:'https://play.animyth.gg/app.js?token=secret',lineno:42});
    fire('unhandledrejection',{reason:{name:'secret',message:'secret'}});
    fire('webglcontextlost',{target:{id:'arenaCanvas'}});
    api.loadFailed('collection.js');
    assert.deepEqual(reports.map(r=>r.body),[
      {kind:'error',version:'clash-1',trail:[[0,'error','TypeError @ app.js:42']]},
      {kind:'error',version:'clash-1',trail:[[0,'rejected','Error']]},
      {kind:'lost',version:'clash-1',trail:[[0,'gl-lost','arenaCanvas']]},
      {kind:'error',version:'clash-1',trail:[[0,'load-failed','collection.js']]},
    ]);
    for (const {url,options} of reports) {
      assert.equal(url,(portal?'https://play.animyth.gg':'')+'/painter/rival/trail');
      assert.equal(options.credentials,'omit');
      assert.equal(options.referrerPolicy,'no-referrer');
      assert.equal(options.keepalive,true);
    }
    assert.deepEqual(probes,[]);
  });
}

test('a session has no heartbeat or cross-tab trail, including after reload or external page termination',()=>{
  for (const portal of [false,true]) for (let tab=0;tab<3;tab++) {
    const {api,fire,events,probes,reports}=open({portal});
    assert.deepEqual(Object.keys(events).sort(),['error','unhandledrejection','webglcontextlost']);
    for (const type of ['boot','battle_resume','live-flat','world','model','globe-freed','battle-resume','realm']) api.mark(type,'secret');
    for (const event of ['pagehide','pageshow','visibilitychange','webglcontextrestored']) fire(event);
    assert.deepEqual(probes,[]);
    assert.deepEqual(reports,[]);
  }
});

test('unknown files, model ids and DOM values cannot leak into failures',()=>{
  const {api,fire,reports}=open({app:false});
  api.loadFailed('secret.js');
  api.mark('model-failed','secret');
  fire('error',{message:'secret',error:new Error('secret'),filename:'extension://id/secret.js',lineno:184});
  fire('webglcontextlost',{target:{id:'secret',className:'secret'}});
  fire('unhandledrejection',{reason:{get name(){throw new Error('secret');}}});
  assert.deepEqual(reports.map(r=>r.body.trail[0]),[
    [0,'model-failed',''],[0,'error','Error @ page:0'],[0,'gl-lost','canvas'],[0,'rejected','Error'],
  ]);
  assert.equal(reports[0].body.version,'portal-1');
  assert(!JSON.stringify(reports).includes('secret'));
});

test('unloading a 3D world is quiet, event bursts are bounded and real context loss has an independent limit',()=>{
  const {fire,reports}=open({host:'localhost'});
  fire('webglcontextlost',{target:{id:'arenaCanvas',dataset:{freed:'true'}}});
  assert.equal(reports.length,0);
  for (let i=0;i<10;i++) fire('error',{message:'fail'});
  for (let i=0;i<10;i++) fire('webglcontextlost',{target:{classList:{contains:name=>name==='world-canvas'}}});
  assert.equal(reports.length,6);
  assert(reports.every(row=>row.url==='http://127.0.0.1:8766/rival/trail'));
  assert.equal(reports[3].body.trail[0][2],'world-canvas');
});

test('local script and arena recovery keep running with synchronous and asynchronous report failures',async()=>{
  for(const blocked of ['sync','async']){
    const {api,fire,probes}=open({blocked});
    api.loadFailed('arena.bundle.js');
    fire('webglcontextlost',{target:{id:'arenaCanvas'}});
    await Promise.resolve();
    assert.deepEqual(probes,[]);
  }
});
