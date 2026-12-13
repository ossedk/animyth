(() => {
  const hand = document.getElementById('hand');
  const board = document.getElementById('lanes');
  const trails = document.getElementById('placementTrails');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const sideHand = matchMedia('(orientation: landscape) and (max-width: 1024px) and (max-height: 540px)');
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
  // On an upright phone the whole column of a lane, from the score down to the hand, takes a card: a thumb
  // need not find the small mark, and a lane that already holds a creature is as easy to hit as an empty one.
  const columnTarget = (x, y) => {
    if (!document.body.classList.contains('battle-live') || !matchMedia('(max-width:700px), (max-width:1024px) and (max-height:540px)').matches) return null;
    const dock = document.querySelector('.player-panel').getBoundingClientRect();
    if (y < 76 || (x >= dock.left && y >= dock.top)) return null;
    const signs = [0, 1, 2].map(lane => board.querySelector(`.lane-hud[data-anchor="lane-${lane}"]`));
    if (signs.some(sign => !sign || !sign.getClientRects().length)) return null;
    const xs = signs.map(sign => center(sign).x);
    const lane = x < (xs[0] + xs[1]) / 2 ? 0 : x < (xs[1] + xs[2]) / 2 ? 1 : 2;
    return target(lane);
  };
  const targetAt = (x, y) => {
    const hit = document.elementFromPoint(x, y);
    if (hit?.closest('button:not(.placement-target), summary, a, input')) return hit.closest('.placement-target');
    return hit?.closest('.placement-target') ?? columnTarget(x, y);
  };
  const center = element => {
    const { left, top, width, height } = element.getBoundingClientRect();
    return { x:left + width / 2, y:top + height / 2 };
  };

  // Frame-rate independent easing: the share of the remaining distance covered in dt seconds at this rate.
  const ease = (dt, rate) => 1 - Math.exp(-dt * rate);
  let heldFrame = 0;

  // The held card is moved only here, once per frame, however many pointer events arrived in between.
  // Pointer events just record where the pointer is, so the card never steps twice in one frame and never stalls in another.
  function paintHeldCard(now) {
    heldFrame = 0;
    if (!drag?.ghost) return;
    const dt = Math.min(.05, Math.max(0, (now - drag.time) / 1000));
    drag.time = now;
    if (drag.hoverDirty) {
      drag.hoverDirty = false;
      drag.hover(drag.x, drag.y);
    }
    const narrow = window.innerWidth < 750;
    const side = drag.x > window.innerWidth * .78 ? -1 : 1;
    const drift = drag.over ? (narrow ? 31 : Math.min(171,window.innerWidth*.102)) : (narrow ? 10 : 24);
    const fall = drag.over ? (narrow ? 63 : Math.min(282,window.innerHeight*.30)) : (narrow ? 25 : 52);
    // The offset from the pointer glides when a lane is aimed at, so the card swings over instead of snapping.
    drag.offsetX += (drift * side - drag.offsetX) * ease(dt, 13);
    drag.offsetY += (fall - drag.offsetY) * ease(dt, 13);
    const nextX = drag.x + drag.offsetX;
    const nextY = Math.min(window.innerHeight - (narrow ? 43 : 105), drag.y + drag.offsetY);
    // The card itself stays tight to the pointer: close enough to feel held, soft enough to never jitter.
    drag.displayX += (nextX - drag.displayX) * ease(dt, 30);
    drag.displayY += (nextY - drag.displayY) * ease(dt, 30);
    // Lean comes from how fast the hand moves, smoothed, and settles back upright when it stops.
    if (dt > 0) {
      const speed = (drag.x - drag.lastX) / dt;
      drag.speed += (speed - drag.speed) * ease(dt, 11);
    }
    drag.lastX = drag.x;
    drag.tilt = Math.max(-12, Math.min(12, drag.speed * .0065));
    const lean = drag.over ? 10 * side : drag.tilt;
    drag.lean += (lean - drag.lean) * ease(dt, 12);
    drag.scale += (1.04 - drag.scale) * ease(dt, 16);
    drag.pitch += (9 - drag.pitch) * ease(dt, 16);
    const ghost = drag.ghost;
    if (ghost.hasAttribute('data-aimed') !== Boolean(drag.over)) ghost.toggleAttribute('data-aimed', Boolean(drag.over));
    const foil = Math.round((48 + drag.lean * 2.7) * 2) / 2;
    if (foil !== drag.foil) ghost.style.setProperty('--foil-position', (drag.foil = foil) + '%');
    ghost.style.transform = pose({ x:drag.displayX, y:drag.displayY }, drag.scale, drag.lean, drag.pitch);
    heldFrame = requestAnimationFrame(paintHeldCard);
  }

  // A card let go away from any lane glides back into its place in the hand.
  function returnToHand(held) {
    const ghost = held.ghost;
    const home = card(held.id);
    if (!ghost || !home || motion.matches) {
      ghost?.remove();
      return;
    }
    const end = center(home);
    const start = pose({ x:held.displayX, y:held.displayY }, held.scale, held.lean, held.pitch);
    ghost.removeAttribute('data-aimed');
    ghost.animate([
      { transform:start },
      { transform:pose(end, 1, 0, 0) },
    ], { duration:240, easing:'cubic-bezier(.2,.75,.25,1)', fill:'forwards' }).finished
      .catch(() => {}).finally(() => ghost.remove());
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
          const sideways = sideHand.matches;
          const startX = sideways ? left : Math.max(handBounds.left + 5, Math.min(handBounds.right - 5, left + width / 2));
          const startY = sideways ? (top + bottom) / 2 : top + (drag?.lifted ? 15 : 4);
          const highlight = drag?.lifted ? drag.over : board.querySelector('.placement-target:is(:hover,:focus-visible)');
          aim = highlight ? Number(highlight.dataset.lane) : null;
          trails.toggleAttribute('data-aiming', aim !== null);
          for (const [lane, group] of paths.entries()) {
            const button = target(lane);
            // From a side hand, long horizontal trails cut through the other targets.
            // Keep the guided first move and let the inlay show ordinary selections.
            const visible = button && (button.hasAttribute('data-coach-target') ||
              (!sideways && (!Animyth.stage?.mobile || aim === lane)));
            group.toggleAttribute('data-available', Boolean(visible));
            if (!visible) continue;
            const { x, y } = center(button.querySelector('.placement-mark'));
            const narrow = window.innerWidth < 750;
            const endY = y + (narrow ? 11 : 27);
            const dy = startY - endY;
            const spread = startX - x;
            const cross = aim === lane || (aim === null && queued === lane);
            const firstBend = Math.max(12,dy*(cross ? .66 : .36));
            const lastBend = Math.max(12,dy*(cross ? .66 : .85));
            const firstX = cross ? startX-spread*.39 : startX-spread*.12;
            const secondX = x+(cross ? Math.min(44,Math.abs(spread)*.23) : spread*.15);
            // With the hand on the right, stop at the edge instead of drawing across the label.
            const edge = sideways ? button.getBoundingClientRect().right : 0;
            const curve = sideways
              ? [[startX,startY], [startX-40,startY], [edge+48,y], [edge,y]]
              : [[startX,startY],[firstX,startY-firstBend],[secondX,endY+lastBend],[x,endY]];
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

  function takeCard(id, lane, from) {
    if (motion.matches) return;
    if (drag?.ghost && drag.id === id) {
      const ghost = drag.ghost;
      drag.ghost = null;
      cancelAnimationFrame(heldFrame);
      heldFrame = 0;
      return { ghost, start:{ x:drag.displayX, y:drag.displayY }, scale:drag.scale, tilt:drag.lean, pitch:drag.pitch };
    }
    const source = card(id);
    if (!source) return;
    const start = from ? {x:from.left+from.width/2, y:from.top+from.height/2} : center(source);
    return { ghost:flyover(source), start, scale:from ? from.width/Math.max(1,source.offsetWidth) : 1, tilt:-4 };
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
    const { ghost, start, scale, tilt, pitch = 9 } = flight;
    ghost.setAttribute('data-aimed', '');
    ghost.style.transform = pose(start, scale, tilt, pitch);
    const midpoint = {
      x:start.x + (end.x - start.x) * .54,
      y:start.y + (end.y - start.y) * .55 - Math.min(42, Math.abs(end.y - start.y) * .17),
    };
    const arrival = { x:end.x, y:end.y - 5 };
    const animation = ghost.animate([
      { transform:pose(start, scale, tilt, pitch), opacity:1 },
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
      const button = targetAt(x, y);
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
        startX:event.clientX, startY:event.clientY, x:event.clientX, y:event.clientY, lastX:event.clientX,
        displayX:event.clientX, displayY:event.clientY, offsetX:0, offsetY:0,
        speed:0, tilt:0, lean:0, scale:1, pitch:0, foil:null, time:0, hover, hoverDirty:false,
        over:null, lifted:false,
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
        if (!motion.matches) {
          // The held card rises from where it sits in the hand, then eases under the pointer.
          drag.ghost = flyover(drag.source);
          const home = center(drag.source);
          drag.displayX = home.x;
          drag.displayY = home.y;
          drag.offsetX = home.x - event.clientX;
          drag.offsetY = home.y - event.clientY;
          drag.ghost.style.transform = pose(home, 1, 0, 0);
        }
        if (!lift(drag.id)) {
          drag.ghost?.remove();
          drag = null;
          return;
        }
        drag.lifted = true;
        // Capture can fail if the pointer was already released; the document-level listeners still finish the drag.
        try { hand.setPointerCapture(event.pointerId); } catch {}
        document.body.setAttribute('data-dragging-card', '');
        document.body.toggleAttribute('data-lift-glow', Boolean(drag.ghost));
      }
      event.preventDefault();
      drag.x = event.clientX;
      drag.y = event.clientY;
      if (!drag.ghost) hover(drag.x, drag.y);
      else {
        drag.hoverDirty = true;
        if (!heldFrame) {
          drag.time ||= performance.now();
          heldFrame = requestAnimationFrame(paintHeldCard);
        }
      }
    }, { passive:false });

    function abandon() {
      cancelAnimationFrame(heldFrame);
      heldFrame = 0;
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
        cancelAnimationFrame(heldFrame);
        heldFrame = 0;
        if (!canceled) {
          hover(event.clientX, event.clientY);
          if (drag.over) drop(Number(drag.over.dataset.lane));
        }
        drag.over?.removeAttribute('data-over');
        document.body.removeAttribute('data-dragging-card');
        if (drag.ghost) {
          // Missed every lane: the card goes home, and its slot keeps glowing until it is back.
          const held = drag;
          returnToHand(held);
          setTimeout(() => { if (!drag?.lifted) document.body.removeAttribute('data-lift-glow'); }, 240);
        } else document.body.removeAttribute('data-lift-glow');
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
    // With a card chosen, a tap anywhere in a lane's column on a phone places it there.
    document.addEventListener('click', event => {
      if (!hand.querySelector('[aria-pressed="true"]') || event.target.closest('button, [role=button], summary, a, input, details, dialog, nav, header')) return;
      const chosen = columnTarget(event.clientX, event.clientY);
      if (chosen) chosen.click();
    });
  }

  Animyth.placement = { bind, refresh, takeCard, land, aimedLane:() => aim };
})();
