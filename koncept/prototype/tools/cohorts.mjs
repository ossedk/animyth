// Counts by the FIRST UTC day, never by the date of the last session.
// Receipts are single-use, unrelated random values and expire after the retry window.
import { createHash } from 'node:crypto';
const DAY = 864e5;
const metrics = ['start','first','result','lost','won','second','pack','d1','d7','error','lostGl','restored'];
const shared = ['challenge','picked','continue','played'];
export function cohorts(db) {
  db.exec(`CREATE TABLE IF NOT EXISTS cohorts(
    start text, arm text, form text, source text, step text, n integer not null,
    PRIMARY KEY(start,arm,form,source,step));
    CREATE TABLE IF NOT EXISTS measure_receipts(receipt blob PRIMARY KEY, expires integer not null);
    CREATE INDEX IF NOT EXISTS receipts_expiry ON measure_receipts(expires);`);
  const once=db.prepare('insert or ignore into measure_receipts values (?,?)');
  const add=db.prepare(`insert into cohorts values (?,?,?,?,?,1)
      on conflict(start,arm,form,source,step) do update set n=n+1`);
  const receiptExists=db.prepare('select 1 from measure_receipts where receipt=?');
  const deduct=db.prepare("update cohorts set n=max(n-1,0) where start=? and arm=? and form=? and source=? and step='start'");
  function record(data,at,origin) {
    const {start,arm,form,source,events}=data??{};
    const date=typeof start==='string'?Date.parse(start):NaN;
    const reject=[400,{error:'measurement'}];
    if(!Number.isFinite(date)||!Number.isInteger(date/DAY)||new Date(date).toISOString().slice(0,10)!==start||
      date>at||at-date>15*DAY||!['A','B','AB','A0','B0','control','challenge'].includes(arm)||
      !['mobile','desktop'].includes(form)||!['portal','site','unknown','slowden','playmint'].includes(source)||
      (origin && (origin==='portal')!==(source==='portal')) ||!Array.isArray(events)||!events.length||events.length>12)return reject;
    for(const ev of events)if(!Array.isArray(ev)||ev.length!==2||!(arm==='challenge'?shared:[...metrics,'cancel']).includes(ev[0])||
      typeof ev[1]!=='string'||!/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/.test(ev[1]))return reject;
    db.exec('BEGIN IMMEDIATE');
    try {
      for(const [name,receipt] of events) {
        // A saved-profile restore can race an offline first impression. Bind
        // cancellation to its exact cell and receipt, whichever arrives first.
        const hash=step=>createHash('sha256').update([start,arm,form,source,step,receipt].join('/')).digest();
        if(!once.run(hash(name),date+16*DAY).changes)continue;
        if(name==='cancel'){
          if(receiptExists.get(hash('start')))deduct.run(start,arm,form,source);
          continue;
        }
        if(name!=='start'||!receiptExists.get(hash('cancel')))add.run(start,arm,form,source,name);
      }
      db.exec('COMMIT');
    }catch(e){db.exec('ROLLBACK');throw e;}
    return [200,{accepted:events.length}];
  }
  function report(at) {
    const start=new Date(at-60*DAY).toISOString().slice(0,10);
    const groups=new Map();
    for(const row of db.prepare('select * from cohorts where start>=? order by start desc,arm,form,source').iterate(start)) {
      const {start,arm,form,source,step,n}=row;
      const key=[start,arm,form,source].join('/');
      if(!groups.has(key))groups.set(key,{start,arm,form,source,counts:{}});
      groups.get(key).counts[step]=n;
    }
    const windows={second:2,d1:3,d7:9};
    const age=start=>Math.floor((at-Date.parse(start))/DAY);
    // Aggregate before suppressing, so ten independent starts spread across
    // many small daily cells are still useful without returning those cells.
    const periods={};
    for (const days of [1,7,30]) {
      const byArm=new Map();
      for(const {start,arm,counts} of groups.values()){
        if(age(start)>=days || arm==='challenge')continue;
        if(!byArm.has(arm))byArm.set(arm,{arm,starts:0});
        const row=byArm.get(arm);
        row.starts+=counts.start??0;
        for(const [metric,wait] of Object.entries(windows)){
          if(age(start)<wait)continue;
          row[metric]??={total:0,n:0};
          row[metric].total+=counts.start??0;
          row[metric].n+=counts[metric]??0;
        }
      }
      periods[days]=[...byArm.values()].filter(r=>r.starts>=10);
      for(const row of periods[days])for(const metric of Object.keys(windows)){
        const window=row[metric];
        if(!window)continue;
        if(window.total<10)row[metric]=null;
        else if(window.n<10 || window.n>window.total)window.n=null;
      }
    }
    const rows=[];let small=false;
    for(const group of groups.values()){
      for(const key in group.counts)if(group.counts[key]<10)group.counts[key]=null;
      if(!(group.counts.start || group.counts.challenge)){small=true;continue;}
      group.mature=Object.fromEntries(Object.entries(windows).map(([k,n])=>[k,age(group.start)>=n]));
      rows.push(group);
    }
    return {periods,rows,small};
  }
  return {record,report,prune(at){
    db.prepare('delete from measure_receipts where expires<?').run(at);
    db.prepare('delete from cohorts where start<?').run(new Date(at-90*DAY).toISOString().slice(0,10));
  }};
}
