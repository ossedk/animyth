import test from 'node:test';
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {capacity, deckRotation} from './tools/live-pool.mjs';
process.env.RIVAL_DB=':memory:';
process.env.RIVAL_ADMIN_KEY=randomUUID();
process.env.RIVAL_MAIL='off';

async function fixture(t,limit=100) {
  t.mock.timers.enable({apis:['Date'],now:Date.UTC(2026,11,15,12)});
  process.env.RIVAL_AI_LIMIT=String(limit);
  const {handle,clock,settle}=await import('./tools/rival-server.mjs?test='+randomUUID());
  const {cards,playable,starterDeck,battle}=globalThis.Animyth;
  const wait = ms=>{clock.shift+=ms;};
  let remote=0;
  const post=(path,p,body={},expected=200)=>{
    const auth = p ? 'Bearer '+p.id+'.'+p.secret : path==='/admin/stats' ? 'Admin '+process.env.RIVAL_ADMIN_KEY : '';
    const [status,data]=handle('POST',path,body,{headers:{authorization:auth,'x-forwarded-for':'test-'+ ++remote},socket:{}});
    assert.equal(status,expected,path+' '+(data?.error ?? ''));
    return data;
  };
  const register=(user,deck=starterDeck)=>post('/deck',user,{deck,build:[],call:null,realm:'ember',name:[3,7],portrait:'tan-braids-brown-ember-rillik'});
  const make=(deck=starterDeck)=>{
    const user=post('/account');
    post('/collection',user,{cards:Object.fromEntries(deck.map(id=>[id,{copies:1,finish:'standard'}]))});
    register(user,deck);
    return user;
  };
  const join=(p,more)=>post('/live/join',p,{aiVersion:1,...more});
  const poll=(p,more)=>post('/live/poll',p,{view:true,aiVersion:1,...more});
  const ai=p=>{assert(join(p).waiting); wait(5000);const a=poll(p);assert(a.rival.ai);return a;};
  const finish=(p,a)=>{
    let view=a.state;
    const match=a.match;
    for(let n=1;n<=6;n++){
      const ready=poll(p,{match,ready:n,have:n});
      assert.equal(ready.left,40000);
      assert.deepEqual(ready.locked,[false,false]);
      const choice=battle.choosePlan(view,0);
      if (n%2===0) {
        wait(7000);
        const b=poll(p,{match,have:n});
        assert.deepEqual(b.locked,[false,true]);
        assert(!b.decided);
      }
      let reply=post('/live/plan',p,{match,round:n,plan:choice});
      if(n%2!==0){
        assert.deepEqual(reply.locked,[true,false]);
        wait(7000);
        reply=poll(p,{match,have:n});
      }
      assert.equal(reply.decided.round,n);
      assert.equal(reply.rivalGone,false);
      assert.equal(reply.rivalAway,false);
      assert(reply.rival.ai);
      const hand=view.sides[1].hand;
      for(const play of reply.decided.bot.plays)hand[hand.findIndex(c=>c?.hidden)]=play.id;
      const local=battle.resolveRound(view,[choice,reply.decided.bot],false).state;
      view=reply.decided.next;
      assert.deepEqual(local.sides.map(s=>s.board),view.sides.map(s=>s.board));
      assert.equal(local.outcome,view.outcome);
      if(n===6){assert(reply.over);return reply;}
    }
  };
  // Use the real scorer to create standings without playing a hundred six-round games.
  const win=(p,prior=0)=>settle({id:p.id,points:prior*10,streak:prior,shield:0,rating:1500,rd:350,vol:0.06},1);
  return {post,wait,make,join,poll,ai,finish,clock,register,win,strong:playable.filter(id=>['epic','legendary'].includes(cards[id].rarity)).slice(0,12)};
}

