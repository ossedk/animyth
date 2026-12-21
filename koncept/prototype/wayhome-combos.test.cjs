const test = require('node:test');
const assert = require('node:assert/strict');
globalThis.AnimythWayHome = true;
require('./cards.js');
require('./battle.js');
require('./wayhome-combos.js');
const { cards, battle:B } = Animyth;
const combos = AnimythHomeCombos;

test('Every chapter card has its named companion, two original partners and a counter', () => {
  assert.deepEqual(Object.keys(combos), Animyth.playable.filter(id => cards[id].wave === 2));
  for (const [id, {pairs, counter}] of Object.entries(combos)) {
    assert.equal(pairs.filter(t=>cards[t.id].wave===1).length,2,id);
    assert.equal(cards[pairs[0].id].name, cards[id].partner);
    const all = [...pairs, counter];
    assert.equal(new Set([id,...all.map(t => t.id)]).size, all.length+1);
    for (const tip of all) {
      assert(cards[tip.id]);
      assert(tip.tip.length > 30 && tip.tip.length < 126);
    }
  }
});

// Start in a mid-match position. Standing units use the live card values,
// with earlier damage, growth or a real survivor's footprint as specified.
// All plays, timing, energy, targets and outcomes use the battle engine.
const west = id => ({id,lane:0}), east = id => ({id,lane:2});
const protect = id => ({id,lane:1,cover:true});
const injured = (id,life,lane=1) => ({id,lane,prior:{life}});
const traveller = (id,lane=1) => ({id,lane,footprint:true});
const action = a => typeof a === 'string' ? {id:a,lane:1} : a;
function position({ours=[],theirs=[],play=[],reply=[],hold=[],round=5,second,wake,rivalWake,traits=[],place,twin,previous}) {
  const state = previous ?? B.createMatch((round - 1 + Number(!!second))%2, {
    wayHome:true, bridges:true, traits, place, calls:[null, twin ? 'twin' : null], random:()=>.1,
  });
  const plans = [play,reply].map(hand=>({plays:hand.map(action)}));
  if (wake) plans[0].wake=wake;
  if (rivalWake) plans[1].wake=rivalWake;
  if (twin) plans[1].call=1;
  if (!previous) {
    state.round=round;
    state.sides.forEach((side,i)=>{
      side.energy=B.energyByRound[round-1];
      side.deck=['spriggle','lumlet','pebblo','nubbin'];
      for (const slot of [ours,theirs][i]) {
        const {id,lane,prior,footprint}=action(slot);
        const earlier=structuredClone(state);
        earlier.round=Math.max(1,cards[id].cost-1);
        earlier.sides[i].hand=[id];
        earlier.sides[i].energy=7;
        const made=B.preview(earlier,i,[{id,lane}]);
        const {unit}=B.locate(made.sides[i],id);
        delete unit.planned;
        Object.assign(unit,prior);
        assert(unit.life>0 && unit.life<=unit.maxLife);
        side.board[lane].push(unit);
        if (footprint) (side.traces??=[]).push({lane,id:'twinkit',friend:id});
      }
    });
  }
  for(const [seat,side] of state.sides.entries()) {
    side.hand=plans[seat].plays.map(p=>p.id);
    if (seat===0) side.hand.push(...hold);
    const active=[...side.hand,...side.board.flat().map(u=>u.id),...side.deck];
    assert.equal(active.length,new Set(active).size,'One copy of each card per deck');
  }
  B.refresh(state);
  const {state:next,phases}=B.resolveRound(state,plans);
  const roundLog=next.history.at(-1);
  const all=roundLog.events.flatMap(e=>[e,...(e.effects??[])]);
  const find=(id,phase='score',seat=0)=>B.locate((phase==='next'?next:phases.find(p=>p.name===phase).state).sides[seat],id);
  return {
    next, state, lanes:roundLog.lanes,
    us:(id,phase)=>find(id,phase)?.unit, them:(id,phase)=>find(id,phase,1)?.unit,
    row:(id,phase)=>find(id,phase)?.row, lane:(id,phase)=>find(id,phase)?.lane,
    fx:id=>all.find(e=>e.kind==='home_'+id), event:kind=>all.find(e=>e.kind===kind),
    hit:(lane=1)=>all.find(e=>e.type==='hit' && e.lane===lane),
  };
}

