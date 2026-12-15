const test=require('node:test');
const assert=require('node:assert/strict');
const db=new Map(), key='animyth.collection.v3';
global.window=global;
global.document={documentElement:{}, querySelectorAll:()=>[]};
global.location={search:''};
global.localStorage={getItem:k=>db.get(k)??null,setItem:(k,v)=>db.set(k,v)};
for(const name of ['locale','locale-en','cards','collection','campaign','battle','lore','legend-lines','chronicle']) require('./'+name+'.js');
const {collection:c,chronicle:ch,playable,cards,battle:B}=Animyth;
const pair=['ombi','mossum'];
const start=(ids=pair,more={})=>{
  db.clear();
  db.set(key,JSON.stringify({cards:Object.fromEntries(ids.map(id=>[id,{copies:1,finish:'standard'}])),...more}));
};
const play=(id,lane=1,extra={})=>({type:'play',side:0,id,lane,...extra});
const round=(round,events,winner=1)=>({round,events,lanes:[{winner},{winner},{winner}]});
const one=(id,kind)=>ch.lifeStory(id)?.pages.find(p=>p.kind===kind);
const history=[round(1,[play('ombi')]),round(2,[play('mossum')])];

test('the 150 legends each have a distinct, earned title and a personal line from their first actual play',()=>{
  start(playable);
  const old=c.read(), stats=JSON.stringify(cards);
  const titles=new Set(), voices=new Set();
  for(let i=0;i<playable.length;i+=6){
    const ids=playable.slice(i,i+6);
    assert.equal(ch.lifeStory(ids[0]),null);
    const events=ids.map((id,j)=>play(id,j%3));
    c.addBond(ids,[round(1,events)],'ember','match-'+i);
    const after=c.read();
    for(const id of ids){
      const {worn,partner,pages}=ch.lifeStory(id,after);
      assert.equal(worn.kind,'arrival');
      assert.equal(worn.outing,1);
      assert.notEqual(partner,id);
      assert(!/life[A-Z]|[{}]|undefined/i.test(pages.map(p=>[p.title,p.voice,p.proof,p.when].join(' ')).join('|')),id);
      assert.equal(worn.proof.includes(cards[id].name),true,id);
      titles.add(worn.title);voices.add(worn.voice);
    }
  }
  assert.equal(voices.size,150);
  assert.equal(titles.size,150);
  const after=c.read();
  for(const name of ['cards','earned','packs','marks','wins','decks','matches','starterOpened']) assert.deepEqual(after[name],old[name]);
  assert.equal(JSON.stringify(cards),stats);
  assert.match(ch.lifeLink('ombi',after,{damage:17}),/Your star · 17 damage dealt/);
});

test('one real relay in the battle engine leaves two perspectives',()=>{
  start();
  let s=B.createMatch(0,{relay:true,stage:{traits:false}});
  s.sides[0].hand=pair.slice();
  const go=move=>{s=B.resolveRound(s,[{plays:[move]},{plays:[]}]).state};
  go({id:'ombi',lane:1});
  assert.equal(ch.lifeStory('ombi'),null);
  go({id:'mossum',lane:1,cover:true});
  assert.equal(s.history[1].events[0].protectedId,'ombi');
  assert.equal(s.relay,false);
  c.addBond(pair,s.history,'ember','relay');
  assert.equal(one('mossum','cover').title,'First in Line');
  assert.equal(one('ombi','sheltered').title,'Safe Behind Mossum');
  assert.equal(one('ombi','sheltered').when,'Battle 1 together · Ember · Round 2');
  assert.equal(one('mossum','cover').where,'Ashbridge');
  assert.equal(ch.lifeStory('ombi').latest.kind,'sheltered');
  assert.deepEqual(c.addBond(pair,s.history,'ember','relay'),[]);
  assert.equal(c.read().books.ombi.life.visits,1);
});

