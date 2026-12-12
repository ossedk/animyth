const assert = require('node:assert/strict');
const test = require('node:test');
require('./cards.js');
require('./battle.js');

const { cards, battle, playable, starterDeck, keepers, factions } = Animyth;

function seeded(seed = 7) {
  let value = seed;
  return () => ((value = (value * 1664525 + 1013904223) % 4294967296) / 4294967296);
}

function fixture(player = [[], [], []], bot = [[], [], []], hands = [[], []]) {
  const match = battle.createMatch(0, { random: seeded(), traits: ['spring', 'spring', 'spring'] });
  match.traits = [];
  match.sides.forEach((side, index) => {
    side.board = [player, bot][index].map(lane => lane.map(id => ({
      id, base: cards[id].power, life: cards[id].life, maxLife: cards[id].life,
      buff: 0, slow: 0, rod: 0, awake: false,
    })));
    side.hand = [...hands[index]];
    side.energy = 7;
  });
  return battle.refresh(match);
}

test('the set holds 150 cards, 25 per faction, in a 60/45/30/15 rarity split', () => {
  const all = Object.values(cards);
  assert.equal(all.length, 150);
  assert.equal(new Set(all.map(card => card.name)).size, 150);
  for (const faction of Object.keys(factions)) assert.equal(all.filter(card => card.faction === faction).length, 25, faction);
  const count = rarity => all.filter(card => card.rarity === rarity).length;
  assert.deepEqual(['common', 'rare', 'epic', 'legendary'].map(count), [60, 45, 30, 15]);
  assert.ok(all.every(card => card.cost >= 1 && card.cost <= 6 && card.power >= 1 && card.life >= 1));
});

test('all 150 cards are playable, 25 per faction, thirty of them starters, and every deck is built from them', () => {
  assert.equal(playable.length, 150);
  assert.equal(Animyth.starters.length, 30);
  for (const faction of Object.keys(factions)) {
    assert.equal(playable.filter(id => cards[id].faction === faction).length, 25, faction);
    assert.equal(Animyth.starters.filter(id => cards[id].faction === faction).length, 5, faction);
  }
  for (const deck of [starterDeck, ...keepers.map(keeper => keeper.deck)]) {
    assert.equal(new Set(deck).size, 12);
    assert.ok(deck.every(id => playable.includes(id)));
  }
});

test('a new match deals four cards with two cheap ones and gives both sides the same Awakenings', () => {
  for (let index = 0; index < 20; index += 1) {
    const match = battle.createMatch(index, { random: seeded(index + 1) });
    for (const side of match.sides) {
      assert.equal(side.hand.length, 4);
      assert.equal(side.deck.length, 8);
      assert.ok(side.hand.filter(id => cards[id].cost <= 2).length >= 2);
    }
    assert.deepEqual(match.sides.map(side => side.wakes), [2, 2]);
    assert.equal(new Set(match.traits.map(trait => trait.id)).size, 3);
    assert.deepEqual(match.traits.map(trait => trait.round).sort(), [1, 2, 3]);
  }
});

test('several cards can be played in one round while energy and lane space last', () => {
  const match = fixture(undefined, undefined, [['ombi', 'askefroe', 'skifer', 'kazrith'], []]);
  match.sides[0].energy = 4;
  const plays = [{ id: 'ombi', lane: 0 }, { id: 'askefroe', lane: 0 }, { id: 'skifer', lane: 1 }];
  const { state } = battle.resolveRound(match, [{ plays }, {}]);
  assert.deepEqual(state.sides[0].board.map(lane => lane.map(unit => unit.id)), [['ombi', 'askefroe'], ['skifer'], []]);
  assert.throws(() => battle.resolveRound(match, [{ plays: [...plays, { id: 'kazrith', lane: 2 }] }, {}]));
  assert.throws(() => battle.resolveRound(match, [{ plays: [plays[0], plays[1], { id: 'skifer', lane: 0 }] }, {}]));
});

test('later rounds are worth more points', () => {
  const match = fixture([['skifer'], [], []]);
  const first = battle.resolveRound(match, [{}, {}]).state;
  assert.equal(first.sides[0].points, 1);
  first.round = 5;
  assert.equal(battle.resolveRound(first, [{}, {}]).state.sides[0].points, 1 + 3);
});

test('element advantage gives the front unit +1 Power against the faction it beats', () => {
  const match = fixture([['ombi'], [], []], [['mossum'], [], []]);
  assert.equal(battle.lanePower(match, 0, 0), cards.ombi.power + 1);
  assert.equal(battle.lanePower(match, 1, 0), cards.mossum.power);
});

test('lane traits apply only once revealed', () => {
  const match = fixture([['ombi'], ['ombi'], []]);
  match.traits = [{ id: 'highground', round: 1 }, { id: 'lonewolf', round: 2 }, { id: 'crown', round: 1 }];
  battle.refresh(match);
  assert.equal(battle.lanePower(match, 0, 0), cards.ombi.power + 1);
  assert.equal(battle.lanePower(match, 0, 1), cards.ombi.power);
  match.round = 2;
  battle.refresh(match);
  assert.equal(battle.lanePower(match, 0, 1), cards.ombi.power + 2);
  assert.equal(battle.laneValue(match, 2), 2);
});

