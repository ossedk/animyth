// A signature attack for every legend that has no hand-staged finisher in arena.mjs. Each is written from who the
// creature is: the thing it fights with (battle-relics), the way that thing travels, the stroke it lands with and what
// it leaves behind. No two legends share the same three, and the test beside this file keeps it that way.
//
// id | name | thing count size | travel | stroke | aftermath
const lines = `
ombi | Ember Leap | flame 5 .30 | orbit | claws | scorch
askefroe | Cinder Jab | coal 4 .24 | skip | flick | embers
cindrel | Cinder Pounce | coal 3 .26 | fan | claws | scorch
pyrrit | Paper-Ash Dive | leaf 7 .24 | spiral | cross | embers
sootling | Pebble Hug | coal 1 .52 | slam | hoop | smoke
flarrow | Swallow Streak | spark 6 .26 | swarm | thrust | embers
brazik | Coal Toss | coal 5 .28 | drop | upper | scorch
kindra | Lantern Warmth | lantern 1 .50 | boomerang | crescent | embers
emberhorn | Glass Horns | horn 2 .52 | guard | upper | cracks
tindertusk | Smoulder Gore | tusk 2 .50 | guard | cross | scorch
ashwing | Warm Ashfall | feather 7 .34 | drop | whip | smoke
forgepup | Riveted Bite | rivet 6 .24 | ring | bite | sparks
magmole | Tunnel Burst | shard 6 .36 | rise | claws | cracks
cairnflare | Bonfire Stack | cobble 5 .34 | orbit | hammer | scorch
slagmaw | Lava Gulp | drop 4 .36 | fan | bite | scorch
pyrelisk | Flame Lash | scale 6 .28 | spiral | whip | embers
furnax | Bellows Blast | bellows 1 .66 | guard | hoop | smoke
embermane | Blazing Charge | flame 9 .30 | guard | claws | scorch
snuffin | Hidden Coal | feather 3 .32 | orbit | flick | smoke
kettlekit | Boiling Over | kettle 1 .54 | boomerang | whip | steam
scuttlejaw | Split Ember | scale 2 .36 | ring | bite | embers
sparrax | Tong Clamp | tongs 2 .58 | ring | cross | sparks
flintail | Flint Strike | flint 5 .30 | skip | crescent | sparks
searloom | Golden Stitch | needle 4 .52 | swarm | thrust | sparks
kilnbat | Kiln Vents | brick 6 .26 | spiral | crescent | scorch
orryx | Anvil Brow | anvil 1 .82 | slam | hammer | cracks

revling | Riptide Dash | fin 3 .34 | skip | thrust | splash
bulo | Rolling Pearl | bubble 7 .36 | orbit | hoop | splash
rillik | Rill Dash | drop 5 .28 | skip | crescent | splash
glintfin | Glacier Snap | crystal 6 .34 | rise | cross | frost
dribble | Tadpole Plop | drop 1 .56 | slam | flick | splash
pipple | Bubble Burst | bubble 5 .30 | burst | spread | splash
murl | Shell Spin | shell 1 .54 | boomerang | hoop | foam
skimmit | Pond Skip | drop 6 .20 | skip | spread | foam
brinket | Coral Shield Bash | shield 1 .62 | guard | upper | foam
lapwyn | Spray Glide | feather 5 .30 | fan | crescent | splash
coralump | Reef Growth | coral 6 .42 | rise | hammer | foam
swashle | Own Wave | bubble 9 .24 | skip | whip | splash
mistrel | Sea-Mist Plume | feather 6 .36 | ring | whip | steam
tidewhisk | Kelp Whiskers | rope 3 .34 | spiral | claws | splash
keluma | Kelp Bells | bell 4 .34 | orbit | whip | foam
surgefin | Breaking Fins | fin 5 .42 | rise | bite | splash
nautilux | Spiral Chart | star 7 .26 | spiral | helix | foam
harbrook | Drop Anchor | anchor 1 .84 | slam | thrust | cracks
tovo | Boot Scoot | boot 1 .52 | skip | flick | bubbles
skifflet | Paddle Slap | paddle 1 .64 | boomerang | crescent | splash
reedpip | Puddle Stomp | boot 2 .36 | drop | spread | splash
brinebud | Whistle Twirl | starfish 3 .38 | boomerang | helix | bubbles
dabbin | Mud Skitter | drop 7 .22 | swarm | upper | bubbles
slipwake | Foam Flippers | bubble 6 .26 | fan | cross | foam
tollfin | Ticket Punch | ticket 5 .32 | fan | thrust | bubbles
moorla | Mooring Pull | rope 2 .46 | ring | hoop | splash
deepchorus | Conch Call | shell 3 .42 | guard | helix | foam

mossum | Branch Swing | leaf 8 .28 | orbit | crescent | leaves
agerly | Acorn Swirl | acorn 5 .30 | orbit | upper | leaves
spriggle | Two-Leaf Twirl | leaf 2 .44 | boomerang | helix | leaves
nubbin | Acorn Bonk | acorn 1 .60 | slam | flick | leaves
mothlet | Dandelion Drift | seed 8 .30 | swarm | crescent | pollen
budlow | Peek and Pop | bud 1 .56 | burst | spread | petals
thornip | Thorn Flick | thorn 7 .34 | fan | spread | leaves
loamy | Mushroom Bop | mushroom 3 .36 | drop | hoop | dust
fernwick | Dew Lantern | lantern 1 .46 | orbit | hoop | pollen
burrowl | Bark-Feather Dive | feather 5 .36 | rise | claws | leaves
barkbit | Birch Curl | curl 4 .32 | skip | bite | leaves
hollo | Firefly Hollow | orb 8 .20 | swarm | hoop | pollen
mulchin | Autumn Heap | leaf 9 .26 | drop | claws | dust
briarback | Bramble Rush | thorn 6 .42 | guard | cross | petals
willowisp | Willow Seedfall | seed 7 .32 | drop | helix | pollen
grumroot | Old Root Knock | root 5 .50 | rise | upper | cracks
mosshorn | Meadow Ram | flower 6 .30 | guard | hammer | petals
thicketusk | Living Hedge | bud 6 .30 | ring | hammer | leaves
dewlap | Silver Raindrop | drop 1 .44 | drop | whip | splash
burrby | Burr Cling | thorn 9 .22 | ring | flick | leaves
loftling | Twig-Tail Swoop | leaf 4 .30 | fan | cross | leaves
bramblet | Blackberry Volley | berry 5 .30 | fan | bite | petals
fiddlefern | Fiddlehead Bow | fern 3 .44 | spiral | upper | pollen
mulberryn | Peapod Rocker | pea 3 .42 | skip | crescent | leaves
ringrove | Ring of Years | timber 3 .46 | orbit | hoop | leaves
canopaw | Great Leaf Paws | leaf 2 .74 | ring | hammer | petals

plumm | Plum Bubble | bubble 4 .38 | swarm | whip | smoke
wispin | Paper Lantern | lantern 3 .30 | swarm | hoop | smoke
murkit | Shadow Pounce | paw 5 .32 | skip | claws | smoke
noxlet | Dusk Wrap | silk 4 .38 | ring | cross | smoke
lullamoth | Sleepy Wing Dust | plume 6 .32 | spiral | hoop | stardust
duskit | Smoke Tail | paw 3 .34 | orbit | whip | smoke
shadeling | Shadow Pinch | silk 3 .32 | rise | bite | smoke
veilet | Drifting Silk | silk 7 .34 | swarm | helix | stardust
hushwing | Silent Swoop | plume 5 .40 | drop | claws | smoke
gloamer | Dusk Rush | paw 4 .28 | fan | thrust | smoke
inkmaw | Ink Bite | ink 7 .28 | fan | whip | ink
umbrette | Parasol Twirl | parasol 1 .66 | boomerang | helix | stardust
nyxie | Crescent Dive | moon 1 .60 | slam | crescent | stardust
phantusk | Unseen Tusks | tusk 2 .56 | ring | upper | smoke
creptile | Dark-Side Drop | scale 5 .26 | drop | bite | ink
eclipsa | Black Sun | darksun 1 .58 | guard | crescent | stardust
moonmask | Pale Mask | mask 3 .44 | orbit | cross | smoke
sootveil | Velvet Curtain | curtain 2 .60 | ring | spread | smoke
silkin | Sealed Letter | letter 4 .34 | boomerang | thrust | stardust
mimble | Cloak of Ears | silk 2 .52 | guard | flick | dust
quillow | Midnight Quills | quill 7 .40 | fan | cross | ink
hushkin | Bell Tufts | bell 2 .36 | swarm | hoop | stardust
sablefin | Manta Shade | fin 2 .66 | spiral | crescent | ink
veloura | Silver Button | button 1 .56 | skip | hoop | stardust
moonstitch | Moon Needle | needle 6 .46 | drop | cross | stardust

skifer | Shield Charge | slab 3 .42 | guard | hammer | cracks
pebblo | Boulder Bump | cobble 1 .62 | skip | upper | dust
cobbit | Cobble Roll | cobble 6 .28 | spiral | hoop | dust
rivvet | Tighten | wrench 1 .60 | boomerang | crescent | sparks
tinkit | Wind-up | key 1 .56 | spiral | thrust | sparks
gravlet | Gravel Rattle | cobble 9 .18 | swarm | claws | dust
latchkin | Ring of Keys | key 5 .32 | orbit | flick | sparks
bulwink | Little Fort | tower 3 .42 | rise | hoop | dust
slabbo | Shoulder Check | slab 1 .74 | slam | upper | dust
ironhide | Horn Rush | plate 4 .38 | guard | thrust | sparks
mortarr | Wet Mortar | brick 5 .34 | rise | hammer | dust
gatelin | Portcullis | gate 1 .92 | drop | spread | cracks
anvilon | Forge Beat | hammer 1 .72 | slam | cross | sparks
turrum | Tower Topple | tower 1 .78 | boomerang | hammer | dust
cragmaw | Rock Bite | tooth 6 .36 | ring | bite | cracks
buttress | Shore Up | buttress 2 .58 | rise | thrust | dust
rampor | Banner March | banner 3 .52 | guard | crescent | dust
clapper | Bronze Toll | bell 1 .66 | guard | hoop | sparks
wicket | Cork Wedge | cork 5 .30 | fan | flick | dust
pennykin | Coin Flip | coin 4 .28 | drop | flick | sparks
mortice | Turn the Lock | key 1 .70 | ring | helix | cracks
plumbob | True Line | plumb 1 .58 | drop | thrust | dust
rivetusk | Rivet Volley | rivet 7 .24 | fan | upper | sparks
cairnox | Weighing Pans | scales 2 .56 | drop | hoop | dust
archonel | Keystone Arch | arch 1 .96 | drop | hammer | cracks
marn | Cobbler’s Patch | thimble 3 .36 | skip | helix | sparks

olumo | Whistle Dive | sun 1 .52 | slam | whip | glitter
brontik | Rolling Thunder | bolt 5 .42 | drop | hammer | static
glimmo | Lantern Dive | lantern 1 .54 | slam | spread | glitter
twinkit | Glitter Prints | glint 8 .24 | skip | claws | glitter
lumlet | Share the Flame | candle 3 .38 | orbit | upper | embers
zipzap | Never Still | bolt 7 .24 | swarm | cross | static
dawnlet | Sunrise Song | note 5 .30 | fan | crescent | glitter
beamish | Window Light | sun 3 .30 | skip | flick | glitter
prismew | Rainbow Fur | prism 5 .32 | fan | claws | rainbow
halowl | Halo Sweep | halo 2 .54 | boomerang | hoop | glitter
voltik | Whisker Jolt | bolt 3 .34 | spiral | flick | static
raylynx | Sunray Ears | sun 5 .28 | spiral | claws | glitter
glintor | Mirror Shield | shield 1 .72 | guard | thrust | rainbow
stellit | Falling Wish | star 1 .64 | drop | helix | glitter
lanternaut | Guide Light | lantern 2 .42 | guard | crescent | glitter
thundrum | Thunderclap | drum 1 .74 | slam | hoop | static
corusk | Painful Glare | crystal 7 .28 | spiral | whip | rainbow
lenslet | Burning Glass | lens 1 .62 | guard | flick | glitter
filament | Glow Thread | orb 5 .22 | spiral | whip | glitter
sundial | Noon Shadow | sun 1 .66 | ring | crescent | glitter
prismill | Glass Wings | prism 6 .34 | ring | spread | rainbow
sunspool | Unspooled Light | spool 1 .50 | boomerang | whip | glitter
choriel | Three-Note Chord | note 3 .46 | orbit | helix | glitter
talora | Tail Sun | sun 1 .62 | boomerang | claws | glitter
daybreak | Tuning Forks | fork 5 .56 | drop | spread | rainbow`;

