import { homeLines } from './way-home-moves.mjs';

// Four local key poses per legend, layered over its limb rig. Times are hundredths
// of one swing: first beat, windup, contact (59), release. Poses are pitch,
// yaw, bank in degrees. Negative pitch raises the chin. Contact stays on axis.
// The last field is a sound direction for the offline effects session.
const takes = `
ombi 15 39 74   4,-6,2 -9,12,-5 6,1,1 -3,-7,4 | tiny cinder hop, double dry spark pop
askefroe 22 44 79   3,6,3 -5,19,6 5,-3,-3 1,-9,-5 | ash scamper and hot paw swipe
revling 11 31 71   -4,9,-12 6,-16,13 -7,0,-5 3,12,-11 | wet flick into ice fizz
mossum 18 42 76   3,-7,-5 -8,-15,3 4,2,-2 3,8,-5 | leafy owl wingbeat and seed knock
plumm 14 33 82   4,-5,-9 -11,9,16 5,0,7 -5,-11,-13 | soft rising plum bubble burst
skifer 23 47 73   -2,5,0 -6,8,2 9,-1,-1 4,-3,0 | slate shell grinding into a crack
bulo 16 37 84   -4,0,8 7,-8,-16 8,0,13 -6,12,23 | rubbery bubble roll and soft glug
tuffel 13 43 78   3,-4,-1 -12,-8,-5 10,0,2 6,4,3 | granite knuckle thud and dust
olumo 18 34 71   -3,7,-4 -12,17,-15 13,0,3 5,-8,12 | bright whistle dive into glass sparkle
agerly 24 45 76   0,-12,-4 -5,-25,-7 2,3,2 4,13,6 | acorn swirl and wooden tap
vexara 12 35 83   -5,11,7 1,-22,-9 -6,0,-5 3,17,14 | shadow ribbon slicing air
kazrith 20 46 81   -4,-6,5 -14,-12,8 11,0,1 9,6,-5 | deep volcanic blast and gravel
rillik 14 41 72   4,5,7 -8,-13,-18 5,2,4 -3,11,12 | tide pup squeak and spray
brontik 21 45 70   5,3,-2 8,-9,3 -4,1,-1 -6,4,-2 | heavy hoof scrape and shell ram
glintfin 17 36 78   -4,-10,11 6,17,-21 -4,0,6 7,-13,15 | crystal fin ring over water
cindervale 19 43 81   -7,11,9 -9,22,-12 4,-1,-4 -1,-16,11 | broad flame wing cut
cindrel 12 40 71   3,7,-4 -6,-8,2 5,1,3 -2,5,-4 | quick hot yip over fine sand
pyrrit 22 36 75   2,-9,9 -15,-17,13 12,0,-4 3,12,-12 | whistling ember dive
sootling 13 42 77   2,8,4 -4,-13,-6 5,0,4 -3,6,-6 | soot puff with bright coal snap
flarrow 15 32 79   3,-7,-10 -7,18,17 -1,0,5 5,-20,-12 | fletching hiss into red spark
brazik 19 39 82   -3,-10,1 -7,-21,-8 4,2,3 5,14,7 | brass paw rake
kindra 12 31 73   -3,10,-4 5,-15,6 -7,0,-3 -5,9,-7 | kindling sticks snapping twice
emberhorn 23 46 81   4,4,0 11,7,3 -6,-1,-2 -8,-3,-3 | low horn knock with ember hiss
scoriax 17 40 78   -3,17,-11 -8,-28,14 4,1,-4 6,24,-13 | rattling lava scales and whip
tindertusk 18 44 73   2,-8,5 9,-13,6 -8,0,-3 -5,8,-2 | tusk scrape into fire grunt
ashwing 21 39 82   4,6,-12 -10,15,-18 7,1,3 -6,-14,18 | silent owl rush and warm ash
forgepup 14 38 71   6,-6,3 -10,8,-6 7,1,2 -6,3,-5 | puppy bark followed by anvil clank
magmole 13 47 74   5,7,4 13,-11,-3 -9,0,0 -8,6,4 | digging scratches then molten pop
cairnflare 24 45 78   1,-7,-2 -8,-19,-8 7,1,2 4,10,5 | hot rocks knocking together
vulkit 10 34 72   -2,6,-7 3,-19,8 1,1,-3 -8,11,-8 | fox yip over a match flare
slagmaw 21 43 83   -4,8,-2 -13,14,5 11,-2,-2 7,-7,-5 | heavy jaw crunch and lava burp
pyrelisk 13 38 71   -6,-14,8 5,31,-16 -5,-2,3 3,-22,14 | fiery snake whip snap
furnax 17 46 80   3,7,-4 -10,22,-7 6,-2,4 6,-14,7 | furnace rush and metal clang
coalossus 25 48 82   2,4,1 -11,9,3 10,0,-2 7,-6,-2 | massive coal boulder lands
ignarok 18 40 76   7,-4,1 -5,-16,6 6,2,-4 -4,12,-6 | deep burning hound bark
embermane 16 42 79   -4,-8,5 -8,-20,8 3,1,-4 4,15,-8 | lion snarl and hot claw sweep
solfurn 11 37 76   -4,-3,9 -12,14,19 6,0,-6 -3,-15,-15 | sunbird trill with hot air
calderon 22 47 84   -3,-6,1 -12,-14,-4 8,1,2 7,10,3 | caldera rumble and low boom

dribble 11 33 69   -4,7,-6 8,-13,13 -7,2,6 3,9,-14 | two water drops and plop
pipple 13 37 75   4,6,-3 -6,-10,6 5,0,-2 -5,5,-5 | pip squeak splash
murl 17 43 81   3,12,-5 -8,20,-14 6,1,6 4,-16,15 | purring bubble burst
skimmit 10 36 68   -4,-9,10 5,14,-19 1,0,4 3,-15,18 | skipping stones rapid ticks
brinket 18 44 72   3,-9,-6 -8,16,8 7,0,-3 -3,-8,-6 | tiny shell clatter
lapwyn 14 32 82   4,11,-7 -14,-10,20 9,0,8 -8,12,-12 | playful chirp and foamy splash
ondeel 21 45 83   2,-19,8 -7,29,-17 4,1,1 6,-23,14 | eel through deep water
coralump 23 46 78   -2,-5,-1 -8,-9,-4 9,0,2 6,6,4 | hollow reef thump with bubbles
swashle 19 38 73   6,-8,-13 -11,14,23 6,-1,6 -5,-9,-18 | curling wave slap
mistrel 12 40 80   1,7,11 -9,10,18 7,0,-4 -2,-12,-14 | shrill peep into mist
tidewhisk 14 39 76   4,8,2 -6,21,6 3,1,-4 5,-14,-5 | cat chirp and wet whisker snap
pearlback 22 45 83   2,7,-1 7,13,5 -5,0,1 -4,-8,-6 | porcelain shell resonance
keluma 18 42 85   -2,-9,4 -6,17,-6 3,2,-1 4,-16,7 | underwater chime wobble
surgefin 11 43 70   4,-11,15 -5,-22,22 1,0,-5 7,15,-19 | fin slicing white water
nautilux 20 37 82   -4,12,-13 7,24,-21 4,-3,7 -5,-16,21 | spiralling glass shell hum
harbrook 19 44 74   6,5,3 -9,-15,-5 6,2,2 3,12,4 | harbour timber knock
glacielle 17 41 77   -6,16,-7 -12,-24,18 8,2,-1 -1,21,-12 | ice sheet singing then crack
marrowave 24 45 81   4,-7,-5 -7,-26,-9 3,1,2 3,18,9 | rushing surf through bone
abyssoth 21 43 86   5,3,10 -12,13,16 9,1,-5 5,-6,-12 | deep pressurised bubble boom
thalmora 19 44 79   3,-18,11 -9,27,-19 6,-1,5 3,-21,14 | ribbon of water thrumming
leviarch 24 45 84   3,4,-2 -6,-6,6 5,0,-2 -4,5,-5 | oceanic whale bellow and a single sunken bronze bell toll

spriggle 11 34 71   3,-7,4 -8,12,-7 5,0,2 -4,-9,4 | springy sapling flick and seed chirp
nubbin 13 38 74   6,5,-3 -5,-11,5 4,0,-1 -7,4,-3 | tiny paws tapping then squeak
mothlet 12 41 80   -4,11,-7 -7,-10,21 9,1,6 4,14,-16 | fluttering moth sneeze of pollen
budlow 23 43 84   2,-3,2 6,6,-5 -7,0,0 -2,-5,4 | dewy bud popping open
thornip 15 37 73   5,-8,2 8,14,-6 -4,-2,3 -5,-9,5 | spiky seed bouncing and rattling
loamy 18 42 79   3,9,-3 -5,-20,7 6,0,-3 5,12,-6 | sticky earth squelch double pat
fernwick 17 45 76   -2,-13,4 -8,-23,-5 3,1,2 5,16,6 | fern sweep with two tinkling notes
burrowl 21 41 80   3,12,10 -13,17,15 11,0,-2 -2,-14,-13 | wood owl hoot and wing slap
petalynx 14 43 72   4,-6,-2 7,-16,7 -5,1,-1 5,13,-5 | purring cat spring with petals
barkbit 10 39 69   4,6,2 -8,-9,-3 8,0,2 -4,4,1 | bark snapping and twig thump
hollo 24 48 86   1,-4,-1 -6,-12,-6 5,1,2 3,10,5 | hollow tree groan and woody creak
mulchin 18 44 81   -4,8,-2 7,19,7 4,-2,1 -4,-13,-5 | dry mulch crunch and snort
briarback 19 43 73   5,-8,-4 9,13,6 -7,0,-3 -5,-9,-5 | thorny boar grunt and branch snap
willowisp 20 34 82   -6,8,-11 4,-21,18 -5,0,5 4,16,-14 | winding airy woodland trill
verdantler 21 46 77   -2,-7,3 11,-12,6 -6,1,-2 -8,7,-4 | antlers sweeping through a canopy
grumroot 25 43 83   3,4,2 -6,15,4 7,-1,-1 4,-12,-4 | grumpy oak stump creaking thump
mosshorn 23 42 79   2,7,-3 8,-9,-4 -6,1,2 -7,5,4 | mellow low bellow and mossy push
thicketusk 17 46 72   4,8,2 10,17,-6 -8,-1,3 -6,-11,6 | elephant trumpet with splitting wood
oldbough 26 48 86   -2,-5,2 -7,-17,5 4,1,-1 6,12,-5 | ancient oak limb bending and crack
sylvara 17 40 77   4,-14,5 -7,25,-8 2,1,-1 4,-17,8 | leaves spiralling around quick palm slap
heartwood 21 47 84   -3,4,-1 -9,7,-3 5,0,1 3,-6,3 | deep wooden heartbeat with chime
yggrum 25 46 87   2,-7,-2 -12,-11,-5 10,0,3 6,9,4 | giant root impact with a wooden roar

wispin 13 33 79   -4,-12,13 5,18,-20 -6,1,-5 3,-14,19 | friendly ghost chirp with ethereal swoop
murkit 11 38 76   4,8,5 -5,-18,-6 4,1,3 -6,12,5 | kitten purr and midnight swish
noxlet 14 43 74   3,-7,13 -12,-17,17 8,0,-4 -4,11,-15 | soft bat squeak cutting the air
lullamoth 21 45 88   -6,9,-12 -9,-14,16 5,1,7 -6,13,-10 | velvety wingbeat into a dream chord
duskit 12 42 69   4,-8,3 -4,21,-5 2,0,3 6,-15,6 | double twilight fox yip speed pass
shadeling 17 39 76   1,13,-5 5,-25,7 -4,1,-3 2,18,-7 | ghost giggle into sudden hush
veilet 16 36 83   3,-12,-10 -9,17,20 7,0,4 4,-16,-15 | muffled pop and silky rush
hushwing 23 44 80   -2,5,-9 -11,17,-17 6,0,2 -5,-14,13 | low owl note cut by feathers
mirrow 19 47 74   2,-8,3 -5,18,-6 1,-2,2 -4,-17,6 | reflected mirror tick and crystal pulse
gloamer 15 44 78   6,5,-3 7,-9,5 -4,0,1 5,6,-5 | two muted footfalls and a snuffle
inkmaw 14 37 73   -3,16,-10 6,-22,14 5,1,-3 -4,19,-11 | wet ink splat with dark clicks
umbrette 16 41 76   3,-12,5 -10,16,-8 8,0,3 3,-10,6 | tapping claws into velvet puff
nyxie 13 35 81   -4,-12,10 4,24,-19 -5,-1,2 3,-22,17 | playful rising and falling faerie whistle
phantusk 20 45 81   3,9,-2 10,-15,6 -7,1,-4 -6,12,-4 | spectral tusk snort and deep fog
somnol 26 47 88   5,-3,2 -9,-10,-4 6,1,1 3,7,5 | sleepy growl and pillow thud
creptile 12 44 68   -4,15,-9 3,-25,13 5,-1,0 -2,17,-12 | quick reptile clicks with sharp snap
eclipsa 18 42 82   -7,10,-10 -12,21,-21 9,0,3 -5,-18,18 | eclipse bird caw with magical flare
moonmask 22 46 75   2,-8,-1 -7,-15,-3 6,0,2 2,8,3 | moonstone mask clonk and short ring
revenor 16 40 77   3,-18,12 -9,27,-14 3,0,-4 5,-19,10 | smoky hiss ending with metal chink
noctilus 23 44 83   4,9,-11 -11,20,-16 8,1,1 4,-14,14 | submerged midnight bass whoom
umbralisk 14 42 73   -3,-21,13 5,32,-14 -4,0,3 3,-23,14 | layered snake hiss and whip crack
lunessa 20 44 78   -2,9,-2 -5,-19,5 2,0,-1 3,15,-4 | two precise lunar chimes in succession
nihilune 26 47 86   -5,8,8 -9,16,13 5,0,-2 -2,-12,-11 | hollow void implosion into low hum

pebblo 16 39 76   4,-9,3 -8,-18,6 5,0,-1 4,12,-6 | pebble whirr and stone impact
cobbit 12 38 71   3,6,6 8,14,10 -5,1,-2 3,-8,-8 | rolling cobbles popping loose
rivvet 14 43 70   5,4,-3 -5,-14,4 6,1,-3 -2,7,-4 | two copper rivets and a click
tinkit 11 41 74   4,12,8 9,-11,-12 -10,0,4 6,6,10 | winding ticks and a spring snap
gravlet 19 39 81   -4,-11,3 5,16,-7 4,0,1 -3,-12,6 | gravel purr and rattling skid
latchkin 13 44 69   1,-8,-3 -5,23,5 3,0,-1 -2,-9,-5 | jingling keys click shut
bulwink 21 46 79   -2,4,0 9,7,3 -5,0,-1 -7,-5,-3 | low bellows huff heavy bump
slabbo 20 43 75   2,-6,-3 -9,-13,4 10,0,-2 3,8,-4 | flat stone slap and dust
keystone 15 45 71   4,7,1 -5,-9,-4 4,1,2 -2,6,3 | small masonry taps into lock
ironhide 24 46 78   3,6,-3 7,-8,3 -3,1,0 -5,4,-2 | armour plates driving together
mortarr 19 42 79   3,-7,4 -8,12,-6 8,0,2 5,-8,5 | wet clay landing on stone
gatelin 16 45 74   -3,8,2 -6,21,-4 6,-1,1 3,-8,4 | gear spins and gate slams
anvilon 24 47 81   2,-7,-3 -13,-12,-6 12,0,2 6,5,4 | resonating anvil with two metal ticks
gearling 15 40 77   1,-14,13 5,21,-18 3,1,8 -4,-17,16 | clockwork gear catching
turrum 21 45 80   5,8,3 8,17,-4 -5,-1,2 4,-9,5 | sliding blocks scraping into place
cragmaw 18 42 73   -2,-9,4 -10,13,-6 9,0,2 -4,-7,5 | gravelly bark and granite bite
buttress 24 48 85   1,-6,2 -4,-16,-7 5,1,4 4,9,5 | solid stone shove and low creak
wardstone 22 46 84   -2,5,2 -6,11,4 3,0,-1 1,-7,-3 | humming rune pulse in stone
colossum 23 48 87   4,3,2 -10,-9,4 9,0,-2 5,6,-3 | giant double footstep tremor
rampor 18 44 72   4,-4,-1 12,-7,3 -5,0,1 -6,5,-2 | rolling ram drum impact
bastior 25 46 83   -3,7,-1 -8,14,-4 7,1,1 4,-8,3 | shield boom and resonant stop
aegisaur 21 45 77   5,7,-2 9,-14,6 -4,0,-2 3,10,-4 | dinosaur rumble armoured snap
citadrel 27 49 87   2,-4,-2 -11,-7,-3 9,0,1 6,5,2 | fortress slam with bright aftertone

glimmo 11 32 69   -4,9,-14 6,-14,23 -5,1,4 4,12,-16 | electric insect buzz pop
twinkit 13 39 74   3,-11,-4 -7,13,5 6,1,-3 -6,-8,-4 | kitten sneeze of tiny stars
lumlet 15 37 71   4,9,-3 -8,-15,6 4,-1,-2 -4,9,-6 | light skipping and bright ping
zipzap 10 46 67   3,18,-15 -4,-28,24 2,0,-6 4,21,-17 | fast electric zip and sharp snap
dawnlet 14 35 81   -3,7,9 -14,17,18 6,1,-4 -6,-13,-13 | daybreak chirp ascending in thirds
beamish 12 41 72   6,-4,-3 -9,11,5 5,0,-2 -6,-6,-4 | double puppy woof and sparkle
prismew 16 43 77   4,11,-4 -6,-20,7 1,0,-2 4,14,-6 | cat trill and prism shimmer
halowl 22 40 80   2,-10,11 -10,-18,16 9,0,-3 -6,13,-12 | luminous owl hoot wing sweep
voltik 10 44 68   4,8,-3 6,-17,5 -3,0,1 5,10,-6 | tiny claw ticks into electric arc
solette 17 42 75   1,-12,2 -6,19,-6 4,-1,2 -3,-10,6 | hot solar hiss and silver ring
raylynx 20 46 73   2,-5,2 9,-14,6 -8,1,-2 6,11,-6 | low cat growl leaping light streak
glintor 13 41 71   4,-8,3 -8,-21,-7 5,1,3 2,14,6 | crystal gauntlet clink
stellit 12 34 79   -6,11,-13 5,-22,21 -4,1,7 6,17,-20 | tumbling star fizzy trail
auroram 21 45 81   -4,7,-3 11,12,5 -7,0,-2 -5,-9,-4 | ram bleat into aurora hum
lanternaut 23 45 78   4,-6,3 -8,14,-7 7,0,3 4,-11,6 | bronze lantern knock and glass bloop
thundrum 17 47 74   6,-4,1 -8,-11,4 10,0,-1 5,7,-3 | short thunder double hit
corusk 14 41 73   4,18,-9 -9,-29,16 3,1,-4 -2,20,-13 | lightning serpent hiss twin chime
prismane 20 44 78   3,8,-3 -12,14,6 6,-1,-1 -7,-10,-5 | bright whinny and glass hoofbeat
heliora 16 39 82   -4,-9,12 -11,-20,19 8,0,-5 -4,15,-16 | sun crane call broad wingbeat
zenithar 19 44 77   3,8,-11 -15,19,-23 13,1,4 4,-15,19 | high eagle cry into swift dive
astralon 24 46 83   -2,-9,4 -9,-21,6 3,0,-2 5,13,-6 | deep star pulse with silvery hush
solarch 21 44 80   5,-8,2 -10,17,-7 7,-1,2 3,-13,5 | regal sun lion roar with golden burst
novaryn 15 41 85   -5,9,12 -12,-18,-17 6,0,3 -6,15,14 | tiny star peep growing into a radiant chord
`;
export const strikes=Object.fromEntries(takes.trim().split(/\n+/).concat(homeLines('keys')).map(line=>{
  const [pose,foley]=line.split(' | ');
  const [id,first,coil,out,...angles]=pose.split(/\s+/);
  const rest=[0,0,0];
  const frames=[rest,...angles.map(v=>v.split(',').map(d=>Number(d)*Math.PI/180)),rest];
  return [id,{times:[0,first/100,coil/100,.59,out/100,1],frames,foley}];
}));

// Shape-preserving easing avoids overshooting the hand-set poses on short hits.
// Evaluate from normalized combat time, including on skipped frames.
export function setStrike(rotation,keys,p){
  let i=0;
  while(i<4 && p>=keys.times[i+1])i++;
  const {times,frames}=keys;
  const u=Math.max(0,Math.min(1,(p-times[i])/(times[i+1]-times[i])));
  const t=u*u*(3-2*u),a=frames[i],b=frames[i+1];
  rotation.set(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t,'YXZ');
}
