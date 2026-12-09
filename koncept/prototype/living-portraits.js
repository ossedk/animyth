(() => {
  // Eye centres, half-extents and lid angles are measured on each original illustration.
  // Reference coordinates use a 500 × 300 view, regardless of the delivered image size.
  const eyes = {
    ombi: [[226,130,38,19,.25],[368,138,33,16,-.37]],
    askefroe: [[215,109,38,13,.12],[319,111,29,12,-.20]],
    revling: [[331,125,27,9,.21],[431,131,12,5,-.51]],
    mossum: [[216,114,37,12,.12],[305,113,29,11,-.19]],
    plumm: [[233,105,35,13,.20],[323,114,37,11,-.17]],
    skifer: [[233,146,40,9,.06],[366,134,30,11,-.26]],
    bulo: [[228,130,49,15,.10],[409,132,27,13,-.34]],
    tuffel: [[223,117,43,13,.13],[344,128,40,12,-.17]],
    olumo: [[236,118,31,9,.17],[310,123,24,7,-.19]],
    agerly: [[225,63,29,9,.09],[288,60,24,9,-.15]],
    vexara: [[270,90,25,7,.13],[347,86,24,7,-.19]],
    kazrith: [[207,67,23,8,.13],[322,70,25,8,-.13]],
    rillik: [[227,72,37,11,.17],[326,71,22,10,-.28]],
    brontik: [[243,77,24,15,.16],[295,79,16,14,-.27]],
    glintfin: [[239,81,24,15,.20],[294,80,16,14,-.16]],
    cindervale: [[242,82,24,15,.15],[298,80,17,14,-.26]],
  };
  // Sternum and rib-cage regions are traced inside each figure and never include the backdrop.
  // Position, radii, expansion, upward lift and cycle duration in the same 500 × 300 reference.
  const chests = {
    ombi:       [252,190,67,37,8.0,4.2,3.8],
    askefroe:   [252,157,83,27,6.6,3.1,3.4],
    revling:    [243,147,84,38,7.5,2.9,3.4],
    mossum:     [225,185,69,34,7.8,4.0,4.3],
    plumm:      [231,152,69,26,6.2,3.2,3.6],
    skifer:     [246,167,95,24,4.1,2.7,5.1],
    bulo:       [258,164,119,23,7.1,2.8,4.7],
    tuffel:     [258,168,81,31,5.3,3.3,4.9],
    olumo:      [266,151,64,28,5.9,3.2,3.9],
    agerly:     [247,124,62,47,5.8,3.0,4.4],
    vexara:     [266,128,63,38,6.2,3.0,4.7],
    kazrith:    [258,135,81,47,9.0,3.6,4.3],
    rillik:     [229,124,75,31,7.1,3.7,4.0],
    brontik:    [259,140,69,34,7.2,4.2,3.9],
    glintfin:   [267,129,55,36,6.6,4.2,3.7],
    cindervale: [264,160,63,42,7.5,4.0,4.2],
  };
  const rooms = [...document.querySelectorAll('#archiveDialog, #packDialog')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = value => Math.max(0, Math.min(1, value));
  const ease = value => value * value * (3 - 2 * value);
  let frame = 0;
  let portrait;
  let previousTime = 0;

  function surface(width, height) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    return canvas;
  }

  function buildEye(source, [x, y, rx, ry, tilt]) {
    const sx = source.width / 500;
    const sy = source.height / 300;
    const left = Math.max(0, Math.floor((x - rx - 1) * sx));
    const top = Math.max(0, Math.floor((y - ry * 1.65 - Math.abs(tilt) * rx - 1) * sy));
    const width = Math.min(source.width - left, Math.ceil((rx * 2 + 3) * sx));
    const height = Math.min(source.height - top, Math.ceil((ry * 3.3 + Math.abs(tilt) * rx * 2 + 3) * sy));
    const patch = source.getContext('2d').getImageData(left, top, width, height);
    const eyelids = surface(width, height);
    const context = eyelids.getContext('2d');
    const pixels = context.createImageData(width, height);
    const columns = Array.from({ length:width }, (_, col) => {
      const along = (left + col + .5 - x * sx) / (rx * sx);
      return {
        axis:(y + tilt * along * rx) * sy - top,
        radius:Math.sqrt(Math.max(0, 1 - along * along)) * ry * sy,
      };
    });

    return (destination, amount) => {
      const upperLid = -1 + amount * 1.34;
      const lowerLid = 1 - amount * .635;
      const edge = 1.6;
      for (let col = 0; col < width; col++) {
        const { axis, radius } = columns[col];
        if (radius < .55) continue;
        const start = Math.max(0, Math.floor(axis - radius * edge));
        const end = Math.min(height - 1, Math.ceil(axis + radius * edge));
        for (let row = start; row <= end; row++) {
          const y = (row - axis) / radius;
          if (Math.abs(y) >= edge) continue;
          let sample;
          if (y < upperLid) sample = -edge + (y + edge) * (edge - 1) / (upperLid + edge);
          else if (y > lowerLid) sample = 1 + (y - lowerLid) * (edge - 1) / (edge - lowerLid);
          else sample = -1 + 2 * (y - upperLid) / (lowerLid - upperLid);
          const readRow = Math.max(0, Math.min(height - 1, Math.round(axis + sample * radius)));
          const from = (readRow * width + col) * 4;
          const to = (row * width + col) * 4;
          // As the lids meet, the crease softens any remaining iris highlight.
          const crease = 1 - clamp((amount - .86) * 7) * .52 * Math.exp(-((y - .344) ** 2) * 45);
          for (let channel = 0; channel < 3; channel++) pixels.data[to + channel] = patch.data[from + channel] * crease;
          pixels.data[to + 3] = 255 * clamp(radius * (edge - Math.abs(y))) * clamp(radius * .7);
        }
      }
      context.putImageData(pixels, 0, 0);
      destination.drawImage(eyelids, left, top);
    };
  }

  function chestMotion(source, [x, y, rx, ry, spread, lift, period]) {
    const sx = source.width / 500;
    const sy = source.height / 300;
    const rxPixels = rx * sx;
    const ryPixels = ry * sy;
    const left = Math.floor((x - rx) * sx);
    const top = Math.floor((y - ry) * sy);
    const width = Math.ceil(2 * rxPixels) + 1;
    const height = Math.ceil(2 * ryPixels) + 1;
    const pixels = source.getContext('2d').getImageData(left, top, width, height).data;
    const sheet = surface(width, height);
    const context = sheet.getContext('2d');
    const overlay = context.createImageData(width, height);
    const slots = [];
    for (let row = 1; row < height - 1; row++) {
      for (let col = 1; col < width - 1; col++) {
        const u = (col - rxPixels) / rxPixels;
        const v = (row - ryPixels) / ryPixels;
        const interior = 1 - u * u - v * v;
        if (interior <= 0) continue;
        const weight = interior * interior;
        slots.push(col, row, u * spread * 1.65 * sx * weight, (v * lift * 1.18 - lift * .67) * sy * weight);
      }
    }
    const field = new Float32Array(slots);

    return (destination, seconds, waking) => {
      const phase = ((seconds + period * .14) % period) / period;
      const inhale = phase < .39 ? ease(phase / .39) : 1 - ease(clamp((phase - .39) / .56));
      const amount = inhale + waking * .30;
      for (let slot = 0; slot < field.length; slot += 4) {
        const col = field[slot];
        const row = field[slot + 1];
        const sampleX = col - field[slot + 2] * amount;
        const sampleY = row - field[slot + 3] * amount;
        const ix = Math.floor(sampleX);
        const iy = Math.floor(sampleY);
        const a = sampleX - ix;
        const b = sampleY - iy;
        const near = (iy * width + ix) * 4;
        const below = near + width * 4;
        const offset = (row * width + col) * 4;
        for (let channel = 0; channel < 3; channel++) {
          const upper = pixels[near + channel] * (1 - a) + pixels[near + 4 + channel] * a;
          const lower = pixels[below + channel] * (1 - a) + pixels[below + 4 + channel] * a;
          overlay.data[offset + channel] = upper * (1 - b) + lower * b;
        }
        overlay.data[offset + 3] = 255;
      }
      context.putImageData(overlay, 0, 0);
      destination.drawImage(sheet, left, top);
    };
  }

  function mount(artwork, image, started) {
    const id = artwork.dataset.living;
    const width = Math.min(620, image.naturalWidth);
    const height = Math.round(width * image.naturalHeight / image.naturalWidth);
    const canvas = surface(width, height);
    const plate = surface(width, height);
    const plateContext = plate.getContext('2d', { willReadFrequently:true });
    const output = canvas.getContext('2d');
    plateContext.drawImage(image, 0, 0, width, height);
    const lids = eyes[id].map(eye => buildEye(plate, eye));
    const breathe = chestMotion(plate, chests[id]);
    canvas.className = 'living-face';
    canvas.setAttribute('aria-hidden', 'true');
    const firstBlink = .92 + (id.charCodeAt(0) % 6) * .09;
    const period = 4.1 + (id.charCodeAt(1) % 7) * .23;

    const paint = now => {
      const seconds = Math.max(0, (now - started) / 1000);
      const blinkTime = (seconds - firstBlink) % period;
      const idleBlink = blinkTime > 0 && blinkTime < .24
        ? ease(clamp(blinkTime / .086)) * ease(clamp((.24 - blinkTime) / .12)) : 0;
      const awakening = now - Number(artwork.dataset.wakeAt);
      const wakeBlink = awakening >= 0 && awakening < 470
        ? ease(clamp(awakening / 75)) * ease(clamp((470 - awakening) / 340)) : 0;
      const blink = Math.max(idleBlink, wakeBlink);
      output.drawImage(plate, 0, 0);
      breathe(output, seconds, wakeBlink);
      if (blink > 0) for (const lid of lids) lid(output, blink);
    };
    paint(started);
    artwork.append(canvas);
    return { artwork, paint, canvas };
  }

  function tick(now) {
    if (!portrait) return;
    if (now - previousTime >= 31) {
      portrait.paint(now);
      previousTime = now;
    }
    frame = requestAnimationFrame(tick);
  }

  function update() {
    const room = rooms.findLast(dialog => dialog.open);
    const artwork = reduced.matches || document.hidden ? null : room?.querySelector('[data-living]');
    if (portrait?.artwork === artwork) return;
    cancelAnimationFrame(frame);
    portrait?.canvas.remove();
    portrait = null;
    if (!artwork || !eyes[artwork.dataset.living]) return;
    const image = artwork.querySelector('img');
    if (!image.complete) {
      image.addEventListener('load', update, { once:true });
      return;
    }
    if (!image.naturalWidth) return;
    try {
      portrait = mount(artwork, image, performance.now());
      frame = requestAnimationFrame(tick);
    } catch {
      // The original illustration remains present if canvas is unavailable.
    }
  }

  const observer = new MutationObserver(update);
  for (const room of rooms) {
    observer.observe(room, { attributes:true, attributeFilter:['open'], childList:true, subtree:true });
  }
  reduced.addEventListener('change', update);
  document.addEventListener('visibilitychange', update);
})();
