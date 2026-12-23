import test from 'node:test';
import assert from 'node:assert/strict';
import {approved,encounters,encounterOf} from './encounters.mjs';
import {lives} from './legend-life.mjs';
import {composeDuel,stakeOrder,stories} from './duel-drama.mjs';

test('twelve pairs, each known legends, each told once and found from either side',()=>{
  assert.equal(approved,true);
  assert.equal(encounters.length,12);
  assert.equal(new Set(encounters.flatMap(entry=>entry.pair)).size,24);
  for(const entry of encounters){
    for(const id of entry.pair)assert.ok(lives[id],id);
    assert.ok(entry.why.length>10);
    assert.equal(encounterOf(entry.pair),entry);assert.equal(encounterOf([...entry.pair].reverse()),entry);
  }
  assert.equal(encounterOf(['ombi','tuffel']),null);
});
test('a greeting moves the fight, never its order or its outcome',()=>{
  const fighters=[{ranged:false,mass:.7},{ranged:true,mass:.4}];
  for(const fallen of [[false,true],[true,true],[false,false]])for(const stakes of stakeOrder)for(const story of stories.filter(s=>s!=='survive')){
    const hit={lane:1,ids:['a','b'],damage:[2,3],lifeBefore:[6,3],guarded:[],fallen};
    const plain=composeDuel(hit,fighters,{story,stakes});
    for(const greeting of ['rival','story']){
      const met=composeDuel(hit,fighters,{story,stakes,greeting});
      assert.deepEqual(met.order,plain.order);
      assert.ok(met.greet.at===met.walk&&met.greet.until<=Math.min(...met.order.map(side=>met.starts[side]+met.beats[side].windUp)));
      if(greeting==='rival'){assert.ok(met.walk<plain.walk);assert.ok(met.length<=4.5);}
    }
  }
});