const cases = new Map();
function example(id,setup,expect) {
  const index = cases.get(id)??0;
  cases.set(id,index+1);
  const {pairs,counter}=combos[id], card=(pairs[index]??counter).id;
  const opposing=index===pairs.length;
  test(cards[id].name+(opposing?' against ':' with ')+cards[card].name,()=>{
    const r=position(setup);
    const participating=(seat,who)=>r.state.sides[seat].hand.includes(who)||B.locate(r.state.sides[seat],who);
    assert(participating(0,id) && participating(opposing?1:0,card), 'The named cards must be in the example');
    assert(expect(r), (pairs[index]??counter).tip);
  });
}
const blocked=id=>r=>!r.fx(id);

for(const ally of ['mossum','sunspool']) example('tovo',
  {ours:[traveller(ally)],play:[protect('tovo')],reply:['leviarch']},
  r=>r.fx('tovo').target===ally && r.us(ally,'reveal').life===cards[ally].life);
example('tovo',{ours:[traveller('lapwyn')],play:[protect('tovo')],reply:['leviarch'],wake:'lapwyn'},
  r=>r.fx('tovo').target==='lapwyn' && r.us('lapwyn').awake && r.next.sides[0].hand.length===2);
example('tovo',{round:6,ours:[traveller('mossum')],play:[protect('tovo')],reply:['cindrel','leviarch']},
  r=>!r.us('tovo','reveal') && r.us('mossum','reveal').life===1);

example('clapper',{ours:['ombi'],play:['clapper'],wake:'ombi',theirs:['hollo']},r=>r.us('ombi').life===2);
example('clapper',{play:['brontik','clapper'],theirs:['hollo']},r=>r.us('brontik').buff===1 && r.us('brontik').life===1);
example('clapper',{ours:['skifer','clapper'],reply:['leviarch']},r=>r.us('clapper','reveal').life===2 && !r.us('clapper'));

example('wicket',{ours:['tuffel'],play:['wicket'],theirs:['mortice'],rivalWake:'mortice'},r=>r.fx('wicket') && r.row('tuffel')===0);
example('wicket',{round:5,place:'tide',ours:['aegisaur'],play:['wicket']},r=>r.next.washed===1 && r.row('aegisaur','next')===0);
example('wicket',{ours:['tuffel'],play:['wicket'],theirs:[west('mossum')],reply:['bulo']},r=>r.lane('tuffel','reveal')===0);

example('pennykin',{play:['pipple','pennykin'],theirs:['forgepup']},r=>r.fx('pennykin') && r.next.sides[0].energy===8);
example('pennykin',{play:['tinkit','pennykin'],theirs:['revling']},r=>r.fx('pennykin') && r.next.sides[0].energy===9);
example('pennykin',{play:['tinkit','pennykin'],theirs:['revling'],reply:['latchkin']},blocked('pennykin'));

example('mortice',{ours:['mortice'],play:['vexara'],theirs:['skifer','cindrel'],wake:'mortice'},
  r=>r.hit().ids[1]==='cindrel' && r.them('skifer').slow===2);
example('mortice',{ours:['mortice'],play:['brontik'],theirs:['skifer','cindrel'],wake:'mortice'},
  r=>r.us('brontik').buff===1 && !r.them('cindrel'));
example('mortice',{ours:['mortice'],theirs:['skifer'],reply:['wicket'],wake:'mortice'},blocked('mortice'));

example('plumbob',{ours:['skifer'],play:['plumbob'],reply:['magmole']},r=>r.them('magmole').buff===2 && r.us('skifer').life===2);
example('plumbob',{ours:['kazrith'],play:['plumbob'],reply:['vexara']},r=>r.us('kazrith').slow===2 && r.hit().damage[1]===8);
example('plumbob',{play:['plumbob'],theirs:['aegisaur']},r=>r.hit().damage[1]===1);

example('rivetusk',{ours:['rivetusk'],play:['halowl'],theirs:['kazrith'],twin:true},
  r=>r.fx('rivetusk') && r.us('halowl').life===3 && r.next.sides[0].hand.length===2);
example('rivetusk',{ours:['rivetusk','loftling'],theirs:['revling']},r=>r.us('rivetusk','next').life===5);
example('rivetusk',{ours:['rivetusk'],play:['keystone'],theirs:['kazrith'],twin:true},
  r=>r.fx('rivetusk') && r.us('keystone').life===4 && r.hit().damage[1]===4);
