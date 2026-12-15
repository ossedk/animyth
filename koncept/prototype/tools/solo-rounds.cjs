// Explicit regeneration only. Review changes to frozen outcomes before replacing this file.
const path = require('node:path');
const assert = require('node:assert/strict');
require('../cards.js'); require('../battle.js'); require('../replay.js');
const {battle:B, replay:R, starterDeck, keepers, factions, calls} = Animyth;
const random = seed => () => ((seed = (Math.imul(seed,1664525) + 1013904223) >>> 0) / 4294967296);
const file = path.join(__dirname, 'fixtures', 'solo-rounds-v1.ndjson');
function sample(i) {
  const decks = [starterDeck,...keepers.map(k => k.deck)];
  const realms = Object.keys(factions);
  const c = Object.keys(calls);
  let state = B.createMatch(i, {
    keeper:3, deck:decks[i%6], foe:decks[Math.floor(i/6)%6], random:random(210+i*7919),
    gifts:[['kin','mender','stand'],['scout','vanguard','encore']],
    calls:[c[i%c.length],c[Math.floor(i/5)%c.length]], realms:[realms[i%6],realms[(i+2)%6]],
    place:realms[(i+1)%6], stage:{rounds:4+(i%3)},
  });
  for (;;) {
    const plans = [B.choosePlan(state,0),B.chooseBot(state)];
    const end = B.resolveRound(state,plans,false).state;
    if (end.outcome !== null) {
      const tape = R.capture(state,plans,end,{solo:true});
      assert(tape, 'Failed to capture '+i);
      return tape;
    }
    state = end;
  }
}
if (require.main === module) {
  const records = Array.from({length:100},(_,i) => JSON.stringify(sample(i)));
  if (process.argv[2] === '--write') require('node:fs').writeFileSync(file, records.join('\n')+'\n');
  else assert.equal(records.join('\n')+'\n', require('node:fs').readFileSync(file,'utf8'));
  console.log('100 / 100 fixed rounds');
}
module.exports = {random,file,sample};
