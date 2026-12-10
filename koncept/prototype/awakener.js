// The player's own Awakener. Built from choices only (never a photo, never typed text), painted by the image
// model, and shown as a card of its own: on the player's side of the board, in Legends, on results and in the menu.
(() => {
  const KEY = 'animyth.awakener.v1', PAINTER = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? 'http://127.0.0.1:8766' : '/painter';
  const A = (globalThis.Animyth ??= {});
  const store = { get() { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } }, set(value) { try { localStorage.setItem(KEY, JSON.stringify(value)); return true; } catch { return false; } } };
  const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  const pick = list => list[Math.floor(Math.random() * list.length)];

  const realms = ['ember', 'tide', 'grove', 'veil', 'bastion', 'lumen'];
  const looks = {
    skin: [['porcelain', '#f6dccb'], ['beige', '#e8bf9d'], ['tan', '#cf9a6b'], ['olive', '#a9774c'], ['brown', '#7b4f32'], ['ebony', '#4a2f22']],
    hair: [['short', 'Short'], ['curly', 'Curls'], ['long', 'Long'], ['braids', 'Braids'], ['ponytail', 'Ponytail'], ['puffs', 'Puffs'], ['bun', 'Bun'], ['scarf', 'Headscarf']],
    color: [['black', '#1d1a1c'], ['brown', '#4b2f22'], ['chestnut', '#8a4b2a'], ['blond', '#e8c66a'], ['copper', '#c8552a'], ['silver', '#e6e8ee'], ['blue', '#2f7fd0'], ['rose', '#e882ad']],
  };
  const firsts = ['Ember', 'Moon', 'Star', 'River', 'Storm', 'Thorn', 'Sun', 'Frost', 'Sky', 'Stone', 'Dawn', 'Shadow', 'Wild', 'Silver', 'Bright', 'Cloud', 'Iron', 'Spark', 'Tide', 'Leaf', 'Mist', 'Gold', 'Swift', 'Brave'];
  const seconds = ['walker', 'keeper', 'heart', 'song', 'runner', 'whisper', 'guard', 'seeker', 'rider', 'weaver', 'finder', 'dancer', 'caller', 'watcher', 'wing', 'bloom', 'shield', 'light', 'wanderer', 'dreamer', 'friend', 'tamer', 'sage', 'spark'];
  const sigils = {
    star: 'M12 1.5c.9 5.6 3 7.7 8.6 8.6v.8c-5.6.9-7.7 3-8.6 8.6h-.8c-.9-5.6-3-7.7-8.6-8.6v-.8c5.6-.9 7.7-3 8.6-8.6Z',
    moon: 'M15.5 2.5a9.5 9.5 0 1 0 6 13.2A8 8 0 0 1 15.500 2.5Z',
    leaf: 'M20.500 3.500C10 3 4 8.500 4 15.500c0 1.400.300 2.700.800 3.800L3 21l1.400.700 1.700-1.800c1.200.700 2.600 1.100 4.100 1.100 7 0 11-6.500 10.300-17.500ZM7.500 17c2-4.500 5-7.500 9-9.500-3 3-5.500 6-7.500 10.500Z',
    wave: 'M2 9c3-4 6-4 8 0s5 4 7 0c1.300-2.300 3-3 5-2v3c-1.500-.800-2.600-.300-3.500 1.200-3 5-7.500 5-10.200 0C7 9 5.500 9 4 11.300L2 13Zm0 7c3-4 6-4 8 0s5 4 7 0c1.300-2.300 3-3 5-2v3c-1.500-.800-2.600-.300-3.500 1.200-3 5-7.500 5-10.200 0C7 16 5.500 16 4 18.300L2 20Z',
    flame: 'M12.500 1.500c.800 5-4.500 6.500-5.500 11.500-.800 4.500 2 8.500 5.500 8.500s6.500-2.800 6.500-7c0-3-1.800-4.800-2.800-5.800 0 2.800-1.700 3.800-1.700 3.800.300-4.500-.500-8.200-2-11Z',
    peak: 'M12 3l4.200 7.200L18.500 7 23 20H1l6.500-11 2.300 3.200Z',
    eye: 'M12 5.500C6.500 5.500 3 9.500 1.500 12c1.500 2.500 5 6.500 10.500 6.500s9-4 10.500-6.500C21 9.500 17.500 5.500 12 5.500Zm0 10.200a3.700 3.700 0 1 1 0-7.400 3.700 3.700 0 0 1 0 7.400Zm0-2a1.700 1.700 0 1 0 0-3.400 1.700 1.700 0 0 0 0 3.400Z',
    wing: 'M22 3C12 3 5 7.500 2.500 15.500l3.700-1.200L4 20.500l4.800-2.300.700 3.300C16 19.500 21 13 22 3ZM9 15c2.500-4 5.500-6.500 9.500-8.500C15 9.500 12.500 12 10.500 16Z',
  };
  const sigilMark = name => `<svg class="awk-sigil-mark" viewBox="0 0 24 24" aria-hidden="true"><path d="${sigils[name] ?? sigils.star}"/></svg>`;
  const nameOf = awakener => `${firsts[awakener.name?.[0]] ?? firsts[0]}${seconds[awakener.name?.[1]] ?? seconds[0]}`;
  const keyOf = look => ['skin', 'hair', 'color', 'realm', 'companion'].map(key => look[key]).join('-');
  const readyPath = look => `assets/awakener/ready/${keyOf(look)}.webp`;
  let ready = [];
  const readyLoaded = fetch('assets/awakener/ready.json').then(r => r.json()).then(list => { ready = list; }).catch(() => {});

  // The layers that make the card alive (depth-card.js): ready-made heroes ship theirs, painted ones get theirs from the painter.
  const layersOf = awakener => awakener.depth && awakener.blink ? { depth: awakener.depth, blink: awakener.blink }
    : awakener.portrait?.includes('assets/awakener/ready/') ? { depth: awakener.portrait.replace('.webp', '-depth.webp'), blink: awakener.portrait.replace('.webp', '-blink.webp') } : null;
  // The Awakened form: the same hero, transformed. Ready-made heroes ship theirs; painted ones get theirs from the painter.
  const awakeOf = awakener => awakener?.awake ? { portrait: awakener.awake, depth: awakener.awakeDepth, blink: awakener.awakeBlink }
    : awakener?.portrait?.includes('assets/awakener/ready/') ? { portrait: awakener.portrait.replace('.webp', '-awake.webp'), depth: awakener.portrait.replace('.webp', '-awake-depth.webp'), blink: awakener.portrait.replace('.webp', '-awake-blink.webp') } : null;
  const transforming = new Set();
  function awakenPortrait(target, after) {
    if (!target?.painted || target.awake || transforming.has(target.portrait)) return;
    const portrait = target.portrait; transforming.add(portrait);
    fetch(`${PAINTER}/awaken`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(choiceOf(target)) })
      .then(response => response.ok ? response.json() : null)
      .then(made => {
        transforming.delete(portrait);
        if (!made?.awake) return;
        const saved = store.get();
        if (saved?.portrait === portrait && !store.set({ ...saved, ...made })) store.set({ ...saved, awake: made.awake });
        after?.();
      }).catch(() => transforming.delete(portrait));
  }
  const choiceOf = awakener => ({ skin: awakener.skin, hair: awakener.hair, color: awakener.color, realm: awakener.realm, companion: awakener.companion, variant: awakener.variant ?? 0 });
  // Asks the painter for the living layers of a painted portrait and stores them on the saved Awakener when they arrive.
  const waking = new Set();
  function wakePortrait(target, after) {
    if (!target.painted || target.depth || waking.has(target.portrait)) return;
    const portrait = target.portrait; waking.add(portrait);
    fetch(`${PAINTER}/living`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(choiceOf(target)) })
      .then(response => response.ok ? response.json() : null)
      .then(made => {
        waking.delete(portrait);
        if (!made?.depth || !made?.blink) return;
        if (target.portrait === portrait) Object.assign(target, made);
        const saved = store.get();
        if (saved && saved.portrait === portrait && !saved.depth) { if (!store.set({ ...saved, ...made })) store.set(saved); refresh(); }
        after?.();
      }).catch(() => waking.delete(portrait));
  }

  // ---- Outfits -----------------------------------------------------------------------------------------------
  // Which outfits this hero owns: their own realm's look, the realms they have healed, and what packs or leagues gave.
  const found = () => A.collection?.read?.().outfits ?? [];
  const leagueAt = id => A.leagues.find(league => league.id === id);
  const league = () => [...A.leagues].reverse().find(step => wins() >= step.wins) ?? A.leagues[0];
  const ownsOutfit = (awakener, id) => id === awakener.realm || found().includes(id) || Boolean(A.outfits[id]?.realm && A.campaign?.healed?.(id)) || Boolean(A.outfits[id]?.league && wins() >= leagueAt(A.outfits[id].league).wins) || (A.outfits[id]?.rival != null && (A.rival?.league?.() ?? -1) >= A.outfits[id].rival);
  // On a game portal the outfit and artifact pictures are not in the package: the very same files come from our own server.
  const far = path => A.portal?.active ? (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? 'http://127.0.0.1:8766/art/' : 'https://animyth.wecode.dev/painter/art/') + path : path;
  A.farArt = far;
  const outfitArt = (awakener, id) => id === awakener.realm || !awakener.portrait?.includes('assets/awakener/ready/') ? null : far(awakener.portrait.replace('.webp', `-o-${id}.webp`));
  // The hero as they are dressed now. A ready-made hero has every outfit painted; a painted hero keeps the one they wear.
  function worn(awakener) {
    const id = awakener?.outfit;
    if (!id || id === awakener.realm || !A.outfits?.[id] || !ownsOutfit(awakener, id)) return awakener;
    if (awakener.portrait?.includes('assets/awakener/ready/')) return { ...awakener, portrait: outfitArt(awakener, id), plain: awakener.portrait };
    return awakener.worn?.id === id ? { ...awakener, portrait: awakener.worn.portrait, depth: awakener.worn.depth, blink: awakener.worn.blink, plain: awakener.portrait } : awakener;
  }
  const dressing = new Set();
  // A painted hero's outfit is painted by the hosted painter from their own portrait, and kept with the hero.
  function dressPainted(id, after) {
    const saved = store.get();
    if (!saved?.painted || saved.worn?.id === id || dressing.has(id)) return;
    dressing.add(id);
    fetch(`${PAINTER}/outfit`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...choiceOf(saved), outfit: id }) })
      .then(response => response.ok ? response.json() : null)
      .then(made => {
        dressing.delete(id);
        const now = store.get();
        if (made?.portrait && now?.portrait === saved.portrait && now.outfit === id) { if (!store.set({ ...now, worn: { id, ...made } })) store.set({ ...now, worn: { id, portrait: made.portrait } }); }
        // Not sewn true to the child: they keep the look they had, and the outfit stays theirs to try again.
        else if (!made?.portrait && now?.outfit === id) store.set({ ...now, outfit: now.worn?.id ?? null });
        after?.(Boolean(made?.portrait));
      }).catch(() => { dressing.delete(id); const now = store.get(); if (now?.outfit === id) store.set({ ...now, outfit: now.worn?.id ?? null }); after?.(false); });
  }
  const tierName = { rare: 'Rare', epic: 'Epic', legendary: 'Legendary' };
  function outfitRows(awakener, fresh = null) {
    const wearing = awakener.outfit && ownsOutfit(awakener, awakener.outfit) ? awakener.outfit : awakener.realm;
    const order = [awakener.realm, ...Object.keys(A.outfits).filter(id => id !== awakener.realm)];
    const how = id => A.outfits[id].chapter ? (A.outfits[id].chapter > (A.rival?.chapter?.() ?? 1) ? `Chapter ${A.outfits[id].chapter} of the rival matches brings it` : `Win it in rival matches: three matches a week earn one piece, and three pieces make the outfit`) : A.outfits[id].league ? `Reach the ${leagueAt(A.outfits[id].league).name} (${leagueAt(A.outfits[id].league).wins} wins) or the ${A.rival?.leagues?.[A.outfits[id].rival] ?? 'higher'} league in rival matches, or find it very rarely in a pack` : `Heal ${A.factions[id].name}, or find it in a pack`;
    const told = A.outfits[wearing], ready = awakener.portrait?.includes('assets/awakener/ready/');
    return `<div class="awk-outfits">${order.map(id => {
      const item = A.outfits[id], own = ownsOutfit(awakener, id), art = ready ? (id === awakener.realm ? awakener.portrait : outfitArt(awakener, id)) : id === awakener.realm ? awakener.portrait : awakener.worn?.id === id ? awakener.worn.portrait : null;
      return `<button type="button" class="awk-outfit" data-outfit="${id}" data-rarity="${item.rarity}" aria-pressed="${id === wearing}" aria-label="${item.name}, ${tierName[item.rarity]}. ${own ? 'Yours' : how(id)}"${own ? '' : ' data-locked'}${id === fresh ? ' data-fresh' : ''}>
        <span class="awk-outfit-art">${art ? `<img alt="" loading="lazy" src="${art}">` : `<img alt="" loading="lazy" src="${awakener.portrait}"><i style="--faction:${item.realm ? A.factions[item.realm].color : id === 'dragonscale' ? '#d2452c' : '#5f6dff'}"></i>`}</span><strong>${item.name}</strong><small>${tierName[item.rarity]}</small></button>`;
    }).join('')}</div><p class="awk-outfit-told" data-rarity="${A.outfits[fresh ?? wearing].rarity}">${fresh && !ownsOutfit(awakener, fresh) ? `<strong>${A.outfits[fresh].name}</strong> ${how(fresh)}.` : `You wear the <strong>${told.name}</strong>.`}</p>`;
  }
  // A new outfit, from a pack or a healed realm: shown on the hero at once, to wear or keep.
  function gotOutfit(id) {
    const awakener = store.get(), item = A.outfits?.[id];
    if (!awakener || !item) return;
    const art = outfitArt(awakener, id), dialog = document.createElement('dialog');
    dialog.className = 'awk-dialog awk-got'; dialog.dataset.rarity = item.rarity;
    dialog.innerHTML = `<p class="awk-got-tier">${tierName[item.rarity]} outfit</p><h3>${item.name}</h3><div class="awk-got-art">${art ? `<img alt="" src="${art}">` : `<img alt="" src="${awakener.portrait}"><span>Your painter sews it for you when you wear it.</span>`}</div>
      <div class="awk-actions"><button type="button" class="quiet" data-close>Keep it for later</button><button type="button" class="awk-next" data-wear>Wear it</button></div>`;
    document.body.append(dialog); dialog.showModal();
    if (!A.soundscape?.cue?.('outfit-found')) A.soundscape?.finish?.(1);
    dialog.addEventListener('click', event => {
      if (event.target.closest('[data-wear]')) {
        store.set({ ...store.get(), outfit: id });
        // The Awakener page, if it is open behind, turns to the new outfit too.
        const turn = () => { const now = store.get(), holder = document.querySelector('.awk-holder'), list = document.querySelector('.awk-outfit-list'); if (holder) { holder.innerHTML = card(now, { tilt: true }); A.depthCard?.scan?.(holder); } if (list) list.innerHTML = outfitRows(now); refresh(); };
        if (!art) dressPainted(id, turn);
        turn(); dialog.close();
      }
      else if (event.target === dialog || event.target.closest('[data-close]')) dialog.close();
    });
    dialog.addEventListener('close', () => dialog.remove());
  }

  function card(awakener, { tilt = false, small = false } = {}) {
    awakener = worn(awakener);
    const faction = A.factions[awakener.realm] ?? A.factions.ember, name = nameOf(awakener);
    const colours = `--faction:${faction.color};--rarity:${A.rarities?.legendary?.color ?? '#f3c672'}`;
    const living = small ? null : layersOf(awakener);
    return `<div class="grand-card awk-card${small ? ' awk-small' : ''}${living ? ' is-alive' : ''}"${tilt ? ' data-depth-host' : ''} data-rarity="legendary" data-finish="standard" data-edition="first" style="${colours}" role="img" aria-label="${name}, Awakener of ${faction.name}">
      <span class="grand-aura" aria-hidden="true"></span>
      <div class="mini-card framed game-card kc" data-rarity="legendary" data-finish="standard" style="${colours}">
        <span class="artwork"${living ? ` data-depth="awakener" data-depth-map="${living.depth}" data-depth-blink="${living.blink}"` : ''} style="--portrait-anchor:50% 28%;--portrait-zoom:1" aria-hidden="true"><img alt="" src="${awakener.portrait}"></span>
        <span class="card-finish" aria-hidden="true"></span>
        <span class="mini-gem" aria-hidden="true"></span>
        <span class="mini-top" aria-hidden="true"><span class="mini-cost awk-sigil">${sigilMark(awakener.sigil)}</span><span class="mini-top-name" style="--len:${name.length}">${name}</span>${icon(faction.mark)}</span>
        <span class="mini-bottom" aria-hidden="true"><span class="awk-rank">Awakener <i>of ${faction.name}</i></span></span>
        <span class="card-seal" aria-hidden="true"><b>1</b><i>st</i></span>
        <span class="grand-glare" aria-hidden="true"></span>
      </div>
    </div>`;
  }

  // ---- The creator -------------------------------------------------------------------------------------------
  function create({ companion, first = false, done, at = 0, back: goBack } = {}) {
    const pal = A.cards[companion] && ['ombi', 'mossum', 'rillik'].includes(companion) ? companion : (A.intro?.companion?.() && ['ombi', 'mossum', 'rillik'].includes(A.intro.companion()) ? A.intro.companion() : 'ombi');
    const before = store.get();
    const draft = before ? { ...before } : { skin: 'tan', hair: 'curly', color: 'chestnut', realm: A.cards[pal].faction, companion: pal, sigil: 'star', name: [Math.floor(Math.random() * firsts.length), Math.floor(Math.random() * seconds.length)], portrait: '' };
    draft.companion = before?.companion ?? pal;
    let step = before?.portrait ? Math.min(3, Math.max(0, at)) : 0, painter = false, painting = false, paints = 0, mode = 'gallery';
    if (step === 3) draft.born ??= new Date().toISOString();
    const root = document.createElement('section');
    root.className = 'awk'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', 'Create your Awakener'); root.tabIndex = -1;
    root.innerHTML = `
      <div class="awk-stage">
        <div class="awk-preview"><div class="awk-holder"></div><p class="awk-painting" hidden><span></span>The chronicler is painting you…</p></div>
        <div class="awk-panel">
          <p class="awk-kicker"></p>
          <h2></h2>
          <div class="awk-body"></div>
          <div class="awk-actions"><button type="button" class="quiet awk-back">Back</button><button type="button" class="awk-next">Next</button></div>
        </div>
      </div>
      ${first ? '' : '<button type="button" class="quiet awk-close" aria-label="Close">Close</button>'}`;
    document.body.append(root);
    document.body.classList.add('awk-open');
    const holder = root.querySelector('.awk-holder'), body = root.querySelector('.awk-body'), next = root.querySelector('.awk-next'), back = root.querySelector('.awk-back');
    fetch(`${PAINTER}/health`).then(r => { painter = r.ok; if (step === 0) render(); }).catch(() => {});

    const closest = () => {
      const score = look => (look.realm === draft.realm ? 8 : 0) + (look.skin === draft.skin ? 4 : 0) + (look.companion === draft.companion ? 2 : 0) + (look.hair === draft.hair ? 1 : 0);
      return [...ready].sort((a, b) => score(b) - score(a))[0];
    };
    const preview = () => {
      root.style.setProperty('--faction', (A.factions[draft.realm] ?? A.factions.ember).color);
      if (!draft.portrait) { const look = closest(); if (look) draft.portrait = readyPath(look); }
      holder.innerHTML = draft.portrait ? card(draft, { tilt: true }) : '';
    };
    const swatches = (key, label) => `<fieldset class="awk-row"><legend>${label}</legend><div class="awk-swatches">${looks[key].map(([id, colour]) => `<button type="button" data-set="${key}" data-value="${id}" aria-pressed="${draft[key] === id}" aria-label="${id}" style="--swatch:${colour}"></button>`).join('')}</div></fieldset>`;
    const chips = (key, label, list) => `<fieldset class="awk-row"><legend>${label}</legend><div class="awk-chips">${list.map(([id, text, colour]) => `<button type="button" data-set="${key}" data-value="${id}" aria-pressed="${draft[key] === id}"${colour ? ` style="--chip:${colour}"` : ''}>${text}</button>`).join('')}</div></fieldset>`;
    const realmChips = () => chips('realm', 'Your realm', realms.map(id => [id, `${icon(A.factions[id].mark)}${A.factions[id].name}`, A.factions[id].color]));

    function render() {
      const titles = [['Step 1 of 3 · Your look', 'Who are you, Awakener?'], ['Step 2 of 3 · Your name', 'What do they call you?'], ['Step 3 of 3 · Your sigil', 'Choose your mark'], ['Your card', `Welcome, ${nameOf(draft)}`]];
      root.dataset.step = step;
      root.querySelector('.awk-kicker').textContent = titles[step][0];
      root.querySelector('h2').textContent = titles[step][1];
      back.hidden = step === 0 ? !goBack : step === 3 && !first;
      next.textContent = step === 2 ? 'Make my card' : step === 3 ? (first ? 'Enter Kalyra' : 'Done') : 'Next';
      preview();
      next.disabled = painting || !draft.portrait;
      if (step === 0 && mode === 'gallery') {
        const list = ready.filter(look => look.realm === draft.realm);
        body.innerHTML = `${realmChips()}
          <div class="awk-gallery">${list.map(look => `<button type="button" data-ready="${keyOf(look)}" aria-pressed="${draft.portrait === readyPath(look)}"><img alt="" loading="lazy" src="${readyPath(look)}"></button>`).join('')}
            <button type="button" class="awk-own" data-own ${painter ? '' : 'disabled'}><span>${sigilMark('star')}</span><strong>Paint my own</strong><em>${painter ? 'Choose every detail' : 'The painter is resting'}</em></button></div>`;
      } else if (step === 0) {
        body.innerHTML = `${realmChips()}${swatches('skin', 'Skin')}${chips('hair', 'Hair', looks.hair)}${draft.hair === 'scarf' ? '' : swatches('color', 'Hair colour')}
          <div class="awk-paint"><button type="button" class="awk-next awk-paint-go" data-paint ${painting || paints >= 4 ? 'disabled' : ''}>${painting ? 'Painting…' : paints ? 'Paint again' : 'Paint my portrait'}</button><button type="button" class="quiet" data-gallery>Ready-made heroes</button></div>
          <p class="awk-fine" data-status>${paints >= 4 ? 'That was the last painting for now. Pick the one you like.' : 'Painting takes about half a minute.'}</p>`;
      } else if (step === 1) {
        body.innerHTML = `<div class="awk-name"><div class="awk-wheel" data-wheel="0">${firsts.map((word, index) => `<button type="button" data-word="0" data-index="${index}" aria-pressed="${draft.name[0] === index}">${word}</button>`).join('')}</div>
          <div class="awk-wheel" data-wheel="1">${seconds.map((word, index) => `<button type="button" data-word="1" data-index="${index}" aria-pressed="${draft.name[1] === index}">${word}</button>`).join('')}</div></div>
          <div class="awk-paint"><button type="button" class="quiet" data-shuffle>Surprise me</button></div>`;
        body.querySelectorAll('[aria-pressed="true"]').forEach(button => button.scrollIntoView({ block: 'center' }));
      } else if (step === 2) {
        body.innerHTML = `<div class="awk-sigils">${Object.keys(sigils).map(name => `<button type="button" data-sigil="${name}" aria-pressed="${draft.sigil === name}" aria-label="${name}">${sigilMark(name)}</button>`).join('')}</div>
          <p class="awk-fine">Your sigil marks your card and your banner.</p>`;
      } else {
        body.innerHTML = `<p class="awk-welcome">Awakener of ${A.factions[draft.realm].name}, with ${A.cards[draft.companion].name} at your side.</p>
          <ul class="awk-facts"><li><b>First Edition</b> card, made ${new Date(draft.born).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</li><li>It stands on your side of every battle</li><li>You can change your look any time</li></ul>`;
      }
    }

    async function paint() {
      if (painting) return;
      painting = true; paints++;
      root.classList.add('painting'); root.querySelector('.awk-painting').hidden = false;
      render();
      A.funnel?.mark?.('awakener_painted');
      try {
        const response = await fetch(`${PAINTER}/paint`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ skin: draft.skin, hair: draft.hair, color: draft.color, realm: draft.realm, companion: draft.companion, variant: paints - 1 }) });
        if (!response.ok) throw new Error('painter');
        const blob = await response.blob();
        draft.portrait = await new Promise((resolve, reject) => { const reader = new FileReader(); reader.onload = () => resolve(reader.result); reader.onerror = reject; reader.readAsDataURL(blob); });
        draft.painted = true; draft.variant = paints - 1; delete draft.depth; delete draft.blink;
        wakePortrait(draft, () => { if (root.isConnected) preview(); });
        root.classList.add('painted'); setTimeout(() => root.classList.remove('painted'), 1600);
      } catch {
        draft.portrait = ''; paints = Math.max(0, paints - 1);
        setTimeout(() => { const status = root.querySelector('[data-status]'); if (status) status.textContent = 'The painter could not finish. Here is a hero close to yours.'; }, 0);
      }
      painting = false;
      root.classList.remove('painting'); root.querySelector('.awk-painting').hidden = true;
      render();
    }

    function finish() {
      const saved = { ...draft };
      if (!store.set(saved)) { const look = closest(); if (look) { saved.portrait = readyPath(look); store.set(saved); } }
      A.funnel?.mark?.('awakener_made');
      root.classList.add('leaving');
      document.body.classList.remove('awk-open');
      setTimeout(() => root.remove(), 600);
      refresh();
      done?.(saved);
    }

    root.addEventListener('click', event => {
      const target = event.target.closest('button');
      if (!target || target.disabled) return;
      if (target.matches('.awk-close')) { root.remove(); document.body.classList.remove('awk-open'); return; }
      if (target.dataset.set) {
        draft[target.dataset.set] = target.dataset.value;
        if (mode === 'gallery' || !draft.painted) { draft.portrait = ''; delete draft.depth; delete draft.blink; }
        if (mode === 'gallery') draft.painted = false;
        render(); return;
      }
      if (target.dataset.ready) {
        const look = ready.find(item => keyOf(item) === target.dataset.ready);
        Object.assign(draft, { skin: look.skin, hair: look.hair, color: look.color, realm: look.realm, portrait: readyPath(look), painted: false, depth: undefined, blink: undefined });
        render(); return;
      }
      if ('own' in target.dataset) { mode = 'own'; render(); return; }
      if ('gallery' in target.dataset) { mode = 'gallery'; render(); return; }
      if ('paint' in target.dataset) { paint(); return; }
      if (target.dataset.word) { draft.name[Number(target.dataset.word)] = Number(target.dataset.index); render(); return; }
      if ('shuffle' in target.dataset) { draft.name = [Math.floor(Math.random() * firsts.length), Math.floor(Math.random() * seconds.length)]; render(); return; }
      if (target.dataset.sigil) { draft.sigil = target.dataset.sigil; render(); return; }
      if (target.matches('.awk-back')) {
        if (step === 0) { if (goBack) { root.remove(); document.body.classList.remove('awk-open'); goBack(); } return; }
        root.classList.remove('reveal'); step--; render(); return;
      }
      if (target.matches('.awk-next')) {
        if (step === 2) { draft.born ??= new Date().toISOString(); root.classList.add('reveal'); A.soundscape?.cue?.('pack-rarity-legendary'); }
        if (step === 3) { finish(); return; }
        step++; render();
        root.querySelector('.awk-next:not(.awk-paint-go)').focus({ preventScroll: true });
      }
    });
    readyLoaded.then(() => { render(); root.focus({ preventScroll: true }); });
  }

  // ---- Gifts: what the Awakener brings to a battle ------------------------------------------------------------
  const wins = () => A.collection?.read?.().wins ?? 0;
  const openSlots = () => (A.giftSlots ?? []).filter(([, need]) => wins() >= need);
  // The gifts in play: the chosen one in every open slot, or that slot's first gift until the player chooses.
  const chosen = (awakener = store.get()) => awakener ? openSlots().map(([slot]) => A.gifts[slot][awakener.gifts?.[slot]] ? awakener.gifts[slot] : Object.keys(A.gifts[slot])[0]) : [];
  const giftArt = id => `assets/awakener/gifts/${id}.webp`;
  // Each gift is a relic: a painted object you can see, pick up and carry into battle.
  function giftRows(awakener, fresh = null) {
    const picked = chosen(awakener);
    return (A.giftSlots ?? []).map(([slot, need, label, when]) => {
      const open = wins() >= need, held = picked.find(id => A.gifts[slot][id]), gift = A.gifts[slot][held];
      return `<fieldset class="awk-gifts" data-slot="${slot}"${open ? '' : ' disabled'}><legend>${label}<small>${open ? when : `Opens at ${need} wins · you have ${wins()}`}</small></legend>
        <div class="awk-relics">${Object.entries(A.gifts[slot]).map(([id, item]) => `<button type="button" class="awk-relic" data-gift="${id}" aria-pressed="${open && id === held}" aria-label="${item.name}. ${item.text}"${id === fresh ? ' data-fresh' : ''}><img alt="" loading="lazy" src="${giftArt(id)}"><span>${item.name}</span></button>`).join('')}</div>
        ${open && gift ? `<div class="awk-relic-told"${held === fresh ? ' data-fresh' : ''}><img alt="" src="${giftArt(held)}"><p><strong>${gift.name}</strong>${gift.text}</p></div>`
          : `<p class="awk-gift-text">Win ${Math.max(1, need - wins())} more ${need - wins() === 1 ? 'battle' : 'battles'} to open these gifts.</p>`}</fieldset>`;
    }).join('');
  }
  // The relics in hand, small, under the Awakener's card.
  // ---- The Call: one great move a match --------------------------------------------------------------------
  const CALL_OPENS = 2, callArt = id => `assets/awakener/calls/${id}.webp`;
  // A chapter's Call opens by playing rival matches in that chapter; once the chapter is over it is open to everyone.
  const callOpen = id => !A.calls[id]?.chapter || (A.rival?.calls?.() ?? []).includes(id);
  const calling = awakener => A.calls?.[awakener?.call] && callOpen(awakener.call) ? awakener.call : 'guard';
  const callLock = id => { const at = A.rival?.callProgress?.(id), left = at ? Math.max(1, at.needed - at.played) : null; return `Chapter ${A.calls[id].chapter}'s Call. ${left ? `Play ${left} more rival ${left === 1 ? 'match' : 'matches'} to open it.` : 'Play ten rival matches in the Rival Arena to open it.'}`; };
  function callRow(awakener, fresh = null, peek = null) {
    const open = wins() >= CALL_OPENS, held = calling(awakener), told = A.calls[peek ?? held], left = CALL_OPENS - wins();
    return `<fieldset class="awk-gifts awk-call"${open ? '' : ' disabled'}><legend>Choose one<small>${open ? 'Once a match, from round 2' : `Opens at ${CALL_OPENS} wins · you have ${wins()}`}</small></legend>
      <div class="awk-relics awk-calls">${Object.entries(A.calls).map(([id, item]) => `<button type="button" class="awk-relic" data-call="${id}" aria-pressed="${open && id === held}" aria-label="${item.name}. ${item.text}${callOpen(id) ? '' : ` Locked. ${callLock(id)}`}"${id === fresh ? ' data-fresh' : ''}${callOpen(id) ? '' : ' data-locked'}${item.chapter ? ` data-chapter="${item.chapter}"` : ''}><img alt="" loading="lazy" src="${callArt(id)}"><span>${item.name}</span></button>`).join('')}</div>
      ${open ? `<div class="awk-relic-told"${fresh || peek ? ' data-fresh' : ''}><img alt="" src="${callArt(peek ?? held)}"><p><strong>${told.name}</strong>${told.text}${peek ? `<em class="awk-call-lock">${callLock(peek)}</em>` : ''}</p></div>`
        : `<p class="awk-gift-text">Win ${left} more ${left === 1 ? 'battle' : 'battles'} to open your Call.</p>`}</fieldset>`;
  }

  // ---- The Forge: your own artifact -----------------------------------------------------------------------
  const forgeOpen = () => (A.campaign?.healedCount?.() ?? 0) >= 1;
  const artifactArt = made => far(`assets/awakener/forge/${made.material}-${made.shape}-${made.realm}.webp`);
  const artifactName = made => `${A.forge.names[0][made.name?.[0]] ?? A.forge.names[0][0]}${A.forge.names[1][made.name?.[1]] ?? A.forge.names[1][0]}`;
  const validArtifact = made => Boolean(made && A.forge.materials[made.material] && A.forge.shapes[made.shape] && A.forge.realms.includes(made.realm));
  function artifactRow(awakener, fresh = false) {
    const made = validArtifact(awakener.artifact) ? awakener.artifact : null;
    if (!forgeOpen()) return `<div class="awk-artifact is-locked"><span class="awk-anvil" aria-hidden="true"></span><p><strong>The Forge</strong>Wake your first Warden, and the Forge opens. There you make an artifact that is yours alone.</p></div>`;
    return made ? `<div class="awk-artifact"${fresh ? ' data-fresh' : ''}><img alt="" src="${artifactArt(made)}"><p><strong>${artifactName(made)}</strong>${A.forge.materials[made.material]} ${A.forge.shapes[made.shape].toLowerCase()} of ${A.factions[made.realm].name}. Your Call shines from it.</p><button type="button" class="quiet" data-forge>Reforge</button></div>`
      : `<div class="awk-artifact is-empty"><span class="awk-anvil" aria-hidden="true"></span><p><strong>The Forge is open</strong>Make an artifact that is yours alone. Your Call will shine from it.</p><button type="button" class="awk-next" data-forge>Forge it</button></div>`;
  }
  function openForge(after) {
    const saved = store.get(), names = A.forge.names;
    const draft = validArtifact(saved.artifact) ? { ...saved.artifact, name: [...(saved.artifact.name ?? [0, 0])] }
      : { material: 'gold', shape: 'owl', realm: A.forge.realms.includes(saved.realm) ? saved.realm : 'ember', name: [Math.floor(Math.random() * names[0].length), Math.floor(Math.random() * names[1].length)] };
    const dialog = document.createElement('dialog');
    dialog.className = 'awk-dialog awk-forge';
    const wheel = (key, label, options) => `<fieldset class="forge-wheel"><legend>${label}</legend><div class="forge-row" data-key="${key}">${options.map(([id, text]) => `<button type="button" data-pick="${id}" aria-pressed="${draft[key] === id}" aria-label="${text}"><img alt="" loading="lazy" src="${artifactArt({ ...draft, [key]: id })}"><span>${text}</span></button>`).join('')}</div></fieldset>`;
    const words = index => `<div class="awk-wheel forge-words" data-wheel="${index}">${names[index].map((word, at) => `<button type="button" data-word="${index}" data-index="${at}" aria-pressed="${draft.name[index] === at}">${word}</button>`).join('')}</div>`;
    const draw = () => {
      dialog.querySelector('.forge-wheels').innerHTML = wheel('material', 'What it is made of', Object.entries(A.forge.materials)) + wheel('shape', 'Its shape', Object.entries(A.forge.shapes))
        + wheel('realm', 'The realm inside it', A.forge.realms.map(id => [id, A.factions[id].name])) + `<fieldset class="forge-wheel"><legend>Its name</legend><div class="awk-name">${words(0)}${words(1)}</div></fieldset>`;
      dialog.querySelector('.forge-art').src = artifactArt(draft);
      dialog.querySelector('.forge-title').textContent = artifactName(draft);
      dialog.querySelector('.forge-kind').textContent = `${A.forge.materials[draft.material]} ${A.forge.shapes[draft.shape].toLowerCase()} of ${A.factions[draft.realm].name}`;
      for (const pressed of dialog.querySelectorAll('.forge-row [aria-pressed="true"], .forge-words [aria-pressed="true"]')) pressed.scrollIntoView({ block: 'nearest', inline: 'center' });
    };
    dialog.innerHTML = `<div class="forge-sheet"><div class="forge-stage"><div class="forge-glow" aria-hidden="true"></div><img class="forge-art" alt=""><div class="forge-sparks" aria-hidden="true">${'<i></i>'.repeat(14)}</div>
        <strong class="forge-title"></strong><span class="forge-kind"></span></div><div class="forge-wheels"></div></div>
      <div class="awk-actions"><button type="button" class="quiet" data-close>Not now</button><button type="button" class="awk-next forge-strike" data-strike>Forge it</button></div>`;
    document.body.append(dialog);
    draw();
    dialog.showModal();
    let striking = false;
    dialog.addEventListener('click', event => {
      if (striking) return;
      if (event.target === dialog || event.target.closest('[data-close]')) dialog.close();
      const pick = event.target.closest('[data-pick]'), word = event.target.closest('[data-word]');
      if (pick) { draft[pick.parentElement.dataset.key] = pick.dataset.pick; draw(); A.soundscape?.cue?.('ui-select'); }
      if (word) { draft.name[Number(word.dataset.word)] = Number(word.dataset.index); draw(); A.soundscape?.cue?.('ui-select'); }
      if (event.target.closest('[data-strike]')) {
        // Three blows of the hammer, a flash, and it is yours.
        striking = true;
        dialog.classList.add('is-striking');
        const quick = matchMedia('(prefers-reduced-motion: reduce)').matches;
        for (const at of quick ? [] : [0, 420, 840]) setTimeout(() => { if (!A.soundscape?.cue?.('forge-strike')) A.soundscape?.placement?.('land'); }, at);
        setTimeout(() => {
          store.set({ ...store.get(), artifact: draft });
          dialog.classList.remove('is-striking'); dialog.classList.add('is-forged'); if (!A.soundscape?.cue?.('forge-born')) A.soundscape?.finish?.(1);
          dialog.querySelector('.awk-actions').innerHTML = '<button type="button" class="awk-next" data-close>It is mine</button>';
          striking = false; after?.(true);
        }, quick ? 60 : 1500);
      }
    });
    dialog.addEventListener('close', () => dialog.remove());
  }

  const carried = awakener => `<div class="awk-carried" aria-label="The relics you carry">${chosen(awakener).map(id => `<img alt="${Object.values(A.gifts).find(set => set[id])[id].name}" src="${giftArt(id)}">`).join('')}${validArtifact(awakener.artifact) ? `<img class="awk-carried-artifact" alt="${artifactName(awakener.artifact)}" src="${artifactArt(awakener.artifact)}">` : ''}</div>`;

  // ---- Where the Awakener shows up ---------------------------------------------------------------------------
  // The form the hero page last showed. The globe shows the same hero, so the two never disagree.
  let awakeShown = false;
  const showing = () => { const saved = store.get(), awake = awakeShown ? awakeOf(saved) : null; return !saved ? null : awake ? { ...saved, ...awake, painted: false, outfit: null, awakened: true } : { ...worn(saved), outfit: null }; };
  function showCard() {
    const awakener = store.get();
    if (!awakener) { create({}); return; }
    if (awakeShown) { awakeShown = false; A.world?.refresh?.(); }
    const dialog = document.createElement('dialog');
    dialog.className = 'awk-dialog';
    dialog.innerHTML = `<div class="awk-sheet"><div class="awk-side"><div class="awk-holder">${card(awakener, { tilt: true })}</div>
      <p class="awk-welcome">Awakener of ${A.factions[awakener.realm].name}, with ${A.cards[awakener.companion]?.name ?? 'a friend'} at your side.</p>${awakeOf(awakener) && wins() >= CALL_OPENS ? `<button type="button" class="awk-awaken" data-awaken aria-pressed="false"><i aria-hidden="true"></i><span>Awakened form</span></button>` : ''}${carried(awakener)}</div>
      <div class="awk-build"><h3>Your outfits <span class="awk-league" data-league="${league().id}">${league().name}</span></h3><p class="awk-fine">The rarer the outfit, the wilder it is. Heal a realm to earn its outfit, climb the leagues for the wildest, or find one in a pack.</p><div class="awk-outfit-list">${outfitRows(awakener)}</div><div class="awk-artifact-slot">${artifactRow(awakener)}</div><h3>Your Call</h3><p class="awk-fine">Your one great move in a match. Lay it on a bridge together with your cards: it is shown with them and lands before the legends fight.</p><div class="awk-call-list">${callRow(awakener)}</div>
      <h3>Your gifts</h3><p class="awk-fine">Carry one gift from each row into battle. Every gift is as strong as the others; they change how you play. A change counts from your next battle.</p><div class="awk-gift-list">${giftRows(awakener)}</div></div></div>
      <div class="awk-actions"><button type="button" class="quiet" data-change>Change my look</button><button type="button" class="awk-next" data-close>Close</button></div>`;
    document.body.append(dialog);
    dialog.showModal();
    dialog.addEventListener('click', event => {
      if (event.target === dialog || event.target.closest('[data-close]')) dialog.close();
      if (event.target.closest('[data-change]')) { dialog.close(); create({}); }
      const dress = event.target.closest('[data-outfit]');
      if (dress) {
        const id = dress.dataset.outfit, saved = store.get(), list = dialog.querySelector('.awk-outfit-list'), holder = dialog.querySelector('.awk-holder');
        const show = () => { const now = store.get(); list.innerHTML = outfitRows(now, id); holder.innerHTML = card(now, { tilt: true }); A.depthCard?.scan?.(holder); refresh(); };
        if (!ownsOutfit(saved, id)) { list.innerHTML = outfitRows(saved, id); A.soundscape?.cue?.('ui-select'); }
        else {
          store.set({ ...saved, outfit: id === saved.realm ? null : id });
          dialog.querySelector('[data-awaken]')?.setAttribute('aria-pressed', 'false'); holder.classList.remove('is-awake'); awakeShown = false;
          holder.classList.add('is-turning'); setTimeout(() => { show(); holder.classList.remove('is-turning'); }, 240);
          if (saved.painted && id !== saved.realm && saved.worn?.id !== id) {
            // The painter sews it from the child's own portrait; that takes about a minute.
            const say = text => { const told = dialog.querySelector('.awk-outfit-told'); if (told) told.innerHTML = text; };
            setTimeout(() => { say(`<span class="awk-sewing"></span>Your painter is sewing the <strong>${A.outfits[id].name}</strong> for you. It takes about a minute.`); holder.classList.add('is-sewing'); }, 260);
            dressPainted(id, done => { holder.classList.remove('is-sewing'); show(); if (!done) say(`The <strong>${A.outfits[id].name}</strong> did not come out true to you this time, so you keep your look. It is still yours: try again later.`); });
          }
          A.soundscape?.cue?.('ui-select');
        }
      }
      if (event.target.closest('[data-forge]')) openForge(fresh => { const slot = dialog.querySelector('.awk-artifact-slot'); if (slot) slot.innerHTML = artifactRow(store.get(), fresh); const row = dialog.querySelector('.awk-carried'); if (row) row.outerHTML = carried(store.get()); });
      const turn = event.target.closest('[data-awaken]');
      if (turn) {
        // The same hero, awake: the card turns to the form that rises when the Call is made.
        const on = turn.getAttribute('aria-pressed') !== 'true', saved = store.get(), holder = dialog.querySelector('.awk-holder');
        turn.setAttribute('aria-pressed', String(on));
        holder.classList.add('is-turning');
        setTimeout(() => { holder.innerHTML = card(on ? { ...saved, ...awakeOf(saved), painted: false, outfit: null } : saved, { tilt: true }); holder.classList.toggle('is-awake', on); holder.classList.remove('is-turning'); A.depthCard?.scan?.(holder); awakeShown = on; A.world?.refresh?.(); }, 260);
        A.soundscape?.cue?.('ui-select');
      }
      const picked = event.target.closest('[data-call]');
      if (picked && !picked.closest('fieldset').disabled) {
        // A locked chapter Call can be looked at, with how to open it; it is not chosen.
        const locked = !callOpen(picked.dataset.call);
        if (!locked) store.set({ ...store.get(), call: picked.dataset.call });
        dialog.querySelector('.awk-call-list').innerHTML = locked ? callRow(store.get(), null, picked.dataset.call) : callRow(store.get(), picked.dataset.call);
        A.soundscape?.cue?.('ui-select');
      }
      const gift = event.target.closest('[data-gift]');
      if (gift && !gift.closest('fieldset').disabled) {
        const saved = store.get();
        saved.gifts = { ...saved.gifts, [gift.closest('fieldset').dataset.slot]: gift.dataset.gift };
        store.set(saved);
        dialog.querySelector('.awk-gift-list').innerHTML = giftRows(saved, gift.dataset.gift);
        dialog.querySelector('.awk-carried')?.replaceWith(Object.assign(document.createElement('div'), { innerHTML: carried(saved) }).firstElementChild);
        A.soundscape?.cue?.('ui-select');
      }
    });
    dialog.addEventListener('close', () => dialog.remove());
  }

  function refresh() {
    const plain = store.get(), awakener = plain ? worn(plain) : plain;
    if (plain) wakePortrait(plain);
    // A painted hero gets their Awakened form once they have a Call to rise for.
    if (plain?.painted && plain.depth && wins() >= CALL_OPENS) awakenPortrait(plain);
    const chip = document.getElementById('openAwakener');
    if (chip) chip.innerHTML = awakener
      ? `<span class="awk-face"><img alt="" src="${awakener.portrait}"></span><span class="awk-chip-name">${nameOf(awakener)}</span>`
      : `<span class="awk-face awk-face-empty">${sigilMark('star')}</span><span class="awk-chip-name">Create your Awakener</span>`;
    // The hero on the globe wears what the hero wears here.
    A.world?.refresh?.();
    const you = document.querySelector('.team-you');
    if (you && awakener) {
      const emblem = you.querySelector('.team-emblem'), title = you.querySelector('h2');
      emblem.classList.add('team-awakener'); emblem.innerHTML = `<img alt="" src="${awakener.portrait}">`;
      emblem.style.setProperty('--faction', A.factions[awakener.realm].color);
      title.removeAttribute('data-text'); title.textContent = nameOf(awakener);
    }
    legendsTile();
  }
  function legendsTile() {
    const grid = document.getElementById('archiveGrid'), awakener = store.get();
    if (!grid || !awakener || grid.querySelector('.awk-tile')) return;
    grid.insertAdjacentHTML('afterbegin', `<button type="button" class="atlas-tile awk-tile" aria-label="${nameOf(awakener)}, your Awakener card">${card(awakener, { small: true })}</button>`);
  }

  A.awakener = { get: () => worn(store.get()), nameOf, gotOutfit, outfitArt: id => { const awakener = store.get(); return awakener ? outfitArt(awakener, id) : null; }, outfits: () => { const awakener = store.get(); return awakener ? Object.keys(A.outfits).filter(id => ownsOutfit(awakener, id)) : []; }, build: () => chosen(), awakened: () => awakeOf(store.get()), artifact: () => { const made = store.get()?.artifact; return validArtifact(made) ? { ...made, title: artifactName(made), art: artifactArt(made) } : null; }, forge: openForge, call: () => { const awakener = store.get(); return awakener && wins() >= CALL_OPENS ? calling(awakener) : null; }, create, card, showing, name: () => { const awakener = store.get(); return awakener ? nameOf(awakener) : null; }, show: showCard, refresh };
  if (globalThis.document) window.addEventListener('DOMContentLoaded', () => {
    document.getElementById('openAwakener')?.addEventListener('click', showCard);
    document.addEventListener('click', event => { if (event.target.closest('.awk-tile')) { event.stopPropagation(); showCard(); } }, true);
    const grid = document.getElementById('archiveGrid');
    if (grid) new MutationObserver(legendsTile).observe(grid, { childList: true });
    const result = document.getElementById('resultDialog');
    if (result) new MutationObserver(() => {
      const awakener = store.get();
      if (!result.open || !awakener || result.querySelector('.result-awakener')) return;
      result.insertAdjacentHTML('afterbegin', `<div class="result-awakener" style="--faction:${A.factions[awakener.realm].color}"><span class="awk-face"><img alt="" src="${awakener.portrait}"></span><strong>${nameOf(awakener)}</strong>${validArtifact(awakener.artifact) ? `<span class="result-artifact"><img alt="" src="${artifactArt(awakener.artifact)}">${artifactName(awakener.artifact)}</span>` : ''}</div>`);
    }).observe(result, { attributes: true, attributeFilter: ['open'] });
    setTimeout(refresh, 0);
  });
})();
