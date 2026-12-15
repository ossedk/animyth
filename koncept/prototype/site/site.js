// Behaviour for the pages around the game: the bar that darkens on scroll, sections that rise into place,
// and the gallery of legends on the world page.
(() => {
  document.documentElement.classList.remove('no-js');
  // A game portal may link here only if the page does not lead on to a playable copy of the game.
  if (new URLSearchParams(location.search).get('from') === 'portal') document.body.classList.add('portal');

  // The pages sit in their own folder next to the game; pictures come from the game's own asset folder.
  const home = new URL('.',document.currentScript.src), assets = new URL('../assets/',home).href;

  const bar = document.querySelector('.bar');
  const shade = () => bar?.classList.toggle('solid', scrollY > 40);
  addEventListener('scroll', shade, { passive: true }); shade();
  const menu = bar?.querySelector('.menu');
  if (menu) {
    const expanded = () => menu.getAttribute('aria-expanded') === 'true';
    const close = () => menu.setAttribute('aria-expanded', 'false');
    menu.addEventListener('click', () => menu.setAttribute('aria-expanded', String(!expanded())));
    document.addEventListener('click', e => { if (!menu.contains(e.target)) close(); });
    document.addEventListener('focusin', e => { if (!bar.contains(e.target)) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && expanded()) { close(); menu.focus(); } });
  }

  const seen = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) { entry.target.classList.add('seen'); seen.unobserve(entry.target); }
  }, { rootMargin: '0px 0px -8% 0px' });
  const watch = root => root.querySelectorAll('.rise').forEach(item => seen.observe(item));
  watch(document);

  const gallery = document.querySelector('.gallery');
  if (!gallery) return;
  const realms = {
    ember: ['Ember', '#f19665'], tide: ['Tide', '#81cdc5'], grove: ['Grove', '#b0cd83'],
    veil: ['Veil', '#c4a0e3'], bastion: ['Bastion', '#b0cbdf'], lumen: ['Lumen', '#ebd59b'],
  };
  const rarities = { common: ['Common', '#b9b4a8'], rare: ['Rare', '#6fb4ff'], epic: ['Epic', '#c48bff'], legendary: ['Legendary', '#ffc861'] };
  const tabs = document.querySelector('.tabs'), count = document.querySelector('.count'), box = document.querySelector('dialog.close-up');
  let legends = [], chosen = 'ember';

  function show() {
    const list = legends.filter(item => item.realm === chosen);
    gallery.style.setProperty('--hue', realms[chosen][1]);
    gallery.innerHTML = list.map((item, index) => `
      <button type="button" class="legend rise" data-id="${item.id}" style="--i:${Math.min(index, 14)};--hue:${realms[item.realm][1]};--rarity:${rarities[item.rarity][1]}" aria-label="${item.name}, ${rarities[item.rarity][0]} legend of ${realms[item.realm][0]}">
        <img src="${assets}thumbs/${item.id}.webp" alt="" width="420" height="525" loading="lazy" decoding="async">
        <i class="gem" aria-hidden="true"></i><span class="name">${item.name}</span>
      </button>`).join('');
    watch(gallery);
    for (const tab of tabs.children) tab.setAttribute('aria-pressed', String(tab.dataset.realm === chosen));
    count.textContent = `${list.length} legends of ${realms[chosen][0]} · ${legends.length} in all`;
  }

  tabs.innerHTML = Object.entries(realms).map(([id, [name, hue]]) => `<button type="button" data-realm="${id}" style="--hue:${hue}" aria-pressed="false">${name}</button>`).join('');
  tabs.addEventListener('click', event => {
    const tab = event.target.closest('button'); if (!tab) return;
    chosen = tab.dataset.realm; show();
  });

  gallery.addEventListener('click', event => {
    const tile = event.target.closest('.legend'); if (!tile) return;
    const item = legends.find(entry => entry.id === tile.dataset.id), [realm, hue] = realms[item.realm], [rarity, tone] = rarities[item.rarity];
    box.style.setProperty('--hue', hue);
    const picture = box.querySelector('img');
    picture.src = tile.querySelector('img').src;   // the small one at once, the full painting as soon as it is here
    const full = new Image(); full.onload = () => { if (box.open && box.dataset.id === item.id) picture.src = full.src; }; box.dataset.id = item.id; full.src = `${assets}${item.art}`;
    box.querySelector('img').alt = `${item.name}, a legend of ${realm}`;
    box.querySelector('h3').textContent = item.name;
    box.querySelector('.tags').innerHTML = `<span style="color:${hue}">${realm}</span><span style="color:${tone}">${rarity}</span>`;
    const line = box.querySelector('blockquote');
    line.hidden = !item.lore; line.textContent = item.lore ? `“${item.lore}”` : '';
    box.querySelector('.hint').textContent = `${item.name} sleeps inside a card. Win battles to earn packs, and you may be the one to wake it.`;
    box.showModal();
  });
  box.addEventListener('click', event => { if (event.target === box || event.target.closest('.shut')) box.close(); });

  fetch(new URL('legends.json',home)).then(reply => reply.json()).then(list => { legends = list; show(); })
    .catch(() => { count.textContent = 'The legends could not be loaded. Please try again in a moment.'; });
})();