example('rivetusk',{ours:['rivetusk','halowl'],reply:['leviarch']},r=>!r.us('halowl','reveal'));

example('cairnox',{ours:[{...injured('cairnox',3),footprint:true}],play:[protect('pearlback')]},
  r=>r.fx('cairnox') && r.us('cairnox').life===5 && r.lanes[1].totals[0]===9);
example('cairnox',{ours:['skifer','cairnox']},r=>r.lanes[1].totals[0]===7);
example('cairnox',{ours:['skifer','cairnox'],theirs:['mortice'],rivalWake:'mortice'},
  r=>!r.fx('cairnox') && r.hit().ids[0]==='cairnox');

for (const flank of [west('tuffel'),east('aegisaur')]) example('archonel',{ours:['archonel',flank],wake:'archonel'},
  r=>r.us(flank.id).maxLife===cards[flank.id].life+1);
example('archonel',{ours:['archonel',injured('tuffel',2,0)],wake:'archonel',reply:[west('pyrelisk')]},blocked('archonel'));

example('snuffin',{round:3,play:['snuffin','brazik']},r=>r.next.sides[0].energy===7);
example('snuffin',{play:['snuffin','ignarok']},r=>r.next.sides[0].energy===10);
example('snuffin',{play:['snuffin'],reply:['cindrel']},r=>!r.us('snuffin') && !r.fx('snuffin'));

for(const ally of ['brontik','mossum']) example('kettlekit',
  {ours:[ally],play:['kettlekit'],reply:['vexara'],second:true},
  r=>r.us(ally,'reveal').slow===0 && r.them('vexara','reveal').slow===1);
example('kettlekit',{ours:['mossum'],play:['kettlekit'],reply:['vexara']},r=>r.us('mossum','reveal').slow===2);

example('scuttlejaw',{play:['cindrel','scuttlejaw'],theirs:['skifer','mossum']},r=>r.them('mossum').life===2);
example('scuttlejaw',{play:['scoriax','scuttlejaw'],theirs:['skifer','mossum']},
  r=>r.them('mossum').life===2 && r.event('drainHeal').amount===1);
example('scuttlejaw',{play:['cindrel','scuttlejaw'],theirs:[traveller('mossum')],reply:[protect('tovo')]},
  r=>r.fx('tovo').amount===2 && r.them('mossum').life===4);

const grown={id:'mossum',lane:1,prior:{buff:2,rod:2}};
example('sparrax',{ours:[grown,west('skifer')],play:['sparrax']},r=>r.us('mossum').buff===0 && r.us('skifer').buff===2);
example('sparrax',{ours:[west('skifer')],play:['magmole','sparrax'],theirs:['revling']},r=>r.us('skifer').buff===2);
example('sparrax',{ours:[{...grown,prior:{...grown.prior,life:2}},west('skifer')],second:true,play:['sparrax'],reply:['pyrelisk']},
  r=>!r.fx('sparrax') && r.us('skifer').buff===0);

example('flintail',{play:[west('shadeling'),'flintail'],theirs:[west('skifer'),east('mossum')]},r=>r.us('flintail') && r.them('mossum').life===3);
example('flintail',{play:[east('cindrel'),'flintail'],theirs:[west('skifer'),injured('mossum',1,2)]},r=>r.them('skifer').life===5);
example('flintail',{play:[east('cindrel'),'flintail'],theirs:[west('skifer'),{...east('dewlap'),prior:{spent:true,drop:true}}]},blocked('flintail'));

example('searloom',{ours:['forgepup','searloom'],theirs:['hollo']},r=>r.hit().damage[0]===3 && r.us('forgepup').life===3);
example('searloom',{ours:['aegisaur','searloom'],theirs:['kazrith']},r=>r.hit().damage[0]===6 && r.us('aegisaur').life===3);
example('searloom',{ours:['forgepup','searloom'],theirs:['hollo'],reply:['cindrel']},r=>!r.us('forgepup') && !r.fx('searloom'));

example('kilnbat',{ours:['kilnbat'],wake:'kilnbat',play:['leviarch'],theirs:['skifer','mossum']},
  r=>r.them('mossum','reveal').life===1 && !r.them('mossum','awaken'));
example('kilnbat',{ours:[west('kilnbat')],wake:'kilnbat',play:['cindrel','scuttlejaw'],theirs:['skifer','halowl']},
  r=>r.them('halowl','reveal').life===1 && !r.them('halowl','awaken'));