const world={scope:'world'};
test('World fills only open places, never counts save-only accounts or creates fake activity',async t=>{
  const {post,make,register,wait}=await fixture(t);
  const spectator=post('/account'), board=()=>post('/board',spectator,world);
  post('/save/code',spectator);
  post('/board',null,world,401);
  const initial=board();
  assert.equal(initial.total,100);
  assert(!initial.rows.some(r=>r.me));
  assert.equal(new Set(initial.rows.map(r=>r.look)).size,100);
  assert.equal(new Set(initial.rows.map(r=>r.name.join('-'))).size,100);
  assert.deepEqual(initial.rows.map(r=>r.points),Array.from({length:100},(_,i)=>(99-i)*15));
  const humans=[make()];
  register(humans[0]);
  for(const n of [1,99,100,101]){
    while(humans.length<n) humans.push(make());
    const pub=post('/public/board',null,world);
    assert.equal(pub.total,Math.max(100,n));
    assert.equal(pub.rows.length,100);
    assert.equal(pub.rows.filter(r=>r.name===null).length,Math.min(n,100));
    assert.equal(board().rows.length,100);
  }
  wait(15*864e5);
  assert.equal(board().total,101);
  const stats=post('/admin/stats');
  assert.equal(stats.totals.players,102);
  assert.equal(stats.totals.matches,0);
  assert.deepEqual(stats.matchmaking,{playing:0,limit:100,recentHumans:0});
  assert.equal(post('/public/season').leagues.reduce((n,l)=>n+l.players,0),0);
});

test('World shares ties, keeps scored accounts without decks, and appends the viewer outside the top 100',async t=>{
  const {post,make,win}=await fixture(t,0);
  assert.equal(post('/public/board',null,world).total,0);
  const viewer=make(), winner=post('/account');
  win(winner); win(winner,1); win(make()); win(make());
  for(const data of [post('/board',viewer,world),post('/public/board',null,world)]){
    assert.equal(data.total,4);
    assert.deepEqual(data.rows.map(r=>[r.rank,r.points]),[[1,23],[2,10],[2,10],[4,0]]);
  }
  for(let i=0;i<97;i++) win(make());
  const {total,rows}=post('/board',viewer,world);
  assert.equal(total,101);
  assert.equal(rows.length,101);
  assert.equal(rows.filter(r=>r.me).length,1);
  assert(rows[100].me && rows[100].rank===101);
  assert.equal(post('/board',winner,world).rows.length,100);
  assert.equal(post('/public/board',null,world).rows.length,100);
});

test('World respects the configured roster and public and private identity settings',async t=>{
  const {post,make}=await fixture(t,3);
  const me=make(), stranger=post('/account');
  const pub=()=>post('/public/board',null,world);
  const self=()=>post('/board',me,world).rows.find(r=>r.me);
  assert.equal(pub().total,4);
  assert.deepEqual(self().name,[3,7]);
  assert(pub().rows.some(r=>r.name===null && r.look===null));
  post('/public-name',me,{on:true});
  assert(pub().rows.some(r=>r.name==='Riverseeker' && r.look===self().look));
  post('/hide',me,{hidden:true});
  for(const data of [pub(),post('/board',stranger,world)]){
    assert(data.rows.some(r=>r.name===null && r.look===null));
    assert(!JSON.stringify(data).includes(me.id));
    assert(!JSON.stringify(data).includes('ai:'));
  }
  post('/forget',me);
  assert.equal(pub().total,3);
});

test('World replaces a seeded rival score with the persisted result of a real match',async t=>{
  const {post,make,ai,wait,poll}=await fixture(t,1);
  const p=make(), rival=()=>post('/board',p,world).rows.find(r=>!r.me);
  const before=rival(), seat=ai(p);
  assert.deepEqual(before.name,seat.rival.name);
  assert.equal(before.points,seat.rival.points);
  assert(post('/public/board',null,world).rows.some(r=>r.look===before.look && r.points===before.points));
  assert.equal(post('/public/board',null,{league:0}).rows.length,0);
  // Make a single play in the last round, so this is scored rather than abandoned.
  for(let round=1;round<=6;round++){
    const {state}=poll(p,{match:seat.match,ready:round,have:round});
    wait(7000);
    const plays=round<6 ? [] : [{id:state.sides[0].hand[0],lane:1}];
    post('/live/plan',p,{match:seat.match,round,plan:{plays,wake:null}});
  }
  const scored=post('/board',p).rows.find(r=>!r.me);
  assert.equal(scored.points,before.points+10);
  assert.equal(rival().points,scored.points);
  assert(post('/public/board',null,world).rows.some(r=>r.look===before.look && r.points===scored.points));
  assert.equal(post('/admin/stats').totals.matches,1);
  wait(15*864e5);
  assert.equal(rival().points,scored.points);
  assert.equal(post('/public/board',null,{league:0}).rows.length,0);
});

