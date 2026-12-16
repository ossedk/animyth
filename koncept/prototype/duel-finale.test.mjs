import { test } from 'node:test';
import assert from 'node:assert/strict';
import { decidingBridge, heldAtOne } from './duel-finale.mjs';
import './cards.js';
import './battle.js';

const result = (outcome, a, b, overtime=false) => ({outcome, overtime, sides:[{points:a},{points:b}]});
const lane = (a,b,value=1) => ({totals:[a,b],winner:Math.sign(a-b),value});
const hit = (lane, side = 0) => ({type:'hit',lane,damage:[2,2],lifeBefore:side?[2,3]:[3,2],fallen:[side===1,side===0]});
const round = {lanes:[lane(3,0),lane(0,6),lane(7,4)],events:[hit(0),hit(1,1)]};

test('no false ending on a fresh overtime deal, another tied exchange, or a shared result',()=>{
  assert.equal(decidingBridge(round,result(null,9,9,true)),null);
  assert.equal(decidingBridge(round,result(null,10,10,true)),null);
  assert.equal(decidingBridge(round,result(0,10,10,true)),null);
  assert.equal(decidingBridge(round,result(null,9,8)),null);
});

test('sudden death selects the same deciding knockout from both seats, even on the first bridge',()=>{
  assert.deepEqual(decidingBridge(round,result(1,10,9,true)),{lane:0,side:0,strike:true});
  const flipped={lanes:[lane(0,3),lane(6,0),lane(4,7)],events:[hit(0,1),hit(1)]};
  assert.deepEqual(decidingBridge(flipped,result(-1,9,10,true)),{lane:0,side:1,strike:true});
});

test('an uncontested winning bridge gets the score light without a fictitious strike',()=>{
  const turn={lanes:[lane(0,3),lane(4,0,3),lane(1,0)],events:[hit(0,1),hit(2)]};
  assert.deepEqual(decidingBridge(turn,result(1,14,12)),{lane:1,side:0,strike:false});
  assert.equal(decidingBridge(turn,result(1,20,12)),null);
  const mutual={lanes:[lane(2,0)],events:[{...hit(0),fallen:[true,true]}]};
  assert.deepEqual(decidingBridge(mutual,result(1,9,8)),{lane:0,side:0,strike:false});
});

test('overtime power tiebreak uses the lane totals at scoring time',()=>{
  const turn={lanes:[lane(4,4),lane(0,9),lane(7,0)],events:[hit(1,1),hit(2)]};
  assert.deepEqual(decidingBridge(turn,result(-1,10,10,true)),{lane:1,side:1,strike:true});
});

test('last stand requires an actual loss of life down to one, including Guard and Twin Strike',()=>{
  assert.equal(heldAtOne(hit(0),0),true);
  assert.equal(heldAtOne(hit(0),1),false);
  const guarded={...hit(0),guarded:[true,false],damage:[8,2],twin:[false,true]};
  assert.equal(heldAtOne(guarded,0),true);
  assert.equal(heldAtOne({...guarded,lifeBefore:[1,2]},0),false);
  assert.equal(heldAtOne({...guarded,damage:[1,2]},0),false);
  assert.equal(heldAtOne({...guarded,lifeBefore:undefined},0),false);
});

test('real deal from tied regulation through sudden death leaves the match and replay intact',()=>{
  const {battle,starterDeck}=globalThis.Animyth;
  const match=battle.createMatch(0,{bridges:true,traits:[],random:()=>.45});
  match.round=6;
  const tied=battle.resolveRound(match,[{},{}]).state;
  const extra=battle.openOvertime(tied,[starterDeck,starterDeck],()=>.42);
  assert.equal(decidingBridge(tied.history.at(-1),extra),null);
  const play=extra.sides[0].hand.find(id=>battle.canPlay(extra,0,id,1));
  assert.ok(play);
  const next=battle.resolveRound(extra,[{plays:[{id:play,lane:1}]},{}]);
  const snapshot=structuredClone(next);
  assert.equal(next.state.round,7);
  assert.deepEqual(decidingBridge(next.state.history.at(-1),next.state),{lane:1,side:0,strike:false});
  assert.deepEqual(next,snapshot);
});
