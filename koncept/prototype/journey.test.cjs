const test = require('node:test');
const assert = require('node:assert/strict');
const storage = new Map();
globalThis.localStorage = {getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
require('./cards.js');
require('./battle.js');
require('./campaign.js');
require('./collection.js');
require('./journey.js');
const {collection,journey,campaign,battle,starterDeck,starters} = Animyth;
for(const pal of ['ombi','mossum','rillik']) test('First prize and regular packs: '+pal,()=>{
  storage.clear(); Animyth.intro={companion:()=>pal};
  const first=collection.openStarter(()=>.5,true);
  assert.ok(first.some(p=>p.id===pal));
  assert.equal(first.find(p=>p.id==='ombi').edition,'founder');
  assert.deepEqual(collection.firstPulls().map(p=>p.id),first.map(p=>p.id));
  collection.addBond([pal,pal]); assert.equal(collection.read().bond[pal],1);
  collection.firstStage(null);
  Animyth.intro={companion:()=>'ombi'};
  for(let i=0;i<5;i++)collection.openStarter();
  assert.deepEqual(Object.keys(collection.read().cards).sort(),[...starters].sort());
  assert.equal(collection.openStarter(),null);
  collection.favorite(pal);assert.equal(collection.read().favorite,pal);
});
test('Solo replay restores next round, current plan and priority without applying rewards twice',()=>{
  storage.clear();
  const options={deck:starterDeck,keeper:0,gifts:[[],[]],calls:['guard',null],realms:['ember','ember']};
  let s=journey.start(3,options,null);
  for(let i=0;i<4;i++){
    const plan=battle.choosePlan(s,0);
    journey.checkpoint(s,plan);
    const recovered=journey.restore(options,null);
    assert.deepEqual(recovered.plan,JSON.parse(JSON.stringify(plan)));
    assert.deepEqual(recovered.state,s);
    s=battle.resolveRound(s,[plan,battle.chooseBot(s,plan)]).state;
    journey.advance(plan,s);
    assert.deepEqual(journey.restore(options,null).state,s);
  }
  const id=journey.id;
  collection.recordMatch(1,false,id);collection.recordMatch(1,false,id);
  assert.equal(collection.read().matches,1);assert.equal(collection.read().packs,1);
  assert.equal(journey.restore(options,null),null);
  storage.set('animyth.solo.v1','{');assert.equal(journey.restore(options,null),null);
});
test('Resuming The Two Gates recovers the bonus draw using the seed without saving a hand',()=>{
  storage.clear();
  const node={realm:'ember',index:1};
  const options={...campaign.paths.ember[1].match(),deck:starterDeck,keeper:0,gifts:[[],[]],calls:[null,null],realms:['ember','ember'],bridges:true,teachDraw:true};
  const s=journey.start(3,options,node);
  assert.ok(s.sides[0].hand.includes('halowl'));
  const bonus=s.sides[0].deck[0];
  const plan={plays:[{id:'halowl',lane:1}],wake:null,call:null};
  const after=battle.resolveRound(s,[plan,battle.chooseBot(s,plan)]).state;
  journey.advance(plan,after);
  assert.ok(!storage.get('animyth.solo.v1').includes('priorHand'));
  const restored=journey.restore(options,node);
  assert.deepEqual(restored.state,after);
  assert.deepEqual(restored.priorHand,s.sides[0].hand);
  assert.equal(restored.state.sides[0].hand.find(id=>!restored.priorHand.includes(id)),bonus);
});
test('Last-round plays include fallen legends, omit cancelled choices, aliases and partner cards',()=>{
  const history=[{events:[]},{events:[{type:'play',side:0,id:'ombi'},{type:'hit',fallen:[true,false]},
    {type:'play',side:0,id:'ombi'},{type:'play',side:0,id:'mossum'},{type:'play',side:1,id:'rillik'}]}];
  assert.deepEqual(journey.participants(history,new Set(['ombi','rillik','bulo'])),['ombi']);
});
test('All Wardens use current board rules while standing',()=>{
  for (const realm of campaign.order){
    const rules=campaign.paths[realm].at(-1).match();
    const s=battle.createMatch(0,{...rules,place:realm});
    assert.ok(journey.advice(s));
    if(realm==='bastion'){
      assert.match(journey.advice(s),/worth 3/);
      s.round=2;assert.match(journey.advice(s),/worth 4/);
    }
    s.sides[1].board[1]=[];assert.equal(journey.advice(s),null);
  }
});

test('Bulo demonstration uses the Warden rules and leaves the player and checkpoint untouched',()=>{
  const prior=[...storage];
  assert.deepEqual(journey.buloGrowth(),[2,3,4]);
  assert.deepEqual([...storage],prior);
});
test('Only store a memory when the favourite actually fought',()=>{
  storage.clear(); Animyth.intro={companion:()=>'ombi'};
  collection.openStarter(()=>.5,true);
  collection.favorite('ombi');
  const history=[{round:3,lanes:[{winner:1}],events:[{side:0,type:'play',id:'ombi',lane:0}]}];
  collection.captureMoment(history,[]);
  assert.equal(collection.read().moments.ombi,undefined);
  collection.captureMoment(history,['ombi']);
  assert.deepEqual(collection.read().moments.ombi,{round:3,lane:0,helped:null});
});
