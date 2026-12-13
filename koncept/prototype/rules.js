// "How to play": six steps, one picture each. The picture carries the idea, three chips carry the facts a child
// needs, and the complete wording of the rule stays one tap away for anyone who wants every detail.
(() => {
  const Animyth = globalThis.Animyth ??= {};
  const $ = id => document.getElementById(id);
  const dialog = $('rulesDialog');
  if (!dialog) return;
  const { factions, rarities } = Animyth;
  const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  const ring = ['ember', 'grove', 'bastion', 'lumen', 'veil', 'tide'];

  const steps = [
    { key: 'play', icon: 'stack', tab: 'Play cards', title: 'Play cards into lanes',
      text: 'Pick a card from your hand, then tap a glowing space on a bridge. You can also drag it there.',
      chips: [['bolt', 'Every card costs energy'], ['shield', 'The first card stands in front'], ['replay', 'Tap a planned card to take it back']],
      ribbon: () => `<strong>Energy grows each round</strong><div class="rules-row">${[2, 3, 4, 5, 6, 7].map((energy, round) =>
        `<span class="rules-coin"><b>${energy}</b><small>Round ${round + 1}</small></span>`).join('')}</div>`,
      fine: 'rule1' },
    { key: 'awaken', icon: 'awaken', tab: 'Awaken', title: 'Awaken a legend',
      text: 'A card holds a memory. Tap Awaken on the board to make it stronger for this battle. Win the Warden battle to heal its realm.',
      chips: [['sword', '+2 Power'], ['heart', '+2 Health'], ['check', 'Once each round']],
      ribbon: () => `<strong>Awakenings in a battle</strong><div class="rules-row"><span class="rules-coin wake">${icon('awaken')}</span><span class="rules-coin wake">${icon('awaken')}</span>
        <small class="rules-same">The same for both sides</small></div>`,
      fine: 'rule2' },
    { key: 'fight', icon: 'sword', tab: 'Fight', title: 'Play the round',
      text: 'Both sides show their cards. Watch the two front legends strike. Both hits count, even if one legend falls first.',
      chips: [['spark', 'An element that beats another hits +1 harder'], ['moon', 'At 0 Health a legend goes back to sleep']],
      ribbon: () => `<strong>Each element beats the next</strong><div class="rules-row ring">${ring.map(id =>
        `<span class="rules-element" style="--faction:${factions[id].color}">${icon(factions[id].mark)}<small>${factions[id].name}</small></span>`).join(icon('arrow'))}${icon('arrow')}<span class="rules-element again" style="--faction:${factions.ember.color}">${icon(factions.ember.mark)}<small>${factions.ember.name}</small></span></div>`,
      fine: 'rule3' },
    { key: 'score', icon: 'crown', tab: 'Score', title: 'Win the lanes',
      text: 'Points are given at the end of every round, after the fight. Each lane is counted on its own: the side with more Power still standing there takes that lane’s points. Most points after the last round wins.',
      chips: [['sword', 'First the fight, then the count'], ['crown', 'More Power left in a lane takes its points'], ['check', 'Points you score are kept'], ['close', 'A tied lane gives nothing'], ['globe', 'Every lane has its own trait']],
      ribbon: () => `<strong>A lane is worth more later</strong><div class="rules-row">${[['1–2', 1], ['3–4', 2], ['5–6', 3]].map(([rounds, worth]) =>
        `<span class="rules-worth"><b>${worth}</b><small>${worth === 1 ? 'point' : 'points'} · rounds ${rounds}</small></span>`).join('')}</div>`,
      fine: 'rule4' },
    { key: 'collect', icon: 'pack', tab: 'Collect', title: 'Collect legends',
      text: 'Your first battle and every win earn a pack of five cards. The best card comes last.',
      chips: [['check', 'Packs are never sold'], ['plus', 'A loss gives 1 of the 3 marks for a pack'], ['spark', 'A shiny card is not a stronger card']],
      ribbon: () => `<strong>Four rarities</strong><div class="rules-row">${Object.keys(rarities).map(key =>
        `<span class="rules-rarity" style="--rarity:${rarities[key].color}"><i></i><small>${rarities[key].name}</small></span>`).join('')}</div>`,
      fine: 'packRules' },
    { key:'bond', icon:'heart', tab:'Bond', title:'Remember a battle',
      text:'Play a legend, then open its Memories in Legends. Pick a mark and wear the matching brooch on your Awakener.',
      chips:[['heart','Losses count too'],['check','Save look keeps your choice'],['shield','Your Power stays the same']],
      ribbon:()=>'<strong>Battle together</strong><div class="rules-row"><small>1 · Mark</small><small>3 · Greeting</small><small>6 · Designs</small><small>10 · Pin</small></div>',
      detail:'Look in Profile → Wardrobe to turn figures with a 3D badge. Tap Card guide below to try matching a mark. At ten battles you can share your mark, greeting, link and realm in PvP. Sharing is off until you choose it.' },
  ];

  const art=step=>step.key==='bond'?'assets/awakener/ready/tan-curly-chestnut-grove-mossum-o-dragonscale.webp':'assets/teach/'+step.key+'.webp';
  let at = 0;
  const tabs = $('rulesTabs'), body = $('rulesBody'), dots = $('rulesDots'), next = $('rulesNext');
  tabs.innerHTML = steps.map((step, index) => `<button type="button" role="tab" id="rulesTab${index}" data-step="${index}"><b>${index + 1}</b>${icon(step.icon)}<span>${step.tab}</span></button>`).join('');
  dots.innerHTML = steps.map(() => '<i></i>').join('');
  // Let the arena load first. Warm the next illustration as each rule opens.
  const upcoming = new Image();

  function show(index, focus = false) {
    at = Math.max(0, Math.min(steps.length - 1, index));
    const step = steps[at], t = globalThis.AnimythLocale?.t ?? (key => key);
    tabs.querySelectorAll('button').forEach((button, i) => { button.setAttribute('aria-selected', String(i === at)); button.tabIndex = i === at ? 0 : -1; button.classList.toggle('done', i < at); });
    dots.querySelectorAll('i').forEach((dot, i) => dot.classList.toggle('on', i === at));
    body.setAttribute('aria-labelledby', `rulesTab${at}`);
    body.dataset.step = step.key;
    body.scrollTop=0;
    body.innerHTML = `
      <figure class="rules-art"><img src="${art(step)}" alt="" width="1280" height="714" decoding="async"></figure>
      <div class="rules-copy">
        <p class="rules-number" aria-hidden="true"><span>Step</span><b>${at + 1}</b></p>
        <h3>${step.title}</h3>
        <p class="rules-text">${step.text}</p>
        <ul class="rules-chips">${step.chips.map(([mark, label]) => `<li>${icon(mark)}<span>${label}</span></li>`).join('')}</ul>
      </div>
      <div class="rules-ribbon">${step.ribbon()}</div>
      <details class="rules-fine"><summary>Every detail of this rule</summary><p>${step.detail??t(step.fine)}</p></details>`;
    if (steps[at + 1]) upcoming.src = art(steps[at + 1]);
    next.textContent = at === steps.length - 1 ? 'Got it' : 'Next';
    tabs.children[at].scrollIntoView({ block: 'nearest', inline: 'center' });
    if (focus) tabs.children[at].focus({ preventScroll: true });
  }

  tabs.addEventListener('click', event => { const tab = event.target.closest('[data-step]'); if (tab) show(Number(tab.dataset.step)); });
  tabs.addEventListener('keydown', event => {
    const move = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (move) { event.preventDefault(); show(at + move, true); }
  });
  next.addEventListener('click', () => { if (at === steps.length - 1) dialog.close(); else show(at + 1); });
  // A sideways swipe on the picture or text turns the page, as a child expects on a phone.
  let from = null;
  body.addEventListener('pointerdown', event => { from = event.pointerType === 'mouse' ? null : [event.clientX, event.clientY]; });
  body.addEventListener('pointerup', event => {
    if (!from) return;
    const dx = event.clientX - from[0], dy = event.clientY - from[1]; from = null;
    if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.6) show(at + (dx < 0 ? 1 : -1));
  });
  new MutationObserver(() => { if (dialog.open) { show(0); dialog.scrollTop = 0; } }).observe(dialog, { attributes: true, attributeFilter: ['open'] });
  if (dialog.open) show(0);
})();