export const travels = ['fan','orbit','drop','rise','ring','skip','spiral','boomerang','slam','burst','guard','swarm'];
export const strokes = ['claws','cross','crescent','upper','thrust','hoop','bite','whip','hammer','spread','helix','flick'];
export const aftermaths = ['scorch','embers','smoke','cracks','sparks','steam','splash','foam','frost','bubbles','leaves','pollen','petals','dust','stardust','ink','glitter','static','rainbow'];

export const signatures = Object.fromEntries(lines.trim().split('\n').filter(Boolean).map(line => {
  const [id,name,thing,travel,stroke,after] = line.split('|').map(part => part.trim());
  const [kind,count,size] = thing.split(' ');
  return [id,{ id,name,thing:kind,count:+count,size:+size,travel,stroke,after }];
}));

// The names of the moves that are staged by hand in arena.mjs.
const staged = {
  scoriax:'Molten Coil', vulkit:'Back-Fire', coalossus:'Furnace Hammer', ignarok:'Pride Roar', solfurn:'Rebirth Dive', kazrith:'Wings of Fire', calderon:'The Mountain Wakes',
  ondeel:'Riptide Lash', pearlback:'Pearl Cannon', glacielle:'Winter’s Seal', marrowave:'The Breaker', abyssoth:'Lure and Jaws', thalmora:'Maelstrom', leviarch:'The Drowned Bell',
  cindervale:'Wing Dust', petalynx:'Thorn Pounce', verdantler:'Crown of the Wood', oldbough:'Rootbound', sylvara:'Bloom Lance', heartwood:'The First Tree', yggrum:'World-Root',
  vexara:'Shroud of Blades', mirrow:'Broken Mirror', somnol:'Heavy Dream', revenor:'Soul Siphon', noctilus:'Night Wing', umbralisk:'Three Heads', lunessa:'Moonfall', nihilune:'The Hush',
  tuffel:'Wall and Fist', keystone:'Keystone', gearling:'Overclock', wardstone:'Rune Ward', colossum:'Aftershock', bastior:'Shield Wall', aegisaur:'The Lock', citadrel:'Siege',
  solette:'Jar of Dawn', auroram:'Northern Crown', prismane:'Prism', heliora:'Feather Fan', zenithar:'Eclipse Talon', astralon:'Star-Forged', solarch:'Noon', novaryn:'Nova Storm',
};
export const moveName = id => signatures[id]?.name ?? staged[id];