test('the counted decks rotate across every skill band and stay within the configured cap',()=>{
  const seen=new Set(), sizes=new Set();
  for(let step=0;step<160;step++) {
    const active=deckRotation(step*8000,100);
    const ids=Array.from({length:100},(_,i)=>i).filter(active.includes);
    assert.equal(ids.length,active.size);
    assert.equal(new Set(ids.map(i=>i%5)).size,5);
    assert(active.size>=50 && active.size<=100);
    if(step) assert(Math.abs(active.size-deckRotation((step-1)*8000,100).size)<=2);
    for(const id of ids) seen.add(id);
    sizes.add(active.size);
  }
  assert.equal(seen.size,100);
  assert(sizes.has(50) && sizes.has(100));
  assert.equal(deckRotation(0,0).size,0);
  assert(!deckRotation(0,0).includes(0));
  assert.equal(deckRotation(540000,12).size,12);
});

test('AI selection uses the advertised rotation while the human total remains independent',async t=>{
  const {post,wait,make,join,poll,clock}=await fixture(t);
  const observer=make();
  for(let i=0;i<12;i++){
    const user=make();
    assert(join(user).waiting);
    wait(5000);
    const active=deckRotation(Date.now()+clock.shift,100);
    const reply=post('/live/presence',observer,{visible:true});
    assert.deepEqual(reply,{online:1,decks:active.size});
    const {rival,match}=poll(user);
    assert(rival.ai);
    assert(Array.from({length:100},(_,i)=>i).some(index=>active.includes(index) &&
      rival.name[0]===index%24 && rival.name[1]===(index*7+Math.floor(index/24)*5+2)%24));
    post('/live/leave',user,{match});
    wait(24000);
  }
});

test('public arena presence is temporary, authenticated and counts an account only once',async t=>{
  const {post,wait,make,clock}=await fixture(t);
  const a=make(), b=make(), path='/live/presence';
  const expected=online=>({online,decks:deckRotation(Date.now()+clock.shift,100).size});
  const count=p=>post(path,p,{visible:true});
  post(path,null,{visible:true},401);
  assert.deepEqual(post(path,a,{visible:false,online:88}),expected(0));
  assert.deepEqual(count(a),expected(1));
  assert.deepEqual(count({...a}),expected(1));
  wait(8000);
  assert.deepEqual(count(b),expected(2));
  wait(8000);
  assert.deepEqual(count(a),expected(2));
  wait(12000);
  assert.deepEqual(post(path,b,{visible:false}),expected(1));
  assert.deepEqual(count(b),expected(2));
  post('/forget',a);
  assert.deepEqual(count(b),expected(1));
  wait(20000);
  assert.deepEqual(post(path,b,{}),expected(0));
  const c=make();
  for(let i=0;i<24;i++) count(c);
  post(path,c,{visible:true},429);
  wait(21000);
  const {room}=post('/live/room',b,{mode:'duel',roomProtocol:2});
  assert(room);
  post('/live/poll',b,{room,visible:true});
  assert.deepEqual(count(make()),expected(1));
});

test('opening Rivals does not join the queue, count the AI or bypass human priority',async t=>{
  const {post,wait,make,join,poll}=await fixture(t);
  const a=make(), b=make(), observer=make();
  const activity=()=>post('/live/presence',observer,{visible:true}).online;
  assert.equal(activity(),1);
  assert(join(a,{visible:true}).waiting);
  assert.equal(activity(),2);
  wait(5000);
  const match=poll(a,{visible:true});
  assert(match.rival.ai);
  assert.equal(activity(),2);
  wait(17000);
  assert.equal(poll(a,{visible:true,match:match.match}).match,match.match);
  wait(4000);
  assert.equal(activity(),2);
  assert(join(b,{visible:false}).waiting);
  assert.equal(activity(),2);
  assert(poll(b,{visible:true}).waiting);
  assert.equal(activity(),3);
  const human=join(observer,{visible:true});
  assert(human.match && !human.rival.ai);
  wait(21000);
  poll(a,{visible:false,match:match.match});
  assert.equal(activity(),1);
});

