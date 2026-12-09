(() => {
  const legends = {
    ombi: { name: 'Ombi', faction: 'Ember', life: 15, attack: 5, defense: 2,
      strike: 'Glødespring', guard: 'Glødeskjul', wake: 'Hjerteglød', trigger: 'Opvågning',
      ability: 'Gnist', lore: 'Den første flamme efter Splintringen var lille nok til at sidde i en hånd.' },
    tuffel: { name: 'Tuffel', faction: 'Bastion', life: 18, attack: 5, defense: 3,
      strike: 'Stenslag', guard: 'Skifermur', wake: 'Vogterens segl', trigger: 'Passiv',
      ability: 'Mur', lore: 'Én sten sidder løst. Ingen ved, hvilken dør den åbner.' },
  };

  const other = id => id === 'ombi' ? 'tuffel' : 'ombi';

  function create(player = 'ombi') {
    return {
      player, turn: 1, winner: null,
      units: Object.fromEntries(Object.entries(legends).map(([id, card]) =>
        [id, { life: card.life, maximum: card.life, awake: false, shield: false, counter: false, lastUsed: null }])),
    };
  }

  function canUse(state, id, action) {
    if (state.winner || !legends[id]) return false;
    const unit = state.units[id];
    if (action === 'attack') return true;
    if (action === 'guard') return !unit.shield && unit.lastUsed !== 'guard';
    return action === 'wake' && state.turn >= 2 && !unit.awake;
  }

  function apply(state, id, action) {
    if (!canUse(state, id, action)) throw new Error('Handlingen er ikke tilgængelig.');
    const next = structuredClone(state);
    const unit = next.units[id];
    const target = next.units[other(id)];
    unit.lastUsed = action;
    let damage = 0;
    let guarded = false;
    if (action === 'attack') {
      guarded = target.shield;
      damage = Math.max(1, legends[id].attack + (unit.awake ? 2 : 0) + (unit.counter ? 2 : 0) - (guarded ? legends[other(id)].defense : 0));
      target.life = Math.max(0, target.life - damage);
      unit.counter = false;
      target.shield = false;
      if (guarded) target.counter = true;
      if (target.life === 0) next.winner = id;
    }
    if (action === 'wake') {
      unit.awake = true;
      unit.maximum += 3;
      unit.life += 3;
    }
    if (action === 'guard') unit.shield = true;
    return { next, damage, guarded };
  }

  function reply(state, id) {
    if (canUse(state, id, 'wake') && state.turn >= 3) return 'wake';
    const { life } = state.units[id];
    if (state.turn % 3 === 2 && life > 5 && canUse(state, id, 'guard')) return 'guard';
    return 'attack';
  }

  globalThis.AnimythDuel = { legends, create, other, canUse, apply, reply };
})();