test('a later ally must be owned and actually sent to that bridge before Old Friends can be earned',()=>{
  start(['ombi']);
  c.addBond(pair,history,'ember','loan');
  assert.equal(ch.lifeStory('mossum'),null);
  assert.equal(ch.lifeStory('ombi').partner,undefined);
  assert.equal(ch.lifeLink('mossum'),'');
  assert.equal(c.read().bond.mossum,undefined);
  start([...pair,'pipple']);
  const apart=[round(1,[play('ombi'),play('mossum',0)])];
  c.addBond(pair,apart,'tide','1');
  assert.equal(ch.lifeStory('ombi').partner,undefined);
  c.addBond(pair,history,'ember','2');
  assert.equal(one('mossum','duo').proof,'You sent Ombi to Ashbridge in round 1, then Mossum in round 2.');
  c.addBond(['ombi','pipple'],[round(1,[play('pipple'),play('ombi')])],'bastion','3');
  assert.equal(c.read().books.ombi.life.visits,1);
  c.addBond(pair,history,'grove','4');
  assert.equal(one('ombi','reunion'),undefined);
  assert.match(ch.lifeStory('ombi').goal,/One more battle/);
  c.addBond(pair,history,'veil','5');
  for(const id of pair)assert.equal(one(id,'reunion').title,'Old Friends');
  assert.equal(one('ombi','reunion').outing,5);
  assert.equal(ch.lifeStory('ombi').partner,'mossum');
  assert.equal(ch.lifeStory('ombi').earned.kind,'reunion');
});

test('support requires a positive benefit between two owned, fielded friends and keeps the real giver',()=>{
  const ability={type:'ability',kind:'gnist',side:0,id:'ombi',lane:1,target:'mossum',amount:1};
  const events=[play('ombi'),play('mossum',2)];
  for(const details of [{amount:0},{side:1},{kind:'drain'},{target:'__proto__'},{target:'ombi'}]){
    start();c.addBond(pair,[round(1,[...events,{...ability,...details}])]);
    assert(!one('ombi','give'));assert(!one('mossum','receive'));
  }
  for(const kind of ['gnist','heling','rally','bolster','emberdust','lastlight']){
    start();c.addBond(pair,[round(1,[...events,{...ability,kind}])],'ember');
    assert.equal(one('ombi','give').other,'mossum');
    assert.equal(one('mossum','receive').other,'ombi');
    assert.doesNotMatch(one('mossum','receive').proof,/lifeGift|[{}]/);
    assert.equal(ch.lifeStory('ombi').partner,undefined);
  }
  for(const invalid of [[round(1,[play('mossum',1,{protectedId:'ombi'}),play('ombi')])],
      [round(1,[play('ombi')]),round(2,[play('mossum',1,{protectedId:'ombi',side:1})])]]){
    start();c.addBond(pair,invalid,'ember');
    assert(!one('mossum','cover'));assert(!one('ombi','sheltered'));
  }
});

test('a turnaround, one Health, guard, Twin Strike and Wake require their actual events',()=>{
  const hit={type:'hit',lane:1,ids:['ombi','mossum'],lifeBefore:[3,4],damage:[2,3],fallen:[false,false]};
  const run=(extra,winner=1)=>{
    start();
    c.addBond(['ombi'],[round(1,[],-1),round(2,[play('ombi'),{type:'wake',side:0,lane:1,id:'ombi'},{...hit,...extra}],winner)],'tide','state');
  };
  run({damage:[8,3],guarded:[true,false],twin:[true,false]});
  for(const kind of ['turn','last','wake','twin']) assert(one('ombi',kind),kind);
  assert(one('ombi','last').proof.includes('1 Health'));
  assert.equal(ch.lifeStory('mossum'),null);
  run({});
  assert(one('ombi','last'));assert(!one('ombi','twin'));
  run({damage:[1,3]});assert(one('ombi','stand'));assert(!one('ombi','last'));
  run({damage:[3,3]});assert(!one('ombi','last'));
  run({fallen:[true,false]});assert(!one('ombi','last'));
  run({damage:[0,3]});assert(!one('ombi','stand'));
  run({},-1);assert(!one('ombi','turn'));assert(!one('ombi','last'));
});

test('v3 migration keeps genuine evidence, never infers an itinerary or a companion from a counter',()=>{
  start(pair,{bond:{ombi:51,mossum:7},books:{ombi:{first:{round:2,lane:1,kind:'last',realm:'ember',other:'mossum'},motif:'spark'}}});
  const old=db.get(key),story=ch.lifeStory('ombi');
  assert.deepEqual(story.realms,['ember']);
  assert.equal(story.partner,undefined);
  assert.equal(one('ombi','last').when,'Ember · Round 2');
  assert.equal(one('ombi','arrival').outing,0);
  assert.equal(ch.lifeStory('mossum'),null);
  assert.equal(db.get(key),old);
  assert.equal(c.wearTitle('ombi','last'),true);
  assert.equal(c.read().books.ombi.motif,'spark');
  assert.equal(c.read().bond.ombi,51);
  start(pair,{bond:{ombi:12},moments:{ombi:{lane:1,round:2,helped:'mossum'}}});
  assert.equal(one('ombi','give').other,'mossum');
  assert.equal(ch.lifeStory('ombi').realms.length,0);
  assert.doesNotMatch(one('ombi','arrival').proof,/undefined|battle 12|[{}]/i);
  assert.equal(ch.lifeStory('ombi').partner,undefined);
});