test('Lockstone’s Wall lowers enemy Power in its lane and Mossum grows at round start', () => {
  const match = fixture([['mossum'], [], []], [['tuffel'], [], []]);
  assert.equal(battle.lanePower(match, 0, 0), cards.mossum.power + 1 - 1);
  const { state } = battle.resolveRound(fixture([['mossum'], [], []]), [{}, {}]);
  assert.equal(state.sides[0].board[0][0].buff, 1);
});

test('new On Play abilities resolve: strike, kindle, chill and bolster', () => {
  const match = fixture([['skifer'], [], []], [['askefroe'], [], []], [['cindrel', 'brazik', 'pipple', 'nubbin'], []]);
  const plays = [{ id: 'cindrel', lane: 0 }, { id: 'brazik', lane: 1 }];
  const { state, phases } = battle.resolveRound(match, [{ plays }, {}]);
  const strike = phases[0].events.find(event => event.kind === 'strike');
  assert.equal(strike.amount, 1);
  assert.equal(phases[0].state.sides[1].board[0][0].life, cards.askefroe.life - 1);
  assert.equal(state.sides[0].energy, battle.energyByRound[1] + 1);
  const second = fixture([['skifer'], [], []], [['askefroe'], [], []], [['pipple', 'nubbin'], []]);
  const reveal = battle.resolveRound(second, [{ plays: [{ id: 'nubbin', lane: 0 }] }, {}]).phases[0];
  assert.equal(reveal.state.sides[0].board[0][0].maxLife, cards.skifer.life + 1);
});

test('a strike that defeats its target removes it before the clash', () => {
  const match = fixture([[], [], []], [['ombi'], [], []], [['cindrel'], []]);
  match.sides[1].board[0][0].life = 1;
  const { phases } = battle.resolveRound(match, [{ plays: [{ id: 'cindrel', lane: 0 }] }, {}]);
  assert.equal(phases[0].state.sides[1].board[0].length, 0);
  assert.equal(phases.find(phase => phase.name === 'clash').events.length, 0);
});

test('awakening adds +2/+2, costs one Awakening and triggers Kazrith’s faction buff', () => {
  const match = fixture([['kazrith'], ['cindrel'], []]);
  const { state } = battle.resolveRound(match, [{ wake: 'kazrith' }, {}]);
  const [queen] = state.sides[0].board[0];
  assert.equal(queen.buff, 2);
  assert.equal(queen.maxLife, cards.kazrith.life + 2);
  assert.equal(state.sides[0].board[1][0].buff, 1);
  assert.equal(state.sides[0].wakes, match.sides[0].wakes - 1);
  assert.throws(() => battle.resolveRound(state, [{ wake: 'kazrith' }, {}]));
});

test('the sixteen hand-tuned legends are at or above the stat budget of the generated set', () => {
  const hand = Object.keys(cards).slice(0, 16);
  for (const id of hand) {
    const card = cards[id];
    assert.ok(card.power * 1.4 + card.life >= Animyth.cardBudget(card.cost, card.rarity, card.ability) - 1e-9, id);
  }
});

test('bulwark reduces clash damage and Aegisaur survives a hit that would otherwise fell it', () => {
  const match = fixture([['aegisaur'], [], []], [['kazrith'], [], []]);
  const hit = battle.resolveRound(match, [{}, {}]).phases.find(phase => phase.name === 'clash').events[0];
  assert.equal(hit.damage[0], cards.kazrith.power - 2);
});

test('preview shows planned cards on the board without triggering abilities', () => {
  const match = fixture(undefined, [['askefroe'], [], []], [['cindrel', 'ombi'], []]);
  match.sides[0].energy = 2;
  const draft = battle.preview(match, 0, [{ id: 'cindrel', lane: 0 }]);
  assert.equal(draft.sides[0].energy, 1);
  assert.equal(draft.sides[1].board[0][0].life, cards.askefroe.life);
  assert.ok(draft.sides[0].board[0][0].planned);
  assert.ok(battle.canPlay(draft, 0, 'ombi', 0));
  assert.equal(match.sides[0].board[0].length, 0);
});

test('the bot spends its energy across several cards and never plays an illegal plan', () => {
  let state = battle.createMatch(0, { random: seeded(3) });
  let multi = false;
  while (state.outcome === null) {
    const plan = battle.chooseBot(state);
    multi ||= plan.plays.length > 1;
    state = battle.resolveRound(state, [battle.choosePlan(state, 0), plan], false).state;
  }
  assert.ok(multi);
  assert.equal(state.round, 6);
});

