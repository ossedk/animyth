// Release controls shared by the standalone and portal builds. The first
// journey is a product feature. There are no cohorts, receipts or retries.
(() => {
  const A = Animyth;
  const local = ['127.0.0.1', 'localhost', '[::1]'].includes(location.hostname);
  const query = new URLSearchParams(location.search);
  const preview = local && query.get('trial');
  const phase = ['A', 'B', 'AB', 'all', 'control'].includes(preview) ? preview : null;
  const disabled = new Set(local ? (query.get('disable') || '').split(',') : []);
  const portal = !!A.portal?.active;
  const allow = { A:true, B:true, tactics:true, tide:true, replay:true, challenges:true };
  const pilots = { tactics:false, tide:true, replay:true };
  let firstJourney = false;

  function enabled(feature) {
    if (!Object.hasOwn(allow, feature) || !allow[feature] || disabled.has(feature)) return false;
    if (feature === 'A' || feature === 'B') {
      if (phase) return phase === 'all' || phase === 'AB' || phase === feature;
      return firstJourney;
    }
    if (feature === 'tactics') return phase === 'all' || pilots.tactics;
    if (feature === 'challenges') return phase !== 'control' && !portal;
    return phase !== 'control' && (local || pilots[feature]);
  }

  // Decide only how to display the starter choice and award the first pack.
  // Resume the same sequence if the player closed the game after choosing a
  // companion. Collection.recordMatch and finishFirstGift own reward state.
  addEventListener('animyth:boot', () => {
    if (local || A.portal?.party || ['try','fullIntro','place','warden'].some(k => query.has(k))) return;
    if (!portal && (['wave-1','wave-2'].includes(query.get('challenge')) || query.get('fromCrossing') === '1')) return;
    const profile = A.collection.read();
    if (profile.matches || profile.firstGift) return;
    firstJourney = profile.firstJourney === 'reserved' || (!profile.firstJourney && !profile.starterOpened &&
      !A.ui?.pending?.() && !A.awakener?.get?.() && !A.intro?.seen?.());
  }, { once:true });

  // Old screens may still call these hooks while a release rolls out. Neither
  // opening a screen nor completing a turn queues or transmits a report.
  function noop() {}
  A.experiments = {
    enabled, ready:Promise.resolve(), exclude() { firstJourney = false; },
    start:noop, mark:noop, action:noop, result:noop, flush:noop,
  };
})();
