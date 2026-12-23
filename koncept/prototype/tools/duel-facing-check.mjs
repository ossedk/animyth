// Every one of the 200 legends, on both sides of the bridge, must look at its enemy when its blow lands, strike before
// it falls, and end the duel no more than four and a half seconds after it began. Run from prototype:
//   node tools/duel-facing-check.mjs [shard shards]        four shards at once take about a minute
import { strict as assert } from 'node:assert';
import { createRequire } from 'node:module';
import { freshPage } from './isolated-game.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const [shard = 0,shards = 1] = process.argv.slice(2).map(Number);
const browser = await chromium.launch({ executablePath:process.env.CHROMIUM_PATH, args:['--mute-audio','--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist'] });
const limit = 20, faults = [], angles = [], told = {};
try {
  const { page, errors } = await freshPage(browser,640,420,{ember:5},false,'',async t => {
    await t.addInitScript(() => { globalThis.AnimythWayHome = true; });
    if (process.env.BUNDLE) await t.route(/\/arena\.bundle\.js/,r => r.fulfill({ path:process.env.BUNDLE }));
  });
  await page.locator('.world-play').first().click();
  await page.waitForSelector('#arenaStage[data-renderer=ready]');
  await page.waitForFunction(() => window.Animyth.arena.stats()?.triangles > 100);
  const roster = await page.evaluate(() => Object.keys(Animyth.cards));
  assert.equal(roster.length,200);
  const half = roster.length/2, pairs = Array.from({ length:half },(_,i) => [roster[i],roster[i+half]]).filter((_,i) => i%shards === shard);
  for (const [index,pair] of pairs.entries()) {
    const rows = await page.evaluate(async ({ pair, index }) => {
      const arena = Animyth.arena, rows = [];
      arena.rest([]);
      for (const ids of [pair,[...pair].reverse()]) {
        const turn = index*2+(ids[0] === pair[0] ? 0 : 1), outcome = turn%4;
        const life = [5,5], damage = [[2,5],[5,2],[5,5],[2,3]][outcome], fallen = damage.map((d,i) => d >= life[i]);
        const seen = [null,null], lastSeen = {}, falls = [null,null];
        let plan;
        const result = await arena.film(...ids,{ frames:36, cols:6, from:.02, to:4.4, lane:turn%3, damage, lifeBefore:life, fallen, onFrame({ duel, at }) {
          if (!duel) return;
          plan ??= duel.plan;
          duel.pieces.forEach((piece,side) => {
            const enemy = duel.pieces[1-side], bearing = Math.atan2(enemy.current.x-piece.current.x,enemy.current.z-piece.current.z), off = piece.rig.root.rotation.y-bearing;
            const degrees = Math.abs(Math.atan2(Math.sin(off),Math.cos(off)))*180/Math.PI;
            // The first frame drawn with the blow landed holds the pose of the contact.
            if (piece.motion?.type === 'attack' && piece.motion.events.has('contact') && seen[side] === null) seen[side] = degrees;
            if (piece.hit?.fallen && falls[side] === null) falls[side] = seen[side] !== null || !damage[1-side];
          });
        } });
        document.getElementById('filmSheet')?.remove();
        rows.push({ ids, seen, falls, fallen, story:result.plan.story, shot:result.plan.shot, seconds:result.seconds });
      }
      return rows;
    },{ pair, index });
    for (const { ids, seen, falls, fallen, story, shot, seconds } of rows) {
      told[story+'/'+shot] = (told[story+'/'+shot] ?? 0)+1;
      ids.forEach((id,side) => {
        if (seen[side] === null) { faults.push(`${id} never landed its blow against ${ids[1-side]} (${story})`); return; }
        angles.push([id,seen[side]]);
        if (seen[side] > limit) faults.push(`${id} on side ${side} is ${seen[side].toFixed(0)} degrees off (${story})`);
        if (fallen[side] && !falls[side]) faults.push(`${id} fell before it had struck (${story})`);
      });
      if (seconds > 4.5) faults.push(`${ids} takes ${seconds.toFixed(2)} s`);
    }
  }
  assert.deepEqual(errors,[]);
} finally { await browser.close(); }
angles.sort((a,b) => a[1]-b[1]);
console.log('blows',angles.length,'median',angles[angles.length>>1][1].toFixed(1),'widest',angles.slice(-5).map(([id,a]) => id+' '+a.toFixed(0)).join(', '),JSON.stringify(told));
for (const fault of faults) console.log('FAIL',fault);
assert.equal(faults.length,0);
console.log('PASS',shard,'of',shards);