test('self-play: matches stay open, with the round-3 leader losing a real share of the time', () => {
  let comebacks = 0, decided = 0, firstWins = 0, total = 0;
  for (let index = 0; index < 300; index += 1) {
    let state = battle.createMatch(index, { random: seeded(index * 13 + 1), deck: keepers[(index + 2) % 5].deck });
    let leader = 0;
    while (state.outcome === null) {
      state = battle.resolveRound(state, [battle.choosePlan(state, 0), battle.choosePlan(state, 1)], false).state;
      if (state.history.length === 3) leader = Math.sign(state.sides[0].points - state.sides[1].points);
    }
    total += 1;
    if (state.outcome === (state.firstPriority === 0 ? 1 : -1)) firstWins += 1;
    if (leader !== 0 && state.outcome !== 0) {
      decided += 1;
      if (leader !== state.outcome) comebacks += 1;
    }
  }
  console.log(`self-play: comeback rate ${(comebacks / decided * 100).toFixed(1)}% · first-priority win rate ${(firstWins / total * 100).toFixed(1)}%`);
  assert.ok(comebacks / decided > 0.15, 'the round-3 leader should not be safe');
});

test('lesson: one lane, three rounds, and the Keeper never scores whatever the player does', () => {
  const { starterDeck } = globalThis.Animyth;
  for (let index = 0; index < 400; index += 1) {
    const random = seeded(index * 7 + 5);
    let state = battle.createMatch(0, { random, lesson: true, order: [...starterDeck].sort((a, b) => cards[a].cost - cards[b].cost) });
    assert.equal(battle.canPlay(state, 0, state.sides[0].hand.find(id => cards[id].cost <= 2), 0), false);
    while (state.outcome === null) {
      // A careless player: random legal plays, sometimes none at all.
      const plays = [];
      let draft = state;
      for (const id of [...state.sides[0].hand]) {
        if (random() < .45 || !battle.canPlay(draft, 0, id, 1)) continue;
        plays.push({ id, lane: 1 });
        draft = battle.preview(state, 0, plays);
      }
      const plan = { plays, wake: null };
      state = battle.resolveRound(state, [plan, battle.chooseBot(state, plan)], false).state;
      assert.equal(state.sides[1].points, 0);
    }
    assert.equal(state.history.length, 3);
    assert.ok(state.outcome >= 0);
    if (state.history[0].scored[0]) assert.equal(state.outcome, 1);
  }
});

test('campaign stages: closed lanes, shorter matches and a Warden on the field', () => {
  const two = battle.createMatch(0, { stage: { lanes: [0, 1], rounds: 4, wakes: 0, traits: false } });
  assert.deepEqual(two.openLanes, [0, 1]);
  assert.equal(two.rounds, 4);
  const boss = battle.createMatch(0, { boss: 'kazrith', pace: 1 });
  const warden = boss.sides[1].board[1].find(unit => unit?.boss);
  assert.ok(warden, 'the Warden starts on the middle lane');
  assert.ok(warden.base <= 3);
  assert.equal(boss.pace, 1);
});

test('the Rootway grows every legend that lives through a round', () => {
  const pass = match => battle.resolveRound(match, [{ plays: [], wake: null }, { plays: [], wake: null }]).state;
  const grove = battle.createMatch(0, { boss: 'cindervale', place: 'grove', random: seeded(), traits: ['highground', 'highground', 'highground'] });
  const before = grove.sides[1].board.flat()[0];
  const after = pass(grove).sides[1].board.flat()[0];
  assert.equal(after.maxLife, before.maxLife + 1); assert.equal(after.life, before.life + 1);
  const plain = battle.createMatch(0, { boss: 'cindervale', random: seeded(), traits: ['highground', 'highground', 'highground'] });
  assert.equal(pass(plain).sides[1].board.flat()[0].maxLife, plain.sides[1].board.flat()[0].maxLife, 'no growth elsewhere');
  assert.equal(battle.createMatch(0, { lesson: true, place: 'grove' }).place, null, 'the first lesson has no place rule');
});

test('each Warden bends one rule', () => {
  const start = rule => battle.createMatch(0, { boss: { id: 'cindervale', rule }, random: seeded(), traits: ['highground', 'highground', 'highground'] });
  const warden = match => match.sides[1].board.flat().find(unit => unit.boss);
  const pass = match => battle.resolveRound(match, [{ plays: [], wake: null }, { plays: [], wake: null }]).state;

  const regrow = start('regrow');
  warden(regrow).life -= 3;
  const hurt = warden(regrow).life;
  assert.equal(warden(pass(regrow)).life, hurt + 2, 'Grove: the Warden regrows 2 Health each round');

  const gate = start('gate');
  assert.equal(battle.laneValue(gate, 1) - battle.laneValue(gate, 0), 2, 'Bastion: the guarded lane is worth 2 more');

  const noon = pass(start('noon'));
  assert.equal(noon.sides[1].energy, noon.sides[0].energy + 1, 'Lumen: the Warden side has 1 extra energy');

  const tide = start('tide');
  const before = warden(tide).buff;
  assert.equal(warden(pass(tide)).buff, before + 1, 'Tide: the Warden gains 1 Power each round');

  const shadow = start('shadow');
  warden(shadow).life = 0;
  const back = pass(shadow);
  assert.ok(warden(back), 'Veil: the Warden returns once');
  assert.equal(warden(back).life, Math.ceil(warden(back).maxLife / 2));
  warden(back).life = 0;
  assert.equal(warden(pass(back)), undefined, 'and only once');
});

