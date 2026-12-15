// Live rival matches (step 3 of the PvP plan): two players, both here now, each choosing their round at the same time.
// The server holds the match and tells this game only what the player may know. The rival's cards arrive when a round
// is decided. Nobody can write to anybody: eight fixed emotes, which a parent can switch off, as they can live matches.
// Two friends can also meet by a room code one reads to the other: to play each other, or to face a Warden together.
(() => {
  const A = window.Animyth, SET = 'animyth.live.v1', WAIT_OPEN = 30, WAIT_FRIEND = 120;
  if (!A?.rival?.ui) return;
  const { ask } = A.rival.api, ui = A.rival.ui;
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
  const WARDENS = { ember: 'kazrith', grove: 'cindervale', bastion: 'aegisaur', lumen: 'prismane', veil: 'lunessa', tide: 'bulo' };
  const nameOf = who => who?.name ? A.awakener.nameOf({ name: who.name }) : t('coopVersusFriend');
  const myName = () => /^[a-z0-9._]{1,24}$/i.test(portal?.profile?.name ?? '') ? portal.profile.name : A.awakener.name();
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
  // On the board, with the round button in view (the globe keeps the battle's own class while it is open).
  const fighting = () => !document.body.classList.contains('world-open') && Boolean($('commit')?.offsetParent);
  const dialog = ui.panel();
  const ring = (seconds, total) => `<span class="live-ring" style="--left:${Math.max(0, seconds / total)}" aria-hidden="true"><svg viewBox="0 0 44 44"><circle class="track" cx="22" cy="22" r="19"/><circle class="fill" cx="22" cy="22" r="19" pathLength="1"/></svg><b>${Math.max(0, Math.ceil(seconds))}</b></span>`;

  // ---- Looking for someone who is here right now ----
  let search = 0;
  async function look(friend = null, friendName = '') {
    const mine = ++search, limit = friend ? WAIT_FRIEND : WAIT_OPEN;
    const draw = waited => {
      dialog.innerHTML = ui.shell(`<div class="live-wait" role="status">
        <div class="live-radar" aria-hidden="true"><i></i><i></i><i></i><img alt="" src="${A.farArt(A.awakener.get().portrait)}"></div>
        <p class="rival-kicker">Live match</p>
        <h2 id="rivalTitle" class="live-title">${friend ? `Waiting for ${friendName || 'your friend'}` : 'Looking for an Awakener who is here right now'}</h2>
        <p class="rival-how">${friend ? 'Ask your friend to open Friends and press <strong>Live</strong> on your name. The match starts as soon as you both wait for each other.' : 'You will play another player, round by round, at the same time. You each get 40 seconds a round.'}</p>
        <p class="live-count">${ring(limit - waited, limit)}<span>${friend ? 'Still waiting…' : 'Searching…'}</span></p>
        <div class="rival-actions"><button type="button" class="quiet" data-live-cancel>Cancel</button></div></div>`);
    };
    draw(0);
    if (!dialog.open) dialog.showModal();
    try {
      await ui.withAccount(ui.storeDeck);
      let answer = await ask('/live/join', friend ? { friend } : {});
      const began = performance.now();
      while (mine === search && !answer.match) {
        const waited = (performance.now() - began) / 1000;
        if (waited >= limit) break;
        const count = dialog.querySelector('.live-count');
        if (count) count.firstElementChild.outerHTML = ring(limit - waited, limit);
        await wait(1000);
        if (mine !== search) return;
        answer = await ask('/live/poll', { view: true });
        if (answer.idle) answer = await ask('/live/join', friend ? { friend } : {});
      }
      if (mine !== search) return;
      if (answer.match) { versus(answer); return; }
      ask('/live/leave').catch(() => {});
      dialog.innerHTML = ui.shell(`<div class="live-wait">
        <p class="rival-kicker">Live match</p><h2 id="rivalTitle" class="live-title">${friend ? `${friendName || 'Your friend'} is not here right now` : 'Nobody near your strength is here right now'}</h2>
        <p class="rival-how">${friend ? 'Try again when you are both playing. A friendly match against their deck is always there.' : 'You can play a rival\'s deck instead. The computer plays it for them, and it counts for your league just the same.'}</p>
        <div class="rival-actions">${friend ? '<button type="button" class="primary" data-friends>Back to friends</button>' : '<button type="button" class="primary" data-find>Find a rival</button><button type="button" class="quiet" data-live>Try live again</button>'}<button type="button" class="quiet" data-back>Not now</button></div></div>`);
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
          <button type="button" class="primary room-choice" data-room-make="duel"><svg class="icon" aria-hidden="true"><use href="#i-sword"/></svg> ${t('roomDuel')}<small>${t('roomDuelSmall')}</small></button>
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
  function roomPair(note) {
    if (portal) portal.reportRoom(note.room, false);
    return `<div class="live-wait room-pair" data-team="${Boolean(note.role)}">
      <div class="room-heading">
        <h2 id="rivalTitle" class="live-title" tabindex="-1">${note.role ? t('roomBoss', {warden:A.cards[WARDENS[note.realm]].name}) : t('roomDuelTitle')}</h2>
        <span class="rival-small" data-room-time></span>
      </div>
      ${note.role ? loanGallery(note) : `<p class="rival-how">${t('roomDuelHow')}</p>`}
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
    let note, revision, request = 0, reviewUntil = 0;
    currentRoom = initial.room;
    function draw(next) {
      if (mine !== search) return;
      if (next.match) { currentRoom = null; versus(next); return; }
      if (!next.room) { roomClosed(next.reason); return; }
      const changed = next.changed || (note?.paired && note.revision !== next.revision);
      note = next;
      if (changed) reviewUntil = performance.now() + 4000;
      const key = note.paired + '-' + note.revision;
      if (key !== revision) {
        revision = key;
        dialog.innerHTML = ui.shell(note.paired ? roomPair(note) : roomInvite(note));
        if (note.paired) dialog.querySelector('#rivalTitle').focus({preventScroll:true});
      }
      const clock = dialog.querySelector('[data-room-time]');
      if (!clock) return;
      clock.textContent = t('roomUntil', {time:duration(note.left)});
      const count = dialog.querySelector('.live-count .live-ring');
      if (count) count.style.setProperty('--left', Math.max(0, note.left / (ROOM_SECONDS * 1000)));
      const status = dialog.querySelector('[data-room-status]');
      const text = t(note.versionMismatch ? 'roomVersion' : !note.paired ? 'roomWaiting' : performance.now() < reviewUntil ? 'roomReview' :
        !note.here ? 'roomAway' : note.accepted ? 'roomAwait' : note.friendReady ? 'roomOtherReady' : 'roomTogether');
      if (status.textContent !== text) status.textContent = text;
      const ready = dialog.querySelector('[data-room-ready]');
      if (ready) {
        ready.textContent = t(note.accepted ? 'roomUndo' : 'roomReady');
        ready.className = note.accepted ? 'quiet' : 'primary'; ready.disabled = false;
        ready.setAttribute('aria-pressed', String(note.accepted));
        ready.onclick = () => update({accept:!note.accepted});
        const swap = dialog.querySelector('[data-room-role][aria-pressed=false]');
        if (swap) { swap.disabled = false; swap.onclick = () => update({swap:true}); }
      }
    }
    let timer;
    async function update(change) {
      clearTimeout(timer);
      if (mine !== search || currentRoom !== initial.room) return;
      const token = ++request;
      if (change) for (const button of dialog.querySelectorAll('[data-room-ready],[data-room-role]')) button.disabled = true;
      try {
        const response = change
          ? await ask('/live/room-ready', { roomProtocol:ROOM_PROTOCOL, code:note.room, role:note.role, revision:note.revision, ...change })
          : await ask('/live/poll', { room:note.room, view:true, visible:!document.hidden });
        if (token !== request || mine !== search) return;
        draw(response);
      } catch (error) {
        if (token !== request || mine !== search) return;
        if (error.status === 401) { roomHub(roomError(error)); return; }
        if (error.status === 404) { roomClosed(error.answer?.error); return; }
        const status = dialog.querySelector('[data-room-status]');
        if (status) status.textContent = t(error.status === 429 ? 'roomSlow' : 'roomReconnect');
      }
      if (mine === search && currentRoom) timer = setTimeout(update, 1000);
    }
    draw(initial);
    timer = setTimeout(update, 1000);
  }
  async function roomHost(mode, realm = null) {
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
  dialog.addEventListener('keydown', event => { if (event.key === 'Enter' && event.target.closest('[data-room-code]')) { event.preventDefault(); roomJoin(); } });

  // Two friends and a Warden: who stands where, and what is different from a match against each other.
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

  // Both are here: a short look at each other, and the match begins by itself.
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
      <p class="rival-kicker live-kicker"><i aria-hidden="true"></i>Live${answer.friendly ? ' · friendly' : ''}</p>
      <div class="rival-versus live-versus"><figure><img alt="" src="${A.farArt(A.awakener.get().portrait)}"><figcaption><strong>${myName()}</strong><span>You</span></figcaption></figure>
        <b aria-hidden="true"><i></i>VS</b>
        <figure><img alt="" src="${ui.face(rival)}"><figcaption><strong>${ui.title(rival)}</strong><span><em class="live-here">Here now</em> · ${ui.place(rival)}</span>${ui.element?.(rival) ?? ''}</figcaption></figure></div>
      <p class="rival-how">${back ? 'Your live match is still going.' : `${rival.name ? ui.title(rival) : 'Another Awakener'} is here right now and plays their own cards.`} You each have 40 seconds a round. ${settings().emotes ? 'You can send eight emotes, and nobody can write to anybody.' : 'Emotes are switched off on this device.'}${answer.friendly ? ' Nothing changes in your league.' : ''}</p>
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
      live: true, loan: Boolean(team?.role || rival.loan), state: answer.state, copies: answer.copies, result: null, forced: false, ...(team ? { place: rival.realm } : {}),
      rival: team ? { ...rival, title: A.cards[rival.warden].name, line: t('coopLine', { title: `${myName()} & ${nameOf(team.mate)}` }) }
        : { ...rival, title: ui.title(rival), line: answer.friendly ? 'Live · friendly' : `Live · ${ui.place(rival)}` },
      // My plan goes up, and the answer comes when both have chosen or the time is up.
      async round(plan) {
        const mine = session, number = mine.have;
        run.forced = false;
        if (mine.gone) return { gone: true };
        if (mine.decided?.round !== number) {
          mine.sent = true; paint();
          try { take(await ask('/live/plan', { match, round: number, plan })); }
          catch (error) { if (error.status === 404) { mine.gone = true; return { gone: true }; } }
          while (session === mine && !mine.gone && mine.decided?.round !== number) await new Promise(resolve => { mine.waiter = resolve; });
        }
        if (session !== mine || mine.gone) return { gone: true };
        const decided = mine.decided;
        mine.decided = null; mine.next = decided.next; mine.sent = false; mine.showing = true;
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
        // Co-op: my friend's cards join my side, with the energy and Awakenings of the two of us, so the team's
        // one plan can be played out here exactly as the server played it.
        if (shared) { const side = state.sides[0]; side.own = { energy: side.energy, wakes: side.wakes }; side.hand.push(...shared.cards); side.energy = shared.energy; side.wakes = shared.wakes; delete side.lanes; session.team = null; }
        for (const play of bot.plays ?? []) { const at = hand.findIndex(card => card?.hidden); if (at >= 0) hand[at] = play.id; else hand.push(play.id); }
      },
      // After the round the server's copy of the match is the one that counts; this game keeps its own account of the rounds.
      adopt(next) { if (session?.next) { const { history, ...rest } = session.next; Object.assign(next, rest); session.next = null; session.view = next; } },
      ready(state) { if (session) { session.showing = false; session.ready = state.round; paint(); } },
    };
    session = { match, run, have: answer.state.round, ready: 0, left: null, at: 0, locked: [false, false], decided: null, next: null, waiter: null, sent: false, showing: false, over: false, gone: false, emoteAt: 0, emoteN: answer.emote?.n ?? 0, rival, friendly: answer.friendly, coop: team, team: null, note: '', view: answer.state };
    A.rivalRun = run;
    search += 1;
    if (dialog.open) dialog.close();
    A.world?.close?.();
    $('skipOpening')?.click();
    hud().hidden = false;
    loop(session);
  }
  // What the server says, taken in.
  function take(answer) {
    const mine = session;
    if (!mine || answer.match !== mine.match) return;
    // Keep the reconnect notice through timer ticks until the server answers.
    mine.offline = false;
    mine.left = answer.left; mine.at = performance.now(); mine.locked = answer.locked; mine.rivalAway = answer.rivalAway; mine.rivalGone = answer.rivalGone;
    if (answer.coop) mine.coop = answer.coop;
    if (answer.decided && answer.decided.round === mine.have && !mine.showing && !mine.over) mine.decided = answer.decided;
    if (answer.emote && answer.emote.n !== mine.emoteN) { mine.emoteN = answer.emote.n; if (settings().emotes) bubble(answer.emote.id, false); }
    // The computer took my seat while I was away, or the match ended without me: there is nothing left to play here.
    if (answer.taken || (answer.over && !mine.decided && !mine.over)) { mine.gone = true; mine.result = answer.result ?? null; }
    if (mine.waiter && (mine.decided || mine.gone)) { const go = mine.waiter; mine.waiter = null; go(); }
  }
  const commit = () => { session.run.forced = true; $('commit')?.click(); };
  async function loop(mine) {
    while (session === mine) {
      // The game left the match by another door (the result was read, or the page moved on).
      if (A.rivalRun !== mine.run) { stop(); return; }
      const inBattle = fighting();
      if (!mine.ready && inBattle) mine.ready = mine.have;
      if (!mine.over) {
        try { take(await ask('/live/poll', { match: mine.match, have: mine.have, ready: mine.ready })); }
        catch (error) { if (error.status === 401 || error.status === 404) mine.gone = true; else mine.offline = true; }
        if (session !== mine) return;
        // The round was decided without my plan (the time ran out), or the match is gone: the game moves on now.
        if ((mine.decided || mine.gone) && !mine.sent && !mine.showing && inBattle) commit();
        if (mine.gone && !inBattle) { stop(); return; }
        paint();
      }
      await wait(mine.sent ? 700 : 1000);
    }
  }
  function stop() { session = null; portal?.reportRoom(null); hud().hidden = true; $('liveBubbles')?.replaceChildren(); unmark(); }
  // Giving up a live match hands my side to the computer, and the game goes back to the arena.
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
    strip.innerHTML = `<span class="live-ring" aria-hidden="true"><svg viewBox="0 0 44 44"><circle class="track" cx="22" cy="22" r="19"/><circle class="fill" cx="22" cy="22" r="19" pathLength="1"/></svg><b></b></span>
      <p class="live-status" role="status"><strong></strong><span></span></p>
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
      if (!button || !session || performance.now() - session.emoteAt < 2700) return;
      const id = Number(button.dataset.emote);
      session.emoteAt = performance.now(); shut(); paint();
      ask('/live/emote', { match: session.match, emote: id }).then(() => bubble(id, true), () => {});
    });
    document.addEventListener('pointerdown', event => { if (!tray.hidden && !strip.contains(event.target)) shut(); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && !tray.hidden) { shut(); opener.focus(); } });
    clearInterval(ticking); ticking = setInterval(paint, 250);
    addEventListener('resize', paint);
    return strip;
  }
  // The strip sits just under the scoreboard and whatever hangs below it, never over the hand or the round button.
  function settle() {
    const anchors = ['.scoreboard', '#rounds', '#placeRule'].map(pick => document.querySelector(pick)).filter(node => node && !node.hidden && node.offsetParent).map(node => node.getBoundingClientRect()).filter(box => box.height && box.bottom < innerHeight * .42);
    const board = document.querySelector('.scoreboard')?.getBoundingClientRect();
    const top = Math.max(8, ...anchors.map(box => box.bottom)) + 8, middle = board?.width ? board.left + board.width / 2 : innerWidth / 2;
    const half = strip.offsetWidth / 2;
    strip.style.top = `${Math.round(top)}px`;
    strip.style.left = `${Math.round(Math.min(innerWidth - half - 6, Math.max(half + 6, middle)))}px`;
  }
  function paint() {
    const mine = session;
    if (!strip || !mine) return;
    const inBattle = fighting() && !document.querySelector('#resultDialog[open]');
    strip.hidden = !inBattle || mine.over;
    if (strip.hidden) return;
    const left = mine.left === null || mine.showing ? null : Math.max(0, mine.left - (performance.now() - mine.at)) / 1000;
    const clock = strip.querySelector('.live-ring'), [head, line] = strip.querySelector('.live-status').children;
    clock.style.setProperty('--left', left === null ? 1 : left / 40);
    clock.querySelector('b').textContent = left === null ? '' : Math.ceil(left);
    const profileClock = document.querySelector('.rival-portrait[open] [data-clock]');
    if (profileClock) profileClock.textContent = left === null ? '' : Math.ceil(left) + 's left';
    strip.dataset.state = mine.showing ? 'showing' : mine.sent || mine.locked[0] ? 'locked' : left === null ? 'waiting' : left <= 10 ? 'late' : 'choosing';
    const team = mine.coop, friend = team ? nameOf(team.mate) : '';
    const who = mine.rival.name ? ui.title(mine.rival) : 'Your rival';
    head.textContent = mine.showing ? 'The round plays out' : mine.sent || mine.locked[0] ? 'Your round is locked' : left === null ? 'Getting ready…' : left <= 10 ? 'Time is almost up' : 'Choose your round';
    strip.toggleAttribute('data-offline', Boolean(mine.offline));
    line.textContent = mine.offline ? 'Finding the arena again…'
      : team ? (mine.rivalGone ? t('coopFriendGone') : mine.rivalAway ? t('coopFriendAway') : mine.showing ? mine.note : mine.locked[1] ? t('coopFriendReady', { friend }) : left === null ? t('coopFriendWaiting', { friend }) : t('coopFriendChoosing', { friend }))
      : mine.rivalGone ? 'The computer plays on' : mine.rivalAway ? 'Connection lost. Waiting…' : mine.showing ? '' : mine.locked[1] ? `${who} is ready` : left === null ? `Waiting for ${who}` : `${who} is choosing`;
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
    const emotes = settings().emotes;
    strip.querySelector('.live-emote-open').hidden = !emotes;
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
  let invitesAt = 0;
  function decorate() {
    const on = settings();
    const foot = dialog.querySelector('.arena-body[data-view="league"] .arena-foot');
    if (foot) {
      const actions = foot.querySelector('.rival-actions');
      if (on.live && actions && !actions.querySelector('[data-live]')) actions.insertAdjacentHTML('beforeend', '<button type="button" class="quiet live-door" data-live><i aria-hidden="true"></i>Live match<small>Ranked · both players online</small></button>');
      if (!on.live) actions?.querySelector('[data-live]')?.remove();
      if (on.rooms && actions && !actions.querySelector('[data-room]')) actions.insertAdjacentHTML('beforeend', `<button type="button" class="quiet live-door room-door" data-room><svg class="icon" aria-hidden="true"><use href="#i-stack"/></svg>${t('roomDoor')}<small>Room code · duel or face a Warden together</small></button>`);
      if (!on.rooms) actions?.querySelector('[data-room]')?.remove();
      const record = foot.querySelector('.arena-record');
      if (record && !record.querySelector('[data-live-set]')) record.querySelector('.rival-hide')?.insertAdjacentHTML('afterend', `
        <label class="rival-hide"><input type="checkbox" data-live-set="live" ${on.live ? 'checked' : ''}> Allow live matches against players who are here now</label>
        <label class="rival-hide"><input type="checkbox" data-live-set="emotes" ${on.emotes ? 'checked' : ''} ${portal?.disableChat ? 'disabled' : ''}> Allow the eight emotes in live matches</label>
        <label class="rival-hide"><input type="checkbox" data-live-set="rooms" ${on.rooms ? 'checked' : ''}> ${t('roomAllow')}</label>`);
    }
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
  new MutationObserver(decorate).observe(dialog, { childList: true });
  dialog.addEventListener('click', event => {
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
  const calm = () => document.body.classList.contains('world-open') && !['intro-open', 'lesson-open', 'awk-open'].some(name => document.body.classList.contains(name)) && !document.querySelector('dialog[open]');
  async function comeBack(tries = 40) {
    if (!A.rival.api.hasAccount() || !A.rival.ready() || session || portal?.party || currentRoom) return;
    const previous = search;
    try {
      const answer = await ask('/live/poll', { view: true, visible:!document.hidden });
      if (previous !== search) return;
      if (answer.room && answer.roomProtocol === ROOM_PROTOCOL && settings().rooms) {
        if (calm()) watchRoom(answer, ++search);
        else if (tries > 0) setTimeout(() => { if (previous === search) comeBack(tries - 1); }, 1500);
        return;
      }
      if (!answer.match || answer.over || answer.taken || !answer.state) return;
      const offer = left => {
        if (session) return;
        if (!calm()) { if (left > 0) setTimeout(() => offer(left - 1), 1500); return; }
        returning = answer;
        dialog.innerHTML = ui.shell(`<div class="live-wait"><p class="rival-kicker live-kicker"><i aria-hidden="true"></i>Live</p><h2 id="rivalTitle" class="live-title">Your live match is still going</h2>
          <p class="rival-how">You were away for a moment. Your place in round ${answer.round} is kept. If you do not go back, the computer plays the rest for you.</p>
          <div class="rival-actions"><button type="button" class="primary" data-live-return>Return to the match</button><button type="button" class="quiet" data-live-cancel>Leave it to the computer</button></div></div>`);
        if (!dialog.open) dialog.showModal();
      };
      offer(tries);
    } catch {}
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
      let next = await ask('/live/replay', { match, roomProtocol:ROOM_PROTOCOL });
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
  A.live = { settings, look, room: roomHub, coopLine, emotes: EMOTES, session: () => session, instant, replay };
})();
