import {test} from 'node:test';
import {strict as assert} from 'node:assert';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {Euler,Vector3} from '../showcase/vendor/three/build/three.module.min.js';
import {reactionOf,bodyMass,strikeBeat,recoilAt,impactAmounts,revealTimeline,revealLinks,duelView} from './clash-detail.mjs';

globalThis.AnimythWayHome=true;
await import('./cards.js');
await import('./battle.js');
const {fighters}=await import('./roster-moves.mjs');
const {score,gestureAt,celebration}=await import('./combat-score.mjs');
const {strikes,setStrike}=await import('./strike-keys.mjs');
const {homeMoves}=await import('./way-home-moves.mjs');
const {cards,battle}=Animyth;
const home=Animyth.playable.filter(id=>cards[id].wave===2);

test('each new portrait, thumbnail, sound and textured Tripo mesh is present and distinct',()=>{
  assert.equal(home.length,50);
  const hashes=new Set();
  for (const id of home) {
    assert.equal(globalThis.AnimythHomeAssets[id].model,true,id);
    for (const file of [cards[id].art,'thumbs/'+id+'.webp','audio/strikes/'+id+'.mp3',id+'-tripo.glb']) {
      const b=readFileSync(new URL('./assets/'+file,import.meta.url));
      const hash=createHash('sha256').update(b).digest('hex');
      assert(!hashes.has(hash),file);
      hashes.add(hash);
      if (!file.endsWith('.glb')) continue;
      assert.equal(b.toString('ascii',0,4),'glTF',file);
      assert.equal(b.readUInt32LE(8),b.length,file);
      const doc=JSON.parse(b.toString('utf8',20,20+b.readUInt32LE(12)));
      assert.equal(doc.asset.generator,'Tripo',id);
      assert(doc.images.length && doc.materials.length,id);
      const triangles=doc.meshes.flatMap(m=>m.primitives).reduce((n,p)=>n+doc.accessors[p.indices].count/3,0);
      assert(triangles>0 && triangles<=16500,file);
    }
  }
});

test('all 50 additions and the 150 originals have one authored attack and celebration apiece',()=>{
  const roster=Object.keys(cards);
  assert.equal(roster.length,200);
  assert.deepEqual(Object.keys(homeMoves).sort(),home.slice().sort());
  for(const id of home)assert.equal(cards[id].ability.id,'home_'+id);
  for(const set of [fighters,strikes,score])assert.deepEqual(Object.keys(set).sort(),roster.slice().sort());
  const keys=new Set();
  for(const id of roster){
    const s=score[id], k=strikes[id];
    assert.ok(k.foley.length>12,id);
    assert.equal(k.times[3],.59);
    assert.equal(k.frames.length,k.times.length);
    assert.ok(k.times.slice(1).every((time,i)=>time>k.times[i]),id);
    assert.ok(s.peak>0 && s.peak<.59 && s.rebound>.59 && s.rebound<1,id);
    keys.add(JSON.stringify(k.frames));
    const turn=new Euler();
    let celebrates=false;
    for(let i=0;i<=40;i++){
      const p=i/40;
      setStrike(turn,k,p);
      const joy=Object.values(celebration(s,p));
      if(joy.some(Math.abs))celebrates=true;
      const frame=[turn.x,turn.y,turn.z,...Object.values(gestureAt(s,p)),...joy];
      assert.ok(frame.every(Number.isFinite),id);
      if(!i||i===40)assert.ok(frame.every(v=>Math.abs(v)<1e-8),id+' returns to rest');
    }
    assert.ok(celebrates,id);
  }
  assert.equal(keys.size,200);
  for(const fields of [['gesture','mark','joy'],['pitch','mark','ratio'],['gesture','peak','mark','side']]){
    const all=Object.values(score).map(s=>fields.map(k=>s[k]).join(':'));
    assert.equal(new Set(all).size,200,fields.join(' '));
  }
});

