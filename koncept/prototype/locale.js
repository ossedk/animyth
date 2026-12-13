(() => {
  // Locale packs use the same keys. Keep gameplay IDs independent of captions.
  const packs = {};
  const fallback = 'en';
  let active = fallback;
  const placeholders = /\{(\w+)\}/g;

  function t(key, args = {}) {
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
    tempo: ['On Awakening', 'Draw a card.'],
    bloom: ['On Awakening', 'Your other units each heal up to {n} Health.'],
    fortify: ['On Awakening', 'All your units gain +{n} Health.'],
    stjernekort: ['On Play', 'Draw one extra card.'],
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
  function short(id) {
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
    card(id) {
      const entry = packs[active].cards[id] ?? packs[fallback].cards[id] ?? generated(id);
      const line = active === 'en' && globalThis.Animyth?.legendLines?.[id];
      return line ? { ...entry, lore:line } : entry;
    },
    move(id, move) {
      return packs[active].moves[id]?.[move] ?? packs[fallback].moves[id]?.[move];
    },
  };
})();