// The hand-staged forty-five have their blow in arena.mjs. This is what they send when they use their ability instead.
const castLines = `
scoriax | scale 4 .34 | orbit | embers
vulkit | cobble 3 .36 | drop | embers
coalossus | hammer 1 .74 | slam | cracks
ignarok | flame 7 .34 | ring | embers
solfurn | feather 7 .36 | drop | embers
kazrith | flame 5 .44 | fan | scorch
calderon | coal 5 .46 | drop | cracks
ondeel | rope 2 .46 | boomerang | splash
pearlback | pearl 1 .54 | boomerang | bubbles
glacielle | crystal 5 .40 | drop | frost
marrowave | shell 2 .56 | skip | splash
abyssoth | orb 1 .46 | orbit | ink
thalmora | drop 7 .32 | ring | splash
leviarch | bell 1 .80 | drop | foam
cindervale | plume 5 .36 | swarm | pollen
petalynx | petal 6 .32 | boomerang | petals
verdantler | antler 2 .60 | guard | leaves
oldbough | root 3 .56 | rise | leaves
sylvara | flower 5 .36 | spiral | petals
heartwood | seed 5 .44 | orbit | pollen
yggrum | timber 1 .76 | slam | leaves
vexara | silk 5 .42 | fan | smoke
mirrow | lens 2 .48 | boomerang | glitter
somnol | moon 2 .46 | swarm | stardust
revenor | lantern 2 .44 | spiral | smoke
noctilus | plume 7 .38 | ring | stardust
umbralisk | mask 3 .46 | fan | ink
lunessa | moon 3 .50 | drop | stardust
nihilune | darksun 1 .72 | drop | ink
tuffel | gate 1 .80 | rise | dust
keystone | arch 1 .74 | rise | dust
gearling | gear 4 .38 | spiral | sparks
wardstone | slab 2 .56 | rise | cracks
colossum | cobble 4 .48 | drop | dust
bastior | banner 2 .64 | rise | dust
aegisaur | shield 3 .54 | orbit | sparks
citadrel | brick 6 .34 | drop | dust
solette | candle 2 .44 | swarm | glitter
auroram | curl 3 .42 | ring | rainbow
prismane | prism 4 .40 | orbit | rainbow
heliora | feather 5 .38 | fan | glitter
zenithar | darksun 1 .56 | slam | glitter
astralon | star 5 .38 | ring | stardust
solarch | sun 1 .80 | drop | glitter
novaryn | star 7 .32 | burst | rainbow`;
const casts = Object.fromEntries(castLines.trim().split('\n').map(line => {
  const [id,thing,travel,after] = line.split('|').map(part => part.trim()), [kind,count,size] = thing.split(' ');
  return [id,{ id,thing:kind,count:+count,size:+size,travel,after }];
}));
// The thing, the road and the aftermath that belong to a legend, whichever way it fights.
export const ownOf = id => signatures[id] ?? casts[id];

