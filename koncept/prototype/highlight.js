// After the match: its best duel once more, from the other side of the bridge, with the last blow slowed. It plays in the
// same arena, moved into a dialog of its own, and can be kept as a clip. The clip is made and saved on the device.
(() => {
  const A = globalThis.Animyth, { t } = globalThis.AnimythLocale;
  const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  let view = null;
  const names = duel => duel.ids.map(id => A.cards[id]?.name ?? id);
  const filmable = () => Boolean(globalThis.MediaRecorder && HTMLCanvasElement.prototype.captureStream);

  function offer(slot) {
    const duel = A.arena?.bestDuel?.();
    slot.hidden = !duel;
    slot.replaceChildren();
    if (!duel) return;
    const [mine,theirs] = names(duel), button = document.createElement('button');
    button.type = 'button'; button.className = 'reel-offer'; button.id = 'watchBest';
    button.innerHTML = `<span class="reel-faces" aria-hidden="true">${duel.ids.map(id => `<img alt="" src="assets/${A.cards[id].art}">`).join('')}</span>
      <span class="reel-words"><small>${t('reelKicker',{ round:duel.round })}</small><b>${t('reelPair',{ mine, theirs })}</b></span><span class="reel-play">${icon('arrow')}<span>${t('reelWatch')}</span></span>`;
    button.onclick = () => open(button);
    slot.append(button);
  }

  function open(from) {
    if (view) return;
    const duel = A.arena?.bestDuel?.(), stage = document.getElementById('arenaStage'), place = A.place ?? 'ember';
    if (!duel || !stage) return;
    const [mine,theirs] = names(duel), title = t('reelPair',{ mine, theirs }), anchor = document.createComment('arena');
    view = document.createElement('dialog');
    view.className = 'reel-view'; view.setAttribute('aria-label',t('reelTitle'));
    view.innerHTML = `<div class="reel-scene"></div><header><small>${t('reelTitle')}</small><b>${title}</b></header>
      <footer><button type="button" class="quiet" data-reel="skip">${t('reelSkip')}</button><button type="button" class="quiet" data-reel="again" hidden>${icon('replay')} ${t('reelAgain')}</button><button type="button" class="quiet" data-reel="save" hidden>${t('reelSave')}</button><button type="button" class="primary" data-reel="done" hidden>${t('reelDone')}</button></footer><p class="reel-note" role="status"></p>`;
    const part = name => view.querySelector(`[data-reel=${name}]`), note = text => { view.querySelector('.reel-note').textContent = text; };
    document.body.append(view);
    stage.before(anchor); view.querySelector('.reel-scene').append(stage);
    view.showModal();
    const release = A.arena.beginCrossing(place);
    let run = null, clip = null, turn = 0, closed = false;
    const play = async () => {
      const mineTurn = ++turn;
      note(''); for (const name of ['again','save','done']) part(name).hidden = true;
      part('skip').hidden = false; part('skip').focus({ preventScroll:true });
      const filming = !clip && filmable();
      run = A.arena.replayBest({ film:filming, title });
      if (!run) { close(); return; }
      const film = run.ready;
      await run.done;
      if (closed || mineTurn !== turn) return;
      part('skip').hidden = true; part('again').hidden = part('done').hidden = false; part('done').focus({ preventScroll:true });
      clip ??= view.dataset.cut ? null : await film;
      if (closed || mineTurn !== turn) return;
      part('save').hidden = !clip;
      if (filming && !clip && !view.dataset.cut) note(t('reelNoClip'));
    };
    const close = () => {
      if (closed) return;
      closed = true; run?.stop(); release?.();
      anchor.replaceWith(stage);
      view.remove(); view = null;
      from?.focus?.({ preventScroll:true });
    };
    const save = async () => {
      if (!clip) return;
      const name = `animyth-${duel.ids.join('-')}.${clip.type.includes('mp4') ? 'mp4' : 'webm'}`, file = new File([clip],name,{ type:clip.type });
      // A phone keeps a film through its own share sheet; a computer simply saves it.
      if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files:[file] })) {
        try { await navigator.share({ files:[file], title }); note(t('reelSaved')); return; } catch (error) { if (error.name === 'AbortError') return; }
      }
      const link = document.createElement('a'), url = URL.createObjectURL(clip);
      link.href = url; link.download = name; document.body.append(link); link.click(); link.remove();
      setTimeout(() => URL.revokeObjectURL(url),30000); note(t('reelSaved'));
    };
    // A tap on the picture, or Skip, ends it at once. A film cut short is not offered as a clip.
    const skip = () => { if (part('skip').hidden) return; view.dataset.cut = '1'; run?.stop(); };
    view.addEventListener('cancel',event => { event.preventDefault(); close(); });
    view.addEventListener('click',event => {
      const command = event.target.closest('[data-reel]')?.dataset.reel;
      if (command === 'again') { delete view.dataset.cut; void play(); }
      else if (command === 'save') void save();
      else if (command === 'done') close();
      else if (command === 'skip' || event.target.closest('.reel-scene')) skip();
    });
    void play();
  }
  A.highlight = { offer, open };
})();