test('all 40,000 ordered pairs have an element response and meet on the same beat',()=>{
  const reactions=new Set();
  const result={};
  for(const id of Object.keys(cards)){
    const actor=fighters[id],style={ranged:['cast','breath','volley','erupt'].includes(actor.profile),
      heavy:['ram','roll','slam'].includes(actor.profile)};
    const mass=bodyMass(actor,style);
    result[id]=[[true,false],[false,false],[false,true]].map(([quick,last])=>{
      const {windUp,travel,after}=strikeBeat(style,mass,quick,last);
      assert.ok(windUp>0 && travel>0 && after>0,id);
      return windUp+travel;
    });
  }
  for(const [a,attacker] of Object.entries(cards))for(const [b,defender] of Object.entries(cards)){
    const l=attacker.faction,r=defender.faction;
    const reaction=reactionOf(l,r);
    if(l!==r)assert.ok(reaction);else assert.equal(reaction,undefined);
    reactions.add(l+'/'+r);
    assert.ok(result[a].every((beat,i)=>Math.abs(beat-result[b][i])<1e-7));
  }
  assert.equal(reactions.size,36);
  assert.ok(recoilAt(.17,0,.8).skid>recoilAt(.17,1,.8).skid);
  for(const mass of [0,.5,1]){
    const {skid,spring,catchStep}=recoilAt(.93,mass,1);
    assert.ok([skid,spring,catchStep].every(x=>Math.abs(x)<1e-7));
  }
});

test('Guard retains the final heart, Twin Strike numbers stop at actual health lost',()=>{
  const hit={damage:[6,8],lifeBefore:[4,3],guarded:[true,false],twin:[true,true],
    carry:[{id:'mossum',damage:2,fallen:true},null]};
  assert.deepEqual(impactAmounts(hit,0),{first:3,last:0,lost:3,saved:true});
  assert.deepEqual(impactAmounts(hit,1),{first:3,last:0,lost:3,saved:false});
  assert.equal(hit.carry[0].damage,2);
  assert.equal(impactAmounts({...hit,lifeBefore:[1,3]},0).lost,0);
  assert.deepEqual(impactAmounts({...hit,lifeBefore:[6,11]},1),{first:4,last:4,lost:8,saved:false});
});

function trial(reversed){
  const state=battle.createMatch(0,{bridges:true,wayHome:true,traits:[],random:()=>.5});
  state.round=6;
  const plans=[['scoriax','pyrrit','mirrow'],['revling','skifer','mossum']].map((hand,i)=>{
    Object.assign(state.sides[i],{hand,deck:['ombi','tuffel'],energy:7});
    const plays=hand.map((id,lane)=>({id,lane}));
    return {plays:!i&&reversed ? plays.reverse() : plays};
  });
  const result=battle.resolveRound(state,plans);
  const reveal=result.phases.find(p=>p.name==='reveal');
  const abilities=reveal.events.filter(event=>event.type==='ability');
  return {timeline:revealTimeline(reveal,abilities),scored:result.state.history.at(-1).scored,abilities};
}

test('the public cause links drive Scoriax, Pyrrit and Mirrow and disappear in reverse order',()=>{
  const forward=trial(false),backward=trial(true);
  assert.deepEqual(forward.scored,[6,3]);
  assert.deepEqual(backward.scored,[0,3]);
  const {list}=forward.timeline;
  assert.deepEqual(list.map(({event,source})=>[event.id,source?.id,event.amount]),[
    ['scoriax',undefined,1],['pyrrit','scoriax',2],['mirrow','pyrrit',2]]);
  assert.ok(list[1].wait>=list[0].wait+.34 && list[2].wait>=list[1].wait+.57);
  assert.deepEqual(backward.timeline.list.map(({event})=>event.id),['scoriax']);
  const legacy=forward.abilities.map(({eventId,cause,...shown})=>shown);
  assert.equal(revealLinks({events:legacy}).size,2);
  assert.equal(revealLinks({events:[legacy[0],{...legacy[1],side:1}]}).size,0);
  assert.equal(revealLinks({events:[legacy[0],{...legacy[1],cause:'other'}]}).size,0);
});

test('camera checks the approach, raises above a rail and can fall back to the full board',()=>{
  const duel={middle:new Vector3(),side:1,pieces:[-1,1].map(z=>({
    rig:{anatomy:{height:1.28}},stance:{mark:new Vector3(0,0,z)}}))};
  const shot=height=>duelView(duel,true,.54,4,8,{heightAt:()=>0,sightHeight:height},[]);
  const low=shot(()=>0),raised=shot(x=>x>.48 && x<.72 ? .68 : 0),blocked=shot(()=>8);
  assert.equal(low.wide,false);
  assert.equal(raised.wide,false);
  assert.ok(raised.rise>low.rise);
  assert.equal(blocked.wide,true);
});