// What the thing is made of, for the ear.
const materials = {
  stone:'coal shard cobble slab brick tower arch buttress tooth flint', metal:'rivet plate bell shield gate anchor wrench key gear anvil hammer coin plumb scales kettle tongs thimble fork spool lens button whistle needle',
  wood:'acorn root timber cork paddle antler curl horn tusk drum seed fern pea berry bud', paper:'feather plume leaf petal letter quill ticket silk curtain banner parasol mask flower paw boot rope bellows mushroom thorn scale',
  water:'drop ink bubble fin shell coral starfish pearl', glass:'crystal prism star glint halo moon note orb lantern candle sun darksun', spark:'flame spark bolt',
};
const madeOf = Object.fromEntries(Object.entries(materials).flatMap(([name,things]) => things.split(' ').map(thing => [thing,name])));
export const materialOf = id => madeOf[ownOf(id)?.thing];

const smooth = x => { const t = Math.min(1,Math.max(0,x)); return t*t*(3-2*t); };
// Where thing `i` of `n` is, at share `u` of its way. Every road ends at the enemy at u = 1.
// `s` holds plain numbers in the fighters' own frame: `f` forward (0 the attacker, 1 the enemy), `a` across, `h` height.
export function roadOf(travel, i, n, u, side = 1) {
  const mid = n > 1 ? i/(n-1)*2-1 : 0, turn = i/n*Math.PI*2, end = 1-u, dart = u*u*(1.7-.7*u);
  switch (travel) {
    case 'fan': return { f:dart, a:(mid*.85+(n === 1 ? .3*side : 0))*Math.sin(Math.min(1,u*1.15)*Math.PI)*.9, h:.62+Math.sin(u*Math.PI)*(.34+.2*Math.abs(mid)) };
    case 'orbit': { const go = smooth((u-.58)/.42), r = .62*smooth(u/.25)*(1-go), w = turn+u*7.5*side; return { f:go, a:Math.cos(w)*r, h:.62+.24*Math.sin(w*1.5)*(1-go)+.35*Math.sin(go*Math.PI), z:Math.sin(w)*r }; }
    case 'drop': { const fall = smooth((u-i/n*.34)/.66)**1.6; return { f:1+(1-fall)*.10*mid, a:mid*.52*(1-fall*.62), h:.42+2.5*(1-fall) }; }
    case 'rise': { const up = smooth((u-.25-i/n*.3)/.42); return { f:1, a:Math.cos(turn)*.52, h:-.42+.74*up*(1+.18*Math.sin(up*Math.PI)), z:Math.sin(turn)*.40-.16 }; }
    case 'ring': { const shut = u**2.4, w = turn+u*2.6*side, r = 1.05*smooth(u/.3)*(1-shut)+.16; return { f:1, a:Math.cos(w)*r, h:.60+.16*Math.sin(w*2), z:Math.sin(w)*r }; }
    case 'skip': { const own = Math.min(1,Math.max(0,(u-i/n*.28)/.72)); return { f:own, a:mid*.40*(1-own*.7), h:.16+Math.abs(Math.sin(own*Math.PI*3))*.52*(1-own*.35)+.34*own**4 }; }
    case 'spiral': { const own = Math.min(1,Math.max(0,(u-i/n*.22)/.78)), w = turn+own*11*side, r = .40*Math.sin(own*Math.PI)**.7; return { f:own**1.5, a:Math.cos(w)*r, h:.62+Math.sin(w)*r }; }
    case 'boomerang': return { f:dart, a:(.95+.22*i)*side*(i%2 ? -1 : 1)*Math.sin(u*Math.PI), h:.62+.22*Math.sin(u*Math.PI) };
    case 'slam': { const up = smooth(u/.62), down = Math.max(0,(u-.68)/.32)**2.2; return { f:.25+.75*smooth(u/.75), a:mid*.4, h:.7+1.35*up*(1-down)-.12*down }; }
    case 'burst': return { f:smooth((u-.35)/.65), a:mid*.16, h:.62+.10*Math.sin(u*18+i)*end };
    case 'guard': { const push = smooth((u-.62)/.38), open = smooth(u/.35); return { f:.24+.70*push, a:mid*.55*open*(1-push*.55), h:.60+(n > 3 ? .30*Math.cos(turn)*open : 0) }; }
    default: { const own = u**1.35, w = i*2.4; return { f:own, a:(Math.sin(u*9+w)*.42+Math.cos(u*5.3+w*2)*.22)*Math.sin(u*Math.PI)**.6, h:.62+(Math.sin(u*7.1+w*1.7)*.34)*Math.sin(u*Math.PI)**.6 }; }
  }
}
// Whether a thing tumbles, spins like a wheel, or points the way it goes.
export const bearingOf = { thorn:'point', needle:'point', quill:'point', feather:'point', plume:'point', fin:'point', horn:'point', tusk:'point', bolt:'point', flint:'point', plumb:'hang', bell:'hang', lantern:'hang', gate:'hang', arch:'hang', scales:'hang', tower:'hang', buttress:'hang', banner:'hang', curtain:'hang', shield:'face', mask:'face', button:'face', lens:'face', sun:'wheel', darksun:'wheel', star:'wheel', glint:'wheel', gear:'wheel', halo:'wheel', timber:'wheel', starfish:'wheel', parasol:'wheel', candle:'hang', mushroom:'hang', anvil:'hang', kettle:'hang', coral:'hang', root:'hang', drum:'hang', slab:'face', plate:'face', moon:'face' };
