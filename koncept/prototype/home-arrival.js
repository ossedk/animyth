// The last light in Haven and the first crossing share one doorway.
// An invitation never spends a pack, grants a card or starts a match.
(() => {
  const A = globalThis.Animyth;
  if (!A?.homeChapters) return;
  const t = key => AnimythLocale.t(key);
  const started = () => A.collection.read().wayHome.step > 0;
  let active = null, waiting = false, dismissed = false;
  function acknowledge() {
    dismissed = true;
    A.campaign.acknowledgeArrival();
  }
  function unanswered() {
    return A.campaign.ended() && !dismissed && !A.campaign.progress().tovoArrival && !started();
  }
  function welcome() {
    waiting = false;
    const world = document.getElementById('world');
    const query = new URLSearchParams(location.search);
    if (!unanswered() || active || document.hidden || !world || world.hidden ||
        world.matches('[data-resume],[data-profile],[data-diving],[data-focused],[data-map],.leaving') ||
        !document.body.classList.contains('world-open') || document.querySelector('dialog[open],.intro') ||
        A.rivalRun || A.ui.pending() || A.live?.session() || A.portal?.party || A.echo?.landing ||
        A.homeChapters.invited() || /^(?:#?)(?:deck|friend|challenge)=/.test(location.hash) ||
        ['deck','friend','challenge','try','trial','fullIntro'].some(k=>query.has(k))) return false;
    // The existing poll owns recovery. Never send another one for a film.
    if (A.live?.checkingReturn?.()) { waiting = true; return true; }
    return show('return');
  }
  function resume(fromStory) {
    waiting = false;
    if (active || A.rivalRun || !A.campaign.ended()) return;
    if (unanswered()) show(fromStory ? 'story' : 'globe');
    else A.homeChapters.open(null,false,null,!fromStory);
  }
  function show(origin) {
    if (active || !A.campaign.ended()) return false;
    waiting = false;
    const replay = origin === 'replay', story = origin === 'story';
    const d = document.createElement('dialog');
    active = d;
    d.className = 'arrival';
    d.setAttribute('aria-labelledby','arrival-title');
    const sound = A.soundscape;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData;
    const back = replay || story ? t('homeShelf') : t('homeBack');
    d.innerHTML = `<div class="arrival-stage">
      <video playsinline preload="none" disablepictureinpicture aria-label="${t('homeWatch')}"></video>
      <div class="arrival-bar">
        <button type="button" data-a="pause" aria-label="${t('homePause')}"></button>
        <button type="button" data-a="sound" aria-label="${t('homeSound')}"></button>
        <button type="button" data-a="skip">${t('homeSkip')}</button>
      </div>
      <p class="arrival-caption" aria-live="polite"></p>
      <div class="arrival-art" aria-hidden="true"></div>
      <section>
        <div class="arrival-kicker">${t('homeChapter')}</div>
        <h1 id="arrival-title">${t('homeTitle')}</h1>
        <p data-line></p>
        <p class="arrival-note" role="status" hidden></p>
        <div class="arrival-choices">
          <button type="button" data-a="meet">${replay ? back : t('homeMeet')}</button>
          ${replay ? '' : `<button type="button" data-a="back">${back}</button>`}
        </div>
        <button type="button" data-a="again"></button>
      </section>
    </div>`;
    const q = key => d.querySelector('[data-a="'+key+'"]');
    const video = d.querySelector('video'), caption = d.querySelector('.arrival-caption');
    const note = d.querySelector('.arrival-note');
    const cleanup = new AbortController();
    let timer, quiet = sound?.on() === false, attempt = 0, mode, played = false;
    const icon = path => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+path+'"/></svg>';
    const playMark = icon('M7 4L20 12 7 20Z');
    function syncSound() {
      q('sound').innerHTML = icon('M3 9H7L12 4V20L7 15H3Z'+(video.muted ? 'M16 9L22 15M22 9L16 15' : 'M16 8Q20 12 16 16M19 5Q26 12 19 19'));
      q('sound').setAttribute('aria-pressed',String(!video.muted));
      q('sound').disabled = !!A.portal?.muted;
      updateCaption();
    }
    function volume(off) {
      quiet = off;
      if (A.portal?.setMediaMuted) A.portal.setMediaMuted(video,quiet);
      else video.muted = quiet;
      syncSound();
    }
    function updateCaption() {
      const s = video.currentTime;
      const i = s < 2.7 ? -1 : s < 3.65 ? 0 : s < 4.65 ? 1 : s < 6.35 ? 2 : 3;
      const line = mode === 'film' && s < 7.7 ? (i<0 ? t('homeQuiet') : t('homeStep'+i)) : '';
      if (caption.textContent !== line) caption.textContent = line;
    }
    function pause(on) {
      clearTimeout(timer);
      d.toggleAttribute('data-paused',on);
      q('pause').innerHTML = on ? playMark : icon('M9 5V19M15 5V19');
      q('pause').setAttribute('aria-label',t(on ? 'homeResume' : 'homePause'));
      if (on) video.pause();
    }
    function stop() {
      clearTimeout(timer); attempt++;
      video.pause();
      if (video.hasAttribute('src')) { video.removeAttribute('src'); video.load(); }
    }
    function resolve(failed = false) {
      mode = 'choice';
      d.dataset.mode = mode;
      stop();
      // Remember the invitation even if the player closes this tab before choosing.
      // Only a deliberate Meet Tovo advances the chapter.
      if (!replay && !dismissed) acknowledge();
      caption.textContent = '';
      note.hidden = !failed;
      note.textContent = failed ? t('homeFilmError') : '';
      d.querySelector('[data-line]').textContent = played ? t('homeCup') : t('homeBoot');
      q('again').innerHTML = playMark + (played ? t('homeReplay') : t('homePlay'));
      q('meet').focus({preventScroll:true});
    }
    function timeout() {
      clearTimeout(timer);
      timer = setTimeout(()=>{ if (mode === 'film' && !document.hidden) resolve(true); },8500);
    }
    async function play() {
      const current = ++attempt;
      pause(false); timeout();
      try { await video.play(); }
      catch (e) {
        if (attempt !== current || d.hasAttribute('data-paused')) return;
        if (e.name === 'NotAllowedError') {
          if (!video.muted) { volume(true); return play(); }
          pause(true);
        } else resolve(true);
      }
    }
    function film() {
      mode = 'film';
      d.dataset.mode = mode;
      d.removeAttribute('data-ready');
      const portrait = matchMedia('(orientation: portrait)').matches;
      const file = 'assets/film/chapters/tovo-arrival'+(portrait?'-portrait':'')+'.mp4?v=1';
      video.src = A.portal?.movie?.(file) ?? file;
      volume(quiet);
      q('pause').focus({preventScroll:true});
      if (document.hidden) pause(true);
      else play();
    }
    function finish(meet) {
      if (active !== d) return;
      active = null;
      mode = 'closed';
      cleanup.abort();
      stop();
      d.close(); d.remove();
      sound?.hush(false,'tovo');
      A.world?.film?.(false);
      if (replay) return;
      if (!dismissed) acknowledge();
      if (origin === 'finale') A.world?.open();
      if (meet) {
        if (!started()) A.collection.homeAction({type:'begin'});
        A.ui.refreshCollection();
        A.homeChapters.open(null,false,null,!story);
      } else if (story) A.chronicle.library('ending');
      else document.querySelector('[data-home-continue]')?.focus({preventScroll:true});
    }
    video.onplaying = () => {
      if (mode !== 'film') return;
      clearTimeout(timer); d.setAttribute('data-ready','');
    };
    video.ontimeupdate = updateCaption;
    video.onvolumechange = syncSound;
    video.onwaiting = () => { if (mode === 'film' && !video.paused) timeout(); };
    video.onended = () => { if (mode === 'film') { played=true; resolve(); } };
    video.onerror = () => { if (mode === 'film' && video.error) resolve(true); };
    video.onpause = () => { if (mode==='film' && video.paused && !video.ended && !video.error) pause(true); };
    d.oncancel = e=>{ e.preventDefault(); finish(false); };
    d.onkeydown = e=>e.stopPropagation();
    d.onclick = e=>{
      const action = e.target.closest('button')?.dataset.a;
      if (action === 'skip') resolve();
      if (action === 'pause') d.hasAttribute('data-paused') ? play() : pause(true);
      if (action === 'sound') volume(!video.muted);
      if (action === 'again') film();
      if (action === 'meet' || action === 'back') finish(action==='meet');
    };
    document.addEventListener('visibilitychange',()=>{
      if (document.hidden && mode==='film') pause(true);
    },{signal:cleanup.signal});
    document.body.append(d);
    A.world?.film?.(true);
    sound?.hush(true,'tovo');
    d.showModal();
    if (reduced && !replay) resolve();
    else film();
    return true;
  }
  A.homeArrival = {
    welcome, afterRecovery: () => { if (waiting) welcome(); },
    continue: resume, replay: () => show('replay'),
    finale(skipped) {
      if (skipped) { acknowledge(); return false; }
      return unanswered() && show('finale');
    }
  };
})();
