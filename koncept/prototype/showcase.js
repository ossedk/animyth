// The match presentation only consumes revealed plays. The hand and deck never enter the profile.
(() => {
  const A = Animyth, { cards, factions, collection } = A;
  const { lanes } = AnimythLocale;
  const short = id => AnimythLocale.short(id, A.ui?.usesBridges?.());
  const icon = key => A.ui.icon(key);
  const art = id => 'assets/' + cards[id].art;
  const crest = id => icon(factions[cards[id].faction].mark);
  const hue = id => factions[cards[id].faction].color;
  const level = count => collection.bondSteps.filter(step => count >= step).length;
  const rank = count => ['0','I','II','III','IV'][level(count)];
  const together = n => n === 1 ? '1 battle together' : n + ' battles together';
  const face = (id, copy) => A.cardFace(id, { ...copy, bridges:A.ui?.usesBridges?.(), alive:false, ability:false });
  const rivals = {
    ember: 'tan-braids-brown-ember-rillik', tide: 'olive-long-blue-tide-rillik',
    veil: 'beige-long-silver-veil-rillik', lumen: 'brown-scarf-black-lumen-rillik',
    grove: 'ebony-braids-black-grove-mossum', bastion: 'ebony-bun-silver-bastion-rillik',
  };
  const emblem = 'assets/brand/emblem.webp';
  const badgeBox = document.getElementById('rivalProfile');
  function opponent(state, step, rival) {
    const name = document.getElementById('botName').textContent;
    const origin = rival?.realm ?? step?.realm ?? state.place;
    const realm = Object.hasOwn(factions, origin) ? origin : 'ember';
    const boss = rival?.warden ?? state.boss;
    const base = { name, realm, portrait: emblem };
    if (boss) return { ...base, portrait: art(boss), title: 'Warden of ' + factions[cards[boss].faction].name };
    if (rival?.training) return { ...base, portrait: 'assets/voices/ani.webp', title: 'Training rival' };
    if (rival) {
      // Only a public gallery look is sent. Never substitute this device's own hero or relic.
      if (!rival.name) return { ...base, title:'Hidden rival' };
      const look = rival.look, outfit = look?.split('-o-')[1] ?? realm;
      return { ...base, title: 'Awakener of ' + factions[realm].name, words:rival.name,
        portrait: look ? A.farArt('assets/awakener/ready/' + look + '.webp') : emblem, sigil:rival.sigil,
        outfit: look && A.outfits[outfit], relic: A.awakener.artifact(rival.artifact ?? null) };
    }
    if (step?.kind === 'rival' && step.realm !== 'veil') return { ...base, portrait: 'assets/' + A.campaign.rival.art, title: 'Rival' };
    return { ...base, portrait: 'assets/awakener/ready/' + rivals[realm] + (step ? '-awake' : '') + '.webp',
      title: factions[realm].name + ' · ' + (step ? 'Hollowed' : 'Keeper') };
  }
  function mine() {
    const hero = A.awakener.get();
    return { name:A.awakener.name() || 'You', realm:hero?.realm, portrait:hero?.portrait || emblem,
      title:hero ? 'Awakener of ' + factions[hero.realm].name : 'Your legends',
      relic:A.awakener.artifact(), outfit:hero && A.outfits[hero.plain ? hero.outfit : hero.realm] };
  }
  function badge(hero, busy) {
    const box = badgeBox.querySelector('.team-emblem');
    if (box.dataset.portrait !== hero.portrait) {
      box.dataset.portrait = hero.portrait;
      box.classList.add('team-awakener');
      const img = new Image();
      img.alt = '';
      img.onerror = () => { img.onerror = null; img.src = emblem; };
      img.src = hero.portrait;
      box.replaceChildren(img);
    }
    box.style.setProperty('--faction', factions[hero.realm]?.color ?? '#f3c672');
    badgeBox.title = 'View ' + hero.name + ' and cards played';
    badgeBox.setAttribute('aria-label', badgeBox.title + ', ' + document.getElementById('botScore').textContent + ' points');
    badgeBox.setAttribute('aria-disabled', String(busy));
  }

  let showing;
  function dismiss() {
    showing?.remove();
    showing = null;
  }
  // One reveal for both players, using only confirmed play events. Each player's
  // finish belongs to that copy, even when both play the same legend.
  function versus(plays, run) {
    const local = collection.read();
    return [0,1].map(side => {
      const group = plays.filter(play => play.side === side);
      if (!group.length) return '';
      return `<section class="play-side" data-side="${side}" data-count="${group.length}">
        <header>${side ? 'Rival' : 'You'}</header>
        <div class="play-lineup">${group.map(({id,lane}) => {
          const copy = side ? run.copies?.[id] ?? {} : local.cards[id] ?? {};
          const bond = (side ? copy.bond : local.bond[id]) ?? 0;
          const rarity = A.rarities[cards[id].rarity];
          const shine = copy.finish && copy.finish !== 'standard' && A.finishes[copy.finish]?.name;
          return `<div class="play-print" style="--metal:${rarity.color}">
            ${face(id,copy)}
            ${A.studio.symbol((side?copy.keepsake:local.books[id])?.motif)}
            <div class="play-stamp">
              <small>${['Left','Centre','Right'][lane]}</small>
              <strong>${cards[id].name}</strong>
              <span><i>${rarity.name}</i>${shine ? `<b>${shine}</b>` : ''}</span>
              ${bond ? `<em><i>Bond </i>${rank(bond)}</em>` : ''}
            </div></div>`;
        }).join('')}</div>
      </section>`;
    }).join('');
  }

  // This layer owns no game time. Several plays on one bridge share a column.
  function reveal(phase, hero, run) {
    dismiss();
    const pvp = run && !run.rival.coop && !run.rival.training;
    const plays = phase.events.filter(e => e.type === 'play' && (pvp || e.side === 1));
    if (!plays.length) return;
    document.querySelector('.entry-show')?.remove();
    const layer = showing = document.createElement('div');
    layer.className = 'play-reveal';
    if (pvp) {
      layer.classList.add('play-versus');
      layer.innerHTML = versus(plays,run);
    } else {
      laneTags(layer,plays,run?.copies ?? {});
    }
    layer.setAttribute('aria-hidden','true');
    document.body.append(layer);
    A.ui.announce(plays.map(({side,id,lane}) => (side ? hero.name : 'You') + ' played ' + cards[id].name + ' on ' + lanes[lane] + (short(id) ? ', ' + short(id).name : '')).join('. '));
    setTimeout(() => { if (showing === layer) dismiss(); }, 2300);
  }

  function laneTags(layer,plays,copies) {
    const compact = innerWidth < 1040 || innerHeight < 560;
    const groups = lanes.map((_,lane) => plays.filter(e => e.lane === lane));
    for (const [lane, group] of groups.entries()) {
      if (!group.length) continue;
      const column = document.createElement('div');
      column.className = 'play-column';
      column.dataset.lane = lane;
      column.innerHTML = group.map(({id}) => `<div class="play-tag" style="--element:${hue(id)}">
        ${face(id,copies[id])}<div><b>${cards[id].name}</b><small>${crest(id)} ${short(id)?.name ?? factions[cards[id].faction].name}</small></div></div>`).join('');
      layer.append(column);
      if (!compact) {
        const seat = document.querySelector('[data-pawn="1-' + group[0].id + '"]')?.getBoundingClientRect();
        // Keep the outside labels clear of the model, with the centre bridge's label above it.
        if (seat?.width) {
          column.style.setProperty('--at', seat.left + seat.width/2 + 'px');
          column.style.setProperty('--feet', seat.top + 'px');
        }
      }
    }
  }

  // Keep the original first-person memories. The rest come from Kalyra's illustrated stories.
  let album, dialog;
  async function memoryLine(node, id, index, moment) {
    if (id==='tovo' && index===2 && !collection.read().wayHome?.companion) {
      node.textContent = 'This memory waits for the boot to be mended.';
      return;
    }
    const line = A.memories[id]?.[index];
    if (line) { node.textContent = '“' + line + '”'; return; }
    if (index === 3 && moment) {
      node.textContent = 'Our battle · ' + A.studio.describe(moment);
      return;
    }
    const story = (await (album ??= fetch('assets/story/bonds.json?v=home-1').then(r => r.json()).catch(() => ({}))))[id];
    if (!node.isConnected) return;
    const pages = story && [story.line, 'Home · ' + story.home, 'Loves · ' + story.loves, story.secret];
    node.textContent = pages?.[index] || AnimythLocale.card(id).lore || cards[id].name;
  }
  function close() { dialog?.close(); }
  function open(state, hero, side, run, start) {
    if (dialog?.open) return;
    const local = side ? null : collection.read();
    const team = state?.sides[side] ?? { board:[], gifts:A.awakener.build(), call:A.awakener.call() };
    const copies = side ? run?.copies ?? {} : local.cards;
    const played = new Map();
    if (!state) played.set(start,null);
    for (const record of state?.history ?? []) for (const e of record.events) {
      if (e.type === 'play' && e.side === side) played.set(e.id,e.lane);
    }
    // A resumed live match starts with an empty local log. Only previously disclosed cards are restored.
    if (side) for (const id of Object.keys(copies)) if (cards[id] && !played.has(id)) played.set(id,null);
    team.board.forEach((units,lane) => units.forEach(unit => played.set(unit.id,lane)));
    const ids = [...played.keys()].reverse();
    let id = ids.includes(start) ? start : ids[0], memory = -1;
    const sheet = dialog = document.createElement('dialog');
    sheet.className = 'rival-portrait';
    const heading = state ? 'Cards played' : 'Your legend';
    sheet.setAttribute('aria-label', hero.name + ' · ' + heading);
    sheet.innerHTML = `<div class="rp-view"></div><button class="rp-close" aria-label="Close" autofocus>×</button><span data-clock></span>`;
    const view = sheet.querySelector('.rp-view');
    const gifts = Object.assign({}, ...Object.values(A.gifts));
    const gear = [
      hero.outfit && [hero.portrait,hero.outfit.name,A.rarities[hero.outfit.rarity].name + ' outfit'],
      hero.relic && [hero.relic.art,hero.relic.title,A.forge.materials[hero.relic.material] + ' ' + A.forge.shapes[hero.relic.shape]],
      team.call && ['assets/awakener/calls/' + team.call + '.webp',A.calls[team.call].name,A.calls[team.call].text],
      ...(team.gifts ?? []).map(key => ['assets/awakener/gifts/' + key + '.webp',gifts[key].name,gifts[key].text]),
    ].filter(Boolean);
    function paint() {
      const count = (local ? local.bond[id] : copies[id]?.bond) ?? 0;
      const tier = level(count), copy = copies[id] ?? {};
      const info = id && AnimythLocale.card(id, state?.bridges).ability;
      const lane = lanes[played.get(id)];
      const mark=side?copy.keepsake:local.books[id], origin=side?mark?.realm:mark?.pinned?.realm;
      const detail = [lane, origin && factions[origin].name+' keepsake', copy.finish && copy.finish !== 'standard' && A.finishes[copy.finish].name,
        A.editions[copy.edition]?.name, copy.serial && '#' + copy.serial].filter(Boolean);
      const reading = memory >= 0;
      const scene = key => key === 3 ? 'ending' : id === 'rillik' && key === 1 ? 'lantern-boats' : cards[id].faction;
      const backdrop = reading ? scene(memory) : 'rival-arena';
      const figure = view.querySelector('.rp-figure');
      view.dataset.mode = reading ? 'memory' : 'arena';
      view.dataset.backdrop = backdrop;
      view.dataset.bond = reading ? memory + 1 : tier;
      view.style.setProperty('--scene', 'url("assets/story/' + backdrop + '.webp")');
      view.style.setProperty('--element', id ? hue(id) : '#ffcc75');
      view.innerHTML = `
        <div class="rp-hero ks-pin">${A.studio.symbol((side?mark?.linked:local.pair===id)&&mark?.motif)}<img src="${hero.portrait}" alt=""></div>
        <section class="rp-owner"><small>${hero.title}</small><h2>${hero.name}</h2>
          <div class="rp-gear">${gear.map(([img,name],i) => `<button data-gear="${i}" aria-label="${name}" aria-pressed="false"><img src="${img}" alt=""><span>${name}</span></button>`).join('')}</div>
          <div class="rp-note" role="status" hidden></div></section>
        ${!id ? `${hero.relic ? `<div class="rp-relic"><img src="${hero.relic.art}" alt=""><h2>${hero.relic.title}</h2></div>` : ''}
          <p class="rp-wait">Cards appear here as ${hero.name} plays them.</p>` : `
        <div class="rp-figure" data-figure="${id}">${A.studio.symbol(mark?.motif)}<div class="rp-aura" aria-hidden="true"><i></i><i></i><i></i><i></i></div><img src="${art(id)}" alt="${cards[id].name}"></div>
        <section class="rp-legend"><small>${detail.join(' · ')}</small><h2>${cards[id].name}</h2>
          ${count ? `<button class="rp-bond" aria-label="View bond ${rank(count)}, ${together(count)}"><span>${collection.bondSteps.map((s,i) => `<i class="${i<tier?'lit':''}"></i>`).join('')}</span>Bond ${rank(count)} · ${together(count)} ›</button>` : ''}
          ${info ? `<div class="rp-power">${crest(id)} <b>${info.name}</b> · ${info.timing}<p>${info.text}</p></div>` : ''}</section>
        <aside class="rp-plays"><small>${heading}</small><div>${ids.map(card => `<button data-pick="${card}" aria-label="${cards[card].name}" aria-pressed="${card===id}">${face(card,copies[card])}</button>`).join('')}</div></aside>
        ${reading ? `<section class="rp-story">
          <button class="rp-back">‹ <img src="${hero.portrait}" alt=""> ${hero.name}</button><small>${cards[id].name} · Bond ${rank(count)} · ${together(count)}</small>
          <p aria-live="polite"></p>
          <div>${collection.bondSteps.map((step,i) => `<button data-memory="${i}" style="--picture:url(assets/story/${scene(i)}.webp)" aria-label="Bond ${i+1}, ${step} battles" aria-pressed="${memory === i}" ${count<step?'disabled':''}>${i===3 ? icon('crown') : i+1}</button>`).join('')}</div>
          ${tier < 4 ? `<span>Next bond at ${collection.bondSteps[tier]} battles</span>` : ''}</section>` : ''}`}`;
      // Keep the same rig and pose as its memory changes.
      if (figure && figure.dataset.figure === id) view.querySelector('.rp-figure').replaceWith(figure);
      const past = local?.books[id];
      if (reading) void memoryLine(view.querySelector('.rp-story p'), id, memory, past?.pinned ?? past?.recent[0] ?? past?.first);
    }
    sheet.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (!button) return;
      if (button.matches('.rp-close')) return close();
      const { pick, gear: slot, memory: index } = button.dataset;
      if (slot !== undefined) {
        const note = view.querySelector('.rp-note'), active = button.getAttribute('aria-pressed') === 'true';
        view.querySelectorAll('[data-gear]').forEach(item => item.setAttribute('aria-pressed',String(item === button && !active)));
        note.hidden = active;
        note.textContent = gear[slot][1] + ' · ' + gear[slot][2];
        return;
      }
      if (pick) { id = pick; memory = -1; }
      else if (index !== undefined) memory = Number(index);
      else if (button.matches('.rp-bond')) memory = 0;
      else if (button.matches('.rp-back')) memory = -1;
      else return;
      A.soundscape?.cue('ui-select');
      paint();
      view.querySelector(pick ? '[data-pick="' + id + '"]' : memory < 0 ? '.rp-bond' : '[data-memory="' + memory + '"]')?.focus();
    });
    sheet.addEventListener('close', () => { sheet.remove(); if (dialog === sheet) dialog = null; });
    paint();
    sheet.addEventListener('error', event => {
      const img = event.target;
      if (img instanceof HTMLImageElement && img.getAttribute('src') === hero.portrait && hero.portrait !== emblem) img.src = emblem;
    }, true);
    document.body.append(sheet);
    sheet.showModal();
  }
  A.showcase = { opponent, mine, badge, reveal, dismiss, open, close, album: id => open(null, mine(), 0, null, id) };
})();
