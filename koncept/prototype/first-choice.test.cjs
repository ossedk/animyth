const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const {readFileSync} = require('node:fs');
const storage = new Map();
globalThis.localStorage = {getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
require('./cards.js');
require('./collection.js');
const {collection, starters} = Animyth;

for (const pal of ['mossum','rillik','ombi']) test('Single first pack receipt · ' + pal, () => {
  storage.clear();
  const first = collection.openStarter(()=>.42,true,pal);
  assert.ok(first.some(({id})=>id===pal));
  assert.equal(collection.openStarter(()=>.99,true,'ombi'),null);
  assert.equal(collection.read().starterPal,pal);
  assert.equal(collection.read().starterOpened,1);
  collection.recordMatch(-1,false,'loss-1',true);
  collection.recordMatch(-1,false,'loss-1',true);
  assert.equal(collection.read().matches,1);
  assert.equal(collection.read().earned,1);
  assert.equal(collection.waiting(),7);
  assert.equal(collection.read().firstJourney,null);
  assert.deepEqual(collection.read().firstGift,{shown:false,won:false});
  const cards = collection.read().cards;
  for(let turn=0;turn<3;turn++) {
    assert.deepEqual(collection.firstPulls().map(p=>p.id),first.map(p=>p.id));
    assert.deepEqual(collection.read().cards,cards);
  }
  assert.equal(collection.finishFirstGift(),true);
  assert.equal(collection.finishFirstGift(),false);
  assert.equal(collection.waiting(),6);
  collection.recordMatch(1,false,'won-2',true);
  assert.deepEqual(collection.read().firstGift,{shown:true,won:true});
  assert.equal(collection.read().earned,2);
  for (let i=0;i<5;i++)collection.openStarter();
  assert.deepEqual(Object.keys(collection.read().cards).sort(),[...starters].sort());
  assert.ok(Object.values(collection.read().cards).every(c=>c.copies===1));
  assert.equal(collection.waiting(),2);
});

test('Legacy first journey keeps mandatory creator and never gains an optional pack', () => {
  storage.clear();
  collection.openStarter(()=>.1,true,'rillik');
  collection.recordMatch(1,false,'legacy');
  const progress=collection.read();
  assert.equal(progress.firstGift,null);
  assert.equal(progress.firstJourney,'reserved');
  assert.equal(collection.waiting(),6);
  assert.equal(collection.finishFirstGift(),false);
});

test('Save interrupted during upload keeps newer local reward dirty and retries on reconnect', async () => {
  class Storage {
    get length(){return this.map.size}
    key(i){return [...this.map.keys()][i]}
    getItem(k){return this.map.get(k)??null}
    setItem(k,v){this.map.set(k,v)}
    removeItem(k){this.map.delete(k)}
    map=new Map();
  }
  const db=new Storage(), handlers={}, timers=[], writes=[];
  let release;
  const env={Storage,localStorage:db,navigator:{},document:{addEventListener(){}},
    addEventListener:(event,fn)=>{handlers[event]=fn},
    setTimeout:fn=>{timers.push(fn)},clearTimeout(){},
    Animyth:{portal:{active:false},rival:{api:{key:'animyth.rival.v1',ask:async(path,body)=>{
      assert.equal(path,'/save/put');writes.push(body);
      if(writes.length===1)await new Promise(r=>release=r);
      return {version:writes.length};
    }}}}};
  env.window=env;
  vm.runInNewContext(readFileSync(require.resolve('./save.js'),'utf8'),env);
  db.setItem('animyth.save.v1',JSON.stringify({on:true,version:0,dirty:true}));
  db.setItem('animyth.collection.v3','before');
  handlers.pagehide();
  db.setItem('animyth.collection.v3','after');
  release();
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(JSON.parse(db.getItem('animyth.save.v1')).dirty,true);
  handlers.online();
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(writes[1].base,1);
  assert.equal(writes[1].data['animyth.collection.v3'],'after');
  assert.equal(JSON.parse(db.getItem('animyth.save.v1')).dirty,false);
});
