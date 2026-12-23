import {test} from 'node:test';
import {strict as assert} from 'node:assert';
import {readFileSync} from 'node:fs';
import {signatures,ownOf,travels,strokes,aftermaths,moveName,materialOf,roadOf} from './signature-moves.mjs';
import {relicKinds,relic} from './battle-relics.mjs';
import './cards.js';
import './wayhome-cards.js';

const roster=[...Object.keys(globalThis.Animyth.cards),...globalThis.AnimythHomeCards.map(card=>card[2].toLowerCase())];
const arena=readFileSync(new URL('./arena.mjs',import.meta.url),'utf8');
const finishers=arena.slice(arena.indexOf('\nconst finishers'),arena.indexOf('\nfunction finisherScene'));
const staged=roster.filter(id=>finishers.includes('\n  '+id+': {'));

test('every one of the 200 legends has exactly one signature attack with a name of its own',()=>{
  assert.equal(new Set(roster).size,200);
  for(const id of roster)assert.equal(Number(staged.includes(id))+Number(Boolean(signatures[id])),1,id);
  assert.equal(Object.keys(signatures).length+staged.length,200);
  const names=roster.map(moveName);
  assert.ok(names.every(Boolean),roster.filter(id=>!moveName(id)).join());
  assert.equal(new Set(names).size,200);
});

test('no two attacks share the thing, the road and the stroke, or the road, stroke and aftermath in one realm',()=>{
  const cards=globalThis.Animyth.cards,home=Object.fromEntries(globalThis.AnimythHomeCards.map(card=>[card[2].toLowerCase(),card[1]]));
  const seen=new Map();
  for(const move of Object.values(signatures)){
    assert.ok(relicKinds.includes(move.thing),move.id+' '+move.thing);
    assert.ok(travels.includes(move.travel),move.id);assert.ok(strokes.includes(move.stroke),move.id);assert.ok(aftermaths.includes(move.after),move.id);
    assert.ok(move.count>=1&&move.count<=9&&move.size>.1&&move.size<1,move.id);
    assert.ok(materialOf(move.id),move.id+' has no sound material');
    const realm=home[move.id]??cards[move.id].faction;
    for(const key of [[move.thing,move.travel,move.stroke],[realm,move.travel,move.stroke,move.after]].map(String)){
      assert.ok(!seen.has(key),move.id+' and '+seen.get(key)+': '+key);
      seen.set(key,move.id);
    }
  }
});

test('every ability is sent with a thing, a road and an aftermath that no other legend shares',()=>{
  const seen=new Map();
  for(const id of roster){
    const own=ownOf(id);
    assert.ok(own&&relicKinds.includes(own.thing)&&travels.includes(own.travel)&&aftermaths.includes(own.after)&&materialOf(id),id);
    const key=[own.thing,own.travel,own.after].join();
    assert.ok(!seen.has(key),id+' and '+seen.get(key)+': '+key);
    seen.set(key,id);
  }
});

test('every road arrives at the enemy on the beat and stays finite',()=>{
  for(const travel of travels)for(const count of [1,2,5,9])for(let i=0;i<count;i++){
    for(let u=0;u<=1;u+=.05)assert.ok(Object.values(roadOf(travel,i,count,u)).every(Number.isFinite),travel);
    const end=roadOf(travel,i,count,1);
    assert.ok(end.f>.85&&Math.abs(end.a)<.6&&end.h>.1&&end.h<.9,travel+JSON.stringify(end));
  }
});

test('every relic builds to one light mesh of the same reach',()=>{
  for(const kind of relicKinds){
    const {geometry}=relic(kind,1);
    geometry.computeBoundingSphere();
    assert.ok(Math.abs(geometry.boundingSphere.radius-.5)<.03,kind);
    assert.ok(geometry.attributes.position.count/3<2600,kind+' '+geometry.attributes.position.count/3);
    assert.ok(geometry.attributes.position.array.every(Number.isFinite),kind);
  }
});
