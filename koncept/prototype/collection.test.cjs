const assert = require('node:assert/strict');
const test = require('node:test');
require('./cards.js');

const { cards, playable, starterDeck } = Animyth;

function profile() {
  const saved = new Map();
  Object.defineProperty(globalThis, 'localStorage', {
    configurable:true,
    value:{ getItem:key => saved.get(key) ?? null, setItem:(key, value) => saved.set(key,value) },
  });
  const reload = () => {
    delete require.cache[require.resolve('./collection.js')];
    require('./collection.js');
    return Animyth.collection;
  };
  return { saved, reload };
}
const seeded = (seed = 5) => () => ((seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296);

test('six starter packs hand a new trainer each of the thirty cards once, rarest last', () => {
  const { reload } = profile();
  let collection = reload();
  assert.ok(collection.needsStarter());
  assert.equal(collection.deck(), null);
  const seen = [];
  for (let pack = 0; pack < 6; pack += 1) {
    collection = reload();
    const pulls = collection.openStarter(seeded());
    assert.equal(pulls.length, 5);
    assert.ok(pulls.every(pull => pull.isNew));
    assert.ok(['epic', 'legendary'].includes(cards[pulls.at(-1).id].rarity));
    assert.notEqual(pulls.at(-1).finish, 'standard');
    seen.push(...pulls);
  }
  assert.deepEqual(seen.map(pull => pull.id).sort(), [...Animyth.starters].sort());
  assert.equal(seen.slice(0, 5).some(pull => pull.id === 'ombi'), true);
  const ombi = seen.find(pull => pull.id === 'ombi');
  assert.deepEqual([ombi.finish, ombi.edition, ombi.serial >= 1 && ombi.serial <= 5000], ['premium', 'founder', true]);
  assert.equal(seen.filter(pull => pull.finish === 'gold').length, 1);
  assert.ok(seen.every(pull => pull.edition));
  assert.equal(collection.openStarter(), null);
  assert.equal(collection.needsStarter(), false);
  assert.deepEqual(reload().deck(), starterDeck);
});

test('the first match and every win earn a pack; other results earn one mark of three', () => {
  const { reload } = profile();
  const collection = reload();
  assert.equal(collection.openPack(), null);
  assert.equal(collection.recordMatch(-1).packs, 1);
  assert.equal(collection.recordMatch(-1).marks, 1);
  assert.equal(collection.recordMatch(0).marks, 2);
  assert.equal(collection.recordMatch(1).packs, 2);
  assert.equal(collection.read().marks, 2);
  assert.equal(collection.recordMatch(-1).packs, 3);
  assert.equal(collection.read().wins, 1);
  assert.equal(collection.keeper(), 1);
});

test('earned packs hold five cards, the best last, and duplicates raise the copy count', () => {
  const { reload } = profile();
  const collection = reload();
  for (let pack = 0; pack < 6; pack += 1) collection.openStarter(seeded());
  const random = seeded(11);
  let legendaries = 0;
  for (let index = 0; index < 40; index += 1) {
    collection.recordMatch(1);
    const pulls = collection.openPack(random);
    assert.equal(pulls.length, 5);
    // Within a rarity a card not yet owned always comes before a duplicate.
    assert.ok(pulls.every(pull => pull.isNew ? pull.copies === 1 : pull.copies >= 2), 'pack ' + index);
    for (const pull of pulls.filter(pull => !pull.isNew)) {
      const owned = collection.read().cards;
      assert.ok(playable.filter(id => cards[id].rarity === cards[pull.id].rarity).every(id => owned[id]), 'duplicate before the rarity was complete');
    }
    assert.notEqual(cards[pulls.at(-1).id].rarity, 'common');
    legendaries += pulls.filter(pull => cards[pull.id].rarity === 'legendary').length;
  }
  assert.ok(legendaries >= 1, 'the pity counter guarantees a legendary within thirty packs');
  assert.equal(collection.read().packs, 0);
});

test('the deck holds twelve owned cards and survives a reload', () => {
  const { reload } = profile();
  let collection = reload();
  for (let pack = 0; pack < 6; pack += 1) collection.openStarter(seeded());
  assert.equal(collection.toggleDeck('lunessa').deck.length, 12);
  assert.equal(collection.toggleDeck('kazrith').deck.includes('kazrith'), false);
  assert.ok(collection.toggleDeck('lunessa').deck.includes('lunessa'));
  collection = reload();
  assert.equal(collection.deck().length, 12);
  assert.ok(collection.deck().includes('lunessa'));
  // An unfinished deck is saved, and battles fall back to the last complete one.
  const saved = collection.toggleDeck('ombi');
  assert.equal(saved.deck.length, 11);
  assert.equal(collection.deck().length, 12);
  assert.ok(collection.deck().includes('ombi'));
});

test('deck slots keep their own cards, bond grows by battles, and packs avoid duplicates', () => {
  const { reload } = profile();
  let collection = reload();
  for (let pack = 0; pack < 6; pack += 1) collection.openStarter(seeded());
  const first = [...collection.read().deck];
  collection.chooseSlot(1);
  assert.equal(collection.read().deck.length, 0);
  collection.setDeck(first.slice(0, 5));
  collection.nameSlot('Sparks');
  collection = reload();
  assert.deepEqual(collection.read().decks.map(deck => deck.cards.length), [12, 5, 0]);
  assert.equal(collection.read().decks[1].name, 'Sparks');
  assert.equal(collection.deck().length, 12);
  collection.chooseSlot(0);
  assert.deepEqual(collection.read().deck, first);
  assert.deepEqual(collection.addBond(['ombi', 'ombi', 'tuffel']), [{ id: 'ombi', level: 1 }, { id: 'tuffel', level: 1 }]);
  assert.deepEqual(collection.addBond(['ombi']), []);
  assert.equal(collection.addBond(['ombi'])[0].level, 2);
  // With one copy of everything, a pack never holds the same card twice.
  collection.award(3);
  for (let pack = 0; pack < 3; pack += 1) {
    const ids = collection.openPack(seeded(pack + 9)).map(pull => pull.id);
    assert.equal(new Set(ids).size, ids.length);
  }
});

test('a pack can carry an outfit: at the published odds, never twice, and at the latest every 25th pack', () => {
  const { saved, reload } = profile();
  let collection = reload();
  const { odds } = collection;
  assert.ok(Math.abs(odds.outfit.reduce((sum, [, share]) => sum + share, 0) - .086) < 1e-9);
  // Enough packs to find all eight outfits; none is ever given twice.
  const key = [...saved.keys()].find(name => name.includes('collection')) ?? 'animyth.collection.v3';
  const give = packs => saved.set(key, JSON.stringify({ ...JSON.parse(saved.get(key) ?? '{}'), packs }));
  collection.read(); give(600); collection = reload();
  const random = seeded(11), got = [];
  let dry = 0, longest = 0;
  for (let pack = 0; pack < 600; pack += 1) {
    const pulls = collection.openPack(random);
    assert.equal(pulls.length, 5);
    if (pulls.outfit) { got.push(pulls.outfit); dry = 0; } else if (got.length < 8) longest = Math.max(longest, dry += 1);
  }
  assert.equal(new Set(got).size, got.length);
  // A rival chapter's outfit is won in rival matches and is never in a pack.
  const inPacks = Object.keys(Animyth.outfits).filter(id => !Animyth.outfits[id].chapter);
  assert.ok(inPacks.length < Object.keys(Animyth.outfits).length);
  assert.equal(got.length, inPacks.length);
  assert.ok(longest < odds.outfitPity, `longest wait was ${longest}`);
  assert.deepEqual([...collection.read().outfits].sort(), inPacks.sort());
  // An outfit the hero already has another way (their own realm's, a healed realm's) never comes from a pack.
  Animyth.awakener = { outfits: () => ['ember', 'tide', 'grove', 'veil', 'bastion', 'lumen', 'dragonscale'] };
  saved.set(key, JSON.stringify({ ...JSON.parse(saved.get(key)), packs: 40, outfits: [], sinceOutfit: 0 }));
  collection = reload();
  const second = [];
  for (let pack = 0; pack < 40; pack += 1) { const pulls = collection.openPack(random); if (pulls.outfit) second.push(pulls.outfit); }
  assert.deepEqual(second, ['starborn']);
  delete Animyth.awakener;
  saved.set(key, JSON.stringify({ ...JSON.parse(saved.get(key)), outfits: Object.keys(Animyth.outfits) }));
  // What was found is kept across a reload.
  assert.equal(reload().read().outfits.length, Object.keys(Animyth.outfits).length);
});

test('a pack the server decided is opened as it is, and a prize legend or outfit is added once', () => {
  const { saved, reload } = profile();
  let collection = reload();
  collection.read();
  const key = [...saved.keys()].find(name => name.includes('collection')) ?? 'animyth.collection.v3';
  saved.set(key, JSON.stringify({ ...JSON.parse(saved.get(key) ?? '{}'), packs: 2 }));
  collection = reload();
  const decided = playable.slice(0, 5).map((id, index) => ({ id, finish: index === 4 ? 'gold' : 'standard' }));
  const pulls = collection.openPack(seeded(3), decided);
  assert.deepEqual(pulls.map(pull => pull.id).sort(), decided.map(pull => pull.id).sort());
  assert.equal(collection.read().cards[decided[4].id].finish, 'gold');
  assert.equal(collection.read().packs, 1);
  // Anything that is not five real legends is ignored, and the pack is rolled here instead.
  assert.equal(collection.openPack(seeded(3), [{ id: 'nobody', finish: 'premium' }]).length, 5);
  const before = collection.read().cards[playable[9]]?.copies ?? 0;
  collection.gift([{ id: playable[9], finish: 'foil' }, { id: 'nobody', finish: 'foil' }]);
  assert.equal(collection.read().cards[playable[9]].copies, before + 1);
  const chapter = Object.keys(Animyth.outfits).find(id => Animyth.outfits[id].chapter);
  collection.addOutfit(chapter); collection.addOutfit(chapter); collection.addOutfit('nothing');
  assert.equal(collection.read().outfits.filter(id => id === chapter).length, 1);
});

test('All 150 legends keep independent milestones, a pinned page and three recent memories across reloads',()=>{
  const {saved,reload}=profile();
  assert.equal(playable.length,150);
  saved.set('animyth.collection.v3',JSON.stringify({cards:Object.fromEntries(playable.map(id=>[id,{copies:1}]))}));
  const c=reload(), id='forgepup';
  for(let n=1;n<=10;n++){
    const lane=n%3;
    const history=[{round:Math.ceil(n/3),lanes:[{winner:1},{winner:1},{winner:1}],events:playable.map(id=>({type:'play',side:0,id,lane}))}];
    const milestones=c.addBond([...playable,id],history,'veil','game-'+n);
    assert.equal(milestones.length,[1,3,6,10].includes(n)?150:0);
    assert.deepEqual(c.addBond(playable,history,'veil','game-'+n),[]);
    if(n===1){
      c.styleBond(id,{motif:'prism',share:true});
      assert.equal(c.read().books[id].motif,null);
      c.styleBond(id,{motif:'moon',share:true,pair:true,greeting:'bow',pin:0});
      assert.equal(c.read().books[id].greeting,null);
      assert.equal(c.read().books[id].share,false);
      assert.equal(c.read().books[id].pinned,null);
    }
  }
  const pages=c.read().books[id], pinned=pages.recent[2];
  c.styleBond(id,{motif:'prism',share:true,pair:true,greeting:'leap',pin:3});
  for(let n=1;n<=4;n++)c.addBond([id],[{round:n,lanes:[{winner:0}],events:[{type:'play',side:0,id,lane:0}]}],'grove');
  const progress=reload().read();
  assert.equal(progress.pair,id);
  assert.deepEqual(progress.books[id].pinned,pinned);
  assert.equal(progress.books[id].recent.length,3);
  assert.equal(progress.books[id].first.realm,'veil');
  assert.equal(progress.books[id].greeting,'leap');
  for(const key of playable){
    assert.equal(progress.bond[key],key===id?14:10);
    assert.equal(progress.books[key].share,key===id);
    assert.equal(progress.books[key].first.lane,1);
  }
});

test('A last-health memory requires a real hit, survival and the lead on that bridge',()=>{
  const {saved,reload}=profile(),id='forgepup';
  const hit={type:'hit',lane:0,ids:[id,'lunessa'],lifeBefore:[4,8],damage:[3,2],fallen:[false,false]};
  const run=(changes={},winner=1)=>{
    saved.set('animyth.collection.v3',JSON.stringify({cards:{[id]:{copies:1}}}));
    const c=reload();
    c.addBond([id],[{round:2,lanes:[{winner}],events:[{type:'play',side:0,id,lane:0},{...hit,...changes}]}],'veil');
    return c.read().books[id].first.kind;
  };
  assert.equal(run(),'last');
  assert.equal(run({guarded:[true,false],damage:[7,2]}),'last');
  assert.equal(run({damage:[2,2]}),'stand');
  assert.equal(run({damage:[7,2],fallen:[true,false]}),'lead');
  assert.equal(run({lifeBefore:undefined}),'lead');
  assert.equal(run({},-1),'arrival');
});
