// The first-minute funnel and wins per campaign step, kept on this device only. Nothing is sent anywhere. A portal build can pass these
// same six steps to its own analytics. Read it with Animyth.funnel.report() in the console.
(() => {
  const KEY = 'animyth.funnel.v1';
  const steps = ['story_seen', 'companion_picked', 'first_card', 'first_win', 'first_pack', 'second_battle'];
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) ?? {}; } catch { return {}; } };
  const write = value => { try { localStorage.setItem(KEY, JSON.stringify(value)); } catch {} };
  function mark(name, data = {}) {
    const saved = read(), now = Date.now();
    saved.start ??= now;
    saved.steps ??= {};
    saved.battles ??= 0;
    const reach = step => { saved.steps[step] ??= Math.round((now - saved.start) / 100) / 10; };
    if (name === 'battle_end') {
      saved.battles += 1;
      if (data.outcome === 1) reach('first_win');
      // Wins and tries per campaign step, so a step that stops children cold shows up (Animyth.funnel.steps()).
      if (data.step) {
        saved.campaign ??= {};
        const tally = saved.campaign[data.step] ??= { tries: 0, wins: 0 };
        tally.tries += 1; tally.wins += Number(data.outcome === 1);
      }
    } else if (name === 'battle_start') { if (saved.battles >= 1) reach('second_battle'); }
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