test('server deadline, duplicate join, hidden tab, back-compat and cancellation',async t=>{
  const {post,wait,make,join,poll}=await fixture(t);
  const p=make();
  assert.equal(join(p,{waited:50000,ai:true}).aiAfterMs,5000);
  wait(4999);
  assert.equal(join(p).aiAfterMs,1);
  assert.equal(poll(p).aiAfterMs,1);
  wait(1);
  assert(post('/live/poll',p,{view:true}).waiting);
  assert(poll(p,{visible:false}).waiting);
  const answer=poll(p);
  assert(answer.rival.ai && answer.rival.name && answer.rival.look && !answer.friendly);
  assert(answer.state.sides[1].hand.every(c=>c.hidden));
  assert.equal(answer.state.sides[1].call,null);
  assert.equal(join(p).match,answer.match);
  post('/live/leave',p,{match:answer.match});
  post('/live/join',p,{});
  wait(5000); assert(poll(p).waiting);
  post('/live/leave',p); wait(1000); assert(poll(p).idle);
  join(p); wait(6001); assert(poll(p).idle);
});

test('human has priority even outside the skill band, before and exactly at 5s',async t=>{
  const {make,join,poll,wait,strong}=await fixture(t);
  const a=make(),b=make(strong);
  join(a);wait(4800);assert(join(b).waiting);wait(200);
  const live=poll(a);
  assert(live.match && !live.rival.ai);
  assert.equal(poll(b).match,live.match);
  const c=make(),d=make(strong);
  join(c);wait(5000);const third=join(d);
  assert.equal(poll(c).match,third.match);
  assert(third.match && !third.rival.ai);
  const e=make(),f=make();
  join(e);wait(130);const paired=join(f);
  assert(paired.match && !paired.rival.ai);
});

test('a background ticket does not reserve either kind of rival',async t=>{
  const {make,join,poll,wait}=await fixture(t);
  const a=make(),b=make();
  join(a,{visible:false}); wait(5000);
  assert(join(b).waiting);
  assert(poll(a,{visible:false}).waiting);
  assert(join(b).waiting);
  const live=poll(a,{visible:true});
  assert(live.match && !live.rival.ai);
  assert.equal(poll(b).match,live.match);
});

test('cancelling at the deadline frees a newly assigned seat but never cancels a round in progress',async t=>{
  const {post,make,ai,poll}=await fixture(t,1);
  const p=make();
  ai(p);
  post('/live/leave',p);
  assert.equal(post('/admin/stats').matchmaking.playing,0);
  assert(poll(p).idle);
  const {match}=ai(p);
  poll(p,{match,ready:1});
  post('/live/leave',p);
  assert.equal(poll(p).match,match);
  post('/live/leave',p,{match});
  assert.equal(post('/admin/stats').matchmaking.playing,0);
  assert.equal(post('/admin/stats').totals.matches,0);
});

test('passing every round cannot earn either seat a result or a place on the public board',async t=>{
  const {post,make,ai,poll,wait}=await fixture(t);
  const p=make(),{match}=ai(p);
  for(let n=1;n<=6;n++){
    poll(p,{match,ready:n,have:n});
    wait(7000);
    const reply=post('/live/plan',p,{match,round:n,plan:{plays:[],wake:null}});
    if(n===6) {
      assert(reply.over);
      assert.equal(reply.result,null);
    }
  }
  assert.equal(post('/admin/stats').matchmaking.playing,0);
  assert.equal(post('/admin/stats').totals.matches,0);
  assert.equal(post('/public/board',null,{league:0}).rows.length,0);
});

test('invites, co-op, rematches and named friend seats stay out of public AI matching',async t=>{
  const {post,make,join,poll,wait}=await fixture(t);
  const a=make(),b=make(),c=make(),d=make();
  const friend=post('/friends',b).code;
  post('/friend/add',a,{code:friend});
  assert(join(a,{friend}).waiting);
  const code=post('/live/room',c,{roomProtocol:2,mode:'coop',realm:'grove'}).room;
  join(d);wait(5000);
  assert(poll(a).waiting && poll(a).friend);
  assert.equal(poll(c).room,code);
  const r=poll(d);
  assert(r.rival.ai);
  post('/live/emote',d,{match:r.match,emote:0},404);
  post('/live/replay',d,{match:r.match},404);
  assert.equal(post('/live/enter',b,{code,roomProtocol:2}).room,code);
});

