import {test} from 'node:test';
import {strict as assert} from 'node:assert';
import {Bone,Group,Vector3} from '../showcase/vendor/three/build/three.module.min.js';
import {contactPoint,duelRow,readAnatomy,reactionOf,strikeOrigin} from './clash-detail.mjs';
import './cards.js';

test('all 22,500 ordered roster pairs resolve to a deliberate material response',()=>{
  const roster=Object.values(Animyth.cards);
  assert.equal(roster.length,150);
  const mixes=new Set();
  for(const attacker of roster)for(const defender of roster){
    const a=attacker.faction, b=defender.faction;
    const reaction=reactionOf(a,b);
    if(a===b) {
      // Mirror matches keep the element's own material.
      assert.equal(reaction,undefined);
      continue;
    }
    assert.ok(reaction);
    assert.equal(reaction,reactionOf(b,a));
    mixes.add(reaction);
  }
  assert.equal(mixes.size,15);
  assert.equal(reactionOf('tide','ember'),'steam');
  assert.equal(reactionOf('grove','bastion'),'roots');
});

test('damage has a reserved slot at either edge including the peak heart pulse',()=>{
  for(const [w,h] of [[320,482],[360,800],[402,714],[568,320],[768,1024],[1366,768],[1920,1080]]){
    for(const side of [0,1])for(const x of [-10,w/2,w+10])for(const y of [-10,h+10])
    for(const full of [1,2,5,6,7,14])for(const pulse of [1,1.17]){
      const row=duelRow(w,h,side,x,y,full,pulse);
      const damageHalf=row.number*.59;
      assert.ok(row.x-row.half>0 && row.x+row.half<w);
      assert.ok(row.dx-damageHalf>0 && row.dx+damageHalf<w);
      assert.ok(Math.abs(row.x-row.dx)>=row.half+damageHalf);
      assert.ok(row.y-row.number*.72>0 && row.y+row.number*.72<h);
    }
  }
});

test('animated front limbs guide the strike, never a hind leg or a whale tail',()=>{
  const root=new Group();
  const bone=(name,x,y)=>{
    const b=new Bone();
    b.name=name;b.position.set(x,y,0);root.add(b);return b;
  };
  const hand=bone('tripo2_Left_Limb_3',.52,.62);
  bone('tripo0_Left_Limb_3',1,.9);
  const torso=bone('tripoSpine_1',0,.52);
  bone('tripoSpine_5',-1,.42);
  const anatomy=readAnatomy(root,1.12);
  assert.equal(anatomy.chest,torso);
  const actor={current:new Vector3(),rig:{anatomy,strikingPaws:[hand]}};
  const foe={current:new Vector3(1,.03,0)};
  assert.equal(strikeOrigin(actor,foe.current,{}).x,.52);
  const low=contactPoint(actor,foe,{});
  hand.position.y+=.36;
  const high=contactPoint(actor,foe,{});
  assert.ok(high.y>low.y);
  assert.ok(high.x>=foe.current.x-.33);
  assert.deepEqual(foe.current.toArray(),[1,.03,0]);
});

test('ranged impacts stay near a moving target even when no joint is available',()=>{
  const attacker={current:new Vector3(-5,3,-7)};
  const enemy={current:new Vector3(3,.3,2)};
  const at=contactPoint(attacker,enemy,{ranged:true});
  assert.ok(at.y>enemy.current.y && at.y<enemy.current.y+1);
  assert.ok(at.setY(.3).distanceTo(enemy.current)<=.33);
});
