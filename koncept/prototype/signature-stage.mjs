// Plays the attacks written in signature-moves.mjs: the thing appears by the fighter, takes its road to the enemy, and
// lands with its own stroke and its own aftermath. Everything runs on the arena's clock through `progress`.
import * as T from '../showcase/vendor/three/build/three.module.min.js';
import { signatures, ownOf, roadOf, bearingOf, materialOf } from './signature-moves.mjs';
import { relic } from './battle-relics.mjs';

const ease = x => { const t = Math.min(1,Math.max(0,x)); return t*t*(3-2*t); };
const up = new T.Vector3(0,1,0);
// Smoke, steam, frost and ink look the same whoever leaves them.
const smokeInk = { cool:0x141014, body:0x4a3f44, hot:0x9c8d86, ink:.75 }, steamInk = { cool:0x9fb6bd, body:0xdff2f4, hot:0xffffff, ink:.38 }, frostInk = { cool:0x3d8fc4, body:0xa9e4ff, hot:0xffffff, ink:.18 },
  nightInk = { cool:0x07040f, body:0x1b1036, hot:0x7a4fd0, ink:.92 };
const rainbow = [0xff6b6b,0xffd166,0x7ae582,0x6fd6ff,0xb9a0ff];

export function createSignatureStage({ scene, camera, vfx, progress, heightAt, lite, tools }) {
  const { motes, streaks, leafBurst, fissures, ripple, shards, bolt, beam, circling, scatterStone, starTexture } = tools;
  const spot = new T.Vector3(), spin = new T.Quaternion(), roll = new T.Quaternion(), size = new T.Vector3(), matrix = new T.Matrix4(), going = new T.Vector3(), facing = new T.Quaternion();
  const axisZ = new T.Vector3(0,0,1), tumbleAxis = new T.Vector3();

  // `c`: the scene of the exchange (see finisherScene) with `lead` seconds until the blow, `portion` of the full size of
  // it, and `side`, the fighter's own hand. Returns what the contact calls when the blow has landed.
  function wind(id, c) {
    const move = ownOf(id);
    if (!move) return null;
    const { thing, travel } = move, element = c.faction, small = c.portion < 1;
    const many = Math.max(1,Math.round(move.count*(small ? .6 : 1)*(lite() && move.count > 5 ? .7 : 1)));
    const reach = move.size*(small ? .82 : 1)*c.scale, seconds = c.lead+1.05, bearing = bearingOf[thing] ?? 'tumble';
    const things = relic(thing,many), places = Array.from({ length:many },() => new T.Vector3()), before = places.map(() => new T.Vector3());
    const seeds = places.map((_,i) => ({ turn:i*2.4, pace:3.2+(i*1.7)%2.6, tilt:new T.Vector3(Math.sin(i*4.1+1),Math.cos(i*2.7),Math.sin(i*1.9+2)).normalize() }));
    const across = c.across, goal = new T.Vector3(), start = new T.Vector3(), leave = new T.Vector3();
    things.name = 'signature-thing';
    let landed = null, thrown = null, u = 0, shown = 0;
    const ends = share => {
      // The road is planned to where the enemy will be, and bends to where it really is as it closes in.
      start.copy(c.me.current); start.y = heightAt(start.x,start.z);
      goal.copy(c.ground).lerp(c.foe.current,share*share); goal.y = heightAt(goal.x,goal.z);
      goal.addScaledVector(c.dir,-.20*c.scale);
    };
    const along = (i,share,out) => {
      const at = roadOf(travel,i,many,share,c.side);
      out.copy(start).lerp(goal,at.f).addScaledVector(across,at.a*c.scale).addScaledVector(c.dir,(at.z ?? 0)*c.scale);
      out.y += at.h*c.scale;
      return out;
    };
    scene.add(things);
    progress({ duration:seconds, render(p) {
      const t = shown = p*seconds;
      u = landed === null ? Math.min(1,t/c.lead) : 1;
      // Never wait in the air for a blow that was called off.
      if (landed === null && t > c.lead+.14) land();
      const since = landed === null ? 0 : t-landed;
      if (landed === null) ends(u);
      for (let i = 0; i < many; i++) {
        const seed = seeds[i];
        let grow = ease(t/(Math.min(.24,c.lead*.4))-i*.10);
        before[i].copy(places[i]);
        if (landed === null) along(i,u,places[i]);
        else grow *= after(i,since,places[i]);
        spot.copy(places[i]);
        const pace = landed === null ? 1 : Math.max(.2,1-since);
        if (bearing === 'point') {
          going.subVectors(places[i],before[i]);
          if (going.lengthSq() < 1e-7) going.copy(c.dir);
          spin.setFromUnitVectors(up,going.normalize());
          seed.q = seed.q ? seed.q.slerp(spin,landed === null ? .34 : .10) : spin.clone();
          spin.copy(seed.q);
        } else if (bearing === 'hang') {
          spin.setFromAxisAngle(up,Math.atan2(camera.position.x-spot.x,camera.position.z-spot.z));
          spin.multiply(roll.setFromAxisAngle(axisZ,Math.sin(t*seed.pace*2.4+seed.turn)*(landed === null ? .26 : .5*pace)));
        } else if (bearing === 'wheel') {
          spin.copy(camera.quaternion).multiply(roll.setFromAxisAngle(axisZ,seed.turn+t*seed.pace*1.7*c.side));
        } else if (bearing === 'face') {
          spin.setFromAxisAngle(up,Math.atan2(camera.position.x-spot.x,camera.position.z-spot.z)*.5+Math.atan2(c.dir.x,c.dir.z)*.5);
          spin.multiply(roll.setFromAxisAngle(tumbleAxis.set(1,0,0),travel === 'guard' ? 0 : Math.sin(t*seed.pace)*.5));
        } else spin.setFromAxisAngle(seed.tilt,seed.turn+t*seed.pace*2.2);
        // It swells as it leaves the hand and is squeezed by the blow.
        const squeeze = landed === null ? 1 : 1-.32*Math.exp(-since*16);
        size.setScalar(Math.max(.0001,reach*grow*(1+.22*Math.sin(Math.PI*u)*(travel === 'slam' ? 1.5 : 1)))); size.y *= squeeze;
        things.setMatrixAt(i,matrix.compose(spot,spin,size));
      }
      things.instanceMatrix.needsUpdate = true;
    }, clear() { things.removeFromParent(); things.dispose(); } });

    // Trails: a ribbon of light behind each of the first few, and grains of the element along the road.
    const bright = Math.min(many,lite() ? 2 : small ? 3 : 5);
    for (let i = 0; i < bright; i++) vfx.streamer(() => landed === null && u > .06 ? places[i] : null,element,{ hue:c.hue, wide:Math.min(.17,reach*.36), seconds:c.lead+.28, keep:.17 });
    if (travel !== 'guard' && travel !== 'orbit') {
      ends(0);
      const roads = Math.min(many,small || lite() ? 1 : 3);
      for (let i = 0; i < roads; i++) {
        const path = share => along(i,.12+share*.86,new T.Vector3());
        const plan = [start.clone(),goal.clone()];
        vfx.wake(share => { start.copy(plan[0]); goal.copy(plan[1]); return path(share); },c.lead*.86,element,{ hue:c.hue, count:roads === 1 ? 20 : 12, size:.17+reach*.24, life:.34, delay:c.lead*.12, gain:.8 });
      }
    } else vfx.skirt(c.home,element,{ hue:c.hue, count:8, reach:.9, size:.34 });
    if (travel === 'rise' || travel === 'drop') vfx.shock(c.ground,element,{ hue:c.hue, size:.95, seconds:c.lead*.9, flat:true, gain:.6 });

    function land() {
      if (landed !== null) return;
      // A slow frame may have left the things short of the enemy: they always land where the blow does.
      ends(1); places.forEach((place,i) => along(i,1,place));
      landed = shown;
      thrown = places.map((_,i) => {
        const turn = i/many*6.283+.7, far = .55+(i*.37)%.6;
        return new T.Vector3(Math.cos(turn)*far,1.5+(i*.53)%1.2,Math.sin(turn)*far).addScaledVector(c.dir,.35);
      });
      leave.copy(goal);
    }
    const light = materialOf(id) === 'paper' || materialOf(id) === 'spark';
    function after(i,age,place) {
      const floor = heightAt(place.x,place.z)+reach*.3, fall = 1-ease((age-.38)/.42);
      if (travel === 'boomerang') {
        // Back to the hand it came from, the other way round.
        const back = ease(age/.62);
        place.copy(leave).lerp(c.me.current,back).addScaledVector(across,-.8*c.side*Math.sin(back*Math.PI)*(i%2 ? -1 : 1));
        place.y = heightAt(place.x,place.z)+(.62+.35*Math.sin(back*Math.PI))*c.scale;
        return 1-ease((age-.46)/.22);
      }
      if (travel === 'guard' || many === 1 && travel === 'slam') { place.y += age < .06 ? .004 : -.012*age; return 1-ease((age-.30)/.34); }
      if (travel === 'rise') { place.y -= age > .34 ? .035 : 0; return fall; }
      const step = Math.min(.05,age-(seeds[i].last ?? 0)); seeds[i].last = age;
      const speed = thrown[i];
      place.addScaledVector(speed,step);
      if (light) { speed.multiplyScalar(1-step*3.4); speed.y -= step*1.1; }
      else { speed.y -= step*7.4; if (place.y < floor && speed.y < 0) { place.y = floor; speed.y *= -.42; speed.x *= .7; speed.z *= .7; } }
      return fall;
    }
    return { land };
  }

  // How a direction in the arena lies on the screen, as an angle for a straight stroke.
  const flat = (point,direction) => { const a = point.clone().project(camera), b = point.clone().addScaledVector(direction,.3).project(camera); return Math.atan2(b.y-a.y,(b.x-a.x)*camera.aspect); };
  function stroke(kind, point, c, weight) {
    const element = c.faction, hue = c.hue, side = c.side, s = (1.12+weight*.5)*(c.portion < 1 ? .8 : 1)*c.scale;
    const cut = (roll,more = {}) => vfx.blade(point,element,{ hue, size:s, roll, side, ...more });
    const ground = c.ground;
    switch (kind) {
      case 'claws': for (let i = -1; i < 2; i++) vfx.blade(point.clone().addScaledVector(c.across,i*.17).add(new T.Vector3(0,i*.09,0)),element,{ hue, size:s*(i ? .92 : 1.12), roll:-.75*side, side, wide:.26, delay:(i+1)*.028, seconds:.30 }); break;
      case 'cross': cut(.78); cut(-.78,{ side:-side, delay:.07, size:s*1.08 }); break;
      case 'crescent': cut(-.35*side,{ size:s*1.55, wide:.62, span:2.9, seconds:.38, turn:1.1 }); break;
      case 'upper': cut(1.35*side,{ size:s*1.35, wide:.5, seconds:.34, turn:1.3 }); vfx.column(ground,element,{ hue, tall:2.0*c.scale, wide:.7, seconds:.42, gain:.62 }); break;
      case 'thrust': vfx.blade(point,element,{ hue, size:s*1.9, roll:flat(point,c.dir), straight:1, wide:.30, seconds:.26, tip:0, turn:0 }); vfx.shock(point,element,{ hue, size:s*.75, seconds:.28 }); vfx.plume(point,element,{ hue, count:10, reach:1.5, size:.24, life:.36, aim:c.dir, stretch:.3 }); break;
      case 'hoop': vfx.shock(point,element,{ hue, size:s*1.5, seconds:.42 }); vfx.shock(ground,element,{ hue, size:s*.95, seconds:.5, flat:true }); break;
      case 'bite': cut(0,{ size:s*1.2, turn:0, seconds:.26 }); cut(Math.PI,{ size:s*1.2, turn:0, seconds:.26, side:-side }); vfx.shock(point,element,{ hue, size:s*.6, seconds:.24 }); break;
      case 'whip': cut(.35*side,{ size:s*1.75, wide:.20, span:3.4, seconds:.3, turn:1.8 }); cut(-.5*side,{ size:s*1.35, wide:.16, span:3.2, side:-side, delay:.12, seconds:.28, turn:1.8 }); break;
      case 'hammer': vfx.shock(ground,element,{ hue, size:s*1.4, seconds:.52, flat:true }); vfx.column(ground,element,{ hue, tall:1.7*c.scale, wide:1.05, seconds:.4, gain:.7 }); vfx.skirt(ground,'bastion',{ count:10, reach:1.7 }); break;
      case 'spread': for (let i = 0; i < 5; i++) { const lean = (i-2)*.52; vfx.blade(point.clone().add(new T.Vector3(0,Math.cos(lean)*.42,0).add(new T.Vector3(1,0,0).applyQuaternion(camera.quaternion).multiplyScalar(-Math.sin(lean)*.42))),element,{ hue, size:s*(1.15-.1*Math.abs(i-2)), roll:Math.PI/2+lean, straight:1, wide:.17, delay:Math.abs(i-2)*.03, seconds:.3, tip:0, turn:0 }); } break;
      case 'helix': for (let i = 0; i < 4; i++) cut(i*1.571,{ size:s*(.8+i*.14), wide:.3, delay:i*.045, seconds:.28, turn:1.4 }); break;
      default: cut(-1.1*side,{ size:s*.95, wide:.34, seconds:.2, turn:1.5 }); vfx.shock(point,element,{ hue, size:s*.62, seconds:.22 }); streaks(point,c.echo,8,1.4,.28,.5);
    }
  }

  // A few small things that stay in the air for a moment after the blow.
  function drift(kind, point, count, { rise = .7, reach = .7, seconds = 1.1, big = .15, fall = 0 } = {}) {
    const many = lite() ? Math.ceil(count*.6) : count, things = relic(kind,many);
    const own = Array.from({ length:many },(_,i) => ({ a:i*2.4+Math.random(), r:reach*(.35+Math.random()*.8), h:rise*(.5+Math.random()), s:big*(.6+Math.random()*.7), w:2+Math.random()*3, axis:new T.Vector3(Math.random()-.5,Math.random(),Math.random()-.5).normalize() }));
    scene.add(things);
    progress({ duration:seconds, render(p) {
      const out = 1-(1-p)**2.4;
      own.forEach((o,i) => {
        const a = o.a+p*1.2;
        spot.set(point.x+Math.cos(a)*o.r*out,point.y+o.h*out-fall*p*p,point.z+Math.sin(a)*o.r*out);
        spot.y = Math.max(spot.y,heightAt(spot.x,spot.z)+.04);
        if (bearingOf[kind] === 'wheel') spin.copy(camera.quaternion).multiply(roll.setFromAxisAngle(axisZ,o.a+p*o.w)); else spin.setFromAxisAngle(o.axis,o.a+p*o.w*1.6);
        things.setMatrixAt(i,matrix.compose(spot,spin,size.setScalar(o.s*ease(p*9)*(1-ease((p-.6)/.4))+.0001)));
      });
      things.instanceMatrix.needsUpdate = true;
    }, clear() { things.removeFromParent(); things.dispose(); } });
  }

  // The thing it fights with, called up for the awakening: round its feet, up its body, over its head or out of the stone.
  function awaken(id, { ground, heart, hue, great, side, tall, way, turns, wide, late }) {
    const move = ownOf(id);
    if (!move) return;
    const { thing } = move, many = Math.min(lite() ? 5 : 9,Math.max(way === 'rise' ? 3 : 4,move.count)+(great ? 2 : 0));
    const things = relic(thing,many), big = Math.min(.46,move.size*(move.count === 1 ? .52 : .82))*(great ? 1.3 : 1), seconds = great ? 1.5 : 1.15, bearing = bearingOf[thing] ?? 'tumble';
    const reach = wide*(great ? 1.25 : 1), base = heightAt(ground.x,ground.z);
    things.name = 'awakening-thing';
    scene.add(things);
    progress({ duration:seconds, render(p) {
      const open = 1-(1-p)**2.6, gone = 1-ease((p-.68)/.32);
      for (let i = 0; i < many; i++) {
        const q = ease((p-i*late)/.20), a = i/many*Math.PI*2+turns*Math.PI*2*open;
        let r = reach, y = tall*.45;
        if (way === 'climb') { r = reach*(1-.55*p); y = tall*(.05+1.25*Math.min(1,p*1.3)*(i+1)/many+.15*p); }
        else if (way === 'crown') { r = reach*.55; y = tall*(1.12+.05*Math.sin(p*9+i)); }
        else if (way === 'burst') { r = reach*(.25+1.5*open); y = tall*(.45+.5*Math.sin(Math.min(1,p*1.2)*Math.PI)); }
        else if (way === 'rise') { r = reach; y = tall*(-.25+.75*ease(p/.34)); }
        else if (way === 'orbit') y = tall*(.5+.38*Math.sin(a+i));
        spot.set(ground.x+Math.cos(a)*r,Math.max(base+big*.35,base+y),ground.z+Math.sin(a)*r);
        if (bearing === 'point') { going.set(Math.cos(a)*(way === 'burst' ? 1 : .25),way === 'burst' ? .5 : 1,Math.sin(a)*(way === 'burst' ? 1 : .25)).normalize(); spin.setFromUnitVectors(up,going); }
        else if (bearing === 'wheel') spin.copy(camera.quaternion).multiply(roll.setFromAxisAngle(axisZ,i+p*5*side));
        else spin.setFromAxisAngle(up,Math.atan2(camera.position.x-spot.x,camera.position.z-spot.z)).multiply(roll.setFromAxisAngle(axisZ,Math.sin(p*8+i*1.7)*.3));
        things.setMatrixAt(i,matrix.compose(spot,spin,size.setScalar(Math.max(.0001,big*q*gone*(1+.35*Math.sin(Math.PI*Math.min(1,p*3)))))));
      }
      things.instanceMatrix.needsUpdate = true;
    }, clear() { things.removeFromParent(); things.dispose(); } });
    motes(heart,hue,great ? 34 : 16,seconds,{ spread:.6, rise:1.7, gravity:.3, size:.08 });
  }

  function aftermath(kind, point, c, weight) {
    const { ground, hue } = c, n = count => Math.ceil(count*(lite() ? .5 : 1)*(c.portion < 1 ? .6 : 1));
    switch (kind) {
      case 'scorch': vfx.brand(ground,'ember',{ hue, size:.95+weight*.4 }); vfx.plume(ground,'ember',{ hue, count:12, reach:.55, rise:1.9, size:.42, life:.7, gain:.85 }); break;
      case 'embers': motes(point,0xffb347,n(26),1.4,{ spread:.8, rise:1.3, gravity:-.7, size:.075 }); motes(point,0xff5a1f,n(10),.9,{ spread:1, rise:1.8, gravity:3, size:.10 }); break;
      case 'smoke': vfx.plume(point,c.faction === 'veil' ? nightInk : smokeInk,{ count:14, reach:.8, rise:1.0, life:1.0, size:.52, gravity:-.6, soft:.5, gain:.8 }); break;
      case 'cracks': fissures(ground,hue,6,.85+weight*.4,1.5); scatterStone(ground); break;
      case 'sparks': streaks(point,0xffe2a0,n(14),1.9,.36,.6); motes(point,0xffc25a,n(18),.8,{ spread:1.2, rise:2.2, gravity:7, size:.06 }); break;
      case 'steam': vfx.plume(point,steamInk,{ count:18, reach:.8, rise:1.7, life:1.0, size:.5, gravity:-.8, soft:.5, gain:.5 }); break;
      case 'splash': vfx.plume(ground,'tide',{ hue, count:18, reach:1.1, rise:3.0, size:.30, life:.62, stretch:.22 }); motes(point,0xbfefff,n(22),.8,{ spread:1.1, rise:2.4, gravity:8, size:.08 }); ripple(ground,0xc8f4ff,1.5,.7); break;
      case 'foam': vfx.skirt(ground,'tide',{ hue, count:18, reach:2.0, size:.46, life:.9 }); ripple(ground,0xe6fbff,1.8,.8); break;
      case 'frost': shards(point,0xbfe9ff,n(14),.9,1.4); vfx.brand(ground,frostInk,{ size:1.2, seconds:1.6 }); vfx.plume(point,frostInk,{ count:10, reach:.7, rise:.5, size:.4, life:.8, gravity:.2 }); break;
      case 'bubbles': drift('bubble',point,9,{ rise:1.2, reach:.75, seconds:1.3, big:.17 }); vfx.plume(ground,'tide',{ hue, count:10, reach:.9, rise:1.8, size:.26 }); break;
      case 'leaves': drift('leaf',point,8,{ rise:.8, reach:1.0, seconds:1.3, big:.21, fall:1.1 }); leafBurst(point,.8+weight*.4); break;
      case 'pollen': motes(point,0xffe58a,n(34),1.6,{ spread:.8, rise:.9, gravity:-.35, size:.07 }); vfx.plume(point,{ cool:0x6d8f2c, body:0xe8d56a, hot:0xfff6c0, ink:.25 },{ count:9, reach:.7, rise:.6, size:.4, life:.9, gravity:-.2, gain:.6 }); break;
      case 'petals': drift('petal',point,10,{ rise:.9, reach:1.0, seconds:1.4, big:.18, fall:1.2 }); motes(point,0xffb9d4,n(12),1.2,{ spread:.7, rise:.9, gravity:.8, size:.07 }); break;
      case 'dust': vfx.skirt(ground,'bastion',{ count:18, reach:1.9, size:.6, life:1.0 }); scatterStone(ground); break;
      case 'stardust': drift('glint',point,9,{ rise:.8, reach:.9, seconds:1.2, big:.14 }); circling(point,0xd7b8ff,n(8),.2,.7,{ map:starTexture, close:4, rise:.6, turns:.7, size:.2 }); break;
      case 'ink': vfx.brand(ground,nightInk,{ size:1.2, seconds:1.7 }); vfx.plume(point,nightInk,{ count:16, reach:1.2, rise:1.6, gravity:4, size:.30, life:.7, stretch:.25 }); break;
      case 'glitter': drift('glint',point,10,{ rise:.7, reach:1.0, seconds:1.1, big:.13, fall:.5 }); motes(point,0xfff0b8,n(24),1.1,{ spread:1, rise:1.3, gravity:1.6, size:.06 }); break;
      case 'static': for (let i = 0; i < 3; i++) { const a = i*2.1+c.side; bolt(point,ground.clone().add(new T.Vector3(Math.cos(a)*.95,.05,Math.sin(a)*.95)),0xfff2a8,.30+i*.05,1); } motes(point,0xffe98a,n(12),.6,{ spread:1.1, rise:1.2, gravity:2, size:.06 }); break;
      case 'rainbow': rainbow.forEach((tint,i) => beam(point,point.clone().addScaledVector(c.dir,.9).addScaledVector(c.across,(i-2)*.34).add(new T.Vector3(0,.55-Math.abs(i-2)*.12,0)),tint,.055,.42+i*.03)); shards(point,0xeafaff,n(8),.8,1.2); break;
    }
  }

  // An ability uses the same thing: it is sent to whoever it is meant for, or rises round the one who calls it.
  function send(id, c) {
    const act = wind(id,c);
    return () => { act?.land(); aftermath(ownOf(id).after,new T.Vector3(c.foe.current.x,c.ground.y+.62*c.scale,c.foe.current.z),{ ...c, ground:c.foe.home },.15); };
  }
  function call(id, point, hue) { const { thing, count, size:big } = ownOf(id); drift(thing,point,Math.min(7,Math.max(3,count)),{ rise:.95, reach:.72, seconds:1.25, big:Math.min(.34,.16+big*.22) }); vfx.shock(point,hue,{ size:.8, seconds:.4, gain:.6 }); }
  return { awaken, wind, send, call, land(id, act, point, c, weight) { act?.land(); stroke(signatures[id].stroke,point,c,weight); aftermath(signatures[id].after,point,c,weight); },
    warm(deep) { vfx.streamer(() => deep,'ember',{ seconds:.1 }); for (const kind of ['acorn','lantern','bubble']) { const thing = relic(kind,1); thing.position.copy(deep); scene.add(thing); progress({ duration:.1, render() {}, clear() { thing.removeFromParent(); thing.dispose(); } }); } } };
}
