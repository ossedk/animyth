// The scenes are a view of the existing seven stops per realm. No extra battle rules or card checks.
(() => {
  const A = window.Animyth, C = A.campaign, { cards, factions } = A;
  const hero = () => ['ombi','mossum','rillik'].includes(C.companion()) ? C.companion() : 'ombi';
  const friend = () => C.rivalPal();
  const chapter = (realm, index) => ({ ...C.paths[realm][index], realm, index });
  const places = {
    ember: ['The forge', 'Smoke rises straight up. Two hammers keep time.'],
    grove: ['My little door', 'Oldbough keeps a little door for you.'],
    bastion: ['The Great Gate', 'The gate waits for a knock.'],
    lumen: ['Singing dunes', 'Two sets of stripes race across the singing sand.'],
    veil: ['The moon pool', 'One empty ring waits beside the moon.'],
  };
  // On the far side of the rescue the black circle is gone from the sky.
  const skyline = id => id === 'ember' ? 'askekammeret-skyline' : 'skyline-' + id;
  const remembered = () => C.order.slice(0, 5).find(id => id === C.progress().place);
  const sign = place => places[place]?.[0] ?? 'The harbour';
  function landmark(id) {
    if (id === 'tide') return 'Bulo’s sign reads “' + sign(remembered()) + '”. ' + (C.ended() ? 'Seven boats shine.' : 'The seventh boat is still dark.');
    if (id === 'veil' && C.ended()) return 'In the last ring Mirrow shows a hand giving something back.';
    if (id === 'grove') return 'A little door marked with ' + cards[hero()].name + '’s print. Just for you.';
    return places[id][1];
  }

  // The left and right pictures are also the before/after states of the small battle witness.
  const trail = {
    ember: [
      ['forgepup','furnax','“Stay,” said the smith. So Forgepup sat in the ash.','The pup keeps the hammer warm. Who’s he waiting for?'],
      ['forgepup','askefroe','Forgepup watches the dark end of the bridge.','A glowing curl draws little tracks through the ash. They stop at the forge.'],
      null, null,
      ['ombi','forgepup','There’s a window above the forge. I can barely see it.','A spark in the window! One paw moves closer.'],
      ['forgepup','furnax','Look across the bridge, past that low smoke.','There! Furnax is waving. His hammer is on our side.'],
    ],
    grove: [
      ['oldbough','oldbough','Oldbough counts his doors. Ninety-eight, ninety-nine …','A face at the window. One door is still dark.'],
      ['fernwick','fernwick','Fernwick’s lamp is burning. Why is the path so dark?','The lamp lights a letter lying in the roots.'],
      null, null,
      ['fernwick','oldbough','Two neighbours lean out of the same window.','A new leaf uncurls on the dark door.'],
      ['heartwood','oldbough','One tree ring is missing. A footpath ends at the gap.','Oldbough presses an ear to the door. Someone inside is singing.'],
    ],
    bastion: [
      ['gatelin','wardstone','Snow is blowing through the Great Gate.','The gate shudders. It stops a hand’s width from shut.'],
      ['wardstone','wardstone','Wardstone wears a belt of names. One space is bare.','“Mine,” says the guard. “I just can’t quite say it.”'],
      null, null,
      ['gatelin','wardstone','Gatelin braces the front of the gate.','The wind drops. Messengers slip past on either side.'],
      ['wardstone','gatelin','A tiny guard puts a shoulder to the hinge.','It moves a little. For the first time, the hinge is warm.'],
    ],
    lumen: [
      ['prismane','prismew','A striped tail sticks out behind a grey stone.','The stone is breathing. The tail slips under a silver mane.'],
      ['prismew','prismane','The kitten steps on a crystal. No sound.','Prismane tucks the kitten away with one careful hoof.'],
      null, null,
      ['novaryn','novaryn','Novaryn holds out a ray of light. “Here. Try mine.”','The Hollow takes the gift. Novaryn shines just as brightly.'],
      ['novaryn','solette','The Hollow reaches for a second ray … then waits.','Solette opens a jar of noon. The light spills towards the far bridge.'],
    ],
    veil: [
      ['kes','kes','Kes holds up an empty lantern. “I followed the wrong light.”','She shakes it. A button rattles inside.'],
      ['gatelin','kes','The Lake of Buttons. Kes holds hers against the gap on her coat.','“The one I lost at the gate!” A tiny print appears in the mist.'],
      null, null,
      ['friend','mirrow','Kes’s friend trots beside us. Mirrow shows each traveller their best day.','The Hollow looks. Blank water.'],
      ['friend','mirrow','“Maybe,” says Kes, “your best day hasn’t happened yet.”','A ripple. The Hollow stays to watch.'],
    ],
    tide: [
      ['harbrook','leviarch','A green lantern rocks above the harbour.','Wood creaks under the great bell. No sound comes out.'],
      ['pearlback','bulo','Pearlback follows the old tide marks up the reef.','A street sign floats by. Every letter has washed away.'],
      null, null,
      ['skimmit','skimmit','Four rings of light race across the current. Where’s the fifth?','Skimmit has held it back. There’s writing inside it.'],
      ['skimmit','bulo','Kes holds the lantern over the fifth ring.','“We saved you a place.” The message drifts out towards the wave.'],
    ],
  };
  const traces = {
    ember: ['forgepup','furnax','kazrith'], grove: ['cindervale','cindervale','heartwood'],
    bastion: ['gatelin','wardstone','aegisaur'], lumen: ['prismane','prismew','prismane'],
    veil: ['lunessa','hollow','lunessa'], tide: ['bulo','hollow','bulo'],
  };
  const kes = {
    ember: ['Mine is faster. Listen!', 'Two taps on the lantern. A little voice answers with a third.'],
    grove: ['I brought a friend from the forge.', 'One tap. A reply already! “You’re meant to wait for TWO!”'],
    bastion: ['Loser carries the lantern up the stairs.', 'A third knock comes from outside. My friend is listening …'],
    lumen: ['Keep us company for a game?', 'Two taps. Nothing. Not even a twitch.'],
    veil: ['I’ll hold the light. You take the bridges.', 'I can see you through the mist.'],
    tide: ['One last race. Then we go together.', 'I’ll carry the lantern. This time we walk together.'],
  };
  const rescue = {
    ombi: 'Ombi nudges the lantern with a warm nose. Rillik’s wet footprints come running back.',
    mossum: 'Mossum steadies the lantern with a root. One tiny spark jumps from Ombi.',
    rillik: 'Rillik draws the mist aside. The lantern shakes with Murkit’s purr.',
  };
  const route = {
    ember: ['Kazrith stands guard. A coal reaches the forge by the open bridges.', 'A coal rolls out of Kazrith’s card. The forge catches.'],
    grove: ['Cindervale still guards the tree. The letter reaches the little door by another path.', 'A wing slips out of the card. It carries the letter to the little door.'],
    bastion: ['Aegisaur holds the gate. The messengers make it round to the hinges.', 'Aegisaur answers from the card. A tiny latch clicks free.'],
    lumen: ['Prismane hasn’t moved. The light finds a way round to the little tail.', 'A stripe of red slips out of the card and touches a little tail.'],
    veil: ['Lunessa stays by the pool. Your light reaches her from the other bridges.', 'A drop falls from Lunessa’s card. The pool ripples.'],
    tide: ['Bulo rides the wave. The open bridges carry the message to the village.', 'The message touches Bulo’s card. A shore unfolds.'],
  };
  const titles = { ember: 'One warm breath', grove: 'The hundred and first door', bastion: 'A willing gate', lumen: 'The first stripe', veil: 'One more circle', tide: 'A place to land' };
  const page = (cast, text, effect = '', action = '', speaker = '') => ({cast, text, effect, action, speaker});
  function healing(realm, place) {
    const savedRoute = C.progress().routes?.[realm];
    // Older saves only know that the player won. Never invent how the Warden fell.
    const arrivalLine = savedRoute ? route[realm][savedRoute === 'bridges' ? 0 : 1]
      : 'The bridges are safe. ' + cards[C.wardens[realm]].name + ' hears a familiar sound.';
    const arrival = page([C.wardens[realm]], arrivalLine, realm === 'ember' ? 'coal' : savedRoute === 'bridges' ? 'cross' : 'memory', realm === 'ember' ? 'Touch the coal' : '');
    return [arrival, ...{
      ember: [
        page([hero(),'kazrith'], cards[hero()].name + ' touches the coal. Kazrith takes one great breath. The smoke lifts the sky.', 'smoke'),
        page(['furnax','forgepup'], 'Furnax crosses at last. The pup drops the hammer at his feet.', 'hammer'),
        page(['forgepup'], '“Good dog.”', 'home', '', 'Furnax'),
      ],
      grove: [
        page(['cindervale','fernwick'], 'Cindervale saves the last pinch of glowing dust for the smallest neighbour.', 'leaf', 'Knock on the door'),
        page(['fernwick','cindervale'], '“Home,” whispers a voice inside. “Home,” says Cindervale. “HOME!” sing a hundred doors.', 'home'),
        page(['oldbough',hero()], 'Oldbough bends down. One more door, just by his shoulder. “I saved this one for you.”', 'door'),
      ],
      bastion: [
        page(['aegisaur'], 'The Great Gate closes. For the first time in years, the snow stays outside.', 'gate', 'Knock on the gate'),
        page(['aegisaur','gatelin'], 'Two little knocks. A third from inside. The gate opens just wide enough for a friend.', 'knock'),
        page(['aegisaur'], '“This time, I chose.”', 'home', '', 'Aegisaur'),
      ],
      lumen: [
        page(['prismew','prismane'], 'The kitten rubs its tail against the grey mane. A single hair turns red.', 'stripe'),
        page(['prismane','prismew'], 'Stripes, spots, every colour at once! The crystals sing as the two race past.', 'rainbow'),
        page(['kes',friend()], '“Still nothing. The mist took the sound of us. Will you come?”', 'silence', '', 'Kes'),
      ],
      veil: [
        page(['lunessa',hero()], 'Lunessa points to you. “One.” Then Kes. “Two.” Your little friends. “Three. Four!”', 'count'),
        page(['lunessa','mirrow'], 'A ring of moonlight stays empty. “I missed someone.”', 'empty', '', 'Lunessa'),
      ],
      tide: [
        ...(place ? [] : [page(['bulo'], 'Which place shall Bulo remember? Pick a sign for the village.', 'choose')]),
        page(['bulo'], '“I remember this place.” A stone, a branch, a house. A sign above the door.', 'sign', '', 'Bulo'),
        page(['harbrook','leviarch'], 'Up goes the green lantern. Wood creaks. A great bell rings across the water.', 'bell'),
        page(['kes',friend()], 'Six boats answer. Kes stays on the shore with her lantern.', 'boats'),
      ],
    }[realm]];
  }
  function finale() {
    return [
      page(['kes'], '“Wait. There’s one more.”', 'boats', '', 'Kes'),
      page(['hollow'], 'Once, travellers sheltered in a seventh realm. The last guest left. Everyone forgot the road. Even the realm forgot its name.', 'empty'),
      page(['hollow'], '“I stole a song, a colour, a name. I wanted someone to come looking. I tore your world apart.”', 'mist', '', 'The Hollow'),
      page(['kes','hollow'], 'A hand reaches for the lantern. Kes pulls it back. “You took my friend’s voice. Ask.”', 'guard'),
      page(['hollow'], '“May I?”', 'silence', '', 'The Hollow'),
      page(['heartwood'], 'The hand opens. Heartwood’s missing year. “I took this. I’m sorry.”', 'ring'),
      page(['lunessa'], 'A path runs round the ring. Lunessa reads the old name. “Haven. Seven.”', 'haven'),
      page([hero()], '“I left a way to knock.” Your card grows warm. Let your first friend answer.', 'first', 'Touch ' + cards[hero()].name + '’s card'),
      page([hero(),friend()], 'Two knocks. A third comes back. The last little boat lights up.', 'seven'),
      page(['kes',friend()], 'A tiny cheer comes half a beat early. Kes laughs. “Still too fast.”', 'early', 'Back to Kalyra'),
    ];
  }
  function pages(step, outcome, place) {
    if (step.ending) return finale();
    const r = step.realm;
    if (step.kind === 'warden') return healing(r, place);
    if (step.kind === 'story') {
      const fx = { ember:['chimney','hammer'], grove:['letter','letter','missing'], bastion:['knock','ajar','ajar'],
        lumen:['silence','stripe'], veil:['count','empty','empty'], tide:['tide','mist'] };
      return step.lines.map((line,i) => {
        const id = traces[r][i];
        const speaker = id === 'hollow' ? 'The Hollow' : i === 2 && ['grove','bastion','lumen','veil'].includes(r) ? cards[id].name : '';
        return page([id],line,fx[r][i] || 'memory','',speaker);
      });
    }
    if (step.kind === 'rival') {
      const pair = ['kes',friend()];
      if (r === 'veil') return [
        page(['kes',friend()], '“I’ll hold the light. Can you remember our knock?”', 'call', 'Tap the lantern', 'Kes'),
        page([hero(),friend()], rescue[hero()], 'answer'),
        page(pair, 'One tap and an answer. “Too early! Oh, I missed that.”', 'early', '', 'Kes'),
      ];
      if (r === 'lumen') return [
        page(pair, kes[r][1], 'silence'),
        page(pair, outcome === -1 ? '“We won, and it didn’t cheer. It always cheers.”' : '“It always cheers. Even when we lose.”', 'silence', '', 'Kes'),
      ];
      if (r === 'bastion') return [page(pair,kes[r][1],'knock','', 'Kes'),page(['gatelin','kes'],'A brass button falls from Kes’s coat. Gatelin hears it roll down the steps.', 'button')];
      if (r === 'grove') return [page(['kes','forgepup'],'“Look who came with me!” A worn letter sticks out of Kes’s bag.','letter','', 'Kes'),page(pair,kes[r][1],'early')];
      if (r === 'ember') return [page(pair,kes[r][1],'knock'), page(['forgepup',friend()],'The pup hears the call too. One paw lifts … then settles beside the hammer.', 'hammer')];
      return [page(pair,kes[r][1],'bell','','Kes')];
    }
    const [before, after, first, last] = trail[r][step.index];
    return [page([before], first), page([after], last, 'home')];
  }


  const src = id => id === 'kes' ? 'voices/kes.webp' : cards[id === 'friend' ? friend() : id].art;
  function actor(id) {
    if (id === 'hollow') return '<span class="ch-void" role="img" aria-label="The Hollow"></span>';
    return `<img alt="${id === 'kes' ? 'Kes' : cards[id === 'friend' ? friend() : id].name}" src="assets/${src(id)}">`;
  }
  const glyphs = {
    ember: 'M6 38h36L31 28V12H17v16z M22 22q10-6 2-12t2-8M12 38v6h24v-6',
    grove: 'M10 44V21a14 14 0 0 1 28 0v23z M17 44V22a7 7 0 0 1 14 0v22M26 32h1M24 13v-3',
    bastion: 'M5 43V7h5v5h5V7h4v11h10V7h4v5h5V7h5v36H5M16 43V30a8 8 0 0 1 16 0v13M24 22v21',
    lumen: 'M24 3l11 15-11 25-11-25zM13 18h22M24 3v40M7 25l-4-7M41 25l4-7M36 33l6 4M12 33l-6 4',
    veil: 'M37 27a16 16 0 1 1-19-22a14 14 0 0 0 19 22ZM32 3l2 7 6 2-6 2-2 7-2-7-6-2 6-2zM9 41q15 4 30 0',
    tide: 'M3 30h42l-9 10H12z M24 30V5L9 25h15M28 10l10 15H28zM10 45h28',
    light: 'M10 17l14-8 14 8zM13 17l3 21h16l3-21M13 40h22M24 9a4 4 0 1 1 .1 0M24 21l3 7-3 6-3-6z',
    letter: 'M3 11h42v27H3zM3 11l21 17 21-17M3 38l14-15M45 38 31 23M19 11V8l5-4 5 4v3',
    coal: 'M24 4 38 14 43 30 33 42H14L5 31 8 15ZM8 15l12 6 18-7M20 21l3 13 10 8M23 34 5 31M23 34l20-4',
    hammer: 'M7 15l10-10 15 15-10 10ZM20 24 7 40l3 3 15-16M25 14l8-6 8 7-10 7M24 42h19',
    leaf: 'M7 42 32 17M13 36Q5 12 41 6Q40 43 13 36M22 27l1-10M22 27h10',
    bell: 'M6 34Q12 30 12 20a12 12 0 0 1 24 0Q36 30 42 34zM18 37q6 12 12 0M24 4v4M3 25v-8M45 25v-8',
    button: 'M5 24a19 19 0 1 1 38 0 19 19 0 1 1-38 0M11 24a13 13 0 1 1 26 0 13 13 0 1 1-26 0M20 20l8 8M28 20l-8 8',
  };
  const crest = name => `<svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.3"><path d="${glyphs[name] || glyphs.light}"/></svg>`;
  function motif(fx, r, place) {
    if (['ajar','gate'].includes(fx)) return `<span class="ch-gates" aria-hidden="true"><i></i><i></i></span>`;
    if (fx === 'coal') return `<span class="ch-seal">${crest('coal')}</span>`;
    if (['smoke','chimney'].includes(fx)) return `<span class="ch-seal ch-fire">${crest('ember')}<i></i><i></i><i></i></span>`;
    if (fx === 'door') return `<span class="ch-seal ch-door">${crest('grove')}<img src="assets/${src(hero())}" alt="${cards[hero()].name}’s mark"></span>`;
    if (fx === 'seven' || fx === 'boats') return `<div class="ch-boats" role="img" aria-label="${fx === 'seven' ? 'All seven boats lit' : 'Six boats lit, one dark'}">${crest('tide').repeat(7)}</div>`;
    if (['ring','haven','missing','count','empty'].includes(fx)) return `<div class="ch-rings">${fx === 'haven' ? 'Haven' : ''}</div>`;
    if (fx === 'sign') return `<div class="ch-sign">${crest(place || 'tide')} ${sign(place)}</div>`;
    if (['call','early','knock','silence','answer'].includes(fx)) return `<div class="ch-pulse"><i></i><i></i><i></i></div>`;
    if (fx === 'first') return '';
    const symbol = ({door:'grove',gate:'bastion',smoke:'ember',stripe:'lumen',rainbow:'lumen',guard:'light',home:r})[fx] || (glyphs[fx] ? fx : r);
    return `<span class="ch-seal">${crest(symbol)}</span>`;
  }
  const label = s => s.ending ? 'The Seventh Realm' : s.kind === 'warden' ? titles[s.realm] : s.kind === 'rival' ? ['Two taps','Too fast','A third knock','No answer','Through the mist','Side by side'][C.order.indexOf(s.realm)] : s.name;
  let active;
  function dialog() {
    const d = document.createElement('dialog');
    d.className = 'chronicle';
    d.setAttribute('aria-labelledby','chronicle-title');
    document.body.append(d);
    active = d;
    return d;
  }
  function dispose(d) {
    d.close(); d.remove(); active = null;
  }
  function show(step, done, { replay = false, outcome = 1, souvenir = false, playlist, returnLabel = 'Chapters' } = {}) {
    if (active) return;
    const d = dialog(), r = step.realm;
    let place = remembered();
    const slides = playlist || (souvenir ? [page(['bulo'],'Which place shall Bulo remember?','choose')]
      : pages(step,outcome,place ?? (replay && step.realm === 'tide' ? 'harbour' : undefined)));
    let at = !replay && step.ending ? Math.min(slides.length-1, Math.max(0, C.progress().finalePage | 0)) : 0;
    // Ordinary shots can play like a short film. Every choice and the final picture wait for the player.
    let timed = !matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.connection?.saveData;
    let cinema;
    function schedule() {
      const current = slides[at];
      cinema?.schedule(timed && !current.action && current.effect !== 'choose' && at < slides.length-1);
    }
    const ending = (skipped = false) => {
      cinema?.close();
      if (!d.isConnected) return;
      dispose(d);
      if (!replay && !souvenir && outcome === 1 && !step.ending && step.kind !== 'story') C.finishScene(step);
      if (step.ending && !replay) done({ skipped });
      else done();
    };
    const next = () => {
      if (slides[at].effect === 'choose') return;
      if (at + 1 === slides.length) { ending(); return; }
      at++;
      render();
    };
    function skip() {
      if (replay || souvenir) { ending(); return; }
      // Never silently pick a souvenir. A skipped finale can be watched in the book.
      const choice = slides.findIndex(s => s.effect === 'choose');
      if (choice >= at && !place) { at = choice; render(); return; }
      ending(true);
    }
    function render() {
      const current = slides[at], fx = current.effect;
      const prepared = cinema?.close(current);
      const preface = step.ending && !at && place ? `Bulo’s sign reads “${sign(place)}”.` : '';
      const restored = current.restored ?? (step.kind === 'warden' && at > 0);
      const scene = step.ending ? (at < 2 ? 'story/lantern-boats' : 'story/ending') :
        restored && r !== 'veil' ? skyline(r) : 'story/' + r;
      const choice = fx === 'choose', back = at > 0 && slides[at-1].effect !== 'choose';
      const endingAction = step.ending && !replay && at === slides.length-1 && A.homeArrival;
      const action = endingAction ? AnimythLocale.t('homeFollow') :
        replay && at === slides.length-1 ? returnLabel : current.action || (at < slides.length-1 ? 'Next' : 'Continue');
      if (step.ending && !replay) C.bookmark(at);
      d.dataset.effect = fx;
      d.dataset.realm = r;
      const auto = A.chapterCinema && !choice && !current.action && at < slides.length-1;
      d.style.setProperty('--ch-colour',factions[r].color);
      d.style.setProperty('--ch-art', `url("assets/${scene}.webp")`);
      d.innerHTML = `<div class="ch-shell">
        <header><span>${replay ? 'Story' : step.ending ? 'Kalyra' : factions[r].name} · ${at+1} / ${slides.length}</span>
          ${auto ? `<button type="button" class="ch-quiet" data-timed aria-label="Advance automatically" aria-pressed="${timed}">Auto</button>` : ''}
          <button type="button" class="ch-quiet" data-skip ${choice && !replay && !souvenir ? 'hidden' : ''}>${replay || souvenir ? returnLabel : 'Skip'}</button></header>
        <div class="ch-stage">
        ${choice ? `<div class="ch-choices">${C.order.slice(0,5).map(id => `<button type="button" data-place="${id}" style="--local:url(assets/${skyline(id)}.webp)">${crest(id)}<span>${sign(id)}</span></button>`).join('')}</div>`
          : `<div class="ch-cast">${fx === 'first' ? `<button class="ch-first" type="button" data-next aria-label="${action}">${A.cardFace(hero(),{alive:false})}</button>` : current.cast.map(actor).join('')}</div>
          ${['call','gate','coal','leaf'].includes(fx) ? `<button type="button" data-next class="ch-token" aria-label="${action}">${fx === 'call' ? crest('light') : motif(fx,r,place)}</button>` : `<div class="ch-token">${motif(fx,r,place)}</div>`}`}
        </div>
        <section aria-live="polite" aria-atomic="true">
          <h2 id="chronicle-title">${current.speaker || current.heading || label(step)}</h2>
          <p>${preface ? preface + ' ' : ''}${current.text}</p>
        </section>
        <footer>${back ? '<button type="button" data-before class="ch-quiet" aria-label="Previous page">‹</button>' : ''}
          ${choice ? '' : `<button type="button" class="ch-go" data-next>${['gate','call'].includes(fx) ? crest(fx === 'gate' ? 'bastion' : 'light') : ''}${action}</button>`}
        </footer>
      </div>`;
      if (!d.open) d.showModal();
      d.querySelector('[data-place], .ch-go')?.focus({preventScroll:true});
      d.scrollTop = 0;
      cinema = A.chapterCinema?.mount(d, current, preface, next, slides[at+1], prepared);
      if (!cinema) A.soundscape?.storyCue?.(fx);
      schedule();
    }
    d.addEventListener('cancel',e => { e.preventDefault(); skip(); });
    d.addEventListener('keydown',e => {
      e.stopPropagation();
      if (e.repeat && ['Enter',' ','ArrowRight','ArrowLeft'].includes(e.key)) { e.preventDefault(); return; }
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') d.querySelector('[data-before]')?.click();
    });
    d.addEventListener('click',e => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.hasAttribute('data-next')) next();
      else if (b.hasAttribute('data-before')) { timed = false; at--; render(); }
      else if (b.hasAttribute('data-timed')) {
        timed = !timed; b.setAttribute('aria-pressed',String(timed)); schedule();
      }
      else if (b.hasAttribute('data-skip')) skip();
      else if (b.dataset.place) {
        place = b.dataset.place;
        if (!replay) C.choosePlace(place);
        if (souvenir) { ending(); return; }
        at++; render();
      }
    });
    render();
  }

  // A film unlocks with its last stop. Replays never go through the campaign's
  // win, bookmark or choice handlers. Keep the open shelf and its scroll position.
  const films = {
    ember:['One Warm Breath','2:24'], grove:['The Hundred and First Door','2:28'],
    bastion:['A Willing Gate','2:26'], lumen:['The First Stripe','2:26'],
    veil:['Through the Mist','2:35'], tide:['A Place to Land','2:33'],
    haven:['The Seventh Light','2:37'],
  };
  function filmButton(id) {
    const [title,time] = films[id];
    return `<button type="button" class="ch-feature" data-chapter-film="${id}" aria-haspopup="dialog">
      <img alt="" loading="lazy" src="assets/film/chapters/${id}-tile.jpg?v=seven2">
      <span><small>${AnimythLocale.t('storyWatch')} · ${time}</small>${title}</span>
      <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true"><circle cx="16" cy="16" r="15" stroke="currentColor" fill="none"/><path fill="currentColor" d="M12 9L23 16L12 23Z"/></svg>
    </button>`;
  }
  function finalePoster() {
    const [title,time] = films.haven, {t} = AnimythLocale;
    return `<section class="ch-finale" aria-labelledby="ch-finale-title">
      <h3 id="ch-finale-title"><small>${t('storyFinale',{time})}</small>${title}</h3>
      <div>
        <button type="button" class="ch-go" data-chapter-film="haven" aria-haspopup="dialog" aria-describedby="ch-finale-title">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 3L21 12L6 21Z" fill="currentColor"/></svg>${t('storyWatch')}
        </button>
        <button type="button" data-scene="ending" aria-label="${t('storyReplay')} · ${label({ending:true})}" aria-haspopup="dialog">${t('storyReplay')}</button>
      </div>
    </section>`;
  }
  function watchFilm(button) {
    const id = button.dataset.chapterFilm;
    if (!id || document.querySelector('.ch-player[open]')) return;
    // Recheck the current save on replay. The Way Home has its own cuts,
    // independent of which companion opened the first six realms.
    const home = id.startsWith('home-') && A.homeChapters?.films().find(f=>f.id===id);
    if (!home && (!Object.hasOwn(films,id) || !(id==='haven' ? C.ended() : C.healed(id)))) return;
    const [title,time] = home ? [home.title,home.time] : films[id];
    const chapter = home ? 'The Way Home' : id==='haven' ? 'Finale' : factions[id].name;
    const back = button.closest('.home-map') ? 'Back to The Way Home' : 'Back to story';
    const pal = hero();
    const cut = ['ember','veil','haven'].includes(id) && pal!=='ombi' ? id+'-'+pal : id;
    const source = suffix => 'assets/film/chapters/'+cut+suffix+(home?'?v=home1':'?v=seven2');
    const media = path => A.portal?.movie?.(path) ?? path;
    const cinema = document.createElement('dialog');
    cinema.className = home ? 'chronicle ch-player home-player' : 'chronicle ch-player';
    cinema.setAttribute('aria-labelledby','ch-film-title');
    cinema.innerHTML = `<header><button type="button" class="ch-quiet" aria-label="${back}" data-leave autofocus>
        <svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2"/></svg></button>
      <h2 id="ch-film-title"><small>${chapter}${time?' · '+time:''}</small>${title}</h2>
      <button type="button" class="ch-quiet" data-cc aria-label="English subtitles" aria-pressed="false">CC</button></header>
      <video playsinline controls preload="none" aria-labelledby="ch-film-title">
        <track kind="subtitles" srclang="en" label="English" src="${source('.vtt')}">
      </video><div role="status" hidden><span></span> <button type="button" class="ch-quiet" data-retry>Try again</button></div>`;
    const video = cinema.querySelector('video');
    if (home) video.poster = media(source('.jpg'));
    const status = cinema.querySelector('[role=status]');
    let small = matchMedia('(max-width:760px)').matches || !!navigator.connection?.saveData;
    let timer, attempt=0, retryAt=0;
    const stopTimer = () => clearTimeout(timer);
    const hide = () => { if (document.hidden) video.pause(); };
    function leave() {
      if (!cinema.isConnected) return;
      ++attempt;
      stopTimer();
      document.removeEventListener('visibilitychange',hide);
      video.pause();
      video.removeAttribute('src');
      video.load();
      cinema.close();
      cinema.remove();
      A.soundscape?.hush?.(false,'chapter-film');
      if (home) A.world?.film?.(false);
      button.focus({preventScroll:true});
    }
    function failed() {
      if (!cinema.open || !status.hidden) return;
      retryAt = Math.max(retryAt, video.currentTime || 0);
      stopTimer();
      if (!small) { small = true; play(); return; }
      video.pause();
      status.querySelector('span').textContent = home ? 'The film couldn’t load. You can continue The Way Home without it.' :
        'The film couldn’t load. You can still read the scenes in Story.';
      status.hidden = false;
    }
    function waiting() {
      stopTimer();
      timer = setTimeout(()=>{ if (!document.hidden && video.readyState < 3) failed(); },16000);
    }
    function play() {
      const current = ++attempt;
      status.hidden = true;
      video.src = media(source(small ? '-sm.mp4' : '.mp4'));
      waiting();
      video.play().catch(e=>{
        if (current!==attempt || e.name==='AbortError') return;
        // A browser can require a second gesture on the native controls.
        if (e.name==='NotAllowedError') stopTimer();
        else failed();
      });
    }
    cinema.querySelector('[data-leave]').onclick = leave;
    cinema.querySelector('[data-retry]').onclick = play;
    cinema.oncancel = e=>{ e.preventDefault(); leave(); };
    cinema.onkeydown = e=>e.stopPropagation();
    video.onloadedmetadata = () => {
      if (retryAt && retryAt<video.duration) video.currentTime = retryAt;
      retryAt = 0;
    };
    video.onerror = failed;
    video.onwaiting = video.onplay = waiting;
    video.onplaying = () => { stopTimer(); status.hidden = true; };
    video.onpause = () => { if (!video.error) stopTimer(); };
    video.onended = stopTimer;
    video.onvolumechange = () => {
      if (A.portal?.muted && !video.muted) video.muted = true;
      else if (!A.portal?.muted) video.dataset.quiet = video.muted ? '1' : '0';
    };
    document.addEventListener('visibilitychange',hide);
    document.body.append(cinema);
    cinema.showModal();
    if (home) A.world?.film?.(true);
    A.soundscape?.hush?.(true,'chapter-film');
    video.muted = A.soundscape?.on?.() === false || !!A.portal?.muted;
    const cc = cinema.querySelector('[data-cc]');
    const captions = video.textTracks[0];
    const sync = () => cc.setAttribute('aria-pressed',String(captions.mode==='showing'));
    if (captions) {
      if (video.muted) captions.mode = 'showing';
      video.textTracks.addEventListener('change',sync);
      cc.onclick = () => {
        captions.mode = captions.mode==='showing' ? 'disabled' : 'showing';
        sync();
      };
      sync();
    } else cc.hidden = true;
    play();
  }

  function library(focus = '') {
    if (active) return;
    const d = dialog(), saved = C.progress();
    d.classList.add('ch-book');
    const {t} = AnimythLocale;
    const sections = C.order.filter(id => saved[id] > 0);
    const expanded = focus.split('-')[0] || sections.at(-1);
    const harbour = A.tide?.haven?.() ?? '', activities = A.echo?.shelf?.() ?? '';
    const portraits = {ember:'forgepup',grove:'oldbough',bastion:'aegisaur',lumen:'prismew',veil:'lunessa',tide:'bulo'};
    const road = A.homeChapters?.shelf() ?? '';
    const haven = harbour || activities || road ? `<section class="ch-activities" aria-labelledby="ch-haven-title">
      <h3 id="ch-haven-title">${crest('light')}${t('storyHaven')}</h3>
      ${road}${harbour}${activities}
    </section>` : '';
    const chapters = `<section class="ch-chapters" aria-labelledby="ch-chapters-title">
      <h3 id="ch-chapters-title">${t('storyChapters')}</h3>
      ${!sections.some(id=>C.healed(id)) ? `<p>${t(sections.length?'storyUnlock':'storyFirst')}</p>` : ''}
      ${sections.map(id => `<details ${id === expanded ? 'open' : ''} style="--local:url(assets/${C.healed(id) ? skyline(id) : 'story/' + id}.webp)">
        <summary>${crest(id)}<span>${factions[id].name}</span><small>${saved[id]} / 7</small></summary>
        ${C.healed(id) ? filmButton(id) : ''}
        <button type="button" class="ch-watch" data-watch-realm="${id}">
          <img alt="" loading="lazy" src="assets/thumbs/${portraits[id]}.webp">
          <span><small>${C.healed(id) ? t('storyReplay') : 'Watch so far'}</small>${titles[id]}</span>
          <svg aria-hidden="true" viewBox="0 0 32 32"><path d="M11 7L25 16L11 25Z" fill="currentColor"/></svg>
        </button>
        ${C.healed(id) ? `<p>${landmark(id)}</p>` : ''}
        ${id === 'tide' && C.healed(id) && !remembered() ? '<button type="button" data-sign>Choose a sign for Bulo</button>' : ''}
        ${C.healed(id) && id === 'grove' ? `<p>Heartwood · ${C.ended() ? 'The ring is back. Oldbough was just a twig the year they met.' : 'The missing year was the year Heartwood first met Oldbough.'}</p>` : ''}
        ${saved.ended && id === 'ember' ? '<p>Scoriax can finish the story at last. “The spark crossed the world and lit the way home.”</p>' : ''}
        ${C.paths[id].slice(0,saved[id]).map((s,i) => `<button type="button" data-scene="${id}-${i}"><small>${i+1}</small> ${label({...s,realm:id})}</button>`).join('')}
      </details>`).join('')}
    </section>`;
    d.innerHTML = `<header class="ch-companion"><img alt="" src="assets/thumbs/${hero()}.webp">
      <h2 id="chronicle-title"><small>${t('storyTitle')}</small>${t('storyJourney',{name:cards[hero()].name})}</h2>
      <button class="ch-quiet" type="button" data-close aria-label="${t('storyClose')}">
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg>
      </button></header>
      <div class="ch-shelf">${saved.ended ? `<div class="ch-highlights">${finalePoster()}${haven}</div>${chapters}` : chapters+haven}</div>`;
    d.addEventListener('cancel',e => { e.preventDefault(); dispose(d); });
    d.addEventListener('keydown',e => e.stopPropagation());
    d.addEventListener('click',e => {
      if (e.target.closest('[data-close]')) { dispose(d); return; }
      if (e.target.closest('[data-home-film]')) { A.homeArrival.replay(); return; }
      if (e.target.closest('[data-way-home]')) {
        dispose(d);
        if (saved.ended && A.homeArrival) A.homeArrival.continue(true);
        else A.homeChapters.open();
        return;
      }
      if (e.target.closest('[data-sign]')) {
        // A pre-Chronicle save may have finished Tide without choosing a sign.
        dispose(d);
        show(chapter('tide',6), () => library('tide-6'), { souvenir:true });
        return;
      }
      const movie = e.target.closest('[data-chapter-film]');
      if (movie) { watchFilm(movie); return; }
      const realm = e.target.closest('[data-watch-realm]')?.dataset.watchRealm;
      if (realm) {
        // Only include unlocked memories. Keep the chosen route and the sign,
        // and never clear a step, grant a reward or write a campaign bookmark.
        const playlist = C.paths[realm].slice(0,saved[realm]).flatMap((_,i) => {
          const stop = chapter(realm,i);
          return pages(stop,1,remembered() || 'harbour').map((beat,j)=>({
            ...beat,heading:label(stop),restored:stop.kind==='warden' && j>0,
          }));
        });
        if (!playlist.length) return;
        dispose(d);
        show(chapter(realm,0), () => library(realm+'-watch'), {replay:true,playlist});
        return;
      }
      const key = e.target.closest('[data-scene]')?.dataset.scene;
      if (!key) return;
      const [id,index] = key.split('-');
      dispose(d);
      show(id === 'ending' ? {realm:'tide',ending:true} : chapter(id,Number(index)), () => library(key), {replay:true});
    });
    d.showModal();
    if (!focus) A.funnel?.count?.('story');
    if (focus.endsWith('-watch')) d.querySelector(`[data-watch-realm="${focus.split('-')[0]}"]`)?.focus();
    else [...d.querySelectorAll('[data-scene]')].find(b => b.dataset.scene === focus)?.focus();
  }
  function resume(done) {
    const s = C.progress().pendingScene;
    if (s && C.order.includes(s.realm) && [3,6].includes(s.index) && C.progress()[s.realm] > s.index) {
      show(chapter(s.realm,s.index),done);
      return true;
    }
    return false;
  }


  // One fixed edge portrait. It never uses the player's hand or blocks a lane target.
  let witness, changed;
  function start(step, state) {
    witness?.remove(); witness = null; changed = false;
    if (!step || step.kind === 'story' || state.lesson) return;
    const r = step.realm, rival = step.kind === 'rival', warden = step.kind === 'warden';
    const id = rival ? friend() : warden ? C.wardens[r] : trail[r][step.index][0];
    witness = document.createElement('aside');
    witness.className = 'ch-witness';
    witness.setAttribute('role','status');
    witness.style.setProperty('--ch-colour',factions[r].color);
    witness.innerHTML = actor(id) + crest(rival ? 'light' : r);
    document.body.append(witness);
    witness.setAttribute('aria-label',rival ? cards[friend()].name + ' at Kes’s lantern' : factions[r].name);
    if (rival && ['veil','lumen'].includes(r)) witness.dataset.mist = 'true';
    if (rival && r === 'veil') witness.style.setProperty('--seen', .23);
    for (const round of state.history) react(step,state,round,true);
    return rival ? kes[r][0] : warden ? null : trail[r][step.index][2];
  }
  function react(step,state,round,restoring = false) {
    if (!witness || !step) return;
    const r = step.realm;
    if (step.kind === 'rival' && r === 'veil') {
      const points = state.sides[0].points;
      witness.style.setProperty('--seen', Math.min(.95,.23 + points*.06));
      if (round.scored[0] && !restoring) {
        witness.dataset.lit = 'true';
        if (!changed) {
          changed = true;
          return {rillik:'A fin! Look, it just moved.', ombi:'A spark in the mist. Ombi can hear us!', murkit:'Was that an ear? Look, it twitched!'}[friend()];
        }
      }
      return;
    }
    if (step.kind === 'warden' && r === 'ember' && round.scored[0] && !restoring) {
      witness.dataset.lit = 'true';
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
        witness.animate([{filter:'brightness(1)'},{filter:'brightness(1.7)'},{filter:'brightness(1)'}],{duration:900});
      if (!changed) { changed=true; return 'A little more air reaches the forge with every point.'; }
    }
    if (changed) return;
    if (step.kind === 'rival') {
      if (!round.events.some(e => e.side === 1 && e.type === 'play')) return;
      changed = true;
      if (['ember','grove'].includes(r)) {
        const fx = r === 'ember' ? 'knock' : 'early';
        witness.dataset.effect = fx;
        witness.insertAdjacentHTML('beforeend', motif(fx,r));
        if (!restoring) A.soundscape.storyCue(fx);
      }
      return r === 'ember' ? 'Tap, tap … a third tap! That’s our hello.' : r === 'grove' ? 'There it is again. Always a beat too soon!' : null;
    }
    const won = state.outcome === 1, awake = round.events.some(e => e.type === 'wake' && e.side === 0);
    const survivor = state.sides[0].board.some(row => row.length);
    if (step.kind === 'warden') {
      const boss = state.sides[1].board.flat().find(u => u.boss);
      if (boss && r === 'grove') witness.innerHTML = actor('cindervale') + crest('leaf');
      if (boss && r === 'tide') witness.style.setProperty('--swell',Math.min(15,4+state.round*2)+'px');
      if (!awake) return;
      changed = true;
      return 'That spark is awake. The realm still needs you.';
    }
    if (!won && !(r === 'grove' ? survivor : r === 'ember' && step.index === 4 ? awake :
        r === 'tide' && step.index >= 4 ? state.sides.some(side => side.board[state.washed]?.length === 2) : round.scored[0] > 0)) return;
    changed = true;
    const [,id,,line] = trail[r][step.index];
    if (r === 'veil' && step.index >= 4) witness.innerHTML = actor(friend()) + crest('light');
    else witness.innerHTML = actor(id) + crest(r === 'grove' ? 'leaf' : r);
    witness.dataset.lit = 'true';
    if (!restoring) A.soundscape.storyCue('leaf');
    return line;
  }
  function memoryButton(step) {
    const current = chapter(step.realm,step.index);
    const [,after] = trail[step.realm][step.index];
    const image = after==='kes' ? src(after) : 'thumbs/'+after+'.webp';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'ch-memory';
    button.style.setProperty('--ch-colour',factions[step.realm].color);
    button.innerHTML = `<img alt="" src="assets/${image}">
      <span><small>Watch scene</small>${label(current)}</span>
      <svg aria-hidden="true" viewBox="0 0 32 32"><path d="M11 7L25 16L11 25Z" fill="currentColor"/></svg>`;
    button.addEventListener('click',()=>show(current,()=>{
      if (button.isConnected) button.focus({preventScroll:true});
    },{replay:true, returnLabel:'Back'}));
    return button;
  }
  function result(step,outcome) {
    witness?.remove(); witness = null;
    if (!step || step.kind === 'story') return '';
    if (step.kind === 'battle') return trail[step.realm][step.index][outcome === 1 ? 3 : 2];
    if (step.kind === 'rival') {
      if (step.realm === 'veil') return outcome === 1 ? 'The little voice is back. You answered together.' : 'Kes: It flinched. It heard you. I’ll keep the light on.';
      return outcome === 1 || ['ember','grove','lumen'].includes(step.realm) ? kes[step.realm][1] : 'Kes keeps the lantern lit for the next race.';
    }
    return outcome === 1 ? landmark(step.realm) : 'The bridges are still here. Your cards are safe.';
  }
  // A personal page is evidence from completed battles. All copy is local,
  // and a title is a purely cosmetic choice. Never serialize rendered text.
  function lifePage(id,kind,row) {
    const {t}=AnimythLocale;
    const [round,lane,realm,other,detail,outing]=row;
    const name=cards[id].name;
    const bridge=A.placeRules[realm]?.lanes?.[lane] ?? (realm==='ember'?AnimythLocale.lanes[lane]:t('lifeLane'+lane));
    const args={name,round,lane:bridge,realm:factions[realm]?.name,other:cards[other]?.name};
    let label=kind;
    if (kind==='duo') {
      const earlier=round<=detail;
      Object.assign(args,{first:earlier?name:args.other,second:earlier?args.other:name,early:Math.min(detail,round),late:Math.max(detail,round)});
      if (round!==detail) label='apart';
    }
    if (kind==='give'||kind==='receive') args.gift=t('lifeGift_'+detail);
    if (!outing && kind==='arrival') label='archive';
    const title=kind==='arrival'?t('lifeName_'+id):t('lifeTitle_'+kind,args);
    const voice=kind==='arrival'?t('lifeLine_'+id):t('lifeVoice_'+kind,args);
    const when=[outing?t('lifeOuting',{n:outing}):'',args.realm,t('lifeRound',{round})].filter(Boolean).join(' · ');
    return {kind,title,voice,when,where:bridge,other,proof:t('lifeProof_'+label,args),outing,realm,row};
  }
  function lifeStory(id,progress=A.collection.read()) {
    const story=progress.books[id]?.life;
    if (!story?.pages.arrival || !Object.hasOwn(progress.cards,id)) return null;
    const pages=Object.entries(story.pages).map(([kind,row])=>lifePage(id,kind,row))
      .sort((a,b)=>a.outing-b.outing);
    const worn=pages.find(page=>page.kind===story.title)??pages[0];
    const latest=story.recent && lifePage(id,...story.recent);
    const {duo,wake,turn,stand}=story.pages;
    const next=Object.keys(factions).find(r=>!story.realms.includes(r));
    const hint=!duo?'Pair':story.visits===1?'Reunion':story.visits===2?'Again':!wake?'Wake':!turn?'Turn':!stand&&!story.pages.last?'Stand':next?'Realm':'';
    const goal=AnimythLocale.t(hint?'lifeTry'+hint:'lifeTogether',{
      name:cards[id].name,other:cards[duo?.[3]]?.name,left:3-story.visits,realm:factions[next]?.name});
    const earned=latest && latest.outing>1 && pages.find(p=>p.kind===latest.kind && p.outing===latest.outing);
    return {pages,worn,latest,earned,goal,realms:story.realms,partner:duo?.[3]};
  }
  function lifeArt(id) {
    const {art,portrait}=cards[id];
    return `<img alt="" src="assets/${art}" style="object-position:${100*(portrait?.x??.5)}% ${100*(portrait?.y??.38)}%">`;
  }
  function lifeLink(id,progress=A.collection.read(),{damage}={}) {
    const story=lifeStory(id,progress);
    if (!story) return '';
    const {t}=AnimythLocale, star=Number.isFinite(damage),card=cards[id];
    return `<button type="button" class="life-link${star?' life-star':''}" data-life="${id}" style="--ink-colour:${factions[card.faction].color}">
      ${lifeArt(id)}<span>${star?`<small>${t('recapStar')} · ${t('recapDealt',{damage})}</small>`:''}
      <b>${card.name}</b><em data-life-name>${story.worn.title}</em></span>
      <strong>${t('lifeBook')} ›</strong></button>`;
  }
  function life(initial,afterBattle=false) {
    if (document.querySelector('.life-book[open]')) return;
    let id=initial, story=lifeStory(id);
    if (!story) return;
    const {t}=AnimythLocale;
    const d=document.createElement('dialog'), from=document.activeElement;
    d.className='life-book';
    d.setAttribute('aria-labelledby','life-heading');
    const stack=[];
    function draw(page=story.worn,focus,notice='') {
      const card=cards[id], peer=page.other, stamp=page.realm??card.faction;
      const companion=['duo','reunion','give','receive','cover','sheltered'].includes(page.kind) ? peer : story.partner;
      const pal=companion && lifeStory(companion);
      const n=story.pages.indexOf(page), multiple=story.pages.length>1;
      const active=page.kind===story.worn.kind;
      d.style.setProperty('--ink-colour',factions[card.faction].color);
      d.innerHTML=`<header>
        ${stack.length?`<button data-life-back>‹ ${t('lifeBack',{name:cards[stack.at(-1).id].name})}</button>`:`<span>${crest(card.faction)} ${t('lifeBook')}</span>`}
        <button type="button" data-life-close aria-label="${t('lifeClose')}">${A.ui.icon('close')}</button>
      </header>
      <div class="life-paper"><figure class="life-portrait">
        ${lifeArt(id)}
        <figcaption><h2 id="life-heading">${card.name}</h2><p>“${page.voice}”</p></figcaption>
        ${peer?`<div class="life-medallion">${lifeArt(peer)}<b>${cards[peer].name}</b></div>`:''}
      </figure>
      <section>
        <div class="life-turn">
          <button type="button" data-life-page="-1" aria-label="${t('lifePrev')}" ${multiple?'':'hidden'}>‹</button>
          <div aria-live="polite" aria-atomic="true"><small>${t('lifeTitle')}${multiple?' · '+(n+1)+' / '+story.pages.length:''}</small>
            <h3>${page.title}</h3></div>
          <button type="button" data-life-page="1" aria-label="${t('lifeNext')}" ${multiple?'':'hidden'}>›</button>
        </div>
        <div class="life-evidence"><small>${crest(stamp)}${page.when}</small>
          <p>${page.proof}</p></div>
        <button type="button" class="life-wear" data-life-wear aria-pressed="${active}" ${active?'disabled':''}>
          ${A.ui.icon(active?'check':'spark')}${t(active?'lifeWearing':'lifeWear')}</button>
        <div role="status">${notice}</div>
        ${pal?`<button type="button" class="life-visit" data-life-visit="${companion}">${lifeArt(companion)}<span>${t('lifeVisit',{other:cards[companion].name})}<em>${pal.worn.title}</em></span>›</button>`:''}
        ${story.earned && story.earned.outing>page.outing
          ?`<button type="button" class="life-latest" data-life-earned><b>${t('lifeLatest')} · ${story.earned.title} ›</b>${story.earned.proof}</button>`
          :story.latest && story.latest.outing>page.outing?`<p class="life-latest"><b>${t('lifeLatest')} · ${story.latest.when}</b> ${story.latest.proof}</p>`:''}
        <div class="life-worlds"><small>${t('lifeRealms')}</small><ul>${Object.keys(factions).map(r=>{
          const visited=story.realms.includes(r);
          return `<li style="--realm:${factions[r].color}" class="${visited?'visited':''}">${crest(r)}${factions[r].name}<span class="sr-only"> ${t(visited?'lifeSeen':'lifeUnseen')}</span></li>`;
        }).join('')}</ul></div>
        <p class="life-goal">${story.goal}</p>
        <footer><button type="button" data-keepsake="${id}">${A.ui.icon('heart')}${t('lifeMemories')}</button>
          <button type="button" data-life-picture>${A.ui.icon('camera')}${t('lifeDownload')}</button></footer>
      </section></div>`;
      d.querySelector('.life-paper').scrollTop=0;
      if(focus)d.querySelector(focus)?.focus({preventScroll:true});
      d.dataset.page=page.kind;
    }
    function turn(by) {
      const n=story.pages.findIndex(p=>p.kind===d.dataset.page);
      const next=story.pages[(n+by+story.pages.length)%story.pages.length];
      draw(next,'[data-life-page="'+by+'"]');
    }
    function back() {
      const last=stack.pop();
      if(!last){d.close();return;}
      id=last.id;
      story=lifeStory(id);
      if(!story){d.close();return;}
      draw(story.pages.find(p=>p.kind===last.kind),'[data-life-visit]');
    }
    d.addEventListener('keydown',e=>{
      e.stopPropagation();
      if (e.key==='ArrowRight'||e.key==='ArrowLeft') {e.preventDefault();turn(e.key==='ArrowRight'?1:-1);}
    });
    d.addEventListener('cancel',e=>{e.preventDefault();back();});
    d.addEventListener('click',e=>{
      const hit=e.target.closest('button');
      if(!hit)return;
      const data=hit.dataset;
      if ('lifeClose' in data) d.close();
      else if ('lifeBack' in data) back();
      else if ('lifePage' in data) turn(Number(data.lifePage));
      else if ('lifeEarned' in data) draw(story.earned,'[data-life-page="1"]');
      else if ('lifePicture' in data) void A.book.savePicture(id);
      else if ('lifeVisit' in data) {
        const target=data.lifeVisit, other=lifeStory(target);
        if (!other)return;
        if(stack.at(-1)?.id===target) return back();
        stack.push({id,kind:d.dataset.page});
        if(stack.length>12)stack.shift();
        // Prefer a complementary page from the other legend on this bridge.
        const reply={cover:'sheltered',sheltered:'cover',give:'receive',receive:'give',duo:'duo',reunion:'reunion'}[d.dataset.page];
        const fromPage=story.pages.find(p=>p.kind===d.dataset.page);
        const shared=other.pages.find(p=>p.kind===reply && p.other===id && p.realm===fromPage.realm && p.where===fromPage.where);
        id=target;story=other;draw(shared??story.worn,'[data-life-back]');
      } else if ('lifeWear' in data) {
        const page=story.pages.find(p=>p.kind===d.dataset.page);
        if(!page || !A.collection.wearTitle(id,page.kind,page.row)) {
          d.querySelector('[role=status]').textContent=t('lifeChanged');return;
        }
        story=lifeStory(id);
        for(const target of document.querySelectorAll('[data-life="'+id+'"] [data-life-name]'))target.textContent=story.worn.title;
        draw(story.worn,'[data-life-page="1"]',t(A.collection.persistent?'lifeSaved':'lifeNoSave'));
      }
    });
    d.addEventListener('close',()=>{d.remove();if(from?.isConnected)from.focus({preventScroll:true});},{once:true});
    document.body.append(d);
    draw(afterBattle && story.earned ? story.earned : story.worn);
    d.showModal();
  }
  A.chronicle = { show, library, watchFilm, resume, start, react, result, memoryButton, landmark, crest, life, lifeStory, lifeLink };
})();