test('the campaign has seven steps in each of six realms and every battle can start', () => {
  globalThis.localStorage = { getItem: () => null, setItem() {} };
  require('./campaign.js');
  const { campaign } = Animyth;
  assert.deepEqual(campaign.order, ['ember', 'grove', 'bastion', 'lumen', 'veil', 'tide']);
  for (const realm of campaign.order) {
    const path = campaign.paths[realm];
    assert.equal(path.length, 7);
    assert.equal(path.at(-1).kind, 'warden');
    assert.equal(cards[campaign.wardens[realm]].faction, realm);
    for (const node of path.filter(step => step.match)) {
      const options = node.match();
      if (options.foe) {
        assert.equal(options.foe.length, 12, `${realm} ${node.name} has a full deck`);
        assert.ok(options.foe.every(id => playable.includes(id)));
      }
      assert.equal(battle.createMatch(0, { ...options, random: seeded() }).round, 1);
    }
  }
});

test("an Awakener's gifts shape the match without lessons getting any", () => {
  const { gifts, giftSlots } = Animyth;
  assert.deepEqual(giftSlots.map(([slot]) => slot), ['dawn', 'heart', 'dusk']);
  for (const [slot] of giftSlots) assert.equal(Object.keys(gifts[slot]).length, 5);

  const plain = battle.createMatch(0, { random: seeded() });
  const opened = battle.createMatch(0, { random: seeded(), gifts: [['kindle', 'scout', 'caller'], []] });
  assert.equal(opened.sides[0].energy, plain.sides[0].energy + 1);
  assert.equal(opened.sides[0].hand.length, 5);
  assert.equal(opened.sides[0].wakes, plain.sides[0].wakes + 1);
  assert.equal(opened.sides[1].hand.length, 4);
  assert.deepEqual(battle.createMatch(0, { random: seeded(), lesson: true, gifts: [['scout'], []] }).sides[0].gifts, []);

  // Warded and Bold mark only the first legend; Kin adds Health to its own realm and Power to the first of them.
  // Steadfast is for legends that cost 3 or more, so it stays out of this one.
  const match = battle.createMatch(0, { random: seeded(), gifts: [['warded', 'kin', 'steadfast', 'bold'], []], realms: ['ember', null] });
  const side = match.sides[0];
  const [first, second] = Object.keys(cards).filter(id => cards[id].faction === 'ember' && cards[id].cost === 1);
  side.hand = [first, second]; side.energy = 7;
  const played = battle.resolveRound(match, [{ plays: [{ id: first, lane: 0 }, { id: second, lane: 0 }] }, {}]).state.sides[0].board[0];
  assert.equal(played[0].maxLife, cards[first].life + 1 + 1 + 1);
  assert.equal(played[0].bold, 2);
  assert.equal(played[1].maxLife, cards[second].life + 1);
  assert.equal(played[1].bold, undefined);
  const big = Object.keys(cards).find(id => cards[id].cost >= 3 && cards[id].faction !== 'ember' && !cards[id].ability);
  const lone = battle.createMatch(0, { random: seeded(), gifts: [['steadfast'], []] });
  lone.sides[0].hand = [big, first]; lone.sides[0].energy = 7;
  const stood = battle.resolveRound(lone, [{ plays: [{ id: big, lane: 0 }, { id: first, lane: 2 }] }, {}]).state.sides[0].board;
  assert.equal(stood[0][0].maxLife, cards[big].life + 1);
  assert.equal(stood[2][0].maxLife, cards[first].life);
});

test('dusk gifts wait for the last round', () => {
  const weak = Object.keys(cards).find(id => cards[id].power === 2 && !cards[id].ability);
  const build = gifts => {
    const match = fixture([[], [weak], []], [[], [weak], []]);
    match.sides[0].gifts = gifts;
    return match;
  };
  // Final Push adds 2 to a lane you hold, and Crowned makes the middle lane worth 2 more: only in the last round.
  const early = battle.resolveRound(build(['tiebreaker', 'crowned']), [{}, {}]).state;
  assert.equal(early.history[0].lanes[1].winner, 0);
  const late = build(['tiebreaker', 'crowned']);
  late.round = late.rounds;
  const done = battle.resolveRound(late, [{}, {}]).state;
  assert.equal(done.history.at(-1).lanes[1].winner, 1);
  assert.equal(done.history.at(-1).scored[0], battle.laneValue(late, 1) + 2);

  const stand = build(['stand', 'vanguard']);
  assert.equal(battle.lanePower(battle.refresh(stand), 0, 1), cards[weak].power);
  stand.round = 3;
  assert.equal(battle.lanePower(battle.refresh(stand), 0, 1), cards[weak].power + 1);
  stand.round = stand.rounds;
  assert.equal(battle.lanePower(battle.refresh(stand), 0, 1), cards[weak].power + 2);
});

