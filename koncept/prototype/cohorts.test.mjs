import {test} from 'node:test';
import {DatabaseSync} from 'node:sqlite';
import {randomUUID} from 'node:crypto';
import assert from 'node:assert/strict';
import {cohorts} from './tools/cohorts.mjs';

const day=864e5, now=Date.UTC(2026,11,14,13);
const row=age=>({start:new Date(now-age*day).toISOString().slice(0,10),arm:'A',form:'mobile',source:'site'});
test('restore cancellation is idempotent on either side of start, and bound to the exact cell',()=>{
 const db=new DatabaseSync(':memory:'), counters=cohorts(db);
 const n=()=>db.prepare("select coalesce(sum(n),0) as n from cohorts where step='start'").get().n;
 for(const steps of [['cancel','start','start'],['start','cancel','cancel']]){
   const id=randomUUID();
   for(const event of steps)assert.equal(counters.record({...row(1),events:[[event,id]]},now,'site')[0],200);
   assert.equal(n(),0);
 }
 const id=randomUUID();
 counters.record({...row(1),events:[['start',id]]},now);
 counters.record({...row(2),events:[['cancel',id]]},now);assert.equal(n(),1);
 assert.equal(counters.record({...row(1),arm:'challenge',events:[['cancel',id]]},now)[0],400);
});
test('mature periods pool small cells before masking, with distinct denominators and no raw identifiers',()=>{
 const data=cohorts(new DatabaseSync(':memory:'));
 for(const age of [0,2,3,6,9,10,11,12]) for(let i=0;i<6;i++) {
   const events=['start','first','second','d1',...(i<1?['d7']:[])].map(k=>[k,randomUUID()]);
   assert.equal(data.record({...row(age),events},now)[0],200);
 }
 const summary=data.report(now);assert.equal(summary.rows.length,0);assert(summary.small);
 assert.deepEqual(summary.periods[1],[]);
 assert.deepEqual(summary.periods[7],[{arm:'A',starts:24,second:{total:18,n:18},d1:{total:12,n:12}}]);
 assert.deepEqual(summary.periods[30],[{arm:'A',starts:48,second:{total:42,n:42},d1:{total:36,n:36},d7:{total:24,n:null}}]);
});
