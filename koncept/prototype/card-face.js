(() => {
  // The one card face of the game. Battle hand, pack reveals, Legends, Deck, Guide and the admin page all draw
  // a card through Animyth.cardFace, so rarity, finish and edition look the same everywhere:
  //   rarity   frame tone, gem, aura            (common · rare · epic · legendary)
  //   finish   what the surface does            (standard · foil · gold · premium)
  //   edition  the seal in the art's corner     (first · founder, with its number)
  // Legendary cards and Premium copies are alive (depth-card.js). Sizes come from the card's own width.
  const Animyth = (globalThis.Animyth ??= {});
  const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  const serialText = serial => String(serial ?? 0).padStart(4, '0');

  function label(id, { finish = 'standard', edition = null, serial } = {}) {
    const { cards, rarities, finishes, editions } = Animyth, card = cards[id];
    return [card.name, rarities[card.rarity].name, finish === 'standard' ? '' : finishes[finish].name,
      edition === 'founder' ? `${editions.founder.name} ${serialText(serial)}/${editions.founder.limit}` : edition ? editions[edition].name : ''].filter(Boolean).join(' · ');
  }

  // options: finish, edition, serial · labels (finish and edition written out around the card) · tilt (follows the
  // pointer) · alive (false switches the living art off, e.g. for small tiles) · lazy · power, life (battle values)
  // The ability on the card itself, so nobody has to open a card to know what it does: an icon for when it
  // happens and a few words for what it does.
  function abilityBand(id, bridges = false) {
    const short = globalThis.AnimythLocale?.short?.(id, bridges);
    if (!short) return '';
    return `<span class="card-ability" data-timing="${short.icon}" title="${short.name} · ${short.timing}"><span class="card-ability-mark" aria-hidden="true">${icon(short.icon)}</span><span class="card-ability-text"><b>${short.name}</b>${short.text.replace(/([+−-]\d+(?: (?:Power|Health|energy))?|\d+ (?:damage|Power|Health))/g, '<em>$1</em>')}</span></span>`;
  }
  Animyth.abilityBand = abilityBand;

  function cardFace(id, { finish = 'standard', edition = null, serial, labels = false, tilt = false, alive, lazy = false, power, life, ability = true, bridges = false, cost } = {}) {
    const { cards, factions, rarities, finishes, editions } = Animyth;
    const card = bridges ? Animyth.bridgeCard(id, true) : cards[id], faction = factions[card.faction], rarity = rarities[card.rarity];
    const living = (alive ?? true) && Boolean(Animyth.depthCard?.alive(id, finish));
    const colours = `--faction:${faction.color};--rarity:${rarity.color}`;
    const seal = edition === 'founder'
      ? `<span class="card-seal founder" aria-hidden="true"><b>${serialText(serial)}</b><i>/${editions.founder.limit}</i></span>`
      : edition ? '<span class="card-seal" aria-hidden="true"><b>1</b><i>st</i></span>' : '';
    const stamp = edition === 'founder' ? `${editions.founder.name} · ${serialText(serial)}/${editions.founder.limit}` : edition ? editions[edition].name : '';
    return `<div data-legend="${id}" class="grand-card${living ? ' is-alive' : ''}${labels ? ' has-labels' : ''}"${tilt ? ' data-depth-host' : ''} data-rarity="${card.rarity}" data-finish="${finish}"${edition ? ` data-edition="${edition}"` : ''} style="${colours}" role="img" aria-label="${label(id, { finish, edition, serial })}">
      <span class="grand-aura" aria-hidden="true"></span>
      <div class="mini-card framed game-card kc" data-rarity="${card.rarity}" data-finish="${finish}" style="${colours}">
        <span class="artwork"${living ? ` data-depth="${id}"` : ''} style="--portrait-anchor:${card.portrait.x * 100}% ${card.portrait.y * 100}%;--portrait-zoom:${card.portrait.zoom ?? 1}" aria-hidden="true"><img alt=""${lazy ? ' loading="lazy"' : ''} src="assets/${card.art}"></span>
        <span class="card-finish" aria-hidden="true"></span>
        <span class="mini-gem" aria-hidden="true"></span>
        <span class="mini-top" aria-hidden="true"><span class="mini-cost">${cost ?? card.cost}</span><span class="mini-top-name" style="--len:${card.name.length}">${card.name}</span>${icon(faction.mark)}</span>
        ${ability ? abilityBand(id, bridges) : ''}
        <span class="mini-bottom" aria-hidden="true"><span class="mini-stats"><span class="stat-piece">${icon('sword')}${power ?? card.power}</span><span class="stat-piece health">${icon('heart')}<span>${life ?? card.life}</span></span></span></span>
        ${seal}
        <span class="grand-glare" aria-hidden="true"></span>
      </div>
      ${labels && finish !== 'standard' ? `<span class="grand-finish" aria-hidden="true">${finishes[finish].name}</span>` : ''}
      ${labels && stamp ? `<span class="grand-stamp" aria-hidden="true">${stamp}</span>` : ''}
    </div>`;
  }

  // Cards that are not alive still lean toward the pointer when they are shown large.
  if (globalThis.document) {
    let last = null;
    document.addEventListener('pointermove', event => {
      const host = event.target.closest?.('.grand-card[data-depth-host]:not(.is-alive)');
      if (last && last !== host) { last.style.removeProperty('--tilt-x'); last.style.removeProperty('--tilt-y'); }
      last = host;
      if (!host || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const box = host.getBoundingClientRect();
      host.style.setProperty('--tilt-x', Math.max(-1, Math.min(1, ((event.clientX - box.left) / box.width - .5) * 2.2)).toFixed(3));
      host.style.setProperty('--tilt-y', Math.max(-1, Math.min(1, ((event.clientY - box.top) / box.height - .5) * 2.2)).toFixed(3));
    }, { passive: true });
  }

  Animyth.cardFace = cardFace;
  Animyth.cardLabel = label;
})();