test('every realm bends one rule in its own arena', () => {
  const { placeRules } = Animyth;
  assert.deepEqual(Object.keys(placeRules).sort(), ['bastion', 'grove', 'lumen', 'tide', 'veil']);
  const strong = Object.keys(cards).find(id => cards[id].power === 3 && cards[id].life >= 3 && !cards[id].ability);
  const weak = Object.keys(cards).find(id => cards[id].power === 2 && cards[id].life >= 3 && !cards[id].ability && id !== strong);
  const at = (place, player, bot) => Object.assign(fixture(player, bot), { place });

  // The High Wall: the front legend takes 1 less damage.
  const wall = battle.resolveRound(at('bastion', [[strong], [], []], [[weak], [], []]), [{}, {}]).state;
  assert.equal(wall.history[0].events.find(event => event.type === 'hit').damage[0], cards[weak].power - 1);

  // The Sun Stair: lanes are worth 1 more in the last round only.
  const stair = at('lumen', [[], [], []], [[], [], []]);
  assert.equal(battle.laneValue(stair, 0, 1), battle.laneValue(fixture(), 0, 1));
  assert.equal(battle.laneValue(stair, 0, stair.rounds), battle.laneValue(fixture(), 0, stair.rounds) + 1);

  // The Moon Court: the legend behind has 1 more Power.
  const court = battle.refresh(at('veil', [[weak, strong], [], []], [[], [], []]));
  assert.equal(battle.lanePower(court, 0, 0), cards[weak].power + cards[strong].power + 1);

  // The Reef Gate: the tide swaps front and back, one lane a round, west to east.
  const reef = battle.resolveRound(at('tide', [[weak, strong], [weak, strong], []], [[], [], []]), [{}, {}]).state;
  assert.deepEqual(reef.sides[0].board[0].map(unit => unit.id), [strong, weak]);
  assert.deepEqual(reef.sides[0].board[1].map(unit => unit.id), [weak, strong]);
  assert.equal(reef.washed, 0);
});

test('no gift is worth much more than another', () => {
  // 90 simulated matches a gift is a coarse measure, so the bar is wide; tools/gift-sim.cjs with 1500 gives the fine one.
  process.argv[2] = '90';
  const { rows, callRows } = require('./tools/gift-sim.cjs');
  const edges = rows.map(row => row[2]);
  assert.equal(rows.length, 15);
  assert.ok(Math.min(...edges) > 0, 'every gift does something: ' + JSON.stringify(rows));
  assert.ok(Math.max(...edges) - Math.min(...edges) < 30, 'spread too wide: ' + JSON.stringify(rows));  const callEdges = callRows.map(row => row[2]);
  assert.equal(callRows.length, 5);
  assert.ok(Math.min(...callEdges) > 0, 'every Call does something: ' + JSON.stringify(callRows));
  assert.ok(Math.max(...callEdges) - Math.min(...callEdges) < 30, 'Calls too far apart: ' + JSON.stringify(callRows));
});

// The Awakener's Call: one a match, laid on a bridge with the cards, landing before the legends fight.
function calling(call, player, bot, round = 2) {
  const match = fixture(player, bot);
  match.round = round;
  match.sides[0].call = call; match.sides[0].called = false;
  return match;
}
const callOn = (match, lane = 0) => battle.resolveRound(match, [{ plays: [], wake: null, call: lane }, { plays: [], wake: null }]);

test('Guard: legends on the bridge cannot fall this round', () => {
  const plain = battle.resolveRound(calling('guard', [['ombi'], [], []], [['mossum'], [], []]), [{ plays: [] }, { plays: [] }]).state;
  assert.equal(plain.sides[0].board[0].length, 0, 'without the Call the legend falls');
  const { state, phases } = callOn(calling('guard', [['ombi'], [], []], [['mossum'], [], []]));
  assert.equal(state.sides[0].board[0][0].life, 1);
  assert.equal(state.sides[0].board[0][0].guarded, undefined, 'the guard lasts one round');
  assert.equal(state.sides[0].called, true);
  const call = phases.find(phase => phase.name === 'call');
  assert.deepEqual(call.events.map(event => [event.type, event.kind, event.side, event.lane]), [['call', 'guard', 0, 0]]);
  assert.deepEqual(phases.find(phase => phase.name === 'clash').events[0].guarded, [true, false]);
});

test('Twin Strike: the front legend strikes twice and the rest carries through', () => {
  const { state, phases } = callOn(calling('twin', [['mossum'], [], []], [['skifer', 'ombi'], [], []]));
  assert.equal(state.sides[1].board[0].length, 0, 'both legends on the bridge fall');
  assert.equal(state.sides[0].board[0][0].slow, 0);
  assert.deepEqual(phases.find(phase => phase.name === 'clash').events[0].twin, [true, false]);
  const rear = phases.find(phase => phase.name === 'clash').events[0].carry[0];
  assert.equal(rear.id,'ombi');
  assert.equal(rear.fallen,true);
  assert.ok(rear.damage > 0);
  const plain = battle.resolveRound(calling('twin', [['mossum'], [], []], [['skifer', 'ombi'], [], []]), [{ plays: [] }, { plays: [] }]).state;
  assert.equal(plain.sides[1].board[0].length, 2);
});