example('kilnbat',{ours:['kilnbat'],wake:'kilnbat',play:[west('brazik')],theirs:['skifer','mossum']},
  r=>r.them('mossum','awaken').life===3 && r.fx('kilnbat') && r.next.sides[0].energy===7);
example('kilnbat',{ours:['kilnbat'],wake:'kilnbat',theirs:['skifer']},blocked('kilnbat'));

example('orryx',{ours:['orryx'],play:['gatelin'],theirs:['tindertusk']},r=>r.us('orryx').charged && r.hit().damage[0]===3);
example('orryx',{ours:['orryx'],play:['clapper'],theirs:['tindertusk']},r=>r.us('orryx').charged && r.hit().damage[0]===3);
example('orryx',{ours:['orryx'],play:['mistrel'],theirs:['tindertusk']},
  r=>r.hit().damage[0]===3 && r.us('orryx').charged);
example('orryx',{ours:[{id:'orryx',lane:1,prior:{charged:true,spent:true}}],reply:['glacielle']},r=>r.hit().damage[1]===6);

example('dewlap',{ours:['dewlap',east('thalmora')],wake:'thalmora'},r=>r.us('dewlap').drop);
example('dewlap',{ours:['dewlap'],play:['fernwick']},r=>r.us('dewlap').drop);
example('dewlap',{ours:[{id:'dewlap',lane:1,prior:{drop:true,spent:true}}],reply:['cindrel','pyrelisk']},
  r=>r.event('strike').amount===0 && r.us('dewlap','reveal').life===cards.dewlap.life-2);

for (const front of ['mossum','tollfin']) example('burrby',
  {ours:[front,'burrby'],theirs:[west('pipple')],reply:['bulo']},
  r=>r.lane(front)===0 && r.row('burrby')===1 && r.lane('burrby')===0 && (front!=='tollfin'||r.fx('tollfin')));
example('burrby',{ours:['tuffel','burrby'],theirs:[west('pipple')],reply:['bulo']},
  r=>r.lane('tuffel')===0 && r.lane('burrby')===0 && r.hit(0).damage[0]===1);
example('burrby',{ours:[injured('mossum',2),'burrby'],reply:['pyrelisk']},r=>!r.fx('burrby') && r.row('burrby','reveal')===0);

example('loftling',{ours:['tuffel','loftling'],theirs:['revling']},r=>r.us('tuffel','next').life===5);
example('loftling',{ours:['forgepup','loftling'],theirs:['revling']},r=>r.us('forgepup','next').life===2);
example('loftling',{ours:['forgepup','loftling'],theirs:['mortice'],rivalWake:'mortice'},blocked('loftling'));

for(const front of ['vulkit','mulchin']) example('bramblet',
  {ours:[injured(front,1),'bramblet'],reply:['cindrel']},
  r=>r.us('bramblet').buff===cards[front].ability.n && r.hit().damage[0]===1);
example('bramblet',{ours:[injured('vulkit',1),'bramblet'],reply:['askefroe']},r=>r.hit().fallen[0] && !r.fx('bramblet'));

for(const partner of ['rillik','furnax']) example('fiddlefern',{ours:['fiddlefern'],wake:'fiddlefern',play:[partner]},
  r=>r.us('fiddlefern').maxLife===6+cards[partner].ability.n && r.us('fiddlefern').buff===2);
example('fiddlefern',{ours:[injured('fiddlefern',2)],wake:'fiddlefern',play:['rillik'],reply:['pyrelisk']},r=>!r.us('fiddlefern','awaken'));

for(const front of ['askefroe','marn']) example('mulberryn',
  {round:3,ours:[injured(front,1),'mulberryn'],theirs:['askefroe']},r=>{
    const waited=position({previous:r.next});
    return B.canCover(waited.next,0,1)&&Boolean(waited.next.sides[0].traces[0].strong)===(front==='marn');
  });
example('mulberryn',{ours:[injured('vulkit',1),'mulberryn'],theirs:['revling']},
  r=>r.us('mulberryn','next').buff===2 && r.next.sides[0].traces[0].extra);
example('mulberryn',{ours:[{...traveller('mulberryn')}],reply:['bulo'],theirs:[west('pipple')]},
  r=>r.lane('mulberryn')===0 && !B.canCover(r.next,0,1));

