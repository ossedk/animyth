// Twelve pairs who already know each other. The first time two of them face one another in a match, what they share is
// shown for a second before the fight begins. Every one is taken from the legends' own memories and crossings, and is told
// without a word of new text. Nothing here changes a number.
//
// The list waits for a yes. Until then it can be seen with ?encounters=1 and nowhere else.
export const approved = false;

// k.a and k.b are the two in the order they are written here, whichever side they stand on. Times are real seconds.
// k.prop throws, rolls or hangs a real object; `from` and `to` are 'a', 'b' or 'mid', `arc` how high it goes.
export const encounters = [
  { pair:['furnax','forgepup'], why:'Furnax made a hammer with a handle short enough for a pup.', open(k) {
    k.act('a','cheer',0,.45); k.prop('hammer',{ from:'a', to:'b', at:.08, seconds:.5, arc:1.1, size:.42, spin:9 });
    k.later(.56,() => { k.fx.streaks(k.heart('b'),0xffc25a,12,1.1,.35,.6); k.fx.jolt(.08,0); k.hit('metal','b'); }); k.act('b','cheer',.58,.42);
  } },
  { pair:['kazrith','ombi'], why:'Kazrith let Ombi sleep in the curl of its tail.', open(k) {
    k.act('a','wake',0,.6); k.prop('flame',{ from:'a', to:'b', at:.10, seconds:.62, arc:.35, size:.40, spin:0, glow:0xffa040 });
    k.later(.70,() => { k.fx.motes(k.heart('b'),0xffc46a,22,1.0,{ spread:.4, rise:1.1, gravity:-.5, size:.08 }); k.fx.ripple(k.ground('b'),0xffa84f,1.2,.6); }); k.act('b','cheer',.66,.36);
  } },
  { pair:['heartwood','oldbough'], why:'When Oldbough laughs, the gap in Heartwood’s rings feels a little less cold.', open(k) {
    k.act('b','cheer',0,.55); k.act('a','cheer',.34,.62); k.fx.vortex(k.floor,0x9fce6a,30,1.2,{ radius:1.1, height:1.8, turns:1.2, size:.08 });
    for (const at of [.05,.40]) k.later(at,() => k.fx.leafBurst(k.mid,1.3)); k.hit('wood','b',.1); k.hit('wood','a',.42);
  } },
  { pair:['prismane','prismew'], why:'A striped tail is hiding under the big mane. Red went first.', open(k) {
    [0xff5a4f,0xffa53d,0xffe75e,0x68d982,0x63a8ff,0xb77bff].forEach((hue,i) => k.arch('a','b',hue,.05+i*.07,1.0+i*.10,.8-i*.05));
    k.act('b','cheer',.12,.5); k.act('a','cheer',.5,.48); k.hit('glass','a',.12); k.hit('glass','b',.46);
  } },
  { pair:['stellit','astralon'], why:'Stellit told the one about the moon and the bucket. A snort. A star popped out.', open(k) {
    k.act('a','cheer',0,.4); k.later(.02,() => k.fx.sigil('moon',k.heart('a',.75),0xfff0c0,.7,.42,{ flat:false, spin:.4 }));
    k.act('b','hit',.52,.30); k.prop('star',{ from:'b', to:'a', at:.56, seconds:.46, arc:1.25, size:.42, spin:11, glow:0xffe08a }); k.hit('glass','b',.56);
  } },
  { pair:['gatelin','revenor'], why:'A little brass button rolled through the gate and tapped twice against Revenor’s scales.', open(k) {
    k.prop('button',{ from:'a', to:'b', at:0, seconds:.56, arc:.02, size:.30, spin:16, low:true });
    k.hit('metal','b',.55); k.hit('metal','b',.72); k.later(.55,() => k.fx.ripple(k.ground('b'),0xb58cf0,.8,.4)); k.later(.72,() => k.fx.ripple(k.ground('b'),0xb58cf0,1.2,.5)); k.act('b','cheer',.74,.3);
    k.prop('button',{ from:'b', to:'mid', at:.74, seconds:.36, arc:.45, size:.30, spin:10 });
  } },
  { pair:['tovo','marn'], why:'Two boots, exactly alike. Nobody may say they are a pair.', open(k) {
    k.prop('boot',{ from:'a', to:'mid', at:.05, seconds:.9, arc:.5, hops:2, size:.46, spin:0, aside:-.24 }); k.prop('boot',{ from:'b', to:'mid', at:.05, seconds:.9, arc:.5, hops:2, size:.46, spin:0, aside:.24 });
    k.hit('wood','a',.48); k.hit('wood','b',.52); k.later(.88,() => { k.fx.ripple(k.floor,0xffdca0,1.1,.4); k.fx.jolt(.06,0); }); k.act('a','hit',.78,.28); k.act('b','cheer',.80,.28);
  } },
  { pair:['clapper','hushkin'], why:'A tired goat lies down. An owl hoots the last stroke of midnight.', open(k) {
    k.prop('bell',{ from:'mid', to:'mid', at:0, seconds:1.05, arc:0, lift:1.15, size:.62, swing:.55 });
    for (const [n,at] of [.14,.44,.74].entries()) k.later(at,() => { k.fx.shockRing(k.mid.clone().setY(k.mid.y+.55),n < 2 ? 0xffd07a : 0xb9a3ff,1.0+n*.25,.4); });
    k.act('a','cheer',.10,.5); k.act('b','cheer',.70,.32); k.hit('metal','a',.14); k.hit('metal','a',.44); k.hit('metal','b',.74);
  } },
  { pair:['archonel','moonstitch'], why:'Moonstitch sewed a child’s shadow to an elephant’s.', open(k) {
    k.prop('needle',{ from:'b', to:'a', at:0, seconds:.72, arc:.22, hops:4, size:.40, point:true, thread:0xb99cff });
    k.later(.74,() => { k.fx.beam(k.ground('b',.10),k.ground('a',.10),0xb99cff,.07,.36); k.fx.sigil('stars',k.floor,0xcdb6ff,1.6,.5,{ spin:.5 }); }); k.act('b','cheer',0,.5); k.act('a','cheer',.72,.32);
  } },
  { pair:['orryx','quillow'], why:'A hedgehog reads a name aloud until dawn, and a ram feels the iron grow cool enough to keep it.', open(k) {
    k.prop('anvil',{ from:'mid', to:'mid', at:0, seconds:1.05, arc:0, size:.62, low:true }); k.act('a','cheer',.08,.34); k.act('b','cheer',.56,.4);
    k.later(.24,() => { k.fx.streaks(k.mid,0xffb347,14,1.2,.35,.7); k.fx.jolt(.1,.04); }); k.hit('metal','a',.24); k.prop('quill',{ from:'b', to:'mid', at:.40, seconds:.44, arc:.5, size:.36, point:true });
    k.later(.80,() => k.fx.sigil('rune',k.floor,0xffc56b,1.7,.45,{ spin:.3 })); k.hit('paper','b',.62);
  } },
  { pair:['bramblet','mimble'], why:'A mole trips over a root. A thorny little boar turns over in time to catch her.', open(k) {
    k.prop('root',{ from:'mid', to:'b', at:0, seconds:1.0, arc:0, size:.62, low:true, reach:.55 }); k.act('b','hit',.20,.46); k.hit('wood','b',.22);
    k.later(.24,() => k.fx.leafBurst(k.heart('b'),.7)); k.later(.56,() => { k.fx.ripple(k.ground('b'),0xa8d66f,1.3,.5); k.fx.leafBurst(k.heart('a'),.8); }); k.act('a','cheer',.52,.46); k.hit('wood','a',.56);
  } },
  { pair:['talora','sablefin'], why:'An ink fin draws a line in the sand. A lynx and her shadow put one paw on it together.', open(k) {
    k.line('b',0x3a2a66,.0,.45); k.act('b','cheer',0,.44); k.hit('water','b',.06);
    k.prop('paw',{ from:'a', to:'mid', at:.42, seconds:.34, arc:.6, size:.42, spin:0 }); k.later(.76,() => { k.fx.shockRing(k.mid,0xe8dcff,1.1,.35); k.fx.ripple(k.floor,0x9d86ff,1.5,.5); k.fx.jolt(.08,.04); }); k.act('a','cheer',.70,.34);
  } },
];
const byPair = new Map(encounters.map(entry => [[...entry.pair].sort().join('|'),entry]));
export const encounterOf = ids => byPair.get([...ids].sort().join('|')) ?? null;
