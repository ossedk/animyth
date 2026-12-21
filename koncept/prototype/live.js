// Public live matches search for a player first. Only the public queue can fill a seat with an AI rival.
// The server holds the match and tells this game only what the player may know. The rival's cards arrive when a round
// is decided. Nobody can write to anybody: eight fixed emotes, which a parent can switch off, as they can live matches.
// Two friends can also meet by a room code one reads to the other: to play each other, or to face a Warden together.
(() => {
  const A = window.Animyth, SET = 'animyth.live.v1', WAIT_OPEN = 30, WAIT_FRIEND = 120;
  if (!A?.rival?.ui) return;
  const { ask: send } = A.rival.api, ui = A.rival.ui;
  const supportsBridges = () => Boolean(A.battle?.openOvertime && A.bridgeAbilities);
  const ask = (path, body = {}) => send(path, supportsBridges()
    ? { ...body, bridgeVersion: 1, ...(A.wayHomeEnabled && { wayHomeVersion: 1 }) } : body);
  const $ = id => document.getElementById(id);
  const t = (key, args) => window.AnimythLocale?.t(key, args) ?? key;
  const portal = A.portal?.storage ? A.portal : null;
  const settings = () => {
    const data = { live: true, emotes: true, rooms: true };
    try { Object.assign(data, JSON.parse((portal?.storage ?? localStorage).getItem(SET))); } catch {}
    if (portal?.disableChat) data.emotes = false;
    return data;
  };
  const setSetting = (name, on) => { try { (portal?.storage ?? localStorage).setItem(SET, JSON.stringify({ ...settings(), [name]: on })); } catch {} };
  // The eight emotes. A picture and a word or two each, the words from the locale file; there is no way to send anything else.
  const EMOTES = ['👋', '👍', '😮', '😄', '🤔', '🤝', '🙏', '💪'].map((icon, id) => [icon, t(`emote${id}`)]);
  // A room code is typed by a child: only these letters and digits exist in one, whatever the keyboard sends.
  const ROOM_PROTOCOL = 2, ROOM_LETTERS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', ROOM_LENGTH = 5, ROOM_SECONDS = 600;
  const roomTidy = value => [...String(value ?? '').toUpperCase()].filter(letter => ROOM_LETTERS.includes(letter)).slice(0, ROOM_LENGTH).join('');
  // The six Wardens two friends can face, in the order of the realms.
  const canCelebrate = () => settings().emotes && ui.canCelebrate?.() === true;
  const laneWord = lane => t(['friendWest','friendMiddle','friendEast'][lane]);
  const WARDENS = { ember: 'kazrith', grove: 'cindervale', bastion: 'aegisaur', lumen: 'prismane', veil: 'lunessa', tide: 'bulo' };
  const nameOf = who => who?.name ? A.awakener.nameOf({ name: who.name }) : t('coopVersusFriend');
  const myName = () => /^[a-z0-9._]{1,24}$/i.test(portal?.profile?.name ?? '') ? portal.profile.name : A.awakener.name();
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
  // On the board, with the round button in view (the globe keeps the battle's own class while it is open).
  const fighting = () => !document.body.classList.contains('world-open') && Boolean($('commit')?.offsetParent);
  const dialog = ui.panel();
  const ring = (seconds, total) => `<span class="live-ring" style="--left:${Math.max(0, seconds / total)}" aria-hidden="true"><svg viewBox="0 0 44 44"><circle class="track" cx="22" cy="22" r="19"/><circle class="fill" cx="22" cy="22" r="19" pathLength="1"/></svg><b>${Math.max(0, Math.ceil(seconds))}</b></span>`;

  // Keep the terms available beside the public button, including retry.
  // The packaged game can open them without leaving the portal.
  const liveDoor = (retry = false) => `<button type="button" class="primary live-door" data-live aria-describedby="liveMatchRules">
    <span class="live-entry"><span>${t(retry ? 'liveRetry' : 'liveDoor')}</span><small>${t('liveRanked')}</small></span>
    <span data-live-presence hidden><b></b> <span></span></span></button>
    ${A.portal?.active
      ? `<details id="liveMatchRules" class="live-rules"><summary>${t('liveTerms')}</summary><p>${t('liveDisclosure')} ${t('liveCountTerms')}</p></details>`
      : `<p id="liveMatchRules" class="live-rules"><a href="site/terms/#live" target="_blank" rel="noopener noreferrer">${t('liveTerms')}</a></p>`}`;
  const AI_VERSION = 1;
  let search = 0;
  async function look(friend = null, friendName = '') {
    const mine = ++search, limit = friend ? WAIT_FRIEND : WAIT_OPEN;
    const join = () => ask('/live/join', friend ? { friend, celebrate:canCelebrate() } : { aiVersion:AI_VERSION, visible:!document.hidden });
    dialog.innerHTML = ui.shell(`<div class="live-wait" role="status">
        <div class="live-radar" aria-hidden="true"><i></i><i></i><i></i><img alt="" src="${A.farArt(A.awakener.get().portrait)}"></div>
        <p class="rival-kicker">${t('liveDoor')}</p>
        <h2 id="rivalTitle" class="live-title">${friend ? `Waiting for ${friendName || 'your friend'}` : t('liveSearch')}</h2>
        <p class="rival-how">${friend ? 'Ask your friend to open Friends and press <strong>Live</strong> on your name. The match starts as soon as you both wait for each other.' : t('liveRoundHint')}</p>
        <p class="live-count">${friend ? ring(limit, limit) : ''}<span>${friend ? 'Still waiting…' : t('liveQueue')}</span></p>
        <div class="rival-actions"><button type="button" class="quiet" data-live-cancel>Cancel</button></div></div>`);
    if (!dialog.open) dialog.showModal();
    try {
      await ui.withAccount(ui.storeDeck);
      if (mine !== search) return;
      let answer = await join();
      const began = performance.now();
      while (mine === search && !answer.match) {
        const waited = (performance.now() - began) / 1000;
        if (waited >= limit) break;
        const count = dialog.querySelector('.live-count');
        if (count && (friend || waited >= 5)) {
          if (!count.querySelector('.live-ring')) {
            count.querySelector('span').textContent = t('liveLongQueue');
            count.insertAdjacentHTML('afterbegin', ring(limit - waited, limit));
          } else count.firstElementChild.outerHTML = ring(limit - waited, limit);
        }
        // The server owns the five-second threshold. Account for the previous polls'
        // round trips rather than adding up to another second after the threshold.
        await wait(!friend && answer.aiAfterMs > 0 ? Math.min(1000, answer.aiAfterMs) : 1000);
        if (mine !== search) return;
        answer = await ask('/live/poll', friend ? { view:true } : { view:true, visible:!document.hidden, aiVersion:AI_VERSION });
        if (mine !== search) return;
        if (answer.idle) answer = await join();
      }
      if (mine !== search) return;
      if (answer.match) { versus(answer); return; }
      ask('/live/leave').catch(() => {});
      dialog.innerHTML = ui.shell(`<div class="live-wait">
        <p class="rival-kicker">${t('liveDoor')}</p><h2 id="rivalTitle" class="live-title">${friend ? `${friendName || 'Your friend'} is not here right now` : t('liveNoMatch')}</h2>
        <p class="rival-how">${friend ? 'Try again when you are both playing. A friendly match against their deck is always there.' : 'You can play a rival\'s deck instead. The computer plays it for them, and it counts for your league just the same.'}</p>
        <div class="rival-actions">${friend ? '<button type="button" class="primary" data-friends>Back to friends</button>' : `${liveDoor(true)}<button type="button" class="primary" data-find>Rival deck</button>`}<button type="button" class="quiet" data-back>Not now</button></div></div>`);
    } catch (error) {
      if (mine !== search) return;
      dialog.innerHTML = ui.shell(`<p class="rival-kicker">Live match</p><p class="rival-wait" role="status">${error.status === 404 ? 'That friend is not on your list any more.' : error.status === 429 ? 'That was many tries in a short while. Take a breather and come back soon.' : error.status === 409 ? 'Some legends in your deck have not reached the arena yet. Choose a deck without them for now.' : 'The arena is resting right now. Try again a little later.'}</p>
        <div class="rival-actions"><button type="button" class="quiet" data-back>Back</button></div>`);
    }
  }
  function leaveWaiting() {
    const room = currentRoom;
    currentRoom = null; portal?.reportRoom(null);
    ask('/live/leave', room ? {room} : {}).catch(() => {});
  }
  function cancel() {
    search += 1;
    leaveWaiting();
    if (portal?.party) { dialog.close(); return; }
    A.rival.open();
  }

  // ---- A room: one friend makes it and reads the code aloud, the other types it. No friend list, no words ----
  const roomError = error => t(error?.answer?.error === 'room-version' ? 'roomVersion' : error?.answer?.error === 'expired' ? 'roomExpired' : error?.answer?.error === 'cancelled' ? 'roomInterrupted' : error?.status === 404 ? 'roomNoSuch' : error?.status === 429 ? 'roomSlow' : error?.status === 400 || error?.status === 409 ? 'roomNoDeck' : 'roomResting');
  function roomHub(note = '', typed = '') {
    currentRoom = null; portal?.reportRoom(null);
    search += 1;
    dialog.innerHTML = ui.shell(`<div class="room-hub">
      <p class="rival-kicker live-kicker"><i aria-hidden="true"></i>${t('roomKicker')}</p>
      <h2 id="rivalTitle" class="live-title">${t('roomTitle')}</h2>
      <div class="room-cards">
        <section class="room-card" aria-labelledby="roomMakeHead"><h3 id="roomMakeHead">${t('roomMake')}</h3><p>${t('roomMakeHow')}</p>
          <button type="button" class="primary room-choice room-trial" data-room-make="duel"><svg class="icon" aria-hidden="true"><use href="#i-sword"/></svg> ${t('roomDuel')}<small>${supportsBridges() ? 'Your decks · Overtime on a tie' : t('roomDuelSmall')}</small></button>
          <button type="button" class="primary room-choice room-coop" data-room-realms><svg class="icon" aria-hidden="true"><use href="#i-stack"/></svg> ${t('roomCoop')}<small>${t('roomCoopSmall')}</small></button></section>
        <section class="room-card" aria-labelledby="roomJoinHead"><h3 id="roomJoinHead">${t('roomJoin')}</h3><p>${t('roomJoinHow')}</p>
          <div class="room-entry"><input type="text" inputmode="text" autocapitalize="characters" autocomplete="off" autocorrect="off" spellcheck="false" maxlength="${ROOM_LENGTH + 2}" placeholder="${t('roomCodeHint')}" aria-label="${t('roomCodeLabel')}" data-room-code value="${roomTidy(typed)}">
            <button type="button" class="primary" data-room-join>${t('roomJoinButton')}</button></div>
          <p class="rival-note room-note" role="status"${note ? '' : ' hidden'}>${note}</p></section>
      </div>
      <p class="rival-how">${t('roomSafe')}</p>
      <div class="rival-actions"><button type="button" class="quiet" data-back>${t('roomBack')}</button></div></div>`);
    if (!dialog.open) dialog.showModal();
  }
  // Which Warden: six doors, each with its legend and the one rule it bends.
  function roomRealms() {
    search += 1;
    dialog.innerHTML = ui.shell(`<div class="room-hub">
      <p class="rival-kicker live-kicker"><i aria-hidden="true"></i>${t('coopKicker')}</p>
      <h2 id="rivalTitle" class="live-title">${t('coopPickTitle')}</h2>
      <p class="rival-how room-lead">${t('coopPickHow')}</p>
      <div class="room-wardens">${Object.entries(WARDENS).map(([realm, boss]) => `<button type="button" class="room-warden" data-room-make="coop" data-realm="${realm}" style="--realm:${A.factions[realm]?.color ?? '#ffd98a'}">
        <img alt="" src="assets/${boss}.webp" loading="lazy"><span><strong>${A.cards[boss].name}</strong><em>${A.factions[realm]?.name ?? realm}</em><small>${t(`coopRule_${realm}`)}</small></span></button>`).join('')}</div>
      <div class="rival-actions"><button type="button" class="quiet" data-room>${t('roomBack')}</button></div></div>`);
  }
  // A ten-minute invitation is independent of matchmaking. Show the exact team hands before either player accepts.
  let currentRoom = null;
  const roleName = role => t(role === 'shield' ? 'roomShield' : 'roomSpark');
  const duration = ms => {
    const seconds = Math.max(0, Math.ceil(ms / 1000));
    return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
  };
  function roomInvite(note) {
    const code = note.room, coop = note.mode === 'coop', warden = coop ? A.cards[WARDENS[note.realm]].name : '';
    portal?.reportRoom(code, true);
    return `<div class="live-wait room-wait">
      <p class="rival-kicker live-kicker"><i aria-hidden="true"></i>${t(coop ? 'coopKicker' : 'roomKicker')}</p>
      <h2 id="rivalTitle" class="live-title">${portal ? 'Invite a friend' : t('roomWaitTitle')}</h2>
      <div class="room-code"><span>${t('roomYourCode')}</span><b aria-label="${code.split('').join(' ')}">${code.split('').map(letter => `<i>${letter}</i>`).join('')}</b></div>
      <button type="button" class="quiet" data-room-copy>${portal ? 'Copy invite link' : 'Copy room code'}</button>
      <p class="rival-how">${portal ? 'Send the invite link or share the code. You both choose when to start.' : coop ? t('roomWaitCoop', { warden }) : t('roomWaitDuel')}</p>
      <p class="live-count">${ring(note.left / 1000, ROOM_SECONDS).replace(/<b>.*?<\/b>/, '<b></b>')}<span role="status" data-room-status></span></p>
      <p class="rival-small room-closes" data-room-time></p>
      <div class="rival-actions"><button type="button" class="quiet" data-live-cancel>${t('roomCancel')}</button></div></div>`;
  }
  function loanGallery(note) {
    const role = note.role, home = t(note.home === 0 ? 'coopWest' : 'coopEast');
    const cards = note.loans[role];
    const list = (items, title) => `<section><h3>${title}</h3><ul>${items.map(({id, cost}) => {
      const card = A.cards[id];
      return `<li data-loan="${id}" aria-label="${t('roomEnergy', {card:card.name, cost})}"><img alt="" src="assets/thumbs/${id}.webp" decoding="async">
        <b>${cost}</b><span>${card.name}</span></li>`;
    }).join('')}</ul></section>`;
    return `<div class="room-roles">${['shield','spark'].map(key => {
      const selected = key === role;
      return `<button type="button" class="quiet" data-room-role="${key}" aria-pressed="${selected}" ${selected ? 'disabled' : ''}>
        <img alt="" src="assets/thumbs/${key === 'shield' ? 'oldbough' : 'embermane'}.webp">
        <span><strong>${roleName(key)}</strong><small>${selected ? '✓ ' + t('roomRole') : t('roomSwap')}</small></span></button>`;
    }).join('')}</div>
    <p class="room-task">${t(role === 'shield' ? 'roomShieldHow' : 'roomSparkHow', {side:home})}</p>
    <div class="room-loans">${list(cards.slice(0,4), t('roomHand'))}${list(cards.slice(4), t('roomDeck'))}</div>
    <p class="rival-small">${t('roomLoan')}</p>`;
  }
  // Only an explicit selection on this deal is sent, and only on Ready. Start from the player's
  // favourite, but never require changing their favourite or risking their hand to bring a mascot.
  function mascotPicker(note) {
    if (!note.celebrate || !canCelebrate()) return '';
    const progress=A.collection.read();
    const ids=Object.keys(progress.cards).filter(id=>Object.hasOwn(A.cards,id))
      .sort((a,b)=>A.cards[a].name.localeCompare(A.cards[b].name));
    if (!ids.length) return '';
    const pick=[progress.favorite,progress.starterPal,A.awakener.get()?.companion,...ids].find(id=>ids.includes(id));
    return `<div class="friend-pick">
      <label><img alt="" src="assets/thumbs/${pick}.webp"><span aria-hidden="true">⌄</span>
      <select aria-label="${t('friendMascotChoose')}" data-mascot-select>${ids.map(id=>`<option value="${id}"${pick===id?' selected':''}>${A.cards[id].name}</option>`).join('')}</select></label>
      <button type="button" class="quiet" data-mascot aria-pressed="false"><span>${t('friendBring',{name:A.cards[pick].name})}</span>
      <small>${t('friendMascotNote')}</small><i aria-hidden="true">✦</i></button></div>`;
  }
  function roomPair(note) {
    if (portal) portal.reportRoom(note.room, false);
    return `<div class="live-wait room-pair" data-team="${Boolean(note.role)}">
      <div class="room-heading">
        <h2 id="rivalTitle" class="live-title" tabindex="-1">${note.role ? t('roomBoss', {warden:A.cards[WARDENS[note.realm]].name}) : t('roomDuelTitle')}</h2>
        <span class="rival-small" data-room-time></span>
      </div>
      ${note.role ? loanGallery(note) : `<p class="rival-how">${t('roomDuelHow')}</p>`}
      ${note.mode === 'trials' ? `<p class="room-trial-rules"><strong>${note.wayHomeVersion === 1 ? 'The Way Home · Footprints' : 'New abilities'} · Overtime</strong>
        Tied after round 6? Start with clear bridges and four fresh cards. First lead wins. After three more ties, total Power decides.</p>` : ''}
      ${mascotPicker(note)}
      <footer><p role="status" data-room-status></p>
        <div class="rival-actions"><button type="button" class="quiet" data-live-cancel>${t('roomDecline')}</button>
          <button type="button" class="primary" data-room-ready></button></div>
      </footer></div>`;
  }
  function roomClosed(reason) {
    currentRoom = null; portal?.reportRoom(null);
    const [title, how] = reason === 'expired' ? ['roomClosedTitle','roomClosedHow']
      : reason === 'cancelled' ? ['roomDeclined','roomDeclinedHow'] : ['roomLost','roomLostHow'];
    dialog.innerHTML = ui.shell(`<div class="live-wait"><p class="rival-kicker">${t('roomKicker')}</p>
      <h2 id="rivalTitle" class="live-title">${t(title)}</h2>
      <p class="rival-how">${t(how)}</p>
      <div class="rival-actions"><button type="button" class="primary" data-room>${t('roomAgain')}</button>
        <button type="button" class="quiet" data-back>${t('roomBack')}</button></div></div>`);
  }
  function watchRoom(initial, mine) {
    if (!dialog.open) dialog.showModal();
    let note, revision, unconfirmed, request = 0, reviewUntil = 0;
    let share = false, restoreMascot;
    function bindMascot() {
      const button=dialog.querySelector('[data-mascot]'), select=dialog.querySelector('[data-mascot-select]');
      share=false; restoreMascot=null;
      if (!button) return;
      function choose(enabled) {
        share=enabled;
        const id=select.value;
        select.parentNode.querySelector('img').src='assets/thumbs/'+id+'.webp';
        button.querySelector('span').textContent=t(share?'friendBringing':'friendBring',{name:A.cards[id].name});
        button.setAttribute('aria-pressed',String(share));
      }
      button.onclick=()=>choose(!share);
      select.onchange=()=>choose(false);
      restoreMascot=id=>{
        if (id && Object.hasOwn(A.cards,id) && [...select.options].some(option=>option.value===id)) {
          if (share && select.value===id) return;
          select.value=id; choose(true);
        } else if (share) choose(false);
      };
    }
    currentRoom = initial.room;
    function draw(next) {
      if (mine !== search) return;
      if (next.match) { currentRoom = null; versus(next); return; }
      if (!next.room || next.room !== initial.room) { roomClosed(next.reason); return; }
      const changed = next.changed || (note?.paired && (note.revision !== next.revision || note.role !== next.role));
      // A lost response may already have changed the server's state. Never replay a
      // Ready, Undo or Swap. Ask again only if the same deal still needs that action.
      if (unconfirmed && (changed || !next.paired || (!unconfirmed.swap && next.accepted === unconfirmed.accept))) unconfirmed = null;
      note = next;
      if (changed) reviewUntil = performance.now() + 4000;
      const key = note.paired + '-' + note.revision + '-' + note.role;
      if (key !== revision) {
        revision = key;
        dialog.innerHTML = ui.shell(note.paired ? roomPair(note) : roomInvite(note));
        bindMascot();
        if (note.paired) dialog.querySelector('#rivalTitle').focus({preventScroll:true});
      }
      const clock = dialog.querySelector('[data-room-time]');
      if (!clock) return;
      clock.textContent = t('roomUntil', {time:duration(note.left)});
      const count = dialog.querySelector('.live-count .live-ring');
      if (count) count.style.setProperty('--left', Math.max(0, note.left / (ROOM_SECONDS * 1000)));
      const status = dialog.querySelector('[data-room-status]');
      let text = t(note.versionMismatch ? 'roomVersion' : !note.paired ? 'roomWaiting' : performance.now() < reviewUntil ? 'roomReview' :
        !note.here ? 'roomAway' : note.accepted ? 'roomAwait' : note.friendReady ? 'roomOtherReady' : 'roomTogether');
      if (unconfirmed) {
        const action = t(unconfirmed.swap ? 'roomSwap' : unconfirmed.accept ? 'roomReady' : 'roomUndo');
        const state = unconfirmed.swap ? 'Roles unchanged' : note.accepted ? 'Still ready' : 'Still not ready';
        text = `${state}. Press “${action}” again.`;
      }
      if (status.textContent !== text) status.textContent = text;
      const ready = dialog.querySelector('[data-room-ready]');
      if (ready) {
        ready.textContent = t(note.accepted ? 'roomUndo' : 'roomReady');
        ready.className = note.accepted ? 'quiet' : 'primary'; ready.disabled = false;
        ready.setAttribute('aria-pressed', String(note.accepted));
        const selector=dialog.querySelector('[data-mascot-select]');
        if (selector) {
          if (note.accepted) restoreMascot(note.myMascot);
          selector.disabled=note.accepted;
          dialog.querySelector('[data-mascot]').disabled=note.accepted;
        }
        ready.onclick = () => {
          const celebrate=!note.accepted && canCelebrate();
          update({accept:!note.accepted, celebrate, ...(celebrate && share && selector ? {mascot:selector.value} : {})});
        };
        const swap = dialog.querySelector('[data-room-role][aria-pressed=false]');
        if (swap) { swap.disabled = false; swap.onclick = () => update({swap:true}); }
      }
    }
    let timer;
    async function update(change) {
      clearTimeout(timer);
      if (mine !== search || currentRoom !== initial.room || !dialog.open) return;
      const token = ++request;
      if (change) {
        unconfirmed = null;
        for (const button of dialog.querySelectorAll('[data-room-ready],[data-room-role],[data-mascot],[data-mascot-select]')) button.disabled = true;
      }
      try {
        const response = change
          ? await ask('/live/room-ready', { roomProtocol:ROOM_PROTOCOL, code:note.room, role:note.role, revision:note.revision, ...change })
          : await ask('/live/poll', { room:note.room, view:true, visible:!document.hidden });
        if (token !== request || mine !== search || !dialog.open) return;
        draw(response);
      } catch (error) {
        if (token !== request || mine !== search || !dialog.open) return;
        if (error.status === 401 || error.status === 409) { roomHub(roomError(error)); return; }
        if (error.status === 404) { roomClosed(error.answer?.error); return; }
        if (change) unconfirmed = change;
        const status = dialog.querySelector('[data-room-status]');
        if (status) status.textContent = t(error.status === 429 ? 'roomSlow' : 'roomReconnect');
      }
      if (mine === search && currentRoom) timer = setTimeout(update, 1000);
    }
    draw(initial);
    timer = setTimeout(update, 1000);
  }
  async function roomHost(mode, realm = null) {
    // Both the friend menu and a portal party use the same negotiated duel protocol.
    if (mode === 'duel' && supportsBridges()) mode = 'trials';
    const mine = ++search;
    dialog.innerHTML = ui.shell(`<p class="rival-wait" role="status"><i class="arena-spin" aria-hidden="true"></i>${t('roomOpening')}</p>`);
    try {
      await ui.withAccount(ui.storeDeck);
      if (mine !== search) return;
      const pending = await ask('/live/poll', {view:true});
      if (mine !== search) return;
      if (pending.match) { versus(pending, true); return; }
      const answer = pending.room && pending.roomProtocol === ROOM_PROTOCOL ? pending :
        await ask('/live/room', { mode, realm, roomProtocol:ROOM_PROTOCOL });
      if (mine !== search) { if (answer.room) ask('/live/leave', {room:answer.room}).catch(() => {}); return; }
      // An older server may interpret an unknown mode as an ordinary duel.
      if (answer !== pending && mode === 'trials' && answer.room &&
          (answer.mode !== 'trials' || (A.wayHomeEnabled && answer.wayHomeVersion !== 1))) {
        ask('/live/leave', {room:answer.room}).catch(() => {});
        roomHub(t('roomVersion'));
        return;
      }
      if (answer.match) versus(answer, true); else watchRoom(answer, mine);
    } catch (error) { if (mine === search) roomHub(roomError(error)); }
  }
  async function roomJoin(invite) {
    const typed = roomTidy(invite ?? dialog.querySelector('[data-room-code]')?.value);
    if (typed.length < ROOM_LENGTH) { roomHub(t('roomShort'), typed); dialog.querySelector('[data-room-code]')?.focus(); return; }
    const mine = ++search;
    dialog.innerHTML = ui.shell(`<p class="rival-wait" role="status"><i class="arena-spin" aria-hidden="true"></i>${t('roomEntering')}</p>`);
    try {
      await ui.withAccount(ui.storeDeck);
      if (mine !== search) return;
      const answer = await ask('/live/enter', { code: typed, roomProtocol:ROOM_PROTOCOL });
      if (mine !== search) { if (answer.room) ask('/live/leave', {room:answer.room}).catch(() => {}); return; }
      if (answer.match) versus(answer, true); else if (answer.room) watchRoom(answer, mine); else roomHub(t('roomNoSuch'), typed);
    } catch (error) { if (mine === search) roomHub(roomError(error), typed); }
  }
  // Whatever is typed or pasted, only a room code's own letters stay in the box.
  dialog.addEventListener('input', event => { const box = event.target.closest('[data-room-code]'); if (box && box.value !== roomTidy(box.value)) box.value = roomTidy(box.value); });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'Enter' && event.target.closest('[data-room-code]')) {
      event.preventDefault();
      A.soundscape?.prepareLiveClock?.();
      roomJoin();
    }
  });

  // Two friends and a Warden: who stands where, and what is different from a match against each other.
  const portrait = id => {
    const card=A.cards[id], point=card.portrait ?? {x:.5,y:.36};
    return `<img alt="" src="assets/thumbs/${id}.webp" style="object-position:${point.x*100}% ${point.y*100}%">`;
  };
  function friendMedal(star) {
    if (!star || !Object.hasOwn(A.cards,star.id)) return '';
    const card=A.cards[star.id], rarity=A.rarities[card.rarity], faction=A.factions[card.faction];
    const finish=A.finishes[star.finish]?.name;
    return `<section class="friend-medal" style="--flame:${faction.color};--metal:${rarity.color}" data-shine="${star.finish!=='standard'}">
      <div>${portrait(star.id)}</div><p><strong>${t('friendMascot',{name:card.name})}</strong>
      <span>${faction.name} · ${rarity.name}${finish && star.finish!=='standard'?' · '+finish:''}</span>
      <small>${star.played?t('friendMascotPlayed',{round:star.played.round,lane:laneWord(star.played.lane)}):t('friendCompanion')}</small></p></section>`;
  }
  async function versusWarden(answer, back) {
    const mine = ++search, team = answer.coop, boss = answer.rival.warden, realm = answer.rival.realm, friend = nameOf(team.mate);
    const side = home => t(home === 0 ? 'coopWest' : 'coopEast'), lent = team.lent?.length ?? 0;
    dialog.innerHTML = ui.shell(`
      <p class="rival-kicker live-kicker"><i aria-hidden="true"></i>${t('coopKicker')}</p>
      <div class="rival-versus live-versus room-versus" style="--realm:${A.factions[realm]?.color ?? '#ffd98a'}">
        <figure class="room-team"><div><img alt="" src="${A.farArt(A.awakener.get().portrait)}"><img alt="" src="${ui.face(team.mate)}"></div><figcaption><strong>${myName()} &amp; ${friend}</strong><span>${t('coopVersusYou')} · ${t('coopVersusFriend')}</span></figcaption></figure>
        <b aria-hidden="true"><i></i>VS</b>
        <figure class="room-boss"><img alt="" src="assets/${boss}.webp"><figcaption><strong>${A.cards[boss].name}</strong><span>${t('coopVersusWarden')}</span></figcaption></figure></div>
      <p class="rival-how">${back ? `${t('coopStill')} ` : ''}${team.role ? t('roomBattlePlan', { role: roleName(team.role), side: side(team.home) }) : t('coopHow', { friend, home: side(team.home), other: side(2 - team.home) })}</p>
      <p class="rival-note room-rule">${t(`coopRule_${realm}`)}</p>
      ${lent ? `<p class="rival-small">${lent === 1 ? t('coopLentOne') : t('coopLent', { count: lent })}</p>` : ''}
      ${canCelebrate()?friendMedal(answer.celebration?.mascot):''}
      <p class="live-count" role="status">${ring(6, 6)}<span>${t('coopBegins')}</span></p>`);
    if (!dialog.open) dialog.showModal();
    A.soundscape?.cue?.('call-ready', { volume: .7 });
    for (let left = 5; left >= 0; left -= 1) {
      await wait(1000);
      if (mine !== search) return;
      const count = dialog.querySelector('.live-count');
      if (count) count.firstElementChild.outerHTML = ring(left, 6);
    }
    enter(answer);
  }

  // Both seats are ready. Keep online presence and chat claims out of ranked introductions.
  async function versus(answer, back = false) {
    portal?.reportRoom(answer.match);
    // Use the countdown to prepare the actual terrain and hand. On phones the
    // globe must release its context before we start the arena renderer.
    if (portal) {
      A.world?.close?.();
      A.stage.arena().then(() => A.arena?.prepare(answer.state.sides[0].hand)).catch(() => {});
    }
    if (answer.coop) return versusWarden(answer, back);
    const mine = ++search, rival = answer.rival;
    dialog.innerHTML = ui.shell(`
      <p class="rival-kicker live-kicker"><i aria-hidden="true"></i>Live${answer.friendly ? ' · Friendly' : ' · Ranked'}</p>
      <div class="rival-versus live-versus"><figure><img alt="" src="${A.farArt(A.awakener.get().portrait)}"><figcaption><strong>${myName()}</strong><span>You</span></figcaption></figure>
        <b aria-hidden="true"><i></i>VS</b>
        <figure><img alt="" src="${ui.face(rival)}"><figcaption><strong>${ui.title(rival)}</strong><span>${ui.place(rival)}</span>${ui.element?.(rival) ?? ''}</figcaption></figure></div>
      <p class="rival-how">${back ? 'Your live match is still going. ' : ''}${answer.friendly ? `You each have 40 seconds a round. ${settings().emotes ? 'You can send eight emotes, and nobody can write to anybody.' : 'Emotes are switched off on this device.'} Nothing changes in your league.` : t('liveRankedHint')}</p>
      <p class="live-format">${answer.state.wayHome ? 'The Way Home · ' : ''}${answer.state.bridges ? (answer.state.overtime ? 'Overtime · First lead wins' : 'Tied after 6 rounds? Play overtime.') : 'Classic rules · 6 rounds'}</p>
      ${canCelebrate()?friendMedal(answer.celebration?.mascot):''}
      <p class="live-count" role="status">${ring(4, 4)}<span>The match begins…</span></p>`);
    if (!dialog.open) dialog.showModal();
    A.soundscape?.cue?.('call-ready', { volume: .7 });
    for (let left = 3; left >= 0; left -= 1) {
      await wait(1000);
      if (mine !== search) return;
      const count = dialog.querySelector('.live-count');
      if (count) count.firstElementChild.outerHTML = ring(left, 4);
    }
    enter(answer);
  }

  // ---- The match ----
  let session = null;
  function enter(answer) {
    const rival = answer.rival, match = answer.match, team = answer.coop ?? null;
    const run = {
      live: true, loan: Boolean(team?.role || rival.loan), state: answer.state, ownedPlays:answer.ownedPlays ?? [], copies: answer.copies, result: null, ...(team ? { place: rival.realm } : {}),
      rival: team ? { ...rival, title: A.cards[rival.warden].name, line: t('coopLine', { title: `${myName()} & ${nameOf(team.mate)}` }) }
        : { ...rival, title: ui.title(rival), line: answer.friendly ? 'Live · friendly' : `Live · ${ui.place(rival)}` },
      // My plan goes up, and the answer comes when both have chosen or the time is up.
      async round(plan) {
        const mine = session, number = mine.have;
        if (mine.gone) return { gone: true };
        if (mine.decided?.round !== number) {
          mine.sent = true; paint();
          // Polling can settle this round even if its POST is still hanging. On a reload an
          // accepted plan is already on the server and is returned only after both seats reveal.
          if (!mine.locked[0]) {
            mine.delivery={round:number,plan:structuredClone(plan),attempt:0,check:false};
            deliver(mine,mine.delivery);
          }
          while (session === mine && !mine.gone && mine.decided?.round !== number) await new Promise(resolve => { mine.waiter = resolve; });
          mine.delivery=null;
        }
        if (session !== mine || mine.gone) return { gone: true };
        const decided = mine.decided;
        mine.decided = null; mine.next = decided.next; mine.sent = false; mine.showing = true; mine.restore = false;
        mine.draws = decided.draws;
        mine.discount = decided.discount;
        // Co-op: what my friend played, and the team's energy, are known only now.
        mine.team = decided.team ?? null;
        mine.note = decided.team?.kept ? t('coopWakeKept') : decided.team?.woke === 'mate' ? t('coopWakeFriend', { friend: nameOf(mine.coop?.mate) }) : '';
        if (decided.next.outcome === null) mine.have = decided.next.round; else mine.over = true;
        paint();
        return { bot: decided.bot, copies: decided.copies, mine: decided.mine, result: decided.result ?? null };
      },
      // The rival's cards are put in their hand only now, so the round can be played out here.
      reveal(state, bot) {
        const hand = state.sides[1].hand, shared = session?.team;
        if (state.bridges) {
          // Only earned draws replace hidden slots. An enemy discount becomes public
          // when its card is actually played, so the reveal validates on both clients.
          const draws = session?.draws ?? [];
          state.sides[0].deck.splice(0, draws.length, ...draws);
          if (session?.discount) state.sides[1].discount = session.discount;
        }
        const star = session?.celebration?.mascot;
        if (star?.played?.round===state.round && canCelebrate()) {
          strip?.querySelector('.live-emote-open')?.classList.add('friend-arrives');
          A.ui.announce(t('friendMascotPlays',{name:A.cards[star.id].name}));
        }
        // Co-op: my friend's cards join my side, with the energy and Awakenings of the two of us, so the team's
        // one plan can be played out here exactly as the server played it.
        if (shared) { const side = state.sides[0]; side.own = { energy: side.energy, wakes: side.wakes }; side.hand.push(...shared.cards); side.energy = shared.energy; side.wakes = shared.wakes; delete side.lanes; session.team = null; }
        for (const play of bot.plays ?? []) { const at = hand.findIndex(card => card?.hidden); if (at >= 0) hand[at] = play.id; else hand.push(play.id); }
      },
      // After the round the server's copy of the match is the one that counts; this game keeps its own account of the rounds.
      adopt(next) { if (session?.next) { const { history, ...rest } = session.next; Object.assign(next, rest); session.next = null; session.view = next; } },
      ready(state) { if (session) { session.showing = false; session.ready = state.round; paint(); } },
    };
    session = { match, run, celebration:answer.celebration, have: answer.state.round, ready: 0, left: null, at: 0, locked: answer.locked ?? [false,false], restore:Boolean(answer.locked?.[0]), decided: null, next: null, waiter: null, sent: false, showing: false, over: false, gone: false, emoteAt: 0, emoteN: answer.emote?.n ?? 0, rival, friendly: answer.friendly, coop: team, team: null, note: '', view: answer.state };
    A.rivalRun = run;
    search += 1;
    if (dialog.open) dialog.close();
    A.world?.close?.();
    $('skipOpening')?.click();
    hud().hidden = false;
    loop(session);
  }
  function endWait(mine) {
    if (!mine) return;
    mine.gone=true;
    mine.delivery=null;
    const wake=mine.waiter;
    mine.waiter=null;
    wake?.();
  }
  async function deliver(mine,message) {
    const current=()=>session===mine && mine.delivery===message && mine.have===message.round && !mine.gone && !mine.decided;
    message.attempt++;
    message.check=false;
    try {
      const answer=await ask('/live/plan',{match:mine.match,round:message.round,plan:message.plan});
      if (!current()) return;
      if (answer.match!==mine.match) { endWait(mine); return; }
      take(answer);
    } catch (error) {
      if (!current()) return;
      if (error.status===401 || error.status===404) { endWait(mine); return; }
      // A late or invalid plan is never retried. A transport failure needs a fresh poll
      // started *after* the failure, since an earlier poll could predate server acceptance.
      if (![400,409].includes(error.status)) {
        message.check=message.attempt<5;
        mine.offline=true; paint();
      }
    }
  }
  // What the server says, taken in.
  function take(answer) {
    const mine = session;
    if (!mine || answer.match !== mine.match) return;
    // Keep the reconnect notice through timer ticks until the server answers.
    mine.offline = false;
    mine.left = answer.left; mine.at = performance.now(); mine.locked = answer.locked; mine.rivalAway = answer.rivalAway; mine.rivalGone = answer.rivalGone;
    if (answer.coop) mine.coop = answer.coop;
    if (Object.hasOwn(answer,'celebration')) mine.celebration=answer.celebration;
    if (answer.decided && answer.decided.round === mine.have && !mine.showing && !mine.over) mine.decided = answer.decided;
    if (answer.emote && answer.emote.n !== mine.emoteN) { mine.emoteN = answer.emote.n; if (settings().emotes) bubble(answer.emote.id, false); }
    // The computer took my seat while I was away, or the match ended without me: there is nothing left to play here.
    if (answer.taken || (answer.over && !mine.decided && !mine.over)) { mine.gone = true; mine.result = answer.result ?? null; }
    if (mine.waiter && (mine.decided || mine.gone)) { const go = mine.waiter; mine.waiter = null; go(); }
  }
  const commit = () => A.ui.finishLiveRound(session.run);
  async function loop(mine) {
    while (session === mine) {
      // The game left the match by another door (the result was read, or the page moved on).
      if (A.rivalRun !== mine.run) { stop(); return; }
      const inBattle = fighting();
      if (!mine.ready && inBattle) mine.ready = mine.have;
      if (!mine.over) {
        const have=mine.have, retry=mine.delivery?.check ? mine.delivery : null;
        try {
          const answer=await ask('/live/poll', { match:mine.match, have, ready:mine.ready, restore:mine.restore, aiVersion:AI_VERSION, visible:!document.hidden });
          if (session!==mine) return;
          if (!mine.over && have===mine.have && !mine.gone) {
            if (answer.idle || answer.match!==mine.match) endWait(mine);
            else {
              take(answer);
              if (retry && retry===mine.delivery && !mine.gone && !mine.decided && !answer.over && answer.round===have) {
                if (answer.locked[0]) retry.check=false;
                else if (answer.left==null || answer.left>0) deliver(mine,retry);
              }
            }
          }
        } catch (error) {
          if (session!==mine) return;
          if (have===mine.have && !mine.over) {
            if (error.status===401 || error.status===404) endWait(mine);
            else mine.offline=true;
          }
        }
        if (session !== mine) return;
        // The round was decided without my plan (the time ran out), or the match is gone: the game moves on now.
        if ((mine.decided || mine.gone || mine.restore) && !mine.sent && !mine.showing && !mine.over && inBattle) commit();
        if (mine.gone && !inBattle) { stop(); return; }
        paint();
      }
      await wait(mine.sent ? 700 : 1000);
    }
  }
  function stop() {
    endWait(session);
    session = null;
    clearTimeout(ticking);
    portal?.reportRoom(null);
    const panel=hud();
    panel.hidden = true;
    clearClock();
    panel.querySelector('.live-emotes').hidden=true;
    panel.querySelector('.live-emote-open').setAttribute('aria-expanded','false');
    $('liveBubbles')?.replaceChildren(); unmark(); clearCelebration();
  }

  // This social panel is scoped to the current friendly result, including after a dialog reopen.
  // A tiny poll runs only while looking at the result. It never advances the match.
  let cheeringTimer, cheeringRun=0;
  function clearCelebration() {
    clearTimeout(cheeringTimer); cheeringRun++;
    const details=$('friendDetails');
    if (details) details.replaceWith($('resultRecap'));
    $('friendResult')?.remove();
  }
  function showCelebration() {
    const result=$('resultDialog'), mine=session;
    clearCelebration();
    if (!result.open || !mine?.friendly || !mine.over || !mine.celebration || !canCelebrate()) return;
    const token=cheeringRun;
    const box=document.createElement('section');
    box.id='friendResult';
    const moment=mine.celebration.moment;
    if (moment) {
      const [a,b]=moment.ids.map(id=>A.cards[id].name);
      const mirrored = a===b && (moment.kind==='last-heart' || moment.kind==='clash');
      const caption=mirrored?'friendMirror':({'last-heart':'friendLastHeart',clash:!moment.points?'friendClash':moment.points===1?'friendHitOne':'friendHit',play:'friendPlay',wake:'friendWake',
        together:moment.points===1?'friendTogetherOne':'friendTogether'})[moment.kind];
      box.innerHTML=`<div class="friend-scene" style="--flame:${A.factions[A.cards[moment.ids[0]].faction].color}">
        ${portrait(moment.ids[0])}<div><small>${t('friendMoment')}</small><em>${moment.round > 6 ? 'Overtime '+(moment.round-6)+'/3 · '+laneWord(moment.lane) : t('friendRound',{round:moment.round,lane:laneWord(moment.lane)})}</em>
        <strong>${t(caption,{a,b,count:moment.points})}</strong></div>${b?portrait(moment.ids[1]):''}</div>`;
    }
    box.insertAdjacentHTML('beforeend',`<div class="friend-applause">
      <button type="button" class="quiet" data-give-star><i aria-hidden="true">✦</i><span></span></button>
      <p role="status" aria-live="polite"></p></div>`);
    // Keep the shared moment and Play again visible even on small phones. Preserve the full
    // individual breakdown (including every keepsake button) behind a native disclosure.
    const recap=$('resultRecap');
    $('resultScore').after(box);
    const rewards=result.querySelector('.result-details'), pack=result.querySelector('.result-reward');
    if (!mine.run.loan && !pack.hidden) {
      rewards.hidden=false;
      rewards.append(pack);
    }
    if (!recap.hidden) {
      const details=document.createElement('details');
      details.id='friendDetails';
      details.innerHTML=`<summary>${t('friendDetails')}</summary>`;
      recap.before(details); details.append(recap);
    }
    const star=box.querySelector('button'), label=star.querySelector('span'), status=box.querySelector('p');
    const active=()=>session===mine && token===cheeringRun && result.open && canCelebrate();
    let pending=false, retry=false;
    function draw() {
      const party=mine.celebration;
      star.disabled=!!(pending || party.sent || !party.here);
      label.textContent=t(party.sent?'friendSent':retry?'friendRetry':'friendCheer');
      star.classList.toggle('is-sent',!!party.sent);
      const words=[];
      if (party.received) words.push(t(party.sent?'friendBoth':'friendReceived'));
      if (party.again) words.push(t('friendWaiting'));
      if (!party.here && !party.received) words.push(t(party.ended?'friendCheersOver':'friendGone'));
      const text=words.join(' ');
      if (status.textContent!==text) status.textContent=text;
    }
    star.onclick=async()=>{
      if (!active() || star.disabled) return;
      pending=true; draw();
      try {
        const response=await ask('/live/emote',{match:mine.match,star:true});
        if (response.sent) mine.celebration.sent=true;
      } catch (error) { if (error.status===404) mine.celebration.here=false; else retry=true; }
      pending=false;
      if (active()) draw();
    };
    async function listen() {
      if (!active()) { if(token===cheeringRun)clearCelebration(); return; }
      if (!document.hidden) {
        try {
          const response=await ask('/live/poll',{match:mine.match,celebration:true});
          if (!active()) return;
          const party=response.celebration;
          if (!party) { clearCelebration(); return; }
          mine.celebration={...party,sent:party.sent || mine.celebration.sent}; draw();
        } catch (error) {
          if (!active()) return;
          if ([401,404].includes(error.status)) { mine.celebration.here=false; draw(); }
        }
      }
      if (active() && mine.celebration.here) {
        if (performance.now()<until) cheeringTimer=setTimeout(listen,2000);
        else { mine.celebration.here=false; mine.celebration.ended=true; draw(); }
      }
    }
    const until=performance.now()+90000;
    draw();
    cheeringTimer=setTimeout(listen,1200);
  }
  new MutationObserver(showCelebration).observe($('resultDialog'),{attributes:true,attributeFilter:['open']});
  // Giving up a live match returns to the arena. The server handles the abandoned seat.
  document.addEventListener('click', event => {
    if (!session || !event.target.closest('#giveUpConfirm')) return;
    const mine = session;
    ask('/live/leave', { match: mine.match }).catch(() => {});
    A.rivalRun = null; stop();
    if (portal?.party) { event.stopImmediatePropagation(); portal.exitParty(); return; }
    setTimeout(() => { A.world?.open?.(); A.rival.open(); }, 60);
  }, true);

  // ---- The strip over the board: the round's clock, what the rival is doing, and the emotes ----
  let strip = null, ticking = 0;
  function hud() {
    if (strip) return strip;
    strip = document.createElement('aside');
    strip.id = 'liveHud'; strip.className = 'live-hud'; strip.hidden = true; strip.setAttribute('aria-label', 'Live match');
    strip.innerHTML = `<span class="live-ring" role="timer" aria-live="off"><svg aria-hidden="true" viewBox="0 0 44 44"><circle class="track" cx="22" cy="22" r="19"/><circle class="fill" cx="22" cy="22" r="19" pathLength="1"/></svg><b></b></span>
      <p class="live-status" role="status" aria-atomic="true"><strong></strong><span></span></p>
      <p class="live-team" hidden><img alt=""><span><b></b><em></em></span></p>
      <button type="button" class="live-emote-open" aria-expanded="false" aria-controls="liveEmotes" aria-label="${t('emoteSend')}"><i aria-hidden="true">☺</i></button>
      <div class="live-emotes" id="liveEmotes" role="group" aria-label="${t('emotesGroup')}" hidden>${EMOTES.map(([icon, word], id) => `<button type="button" data-emote="${id}"><i aria-hidden="true">${icon}</i><span>${word}</span></button>`).join('')}</div>`;
    const bubbles = document.createElement('div');
    bubbles.id = 'liveBubbles'; bubbles.className = 'live-bubbles'; bubbles.setAttribute('aria-live', 'polite');
    document.body.append(strip, bubbles);
    const tray = strip.querySelector('.live-emotes'), opener = strip.querySelector('.live-emote-open');
    const shut = () => { tray.hidden = true; opener.setAttribute('aria-expanded', 'false'); };
    opener.addEventListener('click', () => { tray.hidden = !tray.hidden; opener.setAttribute('aria-expanded', String(!tray.hidden)); });
    tray.addEventListener('click', event => {
      const button = event.target.closest('[data-emote]');
      if (!button || !session || session.rival.ai || performance.now() - session.emoteAt < 2700) return;
      const id = Number(button.dataset.emote);
      session.emoteAt = performance.now(); shut(); paint();
      ask('/live/emote', { match: session.match, emote: id }).then(() => bubble(id, true), () => {});
    });
    document.addEventListener('pointerdown', event => { if (!tray.hidden && !strip.contains(event.target)) shut(); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && !tray.hidden) { shut(); opener.focus(); } });
    addEventListener('resize', paint);
    document.addEventListener('visibilitychange', paint);
    return strip;
  }
  // The strip sits just under the scoreboard and whatever hangs below it, never over the hand or the round button.
  function settle() {
    const anchors = ['.scoreboard', '#rounds', '#placeRule'].map(pick => document.querySelector(pick)).filter(node => node && !node.hidden && node.offsetParent).map(node => node.getBoundingClientRect()).filter(box => box.height && box.bottom < innerHeight * .42);
    const board = document.querySelector('.scoreboard')?.getBoundingClientRect();
    const top = Math.max(8, ...anchors.map(box => box.bottom)) + 8, middle = board?.width ? board.left + board.width / 2 : innerWidth / 2;
    const half = strip.offsetWidth / 2;
    strip.style.top = `${Math.round(top)}px`;
    document.body.style.setProperty('--live-banner-top', `${Math.ceil(top + strip.offsetHeight + 16)}px`);
    strip.style.left = `${Math.round(Math.min(innerWidth - half - 6, Math.max(half + 6, middle)))}px`;
  }
  function clearClock() {
    A.soundscape?.stopLiveClock?.();
    const button = $('commit');
    if (button?.hasAttribute('data-live-time')) {
      delete button.dataset.liveTime;
      button.style.removeProperty('--time-left');
    }
    const profile = document.querySelector('.rival-portrait [data-live-time]');
    if (profile) delete profile.dataset.liveTime;
  }
  // Keep the numeric countdown out of the live region. Screen readers hear a time
  // warning on each threshold, without a new announcement at every clock tick.
  function setText(el, value) {
    if (el.textContent !== value) el.textContent = value;
  }
  function paint() {
    const mine = session;
    if (!strip || !mine) return;
    clearTimeout(ticking);
    const inBattle = fighting() && !document.querySelector('#resultDialog[open]');
    strip.hidden = !inBattle || mine.over;
    if (strip.hidden) {
      clearClock();
      if (!mine.over) ticking = setTimeout(paint, 250);
      return;
    }
    const left = mine.left === null || mine.showing ? null : Math.max(0, mine.left - (performance.now() - mine.at)) / 1000;
    const clock = strip.querySelector('.live-ring'), [head, line] = strip.querySelector('.live-status').children;
    const button = $('commit'), locked = mine.sent || mine.locked[0];
    const state = mine.showing ? 'showing' : locked ? 'locked' : left === null ? 'waiting'
      : left <= 5 ? 'urgent' : left <= 10 ? 'late' : 'choosing';
    const ending = state === 'late' || state === 'urgent', seconds = Math.ceil(left);
    // Keep the fuse smooth and paint exactly at the next second boundary,
    // including the very first 10. Re-align to each fresh server deadline.
    const toBeat = !locked && left > 0 && left <= 11 ? Math.ceil((left - seconds + 1) * 1000) : 250;
    ticking = setTimeout(paint, Math.max(4, Math.min(250, toBeat)));
    const changed = strip.dataset.state !== state;
    if (changed) strip.dataset.state = state;
    clock.style.setProperty('--left', left === null ? 1 : left / 40);
    setText(clock.querySelector('b'), left === null ? '' : String(seconds));
    const timeLabel = left === null ? '' : seconds === 1 ? t('liveOneSecond') : t('liveTimeLeft', {seconds});
    if (clock.getAttribute('aria-label') !== timeLabel) clock.setAttribute('aria-label', timeLabel);
    const profileClock = document.querySelector('.rival-portrait[open] [data-clock]');
    if (profileClock) setText(profileClock, left === null ? '' : seconds + 's left');
    if (ending) {
      // One segment per remaining second, plus a smooth fuse on the action itself.
      strip.style.setProperty('--ticks', seconds);
      if (button.dataset.liveTime !== state) button.dataset.liveTime = state;
      button.style.setProperty('--time-left', left / 10);
      if (profileClock) profileClock.dataset.liveTime = state;
      if (changed && seconds > 0) A.ui.announce(timeLabel);
      // Paint also runs during resizes and server clock corrections. Only sound
      // each lower number once. Never replay missed ticks after a hidden tab.
      if (seconds > 0 && !document.hidden && !mine.offline && !mine.gone && !mine.decided && mine.timedOut !== mine.have &&
          (mine.tickRound !== mine.have || seconds < mine.lastTick) &&
          A.soundscape?.cue?.('liveTick', {seconds})) {
        // A suspended context hasn't played anything. Retry only the number
        // still on screen when the browser wakes up.
        mine.tickRound = mine.have;
        mine.lastTick = seconds;
      }
    } else if (changed || button.hasAttribute('data-live-time')) clearClock();
    const team = mine.coop, friend = team ? nameOf(team.mate) : '';
    const who = mine.rival.name ? ui.title(mine.rival) : 'Your rival';
    const goal = mine.view?.overtime ? (mine.view.round === mine.view.rounds ? 'Power breaks a tie' : 'Win more bridges') : 'Choose your round';
    setText(head, mine.showing ? 'The round plays out' : locked ? 'Your round is locked' : left === null ? 'Getting ready…'
      : !ending ? goal : button.disabled ? t('liveChooseLane')
      : button.classList.contains('pass') ? t('livePlayOrPass') : t('livePlayNow'));
    strip.toggleAttribute('data-offline', Boolean(mine.offline));
    setText(line, mine.offline ? 'Finding the arena again…'
      : team ? (mine.rivalGone ? t('coopFriendGone') : mine.rivalAway ? t('coopFriendAway') : mine.showing ? mine.note : mine.locked[1] ? t('coopFriendReady', { friend }) : left === null ? t('coopFriendWaiting', { friend }) : t('coopFriendChoosing', { friend }))
      : mine.rivalGone ? 'The computer plays on' : mine.rivalAway ? 'Connection lost. Waiting…' : mine.showing ? '' : mine.locked[1] ? `${who} is ready` : left === null ? `Waiting for ${who}` : `${who} is choosing`);
    // Co-op: my friend beside the clock, with the cards they hold and who lays their cards first this round.
    const mate = strip.querySelector('.live-team');
    mate.hidden = !team;
    if (team) {
      const face = ui.face(team.mate), [name, more] = mate.querySelector('span').children, words = `${t('coopCards', { count: team.mate.hand })} · ${team.lead ? t('coopYouLead') : t('coopFriendLeads', { friend })}`;
      if (mate.firstElementChild.getAttribute('src') !== face) mate.firstElementChild.src = face;
      if (name.textContent !== t('coopWith', { friend })) name.textContent = t('coopWith', { friend });
      if (more.textContent !== words) more.textContent = words;
      mark(mine);
    }
    strip.dataset.foe = mine.rivalGone ? 'gone' : mine.rivalAway ? 'away' : mine.locked[1] ? 'ready' : 'choosing';
    const emotes = !mine.rival.ai && settings().emotes;
    const opener = strip.querySelector('.live-emote-open'), tray=strip.querySelector('.live-emotes');
    opener.hidden = !emotes;
    // The existing emote button doubles as a compact portrait, never an extra target over a lane.
    const star=emotes && mine.celebration?.mascot;
    const key=star ? star.id+'-'+star.finish+'-'+(star.played?.round??0) : '';
    if (opener.dataset.star!==key) {
      opener.dataset.star=key;
      opener.classList.remove('friend-arrives');
      opener.innerHTML=star ? portrait(star.id)+'<i aria-hidden="true">✦</i>' : '<i aria-hidden="true">☺</i>';
      opener.setAttribute('aria-label',star?t('friendMeet',{name:A.cards[star.id].name}):t('emoteSend'));
      tray.querySelector('.friend-medal')?.remove();
      if (star) tray.insertAdjacentHTML('afterbegin',friendMedal(star));
    }
    if (!emotes) strip.querySelector('.live-emotes').hidden = true;
    strip.querySelector('.live-emotes').toggleAttribute('data-cooling', performance.now() - mine.emoteAt < 2700);
    settle();
    // My own plan is played when the clock runs out, so nobody waits on a round that is over.
    if (left !== null && left <= 0 && !mine.sent && !mine.locked[0] && !mine.showing && !mine.timedOut) { mine.timedOut = mine.have; commit(); }
    if (mine.timedOut && mine.timedOut !== mine.have) mine.timedOut = 0;
  }
  // Co-op: the bridges say whose they are, and my friend's legends carry a mark, so the shared side reads at a glance.
  function mark(mine) {
    const team = mine.coop, lanes = document.querySelectorAll('#lanes .lane, .lanes .lane');
    lanes.forEach((lane, index) => {
      const kind = index === team.home ? 'mine' : index === team.shared ? 'shared' : 'mate', label = t(kind === 'mine' ? 'coopYours' : kind === 'shared' ? 'coopShared' : 'coopFriends');
      const head = lane.querySelector('.lane-divider h3');
      if (lane.dataset.coop !== kind) lane.dataset.coop = kind;
      if (head && head.dataset.coopLabel !== label) head.dataset.coopLabel = label;
    });
    const theirs = new Set((mine.view?.sides[0].board ?? []).flat().filter(unit => unit.mate).map(unit => unit.id));
    for (const pawn of document.querySelectorAll('[data-pawn^="0-"]')) {
      const is = theirs.has(pawn.dataset.pawn.slice(2));
      if (pawn.classList.contains('is-mate') !== is) pawn.classList.toggle('is-mate', is);
    }
  }
  function unmark() {
    for (const lane of document.querySelectorAll('.lane[data-coop]')) { delete lane.dataset.coop; delete lane.querySelector('.lane-divider h3')?.dataset.coopLabel; }
    for (const pawn of document.querySelectorAll('.is-mate[data-pawn]')) pawn.classList.remove('is-mate');
  }
  // An emote shows by the name of whoever sent it, for a few seconds. In co-op my friend is on my side of the board:
  // their emote says who it is from.
  function bubble(id, own) {
    const [icon, word] = EMOTES[id] ?? [], friend = Boolean(session?.coop) && !own, mySide = own || friend;
    // A friend's emote hangs under their own face in the strip, clear of the scoreboard and of my own emote.
    const name = (friend ? strip?.querySelector('.live-team:not([hidden])') : null) ?? $(mySide ? 'playerName' : 'botName') ?? document.querySelector(mySide ? '.team-you h2' : '.team-bot h2');
    if (!icon) return;
    const box = name?.getBoundingClientRect(), note = document.createElement('p');
    note.className = `live-bubble${own ? ' is-mine' : ''}${friend ? ' is-friend' : ''}`;
    note.innerHTML = `<i aria-hidden="true">${icon}</i><span>${own ? '' : friend ? `<b>${nameOf(session.coop.mate)}: </b>` : `<b class="sr-only">${t('emoteFromRival')}: </b>`}${word}</span>`;
    note.style.left = `${Math.round(Math.min(innerWidth - 70, Math.max(70, box?.width ? box.left + box.width / 2 : innerWidth * (mySide ? .3 : .7))))}px`;
    note.style.top = `${Math.round((box?.bottom ?? 60) + 10)}px`;
    for (const old of $('liveBubbles').querySelectorAll(own ? '.is-mine' : ':not(.is-mine)')) old.remove();
    $('liveBubbles').append(note);
    if (!own) A.soundscape?.cue?.('tap', { volume: .5 });
    setTimeout(() => note.remove(), 3600);
  }

  // ---- The arena's own views get the live doors: one in the League view, one on every friend, two switches for parents ----
  // Only watch the current public door. A delayed response must not update a
  // reopened popup or keep a hidden tab active. The match has its own poll.
  let presence = null;
  function watchPresence() {
    const label = dialog.open && !document.hidden && !session && settings().live
      ? dialog.querySelector('[data-live-presence]') : null;
    if (presence?.label === label) return;
    if (presence) {
      clearTimeout(presence.timer);
      presence.label.hidden = true;
      presence = null;
    }
    if (!label) return;
    const watch = presence = { label };
    async function refresh() {
      if (presence !== watch || !dialog.open || document.hidden || !label.isConnected) return;
      const reply = await ask('/live/presence', {visible:true}).catch(() => null);
      if (presence !== watch || !dialog.open || document.hidden || !label.isConnected) return;
      const {online, decks} = reply ?? {};
      const rotation = online < 50 && Number.isInteger(decks) && decks > 0 && decks <= 100;
      label.hidden = !Number.isSafeInteger(online) || online < 1 || (!rotation && online < 2);
      if (!label.hidden) {
        label.toggleAttribute('data-rotation', rotation);
        setText(label.querySelector('b'), (rotation ? decks : online).toLocaleString('en-US'));
        setText(label.querySelector('span'), t(rotation ? 'liveRotation' : 'liveOnline'));
      }
      watch.timer = setTimeout(refresh, 8000);
    }
    refresh();
  }
  document.addEventListener('visibilitychange', watchPresence);
  let invitesAt = 0;
  function decorate() {
    const on = settings();
    const foot = dialog.querySelector('.arena-body[data-view="league"] .arena-foot');
    if (foot) {
      const actions = foot.querySelector('.rival-actions');
      const deck = actions?.querySelector('[data-find]');
      if (deck) {
        deck.classList.toggle('primary', !on.live);
        deck.classList.toggle('quiet', on.live);
        if (on.live && !actions.querySelector('[data-live]')) {
          actions.insertAdjacentHTML('afterbegin', liveDoor());
          actions.append(actions.querySelector('.live-rules'));
        }
        if (!on.live) actions.querySelectorAll('[data-live], .live-rules').forEach(item => item.remove());
        if (on.rooms && !actions.querySelector('[data-room]')) deck.insertAdjacentHTML('beforebegin', `<button type="button" class="quiet live-door room-door" data-room><svg class="icon" aria-hidden="true"><use href="#i-stack"/></svg>${t('roomDoor')}<small>${t('roomModes')}</small></button>`);
        if (!on.rooms) actions.querySelector('[data-room]')?.remove();
      }
      const record = foot.querySelector('.arena-record');
      if (record && !record.querySelector('[data-live-set]')) record.querySelector('.rival-hide')?.insertAdjacentHTML('afterend', `
        <label class="rival-hide"><input type="checkbox" data-live-set="live" ${on.live ? 'checked' : ''}> ${t('liveAllow')}</label>
        <label class="rival-hide"><input type="checkbox" data-live-set="emotes" ${on.emotes ? 'checked' : ''} ${portal?.disableChat ? 'disabled' : ''}> Allow emotes, mascots and stars in live matches</label>
        <label class="rival-hide"><input type="checkbox" data-live-set="rooms" ${on.rooms ? 'checked' : ''}> ${t('roomAllow')}</label>`);
    }
    watchPresence();
    if (dialog.querySelector('.arena-body[data-view="friends"]') && on.live) {
      for (const play of dialog.querySelectorAll('.rival-list [data-friendly]')) {
        if (play.parentElement.querySelector('[data-live-friend]')) continue;
        play.insertAdjacentHTML('beforebegin', `<button type="button" class="quiet live-friend" data-live-friend="${play.dataset.friendly}"${play.disabled ? ' disabled' : ''}><i aria-hidden="true"></i>Live</button>`);
      }
      invites();
    }
  }
  // A friend who is waiting for me right now is marked, so I know to press Live.
  async function invites() {
    if (performance.now() - invitesAt < 3500 || !dialog.open) return;
    invitesAt = performance.now();
    try {
      const { codes } = await ask('/live/invites');
      for (const button of dialog.querySelectorAll('[data-live-friend]')) {
        const calling = codes.includes(button.dataset.liveFriend), row = button.closest('li');
        if (row.classList.contains('is-calling') === calling) continue;
        row.classList.toggle('is-calling', calling);
        button.innerHTML = `<i aria-hidden="true"></i>${calling ? 'Join live' : 'Live'}`;
        const small = row.querySelector('small');
        if (small) { small.dataset.plain ??= small.textContent; small.textContent = calling ? 'Waiting for you' : small.dataset.plain; }
      }
    } catch {}
  }
  setInterval(() => { if (dialog.open && !session && dialog.querySelector('.arena-body[data-view="friends"] [data-live-friend]')) invites(); }, 4000);
  new MutationObserver(decorate).observe(dialog, { childList: true, attributeFilter:['open'] });
  dialog.addEventListener('click', event => {
    if (event.target.closest('[data-live], [data-live-friend], [data-live-return], [data-room-join], [data-room-make], [data-room-ready]')) {
      A.soundscape?.prepareLiveClock?.();
    }
    const copy = event.target.closest('[data-room-copy]');
    if (copy) {
      const code=dialog.querySelector('.room-code b').textContent.trim();
      const link = portal?.inviteLink(code);
      Promise.resolve().then(()=>navigator.clipboard.writeText(link || code))
        .then(()=>{copy.textContent='Copied';},()=>{copy.textContent='Read the code above to your friend';});
      return;
    }
    if (portal?.party && event.target.closest('[data-back]')) { event.stopImmediatePropagation(); dialog.close(); return; }
    const friend = event.target.closest('[data-live-friend]');
    if (friend) look(friend.dataset.liveFriend, friend.closest('li').querySelector('strong')?.textContent ?? '');
    else if (event.target.closest('[data-live-cancel]')) cancel();
    else if (event.target.closest('[data-live-return]')) { const answer = returning; returning = null; if (answer) versus(answer, true); }
    else if (event.target.closest('[data-live]')) look();
    else if (event.target.closest('[data-room-join]')) roomJoin();
    else if (event.target.closest('[data-room-realms]')) roomRealms();
    else if (event.target.closest('[data-room-make]')) { const make = event.target.closest('[data-room-make]'); roomHost(make.dataset.roomMake, make.dataset.realm ?? null); }
    else if (event.target.closest('[data-room]')) { if (dialog.querySelector('.live-wait [data-live-cancel]')) leaveWaiting(); roomHub(); }
    // Leaving the waiting view by any other door ends the wait.
    else if (event.target.closest('[data-close], [data-back], [data-friends], [data-board], [data-find]') && dialog.querySelector('.live-wait [data-live-cancel]')) { search += 1; leaveWaiting(); }
  }, true);
  dialog.addEventListener('close', () => {
    if (session || dialog.open) return;
    search += 1;
    returning = null;
    portal?.reportRoom(null);
    if (dialog.querySelector('.live-wait [data-live-cancel]')) leaveWaiting();
    if (portal?.party) portal.exitParty();
  });
  dialog.addEventListener('change', event => {
    const box = event.target.closest('[data-live-set]');
    if (!box) return;
    setSetting(box.dataset.liveSet, box.checked);
    decorate();
  });

  // ---- Coming back: a page that was closed or reloaded in the middle of a live match can return to it ----
  let returning = null;
  const startup = search;
  let checkedReturn = false;
  const canRecover = () => search === startup && !session && !A.rivalRun && !currentRoom && !portal?.party && !dialog.open && A.rival.api.hasAccount() && A.rival.ready();
  const calm = () => document.body.classList.contains('world-open') && !['intro-open', 'lesson-open', 'awk-open'].some(name => document.body.classList.contains(name)) && !document.querySelector('dialog[open]');
  async function comeBack(tries = 40, retries = 2) {
    if (!canRecover()) return;
    if (document.hidden) {
      document.addEventListener('visibilitychange', () => comeBack(tries, retries), {once:true});
      return;
    }
    // Let the hub finish loading before asking. A later interaction takes precedence.
    if (!calm()) {
      if (tries > 0 && retries === 2) setTimeout(() => comeBack(tries - 1, retries), 1500);
      return;
    }
    // The browser may suspend the entire request and resolve it only after waking.
    // Check for a visibility change even when the page is already visible again.
    let answer, interrupted = false;
    const interrupt = () => { interrupted = true; };
    document.addEventListener('visibilitychange', interrupt, {once:true});
    try {
      // Recovery can resume a match but must never trigger a new fallback after a reload.
      answer = await ask('/live/poll', { view:true, visible:true });
    } catch (error) {
      if (retries > 0 && (!error.status || error.status === 408 || error.status >= 500) && canRecover() && calm()) {
        setTimeout(() => comeBack(tries, retries - 1), retries === 2 ? 1000 : 2000);
      } else if (canRecover() && calm()) {
        checkedReturn = true;
        A.homeArrival?.afterRecovery();
      }
      return;
    } finally { document.removeEventListener('visibilitychange', interrupt); }
    if (!canRecover() || !calm()) return;
    if (document.hidden || interrupted) {
      if (retries > 0) comeBack(tries, retries - 1);
      return;
    }
    checkedReturn = true;
    if (answer.room && answer.roomProtocol === ROOM_PROTOCOL && settings().rooms) {
      watchRoom(answer, ++search);
      return;
    }
    if (!answer.match || answer.over || answer.taken || !answer.state) {
      A.homeArrival?.afterRecovery();
      return;
    }
    returning = answer;
    dialog.innerHTML = ui.shell(`<div class="live-wait"><p class="rival-kicker live-kicker"><i aria-hidden="true"></i>Live</p><h2 id="rivalTitle" class="live-title">Your live match is still going</h2>
      <p class="rival-how">${t('liveRecover', {round:answer.round})}</p>
      <div class="rival-actions"><button type="button" class="primary" data-live-return>Return to the match</button><button type="button" class="quiet" data-live-cancel>${t('liveLeave')}</button></div></div>`);
    dialog.showModal();
  }
  if (document.readyState === 'complete') setTimeout(comeBack, 2500);
  else addEventListener('load', () => setTimeout(comeBack, 2500));
  // Leaving the returning offer by Cancel hands the match over.
  dialog.addEventListener('click', event => { if (returning && event.target.closest('[data-live-cancel]')) { ask('/live/leave', { match: returning.match }).catch(() => {}); returning = null; } }, true);

  // The line under a finished co-op match: won, drawn or lost together.
  const coopLine = outcome => t(outcome === 1 ? 'coopWon' : outcome === 0 ? 'coopDraw' : 'coopLost');
  function instant(code) {
    if (!portal || !settings().live || !settings().rooms || session) return;
    if (!dialog.open) dialog.showModal();
    if (code) roomJoin(code); else roomHost('duel');
  }
  async function replay() {
    if (!session?.friendly || !session.over) return;
    const match = session.match, mine = ++search;
    stop();
    A.rivalRun = null;
    dialog.innerHTML = ui.shell(`<div class="live-wait"><p class="rival-kicker">Friendly match</p>
      <h2 class="live-title" id="rivalTitle">Play again together</h2>
      <p class="rival-how" role="status">Waiting for your friend to choose Play again…</p>
      <button type="button" class="quiet" data-live-cancel>Leave room</button></div>`);
    if (!dialog.open) dialog.showModal();
    try {
      let next = await ask('/live/replay', { match, roomProtocol:ROOM_PROTOCOL, celebrate:canCelebrate() });
      for (let left = WAIT_FRIEND; mine === search && next.waiting && !next.room && left; left--) {
        await wait(1000);
        if (mine !== search) return;
        next = await ask('/live/poll', { view: true });
      }
      if (mine !== search) return;
      if (next.room) { watchRoom(next, mine); return; }
      if (next.match) { versus(next); return; }
    } catch (error) {
      if (mine === search) { ask('/live/leave').catch(() => {}); roomHub(roomError(error)); }
      return;
    }
    if (mine === search) { ask('/live/leave').catch(() => {}); roomHub(t('roomInterrupted')); }
  }
  A.live = { settings, look, room: roomHub, coopLine, emotes: EMOTES, session: () => session, instant, replay,
    checkingReturn: () => !checkedReturn && canRecover() };
})();
