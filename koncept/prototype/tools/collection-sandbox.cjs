// 5C. Read-only Monte Carlo. No app, profile, reward, portal or server calls.
// Usage: node tools/collection-sandbox.cjs 100000 > ../../reports/Animyth-49/kort-sandkasse.csv
const assert = require('node:assert/strict');
require('../cards.js');
require('../collection.js');
const { cards, playable, starters, collection:{odds,packSize} } = globalThis.Animyth;
const rarity=['common','rare','epic','legendary'];
const left=rarity.map(t=>playable.filter(id=>!starters.includes(id)&&cards[id].rarity===t).length);
const goals=[120,130,140,149,150], N=Number(process.argv[2]||100000);
assert(Number.isSafeInteger(N)&&N>0);
assert.equal(left.reduce((n,m)=>n+m,starters.length),150);
const random=seed=>()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
function table(rows) {
  let total=0;
  const cutoffs=rows.map(([r,p])=>[rarity.indexOf(r),total+=p]);
  assert(Math.abs(total-1)<1e-8);
  return x=>{
    for(let i=0;i<cutoffs.length;i++) if(x<cutoffs[i][1])return cutoffs[i][0];
    throw Error('Bad rarity odds');
  };
}
const slot=table(odds.slot), chance=table(odds.chance);
function policy(gate,wait,completion) {
  return {gate,wait,completion,awards:0,opened:0,finished:0,reach:goals.map(()=>new Uint16Array(N)),last:new Uint16Array(N)};
}
const policies=[policy(0,0,0)];
for(const gate of goals.slice(0,-1))for(const wait of [6,8])for(const completion of [1,.05])policies.push(policy(gate,wait,completion));
for(let i=0;i<N;i++) {
  // Same stream of normal packs and same willingness to do a task for every scenario.
  // Independent seeds keep the number of tasks from altering subsequent pack odds.
  const roll=random(20261214+i*7919), accept=random(718291+i*48271);
  const runs=policies.map(p=>({p,missing:left.slice(),have:starters.length,dry:0,goal:0,open:false}));
  let epic=0,legendary=0,pack=0;
  while(runs[0].have<150) {
    pack++;
    const draws=[0,0,0,0];
    for(let j=1;j<packSize;j++)draws[slot(roll())]++;
    let tier=chance(roll());
    if(++legendary>=odds.legendaryPity)tier=3;
    else if(epic+1>=odds.epicPity&&tier===1)tier=2;
    if(tier===3)legendary=0;
    epic=tier===1?epic+1:0;
    draws[tier]++;
    const willing=accept();
    for(const run of runs) {
      if(run.have===150)continue;
      const {p,missing}=run, before=run.have;
      // The client picks a least-owned card including pulls earlier in this pack.
      // Within a tier, every card is new until all its species are present.
      for(let t=0;t<4;t++) {
        const newSpecies=Math.min(missing[t],draws[t]);
        run.have+=newSpecies; missing[t]-=newSpecies;
      }
      if(p.wait && run.have<150) {
        run.dry=before<p.gate||run.have>before ? 0 : run.dry+1;
        if(!run.open && run.dry>=p.wait) {run.open=true;p.opened++;}
        // One non-expiring task at a time. Completion gives one missing species
        // from the rarest available tier. No changes to either pity counter.
        if(run.open && willing<p.completion) {
          let t=3;
          while(t>0 && !missing[t])t--;
          assert(missing[t]>0);
          missing[t]--;run.have++;p.awards++;run.open=false;run.dry=0;
        }
      }
      while(run.goal<goals.length && run.have>=goals[run.goal])p.reach[run.goal++][i]=pack;
      if(run.have===150) {p.finished++;p.last[i]=pack-p.reach[3][i];}
    }
  }
}
function quantiles(samples) {
  samples.sort();
  return [.1,.5,.9].map(p=>samples[Math.floor(N*p)]);
}
console.log('albums,gate,dry_packs,completion_per_open_task_per_pack,p50_120,p50_130,p50_140,p50_149,p10_150,p50_150,p90_150,p50_149_to_150,p90_149_to_150,mean_offers,mean_awards');
for(const p of policies) {
  assert.equal(p.finished,N);assert(p.awards<=p.opened);
  if(!p.wait)assert.equal(p.awards,0);
  const medians=p.reach.slice(0,-1).map(target=>quantiles(target)[1]);
  console.log([N,p.gate,p.wait,p.completion,...medians,...quantiles(p.reach[4]),...quantiles(p.last).slice(1),
    (p.opened/N).toFixed(3),(p.awards/N).toFixed(3)].join(','));
}
