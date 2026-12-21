// The campaign: one path of seven steps through each of the six realms. Each battle opens one more rule, a rival
// returns in every realm, and the realm's Warden waits at the end. Waking a Warden heals the realm on the globe.
(() => {
  const { cards, factions } = Animyth;
  // Kes and saved campaign opponents keep their original, ordered pool.
  const playable = Animyth.playable.filter(id => cards[id].wave === 1);
  const KEY = 'animyth.campaign.v1';
  const store = {
    get() { try { return JSON.parse((globalThis.Animyth?.portal?.storage ?? globalThis.localStorage).getItem(KEY)) ?? {}; } catch { return {}; } },
    set(value) { try { (globalThis.Animyth?.portal?.storage ?? globalThis.localStorage).setItem(KEY, JSON.stringify(value)); } catch {} },
  };
  const cycle = Object.keys(factions).filter(id => factions[id].beats);
  // Realms are travelled in the order of the element ring, starting from Ember.
  const order = cycle.map((_, index) => { let id = 'ember'; for (let step = 0; step < index; step += 1) id = factions[id].beats; return id; });
  const companion = () => Animyth.intro?.companion?.() ?? 'ombi';
  // The rival woke the legend whose element beats the player's companion.
  const rivalPal = () => {
    const mine = cards[companion()].faction;
    const theirs = cycle.find(id => factions[id].beats === mine);
    return { ember: 'ombi', tide: 'rillik', grove: 'mossum', veil: 'murkit', bastion: 'pebblo', lumen: 'glimmo' }[theirs] ?? 'rillik';
  };
  const wardens = { ember: 'kazrith', grove: 'cindervale', bastion: 'aegisaur', lumen: 'prismane', veil: 'lunessa', tide: 'bulo' };
  const bosses = Object.values(wardens);
  const ofRealm = realm => playable.filter(id => cards[id].faction === realm);
  const cheapFirst = (a, b) => cards[a].cost - cards[b].cost;
  // Kes travels with small legends at first and gathers one from each realm she has crossed.
  const rivalDeck = (crossed = 0) => {
    const pal = rivalPal(), kin = ofRealm(cards[pal].faction).filter(id => id !== pal);
    const deck = [pal, ...kin].filter(id => !bosses.includes(id) && id !== companion() && cards[id].cost <= 4).slice(0, 12);
    // Exchange one slot per crossing, never the companion or a previous travelling friend.
    const visitors = ['forgepup', 'fernwick', 'gatelin', 'prismew', 'lullamoth'];
    const reserved = new Set([0]);
    for (const guest of visitors.slice(0, crossed)) {
      const realm = cards[guest].faction;
      const candidates = [...new Set([guest, ...ofRealm(realm)])].filter(id => !deck.includes(id) && !kin.slice(0,11).includes(id) && !bosses.includes(id) && id !== companion());
      const options = candidates.flatMap(id => deck.map((old, i) => {
        const a = cards[id], b = cards[old];
        if (reserved.has(i) || a.cost !== b.cost) return null;
        return { i, id, rank: (id === guest ? 0 : 10) + Math.abs(a.power - b.power) + Math.abs(a.life - b.life) };
      }).filter(Boolean));
      const swap = options.sort((a,b) => a.rank - b.rank)[0];
      if (swap) { deck[swap.i] = swap.id; reserved.add(swap.i); }
    }
    return deck;
  };
  // Hollowed legends of a realm: its own five and the neighbours that stand beside them.
  const realmDeck = realm => {
    const own = ofRealm(realm).filter(id => id !== wardens[realm]);
    const next = ofRealm(factions[realm].beats).filter(id => !bosses.includes(id)).sort(cheapFirst);
    const rest = playable.filter(id => !own.includes(id) && !next.includes(id) && !bosses.includes(id)).sort(cheapFirst);
    return [...own, ...next, ...rest].slice(0, 12);
  };
  const rival = { name: 'Kes', art: 'voices/kes.webp' };

  const ember = [
    { kind: 'battle', name: 'First Spark', teach: 'Place a legend on the bridge.', match: () => ({ lesson: true }) },
    { kind: 'battle', name: 'The Two Gates', teach: 'Two lanes now. Win a lane to score its points.',
      match: () => ({ stage: { lanes: [0, 1], rounds: 4, wakes: 0, traits: false }, gentle: true, foeName: 'Hollowed legends' }) },
    { kind: 'story', name: 'What the Ash Remembers', art: 'story/ember.webp',
      lines: ["The smoke goes sideways. The sky has sunk right down to the chimneys.", "Furnax crossed to fetch a coal for Kazrith. His hammer stayed with the pup.", "One breath from the mountain could lift the sky. But its fire is low."] },
    { kind: 'rival', name: 'Kes', teach: 'All three lanes. Their element beats yours: put a different legend in front of it.',
      match: () => ({ stage: { rounds: 5, wakes: 0, traits: false }, gentle: true, foe: rivalDeck(), foeName: 'Kes' }) },
    { kind: 'battle', name: 'Embers Awake', teach: 'Awaken a legend on the board: +2 Power and +2 Health.',
      match: () => ({ stage: { traits: false }, gentle: true, foeName: 'Hollowed legends' }) },
    { kind: 'battle', name: 'The Burning Road', teach: 'Each lane has a trait. Tap its name to read it.', gift: 'builder',
      match: () => ({ traits: ['ashfall', 'highground', 'smallfolk'], pace: 1, foeName: 'Hollowed legends' }) },
    { kind: 'warden', name: 'Kazrith', title: 'Warden of Ember', rule: 'Kazrith holds the bridge from the start. Its fire is low, but it has 3 extra Health.',
      match: () => ({ boss: 'kazrith', pace: 1, traits: ['ashfall', 'highground', 'smallfolk'], foeName: 'Kazrith, Warden of Ember' }) },
  ];

  // The other five realms share one shape. Every rule is open by now, so each step teaches a way to play, not a rule.
  const chapters = {
    grove: {
      traits: ['spring', 'kinship', 'giants'], rule: 'regrow', title: 'Warden of the Grove',
      ruleText: 'Cindervale regrows 2 Health at the start of every round. Hit it hard in one round, or win the other lanes.',
      steps: ['The Root Road', 'Lantern Branches', 'What the Roots Remember', 'Kes', 'The Old Crossing', 'Heart of the Grove'],
      tips: ['Ember beats Grove. Put an Ember legend in front.', 'A healing lane rewards tough legends. Look for Clear Spring.', 'Kes has crossed Ember too. She carries its legends now.', 'Two legends of one element stand stronger on Kindred Ground.', 'Save an Awakening for the last round. It is worth three points a lane.'],
      story: ["A letter from Ember. A little house where the address should be.", "Cindervale traced the roof with a wing. “There was a word for this.”", "Heartwood’s rings have a gap. The very year I met Oldbough is gone."],
      hollow: ["I took a word. Why did the lights go out?"],
    },
    bastion: {
      traits: ['highground', 'crown', 'lonewolf'], rule: 'gate', title: 'Warden of the Bastion',
      ruleText: 'While Aegisaur stands, the lane it guards is worth 2 extra points. Break the gate or outscore it elsewhere.',
      steps: ['The Lower Wall', 'Snowbound Stairs', 'What the Stones Remember', 'Kes', 'The Long Rampart', 'The Gate That Wouldn’t Close'],
      tips: ['Grove beats Bastion. Bring your Grove legends forward.', 'On High Ground the front legend hits harder. Choose who leads.', 'Kes brought a new friend. Do not leave a lane empty.', 'A legend alone has +2 Power on Lone Watch. Sometimes one is enough.', 'Tough walls fall to many small hits. Keep attacking the same lane.'],
      story: ["Three soft knocks. A pause. Aegisaur let the stranger in.", "When the stranger left, the Great Gate stayed open. So did the wind.", "I still know how to open it. What did I do next?"],
      hollow: ["I took the way to close it. I was afraid of being left outside."],
    },
    lumen: {
      traits: ['echo', 'crown', 'smallfolk'], rule: 'noon', title: 'Warden of Lumen',
      ruleText: 'At noon the light is on its side: Prismane’s side has 1 extra energy every round. Make every card count.',
      steps: ['The Pale Dunes', 'Singing Crystals', 'What the Light Remembers', 'Kes', 'The Glass Road', 'Noon'],
      tips: ['Bastion beats Lumen. Walls stand well against light.', 'Awakened legends shine in Echo Hall: +2 Power more.', 'Something is wrong with Kes’s companion. Watch it.', 'Crown Stone is worth an extra point. Fight for that lane.', 'They will have more energy than you. Trade cheap cards for their big ones.'],
      story: ["The Hollow took one colour. Then another. Prismane never moved.", "A small ear flicks beneath the grey mane. A kitten is hiding there.", "If I ran, it would see her stripes."],
      hollow: ["I wanted a colour of my own. I never thought to ask."],
    },
    veil: {
      traits: ['lonewolf', 'echo', 'ashfall'], rule: 'shadow', title: 'Warden of the Veil',
      ruleText: 'The first time Lunessa falls, it was only her shadow. If another round remains, she returns at half Health.',
      steps: ['The Mist Road', 'Lake of Buttons', 'What the Mist Remembers', 'Help Kes', 'The Night Court', 'Moonrise'],
      tips: ['Lumen beats Veil. Light finds what hides.', 'A legend alone has +2 Power on Lone Watch. Veil legends like to be alone.', 'Win on points to clear the mist. Your friend is here even without a card.', 'In Ashfall every hit hurts 1 more. Strike first.', 'Her shadow can return. Keep a strong card in reserve.'],
      story: ["Lunessa counted every sleeper round the lake. Then the mist spoke.", "“Do I count?” She paused, just for a breath. I took her number.", "One … one … Why can’t I get past one?"],
      hollow: ["I took the answers too. Even the little one’s. I’m sorry."],
    },
    tide: {
      traits: ['spring', 'smallfolk', 'crown'], rule: 'tide', title: 'Warden of the Tide', late: 1.5,
      ruleText: 'The tide is rising: Bulo gains 1 Power at the start of every round. Try taking both side lanes.',
      steps: ['The Lantern Boats', 'The Shallow Reef', 'What the Sea Remembers', 'Kes', 'The Hungry Whirlpool', 'High Tide'],
      tips: ['Veil beats Tide. Shadows slip under the water.', 'Small legends are strong in the Narrow Pass. Play wide.', 'One last race. She is as good as you now.', 'Clear Spring heals 2 each round. Park your toughest legend there.', 'Guard the sides if the middle is too strong.'],
      story: ["High on his little island grew a single tree. One leaf for every place he remembered.", "Then the Hollow took the names of the streets. The letters washed off the signs.", "A wave rose so high that it hid the sky."],
      hollow: ["I left a way to knock. I didn’t think anyone would knock back."],
    },
  };
  const paths = { ember };
  for (const [realm, chapter] of Object.entries(chapters)) {
    const depth = order.indexOf(realm), boss = wardens[realm], hollowed = `Hollowed legends of ${factions[realm].name}`;
    const battle = (index, extra) => ({ kind: 'battle', name: chapter.steps[index], teach: chapter.tips[index === 0 ? 0 : index === 1 ? 1 : index - 1],
      match: () => ({ traits: chapter.traits, foe: realmDeck(realm), foeName: hollowed, ...extra }) });
    paths[realm] = [
      battle(0, { pace: 1, gentle: depth < 3 }),
      battle(1, { pace: depth < 3 ? 1 : 1.5 }),
      { kind: 'story', name: chapter.steps[2], art: `story/${realm}.webp`, lines: chapter.story },
      { kind: 'rival', name: chapter.steps[3], teach: chapter.tips[2],
        match: () => ({ traits: chapter.traits, pace: depth < 2 ? 1 : 1.5, foe: rivalDeck(depth), foeName: realm === 'veil' ? 'Kes’s hollowed companion' : 'Kes' }) },
      battle(4, { pace: 1.5 }),
      battle(5, { pace: chapter.late ?? (depth < 4 ? 1.5 : 2) }),
      { kind: 'warden', name: cards[boss].name, title: chapter.title, rule: chapter.ruleText,
        match: () => ({ boss: { id: boss, rule: chapter.rule }, pace: chapter.pace ?? 1, traits: chapter.traits, foe: realmDeck(realm), foeName: `${cards[boss].name}, ${chapter.title}` }) },
    ];
  }
  const ending = { kind: 'story', name: 'The Seventh Realm', art: 'story/ending.webp' };

  // The essential dialogue lives in the replayable scenes, outside the bark queue.
  const lines = {
    roundWon: ['Yes! That lane is ours.', 'Did you see that?', 'They are waking up. Keep going.', 'That one blinked. It is coming back.'],
    roundLost: ['I am still here.', 'Try the other lane.', 'We can take that back.', 'Breathe. Then the next card.'],
  };
  const pick = list => list[Math.floor(Math.random() * list.length)];
  const voice = step => chapters[step.realm]?.hollow ?? ['I took the forge fire. The sky came down.'];

  function progress() {
    const saved = store.get();
    // Players from before the campaign have already had their first battle.
    if (saved.ember === undefined && Animyth.collection?.read().matches > 0) saved.ember = 1;
    return { ...Object.fromEntries(order.map(id => [id, 0])), ...saved };
  }
  const realm = () => order.find(id => progress()[id] < paths[id].length) ?? null;
  function node() {
    const id = realm(), saved = progress();
    if (id) {
      const step = { ...paths[id][saved[id]], realm: id, index: saved[id], total: paths[id].length, chapter: order.indexOf(id) + 1 };
      return id === 'tide' && Animyth.tide?.enabled() ? Animyth.tide.scene(step,saved.tideRoute) : step;
    }
    return saved.ended ? null : { ...ending, realm: order.at(-1), index: 7, total: 7, chapter: order.length, ending: true };
  }
  // `step` is the step that was just played (from node()). Passing it keeps a first win from skipping a step.
  // Read an explicit zero for a fresh campaign before recordMatch makes the player a veteran.
  function begin() {
    const saved = store.get();
    if (saved.ember === undefined) store.set(progress());
  }
  function clear(step, finalState) {
    const saved = progress(), current = node();
    if (!current || !step || current.realm !== step.realm || current.index !== step.index) return null;
    if (step.ending) {
      saved.ended = true; saved.fresh = 'kalyra'; delete saved.finalePage;
    } else {
      const id = current.realm;
      if (id === 'tide' && finalState?.tide && finalState.outcome === 1) {
        Animyth.tide?.remember(saved,current.index,finalState);
      }
      saved[id] += 1;
      if (current.kind === 'warden') {
        saved.fresh = id;
        const stood = Boolean(finalState?.sides[1].board.flat().some(unit => unit.boss));
        saved.routes = { ...saved.routes, [id]: stood ? 'bridges' : 'card' };
      }
      if (['warden', 'rival'].includes(current.kind)) saved.pendingScene = { realm: id, index: current.index };
    }
    store.set(saved);
    return current;
  }
  function finishScene(step) {
    const saved = progress();
    if (saved.pendingScene?.realm !== step.realm || saved.pendingScene.index !== step.index) return;
    delete saved.pendingScene;
    store.set(saved);
  }
  function choosePlace(place) {
    const saved = progress();
    if (order.slice(0,5).includes(place) && !saved.place && saved.tide >= 7) store.set({ ...saved, place });
  }
  // The chosen beacon survives a loss or a page reload. Changing course is free
  // until the second boat comes home. No extra step or condition for healing.
  function chooseTide(route) {
    const saved = progress();
    if (!Animyth.tide?.enabled() || realm() !== 'tide' || saved.tide !== 1 || !['reef','channel'].includes(route)) return false;
    store.set({ ...saved, tideRoute: route });
    return progress().tideRoute === route;
  }
  function bookmark(page) {
    const saved = progress();
    if (node()?.ending) store.set({ ...saved, finalePage: page });
  }

  Animyth.campaign = {
    paths, order, wardens, rival, lines, pick, voice, node, clear, progress,
    companion, rivalPal, begin, finishScene, choosePlace, chooseTide, bookmark,
    healed: id => progress()[id] >= (paths[id]?.length ?? Infinity),
    healedCount: () => order.filter(id => progress()[id] >= paths[id].length).length,
    ended: () => Boolean(progress().ended),
    acknowledgeArrival() {
      const saved = progress();
      if (saved.ended && !saved.tovoArrival) store.set({ ...saved, tovoArrival: true });
    },
    // The realm that was healed since the globe was last looked at.
    fresh(take = false) {
      const saved = progress(), id = saved.fresh ?? null;
      if (id && take) { delete saved.fresh; store.set(saved); }
      return id;
    },
    reset() { store.set({}); },
  };
})();