example('ringrove',{round:6,ours:[injured('aegisaur',2)],play:['ringrove']},r=>r.us('aegisaur').life===4);
example('ringrove',{round:3,ours:[injured('skifer',2)],play:['ringrove']},r=>r.us('skifer').life===4);
example('ringrove',{second:true,ours:[injured('aegisaur',3)],play:['ringrove'],reply:['solfurn']},r=>!r.us('aegisaur','reveal') && !r.fx('ringrove'));

for(const friend of [west('skifer'),east('mossum')]) example('canopaw',
  {ours:[west('skifer'),'canopaw',east('mossum')]},r=>r.lanes[friend.lane].totals[0]===cards[friend.id].power+1);
example('canopaw',{ours:[west('ombi'),'canopaw',east('mossum')],reply:[west('pyrelisk')]},blocked('canopaw'));

const pass={round:2,traits:['spring','echo','smallfolk'],play:[east('lenslet')]};
example('lenslet',{...pass,ours:[east('mossum')]},r=>r.us('mossum').terrain===1 && r.us('lenslet').terrain===1);
example('lenslet',{...pass,traits:['spring','echo','highground'],ours:[east('budlow')]},r=>r.us('budlow').terrain===1);
example('lenslet',{...pass,reply:[east('pipple')]},r=>r.them('pipple','reveal').terrain===1);

example('filament',{play:['cindrel','filament',east('pyrrit')],theirs:['skifer']},
  r=>r.fx('filament').amount===1 && r.event('spark').amount===2 && r.lanes[2].totals[0]===5);
example('filament',{round:2,play:['filament',east('ombi')]},r=>r.lanes[2].totals[0]===4);
example('filament',{play:['filament',east('ombi')],reply:[east('somnol')]},r=>r.us('ombi','reveal').slow===2);

example('sundial',{second:true,ours:['mossum'],play:['sundial'],reply:['cindrel']},
  r=>r.fx('sundial').amount===1 && r.us('mossum','reveal').life===4);
example('sundial',{second:true,ours:['ironhide'],play:['sundial'],reply:['pyrelisk']},
  r=>r.fx('sundial').amount===2 && r.hit().damage[0]===3);
example('sundial',{second:true,ours:[injured('mossum',2)],play:['sundial'],reply:['pyrelisk']},
  r=>!r.fx('sundial') && !r.us('mossum','reveal'));

const copy={traits:['echo','smallfolk','highground'],play:[west('prismill')],ours:[west('ombi')]};
example('prismill',copy,r=>r.us('ombi').terrain===1 && r.us('ombi','next').terrain===0);
example('prismill',{...copy,traits:['echo','giants','spring'],ours:[west('aegisaur')]},r=>r.us('aegisaur').terrain===1);
example('prismill',{...copy,reply:[west('skifer')]},r=>r.them('skifer').terrain===1);

for (const draw of ['halowl','olumo']) example('sunspool',{ours:['sunspool'],play:[west(draw)]},
  r=>r.next.sides[0].deckPeek==='pebblo' && !r.next.sides[1].deckPeek);
example('sunspool',{ours:[injured('sunspool',3)],play:[east('halowl')],second:true,reply:['solfurn']},
  r=>!r.fx('sunspool') && !r.next.sides[0].deckPeek);

for(const lead of ['cindrel','filament']) example('choriel',{play:[west(lead),'ombi',east('choriel')]},
  r=>r.us(lead).maxLife===cards[lead].life+1 && r.us('ombi').maxLife===3);
example('choriel',{play:[west('pipple'),'ombi',east('choriel')],theirs:[west('skifer')]},
  r=>r.hit(0).damage[0]===1 && r.us('pipple').maxLife===4 && r.us('ombi').maxLife===3);
example('choriel',{play:[west('cindrel'),'ombi',east('choriel')],second:true,reply:['pyrelisk']},
  r=>!r.us('ombi','reveal') && r.fx('choriel').targets.join()==='cindrel');

for(const lead of ['skifer','ironhide']) example('talora',{ours:[lead],play:['talora'],theirs:['duskit']},
  r=>r.fx('talora') && r.hit().damage[1]===cards[lead].power+1);
example('talora',{ours:['skifer','talora'],reply:['ombi']},r=>!r.fx('talora') && r.hit().damage[1]===2);

