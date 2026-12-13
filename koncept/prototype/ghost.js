// The ghost hand: in the first rounds it shows the move instead of describing it. It drags the lit card to the
// lit lane, then taps Play, and stops the moment the player does it themselves. It never blocks a tap.
(() => {
  const hand = document.createElement('div');
  hand.className = 'ghost-hand'; hand.hidden = true; hand.setAttribute('aria-hidden', 'true');
  hand.innerHTML = `<svg viewBox="0 0 48 56"><path d="M19 3c2.8 0 5 2.2 5 5v15.5l1.800-.4c2.400-.5 4.700 1 5.300 3.300l.2 1 1.600-.3c2.400-.4 4.600 1.100 5.200 3.400l.2.900 1-.1c2.700-.2 5 1.900 5 4.600V42c0 7.200-5.800 13-13 13h-6.500c-4 0-7.800-1.900-10.200-5.100L3.900 35.700c-1.500-2-1.200-4.800.6-6.500 1.900-1.700 4.800-1.600 6.600.2L14 32.300V8c0-2.800 2.200-5 5-5z" fill="#fff7e2" stroke="#3a2a12" stroke-width="2.4" stroke-linejoin="round"/></svg><i></i>`;
  document.body.append(hand);
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const centre = element => { const box = element.getBoundingClientRect(); return [box.left + box.width / 2, box.top + box.height * .55]; };
  let playing = null, key = '';
  function stop() { playing?.cancel(); playing = null; hand.hidden = true; key = ''; }
  function show() {
    const coach = document.getElementById('roundCoach');
    if (!coach || coach.hidden || still.matches || document.body.hasAttribute('data-dragging-card') ||
        document.querySelector('dialog[open]') || document.body.classList.contains('world-open')) { stop(); return; }
    const targets = [...document.querySelectorAll('[data-coach-target]')].filter(element => element.getClientRects().length);
    if (!targets.length) { stop(); return; }
    const first = targets[0], kind = first.id === 'commit' ? 'tap' : first.closest('#hand') ? 'drag' : 'tap';
    // From a card, the hand travels to the lane it should land on: the bridge in the middle when it is open.
    const lanes = [...document.querySelectorAll('#lanes [data-action="lane"]')].filter(element => element.getClientRects().length);
    const lane = lanes.find(element => element.dataset.lane === '1' && !element.disabled) ?? lanes.find(element => !element.disabled) ?? lanes[0];
    // Before a card is picked the lane targets are not drawn yet, so aim at the bridge's name plate.
    const plate = [...document.querySelectorAll('[data-anchor^="lane-1"]'), ...document.querySelectorAll('[data-anchor^="lane-"]')].find(element => element.getClientRects().length);
    const aim = lane ? centre(lane) : plate ? (([x, y]) => [x, y - 46])(centre(plate)) : [innerWidth / 2, innerHeight * .42];
    // Point at the lower edge of the + so the fingertip leaves the ally's name readable.
    const mark = first.querySelector('.rear-slot .placement-mark');
    const from = centre(mark ?? first);
    if (mark) from[1] += 9;
    const to = kind === 'drag' ? aim : from;
    const next = `${kind}:${Math.round(from[0])},${Math.round(from[1])}:${Math.round(to[0])},${Math.round(to[1])}`;
    if (next === key) return;
    key = next; playing?.cancel(); hand.hidden = false;
    const at = ([x, y], scale = 1) => `translate(${x - 14}px, ${y - 4}px) scale(${scale})`;
    playing = kind === 'drag'
      ? hand.animate([
        { transform: at(from, 1.1), opacity: 0, offset: 0 }, { transform: at(from, 1.1), opacity: 1, offset: .12 },
        { transform: at(from, .88), opacity: 1, offset: .24 }, { transform: at(to, .88), opacity: 1, offset: .7, easing: 'cubic-bezier(.3,0,.2,1)' },
        { transform: at(to, 1.08), opacity: 1, offset: .82 }, { transform: at(to, 1.08), opacity: 0, offset: 1 },
      ], { duration: 2400, iterations: Infinity })
      : hand.animate([
        { transform: at(from, 1.15), opacity: 0, offset: 0 }, { transform: at(from, 1.15), opacity: 1, offset: .2 },
        { transform: at(from, .86), opacity: 1, offset: .42 }, { transform: at(from, 1.1), opacity: 1, offset: .64 },
        { transform: at(from, 1.1), opacity: 0, offset: 1 },
      ], { duration: 1500, iterations: Infinity });
    hand.dataset.kind = kind;
  }
  setInterval(show, 350);
  addEventListener('resize', () => { key = ''; });
  Animyth.ghost = { stop };
})();
