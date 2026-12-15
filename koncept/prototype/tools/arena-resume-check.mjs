// Verify an in-flight turn can cross both release boundaries. Local loopback, disposable DB, no player files.
import assert from 'node:assert/strict';
import { isolatedArena } from './local-rival-test.mjs';
import '../cards.js';
const { starterDeck: deck, cards } = globalThis.Animyth;
const arena = isolatedArena(true);
const pass = { plays: [], wake: null };
let origin;
async function post(path, user, body = {}, status = 200) {
  const response = await fetch(origin + path, { method:'POST', headers:{ 'content-type':'application/json',
    authorization:user ? 'Bearer ' + user.id + '.' + user.secret : '' }, body:JSON.stringify(body), signal:AbortSignal.timeout(6000) });
  const result = await response.json();
  assert.equal(response.status,status,path + ' ' + (result.error ?? ''));
  return result;
}
async function account() {
  const user = await post('/account');
  await post('/collection',user,{ cards:Object.fromEntries(deck.map(id=>[id,{copies:1,finish:'standard'}])) });
  await post('/deck',user,{ deck,build:[],call:null,realm:'ember',name:[3,7],portrait:'tan-braids-brown-ember-rillik' });
  return user;
}
async function open([host,guest],mode) {
  if (mode === 'ranked') {
    assert((await post('/live/join',host)).waiting);
    return (await post('/live/join',guest)).match;
  }
  const {room:code} = await post('/live/room',host,{mode,realm:'grove',roomProtocol:2});
  const g = await post('/live/enter',guest,{code,roomProtocol:2});
  const h = await post('/live/poll',host,{room:code});
  const accept = (user,note) => post('/live/room-ready',user,{code,revision:note.revision,role:note.role,accept:true,roomProtocol:2});
  assert((await accept(host,h)).waiting);
  return (await accept(guest,g)).match;
}
const results = [];
try {
  origin = (await arena.start()).origin;
  for (const mode of ['ranked','duel','coop']) {
    const seats = [await account(),await account()], match = await open(seats,mode);
    assert(match);
    const views = () => Promise.all(seats.map(user=>post('/live/poll',user,{match,view:true})));
    const plan = (side,round,choice=pass,status=200) => post('/live/plan',seats[side],{match,round,plan:choice},status);
    const first = (await views())[0], mine = first.state.sides[0];
    const id = mine.hand.find(card=>cards[card].cost<=mine.energy);
    assert(id);
    const move = {plays:[{id,lane:first.coop?.home ?? 1}],wake:null};
    const locked = await plan(0,1,move);
    assert.deepEqual(locked.locked,[true,false]);
    const before = await views();
    origin = (await arena.start('previous')).origin;
    const previous = await views();
    for (const [i,v] of previous.entries()) {
      assert.equal(v.match,match);
      assert.deepEqual(v.locked,before[i].locked);
      assert.deepEqual(v.state,before[i].state);
      if (mode==='coop') assert(v.rival.loan, 'a resumed co-op must still be recognisable as a loan');
    }
    await plan(0,1,move,409);
    const other = await plan(1,1);
    assert.equal(other.decided.round,1);
    const bridge = await views();
    assert.equal(bridge[0].round,2);
    origin = (await arena.start()).origin;
    const restored = await views();
    for (const [i,v] of restored.entries()) {
      assert.equal(v.match,match);
      assert.deepEqual(v.state,bridge[i].state);
      if (mode==='coop') assert.equal(v.coop.role,before[i].coop.role);
    }
    let final;
    for (let turn=2;turn<=6;turn++) {
      await plan(0,turn);
      final = await plan(1,turn);
      if (final.over) break;
    }
    assert(final.over);
    for (const seat of seats) {
      const me = (await post('/me',seat)).me;
      assert.equal(me.matches,mode==='ranked'?1:0);
      assert.equal(me.deckRecord.matches,me.matches);
      assert.equal(me.earlierRecord.matches,0);
    }
    results.push({mode,lockedTurnRecovered:true,duplicateDeclined:true,previousResolvedRound:1,candidateResumedRound:2,
      handsAndBoardIntact:true,scoredForEach:mode==='ranked'?1:0});
  }
  const state = arena.inspect(db=>db.prepare('select count(*) games, sum(done) completed from live').get());
  assert.equal(state.games,3);
  assert.equal(state.completed,3);
  console.log(JSON.stringify({ date:new Date().toISOString(), serverHash:arena.digest, rollbackCommit:arena.rollbackCommit,results },null,2));
} finally { await arena.close(); }