const group=[west('pearlback'),east('ashwing')];
example('daybreak',{ours:[...group,'daybreak'],play:['gatelin'],wake:'daybreak',theirs:['slagmaw']},
  r=>r.hit().damage[0]===3 && !r.us('daybreak','clash').awake && r.us('daybreak').awake);
example('daybreak',{ours:[...group,'skifer','daybreak'],wake:'daybreak',theirs:['slagmaw']},
  r=>r.us('pearlback').buff===1 && r.us('ashwing').buff===1);
example('daybreak',{ours:[...group,'daybreak'],wake:'daybreak',reply:['solfurn']},
  r=>!r.us('daybreak') && r.us('pearlback').buff===0 && r.us('ashwing').buff===0);

for (const front of ['rillik','brontik']) example('sootveil',
  {ours:[traveller(front)],play:['sootveil'],reply:['vexara'],second:true},
  r=>r.us(front,'reveal').slow===0 && r.us('sootveil','reveal').slow===2 && r.hit().damage[1]===cards[front].power+Number(B.advantage(front,'vexara')));
example('sootveil',{ours:[traveller('rillik')],play:['sootveil'],reply:['vexara']},
  r=>!r.fx('sootveil') && r.us('rillik','reveal').slow===2);

example('silkin',{ours:['mossum',west('silkin')]},r=>r.lanes[1].totals[0]===5 && r.lanes[0].totals[0]===1);
example('silkin',{ours:[west('silkin'),'canopaw',east('mossum')]},
  r=>r.lanes.map(lane=>lane.totals[0]).join()==='2,5,4');
example('silkin',{ours:['skifer',east('silkin')]},r=>r.lanes[1].totals[0]===4 && r.fx('silkin').amount===2);
example('silkin',{ours:[west('silkin'),injured('mossum',2)],reply:['pyrelisk']},
  r=>!r.fx('silkin') && r.lanes[0].totals[0]===3);

example('mimble',{ours:[west('tuffel'),'mimble'],theirs:['mossum']},r=>r.lanes[1].winner===0 && r.lane('mimble','next')===2);
example('mimble',{ours:[west('silkin'),'mimble'],theirs:['skifer','mossum']},
  r=>r.lanes[1].totals.join()==='5,5' && r.lane('mimble','next')===2);
example('mimble',{ours:[west('ombi'),'mimble'],wake:'ombi',theirs:['skifer','wicket']},
  r=>r.lanes[1].totals.join()==='4,4' && r.lane('mimble','next')===2);
example('mimble',{ours:['mimble'],theirs:['mossum'],reply:['pipple']},r=>r.lanes[1].winner===-1 && r.lane('mimble','next')===1);

for(const front of ['skifer','forgepup']) example('quillow',
  {ours:[front],play:['quillow'],theirs:['revling','kazrith']},
  r=>r.hit().damage[1]===8 && r.us(front,'next').base===cards[front].power);
example('quillow',{ours:['skifer'],play:['quillow'],theirs:['kazrith','wicket']},blocked('quillow'));

for (const lead of ['forgepup','mossum']) example('hushkin',{play:[lead,'hushkin'],theirs:['skifer']},
  r=>r.hit().ids[0]===lead && r.row(lead,'next')===1 && r.row('hushkin','next')===0);
example('hushkin',{play:['mossum','hushkin'],reply:['pyrelisk']},r=>r.hit().fallen[0] && !r.fx('hushkin'));

example('sablefin',{ours:['sablefin','tuffel'],wake:'sablefin',theirs:['turrum','revling']},
  r=>r.hit().damage[0]===2 && r.lanes[1].totals[1]===2);
example('sablefin',{ours:['sablefin','cairnox'],wake:'sablefin'},
  r=>r.fx('cairnox').amount===5 && r.lanes[1].totals[0]===12);
example('sablefin',{ours:['sablefin','keystone'],wake:'sablefin'},
  r=>r.us('sablefin').aura===1 && r.fx('sablefin').amount===3 && r.lanes[1].totals[0]===8);
example('sablefin',{ours:['sablefin','turrum'],wake:'sablefin',theirs:['mortice'],rivalWake:'mortice'},
  r=>r.row('sablefin')===1 && r.fx('sablefin').amount===5);

for(const front of ['vulkit','mulchin']) example('veloura',
  {ours:['veloura',injured(front,1,0),west('mossum')],reply:[west('cindrel')]},
  r=>r.lane('veloura','reveal')===0 && r.row('veloura','reveal')===0 && r.us('mossum').buff===cards[front].ability.n);
