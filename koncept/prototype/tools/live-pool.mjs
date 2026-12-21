// The same finite roster serves the whole public queue (including portal clients).
// These are game characters. They have no account, friends, prizes or human activity.
import { randomInt } from 'node:crypto';
import { createOpponents } from './live-opponents.mjs';

export const WAIT_FOR_HUMAN = 5000;
const WINDOW = 15 * 60_000;
export function capacity(humans, limit = 100) {
  return Math.max(0, Math.min(100 - Math.floor(humans / 10), limit));
}

// Rotate a real selection of decks. Each 8s slot adds or retires one or two
// profiles. Every 40 slots a different half of the roster comes to the front.
// Adjacent profiles cycle through the five skill bands. A small or disabled
// roster stays within its configured limit, even with no human traffic.
export function deckRotation(time, limit) {
  const slot = Math.floor(time / 8000);
  const step = Math.floor(slot * 50 / 40);
  const phase = step % 100;
  const size = Math.min(limit, 50 + Math.min(phase, 100 - phase));
  const start = Math.floor(step / 100) * 50 + Math.max(0, phase - 50);
  return { size, includes: index => index < limit && (index + limit - start % limit) % limit < size };
}

export function livePool({db, now, score, strength, seeded, config = process.env.RIVAL_AI_LIMIT}) {
  const max = config == null ? 100 : /^\d+$/.test(config) ? Math.min(Number(config),100) : 0;
  const {roster,plan,thinkMs} = createOpponents({...globalThis.Animyth, seeded});
  // Both formats share seat capacity and standings. A classic game still
  // deals the original roster for this profile, even on an expanded host.
  const A = globalThis.Animyth;
  const classic = A.wayHomeEnabled ? createOpponents({ ...A, seeded,
    playable: A.playable.filter(id => A.cards[id].wave === 1) }).roster : null;
  const byId = new Map(roster.map((p,index)=>[p.id, {...p,index,strength:strength(p.deck)}]));
  db.exec(`create table if not exists live (id text primary key, a text not null, b text not null, data text not null, done integer not null default 0, started integer not null);
    create index if not exists live_open on live (done,a,b);
    create table if not exists live_ai (
      id text primary key, points integer not null, streak integer not null, shield integer not null,
      matches integer not null, wins integer not null, played integer not null
    );`);
  // Old saves remain readable. Only new, paired public games between people count towards retirement.
  if (!db.prepare('pragma table_info(live)').all().some(c=>c.name==='pairing'))
    db.exec("alter table live add column pairing text");
  db.exec(`create index if not exists live_pairs on live (pairing,started);
    create index if not exists live_recent_ai on live (a,started desc) where pairing='ai';
    create unique index if not exists live_one_seat on live (b) where done=0 and pairing='ai'`);
  const traffic = db.prepare(`select count(*) n from (
    select a from live where pairing='public' and started>?
    union select b from live where pairing='public' and started>?
  )`);
  const seats = db.prepare("select b from live where pairing='ai' and done=0");
  const recent = db.prepare("select b from live where a=? and pairing='ai' order by started desc limit 4");
  const standings = db.prepare('select * from live_ai');
  const get = db.prepare('select * from live_ai where id=?');
  const write = db.prepare(`insert into live_ai(id,points,streak,shield,matches,wins,played) values(?,?,?,?,1,?,?)
    on conflict(id) do update set points=excluded.points,streak=excluded.streak,shield=excluded.shield,
    matches=matches+1,wins=wins+excluded.wins,played=excluded.played`);

  // Count each person once, excluding private matches, solo, spectators and repeated pairings.
  // Refresh after a new public pairing or after 15s. Never interrupt a game already in progress.
  let measured = -Infinity, people = 0;
  function limit() {
    const time = now();
    if (time - measured >= 15_000 || time < measured) {
      people = traffic.get(time-WINDOW, time-WINDOW).n;
      measured = time;
    }
    return capacity(people,max);
  }
  function paired() { measured = -Infinity; }
  const rotation = () => deckRotation(now(), limit());
  function pick(player, deckStrength, wayHome = false) {
    const n = limit();
    if (!n) return null;
    const active = rotation();
    const busy = new Set(seats.all().map(s=>s.b));
    if (busy.size >= n) return null;
    const previous = recent.all(player.id).map(s=>s.b);
    const points = new Map(standings.all().map(r=>[r.id,r.points]));
    const options = [];
    for (const profile of byId.values()) {
      if (profile.index >= n || busy.has(profile.id)) continue;
      const base = classic && !wayHome && classic[profile.index];
      const p = base ? { ...base, index: profile.index, strength: strength(base.deck) } : profile;
      const rank = points.get(p.id) ?? p.points;
      const repeat = previous.indexOf(p.id);
      // Prefer a peer, vary the opening and avoid an immediate repeat where alternatives exist.
      const distance = Math.abs(rank-player.points) + 10*Math.abs(deckStrength-p.strength)
        + 0.3*Math.abs(p.rating-player.rating) + (repeat<0 ? 0 : (4-repeat)*105)
        + (p.name0===player.name0 && p.name1===player.name1 ? 600 : 0) + randomInt(100);
      options.push({p, rank, distance, last: repeat===0, reserve: !active.includes(p.index)});
    }
    // Keep an immediate rematch as the last resort. Reserves let a busy
    // rotation fill all existing seats without touching an ongoing game.
    options.sort((a,b)=>a.last-b.last || a.reserve-b.reserve || a.distance-b.distance);
    const first = options[0];
    return first ? {...first.p, points:first.rank} : null;
  }

  // Board places are independent of concurrent matchmaking seats. Retain played rivals
  // first and keep a stable order for the rest. Never create games, wins or accounts.
  function world(slots) {
    if (slots <= 0 || !max) return [];
    const earned = new Map(standings.all().map(row => [row.id, row]));
    return [...byId.values()].slice(0, max)
      .sort((a,b) => (earned.get(b.id)?.played ?? 0) - (earned.get(a.id)?.played ?? 0) || a.index - b.index)
      .slice(0, slots)
      .map(({id, name0, name1, look, points, index}) => ({
        id, name0, name1, look, index, public_name:1, hidden:0,
        points:earned.get(id)?.points ?? points, played:earned.get(id)?.played ?? 0,
      }));
  }
  function record(id, outcome) {
    const old = get.get(id) ?? {points:byId.get(id).points,streak:0,shield:0};
    const next = outcome===0 ? old : score(old,outcome===1);
    write.run(id,next.points,next.streak,next.shield,Number(outcome===1),now());
  }
  return {limit, paired, pick, world, record, rotation,
    stats:()=>({limit:limit(), playing:seats.all().length, recentHumans:people}),
    thinkMs:(state,id)=>thinkMs(state,1,byId.get(id)),
    plan:(state,id)=>plan(state,1,byId.get(id))};
}
