// The campaign: one path of seven steps through each of the six realms. Each battle opens one more rule, a rival
// returns in every realm, and the realm's Warden waits at the end. Waking a Warden heals the realm on the globe.
(() => {
  const { cards, factions, keepers, playable } = Animyth;
  const KEY = 'animyth.campaign.v1';
  const store = {
    get() { try { return JSON.parse(localStorage.getItem(KEY)) ?? {}; } catch { return {}; } },
    set(value) { try { localStorage.setItem(KEY, JSON.stringify(value)); } catch {} },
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
    const picked = order.slice(0, crossed + 1).flatMap(realm => ofRealm(realm).sort((a, b) => cards[b].cost - cards[a].cost).slice(0, crossed ? 2 : 0));
    return [...new Set([pal, ...kin, ...picked, ...keepers[0].deck])]
      .filter(id => !bosses.includes(id) && id !== companion() && cards[id].cost <= (crossed ? 5 : 4)).slice(0, 12);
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
      lines: ['Under the forge sleeps Kazrith, Warden of Ember.', 'The Hollow took its fire. It left the rest.', 'Wake the Warden, and Ember burns again.'] },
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
      story: ['High in the oldest tree sleeps Cindervale, the last warm glow of the Grove.', 'The Hollow asked what it was guarding. It had forgotten the word for home.', 'Wake the Warden, and the lanterns light again.'],
      hollow: ['It carried letters between friends. I only asked what they said.', 'You are still coming. Good.', 'Show me what remembering looks like.'],
      woke: 'Cindervale opens its wings. Every lantern in the Grove lights at once.',
      kes: { start: ['{rival}: You healed Ember? I heard the mountain from here.', '{rival}: I got here first. I just had not won yet.'], won: ['{rival}: Okay, that was a good one. Bastion next. Bring a coat.'], lost: ['{rival}: Still faster! Go again, I have snacks.'] },
    },
    bastion: {
      traits: ['highground', 'crown', 'lonewolf'], rule: 'gate', title: 'Warden of the Bastion',
      ruleText: 'While Aegisaur stands, the lane it guards is worth 2 extra points. Break the gate or outscore it elsewhere.',
      steps: ['The Lower Wall', 'Snowbound Stairs', 'What the Stones Remember', 'Kes', 'The Long Rampart', 'The Shut Gate'],
      tips: ['Grove beats Bastion. Bring your Grove legends forward.', 'On High Ground the front legend hits harder. Choose who leads.', 'Kes plays more cards now. Do not leave a lane empty.', 'A legend alone has +2 Power on Lone Watch. Sometimes one is enough.', 'Tough walls fall to many small hits. Keep attacking the same lane.'],
      story: ['Across the great gate lies Aegisaur, who let nothing through for a thousand years.', 'The Hollow knocked so politely that it opened.', 'Wake the Warden, and the gate learns to open for friends.'],
      hollow: ['It never asked who was outside. I only wanted to come in.', 'You knock louder than I did.', 'Go on. It is heavier than it looks.'],
      woke: 'The great gate swings open. Light pours down the mountain.',
      kes: { start: ['{rival}: Three realms! I have been counting. Mostly mine.', '{rival}: Loser carries the lanterns up the stairs.'], won: ['{rival}: Fine, I carry them. Lumen is next. I hear the crystals sing.'], lost: ['{rival}: Ha! Lantern duty for you. Again?'] },
    },
    lumen: {
      traits: ['echo', 'crown', 'smallfolk'], rule: 'noon', title: 'Warden of Lumen',
      ruleText: 'At noon the light is on its side: Prismane’s side has 1 extra energy every round. Make every card count.',
      steps: ['The Pale Dunes', 'Singing Crystals', 'What the Light Remembers', 'Kes', 'The Glass Road', 'Noon'],
      tips: ['Bastion beats Lumen. Walls stand well against light.', 'Awakened legends shine in Echo Hall: +2 Power more.', 'Something is wrong with Kes’s companion. Watch it.', 'Crown Stone is worth an extra point. Fight for that lane.', 'They will have more energy than you. Trade cheap cards for their big ones.'],
      story: ['Among the dark crystals kneels Prismane, whose mane once held every colour.', 'The Hollow has no colour. It only wanted to borrow one.', 'Wake the Warden, and the crystals sing at noon again.'],
      hollow: ['It ran through the light and came out bright. I ran through and came out the same.', 'You are nearly through. Three are awake.', 'I will not stop you. I never could.'],
      woke: 'Colour runs back along every crystal. The dunes sing.',
      kes: { start: ['{rival}: Do not laugh. My companion keeps staring at the sky.', '{rival}: Quick one. I need to keep it busy.'], won: ['{rival}: It did not even look at the cards. Something is wrong.'], lost: ['{rival}: We won, and it did not cheer. It always cheers.'] },
    },
    veil: {
      traits: ['lonewolf', 'echo', 'ashfall'], rule: 'shadow', title: 'Warden of the Veil',
      ruleText: 'The first time Lunessa falls, it was only her shadow. She steps back out of the mist next round at half Health.',
      steps: ['The Mist Road', 'Lake of Buttons', 'What the Mist Remembers', 'Help Kes', 'The Night Court', 'Moonrise'],
      tips: ['Lumen beats Veil. Light finds what hides.', 'A legend alone has +2 Power on Lone Watch. Veil legends like to be alone.', 'Her companion has gone hollow. Win, and it will remember her.', 'In Ashfall every hit hurts 1 more. Strike first.', 'Count on beating her twice. Keep a strong card for the second time.'],
      story: ['By the still lake sits Lunessa, who counted every sleeping thing.', 'The Hollow asked to be counted too. She had no number for it.', 'Wake the Warden, and the mist gives back the names it kept.'],
      hollow: ['She would not count me. So I counted her.', 'Your friend’s little one looked at me too long. I did not mean it.', 'Wake them both. Please.'],
      woke: 'The moon comes out. The mist lifts, and every name comes back.',
      kes: { start: ['{rival}: It does not know me. Please. You have done this before.', '{rival}: I will hold the lantern. You wake it.'], won: ['{rival}: It knows me! It KNOWS me. Thank you. I owe you a realm.'], lost: ['{rival}: Not yet. Please, again. It flinched. That means it heard.'] },
    },
    tide: {
      traits: ['spring', 'smallfolk', 'crown'], rule: 'tide', title: 'Warden of the Tide', pace: 2, late: 3,
      ruleText: 'The tide is rising: Bulo gains 1 Power at the start of every round. End it early, or it carries the lane away.',
      steps: ['The Lantern Boats', 'The Shallow Reef', 'What the Sea Remembers', 'Kes', 'The Hungry Whirlpool', 'High Tide'],
      tips: ['Veil beats Tide. Shadows slip under the water.', 'Small legends are strong in the Narrow Pass. Play wide.', 'One last race. She is as good as you now.', 'Clear Spring heals 1 each round. Park your toughest legend there.', 'It grows every round. Beat it early, before the tide comes in.'],
      story: ['Beside the whirlpool drifts Bulo, with a village asleep on its back.', 'The Hollow fell into the sea. The sea could not swallow it.', 'Wake the last Warden, and see what the Hollow really is.'],
      hollow: ['This is the last one. After this there is only me.', 'I left yours awake. Did you never wonder why?', 'Come and see.'],
      woke: 'The bell on Bulo’s back rings. Every lantern boat answers.',
      kes: { start: ['{rival}: One last race. Then we go in together.', '{rival}: No holding back. I would know.'], won: ['{rival}: That is my rival. Go on. I am right behind you.'], lost: ['{rival}: Come on. You woke five Wardens. Again!'] },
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
      battle(4, { pace: chapter.late ? 2 : 1.5 }),
      battle(5, { pace: chapter.late ?? (depth < 4 ? 1.5 : 2) }),
      { kind: 'warden', name: cards[boss].name, title: chapter.title, rule: chapter.ruleText,
        match: () => ({ boss: { id: boss, rule: chapter.rule }, pace: chapter.pace ?? 1, traits: chapter.traits, foe: realmDeck(realm), foeName: `${cards[boss].name}, ${chapter.title}` }) },
    ];
  }
  // After the last Warden: what the Hollow is, and why it left one legend awake.
  const ending = { kind: 'story', name: 'The Seventh Realm', art: 'story/ending.webp', lines: [
    'Six realms awake. The hole in the sky grows small.',
    'The Hollow was never hungry. It was the seventh realm, and it had forgotten its own name.',
    'It left your companion awake so that someone would come looking.',
    'You did. Now it remembers. And so does Kalyra.'] };

  // Short lines. Each voice says one thing at a time.
  const lines = {
    start: {
      battle: ['Ready when you are.', 'I can feel them. Hollowed, but still in there.', 'Stay close. I will go first.', 'I know this place. I think I was here before.', 'They are not angry. They are lost.'],
      rival: ['{rival}: Oh! You woke one too? Mine is faster.', '{rival}: Race you to the Warden.'],
      warden: ['It kept its shape. It lost its fire.', 'Why do you wake them, little one?', 'Go on, then. Show me.'],
    },
    roundWon: ['Yes! That lane is ours.', 'Did you see that?', 'They are waking up. Keep going.', 'That one blinked. It is coming back.', 'More of that, please.'],
    roundLost: ['It is fine. Later rounds are worth more.', 'I am still here.', 'Try the other lane.', 'We can take that back.', 'Breathe. Then the next card.'],
    won: {
      battle: ['We did it. They remember now.', 'One more light on the path.', 'They are following us. Look.', 'I like winning with you.'],
      rival: ['{rival}: Fine. FINE. You were good. See you further up the road.'],
      warden: ['...Oh. It is warm again.', 'Kazrith is awake. Ember burns.'],
    },
    lost: {
      battle: ['We learned how they fight. Again?', 'Not yet. But nearly.', 'Nothing is lost. I promise.'],
      rival: ['{rival}: Ha! Told you. Go again, I will wait.'],
      warden: ['Sleep is easier. Come back when you are sure.', 'You came close. I felt it.', 'Rest. I am not going anywhere.'],
    },
    // What the Hollow or Kes says as a session ends on a cleared step.
    teaser: {
      battle: ['{rival}: Do not stop now. I am only one step ahead.', 'The path goes on. It will be there tomorrow.'],
      rival: ['{rival}: Next time I bring my best legend.'],
      story: ['The Warden is waiting. It has waited a long time. It can wait for you.'],
      warden: ['One realm awake. I wonder if you will wake them all.'],
    },
  };
  const pick = list => list[Math.floor(Math.random() * list.length)].replaceAll('{rival}', rival.name);
  // Lines for one step: the realm's own where it has them, the shared ones otherwise.
  function voice(step, moment) {
    const chapter = chapters[step.realm];
    if (chapter && step.kind === 'rival' && chapter.kes[moment]) return chapter.kes[moment];
    if (chapter && step.kind === 'warden') {
      if (moment === 'start') return chapter.hollow;
      if (moment === 'won') return ['...Oh.', chapter.woke];
    }
    return lines[moment][step.kind] ?? lines[moment].battle;
  }

  function progress() {
    const saved = store.get();
    // Players from before the campaign have already had their first battle.
    if (saved.ember === undefined && Animyth.collection?.read().matches > 0) saved.ember = 1;
    return { ...Object.fromEntries(order.map(id => [id, 0])), ...saved };
  }
  const realm = () => order.find(id => progress()[id] < paths[id].length) ?? null;
  function node() {
    const id = realm(), saved = progress();
    if (id) return { ...paths[id][saved[id]], realm: id, index: saved[id], total: paths[id].length, chapter: order.indexOf(id) + 1 };
    return saved.ended ? null : { ...ending, realm: order.at(-1), index: 7, total: 7, chapter: order.length, ending: true };
  }
  // `step` is the step that was just played (from node()). Passing it keeps a first win from skipping a step.
  function clear(step) {
    const saved = progress();
    if (step && !step.ending && paths[step.realm]) saved[step.realm] = step.index;
    const id = order.find(name => saved[name] < paths[name].length) ?? null;
    if (!id) { if (!saved.ended) { saved.ended = true; saved.fresh = 'kalyra'; store.set(saved); return ending; } return null; }
    const done = paths[id][saved[id]];
    saved[id] += 1;
    if (saved[id] === paths[id].length) saved.fresh = id;
    store.set(saved);
    return done;
  }

  Animyth.campaign = {
    paths, order, wardens, rival, lines, pick, voice, node, clear, progress,
    companion, rivalPal,
    healed: id => progress()[id] >= (paths[id]?.length ?? Infinity),
    healedCount: () => order.filter(id => progress()[id] >= paths[id].length).length,
    ended: () => Boolean(progress().ended),
    // The realm that was healed since the globe was last looked at.
    fresh(take = false) {
      const saved = progress(), id = saved.fresh ?? null;
      if (id && take) { delete saved.fresh; store.set(saved); }
      return id;
    },
    reset() { store.set({}); },
  };
})();