test('untrusted save fields cannot set a custom title, leak HTML or invent unsupported chapters',()=>{
  const bad='<img onerror=alert()>';
  const row=[1,1,'ember',null,null,1];
  start(pair,{bond:{ombi:2},books:{ombi:{life:{title:bad,realms:[bad],visits:999,pages:{
    arrival:row,vanish:row,wake:[7,1],lead:[2,3],duo:[1,1,'ember','__proto__',1,1],
    cover:[1,1,'ember','ombi',null,1],give:[1,1,'ember','mossum',bad,1],
    voyage:row,reunion:[1,1,'ember','mossum',2,1]},recent:['reunion',[2,1,'ember','mossum',1,1]]}}}});
  const story=ch.lifeStory('ombi');
  assert.deepEqual(story.pages.map(p=>p.kind),['arrival']);
  assert.equal(story.latest,null);
  assert.equal(c.wearTitle('ombi',bad),false);
  assert.equal(c.wearTitle('ombi','toString'),false);
  assert.equal(c.wearTitle('ombi','last'),false);
  assert.equal(c.wearTitle('constructor','lead'),false);
  assert(!JSON.stringify(story).includes(bad));
  assert(!ch.lifeLink('ombi').includes(bad));
});

test('same save on a second device retains title, story and motif. Portal refresh rejects a stale choice',()=>{
  start();
  c.addBond(pair,history,'ember','a');
  const shown=one('ombi','lead');
  assert(c.wearTitle('ombi','lead',shown.row));
  c.styleBond('ombi',{motif:'moon'});
  const deviceA=db.get(key);
  let remote=deviceA,values=remote,refreshes=0;
  start(['pipple']);
  const independent=db.get(key);
  try{
    Animyth.portal={storage:{
      getItem:k=>k===key?values:null,
      setItem(k,v){assert.equal(k,key);remote=values=v},
      refresh(){refreshes++;values=remote},
    }};
    assert.equal(ch.lifeStory('ombi').worn.title,'Keeper of Ashbridge');
    assert.equal(c.read().books.ombi.motif,'moon');
    const changed=JSON.parse(remote);
    changed.books.ombi.life.pages.lead[1]=0;
    changed.packs=5;
    remote=JSON.stringify(changed);
    assert.equal(c.wearTitle('ombi','lead',shown.row),false);
    assert(c.wearTitle('ombi','duo',one('ombi','duo').row));
    assert.equal(refreshes,2);
    const saved=JSON.parse(remote);
    assert.equal(saved.books.ombi.life.title,'duo');
    assert.equal(saved.books.ombi.life.pages.lead[1],0);
    assert.equal(saved.packs,5);
    assert.equal(db.get(key),independent);
  }finally{delete Animyth.portal}
});

test('long histories have bounded size. All 150 books can retain all 14 proofs and all six realms',()=>{
  // Synthetic maximal event mix for storage pressure, not a purported legal battle.
  start(playable);
  const realms=Object.keys(Animyth.factions);
  const events=playable.flatMap((id,i)=>{
    const ally=playable[i^1],lane=1;
    return [
      play(id),play(id,lane,{protectedId:ally}),{type:'wake',side:0,id,lane},
      {type:'ability',side:0,id,kind:'gnist',target:ally,lane,amount:1},
      ...[1,2].map(n=>({type:'hit',ids:[id,ally],lane,lifeBefore:[3,3],damage:[n,1],fallen:[false,false],twin:[true,false]})),
    ];
  });
  const sequence=[round(1,playable.map(id=>play(id)),-1),round(2,events)];
  const once=JSON.stringify(sequence);
  for(let i=0;i<18;i++)c.addBond(playable,sequence,realms[i%6],'long-'+i);
  assert.equal(JSON.stringify(sequence),once);
  const progress=c.read();
  for(const id of playable){
    const story=ch.lifeStory(id,progress);
    assert.equal(story.pages.length,14);
    assert.equal(story.latest.outing,18);
    assert.equal(story.realms.length,6);
    assert.equal(story.pages.find(p=>p.kind==='voyage').outing,6);
    assert.doesNotMatch(JSON.stringify(story.pages.map(p=>[p.title,p.proof,p.voice])),/life[A-Z]|\{\w+\}/);
  }
  const bytes=Buffer.byteLength(JSON.stringify({[key]:db.get(key)}));
  console.log('Maximal synthetic collection snapshot, 150 legends × 14 proofs:',bytes,'UTF-8 bytes');
  assert(bytes<300000);
});
