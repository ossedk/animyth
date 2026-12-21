// Exercise both rosters in the same process, as if a player resumed on a
// newer client. Storage and random seeds are synthetic and never touch disk.
import test from 'node:test';
import assert from 'node:assert/strict';
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { createContext, runInContext } from 'node:vm';
import { createOpponents } from './live-opponents.mjs';
import { coopRules, LOANS, WARDENS } from './rival-coop.mjs';

const seeded=n=>()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);
function client(storage,expanded) {
  const localStorage={getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
  const env=createContext({structuredClone,URLSearchParams,document:{addEventListener(){}},localStorage,location:{search:expanded?'?wayhome=1':''},
    crypto:{getRandomValues:array=>array.fill(120532)}});
  env.window=env;
  for (const script of ['wayhome-cards','wayhome-text','wayhome-assets','cards','wayhome','wayhome-effects','battle','collection','campaign','tide','journey']) {
    runInContext(readFileSync(new URL('../'+script+'.js',import.meta.url),'utf8'),env,{filename:script+'.js'});
  }
  return env.Animyth;
}
const old=client(new Map(),false),home=client(new Map(),true);
const same=(a,b)=>assert.deepEqual(structuredClone(a),structuredClone(b));

test('The standalone rival service loads 200 legends and their effects in an ES module package',t=>{
  const dir=mkdtempSync(join(tmpdir(),'animyth-home-esm-'));
  t.after(()=>rmSync(dir,{recursive:true,force:true}));
  mkdirSync(join(dir,'tools'));
  writeFileSync(join(dir,'package.json'),JSON.stringify({type:'module'}));
  for(const name of ['cards','battle','collection','wayhome','wayhome-cards','wayhome-text','wayhome-assets','wayhome-effects','wayhome-chapters'])
    copyFileSync(new URL('../'+name+'.js',import.meta.url),join(dir,name+'.js'));
  for(const name of ['rival-server','rival-live','rival-coop','activity','cohorts','profile-stats','live-opponents','live-pool'])
    copyFileSync(new URL(name+'.mjs',import.meta.url),join(dir,'tools',name+'.mjs'));
  execFileSync(process.execPath,['--input-type=module','-e',`
    import assert from 'node:assert/strict';
    await import('./tools/rival-server.mjs');
    assert.equal(globalThis.Animyth.playable.length,200);
    assert.equal(typeof globalThis.Animyth.wayHomeEffects.begin,'function');
    assert.equal(typeof globalThis.Animyth.homeChapters.verify,'function');
  `],{cwd:dir,env:{RIVAL_DB:':memory:',RIVAL_MAIL:'off',ANIMYTH_WAY_HOME:'1'},stdio:'pipe'});
});

test('The 150-card house roster still agrees on every saved opponent after a 200-card upgrade',()=>{
  assert.equal(old.playable.length,150);
  assert.equal(home.playable.length,200);
  const oldPool=home.playable.filter(id=>home.cards[id].wave===1);
  same(oldPool,old.playable);
  const a=createOpponents({...old,seeded}),b=createOpponents({...home,seeded,playable:oldPool});
  same(a.roster,b.roster);
  assert.equal(new Set(a.roster.flatMap(p=>p.deck)).size,150);
  const full=createOpponents({...home,seeded});
  assert.equal(new Set(full.roster.flatMap(p=>p.deck)).size,200);
  for(const [i,p] of a.roster.entries()) {
    const q=a.roster[(i+37)%a.roster.length];
    let s=old.battle.createMatch(i,{deck:p.deck,foe:q.deck,random:seeded(i+552),bridges:true,keeper:1});
    // A resumed AI seat still plays from its original saved hand even though
    // the same seat now has a different default deck in new matches.
    while (s.outcome===null) {
      const expected=a.plan(s,1,q), resumed=full.plan(structuredClone(s),1,full.roster[(i+37)%a.roster.length]);
      same(resumed,expected);
      assert(resumed.plays.every(({id})=>oldPool.includes(id)));
      const first=a.plan(s,0,p);
      const next=old.battle.resolveRound(s,[first,expected],false).state;
      same(home.battle.resolveRound(structuredClone(s),[first,resumed],false).state,next);
      s=next;
    }
  }
});

test('Kes and all six original campaign routes keep their opponents for each starting companion',()=>{
  for(const pal of ['mossum','rillik','ombi']) {
    for(const app of [old,home]) app.intro={companion:()=>pal};
    for (const realm of old.campaign.order) for (const [i,node] of old.campaign.paths[realm].entries()) {
      if (!node.match) continue;
      same(node.match(),home.campaign.paths[realm][i].match());
      if(realm==='tide') for(const route of ['reef','channel']) same(old.tide.rules(i,route),home.tide.rules(i,route));
    }
  }
});

test('Classic and Bridge checkpoints reload identical boards, enemy decks and unsubmitted plans with the expansion enabled',()=>{
  for (const bridges of [false,true]) {
    const data=new Map();
    const before=client(data,false);
    const config={deck:before.starterDeck,bridges,keeper:2,realms:['ember','bastion'],calls:['guard','gale'],gifts:[[],[]]};
    let state=before.journey.start(2,config,null);
    while(state.round<4) {
      const plan=before.battle.choosePlan(state,0);
      state=before.battle.resolveRound(state,[plan,before.battle.chooseBot(state)],false).state;
      before.journey.advance(plan,state);
    }
    const plan=before.battle.choosePlan(state,0);
    before.journey.checkpoint(state,plan);
    const after=client(data,true);
    const restored=after.journey.restore({...config,bridges:true,wayHome:true},null);
    assert(restored && !restored.state.wayHome);
    same(restored.state,state);same(restored.plan,plan);
  }
});

test('A later visit without a query string keeps campaign rewards and mixed deck slots',()=>{
  const storage=new Map();
  const ids=['tovo',...old.starterDeck.slice(1)];
  storage.set('animyth.collection.v3',JSON.stringify({cards:Object.fromEntries(ids.map(id=>[id,{copies:1,finish:'standard'}])),
    deck:ids,wayHome:{step:1}}));
  const next=client(storage,false);
  assert(next.wayHomeEnabled);
  next.collection.openBuilder();
  const saved=JSON.parse(storage.get('animyth.collection.v3'));
  assert.equal(saved.wayHome.step,1);
  assert.equal(saved.cards.tovo.copies,1);
  same(saved.deck,ids);
});

test('Loan and earlier own-deck co-op restore identically at all six Wardens, even with 200 owned cards',()=>{
  const classic=coopRules(old),expanded=coopRules(home);
  for(const realm of Object.keys(WARDENS)) for(const roles of [null,['shield','spark']]) {
    const decks=roles?roles.map(role=>LOANS[role]):[old.starterDeck,old.starterDeck];
    let a=classic.create({realm,decks,roles,owned:old.playable,random:seeded(987)});
    let b=expanded.create({realm,decks,roles,owned:home.playable,random:seeded(987)});
    same(a,b);
    while(a.state.outcome===null) {
      const choices=[0,1].map(side=>classic.choose(a.state,a.coop,side));
      const restored=JSON.parse(JSON.stringify(b));
      a=classic.resolve(a.state,a.coop,choices);
      b=expanded.resolve(restored.state,restored.coop,choices);
      same(a,b);
      assert(!b.state.wayHome);
      assert(b.foe.plays.every(p=>old.playable.includes(p.id)));
    }
  }
});

test('A 150-card guest can finish a shared Warden room with a 200-card host using reviewed loan decks',async()=>{
  process.env.RIVAL_DB=':memory:';
  process.env.RIVAL_MAIL='off';
  process.env.ANIMYTH_WAY_HOME='1';
  const {handle}=await import('./rival-server.mjs');
  const party=[home,old].map((app,seat)=>{
    const credentials={headers:{'x-forwarded-for':'legacy-test-'+seat},socket:{}};
    const request=(path,body={},code=200)=>{
      const [status,data]=handle('POST',path,{roomProtocol:2,bridgeVersion:1,
        ...(app.wayHomeEnabled&&{wayHomeVersion:1}),...body},credentials);
      assert.equal(status,code,path);
      return JSON.parse(JSON.stringify(data));
    };
    const account=request('/account');
    credentials.headers.authorization='Bearer '+account.id+'.'+account.secret;
    const deck=app.wayHomeEnabled?['tovo',...app.starterDeck.slice(1)]:app.starterDeck;
    request('/collection',{wayHome:{step:1},cards:Object.fromEntries(deck.map(id=>[id,{copies:1,finish:'standard'}]))});
    request('/deck',{deck,build:[],realm:'ember',call:null,name:[3,7]});
    return request;
  });
  const [host,guest]=party;
  const {room:code}=host('/live/room',{mode:'coop',realm:'tide'});
  const joined=guest('/live/enter',{code});
  const waiting=host('/live/poll',{room:code});
  const consent={code,revision:joined.revision,accept:true};
  host('/live/room-ready',{...consent,role:waiting.role});
  const {match}=guest('/live/room-ready',{...consent,role:joined.role});
  for(let round=1;round<=6;round++) {
    const views=party.map(post=>post('/live/poll',{match,view:true}));
    for(const {state,coop} of views) {
      assert(!state.wayHome);
      assert.equal(state.history.length,round-1);
      assert(state.sides[0].hand.every(id=>LOANS[coop.role].includes(id)));
      assert(state.sides[1].hand.every(card=>card.hidden));
    }
    if(round===1) host('/live/plan',{match,round,plan:{plays:[{id:'tovo',lane:0}]}},400);
    for(const [seat,post] of party.entries()) {
      const {state,coop}=views[seat];
      const id=state.sides[0].hand.find(card=>old.battle.canPlay(state,0,card,coop.home));
      post('/live/plan',{match,round,plan:{plays:id?[{id,lane:coop.home}]:[]}});
    }
    const replies=party.map(post=>post('/live/poll',{match,have:round}).decided);
    assert(replies.every(({next})=>next.sides.every(team=>team.board.flat().every(u=>old.playable.includes(u.id)))));
    assert.equal(replies[0].next.outcome,replies[1].next.outcome);
    assert.equal(replies[0].next.outcome!==null,round===6);
  }
});
