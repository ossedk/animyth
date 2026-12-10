// Live rival matches (step 3 of the PvP plan): two players, both here now, each choosing their round at the same time.
// The server holds the match and tells this game only what the player may know. The rival's cards arrive when a round
// is decided. Nobody can write to anybody: six fixed emotes, which a parent can switch off, as they can live matches.
(() => {
  const A = window.Animyth, SET = 'animyth.live.v1', WAIT_OPEN = 30, WAIT_FRIEND = 120;
  if (!A?.rival?.ui) return;
  const { ask } = A.rival.api, ui = A.rival.ui;
  const $ = id => document.getElementById(id);
  const settings = () => { try { return { live: true, emotes: true, ...JSON.parse(localStorage.getItem(SET)) }; } catch { return { live: true, emotes: true }; } };
  const setSetting = (name, on) => { try { localStorage.setItem(SET, JSON.stringify({ ...settings(), [name]: on })); } catch {} };
  // The six emotes. A picture and one word each; there is no way to send anything else.
  const EMOTES = [['👋', 'Hello'], ['👍', 'Good move'], ['😮', 'Wow'], ['😄', 'Fun!'], ['🤔', 'Thinking'], ['🤝', 'Well played']];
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
        <div class="live-radar" aria-hidden="true"><i></i><i></i><i></i><img alt="" src="${A.awakener.get().portrait}"></div>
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
  function cancel() { search += 1; ask('/live/leave').catch(() => {}); A.rival.open(); }

  // Both are here: a short look at each other, and the match begins by itself.
  async function versus(answer, back = false) {
    const mine = ++search, rival = answer.rival;
    dialog.innerHTML = ui.shell(`
      <p class="rival-kicker live-kicker"><i aria-hidden="true"></i>Live${answer.friendly ? ' · friendly' : ''}</p>
      <div class="rival-versus live-versus"><figure><img alt="" src="${A.awakener.get().portrait}"><figcaption><strong>${A.awakener.name()}</strong><span>You</span></figcaption></figure>
        <b aria-hidden="true"><i></i>VS</b>
        <figure><img alt="" src="${ui.face(rival)}"><figcaption><strong>${ui.title(rival)}</strong><span><em class="live-here">Here now</em> · ${ui.place(rival)}</span>${ui.element?.(rival) ?? ''}</figcaption></figure></div>
      <p class="rival-how">${back ? 'Your live match is still going.' : `${rival.name ? ui.title(rival) : 'Another Awakener'} is here right now and plays their own cards.`} You each have 40 seconds a round. ${settings().emotes ? 'You can send six emotes, and nobody can write to anybody.' : 'Emotes are switched off on this device.'}${answer.friendly ? ' Nothing changes in your league.' : ''}</p>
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
    const rival = answer.rival, match = answer.match;
    const run = {
      live: true, state: answer.state, result: null, forced: false,
      rival: { ...rival, title: ui.title(rival), line: answer.friendly ? 'Live · friendly' : `Live · ${ui.place(rival)}` },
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
        if (decided.next.outcome === null) mine.have = decided.next.round; else mine.over = true;
        paint();
        return { bot: decided.bot, mine: decided.mine, result: decided.result ?? null };
      },
      // The rival's cards are put in their hand only now, so the round can be played out here.
      reveal(state, bot) {
        const hand = state.sides[1].hand;
        for (const play of bot.plays ?? []) { const at = hand.findIndex(card => card?.hidden); if (at >= 0) hand[at] = play.id; else hand.push(play.id); }
      },
      // After the round the server's copy of the match is the one that counts; this game keeps its own account of the rounds.
      adopt(next) { if (session?.next) { const { history, ...rest } = session.next; Object.assign(next, rest); session.next = null; } },
      ready(state) { if (session) { session.showing = false; session.ready = state.round; paint(); } },
    };
    session = { match, run, have: answer.state.round, ready: 0, left: null, at: 0, locked: [false, false], decided: null, next: null, waiter: null, sent: false, showing: false, over: false, gone: false, emoteAt: 0, emoteN: answer.emote?.n ?? 0, rival, friendly: answer.friendly };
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
    mine.left = answer.left; mine.at = performance.now(); mine.locked = answer.locked; mine.rivalAway = answer.rivalAway; mine.rivalGone = answer.rivalGone;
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
  function stop() { session = null; hud().hidden = true; $('liveBubbles')?.replaceChildren(); }
  // Giving up a live match hands my side to the computer, and the game goes back to the arena.
  document.addEventListener('click', event => {
    if (!session || !event.target.closest('#giveUpConfirm')) return;
    const mine = session;
    ask('/live/leave', { match: mine.match }).catch(() => {});
    A.rivalRun = null; stop();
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
      <button type="button" class="live-emote-open" aria-expanded="false" aria-controls="liveEmotes" aria-label="Send an emote"><i aria-hidden="true">☺</i></button>
      <div class="live-emotes" id="liveEmotes" role="group" aria-label="Emotes" hidden>${EMOTES.map(([icon, word], id) => `<button type="button" data-emote="${id}"><i aria-hidden="true">${icon}</i><span>${word}</span></button>`).join('')}</div>`;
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
    strip.dataset.state = mine.showing ? 'showing' : mine.sent || mine.locked[0] ? 'locked' : left === null ? 'waiting' : left <= 10 ? 'late' : 'choosing';
    const who = mine.rival.name ? ui.title(mine.rival) : 'Your rival';
    head.textContent = mine.showing ? 'The round plays out' : mine.sent || mine.locked[0] ? 'Your round is locked' : left === null ? 'Getting ready…' : left <= 10 ? 'Time is almost up' : 'Choose your round';
    line.textContent = mine.offline ? 'Finding the arena again…' : mine.rivalGone ? 'The computer plays on' : mine.rivalAway ? 'Connection lost. Waiting…' : mine.showing ? '' : mine.locked[1] ? `${who} is ready` : left === null ? `Waiting for ${who}` : `${who} is choosing`;
    strip.dataset.foe = mine.rivalGone ? 'gone' : mine.rivalAway ? 'away' : mine.locked[1] ? 'ready' : 'choosing';
    mine.offline = false;
    const emotes = settings().emotes;
    strip.querySelector('.live-emote-open').hidden = !emotes;
    if (!emotes) strip.querySelector('.live-emotes').hidden = true;
    strip.querySelector('.live-emotes').toggleAttribute('data-cooling', performance.now() - mine.emoteAt < 2700);
    settle();
    // My own plan is played when the clock runs out, so nobody waits on a round that is over.
    if (left !== null && left <= 0 && !mine.sent && !mine.locked[0] && !mine.showing && !mine.timedOut) { mine.timedOut = mine.have; commit(); }
    if (mine.timedOut && mine.timedOut !== mine.have) mine.timedOut = 0;
  }
  // An emote shows by the name of whoever sent it, for a few seconds.
  function bubble(id, own) {
    const [icon, word] = EMOTES[id] ?? [], name = $(own ? 'playerName' : 'botName') ?? document.querySelector(own ? '.team-you h2' : '.team-bot h2');
    if (!icon) return;
    const box = name?.getBoundingClientRect(), note = document.createElement('p');
    note.className = `live-bubble${own ? ' is-mine' : ''}`;
    note.innerHTML = `<i aria-hidden="true">${icon}</i><span>${own ? '' : '<b class="sr-only">Your rival: </b>'}${word}</span>`;
    note.style.left = `${Math.round(Math.min(innerWidth - 70, Math.max(70, box?.width ? box.left + box.width / 2 : innerWidth * (own ? .3 : .7))))}px`;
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
      if (on.live && actions && !actions.querySelector('[data-live]')) actions.insertAdjacentHTML('beforeend', '<button type="button" class="quiet live-door" data-live><i aria-hidden="true"></i>Live match<small>Play someone who is here now</small></button>');
      if (!on.live) actions?.querySelector('[data-live]')?.remove();
      const record = foot.querySelector('.arena-record');
      if (record && !record.querySelector('[data-live-set]')) record.querySelector('.rival-hide')?.insertAdjacentHTML('afterend', `
        <label class="rival-hide"><input type="checkbox" data-live-set="live" ${on.live ? 'checked' : ''}> Allow live matches against players who are here now</label>
        <label class="rival-hide"><input type="checkbox" data-live-set="emotes" ${on.emotes ? 'checked' : ''}> Allow the six emotes in live matches</label>`);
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
    const friend = event.target.closest('[data-live-friend]');
    if (friend) look(friend.dataset.liveFriend, friend.closest('li').querySelector('strong')?.textContent ?? '');
    else if (event.target.closest('[data-live-cancel]')) cancel();
    else if (event.target.closest('[data-live-return]')) { const answer = returning; returning = null; if (answer) versus(answer, true); }
    else if (event.target.closest('[data-live]')) look();
    // Leaving the waiting view by any other door ends the wait.
    else if (event.target.closest('[data-close], [data-back], [data-friends], [data-board], [data-find]') && dialog.querySelector('.live-wait [data-live-cancel]')) { search += 1; ask('/live/leave').catch(() => {}); }
  }, true);
  dialog.addEventListener('close', () => { if (dialog.querySelector('.live-wait [data-live-cancel]')) { search += 1; ask('/live/leave').catch(() => {}); } });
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
    let hasKey = false;
    try { hasKey = Boolean(localStorage.getItem(A.rival.api.key)); } catch {}
    if (!hasKey || !A.rival.ready() || session) return;
    try {
      const answer = await ask('/live/poll', { view: true });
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
  addEventListener('load', () => setTimeout(comeBack, 2500));
  // Leaving the returning offer by Cancel hands the match over.
  dialog.addEventListener('click', event => { if (returning && event.target.closest('[data-live-cancel]')) { ask('/live/leave', { match: returning.match }).catch(() => {}); returning = null; } }, true);

  A.live = { settings, look, emotes: EMOTES, session: () => session };
})();
