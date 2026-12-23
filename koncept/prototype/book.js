// The Legends book: the album, the deck builder and the card guide share one dialog with three tabs.
(() => {
  const { cards, factions, rarities, finishes, editions, playable, collection, deckTools, terms, memories, starterDecks, unbox } = Animyth;
  const { icon, portraitFrame, cardText, refreshCollection, announce } = Animyth.ui;
  const $ = id => document.getElementById(id);
  const realmOrder = Object.keys(factions);
  const cycle = realmOrder.filter(id => factions[id].beats);
  const byNumber = realmOrder.flatMap(realm => playable.filter(id => cards[id].faction === realm && cards[id].wave === 1)
    .sort((a, b) => cards[a].cost - cards[b].cost)).concat(playable.filter(id => cards[id].wave === 2));
  const numberOf = id => byNumber.indexOf(id) + 1;
  const pal = () => Animyth.intro?.companion?.() ?? 'ombi';
  const points = { common: 1, rare: 2, epic: 3, legendary: 4 };

  // Show the abilities used by regular solo and Rivals decks. Keep the
  // Classic version available for co-op and older opponents.
  const bridgePartners = {
    swashle: ['harbrook', 'Bring a wounded friend to the harbour. If either front falls before the swap, both stay put.'],
    harbrook: ['swashle', 'Put Harbrook behind a healthy front. Swap in a wounded friend first to use the light.'],
    gatelin: ['bulo', 'Hold the bridge against Bulo. If Gatelin falls before the wave, the push can still land.'],
    gloamer: ['leviarch', 'Spot Leviarch? Keep a second lane open. Your rival might keep the whale in hand.'],
    mirrow: ['pyrrit', 'Go after Spark Trail or a nearby Rally, Charge or Ambush. Two mirrors cannot copy each other.'],
    pyrrit: ['cindrel', 'Let Cindrel hit a neighbour first. A sleeping enemy leaves no spark.'],
    zipzap: ['pipple', 'Let Pipple weaken a neighbouring front first. An empty bridge breaks the chain.'],
    flarrow: ['halowl', 'Play Flarrow first. An empty deck gives Halowl nothing to deliver.'],
  };
  const bridgeVariant = id => Object.hasOwn(Animyth.bridgeAbilities, id) || cards[id].ability?.id === 'drain';
  const bridgeLabel = id => 'Solo & Rivals' + (id === 'pyrrit' ? ' · 2 Power' : '');
  const classicLabel = id => 'Classic' + (id === 'pyrrit' ? ' · '+cards[id].power+' Power' : '');
  function bridgeNote(id) {
    if (!bridgeVariant(id)) return '';
    const ability = cardText(id, true).ability;
    return `<div class="bridge-note">
      <small>${bridgeLabel(id)}</small>
      <strong>${icon('spark')}${ability.name}</strong>
      <p>${gloss(ability.timing)} · ${ability.text}</p>
      ${cardText(id).ability ? '' : `<small>${classicLabel(id)} · No ability</small>`}
    </div>`;
  }
  const practiceTopics = {
    swashle:'rescue', harbrook:'rescue', pebblo:'rescue', aegisaur:'rescue',
    gloamer:'read', leviarch:'read', cindervale:'read', skifer:'read',
    bulo:'trap', emberhorn:'trap', slagmaw:'trap', gatelin:'trap',
    flarrow:'draw', pyrrit:'spark', cindrel:'spark', mirrow:'spark', zipzap:'spark', pipple:'spark',
  };
  function practiceLink(id) {
    const draw = ['tempo','stjernekort'].includes(cards[id].ability?.id);
    const topic = draw ? 'draw' : practiceTopics[id];
    if (!topic) return '';
    const tip = bridgePartners[id];
    return `<div class="bridge-practice">
      ${tip ? `<p><b>${cards[tip[0]].name}</b> · ${tip[1]}</p>` : ''}
      <button type="button" class="quiet" data-practice="${topic}" data-from-legend="${id}">${icon('book')}${drills[topic].action} ${icon('arrow')}</button>
    </div>`;
  }

  // Rarity reads by shape as well as colour: one, two, three or four points.
  function gem(rarity) {
    const n = points[rarity], color = rarities[rarity].color;
    const star = Array.from({ length: n * 2 }, (_, i) => {
      const angle = Math.PI * i / n - Math.PI / 2, reach = i % 2 ? (n === 1 ? 5 : n === 2 ? 2.6 : 3.4) : 8;
      return `${(10 + Math.cos(angle) * reach).toFixed(1)},${(10 + Math.sin(angle) * reach).toFixed(1)}`;
    }).join(' ');
    const shape = n === 1 ? '<circle cx="10" cy="10" r="5.2"/>' : `<polygon points="${star}"/>`;
    return `<svg class="gem gem-${rarity}" viewBox="0 0 20 20" style="--gem:${color}" role="img" aria-label="${rarities[rarity].name}">${shape}</svg>`;
  }

  // The element wheel: each element beats the next one round the ring.
  function wheel(focus = null) {
    const spot = index => { const angle = Math.PI * 2 * index / cycle.length - Math.PI / 2; return [50 + Math.cos(angle) * 36, 50 + Math.sin(angle) * 36]; };
    const arrows = cycle.map((id, index) => {
      const [x1, y1] = spot(index), [x2, y2] = spot((index + 1) % cycle.length), dx = x2 - x1, dy = y2 - y1, length = Math.hypot(dx, dy);
      const from = [x1 + dx / length * 11, y1 + dy / length * 11], to = [x2 - dx / length * 12, y2 - dy / length * 12];
      return `<line class="${focus === id ? 'on' : ''}" x1="${from[0].toFixed(1)}" y1="${from[1].toFixed(1)}" x2="${to[0].toFixed(1)}" y2="${to[1].toFixed(1)}" marker-end="url(#wheelTip${focus === id ? 'On' : ''})"/>`;
    }).join('');
    const marks = cycle.map((id, index) => {
      const [x, y] = spot(index);
      return `<span class="wheel-mark${focus === id ? ' on' : ''}${focus && factions[focus].beats === id ? ' hit' : ''}" style="left:${x}%;top:${y}%;--faction:${factions[id].color}" title="${factions[id].name} beats ${factions[factions[id].beats].name}">${icon(factions[id].mark)}<small>${factions[id].name}</small></span>`;
    }).join('');
    return `<div class="wheel" role="img" aria-label="${cycle.map(id => `${factions[id].name} beats ${factions[factions[id].beats].name}`).join('. ')}">
      <svg viewBox="0 0 100 100" aria-hidden="true"><defs>
        <marker id="wheelTip" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#d9b06a"/></marker>
        <marker id="wheelTipOn" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0L10 5L0 10z" fill="#fff3c4"/></marker></defs>${arrows}</svg>
      ${marks}<span class="wheel-core">beats<br>the next</span></div>`;
  }

  // Tap any word: known card words open a small explanation.
  const termKeys = Object.keys(terms).filter(key => /^[A-Z]/.test(key)).sort((a, b) => b.length - a.length);
  // One pass, longest word first, so a short word is never marked inside a longer one ("On Awakening").
  const termPattern = new RegExp(`\\b(${termKeys.map(key => key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\b(?![^<]*>)`, 'g');
  const gloss = text => { const seen = new Set(); return (text ?? '').replace(termPattern, key => seen.has(key) ? key : (seen.add(key), `<button type="button" class="term" data-term="${key}">${key}</button>`)); };
  function explain(key, anchor) {
    document.querySelector('.term-card')?.remove();
    const term = terms[key]; if (!term) return;
    const card = document.createElement('div');
    card.className = 'term-card'; card.setAttribute('role', 'status');
    card.innerHTML = `<strong>${icon(term.icon)}${term.name}</strong><p>${term.text}</p><div class="term-steps"><span>${term.example[0]}</span>${icon('arrow')}<span>${term.example[1]}</span></div>`;
    (anchor.closest('dialog') ?? document.body).append(card);
    const box = anchor.getBoundingClientRect(), host = (anchor.closest('dialog') ?? document.body).getBoundingClientRect();
    card.style.left = `${Math.max(8, Math.min(host.width - card.offsetWidth - 8, box.left - host.left + box.width / 2 - card.offsetWidth / 2))}px`;
    const above = box.top - host.top - card.offsetHeight - 8;
    card.style.top = `${above > 8 ? above : box.bottom - host.top + 8}px`;
  }
  document.addEventListener('click', event => {
    const story=event.target.closest('[data-life]');
    if (story) { Animyth.chronicle.life(story.dataset.life,!!story.closest('#resultRecap')); return; }
    const memories=event.target.closest('[data-keepsake]');
    if(memories){
      Animyth.studio.open(memories.dataset.keepsake,()=>{
        if(dialog.open)Animyth.ui.renderArchive();
      });return;
    }
    const album = event.target.closest('[data-bond-album]');
    if (album) { Animyth.showcase.album(album.dataset.bondAlbum); return; }
    const term = event.target.closest('[data-term]');
    if (term) { event.stopPropagation(); explain(term.dataset.term, term); return; }
    if (!event.target.closest('.term-card')) document.querySelector('.term-card')?.remove();
  }, true);

  // ---------- Album ----------
  let undoDeck = null, savedScroll = 0;
  const compactAlbum = matchMedia('(max-width:800px), (max-aspect-ratio:1/1), (max-width:1024px) and (max-height:540px)');
  function openDetail() {
    if (!compactAlbum.matches) return;
    if (!dialog.hasAttribute('data-detail')) savedScroll = $('archiveGrid').scrollTop;
    dialog.setAttribute('data-detail','');
    dialog.scrollTop = 0;
    $('archiveInspect').scrollTop = 0;
    $('backToGrid').focus({preventScroll:true});
  }
  function backToGrid() {
    dialog.removeAttribute('data-detail');
    $('archiveGrid').scrollTop = savedScroll;
    const current = $('archiveGrid').querySelector('[aria-pressed=true]');
    current?.focus({preventScroll:true});
    current?.scrollIntoView({block:'nearest',inline:'nearest'});
  }
  const album = { realm: 'all', owned: false, filters:false, rarity:'' };
  function albumIds() {
    const have = collection.read().cards;
    const list = album.realm === 'all' ? byNumber : byNumber.filter(id => cards[id].faction === album.realm);
    return list.filter(id => (!album.owned || have[id]) && (!album.rarity || cards[id].rarity === album.rarity));
  }
  function albumBar() {
    const {cards:have,fresh}=collection.read();
    const chip = (id, label, mark, color) => {
      const all = id === 'all' ? byNumber : byNumber.filter(card => cards[card].faction === id);
      const news = fresh.filter(card => id === 'all' || cards[card].faction === id).length;
      return `<button type="button" class="chip" data-album="${id}" aria-pressed="${album.realm === id}" style="--faction:${color}" title="${label}">${icon(mark)}<span>${label}</span><small>${all.filter(card => have[card]).length}/${all.length}</small>${news ? '<i class="new-dot"></i>' : ''}</button>`;
    };
    let sets = '';
    if (album.realm !== 'all') {
      const first = byNumber.filter(id => cards[id].faction === album.realm && cards[id].starter), all = byNumber.filter(id => cards[id].faction === album.realm);
      const got = first.filter(id => have[id]).length, total = all.filter(id => have[id]).length;
      sets = `<div class="album-sets" style="--faction:${factions[album.realm].color}">
        <span class="${got === first.length ? 'done' : ''}"><b>First Light</b> ${got}/${first.length}<i><u style="width:${got / first.length * 100}%"></u></i>${got === first.length ? `${icon('check')} Complete` : `${first.length - got} to go`}</span>
        <span class="${total === all.length ? 'done' : ''}"><b>Whole realm</b> ${total}/${all.length}<i><u style="width:${total / all.length * 100}%"></u></i>${total === all.length ? `${icon('check')} Complete` : `${all.length - total} to go`}</span></div>`;
    }
    $('albumBar').innerHTML = `<div class="chips">${chip('all', 'All', 'stack', '#f6d08a')}
      <button type="button" data-filters class="chip" aria-expanded="${album.filters}">${album.realm==='all'?'Filter':factions[album.realm].name}${album.rarity?' · '+rarities[album.rarity].name:''} ${album.filters?'−':'+'}</button>${realmOrder.map(id => chip(id, factions[id].name, factions[id].mark, factions[id].color)).join('')}
      <select aria-label="Rarity" id="albumRarity">
        <option value="">All rarities</option>
        ${Object.entries(rarities).map(([id,r])=>`<option value="${id}" ${album.rarity===id?'selected':''}>${r.name}</option>`).join('')}
      </select>
      <button type="button" class="chip toggle" data-album-owned aria-pressed="${album.owned}">${icon('check')}<span>Owned</span></button></div>${sets}`;
  }
  $('albumBar').addEventListener('change', event => {
    if (event.target.id !== 'albumRarity') return;
    album.rarity = event.target.value;
    albumBar();
    Animyth.ui.renderArchive();
    $('albumRarity').focus({preventScroll:true});
  });
  // Extra rows in a legend's detail panel: bond, memories, lore.
  function detail(id) {
    const progress = collection.read(), level = collection.bondLevel(id,progress), next = collection.bondNext(id,progress), have = progress.bond[id] ?? 0;
    const lines = id === 'tovo' && !progress.wayHome?.companion ? memories[id].slice(0,2) : memories[id] ?? [];
    const book = progress.books[id], moment = book?.pinned ?? book?.recent[0] ?? book?.first;
    const crossing = Animyth.crossings[id];
    const warden = Animyth.campaign.wardens[cards[id].faction] === id;
    const restored = warden && Animyth.campaign.healed(cards[id].faction);
    const memory = lines.slice(0,level+1).map((line, index) => index < level
      ? `<li class="open">${line}</li>` : `<li class="shut">${icon('heart')} Fight ${collection.bondSteps[index] - have} more ${collection.bondSteps[index] - have === 1 ? 'battle' : 'battles'} together</li>`).join('');
    const story=Animyth.chronicle.lifeLink(id,progress);
    return `${practiceLink(id)}${story||`<p class="life-invite">${AnimythLocale.t('lifeInvite',{name:cards[id].name})}</p>`}
      <div class="atlas-bond"><button type="button" class="term" data-term="bond">Bond</button>
        <span class="bond-pips">${collection.bondSteps.map((_, index) => `<i class="${index < level ? 'on' : ''}"></i>`).join('')}</span>
        <small>${next ? `${next.have}/${next.next} battles` : 'Deepest bond'}</small></div>
      <div class="legend-tools">
      <button type="button" data-keepsake="${id}">${icon('heart')} Memories</button>
      ${have ? `<button type="button" class="quiet" data-bond-album="${id}">${icon('spark')} View bond</button>` : ''}
      </div>
      ${Animyth.echo?.shelf?.(id) ?? ''}
      ${warden ? `<p class="saved-moment">${restored ? Animyth.chronicle.landmark(cards[id].faction) : 'A playable memory. Awaken it for strength here. Win its Warden battle to heal ' + factions[cards[id].faction].name + '.'}</p>` : ''}
      ${moment && book?.pinned ? `<p class="saved-moment">Our battle · ${Animyth.studio.describe(moment)}</p>` : ''}
      ${crossing ? `<details class="ch-road"><summary>Across the bridge · ${cards[crossing.friend].name}</summary>
        <p>${crossing.text}</p>${progress.cards[crossing.friend] ? `<button type="button" class="quiet" data-action="archive" data-card="${crossing.friend}">Visit ${cards[crossing.friend].name} ›</button>` : ''}</details>` : ''}
      ${id === 'tovo' && progress.wayHome?.rescue ? `<p class="saved-moment">Our first rescue · ${cards[progress.wayHome.rescue].name} made it across.</p>` : ''}
      ${id === 'tovo' && level>=2 ? `<figure class="home-keepsake"><img loading="lazy" src="assets/story/home-${progress.wayHome?.companion?'dawn':'thread'}.webp" alt=""><figcaption>${progress.wayHome?.companion?'Three red stitches. One empty cup.':'Tovo lets you tie the first red thread.'}</figcaption></figure>` : ''}
      ${id === 'tovo' && !progress.wayHome?.companion && level>=2 ? '<p class="saved-moment">One memory waits for a mended boot.</p>' : ''}
      ${cards[id].wave===2 ? Animyth.homeChapters.story(id) : ''}
      ${lines.length ? `<ol class="atlas-memories" aria-label="Memories">${memory}</ol>` : ''}
      <div class="legend-tools">
        <button type="button" class="quiet favorite" data-favorite="${id}" aria-pressed="${progress.favorite===id}">${progress.favorite===id?'★ Favourite':'☆ Favourite'}</button>
        <button type="button" class="quiet atlas-picture" data-picture="${id}" aria-label="Save a picture of ${cards[id].name}">${icon('camera')} Save image</button>
      </div>`;
  }
  // A voluntary portrait includes its earned title. Never include player names or account data.
  async function picture(id) {
    const card = cards[id], faction = factions[card.faction], rarity = rarities[card.rarity];
    const art = new Image();
    art.src = `assets/${card.art}`;
    await art.decode();
    await document.fonts?.ready;
    const W = 900, H = 1200, canvas = Object.assign(document.createElement('canvas'), { width: W, height: H }), c = canvas.getContext('2d');
    const round = (x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
    const back = c.createLinearGradient(0, 0, 0, H); back.addColorStop(0, '#191b20'); back.addColorStop(1, '#08090b');
    round(0, 0, W, H, 44); c.fillStyle = back; c.fill();
    round(14, 14, W - 28, H - 28, 34); c.lineWidth = 6; c.strokeStyle = rarity.color; c.stroke();
    round(26, 26, W - 52, H - 52, 26); c.lineWidth = 2; c.strokeStyle = '#d7b46a88'; c.stroke();
    // Art, cover-fitted into the window.
    const box = { x: 60, y: 150, w: W - 120, h: 760 }, scale = Math.max(box.w / art.naturalWidth, box.h / art.naturalHeight);
    c.save(); round(box.x, box.y, box.w, box.h, 22); c.clip();
    c.drawImage(art, box.x + (box.w - art.naturalWidth * scale) / 2, box.y + (box.h - art.naturalHeight * scale) / 2, art.naturalWidth * scale, art.naturalHeight * scale);
    const shade = c.createLinearGradient(0, box.y + box.h - 220, 0, box.y + box.h); shade.addColorStop(0, '#0000'); shade.addColorStop(1, '#000c');
    c.fillStyle = shade; c.fillRect(box.x, box.y, box.w, box.h); c.restore();
    round(box.x, box.y, box.w, box.h, 22); c.lineWidth = 3; c.strokeStyle = faction.color; c.stroke();
    const title = getComputedStyle(document.documentElement).getPropertyValue('--title').trim() || 'Georgia, serif';
    c.textAlign = 'center'; c.fillStyle = '#f6e7c1'; c.font = `700 68px ${title}`; c.fillText(card.name, W / 2, 112);
    c.font = `600 30px ${title}`; c.fillStyle = faction.color; c.fillText(`${faction.name.toUpperCase()}  ·  ${rarity.name.toUpperCase()}`, W / 2, 978);
    c.fillStyle = '#e9dcbd'; c.font = 'italic 30px Georgia, serif';
    const story=Animyth.chronicle.lifeStory(id);
    if(story){
      c.font=`700 44px ${title}`;c.fillStyle='#ffedbd'; c.shadowColor='#080c11';c.shadowBlur=12;
      c.fillText(story.worn.title,W/2,865,W-164);
      c.shadowBlur=0;c.font='italic 30px Georgia, serif';c.fillStyle='#e9dcbd';
    }
    const line=story?story.worn.voice:Animyth.legendLines[id];
    const words = line.split(' '); let row = '', y = 1036;
    for (const word of words) { if (c.measureText(`${row} ${word}`).width > W - 180) { c.fillText(row, W / 2, y); row = word; y += 40; } else row = row ? `${row} ${word}` : word; }
    if (row) c.fillText(row, W / 2, y);
    c.font = `700 26px ${title}`; c.fillStyle = '#b9a67f';
    c.textAlign = 'left'; c.fillText(`№ ${String(numberOf(id)).padStart(3, '0')} / ${byNumber.length}`, 64, H - 58);
    c.textAlign = 'right'; c.fillText('ANIMYTH', W - 64, H - 58);
    return canvas;
  }
  async function savePicture(id) {
    try {
      const canvas = await picture(id);
      const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
      const link = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: `animyth-${id}.png` });
      link.click(); setTimeout(() => URL.revokeObjectURL(link.href), 4000);
      Animyth.ui.announce?.(`A picture of ${cards[id].name} was saved.`);
    } catch { Animyth.ui.announce?.('The picture could not be made.'); }
  }
  function lockedDetail(id) {
    const card = cards[id], faction = factions[card.faction];
    return `<section class="atlas-detail atlas-detail-locked" style="--faction:${faction.color};--rarity:${rarities[card.rarity].color}">
      <p class="atlas-number">№ ${String(numberOf(id)).padStart(3, '0')}</p>
      <h3>???</h3>
      <p class="atlas-faction">${icon(faction.mark)}${faction.name}</p>
      <p class="atlas-rarity">${gem(card.rarity)}${rarities[card.rarity].name}</p>
      <p class="atlas-lore">${card.wave === 1 ? 'Still asleep in a card. Win battles to earn packs and wake it.' : 'Find this legend in Story · The Way Home. Borrow a deck to practise before Haven.'}</p>
    </section>`;
  }

  // ---------- Deck builder ----------
  const build = { element: null, cost: null, rarity: null, owned: true, tip: 0 };
  const foeAhead = () => {
    const node = Animyth.campaign?.node();
    if (!node || node.ending) return null;
    // The Warden ahead is named by id in the first realm and as { id, rule } in the later ones.
    const boss = Animyth.campaign.paths[node.realm]?.at(-1)?.match().boss, warden = cards[boss?.id ?? boss];
    return node.kind === 'rival' ? cards[Animyth.campaign.rivalPal()]?.faction ?? node.realm : warden ? warden.faction : node.realm;
  };
  function abilityDescription(id) {
    const ability = cardText(id, true).ability;
    const variant = bridgeVariant(id);
    const classic = variant && cardText(id).ability;
    const lines = [
      ability && `${variant ? bridgeLabel(id)+' · ' : ''}${ability.name} · ${ability.timing}. ${ability.text}`,
      variant && `${classicLabel(id)} · ${classic ? classic.name+' · '+classic.timing+'. '+classic.text : 'No ability'}`,
    ].filter(Boolean);
    return lines.length ? ` aria-description="${lines.join(' ')}"` : '';
  }

  // One preview outside the scrolling grid, shared by the pool and the twelve deck slots.
  const preview = document.createElement('div');
  preview.className = 'deck-ability';
  preview.setAttribute('role', 'tooltip');
  let holdTimer, heldCard, previewTile;
  function hideAbility() {
    clearTimeout(holdTimer);
    previewTile = null;
    preview.remove();
  }
  function showAbility(tile) {
    hideAbility();
    const id = tile.dataset.drag ?? tile.dataset.deckCard;
    const ability = cardText(id, true).ability;
    const variant = bridgeVariant(id);
    const classic = variant && cardText(id).ability;
    if (!ability) return;
    const card = cards[id], faction = factions[card.faction];
    previewTile = tile;
    preview.classList.toggle('touch', tile === heldCard);
    preview.style.setProperty('--faction', faction.color);
    preview.innerHTML = `<small>${icon(faction.mark)}${card.name}${variant ? ' · '+bridgeLabel(id) : ''} · ${ability.timing}</small>
      <strong>${ability.name}</strong><p>${ability.text}</p>
      ${variant ? `<small>${classicLabel(id)} · ${classic ? classic.timing : 'No ability'}</small>` : ''}
      ${classic ? `<strong>${classic.name}</strong><p>${classic.text}</p>` : ''}`;
    dialog.append(preview);
    positionAbility(tile);
  }
  function positionAbility(tile) {
    const box = tile.getBoundingClientRect(), gap = 10;
    const width = preview.offsetWidth, height = preview.offsetHeight;
    const above = box.top - height - gap;
    const below = box.bottom + gap;
    const top = above >= gap || below + height > innerHeight - gap ? above : below;
    preview.style.left = `${Math.max(gap, Math.min(innerWidth - width - gap, box.left + (box.width - width) / 2))}px`;
    preview.style.top = `${Math.max(gap, Math.min(innerHeight - height - gap, top))}px`;
  }

  function bindDeckPreviews(view) {
    // Mobile WebKit can synthesize mouse events over a different card after scrolling.
    const hover = matchMedia('(any-hover: hover)');
    const tileAt = target => target?.closest?.('.deck-tile, .tray-card[data-deck-card]');
    view.addEventListener('pointerover', event => {
      const tile = tileAt(event.target);
      if (tile && hover.matches && event.pointerType === 'mouse' && !event.buttons && !tile.contains(event.relatedTarget)) showAbility(tile);
    });
    view.addEventListener('pointerout', event => {
      const tile = tileAt(event.target);
      if (tile && hover.matches && event.pointerType === 'mouse' && !tile.contains(event.relatedTarget)) hideAbility();
    });
    view.addEventListener('focusin', event => {
      const tile = tileAt(event.target);
      if (tile && event.target.matches(':focus-visible')) showAbility(tile);
    });
    view.addEventListener('focusout', event => {
      if (previewTile?.contains(event.target)) hideAbility();
    });

    // Keep an ordinary tap for deck edits. A hold reads the card without activating it on release.
    preview.addEventListener('click', hideAbility);
    dialog.addEventListener('pointerdown', event => {
      if (preview.contains(event.target)) return;
      hideAbility();
      heldCard = null;
      const tile = tileAt(event.target);
      if (!tile || !event.isPrimary || event.pointerType === 'mouse') return;
      holdTimer = setTimeout(() => {
        heldCard = tile;
        showAbility(tile);
      }, 400);
    });
    view.addEventListener('pointerup', () => clearTimeout(holdTimer));
    view.addEventListener('pointercancel', hideAbility);
    view.addEventListener('contextmenu', event => {
      if (tileAt(event.target) && (!hover.matches || event.pointerType === 'touch')) event.preventDefault();
    });
    view.addEventListener('click', event => {
      if (heldCard && heldCard.contains(event.target) && event.detail) {
        event.preventDefault();
        event.stopPropagation();
        heldCard = null;
      }
    });
    dialog.addEventListener('scroll', () => {
      // A focused or hovered card can scroll into view just after its preview opens.
      if (previewTile && !preview.classList.contains('touch') &&
          previewTile.matches(':hover, :focus-visible, :has(:focus-visible)')) positionAbility(previewTile);
      else hideAbility();
    }, true);
    dialog.addEventListener('close', hideAbility);
    dialog.addEventListener('cancel', event => {
      if (preview.isConnected) { event.preventDefault(); hideAbility(); }
    });
    window.addEventListener('resize', hideAbility);
  }

  function deckTile(id, progress) {
    const card = Animyth.bridgeCard(id, true), owned = progress.cards[id], inDeck = progress.deck.includes(id), full = progress.deck.length >= deckTools.SIZE;
    return `<div class="deck-tile${inDeck ? ' picked' : ''}${owned ? '' : ' missing'}" style="--faction:${factions[card.faction].color}" draggable="${Boolean(owned)}" data-drag="${id}">
      <button type="button" class="deck-add" data-rarity="${card.rarity}" data-finish="${owned?.finish ?? 'standard'}" data-deck-card="${id}"${!owned || (!inDeck && full) ? ' disabled' : ''} aria-pressed="${inDeck}"${abilityDescription(id)}
        aria-label="${card.name}, costs ${card.cost}, ${card.power} Power, ${card.life} Health${inDeck ? ', in your deck' : ''}">
        ${Animyth.cardFace(id, { bridges: true, finish: owned?.finish ?? 'standard', edition: owned?.edition ?? null, serial: owned?.serial, alive: false, lazy: true })}
        ${inDeck ? `<span class="deck-check">${icon('check')}</span>` : ''}
      </button>
      ${owned ? `<button type="button" class="deck-info" data-deck-info="${id}" aria-label="About ${card.name}"${abilityDescription(id)}>i</button>` : ''}</div>`;
  }
  // Decks can also be edited in Legends or imported from a link. Never replay a stale edit.
  function canUndo(progress) {
    return undoDeck?.slot === progress.slot && undoDeck.after.length === progress.deck.length &&
      undoDeck.after.every((id, i) => progress.deck[i] === id);
  }
  function renderDeck(focus) {
    hideAbility();
    // Before the starter packs are open there is no deck to build yet: say so, show the twelve that are coming,
    // and give the one button that leads there.
    if (collection.needsStarter()) {
      const progress = collection.read(), waiting = collection.waiting(), left = collection.starterLeft();
      const [kicker, title, words, label, act] = waiting
        ? [`${waiting} ${waiting === 1 ? 'pack' : 'packs'} waiting`, 'Open your starter packs', 'When all six are open, your deck of twelve is ready and you can change it here.', 'Open my packs', 'packs']
        : progress.matches > 0 ? [`${left} starter ${left === 1 ? 'pack' : 'packs'} to go`, 'Your deck is nearly here', 'Win a battle to earn the next pack. When all six are open, your deck of twelve is ready.', 'Back to the battle', 'play']
        : ['Your first deck', 'Twelve legends are waiting for you', 'Play your first battle. Your prize is six starter packs: thirty legends, and this deck of twelve ready to play.', 'Play my first battle', 'play'];
      $('deckView').innerHTML = `<section class="deck-locked" aria-label="Your first deck">
        <div class="deck-locked-words"><p class="deck-locked-kicker">${kicker}</p><h3>${title}</h3><p>${words}</p>
          <button type="button" class="primary" data-deck-start="${act}">${label}</button></div>
        <div class="deck-locked-row" aria-label="The twelve you start with">${Animyth.starterDeck.map((id, at) => `<span class="deck-locked-card${progress.cards[id] ? ' is-owned' : ''}" style="--at:${at}">${Animyth.cardFace(id, { ...(progress.cards[id] ?? {}), alive: false, lazy: true })}</span>`).join('')}</div>
        <p class="deck-locked-note">${Object.keys(progress.cards).length ? `${Animyth.starterDeck.filter(id => progress.cards[id]).length} of these twelve are already yours.` : 'The twelve you start with.'}</p>
      </section>`;
      return;
    }
    const progress = collection.read(), deck = [...progress.deck].sort((a, b) => cards[a].cost - cards[b].cost || playable.indexOf(a) - playable.indexOf(b));
    if (!canUndo(progress)) undoDeck = null;
    const slots = undoDeck?.slots ?? deck;
    const bars = deckTools.curve(deck), mix = deckTools.mix(deck), tall = Math.max(4, ...Object.values(bars));
    const pool = playable.filter(id => (!build.owned || progress.cards[id]) && (!build.element || cards[id].faction === build.element)
      && (!build.cost || Math.min(5, cards[id].cost) === build.cost) && (!build.rarity || cards[id].rarity === build.rarity))
      .sort((a, b) => cards[a].cost - cards[b].cost || realmOrder.indexOf(cards[a].faction) - realmOrder.indexOf(cards[b].faction));
    const filter = (kind, value, label, body, color = '#f6d08a') =>
      `<button type="button" class="chip" data-filter="${kind}" data-value="${value}" aria-pressed="${build[kind] === value}" title="${label}" aria-label="${label}" style="--faction:${color}">${body}</button>`;
    const slotTab = (entry, index) => {
      const cover = entry.cards[0];
      return `<button type="button" class="slot-tab" data-slot="${index}" aria-pressed="${index === progress.slot}">
        ${cover ? `<img alt="" src="assets/${cards[cover].art}">` : `<span class="slot-empty">${icon('plus')}</span>`}
        <span>${entry.name || `Deck ${index + 1}`}</span><small>${entry.cards.length}/12</small></button>`;
    };
    const hints = deckTools.hints(deck, foeAhead());
    const playing = collection.deck();
    const tideSwap = Animyth.campaign.node()?.realm==='tide' && Animyth.campaign.node()?.index===1 &&
      [['skifer','plumm'],['cindrel','murkit'],['kazrith','lunessa']].find(([from,to])=>deck.includes(from)&&!deck.includes(to)&&progress.cards[to]);
    const note = deck.length === deckTools.SIZE ? `${icon('check')} Ready for battle`
      : `${deckTools.missing(deck)}${playing ? ' Battles use your last complete deck until then.' : ''}`;
    // Redrawing must not move the player: remember where every scrolling part was and put it back.
    const view = $('deckView'), kept = [];
    for (const selector of ['.deck-grid', '.deck-side', '.deck-tray']) { const part = view.querySelector(selector); if (part) kept.push([selector, part.scrollTop, part.scrollLeft]); }
    const outer = []; for (let node = view; node; node = node.parentElement) if (node.scrollTop || node.scrollLeft) outer.push([node, node.scrollTop, node.scrollLeft]);
    const page = [scrollX, scrollY];
    queueMicrotask(() => {
      for (const [selector, top, left] of kept) { const part = view.querySelector(selector); if (part) { part.scrollTop = top; part.scrollLeft = left; } }
      for (const [node, top, left] of outer) { node.scrollTop = top; node.scrollLeft = left; }
      if (scrollY !== page[1]) scrollTo(page[0], page[1]);
    });
    $('deckView').innerHTML = `
      <section class="deck-pool" aria-label="Your legends">
        <div class="deck-filters">
          <div class="chips">${realmOrder.map(id => filter('element', id, factions[id].name, icon(factions[id].mark), factions[id].color)).join('')}</div>
          <div class="chips">${[1, 2, 3, 4, 5].map(cost => filter('cost', cost, `Costs ${cost}${cost === 5 ? ' or more' : ''}`, `${icon('bolt')}<b>${cost}${cost === 5 ? '+' : ''}</b>`)).join('')}</div>
          <div class="chips">${Object.keys(rarities).map(id => filter('rarity', id, rarities[id].name, gem(id), rarities[id].color)).join('')}
            <button type="button" class="chip toggle" data-filter="owned" data-value="true" aria-pressed="${build.owned}">${icon('check')}<span>Owned</span></button></div>
        </div>
        <div class="deck-grid" id="deckGrid">${pool.map(id => deckTile(id, progress)).join('') || '<p class="deck-none">No legends match. Clear a filter.</p>'}</div>
      </section>
      <aside class="deck-side" aria-label="Deck overview">
        ${tideSwap ? `<button type="button" class="quiet" data-veil="${tideSwap.join(',')}">Try Veil · ${cards[tideSwap[0]].name} → ${cards[tideSwap[1]].name} · same cost</button>` : ''}
        <div class="deck-quick"><button type="button" class="quiet" data-deck="tray" aria-controls="deckTray" aria-expanded="${view.hasAttribute('data-tray')}">My deck · ${progress.deck.length}/12</button><button type="button" class="quiet" data-deck="more" aria-expanded="${view.hasAttribute('data-more')}">More</button></div>
        <p class="deck-hold-hint">${icon('spark')}Hold a card to see its ability</p>
        <div class="slot-tabs">${progress.decks.map(slotTab).join('')}</div>
        <label class="deck-title"><span class="sr-only">Deck name</span><input id="deckName" maxlength="18" placeholder="Deck ${progress.slot + 1}" value="${(progress.decks[progress.slot].name ?? '').replace(/"/g, '&quot;')}"></label>
        <p class="deck-count ${deck.length === deckTools.SIZE ? 'full' : ''}"><b>${deck.length}</b> of ${deckTools.SIZE}</p>
        <div class="deck-curve" role="img" aria-label="Cost curve: ${Object.entries(bars).map(([cost, count]) => `${count} at cost ${cost}`).join(', ')}">
          ${Object.entries(bars).map(([cost, count]) => `<span><i style="--h:${count / tall}" data-count="${count}"></i><b>${cost}${cost === '5' ? '+' : ''}</b></span>`).join('')}
          <small>${icon('bolt')} cost</small></div>
        <div class="deck-mix">${realmOrder.map(id => `<span class="${mix[id] ? 'on' : ''}" style="--faction:${factions[id].color}" title="${factions[id].name}: ${mix[id] ?? 0}">${icon(factions[id].mark)}${mix[id] ?? ''}</span>`).join('')}</div>
        <div class="deck-ani"><img alt="" src="assets/voices/ani.webp"><p><strong>Ani</strong>${hints.join(' ')}</p></div>
        <p class="deck-note ${deck.length === deckTools.SIZE ? 'ok' : ''}" role="status">${note}</p>
        <div class="deck-actions">
          <button type="button" class="primary kalyra-primary" data-deck="finish"${deck.length === deckTools.SIZE ? ' disabled' : ''}>Finish my deck</button>
          ${undoDeck ? '<button type="button" class="quiet" data-deck="undo">Undo edit</button>':''}
          <button type="button" class="quiet" data-deck="clear"${deck.length ? '' : ' disabled'}>Empty</button>
          <button type="button" class="quiet" data-deck="borrow">Borrow a deck</button>
          <button type="button" class="quiet" data-deck="share"${deck.length ? '' : ' disabled'}>Share</button>
          <button type="button" class="quiet" data-deck="paste">Use a code</button>
        </div>
        <div class="deck-extra" id="deckExtra" hidden></div>
      </aside>
      <section class="deck-tray" id="deckTray" aria-label="Your deck, ${deck.length} of 12">
        <div class="tray-tools">
          <strong>${icon('stack')}${deck.length}/${deckTools.SIZE}</strong>
          <span>${undoDeck?.removed ? `<b>${cards[undoDeck.removed].name} removed</b> Choose a card to fill the gap.` :
            deck.length === deckTools.SIZE ? 'Select a card to remove it' : 'Choose a card to add'}</span>
          ${undoDeck ? `<button type="button" class="tray-undo" data-deck="undo">${icon('replay')} Undo</button>` : ''}
        </div>
        ${Array.from({ length: deckTools.SIZE }, (_, index) => {
          const id = slots[index];
          const mine = progress.cards[id] ?? {};
          return id ? `<button type="button" class="tray-card" data-deck-card="${id}" style="--faction:${factions[cards[id].faction].color}" aria-label="Remove ${cards[id].name} from deck"${abilityDescription(id)}>
            ${Animyth.cardFace(id, { bridges: true, finish: mine.finish ?? 'standard', edition: mine.edition ?? null, serial: mine.serial, alive: false })}</button>`
            : `<span class="tray-card empty" aria-hidden="true">${icon('stack')}</span>`;
        }).join('')}
      </section>`;
    if (focus) $('deckView').querySelector(focus)?.focus({ preventScroll: true });
    guideSwap();
  }
  function setDeck(list, message) {
    const previous = collection.read();
    undoDeck = {slot:previous.slot, cards:previous.deck, after:collection.setDeck(list).deck};
    refreshCollection();
    renderDeck();
    if (message) announce(message);
  }
  function editCard(progress, id, fromTray = false) {
    const removing = progress.deck.includes(id);
    if (!progress.cards[id] || (!removing && (fromTray || progress.deck.length >= deckTools.SIZE))) return;
    // Display order is by cost. Keep holes in the tray only, so a second tap can't lift a neighbour.
    const slots = Array.from($('deckTray').querySelectorAll('.tray-card'), el => el.dataset.deckCard ?? null);
    const swap = !removing && canUndo(progress) && undoDeck.removed ? undoDeck : null;
    const index = removing ? slots.indexOf(id) : swap?.index ?? slots.indexOf(null);
    if (index < 0 || slots.filter(Boolean).length !== progress.deck.length || !progress.deck.every(card => slots.includes(card))) {
      renderDeck();
      return;
    }
    const before = swap?.cards ?? progress.deck;
    const after = swap ? collection.setDeck(before.map(old => old === swap.removed ? id : old)).deck : collection.toggleDeck(id).deck;
    slots[index] = removing ? null : id;
    // Removing and immediately filling the gap is one undoable swap, in the original saved order.
    undoDeck = swap?.removed === id ? null : {slot:progress.slot, cards:before, after, slots, index, removed:removing ? id : null};
    Animyth.soundscape?.placement?.(removing ? 'lift' : 'land');
    refreshCollection();
    renderDeck(fromTray ? '.tray-undo' : `.deck-add[data-deck-card="${id}"]`);
    announce(`${cards[id].name} ${removing ? 'removed from' : 'added to'} the deck. ${after.length} of 12.`);
    if (swapGuide && !removing) {
      swapGuide = false;
      Animyth.ui.say?.('ani', 'That is all there is to it. The deck is yours now.');
      guideSwap();
    }
  }
  function extra(html) { if(html) $('deckView').setAttribute('data-more',''); const box = $('deckExtra'); box.hidden = !html; box.innerHTML = html ?? ''; }
  function deckClick(event) {
    const progress = collection.read();
    const veil = event.target.closest('[data-veil]');
    if (veil) {
      const [from,to]=veil.dataset.veil.split(',');
      if (progress.cards[to] && !progress.deck.includes(to))
        setDeck(progress.deck.map(id=>id===from?to:id),'Veil has an advantage against Tide. You can undo this edit.');
      return;
    }
    const card = event.target.closest('[data-deck-card]');
    if (card) {
      editCard(progress, card.dataset.deckCard, card.classList.contains('tray-card'));
      return;
    }
    const info = event.target.closest('[data-deck-info]');
    if (info) { Animyth.ui.inspectLegend(info.dataset.deckInfo); return; }
    const filter = event.target.closest('[data-filter]');
    if (filter) {
      const kind = filter.dataset.filter, raw = filter.dataset.value, value = kind === 'cost' ? Number(raw) : kind === 'owned' ? true : raw;
      build[kind] = kind === 'owned' ? !build.owned : build[kind] === value ? null : value;
      renderDeck(`[data-filter="${kind}"][data-value="${raw}"]`);
      return;
    }
    const slot = event.target.closest('[data-slot]');
    if (slot) { collection.chooseSlot(Number(slot.dataset.slot)); refreshCollection(); renderDeck(`[data-slot="${slot.dataset.slot}"]`); return; }
    const borrow = event.target.closest('[data-borrow]');
    if (borrow) {
      const starter = starterDecks.find(item => item.id === borrow.dataset.borrow), have = starter.cards.filter(id => progress.cards[id]);
      setDeck(deckTools.finish(have, Object.keys(progress.cards), [cards[starter.pal].faction]), `${starter.name} is now in this deck slot.`);
      return;
    }
    const action = event.target.closest('[data-deck]')?.dataset.deck;
    if (action === 'finish') setDeck(deckTools.finish(progress.deck, Object.keys(progress.cards), [cards[pal()].faction]), 'Ani filled the empty slots. Your own picks stayed.');
    if (action === 'more') { $('deckView').toggleAttribute('data-more'); $('deckView').removeAttribute('data-tray'); }
    if (action === 'tray') { $('deckView').toggleAttribute('data-tray'); $('deckView').removeAttribute('data-more'); }
    if (action === 'more' || action === 'tray') {
      const view = $('deckView');
      if (swapGuide) { swapGuide = false; guideSwap(); }
      view.querySelector('[data-deck=tray]').setAttribute('aria-expanded', String(view.hasAttribute('data-tray')));
      view.querySelector('[data-deck=more]').setAttribute('aria-expanded', String(view.hasAttribute('data-more')));
    }
    if (action === 'undo' && canUndo(progress)) {
      const restored = undoDeck.cards.find(id => !progress.deck.includes(id));
      const deck = collection.setDeck(undoDeck.cards).deck;
      undoDeck = null;
      refreshCollection();
      renderDeck(restored && event.target.closest('#deckTray') ? `.tray-card[data-deck-card="${restored}"]` : '.slot-tab[aria-pressed=true]');
      announce(`Edit undone. ${deck.length} of 12.`);
    }
    if (action === 'clear' && confirm('Empty this deck? You can undo this edit.')) setDeck([], 'The deck is empty. Battles use your last complete deck.');
    if (action === 'borrow') extra(`<p class="extra-title">Three decks to borrow. Each one has a simple plan.</p>${starterDecks.map(starter => {
      const have = starter.cards.filter(id => progress.cards[id]).length;
      return `<button type="button" class="borrow" data-borrow="${starter.id}"><img alt="" src="assets/${cards[starter.pal].art}"><span><strong>${starter.name}</strong>${starter.idea}<small>${have === 12 ? 'You have every card' : `You have ${have} of 12. The rest is filled from your legends.`}</small></span></button>`;
    }).join('')}`);
    if (action === 'share') {
      const code = deckTools.encode(progress.deck);
      const expanded = progress.deck.some(id => cards[id].wave === 2);
      const link = `${location.origin}${location.pathname}?${expanded ? 'wayhome=1&amp;' : ''}deck=${code}`;
      extra(`<p class="extra-title">Share this deck. Anyone can paste the code under "Use a code".</p>
        <output class="share-code">${code}</output>
        <div class="deck-actions"><button type="button" class="quiet" data-copy="${code}">Copy code</button><button type="button" class="quiet" data-copy="${link}">Copy link</button></div>`);
    }
    if (action === 'paste') {
      extra(`<p class="extra-title">Paste a deck code or link.</p><input id="deckCode" class="share-input" placeholder="AM2-…" aria-label="Deck code or link" autocomplete="off" spellcheck="false">
        <div class="deck-actions"><button type="button" class="primary kalyra-primary" data-deck="import">Use this deck</button></div><p class="extra-note" id="deckCodeNote" role="status"></p>`);
      $('deckCode').focus();
    }
    if (action === 'import') importCode($('deckCode').value);
    const copy = event.target.closest('[data-copy]');
    if (copy) navigator.clipboard?.writeText(copy.dataset.copy).then(() => { copy.textContent = 'Copied'; }, () => { copy.textContent = 'Select and copy it by hand'; });
  }
  // A shared deck is never blocked: cards the player lacks are named and the gaps are left to fill.
  function importCode(text) {
    const list = deckTools.decode(text), note = $('deckCodeNote');
    if (!list) { if (note) note.textContent = 'Use an AM2- code or an older AM1- code.'; return false; }
    const have = collection.read().cards, mine = list.filter(id => have[id]), lacking = list.filter(id => !have[id]);
    setDeck(mine, `Deck loaded with ${mine.length} cards.`);
    extra(lacking.length ? `<p class="extra-title">Loaded ${mine.length} cards. You do not have these yet:</p>
      <div class="lacking">${lacking.map(id => `<span style="--faction:${factions[cards[id].faction].color}"><img alt="" src="assets/${cards[id].art}">${cards[id].name}</span>`).join('')}</div>
      <p class="extra-note">Fill the gaps yourself, or tap Finish my deck.</p>` : `<p class="extra-title">${icon('check')} Deck loaded. You have every card.</p>`);
    return true;
  }
  // The first visit to the builder is one guided swap, so it arrives as a reward and not as homework.
  let swapGuide = false;
  function guideSwap() {
    $('deckView').toggleAttribute('data-guide', swapGuide);
    let tip = $('deckView').querySelector('.deck-guide');
    if (!swapGuide) { tip?.remove(); return; }
    const progress = collection.read(), full = progress.deck.length === deckTools.SIZE;
    if (!tip) { tip = document.createElement('p'); tip.className = 'deck-guide'; tip.setAttribute('role', 'status'); $('deckView').querySelector('.deck-side').prepend(tip); }
    tip.innerHTML = `<img alt="" src="assets/voices/ani.webp"><span><strong>Your first swap</strong>${full
      ? 'Select a card in your deck to remove it.' : 'Choose a new card from your collection.'}</span><button type="button" class="quiet" data-guide-skip>Skip</button>`;
  }

  // ---------- Card guide ----------
  // Resolve the board puzzles with the same reveal, movement, clash and
  // scoring rules as a real turn. Nothing is read from or saved to the match.
  function practiceRound(topic, choice) {
    const battle = Animyth.battle, state = battle.createMatch(0,{ bridges:true, traits:[], random:()=>0.5 });
    const at = (id,lane) => ({id,lane});
    state.round = drills[topic].round;
    let mine, theirs = [at('slagmaw',1)];
    if (topic === 'trap') {
      mine = [at('emberhorn',0),at('bulo',1)];
      if (choice === 'bulo') mine.reverse();
    } else if (topic === 'spark') {
      mine = [at('cindrel',0),at('pyrrit',1),at('mirrow',2)];
      if (choice === 'pyrrit') mine.unshift(mine.splice(1,1)[0]);
      if (choice === 'mirrow') mine.unshift(mine.pop());
      theirs = [at('revling',0),at('skifer',1),at('mossum',2)];
    } else if (topic === 'draw') {
      mine = [at('flarrow',0),at('halowl',1)];
      if (choice === 'halowl') mine.reverse();
      theirs = [];
    } else {
      // The unexchanged Swashle gains one Power. A five-Power opponent
      // makes staying a tie on this bridge and rescuing Pebblo a win.
      theirs = [at('prismane',1)];
      const previous = [at('aegisaur',0),at('harbrook',0),at('pebblo',1)];
      Object.assign(state.sides[0],{energy:20,hand:previous.map(p=>p.id)});
      const board = battle.preview(state,0,previous).sides[0].board;
      board.flat().forEach(unit => { delete unit.planned; });
      board[1][0].life=1;
      state.sides[0].board = board;
      mine = [choice === 'swashle' ? {...at('swashle',1),destination:0} : at('swashle',1)];
    }
    [mine,theirs].forEach((plays,i)=>Object.assign(state.sides[i],{energy:battle.energyByRound[state.round-1],hand:plays.map(p=>p.id),deck:[]}));
    if (topic === 'draw') {
      state.sides[0].deck = ['leviarch','cindrel'];
      const next = battle.resolveRound(state,[{plays:mine},{}],false).state;
      return `Round ${next.round} · Leviarch costs ${battle.cost(next,0,'leviarch')}`;
    }
    const [us,them] = battle.resolveRound(state,[{plays:mine},{plays:theirs}],false,false).state.history.at(-1).scored;
    return `You ${us} – ${them} Rival`;
  }

  const drills = {
    trap: {
      label:'Order', action:'Try a push', title:'Set a trap', round:4,
      scene:'Slagmaw is in the middle. Emberhorn gets +2 Power if no one faces it on the left. Bulo pushes Slagmaw left.',
      ask:'Which card should you play first?',
      choices:[
        ['emberhorn','Left','Emberhorn gets +2 before the push. Both fall on the left. Bulo wins the middle alone.',true],
        ['bulo','Middle','Slagmaw arrives too soon. Emberhorn loses its bonus and Slagmaw survives. Try the other order.'],
      ],
    },
    spark: {
      label:'Chain', action:'Try a chain', title:'Light three bridges', round:6,
      scene:'You face Reefling, Shaleback and Mossum. Cindrel deals 1. Pyrrit needs a hit next door. Mirrow copies a nearby gain.',
      ask:'Who goes first? The others follow from left to right.',
      choices:[
        ['cindrel','Left','Reefling survives the hit. Pyrrit gains +2, Mirrow copies it and you take two bridges.',true],
        ['pyrrit','Middle','No one has taken damage yet. Pyrrit gets no bonus and Mirrow has nothing to copy.'],
        ['mirrow','Right','Too early to copy. Pyrrit takes the middle, but the right ends in a tie.'],
      ],
    },
    rescue: {
      label:'Swap', action:'Try a rescue', title:'Save Pebblo', round:6,
      scene:'Pebblo has 1 Health and faces Prismane in the middle. On the left, Aegisaur guards Harbrook.',
      ask:'Play Swashle behind Pebblo. Swap the fronts?',
      choices:[
        ['pebblo','Stay','Pebblo falls. Swashle gets +1 Power, tying Prismane at 5. Only the left bridge scores.'],
        ['swashle','Swap left','Harbrook heals Pebblo for 2. Aegisaur stands firm in the middle. You win both bridges.',true],
      ],
    },
    draw: {
      label:'Draw', action:'Try a draw', title:'A letter for Halowl', round:3,
      scene:'Play Flarrow and Halowl on neighbouring bridges. Halowl draws Leviarch, which usually costs 6. You’ll have 5 energy next round.',
      ask:'Who goes first to make Leviarch affordable?',
      choices:[
        ['flarrow','Left','Special Delivery is ready before the draw. Spend your 5 energy on Leviarch now. The discount lasts one round.',true],
        ['halowl','Middle','The card is yours. Flarrow arrived too late for the discount, so Leviarch must wait.'],
      ],
    },
    read: {
      label:'Peek', action:'Try a peek', title:'A glimpse in the mist',
      scene:'Last round, you played Gloamer. Now you can see Leviarch in your rival’s hand.',
      ask:'What do you know for sure?',
      choices:[
        ['gloamer','They have it','You saw one random card for this turn. Your rival knows you looked. Keep another bridge open.',true],
        ['leviarch','They’ll play it','A peek reveals a card, never a plan. Your rival can still hold Leviarch back.'],
      ],
    },
  };
  let drillKey = 'trap';
  const miniature = id => `<img src="assets/thumbs/${id}.webp" width="56" height="56" loading="lazy" decoding="async" alt="">`;
  function drillBody() {
    const drill = drills[drillKey];
    return `<strong>${drill.title}${drill.round ? ` · Round ${drill.round}` : ''}</strong>
      <p>${drill.scene}</p>
      <b>${drill.ask}</b>
      <div class="bridge-choices">${drill.choices.map(([id,label]) => `<button type="button" data-answer="${id}" aria-pressed="false">
        ${miniature(id)}${drill.round && drillKey !== 'rescue' ? `<small>${label}</small>${cards[id].name}` : label}
      </button>`).join('')}</div>
      <p class="bridge-feedback" role="status">${drill.round ? 'Try each choice and compare the results.' : 'Make a choice to see what happens.'}</p>`;
  }
  function bridgeChapter(fromLegend) {
    return `<div class="bridge-workshop">
      <div class="bridge-topics" role="group" aria-label="Choose a puzzle">${Object.entries(drills).map(([key,{label}]) =>
        `<button type="button" data-drill="${key}" aria-pressed="${key===drillKey}">${label}</button>`).join('')}</div>
      <div class="bridge-puzzle">${drillBody()}</div>
      ${fromLegend ? `<button type="button" data-return-legend="${fromLegend}">← Back to ${cards[fromLegend].name}</button>` : ''}
    </div>
    <h4 class="guide-sub"><span>Bridge abilities</span></h4>
    <p>Try these moves in solo battles after your first lesson. Open <b>Rivals</b> for ranked play. <b>Live match</b> uses the same rules against a person or an AI. Choose <b>Rival deck</b> to face a saved deck. For a friendly duel, choose <b>Play a friend → Play each other</b>.</p>
    <p>Co-op uses <b>Classic</b> cards. If a rival has an older game version, look for <b>Classic</b> before the match. These battles use the original abilities and end without overtime.</p>
    <p>Playing two or more cards? Tap a numbered portrait under <b>Reveal order</b> to make that legend go first. All cards land together. The side with initiative uses its abilities first, then the other side takes a turn. Initiative switches each round. Awakening and Calls come before the clash.</p>
    <div class="bridge-pairs">${Object.entries(bridgePartners).map(([id,[partner,tip]])=>{
      const ability = cardText(id,true).ability;
      return `<details><summary>${miniature(id)}<span>${cards[id].name} <small>${ability.name}</small></span></summary>
        <p>${id==='pyrrit' ? 'Starts at 2 Power. ' : ''}${ability.timing} · ${ability.text}</p>
        <p><b>${cards[partner].name}</b> · ${tip}</p></details>`;
    }).join('')}</div>
    <p>In solo and Rivals, <b>Drain</b> heals after the clash. Your legend must survive to get the Health back.</p>
    <h4 class="guide-sub"><span>Bonus draws</span></h4>
    <p>Read the timing. Halowl draws on play. A draw marked <b>On Awakening</b> needs a star. Extra cards come from your deck, on top of the usual draw. Use them from next round. An empty deck or a final turn leaves no extra play.</p>
    <h4 class="guide-sub" id="bridgeOvertime" tabindex="-1"><span>Overtime</span></h4>
    <p><b>Rivals only.</b> Tied after six rounds? Live matches, friendly duels and battles against saved decks go to overtime. Solo, co-op and Classic battles skip overtime.</p>
    <p>Keep your points and clear the board. Each player gets four random cards from their original deck and one Awakening. No Calls, Gifts or lane traits.</p>
    <p>Play up to three more rounds with 6, 7 and 7 energy. Draw one card at the start of Overtime 2 and 3. Each bridge is worth one point. The first lead at round end wins. Still tied after Overtime 3? Higher total Power wins. Equal Power means a draw.</p>`;
  }
  function answerPuzzle(button) {
    const drill = drills[drillKey], choice = button.dataset.answer;
    const [, , feedback, solved] = drill.choices.find(([id]) => id === choice);
    const host = button.closest('.bridge-puzzle'), status = host.querySelector('.bridge-feedback');
    const heading = drill.round ? practiceRound(drillKey,choice) : solved ? 'Exactly' : 'Try again';
    host.querySelectorAll('[data-answer]').forEach(other => other.setAttribute('aria-pressed',String(other===button)));
    status.toggleAttribute('data-solved', Boolean(solved));
    status.innerHTML = `<b>${heading}</b> ${feedback}`;
    status.scrollIntoView({block:'nearest'});
  }

  // Chapters shown one at a time, chosen from a rail of medallions. The first is a display case:
  // the child's own companion card in the middle, six tiles around it, a gold thread from each tile to its place on the card.
  const guide = { step: 0, timer: 0, chapter: 'read' };
  const callouts = [
    ['cost', 'How much energy it costs to play'], ['power', 'How hard it hits'], ['health', 'How much damage it can take'],
    ['element', 'Its element'], ['ability', 'What makes it special'], ['rarity', 'How rare it is'],
  ];
  const chapters = [
    ['read', 'Read a card', 'stack', 'How to read a card', 'Tap a tile and that part of the card lights up.'],
    ['bridges', 'Bridges', 'sword', 'Bridge tactics', 'Five puzzles. Try any move without changing your battle or deck.'],
    ['elements', 'Elements', 'flame', 'The six elements', 'Each element beats the next one round the ring.'],
    ['rarity', 'Rarity', 'gem', 'Rarity', 'Rarer is not stronger. Rarer does more unusual things.'],
    ['finish', 'Finishes', 'spark', 'Finishes and stamps', 'Same card, different look. A finish never changes Power or Health.'],
    ['packs', 'Packs', 'pack', 'What’s in a pack', 'Packs are only earned by playing. They are never sold.'],
    ['bond', 'Bond', 'heart', 'A mark for two', 'Try a matching mark here. Your collection stays just as it is.'],
    ['words', 'Words', 'book', 'Words on cards', 'Every special word, with an example.'],
    ['parents', 'Parents', 'shield', 'For parents', 'What the game does, and what it never does.'],
  ];
  const lessons = [['play', 'card', 'The card lesson'], ['packs', 'shine', 'Rarity and foil'], ['elements', 'ring', 'The element ring'], ['awakening', 'awakening', 'Awakening']];
  function renderGuide(fromLegend) {
    const progress = collection.read(), id = progress.cards[pal()] ? pal() : Object.keys(progress.cards)[0] ?? 'ombi', owned = progress.cards[id] ?? {};
    const card = cards[id], about = cardText(id), odds = collection.odds, percent = share => `${Math.round(share * 1000) / 10}%`;
    const show = Object.keys(progress.cards).find(other => cards[other].rarity === 'epic') ?? id;
    const value = key => key === 'cost' ? card.cost : key === 'power' ? card.power : key === 'health' ? card.life : key === 'element' ? factions[card.faction].name : key === 'rarity' ? rarities[card.rarity].name : about.ability?.name ?? 'None';
    const mark = key => key === 'cost' ? icon('bolt') : key === 'power' ? icon('sword') : key === 'health' ? icon('heart') : key === 'element' ? icon(factions[card.faction].mark) : key === 'rarity' ? gem(card.rarity) : icon('spark');
    const tile = ([key], index) => `<li><button type="button" class="guide-tile tile-${key}" data-spot="${index}" aria-pressed="${guide.step === index}"${key === 'element' ? ` style="--tone:${factions[card.faction].color}"` : key === 'rarity' ? ` style="--tone:${rarities[card.rarity].color}"` : ''}>
      <b>${index + 1}</b><i>${mark(key)}</i><span><strong>${terms[key].name}</strong><em>${value(key)}</em><small>${terms[key].text}</small></span></button></li>`;
    const hero = key => `<figure class="guide-hero"><img src="assets/teach/chapter-${key}.webp" alt="" width="1600" height="686" loading="lazy" decoding="async"></figure>`;
    // One real card of each rarity: one the player owns if there is one, otherwise the first of that rarity.
    const sample = key => Object.keys(progress.cards).find(other => cards[other].rarity === key) ?? Object.keys(cards).find(other => cards[other].rarity === key);
    const share = (list, key) => list.find(([name]) => name === key)?.[1] ?? 0, oneIn = part => `About 1 pack in ${Math.round(1 / part)} has one as its last card.`;
    const found = { common: `${percent(share(odds.slot, 'common'))} of the first four cards in a pack.`, rare: 'The last card of a pack is always Rare or better.', epic: oneIn(share(odds.chance, 'epic')), legendary: oneIn(share(odds.chance, 'legendary')) };
    const shine = Object.fromEntries(Object.keys(finishes).map(key => [key, share(odds.finish, key) ? `${percent(share(odds.finish, key))} of cards` : 'Most cards']));
    const look = { standard: 'The card as it was painted.', foil: 'A rainbow sheen that moves with the light.', gold: 'Framed and lit in gold.', premium: 'The rarest look of all: the legend comes alive in the card.' };
    const head = ([key, , , title, lead], index) => `<header class="guide-title"><small>Chapter ${index + 1}</small><h3>${title}</h3><p>${lead}</p></header>`;
    const onward = index => index < chapters.length - 1
      ? `<button type="button" class="guide-next" data-guide-jump="${chapters[index + 1][0]}"><small>Next chapter</small><strong>${chapters[index + 1][3]}</strong>${icon(chapters[index + 1][2])}${icon('arrow')}</button>`
      : `<button type="button" class="guide-next" data-guide-jump="read"><small>Back to the start</small><strong>${chapters[0][3]}</strong>${icon(chapters[0][2])}${icon('arrow')}</button>`;
    const partner=progress.pair ?? Object.keys(progress.books).find(key=>progress.books[key]?.first) ?? id;
    const buddy=cards[partner];
    const body = {
      bridges: bridgeChapter(fromLegend),
      bond: `
        <div class="guide-pair">
          <div class="guide-pair-art" aria-label="Sample pair">
            <figure><img alt="${buddy.name}" src="assets/${buddy.art}"><i data-example-mark></i></figure>
            <figure><img alt="Riverfinder wearing Dragonscale" src="assets/awakener/ready/tan-curly-chestnut-grove-mossum-o-dragonscale.webp"><i data-example-mark></i></figure>
          </div>
          <div>
            <h4>Pick a mark for ${buddy.name}</h4>
            <div class="guide-marks">${['moon','spark'].map(key=>`<button data-try-mark="${key}" aria-pressed="false">${Animyth.studio.symbol(key)}${Animyth.studio.marks[key][0]}</button>`).join('')}</div>
            <p data-pair-hint aria-live="polite">Choose Moon or Spark, then match it to Riverfinder.</p>
            <button type="button" class="ks-open" data-pair-test disabled>Match the brooch</button>
          </div>
        </div>
        <h4 class="guide-sub"><span>Your battles together</span></h4>
        <ol class="guide-milestones">${['Choose a mark','Pick a greeting','Find two more marks','Pin a memory'].map((label,i)=>`<li><b>${collection.bondSteps[i]}</b><span>${label}</span></li>`).join('')}</ol>
        <p>${AnimythLocale.t('lifeIntro')}</p>
        <p>${AnimythLocale.t('lifeExample')}</p>
        <p>${AnimythLocale.t('lifeRelay')}</p>
        ${Animyth.chronicle.lifeLink(partner,progress)}
        <p>Play a legend in a battle to grow its Bond, even if you lose. Open <strong>Legends → Memories</strong>, choose a mark and tick <strong>Wear the matching brooch</strong>. Select <strong>Save look</strong> to keep it.</p>
        <p>In <strong>Profile → Wardrobe</strong>, your Awakener stands in 3D in the outfit of their realm and breathes and moves. Drag to turn, or choose Front to reset. Tap a medal to change the cape, bracers, belt or boots: Steel, Leaf Cloak or Shield. Choose Inspect for a close look, and Greet for a bow when motion is on. Other outfits use painted portraits. Your look never changes Power or Health.</p>
        <p>At ten battles, two more marks unlock. You can choose to share your mark, greeting, link and realm when your card is revealed in PvP. Sharing starts off. Your story stays private.</p>
        ${progress.cards[partner]?`<button class="ks-open" data-keepsake="${partner}">Open ${buddy.name}’s memories</button>`:''}`,

      read: `
          <div class="guide-display">
            <svg class="guide-lines" aria-hidden="true"></svg>
            <ol class="guide-tiles left">${[0, 1, 4].map(index => tile(callouts[index], index)).join('')}</ol>
            <div class="guide-stage">
              <div class="guide-card" data-step="${callouts[guide.step][0]}">
                ${unbox.collectible(id, { finish: owned.finish ?? 'standard', edition: owned.edition ?? null, serial: owned.serial })}
                ${callouts.map(([key], index) => `<button type="button" class="spot spot-${key}" data-spot="${index}" aria-label="${terms[key].name}">${index + 1}</button>`).join('')}
                ${about.ability ? `<p class="guide-ability"><strong>${about.ability.name}</strong><span>${about.ability.timing}: ${about.ability.text}</span></p>` : ''}
              </div>
              <i class="guide-pedestal" aria-hidden="true"></i>
            </div>
            <ol class="guide-tiles right">${[3, 2, 5].map(index => tile(callouts[index], index)).join('')}</ol>
          </div>
          <h4 class="guide-sub"><span>Watch the lessons</span></h4>
          <button type="button" class="guide-next" data-guide-jump="bond"><small>Try it together</small><strong>Match a legend’s mark</strong>${icon('heart')}${icon('arrow')}</button>
          <div class="guide-lessons">${lessons.map(([run, art, label]) => `<button type="button" data-lesson="${run}"><img src="assets/teach/lesson-${art}.webp" alt="" width="720" height="480" loading="lazy" decoding="async"><i>${icon('play')}</i><span>${label}</span></button>`).join('')}</div>`,
      elements: `
          <div class="guide-split">${wheel(card.faction)}
            <div><p>Each element beats the next one round the ring. When your front legend’s element beats the enemy in front of it, yours hits with <strong>+1 Power</strong>.</p>
            <p class="guide-pal" style="--faction:${factions[card.faction].color}">${icon(factions[card.faction].mark)} ${card.name} is ${factions[card.faction].name}. ${factions[card.faction].name} beats <b style="color:${factions[factions[card.faction].beats].color}">${factions[factions[card.faction].beats].name}</b>, and loses to <b style="color:${factions[cycle.find(other => factions[other].beats === card.faction)].color}">${factions[cycle.find(other => factions[other].beats === card.faction)].name}</b>.</p></div></div>
          <div class="guide-beats">${cycle.map(key => `<p style="--faction:${factions[key].color};--other:${factions[factions[key].beats].color}"><i>${icon(factions[key].mark)}</i>${icon('arrow')}<i class="hit">${icon(factions[factions[key].beats].mark)}</i><span><b>${factions[key].name}</b> beats <b>${factions[factions[key].beats].name}</b></span></p>`).join('')}</div>`,
      rarity: `
          ${hero('rarity')}
          <div class="rarity-grid">${Object.keys(rarities).map(key => `<article style="--rarity:${rarities[key].color}">
            <header>${gem(key)}<strong>${rarities[key].name}</strong><span>${points[key]} ${points[key] === 1 ? 'point' : 'points'}</span></header>
            <div class="rarity-card">${unbox.collectible(sample(key), { compact: true })}</div>
            <p>${found[key]}</p></article>`).join('')}</div>
          <p class="guide-note">${gem('common')}${gem('rare')}${gem('epic')}${gem('legendary')}<span>The shape tells you the rarity even without the colour: count the points.</span></p>`,
      finish: `
          ${hero('finish')}
          <div class="finish-grid">${Object.keys(finishes).map(key => `<figure class="finish-${key}">${unbox.collectible(show, { finish: key, compact: true })}
            <figcaption><strong>${finishes[key].name}</strong><em>${shine[key]}</em><small>${look[key]}</small></figcaption></figure>`).join('')}</div>
          <h4 class="guide-sub"><span>Two stamps</span></h4>
          <div class="stamp-grid">
            <figure>${unbox.collectible(show, { edition: 'first', compact: true })}<figcaption><strong>${editions.first.name}</strong><small>Marks the cards from your very first packs.</small></figcaption></figure>
            <figure>${unbox.collectible(show, { edition: 'founder', serial: 42, compact: true })}<figcaption><strong>${editions.founder.name}</strong><small>A numbered stamp, out of ${editions.founder.limit}.</small></figcaption></figure>
          </div>
          <p class="guide-note">${icon('spark')}<span>If you find a card again with a better finish, your card takes the better look.</span></p>`,
      packs: `
          ${hero('packs')}
          <div class="earn-row">
            <p>${icon('spark')}<strong>Your first battle</strong><em>1 pack</em></p>
            <p>${icon('crown')}<strong>Every win</strong><em>1 pack</em></p>
            <p>${icon('plus')}<strong>A draw or a loss</strong><em>1 mark</em><small>${collection.marksPerPack} marks make a pack</small></p>
          </div>
          <h4 class="guide-sub"><span>What is inside</span></h4>
          <div class="odds-bars">${[['Cards 1 to 4', odds.slot], [`Card ${collection.packSize} · the best one`, odds.chance]].map(([label, shares]) => `
            <section><h5>${label}</h5>
              <div class="odds-bar" aria-hidden="true">${shares.filter(([, share]) => share > 0).map(([key, share]) => `<i style="flex-grow:${share};--rarity:${rarities[key].color}"></i>`).join('')}</div>
              <ul>${shares.filter(([, share]) => share > 0).map(([key, share]) => `<li style="--rarity:${rarities[key].color}">${gem(key)}<b>${percent(share)}</b><span>${rarities[key].name}</span></li>`).join('')}</ul>
            </section>`).join('')}</div>
          <ul class="guide-list">
            <li>Every pack has ${collection.packSize} cards. The last card is always Rare or better.</li>
            <li>If ${odds.epicPity} packs pass without an Epic, the next last card is Epic or better. After ${odds.legendaryPity} packs without a Legendary, it is Legendary.</li>
            <li>A pack can also carry an outfit for your Awakener: Rare in ${(odds.outfit[2][1] * 100).toFixed(0)} of 100 packs, Epic in ${(odds.outfit[1][1] * 100).toFixed(0)} of 100, Legendary in about 1 of ${Math.round(1 / odds.outfit[0][1])}. You never get the same outfit twice, and while there is one left to find, one comes at the latest every ${odds.outfitPity}th pack.</li>
            <li>A card you do not own yet always comes before one you already have.</li>${Animyth.wayHomeEnabled ? `
            <li>${AnimythLocale.t('packHome')}</li>` : ''}
            <li>Finish of each card: ${odds.finish.map(([name, share]) => `${finishes[name].name} ${percent(share)}`).reverse().join(', ')}, otherwise Standard.</li>
          </ul>`,
      words: `
          ${hero('words')}
          <div class="guide-words">${Object.entries(terms).filter(([key]) => !['cost', 'power', 'health', 'element', 'ability', 'rarity'].includes(key)).map(([, term]) =>
            `<article><strong>${icon(term.icon)}${term.name}</strong><p>${term.text}</p><div class="term-steps"><span>${term.example[0]}</span>${icon('arrow')}<span>${term.example[1]}</span></div></article>`).join('')}</div>
          <h4>Lane traits</h4>
          <div class="guide-traits">${Object.values(Animyth.traits).map(trait => `<p><strong>${trait.name}</strong>${trait.text}</p>`).join('')}</div>
          <h4>Arena rules</h4>
          <p>Every realm's arena bends one rule, for both sides. The rule is shown under the score.</p>
          <div class="guide-traits">${Object.entries(Animyth.placeRules).map(([id, rule]) => `<p><strong>${rule.name} · ${factions[id].name}</strong>${rule.text}</p>`).join('')}</div>
          <h4>Your Awakener's gifts</h4>
          <p>Your Awakener brings up to three gifts to a battle. Choose them on your Awakener card: tap your name in the score. Your opponent has gifts too.</p>
          ${Animyth.giftSlots.map(([slot, need, label, when]) => `<h5>${label} · ${when}${need ? ` · opens at ${need} wins` : ''}</h5><div class="guide-traits">${Object.values(Animyth.gifts[slot]).map(gift => `<p><strong>${gift.name}</strong>${gift.text}</p>`).join('')}</div>`).join('')}`,
      parents: `
          ${hero('parents')}
          <div class="promise-grid">
            <article>${icon('pack')}<strong>Nothing is sold</strong><p>There is no shop, no paid currency and no adverts for purchases. Packs come only from playing.</p></article>
            <article>${icon('shield')}<strong>No chat</strong><p>Players cannot write to each other. A shared deck is a short code of letters and numbers.</p></article>
            <article>${icon('heart')}<strong>No pressure to return</strong><p>There are no streaks, countdowns or rewards that expire. Nothing is lost by staying away.</p></article>
            <article>${icon('check')}<strong>No account</strong><p>Progress is saved in this browser only. No name, email or other personal data is asked for.</p></article>
            <article>${icon('gem')}<strong>Published odds</strong><p>The exact chances for every card are in the Packs chapter.</p></article>
          </div>
          <p class="guide-more"><a href="site/parents/" target="_blank" rel="noopener">${icon('book')}<span>The full page for parents</span>${icon('arrow')}</a></p>`,
    };
    $('guideView').innerHTML = `
      <nav class="guide-rail" role="tablist" aria-label="Guide chapters">${chapters.map(([key, label, mark]) =>
        `<button type="button" role="tab" class="guide-medal" data-guide-jump="${key}" aria-selected="${guide.chapter === key}"><i>${icon(mark)}</i><span>${label}</span></button>`).join('')}</nav>
      <div class="guide-scroll" id="guideScroll">${chapters.map((entry, index) =>
        `<section id="guide-${entry[0]}" class="guide-chapter chapter-${entry[0]}"${guide.chapter === entry[0] ? '' : ' hidden'}>${head(entry, index)}${body[entry[0]]}${onward(index)}</section>`).join('')}
      </div>`;
    clearInterval(guide.timer);
    guide.timer = setInterval(() => { if ($('guideView').hidden || !$('archiveDialog').open) { clearInterval(guide.timer); return; } if (guide.chapter === 'read') spot((guide.step + 1) % callouts.length, false); }, 3200);
    requestAnimationFrame(threads);
  }
  // Gold threads from each tile to its pin on the card. Drawn from where things really are, so any card size works.
  function threads() {
    const view = $('guideView'), box = view.querySelector('.guide-display'), svg = box?.querySelector('.guide-lines');
    if (!svg || box.closest('[hidden]')) return;
    const frame = box.getBoundingClientRect(), wide = getComputedStyle(svg).display !== 'none';
    svg.setAttribute('viewBox', `0 0 ${frame.width} ${frame.height}`);
    svg.innerHTML = !wide ? '' : callouts.map(([key], index) => {
      const tile = view.querySelector(`.tile-${key}`)?.getBoundingClientRect(), pin = view.querySelector(`.spot-${key}`)?.getBoundingClientRect();
      if (!tile || !pin) return '';
      const left = Boolean(view.querySelector(`.left .tile-${key}`)), x1 = (left ? tile.right : tile.left) - frame.left, y1 = tile.top + tile.height / 2 - frame.top;
      const x2 = pin.left + pin.width / 2 - frame.left, y2 = pin.top + pin.height / 2 - frame.top, bend = x1 + (x2 - x1) * .42;
      return `<path class="${guide.step === index ? 'on' : ''}" data-thread="${index}" d="M${x1.toFixed(1)} ${y1.toFixed(1)}H${bend.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}"/><circle class="${guide.step === index ? 'on' : ''}" data-thread="${index}" cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="3.5"/>`;
    }).join('');
  }
  addEventListener('resize', () => requestAnimationFrame(threads));
  function spot(index, stop = true) {
    guide.step = index;
    if (stop) clearInterval(guide.timer);
    const view = $('guideView');
    view.querySelector('.guide-card').dataset.step = callouts[index][0];
    view.querySelectorAll('.guide-tile').forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.spot) === index)));
    view.querySelectorAll('[data-thread]').forEach(line => line.classList.toggle('on', Number(line.dataset.thread) === index));
  }
  function chapter(key) {
    guide.chapter = key;
    const view = $('guideView');
    view.querySelectorAll('.guide-chapter').forEach(section => { section.hidden = section.id !== `guide-${key}`; });
    view.querySelectorAll('.guide-medal').forEach(medal => { const on = medal.dataset.guideJump === key; medal.setAttribute('aria-selected', String(on)); if (on) medal.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); });
    $('guideScroll').scrollTop = 0;
    if (key === 'bridges') dialog.scrollTop = 0;
    else if (matchMedia('(max-width: 760px)').matches) view.scrollIntoView({ block: 'start' });
    requestAnimationFrame(threads);
  }

  // ---------- Tabs ----------
  const titles = { album: ['Legends', 'Atlas of Kalyra'], deck: ['Deck', 'Build your twelve'], guide: ['Card guide', 'How it all works'] };
  let tab = 'album';
  function show(next = tab, options = {}) {
    hideAbility();
    tab = next;
    if (tab === 'deck' && !collection.read().builder) collection.openBuilder();
    const dialog = $('archiveDialog');
    dialog.dataset.view = tab;
    dialog.removeAttribute('data-detail');
    if (options.detail) { album.owned=false;album.realm='all';album.rarity=''; }
    for (const button of dialog.querySelectorAll('[data-book]')) button.toggleAttribute('aria-current', button.dataset.book === tab);
    $('archiveHeading').textContent = titles[tab][0];
    dialog.querySelector('.atlas-heading p').textContent = titles[tab][1];
    dialog.querySelector('.archive-layout').hidden = tab !== 'album';
    $('albumBar').hidden = tab !== 'album';
    $('deckView').hidden = tab !== 'deck';
    $('guideView').hidden = tab !== 'guide';
    if (tab === 'album') { albumBar(); Animyth.ui.renderArchive(); }
    if (tab === 'deck') {
      if (options.guide) {
        swapGuide = true;
        $('deckView').setAttribute('data-tray', '');
        $('deckView').removeAttribute('data-more');
      }
      renderDeck();
    }
    if (tab === 'guide') renderGuide(options.fromLegend);
    if (!dialog.open) {
      dialog.showModal();
      Animyth.funnel?.count?.('legends');
    }
    if (tab === 'guide') chapter(options.section??guide.chapter);
    if (options.detail) openDetail();
  }
  const dialog = $('archiveDialog');
  bindDeckPreviews($('deckView'));
  $('backToGrid').addEventListener('click',backToGrid);
  compactAlbum.addEventListener('change', () => {
    if (dialog.open && dialog.hasAttribute('data-detail') && !compactAlbum.matches) backToGrid();
  });
  const reader = $('archiveInspect');
  function step(delta) {
    dialog.querySelector('.term-card')?.remove();
    Animyth.ui.stepLegend(delta);
  }
  dialog.querySelector('.legend-reader').addEventListener('click', event => {
    const button = event.target.closest('[data-legend-step]');
    if (button) step(Number(button.dataset.legendStep));
  });
  dialog.addEventListener('keydown', event => {
    if (tab !== 'album' || (compactAlbum.matches && !dialog.hasAttribute('data-detail')) ||
        event.altKey || event.metaKey || event.ctrlKey || event.target.closest('input,textarea,select')) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    step(event.key === 'ArrowRight' ? 1 : -1);
    if (event.target.closest('#archiveGrid')) $('archiveGrid').querySelector('[aria-pressed=true]')?.focus({preventScroll:true});
  });
  // Leave native vertical scrolling, pinch zoom and taps on the sheet controls alone.
  let start = null;
  reader.addEventListener('touchstart', event => {
    start = event.touches.length === 1 && !event.target.closest('button,a,input,select') ? event.touches[0] : null;
  }, {passive:true});
  reader.addEventListener('touchcancel', () => { start = null; });
  reader.addEventListener('touchend', event => {
    const from = start, end = event.changedTouches[0];
    start = null;
    if (!from || !end || end.identifier !== from.identifier || event.touches.length) return;
    const x = end.clientX - from.clientX, y = end.clientY - from.clientY;
    if (Math.abs(x) >= 44 && Math.abs(x) > Math.abs(y)*1.5) step(x < 0 ? 1 : -1);
  }, {passive:true});
  dialog.addEventListener('cancel',e=>{ if(dialog.hasAttribute('data-detail')){e.preventDefault();backToGrid();} });
  dialog.addEventListener('click', event => {
    if (event.target.closest('[data-edit-deck]')) { show('deck'); return; }
    const next = event.target.closest('[data-book]');
    if (next) { show(next.dataset.book); return; }
    const begin = event.target.closest('[data-deck-start]');
    if (begin) {
      if (begin.dataset.deckStart === 'packs') { show('album'); $('legendPack')?.click(); return; }
      dialog.close();
      const world = document.getElementById('world');
      if (world && !world.hidden) world.querySelector('.world-play')?.click();
      return;
    }
    const fav=event.target.closest('[data-favorite]');
    if(fav){ collection.favorite(fav.dataset.favorite);Animyth.ui.renderArchive();if(document.body.classList.contains('world-open')) Animyth.world?.refresh();$('archiveInspect').querySelector('[data-favorite]')?.focus({preventScroll:true});return; }
    const shot = event.target.closest('[data-picture]');
    if (shot) { void savePicture(shot.dataset.picture); return; }
    if(event.target.closest('[data-filters]')){
      album.filters=!album.filters;albumBar();$('albumBar').querySelector('[data-filters]').focus();return;
    }
    const realm = event.target.closest('[data-album]');
    if (realm) { album.filters=false; album.realm = realm.dataset.album; if(album.realm==='all'){album.rarity='';album.owned=false;} albumBar(); Animyth.ui.renderArchive(); return; }
    if (event.target.closest('[data-album-owned]')) { album.owned = !album.owned; albumBar(); Animyth.ui.renderArchive(); return; }
    if (event.target.closest('[data-guide-skip]')) { swapGuide = false; guideSwap(); return; }
    const practice = event.target.closest('[data-practice]');
    if (practice) {
      drillKey = practice.dataset.practice;
      show('guide',{section:'bridges',fromLegend:practice.dataset.fromLegend});
      $('guideView').querySelector('[data-drill][aria-pressed=true]').focus({preventScroll:true});
      return;
    }
    const back = event.target.closest('[data-return-legend]');
    if (back) { Animyth.ui.inspectLegend(back.dataset.returnLegend); return; }
    const drill = event.target.closest('[data-drill]');
    if (drill) {
      drillKey = drill.dataset.drill;
      const host = drill.closest('.bridge-workshop');
      host.querySelectorAll('[data-drill]').forEach(other => other.setAttribute('aria-pressed',String(other===drill)));
      host.querySelector('.bridge-puzzle').innerHTML = drillBody();
      return;
    }
    const answer = event.target.closest('[data-answer]');
    if (answer) { answerPuzzle(answer); return; }
    const trial=event.target.closest('[data-try-mark],[data-pair-test]');
    if(trial){
      const host=trial.closest('.guide-pair'),key=trial.dataset.tryMark;
      const [legend,hero]=host.querySelectorAll('[data-example-mark]');
      const hint=host.querySelector('[data-pair-hint]'),match=host.querySelector('[data-pair-test]');
      if(key){
        for(const btn of host.querySelectorAll('[data-try-mark]'))btn.setAttribute('aria-pressed',String(btn===trial));
        legend.innerHTML=Animyth.studio.symbol(key);hero.replaceChildren();
        match.disabled=false;hint.textContent='Now put the same mark on Riverfinder.';
      }else{
        hero.innerHTML=legend.innerHTML;match.disabled=true;
        hint.textContent='A match! Try the other mark, or open your own memories below.';
        Animyth.soundscape?.cue?.('outfit-found');
      }
      return;
    }
    const replay = event.target.closest('[data-lesson]');
    if (replay) { Animyth.cardLesson?.[replay.dataset.lesson]?.(Animyth.campaign?.companion?.() ?? 'ombi', () => replay.focus({ preventScroll: true }), { label: 'Back to the guide', host: dialog }); return; }
    const jump = event.target.closest('[data-guide-jump]');
    if (jump) { event.preventDefault(); chapter(jump.dataset.guideJump); return; }
    const at = event.target.closest('[data-spot]');
    if (at) { spot(Number(at.dataset.spot)); return; }
    if (tab === 'deck') deckClick(event);
  });
  dialog.addEventListener('change', event => { if (event.target.id === 'deckName') { collection.nameSlot(event.target.value.trim()); renderDeck(); } });
  dialog.addEventListener('keydown', event => { if (event.key === 'Enter' && event.target.id === 'deckCode') importCode(event.target.value); });
  dialog.addEventListener('close', () => { swapGuide = false; clearInterval(guide.timer); document.querySelector('.term-card')?.remove(); });
  // Dragging works too, but is never required.
  dialog.addEventListener('dragstart', event => { const tile = event.target.closest('[data-drag]'); if (tile) event.dataTransfer.setData('text/plain', tile.dataset.drag); });
  dialog.addEventListener('dragover', event => { if (event.target.closest('#deckTray')) event.preventDefault(); });
  dialog.addEventListener('drop', event => {
    if (!event.target.closest('#deckTray')) return;
    event.preventDefault();
    const id = event.dataTransfer.getData('text/plain'), progress = collection.read();
    if (cards[id] && !progress.deck.includes(id)) editCard(progress, id);
  });

  // A deck link opens the builder with the code already filled in.
  // A deck from the Arena page (card ids joined by dots) is offered by rival.js instead.
  const shared = (deck => deck?.includes('.') ? null : deck)(new URLSearchParams(location.search).get('deck'));

  Animyth.book = { openDetail,
    show, gem, wheel, gloss, numberOf, picture, savePicture, albumIds, detail, lockedDetail, importCode, bridgeNote,
    shared: () => shared,
    openShared() { show('deck'); extra('<p class="extra-title">A friend shared a deck with you.</p><div class="deck-actions"><button type="button" class="primary kalyra-primary" data-deck="import-shared">Use this deck</button></div>'); $('deckExtra').querySelector('button').addEventListener('click', () => importCode(shared)); },
    get tab() { return tab; },
  };
  // A deck link from a friend opens the builder with their deck, once the player has cards of their own.
  if (shared) window.addEventListener('animyth:boot', () => setTimeout(() => {
    if (Object.keys(Animyth.collection.read().cards).length && !document.body.classList.contains('intro-open')) Animyth.book.openShared();
  }, 1500));
})();
