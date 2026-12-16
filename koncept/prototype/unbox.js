(() => {
  const { cards, factions, rarities, finishes, editions } = Animyth;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const wait = ms => new Promise(resolve => setTimeout(resolve, reduceMotion.matches ? Math.min(ms, 30) : ms));
  const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  const text = (key, args) => AnimythLocale.t(key, args);

  function editionStamp(edition, serial) {
    if (!edition) return '';
    const label = edition === 'founder'
      ? `Founder ${String(serial ?? 0).padStart(4, '0')}/${editions.founder.limit}`
      : editions[edition].name;
    return `<span class="edition-stamp edition-${edition}">${label}</span>`;
  }

  // The full collectible face, shared by pack reveals and the Legends atlas.
  function collectible(id, { finish = 'standard', edition = null, serial, badge = '', compact = false, bare = false } = {}) {
    const card = cards[id], rarity = rarities[card.rarity];
    const ability = AnimythLocale.card(id).ability;
    const kind = `${rarity.name}${finish === 'standard' ? '' : ` · ${finishes[finish].name}`}`;
    // Pack reveals, the Legends atlas and the Guide all show the game card itself (card-face.js).
    return `<article class="collectible rarity-${card.rarity} finish-${finish}${compact ? ' compact' : ''}${bare ? ' bare' : ''}" style="--faction:${factions[card.faction].color};--rarity:${rarity.color}">
      ${Animyth.cardFace(id, { finish, edition, serial, labels: false, alive: !compact && !bare })}
      ${bare || compact ? '' : `<span class="card-caption"><span class="card-kind"><i></i>${kind}${edition && editions[edition] ? ' · ' + editions[edition].name : ''}</span>${ability ? `<span class="card-ability">${ability.name}</span>` : ''}</span>`}
      ${badge ? `<span class="card-badge">${badge}</span>` : ''}
    </article>`;
  }

  const motes = Array.from({ length: 28 }, (_, i) =>
    `<i style="--x:${(i * 37) % 100}%;--delay:${(i % 9) * 0.31}s;--size:${2 + (i % 4)}px;--drift:${((i * 53) % 60) - 30}px"></i>`).join('');

  let session = null;

  function dialog() {
    let element = document.getElementById('unboxDialog');
    if (element) return element;
    element = document.createElement('dialog');
    element.id = 'unboxDialog';
    element.className = 'unbox';
    element.setAttribute('aria-labelledby', 'unboxTitle');
    element.innerHTML = `<div class="unbox-backdrop" aria-hidden="true"><div class="unbox-motes">${motes}</div><span class="unbox-beam"></span><span class="unbox-flash"></span></div>
      <header class="unbox-top"><h2 id="unboxTitle"></h2><p id="unboxCount"></p></header>
      <div class="unbox-stage" id="unboxStage"></div>
      <footer class="unbox-actions" id="unboxActions"></footer>
      <p class="sr-only" role="status" aria-live="polite" id="unboxStatus"></p>`;
    document.body.append(element);
    element.addEventListener('cancel', event => { if (session?.locked) event.preventDefault(); });
    element.addEventListener('close', () => {
      const done = session?.onDone;
      session = null;
      done?.();
    });
    element.addEventListener('keydown', event => {
      if (event.key !== ' ' || event.defaultPrevented || event.isComposing || !element.open) return;
      if (element.dataset.phase !== 'cards' && !event.repeat) return;
      // Suppress the native Space click, even when focus moves during a long press.
      event.preventDefault();
      event.stopPropagation();
      if (event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (!actions().querySelector('[data-unbox="all"]')) return;
      const card = event.target.matches('[data-unbox="flip"]:enabled') ? event.target : nextCard();
      if (card) void flip(Number(card.dataset.index));
    });
    element.addEventListener('click', event => {
      const control = event.target.closest('[data-unbox]');
      if (control?.dataset.unbox === 'odds') { Animyth.book?.show('guide', { section: 'packs' }); return; }
      if (!control || !session) return;
      const action = control.dataset.unbox;
      if (action === 'open') void tear();
      if (action === 'flip') void flip(Number(control.dataset.index));
      if (action === 'inspect') inspectPull(session.pulls[Number(control.dataset.index)]);
      if (action === 'all') void flipAll();
      if (action === 'next') sealed();
      if (action === 'summary') summary();
      if (action === 'close') element.close();
    });
    return element;
  }

  const stage = () => document.getElementById('unboxStage');
  const nextCard = () => stage().querySelector('[data-unbox="flip"]:enabled');
  const actions = () => document.getElementById('unboxActions');
  const sound = () => Animyth.soundscape;

  function sealed() {
    const element = dialog();
    const left = session.remaining();
    element.dataset.phase = 'sealed';
    element.style.removeProperty('--glow');
    document.getElementById('unboxTitle').textContent = session.title;
    document.getElementById('unboxCount').textContent = session.total > 1
      ? text('packOf', { index: session.total - left + 1, total: session.total }) : text('packsLeft', { count: left });
    stage().innerHTML = `<button type="button" class="unbox-pack" data-unbox="open" aria-label="${text('openPack')}">
        <span class="unbox-pack-glow"></span>
        <span class="unbox-peek" aria-hidden="true">${collectible(session.peek ?? 'rillik', { bare: true })}</span>
        <img src="assets/legend-pack-wrapper.webp" alt="">
        <span class="unbox-pack-seal">${icon('flame')}</span>
      </button>`;
    actions().innerHTML = `<button type="button" class="primary kalyra-primary" data-unbox="open">${text('openPack')}</button>
      ${session.locked ? '' : `<button type="button" class="quiet" data-unbox="close">${text('saveLater')}</button>`}
      <button type="button" class="unbox-odds" data-unbox="odds">What is in a pack?</button>`;
    actions().querySelector('button').focus({ preventScroll: true });
  }

  async function tear() {
    const element = dialog();
    if (element.dataset.phase !== 'sealed') return;
    const opening = session;
    const pulls = session.next();
    if (!pulls) return;
    Animyth.funnel?.count?.('pack');
    session.pulls = pulls;
    session.flipped = new Set();
    session.all.push(...pulls);
    element.dataset.phase = 'charge';
    actions().innerHTML = '';
    sound()?.start();
    sound()?.scene('menu');
    sound()?.packCue('charge');
    await wait(900);
    if (!element.open || session !== opening) return;
    element.dataset.phase = 'tear';
    sound()?.packCue('tear');
    await wait(620);
    if (!element.open || session !== opening) return;
    element.dataset.phase = 'cards';
    stage().innerHTML = `<div class="unbox-fan">${pulls.map((pull, index) => `
      <button type="button" class="unbox-card" data-unbox="flip" data-index="${index}" style="--index:${index};--offset:${index - (pulls.length - 1) / 2}" aria-label="${text('flipCard', { index: index + 1 })}">
        <span class="unbox-card-turn">
          <span class="unbox-card-back"><span>${icon('flame')}</span></span>
          <span class="unbox-card-front"></span>
        </span>
        <span class="unbox-burst"></span>
      </button>`).join('')}</div>`;
    actions().innerHTML = `<span class="unbox-key">${text('revealOne', { key: '<kbd>Space</kbd>' })}</span>
      <button type="button" class="primary kalyra-primary" data-unbox="all">${text('revealAll')}</button>`;
    sound()?.packCue('turn');
    nextCard()?.focus({ preventScroll: true });
  }

  async function flip(index, quick = false) {
    const pull = session.pulls[index];
    if (!pull || session.flipped.has(index)) return;
    session.flipped.add(index);
    const element = dialog();
    const button = stage().querySelector(`.unbox-card[data-index="${index}"]`);
    const card = cards[pull.id];
    const rare = rarities[card.rarity].order;
    const special = rare >= 2 || pull.finish !== 'standard';
    button.style.setProperty('--rarity', rarities[card.rarity].color);
    button.querySelector('.unbox-card-front').innerHTML = collectible(pull.id, {
      ...pull, badge: pull.isNew ? text('newBadge') : pull.upgraded ? text('upgradeBadge') : '×' + pull.copies,
    });
    button.disabled = true;
    if (!quick) nextCard()?.focus({ preventScroll: true });
    if (special && !quick) {
      // Rarer cards hold back for a beat, with their colour leaking from the edges.
      button.dataset.state = 'charging';
      element.style.setProperty('--glow', rarities[card.rarity].color);
      sound()?.packCue('charge');
      await wait(rare === 3 ? 1050 : 620);
      if (!element.open || !button.isConnected) return;
    }
    button.dataset.state = 'flipped';
    button.dataset.rarity = card.rarity;
    if (special) {
      element.dataset.flash = card.rarity;
      setTimeout(() => delete element.dataset.flash, 650);
    }
    sound()?.packCue('rarity', card.rarity);
    if (rare >= 2) sound()?.packCue('wake', pull.id);
    document.getElementById('unboxStatus').textContent = text('pulled', {
      card: card.name, rarity: rarities[card.rarity].name, finish: pull.finish === 'standard' ? '' : finishes[pull.finish].name,
    });
    // A rare card can finish its animation after a later, ordinary card.
    if (!stage().querySelector('.unbox-card:not([data-state="flipped"])')) {
      await wait(quick ? 150 : 450);
      if (element.open && button.isConnected) revealed();
    }
  }

  async function flipAll() {
    const opening = session;
    actions().innerHTML = '';
    for (let index = 0; session === opening && index < session.pulls.length; index += 1) {
      if (session.flipped.has(index)) continue;
      const last = index === session.pulls.length - 1;
      void flip(index, !last);
      await wait(last ? 0 : 170);
    }
  }

  // A second tap reads the actual card without changing the opened pack,
  // advancing a lesson or marking a second copy as collected.
  function inspectPull(pull) {
    const { id } = pull, card = cards[id], { ability } = AnimythLocale.card(id);
    const detail = document.createElement('dialog');
    detail.className = 'pull-detail';
    detail.setAttribute('aria-label',card.name);
    detail.style.setProperty('--rarity',rarities[card.rarity].color);
    detail.innerHTML = `<div>${collectible(id,{ ...pull, bare:true })}</div>
      <section><p class="pull-kind">${pull.isNew ? text('newBadge') + ' · ' : ''}${rarities[card.rarity].name}${pull.finish === 'standard' ? '' : ' · ' + finishes[pull.finish].name}</p>
      <h2>${card.name}</h2>
      ${ability ? `<strong>${ability.name}</strong><p>${ability.timing} · ${ability.text}</p>` : ''}
      <form method="dialog"><button class="primary kalyra-primary">Back to pack</button></form></section>`;
    document.body.append(detail);
    detail.addEventListener('close', () => detail.remove(), {once:true});
    detail.showModal();
  }

  function revealed() {
    const element = dialog();
    if (element.dataset.phase !== 'cards') return;
    element.dataset.phase = 'revealed';
    session.onRevealed?.();
    for (const button of stage().querySelectorAll('.unbox-card')) {
      const {id} = session.pulls[Number(button.dataset.index)];
      button.disabled = false;
      button.dataset.unbox = 'inspect';
      button.setAttribute('aria-label','Inspect ' + cards[id].name);
    }
    const left = session.remaining();
    const more = left > 0;
    actions().innerHTML = more
      ? `<button type="button" class="primary kalyra-primary" data-unbox="next">${text('nextPackCount', { count: left })}</button>
         ${session.locked ? '' : `<button type="button" class="quiet" data-unbox="close">${text('done')}</button>`}`
      : session.summary
        ? `<button type="button" class="primary kalyra-primary" data-unbox="summary">${text('seeCollection')}</button>`
        : `<button type="button" class="primary kalyra-primary" data-unbox="close">${session.doneLabel}</button>`;
    actions().querySelector('button').focus({ preventScroll: true });
    // The first prize pack a trainer opens pauses once to show what rarity, the edition stamp and foil mean.
    const lesson = Animyth.cardLesson;
    if (lesson && !session.locked && !session.onRevealed && !lesson.packsSeen()) {
      setTimeout(() => { if (session && element.open && element.dataset.phase === 'revealed' && !document.querySelector('.pull-detail[open]')) lesson.packs(Animyth.campaign?.companion?.() ?? 'ombi', () => actions().querySelector('button')?.focus({ preventScroll: true }), { host: element }); }, 900);
    }
  }

  function summary() {
    const element = dialog();
    element.dataset.phase = 'summary';
    session.locked = false;
    document.getElementById('unboxTitle').textContent = text('starterDone');
    document.getElementById('unboxCount').textContent = text('starterDoneHint', { count: session.all.length });
    const order = [...session.all].sort((a, b) => rarities[cards[b.id].rarity].order - rarities[cards[a.id].rarity].order
      || finishes[b.finish].order - finishes[a.finish].order);
    stage().innerHTML = `<div class="unbox-summary">${order.map((pull, index) =>
      `<div class="unbox-summary-card" style="--index:${index}">${collectible(pull.id, { ...pull, compact: true })}</div>`).join('')}</div>`;
    actions().innerHTML = `<button type="button" class="primary kalyra-primary" data-unbox="close">${session.doneLabel}</button>`;
    actions().querySelector('button').focus({ preventScroll: true });
    sound()?.finish(1);
  }

  // next() hands over one pack's pulls and remaining() reports how many sealed packs are left.
  function open({ title, total, next, remaining, onDone, onRevealed, locked = false, summary: withSummary = false, doneLabel = text('done') }) {
    if (session || !remaining()) return false;
    session = { title, total, next, remaining, onDone, onRevealed, locked, summary: withSummary, doneLabel, all: [], pulls: [], flipped: new Set() };
    Animyth.funnel?.mark('first_pack');
    const element = dialog();
    sealed();
    element.showModal();
    return true;
  }

  Animyth.unbox = { open, collectible };
})();
