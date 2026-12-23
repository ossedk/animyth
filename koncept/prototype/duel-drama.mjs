import { heldAtOne } from './duel-finale.mjs';

// How a duel is told. The rules settle both blows at once and nothing here changes a number, a fall or a score:
// this only decides in which order the two blows are shown, how long each part lasts and where the camera stands.
// All lengths are real seconds. The arena stretches them to its own clock.

const bound = (x,lo,hi) => Math.min(hi,Math.max(lo,x));

// What is at stake sets the tempo. `wind` is the time from the walk to the first blow (a heavy body takes `mass` longer),
// `gap` the time between the two blows, `tail` what follows the last one, `still` the breath before a double fall,
// `kneel` how long a legend stays down on its last heart, and `press` how long two locked fighters lean on each other.
const tempo = {
  small:    { walk:.26, wind:.32, mass:.10, gap:.30, tail:.50, still:.10, kneel:.24, press:.20, part:.10 },
  normal:   { walk:.32, wind:.38, mass:.22, gap:.44, tail:.70, still:.16, kneel:.34, press:.28, part:.18 },
  big:      { walk:.50, wind:.52, mass:.34, gap:.60, tail:.96, still:.30, kneel:.50, press:.46, part:.26 },
  deciding: { walk:.56, wind:.68, mass:.38, gap:.78, tail:1.14, still:.44, kneel:.66, press:.50, part:.32 },
};
export const stakeOrder = ['small','normal','big','deciding'];

// `table` is what the round knows: { taken:[lane changed hands], settled, final }. Without it a duel is judged on its own.
export function stakesOf(hit,rarities,{ decision = null, table = null } = {}) {
  if (decision && decision.lane === hit.lane) return 'deciding';
  if (hit.brief || table?.settled) return 'small';
  const fallen = hit.fallen.some(Boolean);
  const legend = rarities.some((rarity,side) => rarity === 'legendary' && hit.fallen[side]);
  const grand = rarities.every(rarity => rarity === 'legendary');
  if (legend || grand || (table?.taken?.[hit.lane] && fallen)) return 'big';
  // Nobody falls, nobody is close to it and the bridge stays where it was: told quickly.
  return fallen || [0,1].some(side => heldAtOne(hit,side)) || table?.taken?.[hit.lane] ? 'normal' : 'small';
}

// The five courses. The first one that suits the outcome and differs from the duel before it is told.
export const stories = ['overpower','exchange','last','survive','lock'];
export function storyOf(hit,previous = null) {
  const both = hit.damage.every(Boolean), falls = hit.fallen.filter(Boolean).length;
  const fits = [];
  if ([0,1].some(side => heldAtOne(hit,side))) fits.push('survive');
  if (falls === 2) fits.push('last','lock');
  else if (falls === 1) {
    const winner = hit.fallen[0] ? 1 : 0, life = hit.lifeBefore?.[winner] ?? hit.damage[winner]+1;
    const lopsided = hit.damage[winner] <= life*.4 || hit.damage[1-winner] >= hit.damage[winner]*2;
    const even = both && Math.abs(hit.damage[0]-hit.damage[1]) <= 1;
    fits.push(...(lopsided ? ['overpower','exchange'] : even ? ['lock','exchange'] : ['exchange','overpower']));
  } else fits.push('exchange','lock');
  return fits.find(story => story !== previous) ?? fits[0];
}

// Who strikes first. A legend that falls always gets its own blow in before it does, and otherwise the lighter blow
// comes first, so the exchange grows. `lean` (-1 or 1) settles a dead heat.
export function strikeOrder(hit,lean = 1) {
  const active = [0,1].filter(side => hit.damage[1-side] > 0);
  if (active.length < 2) return active;
  const saved = [0,1].filter(side => heldAtOne(hit,side));
  if (hit.fallen[0] !== hit.fallen[1]) return hit.fallen[0] ? [0,1] : [1,0];
  // The one that clings to its last heart takes the blow first, goes down on a knee and answers.
  if (saved.length === 1) return saved[0] === 0 ? [1,0] : [0,1];
  const [dealtByMine,dealtByFoe] = [hit.damage[1],hit.damage[0]];
  if (dealtByMine !== dealtByFoe) return dealtByMine < dealtByFoe ? [0,1] : [1,0];
  return lean > 0 ? [0,1] : [1,0];
}

// The blow of one fighter: how long it gathers, how long the strike itself travels, how long it takes to come back.
export const travelOf = (ranged,mass) => ranged ? .23+.055*mass : .13+.12*mass;

