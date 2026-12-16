// Use the adopted result, not the turn counter. A tied sixth round can deal
// a fresh hand and any of the next three rounds can be the last one.
export function decidingBridge(round, result) {
  const { outcome } = result;
  if (outcome !== 1 && outcome !== -1) return null;
  const side = outcome === 1 ? 0 : 1, foe = 1 - side;
  const lead = result.sides[side].points - result.sides[foe].points;
  const byPower = lead === 0 && result.overtime;
  const power = lane => lane.totals[side] - lane.totals[foe];
  const margin = byPower ? round.lanes.reduce((sum, lane) => sum + power(lane), 0) : lead;
  if (!(margin > 0)) return null;
  // Only award the decisive shot to a lane whose removal would erase the
  // lead. When several qualify, favour a surviving attacker who landed a KO,
  // then the larger contribution. Lane order breaks ties for both clients.
  let best = null, weight = 0;
  for (const [lane, score] of round.lanes.entries()) {
    if (score.winner !== outcome) continue;
    const contribution = byPower ? power(score) : score.value;
    if (contribution < margin) continue;
    const hit = round.events.find(event => event.type === 'hit' && event.lane === lane);
    const strike = Boolean(hit && hit.fallen[foe] && !hit.fallen[side] && hit.damage[foe] > 0);
    if (!best || (strike && !best.strike) || (strike === best.strike && contribution > weight)) {
      best = { lane, side, strike };
      weight = contribution;
    }
  }
  return best;
}

export function heldAtOne(hit, side) {
  const life = hit.lifeBefore?.[side];
  if (!(life > 1) || hit.fallen[side]) return false;
  const remaining = life - hit.damage[side];
  return remaining === 1 || (remaining < 1 && Boolean(hit.guarded?.[side]));
}