test('ranked results, privacy, cached public board, rotation, progress and retries',async t=>{
  const {post,make,ai,poll,finish}=await fixture(t);
  const p=make();
  assert(!post('/public/board',null,{league:0}).rows.length);
  const a=ai(p);
  assert.equal(post('/board',p).rows.length,1);
  const last=finish(p,a);
  assert.equal(last.result.me.matches,1);
  assert.equal(last.result.me.deckRecord.matches,1);
  assert.equal(last.result.me.week,1);
  assert.equal(poll(p,{match:a.match}).result.me.matches,1);
  assert.deepEqual(post('/board',p).rows.find(r=>!r.me).name,a.rival.name);
  const pub=post('/public/board',null,{league:0});
  assert.equal(pub.rows.length,2);
  assert(pub.rows.some(r=>r.name===null));
  assert(pub.rows.some(r=>r.look===a.rival.look && r.name));
  assert(!JSON.stringify(pub).includes('ai:'));
  assert.equal(post('/public/season').leagues[0].players,1);
  const second=ai(p);
  assert.notDeepEqual(second.rival.name,a.rival.name);
  finish(p,second);
  const third=finish(p,ai(p));
  assert.equal(third.result.weekDone,true);
  assert.equal(third.result.me.matches,3);
  const admin=post('/admin/stats');
  assert.equal(admin.totals.players,1);
  assert.equal(admin.totals.matches,3);
  assert.equal(admin.matchmaking.recentHumans,0);
});

test('no more than 100 occupied profiles, no duplicate appearances and no reservations after leaving',async t=>{
  const {post,make,join,poll,ai,wait}=await fixture(t);
  const busy=[],names=new Set();
  for(let i=0;i<100;i++){
    const p=make(),a=ai(p);
    busy.push([p,a.match]); names.add(a.rival.name.join('-'));
    if (i%6===5) for (const [user,id] of busy) {
      const active=poll(user,{match:id,view:false});
      assert.equal(active.match,id);
      assert(!active.taken && !active.over);
    }
  }
  assert.equal(names.size,100);
  assert.equal(post('/admin/stats').matchmaking.playing,100);
  const p=make();join(p);wait(5000);
  assert(poll(p).waiting);
  const [leaving,match]=busy[0];
  post('/live/leave',leaving,{match});
  assert(poll(p).rival.ai);
  assert.equal(post('/admin/stats').matchmaking.playing,100);
  post('/forget',p);
  assert.equal(post('/admin/stats').matchmaking.playing,99);
  assert.equal(post('/board',leaving).rows.length,1);
});

test('opt-out and a shrinking pool still match humans, even with no free AI seats',async t=>{
  const {post,make,join,poll,wait}=await fixture(t,0);
  const p=make();join(p);wait(5000);assert(poll(p).waiting);
  const q=make();assert(join(q).match);
  assert.equal(post('/admin/stats').matchmaking.limit,0);
  assert.equal(capacity(0,600),100);
  assert.equal(capacity(999),1);
  assert.equal(capacity(1000),0);
  assert.equal(capacity(2100),0);
});

test('only distinct humans in public duels retire seats and existing games finish',async t=>{
  const {post,make,join,poll,ai,wait}=await fixture(t);
  const solo=make(),game=ai(solo);
  for(let i=0;i<5;i++){join(make());assert(join(make()).match);}
  const status=()=>post('/admin/stats').matchmaking;
  assert.deepEqual(status(),{playing:1,limit:99,recentHumans:10});
  assert.equal(poll(solo).match,game.match);
  wait(15*60000+1);
  assert.equal(status().limit,100);
  assert.equal(status().recentHumans,0);
});

test('one thousand different people in the public queue fully retire the roster and its board entries',async t=>{
  const {post,make,join,poll,ai,finish,wait}=await fixture(t);
  const p=make(),first=ai(p);
  finish(p,first);
  const board=()=>post('/public/board',null,{league:0}).rows;
  assert.equal(board().length,2);
  for(let i=0;i<500;i++){
    assert(join(make()).waiting);
    assert(join(make()).match);
  }
  assert.deepEqual(post('/admin/stats').matchmaking,{playing:0,limit:0,recentHumans:1000});
  assert.equal(board().length,1);
  join(p);
  wait(5000);
  assert(poll(p).waiting);
  const other=join(make());
  assert(other.match && !other.rival.ai);
  assert.equal(poll(p).match,other.match);
});