test('Restore: legends on the bridge gain 1 Health and are healed to full', () => {
  const match = calling('restore', [['skifer', 'ombi'], [], []], [[], [], []]);
  match.sides[0].board[0][0].life = 1;
  const { state } = callOn(match);
  assert.deepEqual(state.sides[0].board[0].map(unit => [unit.life, unit.maxLife]), [cards.skifer.life + 1, cards.ombi.life + 1].map(life => [life, life]));
});

test('Gale: the enemy front legend has 3 less Power for one round', () => {
  const { state } = callOn(calling('gale', [['ombi'], [], []], [['askefroe'], [], []]));
  assert.equal(state.sides[0].board[0][0].life, 2, 'a legend with 1 Power does no harm in a gale');
  assert.equal(state.sides[1].board[0][0]?.slow ?? 0, 0);
});

test('a Call comes once a match, from round 2, and never in a lesson', () => {
  assert.equal(battle.canCall(calling('guard', [[], [], []], [[], [], []], 1), 0, 0), false);
  assert.throws(() => callOn(calling('guard', [[], [], []], [[], [], []], 1)));
  const { state } = callOn(calling('guard', [['ombi'], [], []], [[], [], []]));
  assert.equal(battle.canCall(state, 0, 1), false);
  assert.throws(() => callOn(state, 1));
  assert.equal(battle.canCall(calling('guard', [[], [], []], [[], [], []]), 1, 0), false, 'the other side has no Call');
  assert.equal(battle.createMatch(0, { random: seeded(), calls: ['guard', null] }).sides[0].call, 'guard');
  assert.equal(battle.createMatch(0, { random: seeded(), lesson: true, calls: ['guard', null] }).sides[0].call, null);
  assert.equal(battle.createMatch(0, { random: seeded(), calls: ['nothing', null] }).sides[0].call, null);
});

test('the computer uses its Call, on a bridge where it has a legend to gain from it', () => {
  let used = 0;
  for (let index = 0; index < 12; index += 1) {
    let match = battle.createMatch(index, { random: seeded(40 + index), deck: starterDeck, foe: starterDeck, calls: ['guard', 'twin'] });
    for (let guard = 0; match.outcome === null && guard < 12; guard += 1) {
      const plans = [battle.choosePlan(match, 0), battle.choosePlan(match, 1)];
      plans.forEach((plan, side) => { if (plan.call != null) { used += 1; assert.ok(battle.canCall(match, side, plan.call)); } });
      match = battle.resolveRound(match, plans, false).state;
    }
    assert.ok(match.sides.every(side => side.called === true || side.called === false));
  }
  assert.ok(used >= 12, 'used ' + used + ' Calls in 12 matches');
});

// Rules that must never read as cheating to a child.
test('Last Light passes on its power however the legend falls, also to an ability', () => {
  const keeper = Object.keys(cards).find(id => cards[id].ability?.id === 'lastlight');
  const striker = Object.keys(cards).find(id => cards[id].ability?.id === 'strike');
  const match = fixture([[], [], []], [[keeper, 'mossum'], [], []], [[striker], []]);
  match.sides[1].board[0][0].life = 1;
  const { state, phases } = battle.resolveRound(match, [{ plays: [{ id: striker, lane: 0 }] }, { plays: [] }]);
  const reveal = phases.find(phase => phase.name === 'reveal');
  assert.ok(reveal.events.some(event => event.kind === 'lastlight' && event.target === 'mossum'), 'the legacy fires in the reveal');
  const heir = state.sides[1].board.flat().find(unit => unit.id === 'mossum');
  if (heir) assert.ok(heir.buff >= cards[keeper].ability.n);
});

test('Wave never pushes an enemy into a lane where nobody of yours waits for it', () => {
  const alone = fixture([[], [], []], [[], ['mossum'], []], [['bulo'], []]);
  const lonely = battle.resolveRound(alone, [{ plays: [{ id: 'bulo', lane: 1 }] }, { plays: [] }]).state;
  assert.ok(lonely.sides[1].board[1].some(unit => unit.id === 'mossum') || !lonely.sides[1].board.flat().some(unit => unit.id === 'mossum'), 'the enemy stays in its lane');
  assert.equal(battle.waveDestination([[], ['mossum'], []], 1, [[], ['bulo'], []]), undefined);
  assert.equal(battle.waveDestination([[], ['mossum'], []], 1, [[], ['bulo'], ['ombi']]), 2);
  assert.equal(battle.waveDestination([[], ['mossum'], []], 1, [['ombi'], ['bulo'], ['ombi']]), 0);
});

test('the computer\'s look-ahead stops before the next round, so it never sees a lane trait early', () => {
  const match = battle.createMatch(0, { random: seeded(3), traits: ['highground', 'crown', 'lonewolf'] });
  const ahead = battle.resolveRound(match, [{ plays: [] }, { plays: [] }], false, false).state;
  assert.equal(ahead.round, 1);
  assert.equal(battle.traitActive(ahead, 1), null, 'the trait shown in round 2 is still hidden');
  const played = battle.resolveRound(match, [{ plays: [] }, { plays: [] }], false).state;
  assert.equal(played.round, 2);
});