example('veloura',{ours:['veloura',injured('vulkit',1,2)],theirs:[west('skifer')],reply:['bulo',east('cindrel')]},
  r=>!r.fx('veloura') && r.lane('veloura','reveal')===0 && !r.us('vulkit','reveal'));

const seam=friend=>({ours:['moonstitch',west('skifer'),west(friend),east('tuffel'),east('ombi')],wake:'moonstitch'});
example('moonstitch',seam('oldbough'),r=>r.us('tuffel').aura===1 && r.lane('oldbough')===2);
example('moonstitch',{...seam('clapper'),theirs:[east('slagmaw')]},
  r=>r.lane('clapper')===2 && r.fx('clapper').amount===2 && r.hit(2).damage[0]===2);
example('moonstitch',{ours:['moonstitch',west('harbrook'),west('ombi'),east('skifer'),injured('mossum',2,2)],wake:'moonstitch'},
  r=>r.lane('mossum')===0 && r.row('mossum')===1 && r.event('haven').amount===2 && r.us('mossum').life===4);
example('moonstitch',{...seam('oldbough'),reply:[east('leviarch')]},
  r=>!r.fx('moonstitch') && !r.us('ombi','awaken') && r.lane('oldbough')===0);

const ferry={ours:[injured('tollfin',2),'skifflet']};
example('skifflet',{ours:[injured('mossum',2),'skifflet',west('harbrook')]},
  r=>r.event('haven').amount===2 && r.lane('mossum','next')===0 && r.us('mossum','next').life===4);
example('skifflet',ferry,r=>r.lane('tollfin','next')===0 && r.fx('tollfin'));
example('skifflet',{ours:[west('skifer'),injured('mossum',2),'skifflet']},
  r=>r.lane('mossum','next')===0 && r.row('mossum','next')===1 && r.us('mossum','next').buff===1);
example('skifflet',{ours:[injured('tollfin',3),'skifflet'],reply:['solfurn']},blocked('skifflet'));

example('reedpip',{ours:[traveller('mossum',0)],play:['reedpip']},
  r=>r.row('mossum','next')===1 && r.lane('mossum','next')===1 && r.us('mossum','next').buff===1);
example('reedpip',{ours:[traveller('tollfin',0)],play:['reedpip']},r=>r.row('tollfin')===1 && r.fx('tollfin'));
example('reedpip',{ours:[traveller('tuffel',0)],play:['reedpip'],theirs:['revling']},
  r=>r.row('tuffel')===1 && r.lane('tuffel')===1 && r.hit().damage[0]===2);
example('reedpip',{ours:[{...injured('mossum',2,0),footprint:true}],play:['reedpip'],second:true,reply:[west('pyrelisk')]},
  r=>!r.fx('reedpip') && !r.us('mossum'));

const push={ours:[west('brinebud')],theirs:['revling'],play:['bulo']};
const follow={...push,play:['bulo',east('slipwake')]};
example('brinebud',push,r=>r.fx('brinebud').target==='revling' && r.them('revling','reveal').slow===2);
example('brinebud',follow,r=>r.fx('brinebud') && r.lane('slipwake')===0);
example('brinebud',{ours:[west('brinebud')],theirs:['revling','skifer'],play:['bulo','zipzap']},
  r=>r.fx('brinebud').target==='revling' && r.event('arc').target==='skifer' && r.event('arc').amount===2);
example('brinebud',{...push,reply:['gatelin']},blocked('brinebud'));

example('dabbin',{play:[west('dabbin'),east('pyrrit')],theirs:['skifer']},
  r=>r.fx('dabbin').amount===1 && r.event('spark').amount===2);
example('dabbin',{play:[west('dabbin'),'scuttlejaw'],theirs:['skifer','mossum']},
  r=>r.fx('scuttlejaw').amount===2 && r.them('mossum').life===2);
example('dabbin',{play:[west('dabbin'),west('pyrrit'),'mirrow'],theirs:['skifer']},
  r=>r.fx('dabbin') && r.event('reflect').target==='pyrrit' && r.event('reflect').amount===2);
example('dabbin',{play:[west('dabbin')],theirs:['mossum'],reply:[west('skifer')]},blocked('dabbin'));

