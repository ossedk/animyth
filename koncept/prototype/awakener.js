// The player's own Awakener. Built from choices only (never a photo, never typed text), painted by the image
// model, and shown as a card of its own: on the player's side of the board, in Legends, on results and in the menu.
(() => {
  const KEY = 'animyth.awakener.v1', PAINTER = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? 'http://127.0.0.1:8766' : '/painter';
  const A = (globalThis.Animyth ??= {});
  const store = { get() { try { return JSON.parse((globalThis.Animyth?.portal?.storage ?? globalThis.localStorage).getItem(KEY)); } catch { return null; } }, set(value) { try { (globalThis.Animyth?.portal?.storage ?? globalThis.localStorage).setItem(KEY, JSON.stringify(value)); return true; } catch { return false; } } };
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
  const baseAwake = awakener => awakener?.awake ? { portrait: awakener.awake, depth: awakener.awakeDepth, blink: awakener.awakeBlink }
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
  const far = path => A.portal?.asset?.(path) ?? path;
  A.farArt = far;
  const outfitArt = (awakener, id) => id === awakener.realm || !awakener.portrait?.includes('assets/awakener/ready/') ? null : far(awakener.portrait.replace('.webp', `-o-${id}.webp`));
  // The hero as they are dressed now. A ready-made hero has every outfit painted; a painted hero keeps the one they wear.
  function worn(awakener) {
    const id = awakener?.outfit;
    if (awakener?.plain || !id || id === awakener.realm || !A.outfits?.[id] || !ownsOutfit(awakener, id)) return awakener;
    if (awakener.portrait?.includes('assets/awakener/ready/')) return { ...awakener, portrait: outfitArt(awakener, id), depth:null, blink:null, plain: awakener.portrait };
    return awakener.worn?.id === id ? { ...awakener, portrait: awakener.worn.portrait, depth: awakener.worn.depth, blink: awakener.worn.blink, plain: awakener.portrait } : awakener;
  }
  // The transformed painting wears the realm's original clothes. For another
  // outfit, keep its matching portrait and eye layers and awaken with light.
  function awakeOf(saved) {
    const dressed = worn(saved);
    if (!dressed?.plain) return baseAwake(saved);
    const layers = layersOf(dressed);
    return { portrait:dressed.portrait, depth:layers?.depth, blink:layers?.blink };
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
        else if (!made?.portrait && now?.portrait === saved.portrait && now.outfit === id) store.set({ ...now, outfit: now.worn?.id ?? null });
        after?.(Boolean(made?.portrait));
      }).catch(() => { dressing.delete(id); const now = store.get(); if (now?.portrait === saved.portrait && now.outfit === id) store.set({ ...now, outfit: now.worn?.id ?? null }); after?.(false); });
  }
  const tierName = { rare: 'Rare', epic: 'Epic', legendary: 'Legendary' };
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
        const turn = () => { document.querySelector('.sanctuary[open]')?.dispatchEvent(new Event('outfit-changed')); refresh(); };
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
    if (!A.portal?.active) fetch(`${PAINTER}/health`).then(r => { painter = r.ok; if (step === 0) render(); }).catch(() => {});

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
      dialog.querySelector('.forge-wheels').innerHTML = wheel('material', '1 · Material', Object.entries(A.forge.materials)) + wheel('shape', '2 · Shape', Object.entries(A.forge.shapes))
        + wheel('realm', '3 · Realm', A.forge.realms.map(id => [id, A.factions[id].name])) + `<fieldset class="forge-wheel"><legend>4 · Name</legend><div class="awk-name">${words(0)}${words(1)}</div></fieldset>`;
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

  // ---- Where the Awakener shows up ---------------------------------------------------------------------------
  // The form the hero page last showed. The globe shows the same hero, so the two never disagree.
  let awakeShown = false;
  const showing = () => { const saved = store.get(), awake = awakeShown ? awakeOf(saved) : null; return !saved ? null : awake ? { ...saved, ...awake, painted: false, outfit: null, awakened: true } : { ...worn(saved), outfit: null }; };
  // Order of the ten cells in mantles.webp. Selection is local until Equip.
  const mantles = ['grove','ember','tide','veil','bastion','lumen','dragonscale','wavecrest','stormfeather','starborn'];
  const mantle = id => {
    const n = mantles.indexOf(id);
    return `<span class="mantle" style="background-position:${n%5*25}% ${n<5?0:100}%" aria-hidden="true"></span>`;
  };
  function unlockHint(id) {
    const item = A.outfits[id];
    if (item.league) {
      const goal = leagueAt(item.league), current = wins();
      return `Reach ${goal.name}<div class="san-progress"><progress value="${current}" max="${goal.wins}"></progress> ${current} / ${goal.wins} wins</div>`;
    }
    if (item.chapter) {
      const current = A.rival?.chapter?.();
      const hint = current == null ? 'Check in Rivals' : item.chapter < current ? 'This chapter has ended' : item.chapter > current ? 'Available in a future rival season' : 'Earn pieces in rival matches';
      return `Chapter ${item.chapter} · ${hint}`;
    }
    return `Heal ${A.factions[id].name} or discover it in a pack.`;
  }
  // Two engraved faces and a bevel, using the existing item and Call art.
  // Pointer capture keeps turning if the player drags away from the face.
  function inspectRelic(button) {
    const coin = button.firstElementChild;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let angle = 0, drag = null, moved = false;
    function turn(next, tilt = 0) {
      angle = next;
      coin.style.transform = `rotateX(${tilt}deg) rotateY(${angle}deg)`;
      button.setAttribute('aria-pressed',String(Math.cos(angle*Math.PI/180)<0));
    }
    function settle() {
      drag = null;
      coin.style.transition = '';
      turn(Math.round(angle/180)*180);
    }
    button.addEventListener('pointerdown',event=>{
      moved=false;
      if (reduce.matches || !event.isPrimary) return;
      button.setPointerCapture(event.pointerId);
      drag={x:event.clientX,y:event.clientY,angle};
      coin.style.transition='none';
    });
    button.addEventListener('pointermove',event=>{
      if (!drag || !event.isPrimary) return;
      const dx=event.clientX-drag.x, dy=event.clientY-drag.y;
      if (Math.abs(dx)+Math.abs(dy)>5) moved=true;
      if (moved) turn(drag.angle+dx*1.65,Math.max(-55,Math.min(55,-dy)));
    });
    button.addEventListener('lostpointercapture',settle);
    button.addEventListener('click',event=>{
      if (event.detail && moved) return;
      turn(angle+180);
      A.soundscape?.cue?.('ui-select');
    });
    button.addEventListener('keydown',event=>{
      if (!['ArrowLeft','ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      event.stopPropagation();
      turn(angle+(event.key==='ArrowLeft'?-180:180));
    });
  }

  function equip(id,done) {
    const saved=store.get();
    if(!saved || !Object.hasOwn(A.outfits,id) || !ownsOutfit(saved,id))return false;
    if(!store.set({...saved,outfit:id===saved.realm?null:id}))return false;
    if(saved.painted && id!==saved.realm && saved.worn?.id!==id)
      dressPainted(id,ok=>{refresh();done?.(ok)});
    refresh();
    return true;
  }
  function showCard() {
    const hero = store.get();
    if (!hero) { create({}); return; }
    if (document.querySelector('.sanctuary[open]')) return;
    const dialog = document.createElement('dialog');
    const tabs = { outfits:['Outfits','shield'], artifact:['Artifact','gem'], call:['Call','bolt'], gifts:['Gifts','pack'] };
    const q = key => dialog.querySelector(key);
    const wearing = saved => A.outfits[saved.outfit] && ownsOutfit(saved,saved.outfit) ? saved.outfit : saved.realm;
    let selected = wearing(hero), section = 'outfits', asCard = false, awake = false, lastArt = '', message = '';
    const canWake = awakeOf(hero) && wins() >= CALL_OPENS;
    const faction = A.factions[hero.realm];
    dialog.className = 'sanctuary';
    dialog.setAttribute('aria-label','Your Awakener');
    dialog.style.setProperty('--realm',faction.color);
    dialog.innerHTML = `<div class="san-scene" data-depth-host>
      <div class="san-portrait"></div><div class="san-orbit" aria-hidden="true"></div>
      <div class="san-stars" aria-hidden="true">${Array.from({length:12},(_,i)=>`<i style="--n:${i};left:${5+(i*43)%91}%;top:${12+(i*29)%80}%"></i>`).join('')}</div>
      <header><h2>${nameOf(hero)}</h2><span>${icon(hero.realm)} Awakener of ${faction.name} · ${A.cards[hero.companion]?.name ?? 'Companion'}</span></header>
      <div class="san-sigil"></div>
      <button class="ks-open ks-wardrobe" data-wardrobe>Wardrobe</button><div class="san-tools">${canWake?`<button data-awaken aria-pressed="false">${icon('spark')} Awakened form</button>`:''}
      <button data-card-view title="Collector card" aria-pressed="false" aria-label="View collector card">${icon('stack')}</button>
      <button data-change aria-label="Change my look" title="Change my look">${icon('replay')}</button></div>
    </div><button class="san-close" data-close aria-label="Close">${icon('close')}</button>
    <div class="san-panel"><div class="san-rank">${icon('gem')} ${league().name}</div>
      <nav aria-label="Awakener equipment">${Object.entries(tabs).map(([id,[label,symbol]])=>`<button data-section="${id}">${icon(symbol)}${label}</button>`).join('')}</nav>
      <div class="san-body"></div></div>`;
    document.body.append(dialog);
    dialog.showModal();
    A.funnel?.count?.('awakening');
    q('.san-close').focus({preventScroll:true});
    const body = q('.san-body');
    const sound = cue => A.soundscape?.cue?.(cue);
    function portrait(saved) {
      const profile=A.collection.read();
      q('[data-wardrobe]').innerHTML=(A.studio.symbol(profile.books[profile.pair]?.motif)||'')+'Wardrobe';
      const preview = section==='outfits' && selected !== wearing(saved);
      const candidate = preview && selected !== saved.realm ? outfitArt(saved,selected) : null;
      const sample = preview && selected !== saved.realm && !candidate && saved.worn?.id !== selected;
      const look = awake ? {...saved,...awakeOf(saved),outfit:null}
        : candidate ? {...saved,portrait:candidate,depth:null,blink:null,outfit:null}
        : preview && !sample ? worn({...saved,outfit:selected}) : worn(saved);
      dialog.toggleAttribute('data-preview', preview && !awake);
      dialog.toggleAttribute('data-night', !sample && (preview ? selected : wearing(saved))==='starborn');
      dialog.toggleAttribute('data-risen',awake);
      dialog.toggleAttribute('data-collector',asCard);
      q('[data-awaken]')?.setAttribute('aria-pressed',String(awake));
      q('[data-card-view]').setAttribute('aria-pressed',String(asCard));
      const relic = A.awakener.artifact();
      q('.san-sigil').innerHTML = awake && relic ? `<img alt="${relic.title}" src="${relic.art}">`
        : preview && sample ? `${mantle(selected)}<small>Fabric preview</small>` : '';
      const key = look.portrait + asCard;
      if (key === lastArt) return;
      lastArt = key;
      dialog.setAttribute('aria-busy','true');
      const target = q('.san-portrait'), layers = layersOf(look);
      const frame = document.createElement('div');
      if (asCard) {
        frame.className='awk-holder';
        frame.innerHTML=card(look,{tilt:true});
      } else {
        frame.className='artwork san-art';
        frame.tabIndex=0;
        frame.setAttribute('role','button');
        frame.setAttribute('aria-label','Greet '+(A.cards[saved.companion]?.name ?? 'your companion'));
        frame.addEventListener('keydown',event=>{
          if (!['Enter',' '].includes(event.key)) return;
          event.preventDefault(); event.stopPropagation(); frame.click();
        });
        const img = new Image();
        img.alt = nameOf(saved);
        img.src = look.portrait;
        if (layers) Object.assign(frame.dataset,{depth:'awakener',depthMap:layers.depth,depthBlink:layers.blink});
        frame.append(img);
      }
      const img = frame.querySelector('img');
      img.decode().then(() => {
        if (lastArt!==key || !dialog.open) return;
        dialog.removeAttribute('aria-busy');
        target.replaceChildren(frame);
        A.depthCard?.scan?.(target);
        if (!asCard && (preview || awake)) A.depthCard?.react?.(frame);
      }).catch(() => {
        if (lastArt!==key || !dialog.open) return;
        dialog.removeAttribute('aria-busy');
        lastArt='';
        const fallback = new Image();
        fallback.src=worn(saved).portrait;
        fallback.alt='Original portrait';
        target.replaceChildren(fallback);
        q('.san-sigil').innerHTML=`${mantle(selected)}<small>Preview unavailable</small>`;
      });
    }
    function wardrobe(saved) {
      const equipped = wearing(saved), item = A.outfits[selected], own = ownsOutfit(saved,selected);
      const sewing = dressing.has(selected);
      const grid = mantles.map(id=>{
        const lock = !ownsOutfit(saved,id), label = A.outfits[id].name;
        return `<button data-outfit="${id}" aria-pressed="${selected===id}" aria-label="${label}${lock?', locked':equipped===id?', equipped':''}" title="${label}">${mantle(id)}${lock?'<i class="san-lock" aria-hidden="true"></i>':equipped===id?icon('check'):''}</button>`;
      }).join('');
      return `<div class="san-wardrobe"><div class="san-grid">${grid}</div>
        <div class="san-description" aria-live="polite"><h3>${item.name}</h3>
        <strong data-tier="${item.rarity}">✦ ${tierName[item.rarity]}</strong>
        ${!own?`<div class="san-unlock">${unlockHint(selected)}</div>`:''}
        ${message?`<p>${message}</p>`:''}
        ${sewing?'<p>Creating your portrait… You can leave while it finishes.</p>':''}</div>
        ${selected===equipped?`<span class="san-worn">${icon('check')} ${sewing?'Sewing':'Equipped'}</span>`:
          `<div class="san-buttons"><button data-revert>Back to ${A.outfits[equipped].name}</button>${own?'<button data-equip class="san-gold">Equip</button>':''}</div>`}</div>`;
    }
    function render(focus,peek) {
      const saved = store.get();
      if (!saved || !dialog.open) return;
      dialog.dataset.section = section;
      for (const tab of dialog.querySelectorAll('[data-section]')) tab.setAttribute('aria-pressed',String(section===tab.dataset.section));
      portrait(saved);
      const held = calling(saved), made = A.awakener.artifact();
      if (section==='outfits') body.innerHTML=wardrobe(saved);
      if (section==='gifts') body.innerHTML=`<p>Choose one gift per row for your next battle.</p>${giftRows(saved)}`;
      if (section==='artifact') body.innerHTML=`${made?`<button class="san-relic" aria-label="Turn ${made.title}" data-turn aria-pressed="false"><span><img src="${made.art}" alt=""><img src="${callArt(held)}" alt=""></span></button><p>Drag to inspect · Tap to turn</p>`:''}${artifactRow(saved)}`;
      if (q('[data-turn]')) inspectRelic(q('[data-turn]'));
      if (section==='call') {
        body.innerHTML = callRow(saved,null,peek) + (wins()>=CALL_OPENS?`<div class="san-example"></div><button class="san-gold" data-try="${peek??held}">${icon('play')} Try ${A.calls[peek??held].name}</button>`:'');
      }
      if (focus) q(focus)?.focus({preventScroll:true});
    }
    function tryCall(id) {
      const demo = q('.san-example'), pal = A.cards[hero.companion] ? hero.companion : 'mossum';
      const steps = {
        twin:['+2 Power','First strike','Second strike'], guard:['Guard','Incoming hit','Survive at 1 Health'],
        restore:['+1 Health','Healing','Full Health'], gale:['Gale','Enemy front','−3 Power'], crest:['Crest','Win this bridge','+1 point']
      }[id];
      // Portal builds ship the card illustrations without the thumbnail directory.
      const art = key => A.portal?.active ? 'assets/'+A.cards[key].art : 'assets/thumbs/'+key+'.webp';
      demo.dataset.effect=id;
      demo.innerHTML=`<img src="${art(pal)}" alt="${A.cards[pal].name}"><div><img src="${callArt(id)}" alt=""><b>${steps.join(' · ')}</b></div><img src="${art('solarch')}" alt="Solarch">`;
      q('[data-try]').scrollIntoView({block:'nearest'});
      sound('call-'+id);
    }
    dialog.addEventListener('click', event=>{
      const button = event.target.closest('button');
      if (!button && event.target.closest('.san-art') && !asCard) {
        A.depthCard?.react?.(q('.san-art'));
        if (!A.soundscape?.cry?.(hero.companion)) sound('ui-select');
        return;
      }
      if (event.target===dialog || button?.hasAttribute('data-close')) { dialog.close(); return; }
      if (!button || button.matches(':disabled')) return;
      const data=button.dataset, saved=store.get();
      if (!saved) return;
      if ('wardrobe' in data) {
        A.studio.open(null,()=>{selected=wearing(store.get()); lastArt='';render('[data-wardrobe]');});
        return;
      }
      if ('change' in data) { dialog.close(); create({}); return; }
      if ('try' in data) { tryCall(data.try); return; }
      if ('forge' in data) { openForge(()=>render('[data-forge]')); return; }
      if ('cardView' in data) { asCard=!asCard; portrait(saved); return; }
      if ('awaken' in data) {
        if (!awakeOf(saved)) return;
        awake=!awake;
        if (selected!==wearing(saved)) { selected=wearing(saved); message=''; render(); }
        else portrait(saved);
        awakeShown=awake;
        A.world?.refresh?.();
        if (awake) A.soundscape?.wake?.(hero.companion); else sound('ui-select');
        return;
      }
      message='';
      sound('ui-select');
      if (data.section) {
        section=data.section; selected=wearing(saved);
        body.scrollTop=0; render(); return;
      }
      if (data.outfit || 'revert' in data || 'equip' in data) {
        awake=false;
        if (awakeShown) { awakeShown=false; A.world?.refresh?.(); }
        if ('equip' in data) {
          if (!ownsOutfit(saved,selected)) return;
          const id=selected;
          if(!equip(id,done=>{
            if (!dialog.open || selected!==id || section!=='outfits') return;
            message=done?'':'The painter is unavailable. Try again later.';
            render();
          })) { message='Unable to save. Try again.'; render(); return; }
          sound('outfit-found');
        } else selected=data.outfit ?? wearing(saved);
        render(`[data-outfit="${selected}"]`); return;
      }
      if (data.call && wins()>=CALL_OPENS) {
        const open = callOpen(data.call);
        if (open) store.set({...saved,call:data.call});
        render(`[data-call="${data.call}"]`,open?null:data.call);
      }
      if (data.gift) {
        const slot = button.closest('[data-slot]').dataset.slot;
        store.set({...saved,gifts:{...saved.gifts,[slot]:data.gift}});
        render(`[data-gift="${data.gift}"]`);
      }
    });
    dialog.addEventListener('outfit-changed',()=>{selected=wearing(store.get()); render();});
    dialog.addEventListener('close',()=>{dialog.remove();});
    awake=Boolean(awakeShown && canWake);
    render();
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
      const progress=A.collection.read();
      const mark=progress.books[progress.pair]?.motif;
      if(mark)emblem.insertAdjacentHTML('beforeend',A.studio.symbol(mark));
      emblem.style.setProperty('--faction', A.factions[awakener.realm].color);
      title.removeAttribute('data-text'); title.textContent = nameOf(awakener);
    }
    const profile = A.portal?.profile;
    if (you && profile) {
      const title = you.querySelector('h2');
      title.removeAttribute('data-text');
      title.textContent = profile.name;
      if (!awakener && profile.avatar?.startsWith('https://')) {
        const image = you.querySelector('.team-emblem img');
        if (image) { image.referrerPolicy = 'no-referrer'; image.src = profile.avatar; }
      }
    }
    legendsTile();
  }
  function legendsTile() {
    const grid = document.getElementById('archiveGrid'), awakener = store.get();
    if (!grid || !awakener || grid.querySelector('.awk-tile')) return;
    grid.insertAdjacentHTML('afterbegin', `<button type="button" class="atlas-tile awk-tile" aria-label="${nameOf(awakener)}, your Awakener card">${card(awakener, { small: true })}</button>`);
  }

  A.awakener = { equip, get: () => worn(store.get()), nameOf, gotOutfit, outfitArt: id => { const awakener = store.get(); return awakener ? outfitArt(awakener, id) : null; }, outfits: () => { const awakener = store.get(); return awakener ? Object.keys(A.outfits).filter(id => ownsOutfit(awakener, id)) : []; }, build: () => chosen(), awakened: () => awakeOf(store.get()), artifact: (made = store.get()?.artifact) => { return validArtifact(made) ? { ...made, title: artifactName(made), art: artifactArt(made) } : null; }, forge: openForge, call: () => { const awakener = store.get(); return awakener && wins() >= CALL_OPENS ? calling(awakener) : null; }, create, card, showing, name: () => { const awakener = store.get(); return awakener ? nameOf(awakener) : null; }, show: showCard, refresh };
  if (globalThis.document) window.addEventListener('animyth:boot', () => {
    window.addEventListener('animyth:profile', refresh);
    document.getElementById('openAwakener')?.addEventListener('click', showCard);
    document.addEventListener('click', event => { if (event.target.closest('.awk-tile')) { event.stopPropagation(); showCard(); } }, true);
    const grid = document.getElementById('archiveGrid');
    if (grid) new MutationObserver(legendsTile).observe(grid, { childList: true });
    const result = document.getElementById('resultDialog');
    if (result) new MutationObserver(() => {
      const awakener = worn(store.get());
      if (!result.open || !awakener || result.querySelector('.result-awakener')) return;
      result.insertAdjacentHTML('afterbegin', `<div class="result-awakener" style="--faction:${A.factions[awakener.realm].color}"><span class="awk-face"><img alt="" src="${awakener.portrait}"></span><strong>${nameOf(awakener)}</strong>${validArtifact(awakener.artifact) ? `<span class="result-artifact"><img alt="" src="${artifactArt(awakener.artifact)}">${artifactName(awakener.artifact)}</span>` : ''}</div>`);
    }).observe(result, { attributes: true, attributeFilter: ['open'] });
    setTimeout(refresh, 0);
  });
})();
