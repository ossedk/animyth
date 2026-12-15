import {test} from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {cohorts} from './tools/cohorts.mjs';

const script=readFileSync(new URL('./experiments.js',import.meta.url),'utf8');
const day=864e5, start=Date.UTC(2026,11,14,22);
const one={realm:'ember',index:0},two={realm:'ember',index:1};
function rig(){
  const db=new DatabaseSync(':memory:'), service=cohorts(db);
  let at=start;
  function open(search='?trial=A',{data=new Map(),mobile=false,portal=false,returning=false,online=true,source=script,locks,visible=true,hidden=false,onSend,host='127.0.0.1',profile={},pending=false}={}){
    const events={}, calls=[], navigator={onLine:online,locks};
    const listeners={};
    const document={hidden,addEventListener(k,fn){(listeners[k]??=[]).push(fn);}};
    const Animyth={portal:{active:portal},collection:{read:()=>({matches:+returning,...profile})},ui:{pending:()=>pending}};
    const fetch=async (url,options)=>{
      assert.equal(options.credentials,'omit');
      const body=JSON.parse(options.body);calls.push(body);
      await onSend?.(body.cohort);
      const [status,value]=service.record(body.cohort,at,portal?'portal':'site');
      return {ok:status===200,json:async()=>value};
    };
    vm.runInNewContext(source,{URLSearchParams,Animyth,crypto,location:{hostname:host,search},navigator,fetch,
      localStorage:{getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)},matchMedia:()=>({matches:mobile}),
      setTimeout(){},clearTimeout(){},document,addEventListener:(k,fn)=>events[k]=fn,Date:class extends Date{static now(){return at}}});
    events['animyth:boot']();
    if(visible && !returning) Animyth.experiments.start();
    return {api:Animyth.experiments,data,calls,navigator,events,show(){
      document.hidden=false;
      for(const listener of listeners.visibilitychange??[]) listener();
    }};
  }
  return {open,service,db,wait(ms){at+=ms},stats:()=>service.report(at),sum:()=>Object.fromEntries(db.prepare('select step,sum(n) as n from cohorts group by step').all().map(row=>[row.step,row.n]))};
}
test('20 fresh journeys, duplicate callbacks, offline, reload, retries, incomplete runs and one unique event per step',async()=>{
 const r=rig();
 for(let i=0;i<20;i++){
   const first=r.open('?trial=A',{online:false});
   first.api.action(one);first.api.action(one);first.api.result(one,i%5===0?-1:1);
   await first.api.flush();assert.equal(first.calls.length,0);
   const second=r.open('',{data:first.data,returning:true});
   assert.equal(second.api.enabled('A'),true);assert.equal(second.api.enabled('B'),false);
   second.api.action(one);second.api.result(one,1);second.api.action(two,false);
   if(i<15){second.api.action(two);second.api.action(two);}
   await second.api.flush();assert.equal(second.calls.length,1);
   const body=second.calls[0].cohort;
   assert.deepEqual(Object.keys(body),['start','arm','form','source','events']);
   assert.equal(r.service.record(body,start,'site')[0],200);
   const totals=r.sum();assert.equal(totals.start,i+1);assert.equal(totals.second,Math.min(15,i+1));
 }
 assert.deepEqual(r.sum(),{start:20,first:20,result:20,lost:4,won:20,second:15});
 const group=r.stats().rows[0];assert.equal(group.counts.lost,null);
 assert(!group.mature.second);r.wait(2*day);assert(r.stats().rows[0].mature.second);
});
test('second campaign and return windows require active decisions, not a replay, loss or ordinary rematch',async()=>{
 const r=rig(),p=r.open().api;
 p.action(one);p.result(one,-1);p.action(two);p.action(one);r.wait(day);p.result(one,1);p.action(two);r.wait(6*day);p.action(two);
 await p.flush();assert.deepEqual(r.sum(),{start:1,first:1,result:1,lost:1,won:1,d1:1,d7:1});assert(r.stats().small);assert(!r.stats().rows.length);
});
test('portal, acquisition allowlist, form, muted receipt replays and suppressed cells',async()=>{
 const r=rig();
 for(const [src,opts] of [['portal',{portal:true}],['unknown',{}],['slowden',{mobile:true}],['playmint',{}]]){
  for(let i=0;i<10;i++){
    const p=r.open('?trial=B&utm_source='+(src==='unknown'?'random-private':src)+'&token=secret',opts);
    p.events.error({});p.events.webglcontextlost({});p.events.webglcontextrestored({});
    await p.api.flush();const body=p.calls[0].cohort;
    assert.equal(body.source,src);assert(!JSON.stringify(body).includes('secret'));assert.equal(body.form,opts.mobile?'mobile':'desktop');
    assert.equal(r.service.record({...body,source:'evil'},start)[0],400);
    assert.equal(r.service.record({...body,events:[['favorite','x']]},start)[0],400);
  }
 }
 assert.equal(r.stats().rows.length,4);assert(r.stats().rows.every(row=>row.counts.error===10&&row.counts.restored===10));
 r.wait(16*day+1);r.service.prune(start+16*day);assert.equal(r.db.prepare('select count(*) n from measure_receipts').get().n,0);
});
test('test runs, saved profile and independent challenge do not inflate first campaign',async()=>{
 const r=rig();
 for(const p of [r.open('?try=bulo'),r.open('',{returning:true}),r.open('?place=tide')]){p.api.action(one);await p.api.flush();}
 const p=r.open('?challenge=wave-1');p.api.mark('picked');p.api.mark('continue');p.api.action(one);await p.api.flush();
 assert.deepEqual(r.sum(),{challenge:1,picked:1,continue:1,played:1});
});
test('staged rollout, independent switches and immediate feature pause on next load',()=>{
 for(const percent of [0,5,25,100]){
  const r=rig();
  for(const bucket of [0,4,5,24,25,99]){
   const source=script.replace("phase: 'control', percent: 0","phase: 'A', percent: "+percent).replace('Math.floor(Math.random()*100)',String(bucket)).replace('Math.random()<.5','false');
   const p=r.open('',{source});assert.equal(p.api.enabled('A'),bucket<percent);
   assert.equal(r.open('',{data:p.data,source:source.replace('A:true','A:false')}).api.enabled('A'),false);
  }
 }
 const r=rig();for(const key of ['A','B','tide','tactics','replay','challenges']){
  const {api}=r.open('?trial=all&disable='+key);
  for(const k of ['A','B','tide','tactics','replay','challenges'])assert.equal(api.enabled(k),k!==key);
 }
});

