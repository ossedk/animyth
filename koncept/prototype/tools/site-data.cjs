// Writes site/legends.json: what the world page shows for each legend. Run: node koncept/prototype/tools/site-data.cjs
const path = require('path'), fs = require('fs'), root = path.join(__dirname, '..');
let pack;
globalThis.Animyth = {};
globalThis.AnimythLocale = { register(_, value) { pack = value; }, use() {} };
globalThis.location = { search: '' };
require(path.join(root, 'cards.js'));
require(path.join(root, 'locale-en.js'));
const { cards, playable } = globalThis.Animyth;
const order = ['ember', 'tide', 'grove', 'veil', 'bastion', 'lumen'], rank = { legendary: 0, epic: 1, rare: 2, common: 3 };
const list = Object.entries(cards)
  .map(([id, card]) => ({ id, name: card.name, realm: card.faction, rarity: card.rarity, lore: pack.cards?.[id]?.lore ?? '',
    art: card.art && !card.art.startsWith('placeholder') && fs.existsSync(path.join(root, 'assets', card.art)) ? card.art : id + '.webp' }))
  .sort((a, b) => order.indexOf(a.realm) - order.indexOf(b.realm) || rank[a.rarity] - rank[b.rarity] || a.name.localeCompare(b.name));
fs.writeFileSync(path.join(root, 'site', 'legends.json'), JSON.stringify(list));
console.log(list.length, 'legends,', list.filter(item => item.lore).length, 'with a line of lore,', (playable ?? []).length, 'playable');