example('slipwake',{...follow,ours:[west('pearlback')]},r=>r.lane('slipwake')===0 && r.row('slipwake')===1);
example('slipwake',follow,r=>r.lane('slipwake')===0 && r.fx('brinebud').amount===2);
example('slipwake',{ours:[west('harbrook')],theirs:['revling'],play:['bulo',east('slipwake')],reply:[east('cindrel')],second:true},
  r=>r.lane('slipwake')===0 && r.event('haven').target==='slipwake' && r.event('haven').amount===1);
example('slipwake',{...follow,reply:['gatelin']},r=>!r.fx('slipwake') && r.lane('slipwake')===2);

const exchange={id:'swashle',lane:1,destination:0};
example('tollfin',{ours:[west('skifer'),'tollfin'],play:[exchange],theirs:['slagmaw']},
  r=>r.lane('tollfin')===0 && r.next.sides[0].hand.length===2);
example('tollfin',ferry,r=>r.fx('skifflet') && r.next.sides[0].hand.length===2);
example('tollfin',{ours:[west('skifer'),west('harbrook'),injured('tollfin',2)],play:[exchange]},
  r=>r.lane('tollfin')===0 && r.event('haven').amount===2 && r.us('tollfin').life===4 && r.fx('tollfin'));
example('tollfin',{...ferry,reply:['solfurn']},r=>!r.fx('tollfin') && r.next.sides[0].hand.length===1);

for(const friend of ['mossum','tollfin']) example('moorla',
  {ours:['moorla',injured(friend,2,0)],wake:'moorla',theirs:[west('slagmaw')]},
  r=>r.lane(friend)===1 && r.row(friend)===1 && (friend!=='tollfin'||r.fx('tollfin')));
example('moorla',{ours:['moorla',injured('tuffel',2,0)],wake:'moorla',theirs:['revling']},
  r=>r.lane('tuffel')===1 && r.row('tuffel')===1 && r.hit().damage[0]===2);
example('moorla',{ours:['moorla',injured('mossum',1,2)],theirs:[west('mossum')],reply:['bulo'],wake:'moorla'},
  r=>!r.fx('moorla') && r.lane('moorla','awaken')===0 && r.lane('mossum')===2);

const chorus={ours:[injured('skifer',2,0),injured('revling',2),east('deepchorus')],play:[exchange]};
example('deepchorus',chorus,r=>r.us('skifer','next').life===3 && r.us('revling','next').life===3);
example('deepchorus',{ours:['moonstitch','deepchorus',west('tuffel'),injured('skifer',2,0),east('mossum'),injured('revling',2,2)],wake:'moonstitch'},
  r=>r.fx('deepchorus') && r.us('skifer','next').life===3 && r.us('revling','next').life===3);
example('deepchorus',{...chorus,ours:[injured('skifer',2,0),west('harbrook'),injured('revling',1),east('deepchorus')]},
  r=>r.event('haven').amount===2 && r.us('revling').life===3 && r.us('revling','next').life===4);
example('deepchorus',{...chorus,second:true,reply:['solfurn']},r=>!r.fx('deepchorus') && r.lane('skifer')===0);

for(const friend of ['mossum','mulberryn']) example('marn',
  {round:4,ours:[injured('marn',1),friend],theirs:['revling']},r=>{
    const help=friend==='mulberryn'?position({previous:r.next}).next:r.next;
    const saved=position({previous:help,play:[protect('skifer')],reply:friend==='mulberryn'?['dribble']:[]});
    return saved.fx('marn').amount===2 && saved.hit().damage[0]===1;
  });
example('marn',{round:4,ours:[injured('marn',1),'mossum'],theirs:['revling'],hold:['skifer']},r=>{
  const saved=position({previous:r.next,play:[protect('skifer')]});
  return saved.hit().damage[0]===1 && saved.us('skifer').life===5;
});
example('marn',{ours:[injured('marn',2),'mossum'],reply:['pyrelisk']},
  r=>!r.us('marn','reveal') && !B.canCover(r.next,0,1));

test('The guide exercises 100 original and 20 chapter partners plus all 50 counters',()=>{
  assert.equal(cases.size,50);
  const all=Object.values(combos).flatMap(({pairs})=>pairs);
  assert.equal(all.filter(t=>cards[t.id].wave===1).length,100);
  assert.equal(all.filter(t=>cards[t.id].wave===2).length,20);
  for (const [id,count] of cases) assert.equal(count,combos[id].pairs.length+1,id);
});
