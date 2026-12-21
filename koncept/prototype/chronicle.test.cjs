const test = require('node:test');
const assert = require('node:assert/strict');
const storage = new Map();
const key = 'animyth.campaign.v1';
global.localStorage = {getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)};
global.window = global;
global.document = {documentElement:{}, querySelectorAll:()=>[]};
global.location = {hostname:'play.animyth.gg',search:''};
let pal = 'ombi', matches = 0;
global.Animyth = { intro:{companion:()=>pal}, collection:{read:()=>({matches})} };
for(const file of ['locale','locale-en','cards','campaign','lore']) require('./'+file+'.js');
const {campaign:c, cards, playable, memories} = Animyth;
const before = Object.fromEntries(playable.map(id=>[id,AnimythLocale.card(id).ability]));
require('./legend-lines.js');
test('card lines come from the 200 illustrated stories without changing abilities',()=>{
  const legends = Object.assign({},...c.order.map(id=>require('./site/stories/'+id+'.json')),AnimythHomeText);
  assert.equal(playable.length,200);
  assert.equal(Object.keys(Animyth.legendLines).length,200);
  for (const id of playable) {
    assert.equal(AnimythLocale.card(id).lore,legends[id].line);
    assert.deepEqual(AnimythLocale.card(id).ability,before[id]);
  }
  for(const realm of c.order) {
    assert.ok(Object.keys(memories).filter(id=>cards[id].faction===realm && memories[id].length===3).length>=7);
  }
  assert.equal(Object.keys(Animyth.crossings).length,62);
  for (const [id,{friend,text}] of Object.entries(Animyth.crossings)) {
    assert.notEqual(cards[id].faction,cards[friend].faction);
    if (cards[id].wave === 2) assert.equal(legends[id].friend,friend);
    else assert.notEqual(legends[id].friend,friend);
    assert.deepEqual(Animyth.crossings[friend],{friend:id,text});
  }
});
test('all three rivals exchange one friend at equal cost after each crossing',()=>{
  for (pal of ['ombi','mossum','rillik']) {
    let previous;
    for (const [n,realm] of c.order.entries()) {
      const deck = c.paths[realm][3].match().foe;
      assert.equal(new Set(deck).size,12);
      assert.equal(deck[0],c.rivalPal());
      assert.ok(!deck.includes(pal));
      assert.ok(!deck.some(id=>Object.values(c.wardens).includes(id)));
      if(previous){
        const diff=deck.filter((id,i)=>previous[i]!==id);
        assert.equal(diff.length,1);
        assert.equal(cards[diff[0]].faction,c.order[n-1]);
        assert.deepEqual(deck.map(id=>cards[id].cost),previous.map(id=>cards[id].cost));
      }
      previous=deck;
    }
  }
});
test('all 42 steps plus the finale are single-use, with independent Tide and finale checkpoints',()=>{
  for(const standing of [true,false]){
    storage.clear(); matches=0; c.begin();
    for(const realm of c.order) {
      for(let index=0;index<7;index++){
        const step=c.node();
        assert.equal(step.realm,realm);
        assert.equal(step.index,index);
        matches++;
        assert.ok(c.clear(step,{sides:[null,{board:[[],standing?[{boss:true}]:[],[]]}]}));
        assert.equal(c.clear(step),null);
        const saved=JSON.parse(storage.get(key));
        if([3,6].includes(index)) {
          assert.deepEqual(saved.pendingScene,{realm,index});
          if(index===6) {
            assert.equal(saved.routes[realm],standing?'bridges':'card');
            assert.equal(c.fresh(true),realm);
          }
          c.finishScene(step);
        }
        assert.equal(c.progress().pendingScene,undefined);
      }
    }
    const last=c.node();
    assert.ok(last.ending);
    c.choosePlace('tide'); assert.equal(c.progress().place,undefined);
    c.choosePlace('grove'); c.choosePlace('lumen'); c.bookmark(6);
    assert.equal(c.progress().place,'grove');
    assert.equal(c.progress().finalePage,6);
    c.acknowledgeArrival();
    assert.equal(c.progress().tovoArrival,undefined);
    assert.ok(c.clear(last)); assert.equal(c.clear(last),null);
    const completed=c.progress();
    c.acknowledgeArrival();
    c.acknowledgeArrival();
    assert.deepEqual(c.progress(),{...completed,tovoArrival:true});
    assert.equal(c.fresh(true),'kalyra'); assert.equal(c.fresh(true),null);
    assert.equal(c.node(),null);
    assert.equal(c.progress().finalePage,undefined);
  }
});
test('previous saves retain their position and cannot rewind by repeating a win',()=>{
  storage.clear(); matches=8;
  assert.equal(c.node().index,1);
  storage.set(key,JSON.stringify({ember:7,grove:7,bastion:4}));
  assert.equal(c.node().realm,'bastion');
  assert.equal(c.clear({realm:'grove',index:6}),null);
  assert.equal(c.node().index,4);
  storage.set(key,JSON.stringify({...Object.fromEntries(c.order.map(r=>[r,7])),ended:true}));
  assert.equal(c.node(),null);
});