// `greeting` is what the two have between them: 'rival' when they meet again in the same match (a faster walk, a glare, and
// a shorter way to the first blow), 'story' for a pair with a tale of its own, which gets a moment before the fight.
export function composeDuel(hit,fighters,{ story = 'exchange', stakes = 'normal', lean = 1, greeting = null } = {}) {
  const base = tempo[stakes], pace = greeting === 'rival' ? { ...base, walk:base.walk*.74, wind:base.wind*.80, press:base.press*1.3 } : base;
  const greet = greeting === 'rival' ? .30 : greeting === 'story' ? 1.0 : 0;
  const order = strikeOrder(hit,lean);
  const starts = [], beats = [], contacts = [], falls = [];
  const lead = fighters[order[0]] ?? fighters[0];
  const locked = story === 'lock' && order.length > 0;
  let first = pace.walk+greet+pace.wind+pace.mass*lead.mass, lock = null;
  if (locked) {
    // They rush together, press, and break apart into the first blow.
    lock = { at:pace.walk+greet+.16, until:pace.walk+greet+.16+pace.press };
    first = lock.until+.16+Math.max(.10,.4*pace.wind-.12)+travelOf(lead.ranged,lead.mass);
  }
  let gap = Math.max(.24,pace.gap*(story === 'overpower' ? .66 : locked ? .84 : 1));
  const kneeler = story === 'survive' ? [0,1].find(side => heldAtOne(hit,side)) : undefined;
  if (kneeler !== undefined && order[1] === kneeler) gap = pace.kneel+.30;
  let last = first;
  for (const [turn,side] of order.entries()) {
    const { ranged, mass } = fighters[side], travel = travelOf(ranged,mass);
    const contact = turn ? first+gap : first;
    // The second fighter gathers while the first is still drawing back.
    const room = turn ? Math.max(gap-.10,travel+.16) : first-(lock ? lock.until+.10 : pace.walk*.86+greet);
    const windUp = Math.max(.12,Math.min(room-travel,turn ? .46+.2*mass : 9));
    const closes = turn === order.length-1;
    const after = closes ? (hit.fallen[1-side] && !hit.fallen[side] ? .44 : Math.min(.62,pace.tail)) : Math.max(.36,Math.min(.52,gap-.04));
    beats[side] = { windUp, travel, after };
    starts[side] = contact-travel-windUp;
    contacts[side] = contact;
    last = contact;
  }
  let end = last+pace.tail;
  // Both fall: the last blow lands, neither moves, and then they go down one after the other.
  const doomed = order.filter(side => hit.fallen[1-side]).map(side => 1-side);
  if (doomed.length === 2) {
    falls[doomed[0]] = last+pace.still;
    falls[doomed[1]] = last+pace.still+pace.part;
    end = falls[doomed[1]]+Math.max(.56,pace.tail*.72);
  } else for (const side of doomed) falls[side] = contacts[1-side];
  if (!doomed.length) end = last+Math.max(.56,pace.tail*.78);
  let kneel = null;
  if (kneeler !== undefined && contacts[1-kneeler] !== undefined) {
    const at = contacts[1-kneeler]+.05, answers = order[1] === kneeler;
    kneel = { side:kneeler, at, until:answers ? Math.max(at+.2,starts[kneeler]+.04) : at+pace.kneel };
    end = Math.max(end,kneel.until+.34);
  }
  const winner = doomed.length === 1 && !hit.fallen[1-doomed[0]] ? 1-doomed[0] : undefined;
  const cheer = winner === undefined || contacts[winner] === undefined ? null
    : { side:winner, at:contacts[winner]+beats[winner].after+.02, until:end-.02, mood:moodOf(hit,winner) };
  return { story, stakes, order, starts, beats, contacts, falls, lock, kneel, cheer, walk:pace.walk, greet:greet ? { at:pace.walk, until:pace.walk+greet } : null, first, last, length:end };
}

// The one left standing answers for what it cost: proud, relieved, or barely on its feet.
export function moodOf(hit,side) {
  const life = hit.lifeBefore?.[side];
  if (!(life > 0)) return 'triumph';
  const left = Math.max(1,life-hit.damage[side])/life;
  return life > 1 && life-hit.damage[side] <= 1 ? 'spent' : left >= .6 ? 'triumph' : 'relief';
}

// Four places to watch from, by how the leading blow is struck. The same place never serves two duels in a row.
export const shots = ['low','follow','wide','shoulder'];
const shotFor = { ram:'low', slam:'low', roll:'low', dive:'follow', pounce:'follow', cast:'wide', volley:'wide', breath:'wide', erupt:'wide' };
export function shotOf(kind,previous = null,turn = 0) {
  const own = shotFor[kind] ?? 'shoulder';
  if (own !== previous) return own;
  const others = shots.filter(shot => shot !== previous);
  return others[Math.abs(turn)%others.length];
}

// The order the camera visits the bridges in. Small duels first, the one that settles the match always last.
export function runningOrder(hits,weigh) {
  return hits.map((hit,index) => ({ hit, index, weight:stakeOrder.indexOf(weigh(hit)) }))
    .sort((a,b) => a.weight-b.weight || a.index-b.index).map(item => item.hit);
}

// What the last round still means. `lead` is the distance before it, `reach` the most one side can still score.
export function tableOf({ round, rounds, lead, reach, worth, taken }) {
  const final = round >= rounds, gap = Math.abs(lead), most = Number(String(worth ?? 1).split('–').at(-1)) || 1;
  return { taken, final, settled:final && gap > reach, close:final && gap <= most };
}