test('the first visible interactive screen owns the UTC day and the return windows',async()=>{
 const r=rig(), p=r.open('',{visible:false,hidden:true});
 p.events.error({});await p.api.flush();assert.equal(p.calls.length,0);
 p.api.start();await p.api.flush();assert.equal(p.calls.length,0);
 r.wait(day);p.show();p.api.action(one);p.api.result(one,1);p.api.action(two);
 await p.api.flush();
 assert.equal(p.calls[0].cohort.start,'2026-12-15');
 assert.deepEqual(r.sum(),{start:1,first:1,result:1,won:1,second:1});
});
test('a preview or a prior standalone challenge cannot prevent a later genuine game',async()=>{
 for(const route of ['?try=ashfrog','?fullIntro','?place=tide','?warden=ember','?challenge=wave-1']){
   const r=rig(), p=r.open(route);
   await p.api.flush();assert.equal(r.sum().start,undefined);
   const actual=r.open('',{data:p.data});
   actual.api.action(one);await actual.api.flush();
   assert.equal(r.sum().start,1);assert.equal(r.sum().first,1);
   const preview=r.open('?try=bulo',{data:p.data});
   preview.api.result(one,1);await preview.api.flush();
   assert.equal(r.sum().result,undefined);
 }
});
test('loading a save cancels only its own start, before or after network acknowledgement',async()=>{
 for (const online of [true,false]){
   const r=rig(), p=r.open('',{online});
   await p.api.flush();
   const other=r.open('');await other.api.flush();
   await p.api.exclude();await p.api.exclude();
   const reloaded=r.open('',{data:p.data,returning:true});
   reloaded.api.action(one);reloaded.api.result(one,1);await reloaded.api.flush();
   const body=reloaded.calls[0].cohort;
   assert.equal(body.events.length,1);assert.equal(body.events[0][0],'cancel');
   if(online)assert.equal(body.events[0][1],p.calls[0].cohort.events[0][1]);
   assert.equal(r.service.record(body,start,'site')[0],200);
   assert.deepEqual(r.sum(),{start:1});
 }
});
test('a late start response cannot undo another tab cancelling that exact impression',async()=>{
 let release,sent;
 const slow=new Promise(resolve=>release=resolve);
 const request=new Promise(resolve=>sent=resolve);
 const r=rig(),p=r.open('',{onSend:()=>{sent();return slow;}});
 const sending=p.api.flush();await request;
 const other=r.open('',{data:p.data});await other.api.exclude();await other.api.flush();
 release();await sending;
 p.api.action(one);await p.api.flush();
 assert.equal(r.sum().start??0,0);assert.equal(r.sum().first,undefined);
 assert.equal(p.calls.length,1);
});
test('a committed match survives explicit login and subsequent plays are excluded',async()=>{
 const r=rig(), p=r.open('');
 p.api.action(one);p.api.result(one,1);await p.api.exclude();
 p.api.action(two);await p.api.flush();
 assert.deepEqual(r.sum(),{start:1,first:1,result:1,won:1});
});
test('control and deferred forms count the same completed pack once each',async()=>{
 const r=rig(), c=r.open('?trial=control'), b=r.open('?trial=B');
 c.api.mark('pack');c.api.mark('pack');
 b.events['animyth:deferred-pack-done']();b.events['animyth:deferred-pack-done']();
 await c.api.flush();await b.api.flush();
 assert.deepEqual(r.sum(),{start:2,pack:2});
});
test('realistic interleaving across tabs neither doubles a step nor drops a newer step on acknowledgement',async()=>{
 let tail=Promise.resolve(),sent,release;
 const locks={request(_key,fn){return tail=tail.then(fn);}};
 const slow=new Promise(resolve=>release=resolve),request=new Promise(resolve=>sent=resolve);
 const r=rig(),data=new Map();
 const p=r.open('',{locks,data,visible:false,onSend:()=>{sent();return slow;}});
 const q=r.open('',{locks,data,visible:false});
 await Promise.all([p.api.ready,q.api.ready]);
 await Promise.all([p.api.start(),q.api.start()]);
 const sending=p.api.flush();await request;
 await Promise.all([p.api.action(one),q.api.action(one)]);
 await Promise.all([p.api.result(one,1),q.api.result(one,1)]);
 await Promise.all([q.api.action(two),p.api.action(two)]);
 release();await sending;
 await Promise.all([q.api.flush(),p.api.flush()]);
 const unique=new Map();
 for(const call of [...p.calls,...q.calls]){
   for(const [name,id] of call.cohort.events){
     if(unique.has(name))assert.equal(unique.get(name),id);
     else unique.set(name,id);
   }
 }
 assert.equal(new Set(unique.values()).size,5);
 assert.deepEqual(r.sum(),{start:1,first:1,result:1,won:1,second:1});
});
test('a portal denying Web Locks can still enter the game and retry its receipt',async()=>{
 const r=rig(),locks={request:async()=>{throw new DOMException('Denied','SecurityError')}};
 const p=r.open('?trial=A',{locks,portal:true,visible:false});
 await p.api.ready;await p.api.start();await p.api.flush();
 assert.deepEqual(r.sum(),{start:1});assert.equal(p.calls[0].cohort.source,'portal');
});
test('expired receipts leave local storage without changing the assigned interface',async()=>{
 const r=rig(),p=r.open('?trial=A',{online:false});
 const uuids=/[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}/;
 assert.match([...p.data.values()].join(''),uuids);
 r.wait(day*15);
 const next=r.open('',{data:p.data,returning:true});
 await next.api.flush();
 assert.equal(next.calls.length,0);
 assert.equal(next.api.enabled('A'),true);
 assert.doesNotMatch([...p.data.values()].join(''),uuids);
});
test('hosted site and portal release the combined journey with a single AB cohort, no trial query or tactical changes',async()=>{
 for(const portal of [false,true]){
   const host=portal?'portal.invalid':'play.animyth.gg';
   const r=rig();
   const source=script.replaceAll('Math.random()', 'unexpectedRandomDraw()');
   const p=r.open('?trial=control&disable=A,B,tide,replay',{portal,host,source});
   for(const flag of ['A','B','tide','replay'])assert.equal(p.api.enabled(flag),true,flag);
   assert.equal(p.api.enabled('tactics'),false);
   assert.equal(p.api.enabled('challenges'),!portal);
   p.api.action(one);p.api.result(one,1);p.api.action(two);
   await p.api.flush();
   assert.equal(p.calls.length,1);
   const {cohort}=p.calls[0];
   assert.equal(cohort.arm,'AB');assert.equal(cohort.source,portal?'portal':'site');
   const resumed=r.open('?trial=all',{portal,host,data:p.data,returning:true});
   resumed.api.action(two);await resumed.api.flush();
   assert.equal(resumed.api.enabled('tactics'),false);
   assert.deepEqual(r.sum(),{start:1,first:1,result:1,won:1,second:1});
 }
});
test('existing games and checkpoints gain Tide and memories without joining AB or changing an assigned journey',async()=>{
 for(const portal of [false,true]){
   const cfg={host:portal?'portal.invalid':'play.animyth.gg',portal};
   const r=rig();
   for(const opts of [{returning:true},{pending:true},{profile:{starterOpened:1}},{profile:{firstJourney:'reserved'}},{profile:{firstGift:{shown:false}}}]){
     const existing=r.open('',{...cfg,...opts});
     for(const flag of ['A','B','tactics'])assert.equal(existing.api.enabled(flag),false);
     for(const flag of ['tide','replay'])assert.equal(existing.api.enabled(flag),true);
     existing.api.action(one);await existing.api.flush();
     assert.equal(existing.calls.length,0);
   }
   for(const previous of ['control','A','B']){
     const prior=r.open('?trial='+previous,{portal});
     const resume=r.open('',{...cfg,data:prior.data,pending:true});
     assert.equal(resume.api.enabled('A'),previous==='A');
     assert.equal(resume.api.enabled('B'),previous==='B');
     await resume.api.flush();assert.equal(resume.calls[0].cohort.arm,previous);
   }
 }
});
test('a replaced profile loses the device onboarding assignment but retains Tide and memories',async()=>{
 const r=rig(),host='play.animyth.gg';
 const p=r.open('',{host});await p.api.flush();
 await p.api.exclude();await p.api.flush();
 const next=r.open('',{host,returning:true,data:p.data});
 assert.equal(next.api.enabled('A'),false);assert.equal(next.api.enabled('B'),false);
 assert.equal(next.api.enabled('tide'),true);assert.equal(next.api.enabled('replay'),true);
 next.api.action(one);await next.api.flush();
 assert.equal(r.sum().start,0);assert.equal(r.sum().first,undefined);
});
test('a hosted challenge, its continuation and a new ordinary game have separate receipts and arms',async()=>{
 const r=rig(),host='play.animyth.gg',data=new Map();
 const puzzle=r.open('?challenge=wave-2',{host,data});
 puzzle.api.mark('picked');puzzle.api.mark('continue');await puzzle.api.flush();
 const link=r.open('?fromCrossing=1',{host,data});
 link.api.action(one);await link.api.flush();
 assert.equal(puzzle.calls[0].cohort.arm,'challenge');assert.equal(link.calls[0].cohort.arm,'challenge');
 assert.deepEqual(r.sum(),{challenge:1,picked:1,continue:1,played:1});
 const campaign=r.open('',{host,data});await campaign.api.flush();
 assert.equal(campaign.calls[0].cohort.arm,'AB');
 assert.deepEqual(r.sum(),{challenge:1,picked:1,continue:1,played:1,start:1});
});
test('the local control and a staged production holdout never inherit the combined release',()=>{
 const r=rig(),local=r.open('');
 assert.equal(local.api.enabled('A'),false);assert.equal(local.api.enabled('B'),false);
 const cfg={host:'play.animyth.gg',source:script.replace("phase: 'control', percent: 0","phase: 'A', percent: 0")};
 const holdout=r.open('',cfg);
 assert.equal(holdout.api.enabled('A'),false);assert.equal(holdout.api.enabled('B'),false);
});
