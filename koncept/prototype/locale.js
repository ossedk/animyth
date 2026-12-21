(() => {
  // Locale packs use the same keys. Keep gameplay IDs independent of captions.
  const packs = {};
  const fallback = 'en';
  let active = fallback;
  const placeholders = /\{(\w+)\}/g;

  function t(key, args = {}) {
    if (globalThis.Animyth?.wayHomeEnabled && /^life(Name|Line)_/.test(key)) {
      const [field,id] = key.split('_');
      const value = globalThis.AnimythHomeText?.[id]?.[field];
      if (value) return value;
    }
    const message = packs[active]?.messages[key] ?? packs[fallback]?.messages[key];
    return message?.replace(placeholders, (placeholder, name) => args[name] ?? placeholder) ?? key;
  }

  // Ability wording for cards that use the shared ability library.
  const abilityTexts = {
    strike: ['On Play', 'Deal {n} damage to the front enemy here.'],
    drain: ['On Play', 'Deal {n} damage to the front enemy here and heal this unit by the same amount.'],
    storm: ['On Play', 'Deal {n} damage to the front enemy in every lane.'],
    crash: ['On Play', 'Deal {n} damage to every enemy in this lane, front and back.'],
    moonshade: ['When defeated', 'The first time she falls it was only her shadow: she returns next round at half Health.'],
    rally: ['On Play', 'The other ally here gains +{n} Power this match.'],
    bolster: ['On Play', 'The other ally here gains +{n} Health.'],
    ambush: ['On Play', 'If no enemy is here, gain +{n} Power this match.'],
    charge: ['On Play', 'If an enemy is here, gain +{n} Power this match.'],
    kindle: ['On Play', 'Start next round with +{n} energy.'],
    chill: ['On Play', 'The front enemy here has −{n} Power this round.'],
    hush: ['On Play', 'The front enemy in every lane has −{n} Power this round.'],
    bulwark: ['Passive', 'Takes {n} less damage in a clash.'],
    inspire: ['Passive', 'The other ally here has +{n} Power.'],
    lastlight: ['When defeated', 'The other ally here gains +{n} Power this match.'],
    echo: ['On Awakening', 'Gain an extra +{n} Power.'],
    tempo: ['On Awakening', 'Draw 1 card if available. Use it from next round.'],
    bloom: ['On Awakening', 'Your other units each heal up to {n} Health.'],
    fortify: ['On Awakening', 'All your units gain +{n} Health.'],
    stjernekort: ['On Play', 'Draw 1 extra card if available. Use it from next round.'],
    heling: ['On Play', 'The other ally in this lane regains up to 2 Health.'],
    rod: ['Round Start', 'Gains +1 Power at round start, up to +2 total.'],
    maske: ['On Play', 'Copies the current Power of the enemy in the opposite slot as its new base Power.'],
    mur: ['Passive', 'Enemies in this lane have −1 Power while this unit is here.'],
    gloedeboelge: ['On Awakening', 'Your other units of the same faction gain +1 Power for the rest of the match.'],
  };

  // The ability as it fits on the card itself: when it happens (an icon) and what it does, in a few words.
  // The full wording stays in abilityTexts and the card's own text.
  const shortTexts = {
    strike: '{n} damage to the enemy in front', drain: '{n} damage in front, heals itself', storm: '{n} damage to every enemy in front', crash: '{n} damage to both enemies here', moonshade: 'Falls once, returns next round',
    rally: 'Ally here +{n} Power', bolster: 'Ally here +{n} Health', ambush: '+{n} Power if no enemy is here', charge: '+{n} Power if an enemy is here',
    kindle: '+{n} energy next round', chill: 'Enemy in front −{n} Power', hush: 'Every enemy in front −{n} Power',
    bulwark: 'Takes {n} less damage', inspire: 'Ally here +{n} Power', lastlight: 'When it falls: ally here +{n} Power',
    echo: 'Awakens with +{n} more Power', tempo: 'Awakens: draw a card', bloom: 'Awakens: heal all allies {n}', fortify: 'Awakens: all allies +{n} Health',
    stjernekort: 'Draw a card', heling: 'Heal the ally here 2', rod: '+1 Power each round, up to +2', maske: 'Copies the Power it faces',
    mur: 'Enemies here −1 Power', gloedeboelge: 'Awakens: allies of its element +1 Power', gnist: 'Awakens: weakest ally nearby +1 Power',
    frostbite: 'Awakens: enemy in front −2 Power', emberdust: 'Heal the weakest nearby ally 3', boelge: 'Pushes the enemy in front aside',
    slipstream: 'Ally here +1 Power', thunderhead: '+1 Power if an enemy is here', sloer: 'Enemy in front −2 Power',
  };
  const timingIcons = { 'On Play': 'bolt', 'On Awakening': 'awaken', Passive: 'shield', 'When defeated': 'moon', 'Round Start': 'replay' };
  const bridgeCopy = {
    exchange: ['On Play', 'Play behind a friend to swap two neighbouring fronts. Both must have started on the board. Choose no swap to gain +1 Power against an enemy here.', 'Swap fronts or gain +1 facing a foe'],
    haven: ['Passive', 'Each round, heal the first friend arriving here from another bridge by up to 2 Health.', 'First arrival heals 2'],
    gateblock: ['Passive', 'Friends here cannot be pushed. On play, the front enemy here loses {n} Power this round.', 'Stops pushes · −{n} on play'],
    spark: ['On Play', 'Gain +2 Power this round if a front enemy on a neighbouring bridge was hurt during this reveal and is still alive.', '+2 if a nearby hit landed'],
    reflect: ['On Play', 'Copy up to 2 Power from the latest bonus a friend gained on a neighbouring bridge during this reveal. Lasts one round.', 'Copy a nearby gain, up to 2'],
    arc: ['On Play', 'Hit the front enemy for 1 damage. Deal 2 instead if a neighbouring enemy front has been weakened this reveal.', 'Hit 1 · 2 beside a slow'],
    glimpse: ['On Play', 'At the start of next round, see one random card in your rival’s hand for that round. In the last round, gain +1 Power instead.', 'See 1 card next round · +1 in final'],
    letter: ['Passive', 'The first extra card a nearby friend draws costs 1 less next round, down to 1. Once while in play.', 'Nearby bonus draw costs −1'],
    drain: ['On Play', 'Deal {n} damage to the front enemy here. If you survive the clash, heal by the damage dealt.', 'Hit {n} · heal after clash'],
  };
  function variant(id, bridges) {
    const card = globalThis.Animyth?.cards?.[id];
    if (card?.wave === 2) {
      const ability = globalThis.AnimythHomeText[id].ability;
      return {...ability, brief:card.ability.brief, icon:timingIcons[ability.timing] ?? 'spark'};
    }
    if (bridges !== true) return null;
    const ability = globalThis.Animyth?.bridgeCard?.(id, true)?.ability;
    const copy = bridgeCopy[ability?.id];
    if (!copy) return null;
    const [timing, text, brief] = copy;
    return { name: ability.name, timing, icon: timingIcons[timing], text: text.replace('{n}', ability.n), brief: brief.replace('{n}', ability.n) };
  }
  function short(id, bridges = false) {
    const replacement = variant(id, bridges);
    if (replacement) return { ...replacement, text: replacement.brief };
    const card = globalThis.Animyth?.cards[id], ability = card?.ability;
    if (!ability) return null;
    const own = packs[active]?.cards[id]?.ability ?? packs[fallback]?.cards[id]?.ability;
    const timing = own?.timing ?? abilityTexts[ability.id]?.[0];
    const text = (shortTexts[ability.id] ?? own?.text ?? abilityTexts[ability.id]?.[1] ?? '').replace('{n}', ability.n ?? 1);
    return { name: own?.name ?? ability.name, timing, icon: timingIcons[timing] ?? 'spark', text };
  }

  function generated(id) {
    const card = globalThis.Animyth?.cards[id];
    if (!card) return { lore: '' };
    if (card.wave === 2) return {lore:globalThis.AnimythHomeText[id].line};
    const look = card.look ? card.look.charAt(0).toUpperCase() + card.look.slice(1) + '.' : '';
    const [timing, text] = abilityTexts[card.ability?.id] ?? [];
    return {
      lore: look,
      ...(card.ability ? { ability: { name: card.ability.name, timing, text: text.replace('{n}', card.ability.n) } } : {}),
    };
  }

  function apply(root = document) {
    for (const element of root.querySelectorAll('[data-text]')) element.textContent = t(element.dataset.text);
    for (const element of root.querySelectorAll('[data-label]')) element.setAttribute('aria-label', t(element.dataset.label));
    for (const element of root.querySelectorAll('[data-alt]')) element.alt = t(element.dataset.alt);
  }

  window.AnimythLocale = {
    t,
    register(code, pack) { packs[code] = pack; },
    use(code) {
      active = packs[code] ? code : fallback;
      document.documentElement.lang = active;
      apply();
    },
    get lanes() { return packs[active].lanes; },
    short,
    card(id, bridges = false) {
      const entry = packs[active].cards[id] ?? packs[fallback].cards[id] ?? generated(id);
      const line = active === 'en' && globalThis.Animyth?.legendLines?.[id];
      const ability = variant(id, bridges);
      return { ...entry, ...(line && { lore:line }), ...(ability && { ability }) };
    },
    move(id, move) {
      return packs[active].moves[id]?.[move] ?? packs[fallback].moves[id]?.[move];
    },
  };
})();
