// Offline fixture: the real save code runs with isolated storage and an
// in-memory versioned server. There are no account tokens or network calls.
const test=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const source=require('node:fs').readFileSync(require.resolve('./save.js'),'utf8');
const settle=()=>new Promise(resolve=>setImmediate(resolve));
const flag='animyth.save.v1', collection='animyth.collection.v3', solo='animyth.solo.v1';
const game=(matches,shown=false)=>({[collection]:JSON.stringify({matches,starterOpened:1,starterPal:'mossum',
  cards:{mossum:{}},firstGift:{shown,won:true}})});
function fixture({dirty=true,version=2,initial=game(1),cloud=game(2,true),checkpoint=false,hold=false}={}){
  class Storage {
    store=new Map();
    get length(){return this.store.size}
    key(n){return [...this.store.keys()][n]}
    getItem(key){return this.store.get(key)??null}
    setItem(key,value){
      if(this.fail===value)throw new Error('test quota');
      this.store.set(key,value);
    }
    removeItem(key){this.store.delete(key)}
  }
  const db=new Storage(), handlers={}, dialogEvents={}, reads=[],writes=[];
  const dialog={setAttribute(){},open:false,showModal(){this.open=true},close(){this.open=false;dialogEvents.close()},
    addEventListener:(name,fn)=>dialogEvents[name]=fn,querySelector:()=>({focus(){}})};
  const document={body:{append(){}},addEventListener:(name,fn)=>handlers[name]=fn,createElement:()=>dialog};
  const server={version,cloud,saving:true}, base={on:true,version:1,dirty};
  let clears=0,reloads=0,release;
  const waiting=hold?new Promise(r=>release=r):null;
  db.setItem(flag,JSON.stringify(base));
  db.setItem('animyth.rival.v1',JSON.stringify({id:'local-fixture'}));
  for (const [k,v] of Object.entries(initial))db.setItem(k,v);
  if(checkpoint)db.setItem(solo,'unfinished');
  const ask=async (path,body={})=>{
    if(path==='/save/get'){
      reads.push(body);if(!body.only && waiting)await waiting;
      return {saving:server.saving,version:server.version,data:body.only?null:server.cloud};
    }
    assert.equal(path,'/save/put');writes.push(body);
    if(body.base!==server.version)throw Object.assign(Error('stale'),{status:409});
    server.cloud={...body.data};
    return {version:++server.version};
  };
  const ctx={Storage,localStorage:db,navigator:{},document,location:{reload(){reloads++}},
    addEventListener:(name,fn)=>handlers[name]=fn,setTimeout(){},clearTimeout(){},
    Animyth:{keepsakes:{clear(){clears++}},rival:{api:{key:'animyth.rival.v1',ask}}}};
  ctx.window=ctx;
  vm.runInNewContext(source,ctx);
  const click=async (name,choose)=>{
    const target={dataset:{choose},closest:key=>key==='[data-'+name+']'?target:null};
    assert.ok(dialog.open&&dialog.innerHTML.includes('data-'+name),name+' available in '+dialog.innerHTML);
    dialogEvents.click({target});await settle();
  };
  return {db,server,dialog,click,handlers,writes,reads,release,open:()=>ctx.Animyth.save.open(),
    local:()=>db.getItem(collection),state:()=>JSON.parse(db.getItem(flag)),on:()=>ctx.Animyth.save.on(),
    counts:()=>({clears,reloads})};
}
test('409, dismiss, pagehide and reconnect keep both games and a sealed reward until a confirmed choice',async()=>{
  const f=fixture({version:1,dirty:false});await settle();
  f.db.setItem(collection,game(4)[collection]);f.server.version=2;
  f.handlers.online();await settle();
  assert.equal(f.writes.length,1);assert.equal(f.state().conflict,true);
  assert.match(f.dialog.innerHTML,/First pack waiting/);assert.equal(f.on(),false);
  await f.click('close');f.handlers.online();f.handlers.pagehide();await settle();
  assert.equal(f.writes.length,1);assert.equal(f.local(),game(4)[collection]);assert.deepEqual(f.server.cloud,game(2,true));
  f.open();await settle();await f.click('choose','device');
  assert.match(f.dialog.innerHTML,/cannot be undone/);assert.equal(f.writes.length,1);
  await f.click('compare');await f.click('choose','device');await f.click('replace');
  assert.equal(f.writes.length,2);assert.equal(f.writes[1].base,2);
  assert.deepEqual(f.server.cloud,game(4));assert.equal(f.state().version,3);assert.equal(f.state().dirty,false);
  assert.equal(f.on(),true);assert.deepEqual(f.counts(),{clears:0,reloads:0});
});
test('a newer cloud version at boot requires two actions before replacing local changes or a local checkpoint',async()=>{
  for(const dirty of [true,false]){
    const f=fixture({dirty,checkpoint:!dirty});await settle();
    assert.equal(f.state().conflict,true);assert.equal(f.local(),game(1)[collection]);
    await f.click('choose','cloud');
    assert.equal(f.local(),game(1)[collection]);if(!dirty)assert.equal(f.db.getItem(solo),'unfinished');
    await f.click('replace');assert.equal(f.local(),game(2,true)[collection]);
    assert.deepEqual(f.counts(),{clears:0,reloads:1});assert.equal(f.writes.length,0);
    assert.equal(f.db.getItem(solo),null);assert.equal(f.state().dirty,false);
  }
});
test('a game changed during comparison requires a new choice, including a second 409',async()=>{
  for(const side of ['device','cloud']){
    const f=fixture();await settle();await f.click('choose',side);
    f.server.version++;f.server.cloud=game(6,true);
    await f.click('replace');assert.match(f.dialog.innerHTML,/One game changed/);
    assert.deepEqual(f.server.cloud,game(6,true));assert.equal(f.local(),game(1)[collection]);
    assert.equal(f.state().conflict,true);
    await f.click('choose',side);
    f.db.setItem(collection,game(7)[collection]);await f.click('replace');
    assert.match(f.dialog.innerHTML,/One game changed/);
    assert.equal(f.local(),game(7)[collection]);assert.deepEqual(f.server.cloud,game(6,true));
  }
});
test('an unsent first reward arriving during the initial GET is preserved',async()=>{
  const f=fixture({hold:true,dirty:false});await settle();
  f.db.setItem(collection,game(3)[collection]);f.release();await settle();
  assert.equal(f.local(),game(3)[collection]);assert.equal(f.state().conflict,true);
  assert.deepEqual(f.counts(),{clears:0,reloads:0});
});
test('ordinary clean sync keeps local memories',async()=>{
  const f=fixture({dirty:false});await settle();
  assert.deepEqual(f.counts(),{clears:0,reloads:1});assert.equal(f.local(),game(2,true)[collection]);
  assert.equal(f.writes.length,0);
});
test('a failed restore rolls back the collection and checkpoint',async()=>{
  const f=fixture({checkpoint:true});await settle();await f.click('choose','cloud');
  f.db.fail=game(2,true)[collection];await f.click('replace');
  assert.equal(f.local(),game(1)[collection]);assert.equal(f.db.getItem(solo),'unfinished');
  assert.equal(f.state().conflict,true);assert.match(f.dialog.innerHTML,/Saving paused/);
});
test('a later version from an older client cannot silently erase the first gift',async()=>{
  const f=fixture({dirty:false,cloud:{[collection]:JSON.stringify({matches:3,starterOpened:1,starterPal:'mossum'})}});
  await settle();
  assert.equal(f.local(),game(1)[collection]);assert.equal(f.state().conflict,true);
  assert.deepEqual(f.counts(),{clears:0,reloads:0});
});