test('the computer\'s coin toss is fixed by the match seed', () => {
  const a = battle.createMatch(4, { random: seeded(11) }), b = battle.createMatch(4, { random: seeded(11) });
  assert.equal(a.toss, b.toss);
  assert.ok(Number.isInteger(a.toss));
});

test('round 5 deals two cards, the other rounds one', () => {
  let state = battle.createMatch(0, { random: seeded() });
  const sizes = [];
  for (let round = 1; round < 6; round++) {
    const before = state.sides[0].hand.length;
    state = battle.resolveRound(state, [{}, {}]).state;
    sizes.push(state.sides[0].hand.length - before);
  }
  // Entering rounds 2, 3, 4, 5 and 6.
  assert.deepEqual(sizes, [1, 1, 1, 2, 1]);
});

test('Tidal Crash hits the front and the back of its lane', () => {
  const match = fixture([[], [], []], [['kazrith', 'aegisaur'], ['murkit'], []], [['leviarch'], []]);
  const { state } = battle.resolveRound(match, [{ plays: [{ id: 'leviarch', lane: 0 }] }, {}], false);
  const foes = state.sides[1].board[0];
  assert.equal(cards.leviarch.ability.id, 'crash');
  // Kazrith also takes the clash; Aegisaur stands behind and takes only the wave.
  assert.equal(foes.find(unit => unit.id === 'aegisaur').life, cards.aegisaur.life - cards.leviarch.ability.n);
  assert.equal(state.sides[1].board[1][0].life, cards.murkit.life);
});

test('the moon queen returns once, at half Health, the round after she falls', () => {
  const match = fixture([['lunessa'], [], []], [['kazrith'], [], []]);
  match.sides[0].board[0][0].life = 1;
  let { state } = battle.resolveRound(match, [{}, {}]);
  const back = state.sides[0].board[0].find(unit => unit.id === 'lunessa');
  assert.ok(back, 'she is back on her bridge');
  assert.equal(back.life, Math.ceil(cards.lunessa.life / 2));
  assert.equal(back.shade, true);
  back.life = 1;
  ({ state } = battle.resolveRound(state, [{}, {}]));
  assert.equal(state.sides[0].board.flat().some(unit => unit.id === 'lunessa'), false, 'the second fall is final');
});

test('Kindred Ground counts kin anywhere on your side, and Clear Spring heals 2', () => {
  const kin = battle.createMatch(0, { random: seeded(), traits: ['kinship', 'spring', 'crown'] });
  kin.traits = kin.traits.map(trait => ({ ...trait, round: 1 }));
  const unit = id => ({ id, base: cards[id].power, life: cards[id].life, maxLife: cards[id].life, buff: 0, slow: 0, rod: 0, awake: false });
  kin.sides[0].board = [[unit('cindrel')], [unit('kazrith')], []];
  kin.sides[1].board = [[], [], []];
  battle.refresh(kin);
  assert.equal(kin.sides[0].board[0][0].terrain, 1, 'an Ember ally in another lane is kin');
  kin.sides[0].board[1][0].life -= 2;
  const { state } = battle.resolveRound(kin, [{}, {}]);
  assert.equal(state.sides[0].board[1][0].life, cards.kazrith.life, 'the spring gave back 2');
});

// ---- Co-op against a Warden: the rules live in tools/rival-coop.mjs, on top of the engine ----
test('a side may be told which bridges it plays on (co-op only; off by default)', () => {
  const state = battle.createMatch(0, { deck: starterDeck, random: seeded(3), gifts: [[], []] });
  const id = state.sides[0].hand.find(card => cards[card].cost <= state.sides[0].energy);
  assert.equal(state.sides[0].lanes, undefined);
  for (const lane of [0, 1, 2]) assert.equal(battle.canPlay(state, 0, id, lane), true);
  state.sides[0].lanes = [0, 1];
  assert.equal(battle.canPlay(state, 0, id, 2), false);
  assert.equal(battle.canPlay(state, 0, id, 0), true);
  assert.throws(() => battle.resolveRound(state, [{ plays: [{ id, lane: 2 }], wake: null }, {}]));
  const foe = state.sides[1].hand.find(card => cards[card].cost <= state.sides[1].energy);
  assert.equal(battle.canPlay(state, 1, foe, 2), true, 'the other side is not held to it');
});

