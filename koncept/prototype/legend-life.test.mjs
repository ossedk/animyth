import test from 'node:test';
import assert from 'node:assert/strict';
import {lives,lifePose,still,falls,stridesFor,wakeOf} from './legend-life.mjs';
import {signatures} from './signature-moves.mjs';

const ids=Object.keys(lives);
const at=(id,action,progress,more={})=>lifePose(id,{action,progress,t:1,facing:1,...more}).pose;
test('every legend has a way to walk, fall, take a blow, wake and rest',()=>{
  assert.equal(ids.length,200);
  for(const id of Object.keys(signatures))assert.ok(lives[id],id);
  for(const id of ids){assert.ok(falls[lives[id].fall],id);assert.ok(wakeOf(id).way);assert.ok(stridesFor(id,1,1)>=1);}
  for(const [key,least] of [['gait',12],['fall',10],['react',10],['wake',10]])assert.ok(new Set(ids.map(id=>lives[id][key])).size>=least,key);
});
test('no pose ever breaks, at any moment of any action',()=>{
  for(const id of ids)for(const action of ['walk','idle','hit','fall','wake','cheer','attack','enter'])for(let i=0;i<=12;i++)
    for(const [key,value] of Object.entries(at(id,action,i/12,{power:.7,home:true,again:i%3})))
      if(typeof value==='number')assert.ok(Number.isFinite(value)&&Math.abs(value)<26,[id,action,i,key,value].join(' '));
});
test('nobody moves for a player who asked for calm',()=>{
  for(const id of ids)assert.deepEqual(lifePose(id,{action:'walk',progress:.5,calm:true}).pose,still());
});
test('two legends never share the same movements',()=>{
  const track=(id,action)=>[.2,.35,.5,.65,.8].flatMap(p=>Object.entries(at(id,action,p)).filter(([,v])=>typeof v==='number').map(([,v])=>v));
  for(const action of ['walk','hit','fall','wake','cheer']){
    const seen=new Map(ids.map(id=>[id,track(id,action)]));let twins=0;
    for(const [i,a] of ids.entries())for(const b of ids.slice(i+1)){
      const x=seen.get(a),y=seen.get(b);if(x.length===y.length&&Math.hypot(...x.map((v,n)=>v-y[n]))<.02)twins++;
    }
    assert.equal(twins,0,action);
  }
});
