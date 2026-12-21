(() => {
  // Generated card art, written by tools/generate-art.mjs into art-ready.js.
  const ready = globalThis.AnimythArt ?? {};
  // Each faction beats the next one in this cycle: +1 Power for the front unit in a clash.
  const cycle = ['ember', 'grove', 'bastion', 'lumen', 'veil', 'tide'];
  const factions = {
    ember: { name: 'Ember', mark: 'ember', color: '#f19665' },
    tide: { name: 'Tide', mark: 'tide', color: '#81cdc5' },
    grove: { name: 'Grove', mark: 'grove', color: '#b0cd83' },
    veil: { name: 'Veil', mark: 'veil', color: '#c4a0e3' },
    bastion: { name: 'Bastion', mark: 'bastion', color: '#b0cbdf' },
    lumen: { name: 'Lumen', mark: 'lumen', color: '#ebd59b' },
  };
  cycle.forEach((id, index) => { factions[id].beats = cycle[(index + 1) % cycle.length]; });

  const rarities = {
    common: { name: 'Common', color: '#b9b4a8', order: 0 },
    rare: { name: 'Rare', color: '#6fb4ff', order: 1 },
    epic: { name: 'Epic', color: '#c48bff', order: 2 },
    legendary: { name: 'Legendary', color: '#ffc861', order: 3 },
  };
  // Cosmetic only. A finish never changes Power or Health.
  const finishes = {
    standard: { name: 'Standard', order: 0 },
    foil: { name: 'Foil', order: 1 },
    gold: { name: 'Gold', order: 2 },
    premium: { name: 'Premium', order: 3 },
  };
  const editions = {
    first: { name: 'First Edition' },
    founder: { name: 'Founder Limited', limit: 5000 },
  };

  // The sixteen legends with finished art and 3D models keep hand-tuned numbers, each at or above the budget below (Power first).
  const cards = {
    ombi: { name: 'Ombi', faction: 'ember', cost: 1, power: 3, life: 2, rarity: 'rare', archetype: 'quad', art: 'duel-ombi-art.webp', signature: true, portrait: { x:.54, y:.45, zoom:1.04 }, ability: { id: 'gnist' } },
    askefroe: { name: 'Ashfrog', faction: 'ember', cost: 1, power: 3, life: 3, rarity: 'common', archetype: 'quad', art: 'askefroe.webp', portrait: { x:.49, y:.30, zoom:1.04 } },
    revling: { name: 'Reefling', faction: 'tide', cost: 2, power: 3, life: 5, rarity: 'common', archetype: 'swimmer', art: 'revling.webp', portrait: { x:.72, y:.36, zoom:1.09 } },
    mossum: { name: 'Mossum', faction: 'grove', cost: 2, power: 3, life: 4, rarity: 'common', archetype: 'biped', art: 'mossum.webp', portrait: { x:.55, y:.32, zoom:1.04 }, ability: { id: 'rod' } },
    plumm: { name: 'Plumm', faction: 'veil', cost: 2, power: 3, life: 4, rarity: 'rare', archetype: 'floater', art: 'plumm.webp', portrait: { x:.50, y:.30, zoom:1.04 }, ability: { id: 'maske' } },
    skifer: { name: 'Shaleback', faction: 'bastion', cost: 2, power: 2, life: 6, rarity: 'common', archetype: 'quad', art: 'skifer.webp', portrait: { x:.32, y:.46, zoom:1.02 } },
    bulo: { name: 'Bulo', faction: 'tide', cost: 3, power: 4, life: 5, rarity: 'rare', archetype: 'floater', art: 'bulo.webp', portrait: { x:.56, y:.40, zoom:1 }, ability: { id: 'boelge' } },
    tuffel: { name: 'Lockstone', faction: 'bastion', cost: 3, power: 3, life: 6, rarity: 'epic', archetype: 'biped', art: 'tuffel.webp', signature: true, portrait: { x:.51, y:.38, zoom:1 }, ability: { id: 'mur' } },
    olumo: { name: 'Olumo', faction: 'lumen', cost: 3, power: 4, life: 4, rarity: 'rare', archetype: 'floater', art: 'olumo.webp', portrait: { x:.56, y:.34, zoom:1.07 }, ability: { id: 'stjernekort' } },
    agerly: { name: 'Elderleaf', faction: 'grove', cost: 4, power: 5, life: 6, rarity: 'rare', archetype: 'biped', art: 'agerly.webp', portrait: { x:.50, y:.24, zoom:1.10 }, ability: { id: 'heling' } },
    vexara: { name: 'Vexara', faction: 'veil', cost: 4, power: 4, life: 5, rarity: 'epic', archetype: 'floater', art: 'vexara.webp', portrait: { x:.59, y:.19, zoom:1.12 }, ability: { id: 'chill', n: 2 } },
    kazrith: { name: 'Kazrith', faction: 'ember', cost: 5, power: 8, life: 7, rarity: 'legendary', archetype: 'floater', art: 'kazrith.webp', portrait: { x:.52, y:.04, zoom:1.08 }, ability: { id: 'gloedeboelge' } },
    rillik: { name: 'Rillik', faction: 'tide', cost: 2, power: 4, life: 3, rarity: 'common', archetype: 'swimmer', art: 'rillik.webp', portrait: { x:.40, y:.22, zoom:1.08 }, ability: { id: 'rally', n: 1 } },
    brontik: { name: 'Brontik', faction: 'lumen', cost: 3, power: 5, life: 3, rarity: 'common', archetype: 'quad', art: 'brontik.webp', portrait: { x:.50, y:.32, zoom:1.04 }, ability: { id: 'charge', n: 1 } },
    glintfin: { name: 'Glintfin', faction: 'tide', cost: 2, power: 3, life: 4, rarity: 'rare', archetype: 'swimmer', art: 'glintfin.webp', portrait: { x:.50, y:.30, zoom:1.06 }, ability: { id: 'frostbite' } },
    cindervale: { name: 'Cindervale', faction: 'grove', cost: 4, power: 4, life: 6, rarity: 'epic', archetype: 'floater', art: 'cindervale.webp', portrait: { x:.44, y:.28, zoom:1.04 }, ability: { id: 'emberdust' } },
  };
  // The first thirty are the starter set: every new player gets exactly these from the six starter packs.
  for (const card of Object.values(cards)) { card.wave = 1; card.starter = true; }

  // id | Name | cost | rarity | body | ability[:n] | ability name | look
  // A leading * marks the fourteen designs that belong to the starter set. All 150 are playable.
  const designs = {
    ember: `
*cindrel|Cindrel|1|C|quad|strike:1|Cinder Spit|a tiny ember fox kit with a coal-tipped tail and oversized ears
pyrrit|Pyrrit|1|C|floater|||a drifting spark moth with paper-ash wings
sootling|Sootling|2|C|biped|charge:1|Soot Rush|a round soot imp hugging a glowing pebble
flarrow|Flarrow|2|C|floater|||a swift ember swallow trailing a ribbon of sparks
*brazik|Brazik|2|C|quad|kindle:1|Stoke|a squat lizard carrying a lit brazier on its back
kindra|Kindra|2|R|biped|rally:1|Warm Hands|a small round ash-grey salamander with a soot-puff tail, carrying a lantern of living flame in its mouth
emberhorn|Emberhorn|2|R|quad|ambush:2|Open Ground|a young ram whose curled horns glow like molten glass
scoriax|Scoriax|2|E|serpent|drain:1|Slag Bite|a slag serpent with cooling black scales and an orange underbelly
tindertusk|Tindertusk|3|C|quad|||a stocky boar with smouldering bark tusks
ashwing|Ashwing|3|C|floater|strike:1|Falling Ash|a grey owl shedding warm ash from its wings
forgepup|Forgepup|3|C|quad|bulwark:1|Anvil Hide|a hound pup in riveted iron plates with a furnace glow in its chest
magmole|Magmole|3|R|quad|charge:2|Tunnel Burst|a molten mole with obsidian claws
cairnflare|Cairnflare|3|R|biped|inspire:1|Bonfire|a walking stack of hot stones around a fire heart
vulkit|Vulkit|3|E|quad|lastlight:2|Last Ember|a fox with a tiny smoking volcano on its back
slagmaw|Slagmaw|4|C|biped|||a broad-jawed lava toad standing upright
pyrelisk|Pyrelisk|4|R|serpent|strike:2|Flame Lash|a crested fire lizard with a whip tail
furnax|Furnax|4|R|biped|rally:2|Bellows|a furnace golem with bellows for lungs
coalossus|Coalossus|4|E|biped|echo:2|Second Burn|a hulking coal giant veined with embers
ignarok|Ignarok|4|E|quad|kindle:2|Wildfire|a maned beast whose mane is a rolling wildfire
embermane|Embermane|5|R|quad|charge:2|Blazing Charge|a proud lion with a mane of slow flame
solfurn|Solfurn|5|E|floater|strike:3|Sunfall|a phoenix chick grown too bright to look at
calderon|Calderon|6|L|biped|storm:2|Eruption|a mountain-shouldered titan with a caldera crown`,
    tide: `
dribble|Dribble|1|C|swimmer|||a raindrop tadpole with one lantern eye
*pipple|Pipple|1|C|quad|chill:1|Cold Splash|a tiny otter pup juggling a bead of water
murl|Murl|1|C|swimmer|bolster:1|Tide Pool|a shy snail living in a tide-pool shell
skimmit|Skimmit|1|R|floater|ambush:1|Skim|a pond-skater sprite on water-walking legs
brinket|Brinket|2|C|biped|||a crab squire with a coral shield
lapwyn|Lapwyn|2|R|floater|tempo|Sea Breeze|a gull-winged ray gliding on spray
ondeel|Ondeel|2|E|serpent|drain:1|Undertow|a ribbon eel made of flowing current
coralump|Coralump|3|C|biped|bulwark:1|Reef Skin|a lumpy coral golem with anemone hair
swashle|Swashle|3|C|swimmer|charge:1|Breaker|a round pufferfish surfing its own wave
mistrel|Mistrel|3|C|floater|chill:2|Sea Fog|a heron made of mist and sea foam
tidewhisk|Tidewhisk|3|R|quad|rally:1|Pull of the Tide|a sea cat with long kelp whiskers
pearlback|Pearlback|3|E|quad|bolster:2|Pearl Shell|a turtle carrying a glowing pearl in its shell
keluma|Keluma|4|C|rooted|inspire:1|Kelp Song|a swaying kelp spirit with bell-shaped fronds
surgefin|Surgefin|4|R|swimmer|strike:2|Riptide|a sleek shark pup with fins like breaking waves
nautilux|Nautilux|4|R|floater|stjernekort|Deep Chart|a nautilus whose shell is a spiral star map
harbrook|Harbrook|4|R|biped|||a walrus harbour-keeper with a rope beard
glacielle|Glacielle|4|E|serpent|chill:3|Black Ice|an ice serpent with a clear glass body
marrowave|Marrowave|5|E|biped|rally:2|High Tide|a towering living wave shaped like a great sea-horse, with foam for a mane and a calm fish-like face
abyssoth|Abyssoth|5|E|swimmer|drain:2|Deep Pull|an anglerfish with a moon for a lure
thalmora|Thalmora|5|L|serpent|bloom:2|Healing Rain|a sea dragon whose mane falls as rain
leviarch|Leviarch|6|L|swimmer|crash:3|Tidal Crash|an ancient whale carrying a drowned bell tower`,
    grove: `
spriggle|Spriggle|1|C|rooted|||a two-leaf sprout with stubby root feet
*nubbin|Nubbin|1|C|quad|bolster:1|Acorn Cap|a mouse wearing an acorn cap far too big for it
mothlet|Mothlet|1|C|floater|ambush:1|Flutter|a leaf-winged moth with dandelion antennae
budlow|Budlow|1|R|rooted|rod|Sprout|a closed flower bud that peeks with one eye
thornip|Thornip|2|C|quad|strike:1|Thorn Flick|a hedgehog with rose thorns for spines
loamy|Loamy|2|C|biped|||a cheerful clod of earth with mushroom ears
fernwick|Fernwick|2|R|biped|heling|Green Touch|a fern-haired healer carrying a dew lantern
burrowl|Burrowl|2|R|floater|tempo|Night Watch|a burrowing owl with bark feathers
petalynx|Petalynx|2|E|quad|charge:2|Pounce|a lynx with a ruff of pink petals
barkbit|Barkbit|3|C|quad|bulwark:1|Bark|a beaver armoured in curled birch bark
hollo|Hollo|3|C|rooted|||a squat hollow tree stump on four stubby root legs, like a wooden tortoise, with fireflies glowing inside its hollow and no arms
mulchin|Mulchin|3|C|biped|lastlight:1|Compost|a shaggy badger-shaped creature made of a heap of autumn leaves and soil, with seedlings sprouting along its back
briarback|Briarback|3|R|quad|charge:1|Bramble Rush|a boar wrapped in flowering brambles
willowisp|Willowisp|3|R|floater|inspire:1|Glowmoss|a floating willow seed carrying a moss light
*verdantler|Verdantler|3|E|quad|rally:2|Herd Call|a stag whose antlers are budding branches
grumroot|Grumroot|4|C|rooted|bolster:2|Deep Roots|a grumpy old root with a mossy beard
mosshorn|Mosshorn|4|R|quad|rod|Overgrow|an ox with a meadow growing on its back
thicketusk|Thicketusk|4|R|quad|||an elephant calf woven from living hedge
oldbough|Oldbough|5|E|rooted|inspire:1|Canopy|a wide old tree that shelters smaller creatures
sylvara|Sylvara|5|E|biped|bloom:2|Spring Tide|a single elegant forest doe spirit, alone, with antlers of budding branches and a flowing mantle of new leaves
heartwood|Heartwood|5|L|rooted|bloom:3|World Seed|a colossal ancient tree-tortoise carrying a whole living tree on its shell, with a glowing golden seed set in its chest; four legs, reptilian head
yggrum|Yggrum|6|L|biped|echo:4|Ancient Wake|a forest giant who wears a whole grove on his shoulders`,
    veil: `
wispin|Wispin|1|C|floater|||a small lilac wisp with a paper-lantern body
*murkit|Murkit|1|C|quad|chill:1|Dim|a shadow kitten with two crescent-moon eyes
noxlet|Noxlet|1|C|floater|ambush:1|Slip Past|a bat pup wrapped in its own dusk-coloured wings
lullamoth|Lullamoth|1|R|floater|chill:2|Drowse|a moth whose wing dust puts things to sleep
duskit|Duskit|2|C|quad|||a twilight fox with a tail that fades to smoke
shadeling|Shadeling|2|C|biped|strike:1|Shadow Pinch|a mischievous shadow that has lost its owner
veilet|Veilet|2|C|floater|bolster:1|Soft Veil|a jellyfish of drifting silk
hushwing|Hushwing|2|R|floater|tempo|Whisper|a silent owl with a mask of moonlight
mirrow|Mirrow|2|E|biped|maske|Reflection|a mirror-faced child spirit in a hooded cloak
gloamer|Gloamer|3|C|quad|charge:1|Dusk Rush|a long-legged hare the colour of late evening
inkmaw|Inkmaw|3|C|swimmer|drain:1|Ink Bite|an octopus that paints with its own ink
umbrette|Umbrette|3|C|biped|||a parasol-shaped creature that walks on its handle
*nyxie|Nyxie|3|R|floater|rally:1|Moonbeam|a small round fluffy moon-moth creature with a furry body and feathery antennae, perched on a glowing crescent moon like a swing
phantusk|Phantusk|3|R|quad|ambush:2|Unseen|a ghostly boar that only shows its tusks
somnol|Somnol|3|E|quad|chill:3|Deep Sleep|a drowsy bear cub trailing a blanket of night sky
creptile|Creptile|4|C|serpent|strike:2|Night Strike|a gecko that walks on the dark side of things
eclipsa|Eclipsa|4|R|floater|lastlight:2|Afterglow|a bird with a black sun on its chest
moonmask|Moonmask|4|R|biped|bulwark:1|Pale Mask|a tall masked guardian with sleeves like curtains
revenor|Revenor|4|E|serpent|drain:2|Dream Eater|a long dream serpent with star freckles
noctilus|Noctilus|5|E|swimmer|echo:2|Midnight|a deep-night manta with constellations under its wings
umbralisk|Umbralisk|5|L|serpent|strike:3|Shadow Fang|a crowned shadow serpent with a second, paler head
*lunessa|Lunessa|5|L|biped|moonshade|Night Court|a moon queen in a gown of falling dusk
nihilune|Nihilune|6|L|floater|hush:2|Total Eclipse|a vast dark moon with a single patient eye`,
    bastion: `
*pebblo|Pebblo|1|C|biped|||a round pebble with stubby arms and a determined frown
cobbit|Cobbit|1|C|quad|bulwark:1|Cobble Skin|a cobblestone armadillo
rivvet|Rivvet|1|C|biped|bolster:1|Tighten|a tiny rivet-headed helper with a wrench
tinkit|Tinkit|1|R|floater|kindle:1|Wind-up|a wind-up brass beetle with a key on its back
gravlet|Gravlet|2|C|quad|||a gravel pup that rattles when it runs
latchkin|Latchkin|2|C|biped|rally:1|Hold the Line|a gatekeeper child with a key ring belt
bulwink|Bulwink|2|R|quad|bolster:2|Brace|a tortoise with a shell built like a small fort
slabbo|Slabbo|2|R|biped|charge:1|Shoulder Check|a walking slab of slate with a chalk face
keystone|Keystone|2|E|biped|inspire:1|Arch|a wedge-shaped stone spirit that holds others up
*ironhide|Ironhide|3|C|quad|bulwark:1|Plate|a rhino calf in hammered iron plates
mortarr|Mortarr|3|C|biped|||a brick golem with mortar still wet on its joints
gatelin|Gatelin|3|R|biped|chill:2|Portcullis|a living gate with lantern eyes
anvilon|Anvilon|3|R|biped|rally:2|Forge Beat|an anvil-headed smith spirit
gearling|Gearling|3|E|floater|tempo|Clockwork|a hovering cluster of gears with one curious lens
turrum|Turrum|4|C|quad|bulwark:1|Tower Shell|a snail carrying a watchtower
cragmaw|Cragmaw|4|R|quad|strike:2|Rock Bite|a cliff-jawed bulldog of stone
buttress|Buttress|4|R|biped|bolster:2|Shore Up|a broad stone figure shaped like a flying buttress
wardstone|Wardstone|4|E|rooted|mur|Standing Stone|a rune-carved menhir with a sleepy face
colossum|Colossum|4|E|biped|echo:2|Rise|a half-buried colossus pushing up from the ground
rampor|Rampor|5|C|quad|||a rampart on four legs with banner tusks
bastior|Bastior|5|L|biped|inspire:2|Banner of Stone|an armoured warden carrying a tower shield as tall as itself
*aegisaur|Aegisaur|5|L|quad|bulwark:2|Unbroken|a great shield-backed saurian with a keyhole in its crest
citadrel|Citadrel|6|L|biped|fortify:2|Last Wall|a walking citadel with lit windows for eyes`,
    lumen: `
*glimmo|Glimmo|1|C|floater|||a firefly with a round paper-lantern belly
twinkit|Twinkit|1|C|quad|ambush:1|Twinkle|a star-nosed kitten that leaves glitter prints
lumlet|Lumlet|1|C|biped|rally:1|Share Light|a candle sprite with a flame hairdo
zipzap|Zipzap|1|R|floater|strike:1|Static|a spark hummingbird that never holds still
dawnlet|Dawnlet|2|C|floater|||a sunrise-coloured songbird
beamish|Beamish|2|C|quad|charge:1|Sunbeam|a puppy made of warm window light
prismew|Prismew|2|C|quad|bolster:1|Soft Glow|a cat whose fur splits light into rainbows
*halowl|Halowl|2|R|floater|stjernekort|Far Sight|an owl wearing a floating halo like a monocle
voltik|Voltik|2|R|quad|strike:1|Jolt|a ferret with lightning-bolt whiskers
solette|Solette|2|E|biped|kindle:1|Daybreak|a sun child carrying the morning in a jar
raylynx|Raylynx|3|C|quad|charge:2|Flash|a lynx with ears tipped in sunrays
glintor|Glintor|3|C|biped|bulwark:1|Mirror Shield|a knight of polished brass and glass
stellit|Stellit|3|R|floater|tempo|Wish|a falling star with a long ribbon tail
auroram|Auroram|3|E|quad|inspire:1|Northern Light|a ram whose horns are frozen aurora
lanternaut|Lanternaut|4|C|biped|rally:2|Guide Light|a diver-helmeted wanderer with a lantern head
thundrum|Thundrum|4|R|quad|strike:2|Thunderclap|a drum-bellied storm bear
corusk|Corusk|4|R|serpent|chill:2|Blinding|a glass snake that scatters painful glare
*prismane|Prismane|4|E|quad|echo:2|Spectrum|a horse with a mane of split light
heliora|Heliora|4|E|floater|bloom:2|Warm Rain|a sunbird whose tail feathers are sunbeams
zenithar|Zenithar|5|E|floater|strike:3|High Noon|a great eagle that flies in front of the sun
astralon|Astralon|5|L|biped|gloedeboelge|Constellation|a star-armoured giant with a night sky inside its chest
solarch|Solarch|5|L|quad|stjernekort|Morning Crown|a lion crowned with the rising sun
novaryn|Novaryn|6|L|floater|storm:2|Supernova|a radiant star-phoenix chick, a round body of white-gold starlight with a small beak and wide wings of solar flare`,
  };

  const rarityCode = { C: 'common', R: 'rare', E: 'epic', L: 'legendary' };
  // The stat budget of a legend, tuned on about 400,000 simulated matches. It is counted in Health: one Power is worth 1.4 Health, because Power both lands the blow and wins the lane.
  const powerWorth = 1.4;
  // A cheap legend takes a lane slot like an expensive one, so the budget starts high and rises less than 2 a cost.
  // A Legendary has 1 more, so pulling one always feels good.
  const statBudget = (cost, rarity) => cost * 1.87 + 4.9 + (rarity === 'legendary' ? 1 : 0);
  // Share of the budget a faction puts into Power: Ember hits hardest, Bastion is the toughest.
  const temper = { ember: .61, tide: .52, grove: .5, veil: .58, bastion: .41, lumen: .54 };
  // What an ability takes out of the budget, in Health, as [fixed, per point of n]. Abilities that break the enemy front
  // before the clash cost the most. Abilities that wait for an ally or an Awakening cost little or nothing, and the last
  // few give a bigger body than a legend with no ability at all.
  const abilityCost = {
    crash: [0, .8], moonshade: [1.5, 0], strike: [1.3, .65], drain: [.4, 1.2], chill: [0, .92], storm: [0, 1.25], hush: [0, 1.5],
    charge: [.6, .3], ambush: [.2, 0], kindle: [1.3, 0], bulwark: [-1, 1.6], stjernekort: [1.15, 0], tempo: [.6, 0],
    mur: [1.1, 0], maske: [.75, 0], rod: [1, 0], gnist: [.6, 0], frostbite: [.5, 0], heling: [.35, 0], emberdust: [1, 0],
    boelge: [0, 0], rally: [.1, 0], inspire: [.1, 0], lastlight: [.2, 0], bolster: [1.4, -.9], echo: [1.6, -1],
    bloom: [-.2, 0], gloedeboelge: [-1.2, 0], fortify: [-2.6, 0],
  };
  const budgetOf = (cost, rarity, ability) => statBudget(cost, rarity) - (ability ? abilityCost[ability.id][0] + abilityCost[ability.id][1] * (ability.n ?? 0) : 0);
  for (const [faction, block] of Object.entries(designs)) {
    for (const line of block.trim().split('\n')) {
      const [rawId, name, cost, rarity, archetype, abilityCode, abilityName, look] = line.split('|');
      const id = rawId.replace('*', '');
      const [abilityId, amount] = abilityCode.split(':');
      const ability = abilityId ? { id: abilityId, name: abilityName, ...(amount ? { n: Number(amount) } : {}) } : null;
      const budget = budgetOf(Number(cost), rarityCode[rarity], ability);
      const power = Math.max(1, Math.round(budget * temper[faction] / powerWorth));
      const life = Math.max(1, Math.round(budget - power * powerWorth));
      const wave = 1, starter = rawId.startsWith('*');
      cards[id] = {
        name, faction, cost: Number(cost), power, life, rarity: rarityCode[rarity], archetype, look, wave, starter,
        art: ready[id] ?? 'placeholder/' + id + '.svg', portrait: { x:.5, y:ready[id] ? .38 : .42, zoom:1 },
        ...(ability ? { ability } : {}),
      };
    }
  }

  // Keep a collection or checkpoint on the rules it was saved with, even
  // when the next visit has no invitation parameters (e.g. a PWA shortcut).
  function returningHome() {
    if (typeof window==='undefined' || typeof document==='undefined') return false;
    try {
      const store=globalThis.Animyth?.portal?.storage ?? globalThis.localStorage;
      return JSON.parse(store.getItem('animyth.collection.v3'))?.wayHome?.step>0 ||
        JSON.parse(store.getItem('animyth.solo.v1'))?.wayHome===true;
    } catch { return false; }
  }
  const wayHomeEnabled = globalThis.location?.hostname === 'play.animyth.gg' || globalThis.AnimythWayHome === true ||
    (typeof process !== 'undefined' && process.env?.ANIMYTH_WAY_HOME === '1') ||
    (typeof location !== 'undefined' && new URLSearchParams(location.search).get('wayhome') === '1') || returningHome();
  if (wayHomeEnabled && typeof require === 'function') {
    require('./wayhome-cards.js');
    require('./wayhome-text.js');
    require('./wayhome-assets.js');
  }
  if (wayHomeEnabled) for (const [number, faction, name, rarity, cost, partner, archetype, weight, look, brief] of globalThis.AnimythHomeCards) {
    const id = name.toLowerCase(), text = globalThis.AnimythHomeText[id];
    if (cards[id] || !text?.ability || Object.keys(cards).length + 1 !== number) throw Error('Invalid legend ' + name);
    const ability = { id: 'home_' + id, name: text.ability.name, brief };
    abilityCost[ability.id] = [weight, 0];
    const budget = budgetOf(cost, rarity, ability);
    const power = Math.max(1, Math.round(budget * temper[faction] / powerWorth));
    const life = Math.max(1, Math.round(budget - power * powerWorth));
    cards[id] = { number, name, cost, faction, rarity, power, life, partner, archetype, look, ability, wave: 2, starter: false,
      art: globalThis.AnimythHomeAssets?.[id]?.art ?? 'placeholder/' + id + '.svg', portrait: { x:.5, y:.38, zoom:1 } };
  }

  // In the browser each painting's address carries its fingerprint (art-stamps.js), so a repainted card shows at once.
  if (globalThis.AnimythStamp) for (const card of Object.values(cards)) card.art = globalThis.AnimythStamp(card.art);

  const playable = Object.keys(cards);
  const starters = playable.filter(id => cards[id].starter);
  const starterDeck = ['ombi', 'askefroe', 'cindrel', 'pipple', 'skifer', 'mossum', 'rillik', 'halowl', 'tuffel', 'bulo', 'agerly', 'kazrith'];

  // Five Keepers, fought in order. Each deck has one plan. The starter deck wins about 58, 51, 50, 46 and 41 percent
  // against them in turn (simulated, the computer on both sides), so each Keeper is a little harder than the one before.
  const keepers = [
    { id: 'ash', name: 'Keeper of Ash', deck: ['askefroe', 'cindrel', 'ombi', 'brazik', 'mossum', 'nubbin', 'revling', 'brontik', 'verdantler', 'slagmaw', 'ignarok', 'kazrith'] },
    { id: 'tide', name: 'Warden of the Tide', deck: ['pipple', 'murkit', 'rillik', 'veilet', 'glintfin', 'plumm', 'bulo', 'nyxie', 'olumo', 'keluma', 'agerly', 'thalmora'] },
    { id: 'stone', name: 'Warden of Stone', deck: ['pebblo', 'nubbin', 'skifer', 'mossum', 'rillik', 'ironhide', 'tuffel', 'verdantler', 'agerly', 'cindervale', 'prismane', 'aegisaur'] },
    { id: 'star', name: 'Keeper of Stars', deck: ['glimmo', 'murkit', 'ombi', 'halowl', 'plumm', 'brontik', 'raylynx', 'nyxie', 'prismane', 'vexara', 'lunessa', 'kazrith'] },
    { id: 'crown', name: 'The Shattered Crown', deck: ['cindrel', 'pipple', 'ombi', 'halowl', 'glintfin', 'mossum', 'tuffel', 'verdantler', 'vexara', 'prismane', 'aegisaur', 'kazrith'] },
  ];

  const lanes = ['west', 'bridge', 'east'];
  // One trait per lane, revealed in rounds 1, 2 and 3.
  const traits = {
    highground: { name: 'High Ground', text: 'Front units here have +1 Power.' },
    echo: { name: 'Echo Hall', text: 'Awakened units here have +2 Power.' },
    smallfolk: { name: 'Narrow Pass', text: 'Units that cost 2 or less have +1 Power here.' },
    giants: { name: 'Giant Steps', text: 'Units that cost 4 or more have +1 Power here.' },
    crown: { name: 'Crown Stone', text: 'This lane is worth 1 extra point.' },
    kinship: { name: 'Kindred Ground', text: 'A unit here has +1 Power while another of its realm is on your side.' },
    ashfall: { name: 'Ashfall', text: 'Units here take 1 extra damage in a clash.' },
    spring: { name: 'Clear Spring', text: 'Units here heal 2 Health at the start of each round.' },
    lonewolf: { name: 'Lone Watch', text: 'A unit alone on its side here has +2 Power.' },
  };

  // A place can bend one rule for both sides. The rule is told in one sentence and shown in the place itself.
  const placeRules = {
    grove: { name: 'Everything Grows', icon: 'leaf', lanes: ['West Root', 'Rootbridge', 'East Root'], text: 'A legend that lives through a round gains 1 Health.' },
    bastion: { name: 'Hold the Wall', icon: 'shield', lanes: ['West Tower', 'The Wall Walk', 'East Tower'], text: 'The front legend in every lane takes 1 less damage.' },
    lumen: { name: 'High Noon', icon: 'lumen', lanes: ['Morning Stair', 'Noon Stair', 'Evening Stair'], text: 'In the last round, every lane is worth 1 more.' },
    veil: { name: 'Moon Shadow', icon: 'moon', lanes: ['West Cloister', 'Moonbridge', 'East Cloister'], text: 'A legend standing behind another has 1 more Power.' },
    tide: { name: 'Rising Tide', icon: 'wave', lanes: ['West Shoal', 'The Causeway', 'East Shoal'], text: 'Each round the tide washes one lane, west to east. Legends there swap front and back.' },
  };

  // An Awakener's gifts: one for the start of a match (dawn), one that holds all match long (heart) and one for the
  // last round (dusk). Every gift is worth about the same; a build is a way to play, not a way to be stronger.
  // tools/gift-sim.cjs measures each one over simulated matches; keep them within a few points of each other.
  const gifts = {
    dawn: {
      kindle: { name: 'Kindled', icon: 'bolt', text: 'You have 1 more Energy in round 1.' },
      scout: { name: 'Scout', icon: 'stack', text: 'You start with 1 more card in your hand.' },
      caller: { name: 'Caller', icon: 'awaken', text: 'You start with 1 more Awakening, and the first legend you awaken has 1 more Power.' },
      warded: { name: 'Warded', icon: 'heart', text: 'The first legend you play in a match has 1 more Health.' },
      bold: { name: 'Bold', icon: 'sword', text: 'The first legend you play in a match has 1 more Power and 1 more Health.' },
    },
    heart: {
      kin: { name: 'Kin of the Realm', icon: 'spark', text: 'Legends of your own realm have 1 more Health when you play them, and the first one has 1 more Power.' },
      vanguard: { name: 'Vanguard', icon: 'sword', text: 'From round 3, your front legend in the middle lane has 1 more Power.' },
      mender: { name: 'Mender', icon: 'heart', text: 'When a round starts, your most hurt legend heals 2 Health.' },
      wakeful: { name: 'Wakeful', icon: 'awaken', text: 'A legend you awaken gains 1 more Health.' },
      steadfast: { name: 'Steadfast', icon: 'shield', text: 'A legend that costs 3 or more has 1 more Health when you play it alone in a lane.' },
    },
    dusk: {
      tiebreaker: { name: 'Final Push', icon: 'crown', text: 'In the last round, every lane where you have a legend counts 2 more Power for you.' },
      rally: { name: 'Last Rally', icon: 'bolt', text: 'In the last round you have 1 more Energy and draw 2 more cards.' },
      encore: { name: 'Encore', icon: 'awaken', text: 'In the last round, legends you play have 2 more Power and 1 more Health.' },
      crowned: { name: 'Crowned', icon: 'crown', text: 'In the last round, every lane you win is worth 1 more, and the middle lane 2 more.' },
      stand: { name: 'Last Stand', icon: 'sword', text: 'In the last round, your front legend in each lane has 1 more Power.' },
    },
  };
  // What a player has from the start, and how many wins open the other two.
  // The Awakener's Call: one a match, laid on a bridge in secret with the cards and shown with them.
  // `from` is the round a Call opens in; it is the one knob the balance test turns (tools/gift-sim.cjs).
  const calls = {
    guard: { name: 'Guard', from: 2, text: 'Your legends on this bridge cannot fall this round. They are left with 1 Health.' },
    twin: { name: 'Twin Strike', from: 2, n: 2, text: 'Your front legend on this bridge has 2 more Power and strikes twice this round. What is left over hits the legend behind.' },
    restore: { name: 'Restore', from: 2, n: 1, text: 'Your legends on this bridge gain 1 Health and are healed to full before they fight.' },
    gale: { name: 'Gale', from: 2, n: 3, text: 'The enemy\'s front legend on this bridge has 3 less Power this round.' },
    // A chapter's Call: opened by playing ten rival matches in that chapter, and open to everyone once the chapter is over.
    crest: { name: 'Crest', from: 2, n: 1, chapter: 1, text: 'For the rest of the match, this bridge is worth 1 more each time you win it.' },
  };
  // The Forge: a hero's own artifact, turned on three wheels and named on two. Every combination is painted (tools/forge-art.mjs).
  const forge = {
    materials: { gold: 'Gold', silver: 'Moon-silver', crystal: 'Crystal', oak: 'Old oak', stone: 'Rune-stone', pearl: 'Pearl', copper: 'Copper', starglass: 'Starglass' },
    shapes: { owl: 'Owl', key: 'Key', horn: 'Horn', lantern: 'Lantern', compass: 'Compass', feather: 'Feather', bell: 'Bell', hourglass: 'Hourglass', dragon: 'Dragon', star: 'Star' },
    realms: ['ember', 'tide', 'grove', 'veil', 'bastion', 'lumen'],
    names: [['Dawn', 'Ember', 'Storm', 'Moon', 'Star', 'Root', 'Tide', 'Iron', 'Bright', 'Whisper', 'Thunder', 'Glimmer'], ['song', 'heart', 'keeper', 'spark', 'wish', 'watcher', 'call', 'light', 'bloom', 'guard']],
  };
  // Outfits for the Awakener. A hero's own realm outfit is the look they start in. The others are earned:
  // a realm's outfit by healing that realm, the wild ones in the leagues, and any of them, rarely, from a pack.
  const outfits = {
    ember: { name: 'Ember Coat', rarity: 'rare', realm: 'ember' }, tide: { name: 'Tide Coat', rarity: 'rare', realm: 'tide' },
    grove: { name: 'Leaf Cloak', rarity: 'rare', realm: 'grove' }, veil: { name: 'Star Cloak', rarity: 'rare', realm: 'veil' },
    bastion: { name: 'Shield Mantle', rarity: 'rare', realm: 'bastion' }, lumen: { name: 'Sun Robe', rarity: 'rare', realm: 'lumen' },
    dragonscale: { name: 'Dragonscale', rarity: 'epic', league: 'gold', rival: 2 },
    // A chapter's outfit is won in rival matches, a piece a week. It is never in a pack.
    wavecrest: { name: 'Wavecrest', rarity: 'epic', chapter: 1 }, stormfeather: { name: 'Stormfeather', rarity: 'epic', chapter: 2 },
    starborn: { name: 'Starborn', rarity: 'legendary', league: 'legend', rival: 4 },
  };
  // The leagues. Until matches against other players exist, a league is reached by battles won.
  const leagues = [{ id: 'bronze', name: 'Bronze League', wins: 0 }, { id: 'silver', name: 'Silver League', wins: 5 }, { id: 'gold', name: 'Gold League', wins: 12 },
    { id: 'crystal', name: 'Crystal League', wins: 24 }, { id: 'legend', name: 'Legend League', wins: 40 }];
  const giftSlots = [['dawn', 0, 'Dawn gift', 'At the start of a match'], ['heart', 3, 'Heart gift', 'All match long'], ['dusk', 8, 'Dusk gift', 'In the last round']];

  // Keep the original deck budgets and saved matches stable. The match selects
  // these faces explicitly, including during a replay or a server resume.
  const bridgeAbilities = {
    swashle: { id: 'exchange', name: 'Crosscurrent' },
    harbrook: { id: 'haven', name: 'Harbour Light', n: 2 },
    gatelin: { id: 'gateblock', name: 'Hold Fast', n: 2 },
    pyrrit: { id: 'spark', name: 'Spark Trail', n: 2 },
    mirrow: { id: 'reflect', name: 'Afterglow', n: 2 },
    zipzap: { id: 'arc', name: 'Arc', n: 1 },
    gloamer: { id: 'glimpse', name: 'Eavesdrop' },
    flarrow: { id: 'letter', name: 'Special Delivery' },
  };
  function bridgeCard(id, bridges = false) {
    const card = cards[id];
    if (!bridges || !Object.hasOwn(bridgeAbilities, id)) return card;
    return { ...card, ability: bridgeAbilities[id], power: id === 'pyrrit' ? 2 : card.power };
  }
  globalThis.Animyth = { ...globalThis.Animyth, wayHomeEnabled, cardBudget: budgetOf, gifts, giftSlots, calls, forge, outfits, leagues, placeRules, cards, bridgeCard, bridgeAbilities, factions, rarities, finishes, editions, playable, starters, starterDeck, keepers, lanes, traits };
})();
