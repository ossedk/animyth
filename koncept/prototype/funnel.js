// The first-minute funnel and wins per campaign step, kept on this device. Read it with Animyth.funnel.report() in the console.
// What leaves the device is a count and nothing else: the name of a step reached, and whether the game runs on our own site or on
// a portal. No account, no device id, nothing that tells one player from another (tools/rival-server.mjs, count).
(() => {
  const KEY = 'animyth.funnel.v1';
  const steps = ['story_seen', 'companion_picked', 'first_card', 'first_win', 'first_pack', 'second_battle'];
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) ?? {}; } catch { return {}; } };
  const write = value => { try { localStorage.setItem(KEY, JSON.stringify(value)); } catch {} };
  // Steps wait a few seconds and leave together; a page that is closing hands them to the browser to deliver.
  const waiting = [];
  const local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  function flush() {
    if (!waiting.length) return;
    const portal = Boolean(Animyth.portal?.active);
    const door = local ? 'http://127.0.0.1:8766/rival/count' : portal ? 'https://play.animyth.gg/painter/rival/count' : '/painter/rival/count';
    const body = JSON.stringify({ source: portal ? 'portal' : 'site', steps: waiting.splice(0, 12) });
    try { if (!navigator.sendBeacon?.(door, new Blob([body], { type: 'text/plain' }))) fetch(door, { method: 'POST', mode: 'no-cors', keepalive: true, body }).catch(() => {}); } catch {}
  }
  const tell = step => { waiting.push(step); if (waiting.length >= 12) flush(); };
  setInterval(flush, 5000);
  addEventListener('pagehide', flush);
  document.addEventListener('visibilitychange', () => { if (document.hidden) flush(); });
  // One visit a day per device, and whether this device has been here on an earlier day.
  { const saved = read(), today = new Date().toISOString().slice(0, 10);
    if (saved.day !== today) { tell('visit'); if (saved.day) tell('returned'); saved.day = today; write(saved); } }
  // Minutes with the game on screen, counted once each per visit.
  { let seen = 0; const marks = [1, 3, 5, 10, 20, 30];
    setInterval(() => { if (document.hidden) return; seen += 5; while (marks.length && seen >= marks[0] * 60) tell(`minute_${marks.shift()}`); }, 5000); }

  function mark(name, data = {}) {
    const saved = read(), now = Date.now();
    saved.start ??= now;
    saved.steps ??= {};
    saved.battles ??= 0;
    const reach = step => { if (step in saved.steps) return; saved.steps[step] = Math.round((now - saved.start) / 100) / 10; tell(step); };
    if (name === 'battle_end') {
      saved.battles += 1;
      tell(data.outcome === 1 ? 'battle_won' : data.outcome === 0 ? 'battle_draw' : 'battle_lost');
      if (data.outcome === 1) reach('first_win');
      // Wins and tries per campaign step, so a step that stops children cold shows up (Animyth.funnel.steps()).
      if (data.step) {
        saved.campaign ??= {};
        const tally = saved.campaign[data.step] ??= { tries: 0, wins: 0 };
        tally.tries += 1; tally.wins += Number(data.outcome === 1);
      }
    } else if (['battle_loaded','battle_resume','first_commit','battle_start'].includes(name)) {
      tell(name);
      if (name === 'first_commit' && saved.battles >= 1) reach('second_battle');
    }
    else if (name === 'awakener_made') { if (!saved.made) { saved.made = 1; tell('awakener_made'); } }
    else if (steps.includes(name)) reach(name);
    write(saved);
  }
  function report() {
    const saved = read(), rows = steps.map(step => ({ step, reached: step in (saved.steps ?? {}), seconds: saved.steps?.[step] ?? null }));
    console.table?.(rows);
    return { rows, battles: saved.battles ?? 0, pastMinuteOne: rows.filter(row => row.reached && row.seconds <= 60).length };
  }
  function campaign() {
    const rows = Object.entries(read().campaign ?? {}).map(([step, { tries, wins }]) => ({ step, tries, wins, rate: Math.round(wins / tries * 100) + '%' }));
    console.table?.(rows);
    return rows;
  }
  Animyth.funnel = { mark, report, campaign, steps, reset: () => write({}) };
})();
