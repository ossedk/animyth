// Deck helpers with no screen attached: the cost curve, "Finish my deck", share codes and Ani's hints.
(() => {
  const { cards, factions, playable, starters } = Animyth;
  const SIZE = 12;
  // A balanced twelve: plenty to play in rounds 1 and 2, a few heavy cards for the end.
  const ideal = { 1: 3, 2: 3, 3: 3, 4: 2, 5: 1 };
  const band = id => Math.min(5, cards[id].cost);
  const curve = list => { const bars = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }; for (const id of list) bars[band(id)] += 1; return bars; };
  const mix = list => { const count = {}; for (const id of list) count[cards[id].faction] = (count[cards[id].faction] ?? 0) + 1; return count; };

  // Fill the empty slots from the cards the player owns. Their own picks are never touched.
  function finish(picks, owned, favour = []) {
    const deck = picks.filter(id => owned.includes(id)).slice(0, SIZE);
    const liked = new Set([...deck.map(id => cards[id].faction), ...favour]);
    while (deck.length < SIZE) {
      const bars = curve(deck), have = mix(deck);
      const best = owned.filter(id => !deck.includes(id)).map(id => {
        const card = cards[id], need = ideal[band(id)] - bars[band(id)];
        let score = need * 3;
        if (liked.has(card.faction)) score += 2;
        if ((have[card.faction] ?? 0) === 1) score += 1;
        if (card.ability) score += .5;
        score += { common: 0, rare: .3, epic: .5, legendary: .6 }[card.rarity];
        return [id, score];
      }).sort((a, b) => b[1] - a[1] || playable.indexOf(a[0]) - playable.indexOf(b[0]))[0];
      if (!best) break;
      deck.push(best[0]);
    }
    return deck;
  }

  // A share code is the twelve cards as two letters or digits each, after a short tag.
  // Codes made when only the thirty starter cards existed (AM1-, one character per card) still open.
  const TAG = 'AM2-', OLD = 'AM1-';
  const encode = list => TAG + list.map(id => playable.indexOf(id).toString(36).padStart(2, '0')).join('').toUpperCase();
  function decode(text) {
    const raw = String(text ?? '').trim().toUpperCase();
    const code = (raw.match(/[?&]DECK=([^&#]*)/)?.[1] ?? raw).replace(/[^A-Z0-9-]/g, '');
    if (!code.startsWith(TAG) && !code.startsWith(OLD)) return null;
    const body = code.slice(TAG.length);
    const ids = (code.startsWith(OLD) ? [...body].map(letter => starters[parseInt(letter, 36)])
      : (body.match(/../g) ?? []).map(pair => playable[parseInt(pair, 36)])).filter(Boolean);
    const list = [...new Set(ids)].slice(0, SIZE);
    return list.length ? list : null;
  }

  // What is missing, in plain words.
  function missing(list) {
    const left = SIZE - list.length;
    return left > 0 ? `Add ${left} more ${left === 1 ? 'card' : 'cards'} to finish this deck.` : '';
  }

  // Ani's advice: at most two short lines.
  function hints(list, foe = null) {
    if (!list.length) return ['Tap a legend to add it. Or let me finish the deck for you.'];
    const bars = curve(list), have = mix(list), lines = [];
    if (list.length >= 6 && bars[1] + bars[2] < Math.ceil(list.length / 3)) lines.push('Few cheap cards. Round 1 gives you only 2 energy.');
    if (bars[4] + bars[5] > Math.ceil(list.length / 3)) lines.push('Many heavy cards. They wait in your hand until late rounds.');
    if (foe && factions[foe]) {
      const answer = Object.keys(factions).find(id => factions[id].beats === foe);
      if (answer && !(have[answer] > 1)) lines.push(`${factions[answer].name} beats ${factions[foe].name}, and ${factions[foe].name} is what waits ahead.`);
      const weak = Object.keys(have).filter(id => factions[foe].beats === id && have[id] >= 4);
      if (weak.length) lines.push(`${factions[foe].name} beats ${factions[weak[0]].name}. You carry a lot of it.`);
    }
    if (list.length === SIZE && !list.some(id => cards[id].ability)) lines.push('No abilities at all. Try one legend that does something special.');
    if (!lines.length) lines.push(list.length === SIZE ? 'A balanced deck. Go and try it.' : 'Good start. Keep a mix of cheap and heavy legends.');
    return lines.slice(0, 2);
  }

  Animyth.deckTools = { SIZE, ideal, curve, mix, finish, encode, decode, missing, hints };
})();