test('co-op rules: two hands on one side, a shared draw, one Awakening each, and the same match from the same seed', async () => {
  const { coopRules, WARDENS, HOME, WARDEN_ENERGY } = await import('./tools/rival-coop.mjs');
  const rules = coopRules({ battle, cards, playable, factions });
  const other = playable.filter(id => !starterDeck.includes(id) && cards[id].rarity !== 'legendary').slice(0, 12);
  const play = (seed, realm) => {
    let { state, coop } = rules.create({ decks: [starterDeck, other], realm, random: seeded(seed), index: seed });
    const log = [];
    assert.equal(state.sides[1].board[1][0].id, WARDENS[realm].boss);
    assert.equal(state.sides[0].energy, battle.energyByRound[0] * 2, 'the team side carries both players\' energy');
    assert.equal(state.sides[1].energy >= Math.round(battle.energyByRound[0] * WARDEN_ENERGY), true);
    assert.deepEqual(coop.wakes, [1, 1]);
    while (state.outcome === null) {
      const before = JSON.stringify([state, coop]);
      const views = [0, 1].map(who => rules.own(state, coop, who));
      for (const who of [0, 1]) {
        assert.deepEqual(views[who].sides[0].hand, coop.hands[who]);
        // The round's full energy for each; energy a legend kindles for next round is shared, like a draw.
        assert.equal(views[who].sides[0].energy, coop.energy);
        assert.ok(coop.energy >= battle.energyByRound[state.round - 1] && state.sides[0].energy === coop.energy * 2);
        assert.ok(coop.hands[who].every(id => (who ? !starterDeck.includes(id) : starterDeck.includes(id))), 'a hand holds only its owner\'s cards');
      }
      assert.deepEqual([...state.sides[0].hand].sort(), [...coop.hands[0], ...coop.hands[1]].sort());
      assert.equal(state.sides[0].deck.length, coop.tags.length);
      const plans = [0, 1].map(who => rules.choose(state, coop, who));
      for (const who of [0, 1]) {
        assert.equal(rules.allowed(state, coop, who, plans[who]), true);
        assert.ok(plans[who].plays.every(move => move.lane === HOME[who] || move.lane === 1));
        const theirs = coop.hands[1 - who][0];
        assert.equal(rules.allowed(state, coop, who, { plays: [{ id: theirs, lane: HOME[who] }], wake: null }), false, 'not my friend\'s card');
      }
      const hands = coop.hands.map(hand => hand.length), round = rules.resolve(state, coop, plans);
      assert.equal(JSON.stringify([state, coop]), before, 'nothing given to the rules is changed');
      // A draw is shared: both players draw the same number, while they have cards left.
      for (const who of [0, 1]) assert.equal(round.coop.hands[who].length, hands[who] - round.played[who].length + round.drew[who]);
      if (round.coop.tags.includes(0) && round.coop.tags.includes(1)) assert.equal(round.drew[0], round.drew[1]);
      assert.ok(round.coop.wakes.every((left, who) => left === coop.wakes[who] - Number(round.waker === who)));
      assert.ok(round.state.sides[0].board[HOME[0]].every(unit => unit.owner !== 1) && round.state.sides[0].board[HOME[1]].every(unit => unit.owner !== 0));
      log.push(JSON.stringify([round.team, round.foe, round.state.sides.map(side => side.points)]));
      state = round.state; coop = round.coop;
    }
    return log.join('|') + state.outcome;
  };
  for (const realm of Object.keys(WARDENS)) assert.equal(play(11, realm), play(11, realm), `${realm}: the same seed makes the same match`);
  assert.notEqual(play(11, 'tide'), play(12, 'tide'));
  // No legend stands in both decks: the guest's twin is swapped for another of about the same cost.
  const twin = rules.withoutTwins(starterDeck, [...starterDeck.slice(0, 3), ...other.slice(0, 9)], []);
  assert.equal(new Set([...starterDeck, ...twin.deck]).size, 24);
  assert.equal(twin.lent.length, 3);
  for (const swap of twin.lent) assert.ok(Math.abs(cards[swap.to].cost - cards[swap.from].cost) <= 2, `${swap.from} → ${swap.to}`);
  const mirror = rules.create({ decks: [starterDeck, starterDeck], realm: 'ember', random: seeded(5) });
  assert.equal(new Set([...mirror.state.sides[0].hand, ...mirror.state.sides[0].deck]).size, 24, 'two friends with the same deck can still play');
  assert.equal(mirror.coop.lent.length, 12);
});

test('round stakes count only open bridges, including High Noon and active lane rules', () => {
  const match = fixture();
  match.rounds = match.round = 4;
  match.openLanes = [0, 1];
  match.place = 'ember';
  assert.deepEqual(battle.roundStakes(match), { worth: 2, ceiling: 4 });
  match.place = 'lumen';
  assert.deepEqual(battle.roundStakes(match), { worth: 3, ceiling: 6 });
  match.traits[1] = { id: 'crown', round: 4 };
  assert.deepEqual(battle.roundStakes(match), { worth: '3–4', ceiling: 7 });
});

test('round stakes include Crowned on open lanes and a single Crest before and after the call', () => {
  const match = fixture();
  match.round = match.rounds = 4;
  match.openLanes = [0, 1];
  match.place = 'bastion';
  Object.assign(match.sides[0], { gifts: ['crowned'], call: 'crest' });
  assert.equal(battle.roundStakes(match).ceiling, 8);
  Object.assign(match.sides[0], { called: true, crest: 0 });
  assert.equal(battle.roundStakes(match).ceiling, 8);
  match.openLanes = [1];
  assert.equal(battle.roundStakes(match).ceiling, 4);
});
