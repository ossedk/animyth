(() => {
  const hand = document.getElementById('hand');
  const board = document.getElementById('lanes');
  const trails = document.getElementById('placementTrails');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const paths = [0, 1, 2].map(lane => {
    const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    group.dataset.lane = lane;
    group.innerHTML = '<path class="trail-shadow"/><path class="trail-halo"/><path class="trail-dashes"/><path class="trail-light"/><polygon class="trail-tip"/><path class="trail-chevrons"/>';
    trails.append(group);
    return group;
  });
  let active;
  let queued = null;
  let frame = 0;
  let previousTick = -Infinity;
  let drag;
  let suppressClickUntil = 0;
  let aim = null;
  const flights = new Set();

  const card = id => hand.querySelector(`[data-card="${id}"]`);
  const target = lane => board.querySelector(`.placement-target[data-lane="${lane}"]`);
  const center = element => {
    const { left, top, width, height } = element.getBoundingClientRect();
    return { x:left + width / 2, y:top + height / 2 };
  };

  function paintHeldCard() {
    if (!drag?.ghost) return;
    const narrow = window.innerWidth < 750;
    const side = drag.x > window.innerWidth * .78 ? -1 : 1;
    const drift = drag.over ? (narrow ? 31 : Math.min(171,window.innerWidth*.102)) : (narrow ? 10 : 24);
    const fall = drag.over ? (narrow ? 63 : Math.min(282,window.innerHeight*.30)) : (narrow ? 25 : 52);
    const nextX = drag.x + drift * side;
    const nextY = Math.min(window.innerHeight - (narrow ? 43 : 105), drag.y+fall);
    drag.displayX += (nextX - drag.displayX) * .52;
    drag.displayY += (nextY - drag.displayY) * .52;
    const ghost = drag.ghost;
    ghost.toggleAttribute('data-aimed', Boolean(drag.over));
    ghost.style.setProperty('--foil-position', 48+drag.tilt*2.7+'%');
    const lean = drag.over ? 10 * side : drag.tilt;
    ghost.style.transform = pose({ x:drag.displayX, y:drag.displayY }, 1.04, lean);
  }

  function arrowAt(points, at, size) {
    const [start, first, last, end] = points;
    const along = 1-at;
    const coordinate = axis => along**3*start[axis]+3*along**2*at*first[axis]
      +3*along*at**2*last[axis]+at**3*end[axis];
    const derivative = axis => along**2*(first[axis]-start[axis])
      +2*along*at*(last[axis]-first[axis])+at**2*(end[axis]-last[axis]);
    const dx = derivative(0), dy = derivative(1);
    const length = Math.hypot(dx,dy) || 1;
    const x = coordinate(0), y = coordinate(1);
    const forwardX = dx/length*size, forwardY = dy/length*size;
    const backX = x-forwardX, backY = y-forwardY;
    return [
      [x,y], [backX+forwardY*.65,backY-forwardX*.65],
      [x-forwardX*.64,y-forwardY*.64], [backX-forwardY*.65,backY+forwardX*.65],
    ].map(point=>point.map(value=>value.toFixed(1)).join(','));
  }

  function updateTrails(now) {
    if (now - previousTick > 29) {
      previousTick = now;
      const origin = card(active);
      if (origin) {
        const { left, top, width, bottom, right } = origin.getBoundingClientRect();
        const handBounds = hand.getBoundingClientRect();
        const shown = right > handBounds.left && left < handBounds.right && bottom > 0;
        trails.toggleAttribute('data-visible', shown);
        if (shown) {
          const startX = Math.max(handBounds.left + 5, Math.min(handBounds.right - 5, left + width / 2));
          const startY = top + (drag?.lifted ? 15 : 4);
          const highlight = drag?.lifted ? drag.over : board.querySelector('.placement-target:is(:hover,:focus-visible)');
          aim = highlight ? Number(highlight.dataset.lane) : null;
          trails.toggleAttribute('data-aiming', aim !== null);
          for (const [lane, group] of paths.entries()) {
            const button = target(lane);
            group.toggleAttribute('data-available', Boolean(button));
            if (!button) continue;
            const { x, y } = center(button.querySelector('.placement-mark'));
            const narrow = window.innerWidth < 750;
            const endY = y + (narrow ? 11 : 27);
            const dy = startY - endY;
            const spread = startX - x;
            const tipX = x + Math.sign(spread)*Math.min(narrow ? 13 : 43,Math.abs(spread)*.12);
            const cross = aim === lane || (aim === null && queued === lane);
            const firstBend = Math.max(12,dy*(cross ? .66 : .36));
            const lastBend = Math.max(12,dy*(cross ? .66 : .85));
            const firstX = cross ? startX-spread*.39 : startX-spread*.12;
            const secondX = tipX+(cross ? Math.min(44,Math.abs(spread)*.23) : spread*.15);
            const curve = [[startX,startY],[firstX,startY-firstBend],[secondX,endY+lastBend],[tipX,endY]];
            const coordinates = curve.map(([x,y])=>`${x.toFixed(1)} ${y.toFixed(1)}`);
            const d = `M${coordinates[0]} C${coordinates.slice(1).join(',')}`;
            for (const path of group.querySelectorAll('path:not(.trail-chevrons)')) path.setAttribute('d', d);
            group.querySelector('.trail-tip').setAttribute('points',arrowAt(curve,1,narrow ? 8 : 13).join(' '));
            const markers = cross ? [.25,.47,.69,.87].map(p=>`M${arrowAt(curve,p,narrow ? 6 : 9).join('L')}Z`) : [];
            group.querySelector('.trail-chevrons').setAttribute('d',markers.join(''));
            group.toggleAttribute('data-current', queued === lane);
            group.toggleAttribute('data-hover', aim === lane);
          }
        }
      }
    }
    paintHeldCard();
    if (active) frame = requestAnimationFrame(updateTrails);
    else frame = 0;
  }

  function refresh(id, lane) {
    if (active !== id || queued !== lane) for (const flight of flights) flight.cancel();
    active = id;
    queued = lane;
    trails.toggleAttribute('data-queued', lane !== null);
    if (!active) {
      aim = null;
      trails.removeAttribute('data-visible');
      cancelAnimationFrame(frame);
      frame = 0;
    } else if (!frame) {
      previousTick = -Infinity;
      frame = requestAnimationFrame(updateTrails);
    }
  }

  function flyover(source) {
    const width = source.offsetWidth;
    const height = source.offsetHeight;
    const clone = document.createElement('div');
    clone.className = 'mini-card framed kc placement-flyover';
    clone.innerHTML = source.innerHTML + '<span class="flyover-foil"></span>';
    clone.style.setProperty('--faction', source.style.getPropertyValue('--faction'));
    clone.style.setProperty('--rarity', source.style.getPropertyValue('--rarity'));
    clone.dataset.rarity = source.dataset.rarity ?? '';
    clone.dataset.finish = source.dataset.finish ?? '';
    clone.dataset.name = source.querySelector('.mini-top-name')?.textContent ?? '';
    clone.style.width = width + 'px';
    clone.style.height = height + 'px';
    clone.setAttribute('aria-hidden', 'true');
    document.body.append(clone);
    return clone;
  }

  function pose(point, scale = 1, tilt = 0, pitch = 9) {
    return `translate(${point.x}px,${point.y}px) translate(-50%,-50%) perspective(570px) rotateX(${pitch}deg) rotateY(${tilt*.62}deg) rotate(${tilt}deg) scale(${scale})`;
  }

  function takeCard(id) {
    if (motion.matches) return;
    if (drag?.ghost && drag.id === id) {
      const ghost = drag.ghost;
      drag.ghost = null;
      return { ghost, start:{ x:drag.displayX, y:drag.displayY }, scale:1.04, tilt:drag.over ? (drag.x > window.innerWidth*.78 ? -10 : 10) : drag.tilt };
    }
    const source = card(id);
    if (!source) return;
    return { ghost:flyover(source), start:center(source), scale:1, tilt:-4 };
  }

  // A rare card lands with weight: a ring in its rarity colour, and for a legendary a flash and its name.
  function slam(ghost, at) {
    const rarity = ghost.dataset.rarity, showy = ghost.dataset.finish && ghost.dataset.finish !== 'standard';
    if (motion.matches || !(rarity === 'legendary' || rarity === 'epic' || showy)) return;
    const burst = document.createElement('div');
    burst.className = 'card-slam';
    burst.dataset.rarity = rarity;
    burst.setAttribute('aria-hidden', 'true');
    burst.style.cssText = `left:${at.x}px;top:${at.y}px;--rarity:${ghost.style.getPropertyValue('--rarity') || '#ffd27a'}`;
    burst.innerHTML = `<i></i><i></i>${rarity === 'legendary' ? `<b>${ghost.dataset.name}</b>` : ''}`;
    document.body.append(burst);
    if (rarity === 'legendary') { document.body.setAttribute('data-legend-slam', ''); setTimeout(() => document.body.removeAttribute('data-legend-slam'), 520); }
    setTimeout(() => burst.remove(), 1500);
  }

  function land(flight, lane) {
    const index = typeof lane === 'object' ? lane.lane : lane;
    const button = target(index) ?? [...board.querySelectorAll(`[data-planned="${index}"]`)].at(-1);
    if (!button) {
      flight?.ghost.remove();
      return;
    }
    function contact() {
      if (flight) slam(flight.ghost, end);
      if (!button.isConnected) return;
      Animyth.arena?.placeAt(index);
      Animyth.soundscape?.placement('land');
      button.setAttribute('data-landed', '');
      setTimeout(() => button.removeAttribute('data-landed'), 500);
    }
    if (!flight) {
      contact();
      return;
    }
    const end = center(button.querySelector('.placement-mark') ?? button);
    const { ghost, start, scale, tilt } = flight;
    ghost.setAttribute('data-aimed', '');
    ghost.style.transform = pose(start, scale, tilt);
    const midpoint = {
      x:start.x + (end.x - start.x) * .54,
      y:start.y + (end.y - start.y) * .55 - Math.min(42, Math.abs(end.y - start.y) * .17),
    };
    const arrival = { x:end.x, y:end.y - 5 };
    const animation = ghost.animate([
      { transform:pose(start, scale, tilt), opacity:1 },
      { transform:pose(midpoint, .78, (end.x - start.x) * .035), opacity:1, offset:.49 },
      { transform:pose(arrival, .58, 0,44), opacity:1, offset:.83 },
      { transform:pose(arrival, .54, 0,64), opacity:0 },
    ], { duration:370, easing:'cubic-bezier(.27,.12,.24,1)', fill:'forwards' });
    flights.add(animation);
    animation.finished.then(contact, () => {}).finally(() => {
      flights.delete(animation);
      ghost.remove();
    });
  }

  function bind({ canDrag, lift, drop }) {
    function hover(x, y) {
      const button = document.elementFromPoint(x, y)?.closest('.placement-target');
      if (button === drag.over) return;
      drag.over?.removeAttribute('data-over');
      drag.over = button;
      drag.over?.setAttribute('data-over', '');
    }

    hand.addEventListener('dragstart', event => event.preventDefault());
    hand.addEventListener('pointerdown', event => {
      const source = event.target.closest('button[data-action="hand"]');
      if (!source || !event.isPrimary || event.button !== 0 || !canDrag(source.dataset.card)) return;
      // A release the page never saw (outside the window, a lost pointer) must not leave the held card on screen.
      abandon();
      drag = {
        source, id:source.dataset.card, pointer:event.pointerId, touch:event.pointerType === 'touch',
        startX:event.clientX, startY:event.clientY, x:event.clientX, y:event.clientY,
        displayX:event.clientX, displayY:event.clientY, tilt:0, over:null, lifted:false,
      };
    });

    document.addEventListener('pointermove', event => {
      if (drag?.pointer !== event.pointerId) return;
      const dx = event.clientX - drag.startX;
      const dy = event.clientY - drag.startY;
      if (!drag.lifted) {
        if (drag.touch && Math.abs(dx) > 15 && Math.abs(dx) > Math.abs(dy) * 1.15) {
          drag = null;
          return;
        }
        if (drag.touch ? dy > -12 : Math.hypot(dx, dy) < 9) return;
        if (!motion.matches) drag.ghost = flyover(drag.source);
        if (!lift(drag.id)) {
          drag.ghost?.remove();
          drag = null;
          return;
        }
        drag.lifted = true;
        hand.setPointerCapture(event.pointerId);
        document.body.setAttribute('data-dragging-card', '');
        document.body.toggleAttribute('data-lift-glow', Boolean(drag.ghost));
      }
      event.preventDefault();
      drag.tilt = Math.max(-12, Math.min(12, (event.clientX - drag.x) * .39));
      drag.x = event.clientX;
      drag.y = event.clientY;
      hover(drag.x, drag.y);
      paintHeldCard();
    }, { passive:false });

    function abandon() {
      drag?.over?.removeAttribute('data-over');
      drag?.ghost?.remove();
      drag = null;
      document.body.removeAttribute('data-dragging-card');
      document.body.removeAttribute('data-lift-glow');
      if (!flights.size) document.querySelectorAll('.placement-flyover').forEach(stray => stray.remove());
    }
    window.addEventListener('blur', abandon);
    document.addEventListener('visibilitychange', () => { if (document.hidden) abandon(); });

    function release(event, canceled) {
      if (drag?.pointer !== event.pointerId) return;
      if (drag.lifted) {
        suppressClickUntil = performance.now() + 210;
        if (!canceled) {
          hover(event.clientX, event.clientY);
          if (drag.over) drop(Number(drag.over.dataset.lane));
        }
        drag.over?.removeAttribute('data-over');
        drag.ghost?.remove();
        document.body.removeAttribute('data-dragging-card');
        document.body.removeAttribute('data-lift-glow');
      }
      drag = null;
    }

    document.addEventListener('pointerup', event => release(event, false));
    document.addEventListener('pointercancel', event => release(event, true));
    hand.addEventListener('lostpointercapture', event => release(event, true));
    document.addEventListener('pointerdown', () => { suppressClickUntil = 0; }, true);
    document.addEventListener('click', event => {
      if (event.detail === 0 || performance.now() >= suppressClickUntil) return;
      if (!hand.contains(event.target) && !board.contains(event.target)) return;
      suppressClickUntil = 0;
      event.stopImmediatePropagation();
      event.preventDefault();
    }, true);
  }

  Animyth.placement = { bind, refresh, takeCard, land, aimedLane:() => aim };
})();
