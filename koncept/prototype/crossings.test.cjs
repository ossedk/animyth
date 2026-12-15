const test=require('node:test');
const assert=require('node:assert/strict');
require('./cards.js');require('./battle.js');require('./crossings.js');
const {battle:B,crossingsGame:game}=Animyth;
test('public codes identify immutable puzzles, never players or private hands',()=>{
  assert.deepEqual(game.ids,['wave-1','wave-2']);
  for (const value of ['wave-3','',null,'wave-1#x','<img>','../','prototype','constructor','0','wave-2&room=123']) assert.equal(game.index(value),-1);
  for (const value of [-1,6,0.5,'1',NaN]) assert.equal(game.create(value),null);
});
test('all 18 bridge outcomes, start and reveal are reproducible without a profile or economy',()=>{
  const results=[[0,1,-1],[1,0,-1],[1,1,-1],[1,0,-1],[1,1,-1],[1,0,-1]];
  for(const [index,expected] of results.entries()){
    const scenario=game.create(index),before=JSON.stringify(scenario);
    assert.deepEqual(scenario.start.sides.map(s=>s.points),[2,2]);
    for(const lane of [0,1,2]){
      const {state,phases}=scenario.answer(lane);
      assert.equal(state.outcome,expected[lane]);
      assert.deepEqual(state,game.create(index).answer(lane).state);
      assert.equal(JSON.stringify(scenario),before);
      const played=B.preview(scenario.preview,0,[{id:scenario.id,lane}]);
      assert.equal(played.sides[0].board[lane].at(-1).id,scenario.id);
      if(index===0&&lane===1){
        assert.deepEqual(state.sides.map(s=>s.points),[6,4]);
        assert.equal(state.sides[0].board[2][0].life,2);
        assert.equal(phases[0].events.find(e=>e.kind==='boelge').destination,2);
      }
      assert(game.explain(index,lane).length>20);
    }
  }
});
