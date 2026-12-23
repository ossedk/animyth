// How each legend lives between its blows: the way it walks onto the bridge, falls, takes a hit, wakes, celebrates and
// rests. Chosen from what the body is and what it is made of. The numbers under each choice (how long the stride, which
// way it leans, how late the head follows) belong to the legend alone, so no two move alike even when they share a gait.
//
// id | gait | fall | when struck | awakening | habit at rest
const sheet = `
ombi trot snuff skid rear sniff
askefroe hop snuff tumble spinup glance
cindrel trot snuff recoil leap scratch
brazik waddle shatter stagger stomp preen
tindertusk trot crumble skid stomp paw
cairnflare hop crumble parry bloom shudder
furnax march deflate parry stomp puff
solfurn flutter snuff flutter wings preen
solette float snuff wobble bloom sway
kettlekit prowl deflate recoil coil stretch
searloom slither curl whip coil bob
kazrith heavy crumble parry crown shudder
scoriax slither crumble whip coil tilt
magmole waddle snuff tumble shake scratch
pyrelisk slither snuff bristle spinup glance
embermane prowl snuff skid crown stretch
flarrow hop snuff flutter wings tilt
pyrrit flutter snuff flutter wings twirl
kindra slither snuff whip levitate bob
ashwing flutter drift flutter wings doze
vulkit prowl crumble skid rear shudder
coalossus heavy crumble parry stomp puff
calderon heavy crumble skid crown puff
scuttlejaw crab snuff recoil shake glance
kilnbat float snuff flutter wings stretch
sootling waddle snuff tumble bloom sniff
emberhorn trot topple parry rear paw
forgepup trot shatter skid shake scratch
slagmaw hop pour wobble stomp puff
ignarok heavy snuff bristle crown shudder
sparrax waddle curl stagger rear paw
orryx heavy topple parry stomp paw
flintail trot shatter recoil spinup twirl
snuffin hop drift flutter wings sniff
rillik waddle pour stagger spinup listen
murl slither curl parry coil bob
ondeel swim pour whip coil sway
tidewhisk prowl pour recoil shake scratch
nautilux float curl parry levitate bob
abyssoth swim pour whip crown glance
tollfin swim curl whip levitate bob
skimmit flutter drift flutter wings tilt
coralump waddle crumble parry bloom sway
pearlback heavy shatter parry levitate doze
harbrook march deflate stagger crown listen
thalmora prowl pour skid crown sway
moorla heavy topple skid rear stretch
brinebud waddle deflate wobble spinup tilt
revling trot shatter recoil leap shudder
bulo swim pour wobble levitate bob
glintfin march shatter parry spinup glance
dribble hop pour wobble leap bob
brinket crab shatter parry shake hat
swashle swim topple wobble leap sway
keluma swim pour whip levitate twirl
glacielle slither shatter whip crown tilt
leviarch swim pour skid crown sway
lapwyn flutter pour flutter wings preen
mistrel march drift flutter wings listen
surgefin swim pour whip leap twirl
marrowave float pour bristle crown shudder
pipple hop pour tumble spinup glance
dabbin hop deflate wobble leap puff
deepchorus crab shatter parry coil listen
skifflet waddle curl tumble leap scratch
slipwake slither pour recoil shake twirl
reedpip waddle drift stagger wings sniff
tovo boot topple parry leap tilt
mossum waddle scatter stagger bloom tilt
nubbin waddle scatter tumble bloom sniff
loamy waddle crumble parry shake doze
barkbit waddle curl parry rear paw
burrby roll curl bristle shake puff
willowisp hop scatter stagger levitate sway
mulberryn crab scatter tumble bloom preen
thicketusk heavy topple skid rear paw
yggrum heavy scatter parry crown sway
agerly march topple stagger bloom twirl
mothlet flutter scatter flutter wings preen
fernwick waddle curl bristle bloom doze
hollo hop crumble parry shake glance
loftling flutter drift flutter wings listen
verdantler trot topple parry rear paw
ringrove trot topple skid leap listen
oldbough heavy topple parry crown sway
budlow hop scatter wobble bloom sway
burrowl waddle drift flutter wings doze
mulchin prowl scatter tumble shake sniff
bramblet waddle curl bristle rear sniff
grumroot heavy crumble stagger stomp puff
canopaw heavy topple stagger rear scratch
sylvara trot scatter recoil crown listen
cindervale float scatter flutter wings twirl
glimmo flutter scatter wobble wings bob
spriggle hop scatter wobble bloom twirl
thornip roll curl bristle spinup sniff
petalynx prowl scatter recoil leap stretch
dewlap hop pour tumble leap puff
briarback trot crumble bristle stomp paw
fiddlefern slither curl whip coil sway
mosshorn trot topple parry stomp shudder
heartwood heavy topple parry bloom doze
pebblo roll crumble parry stomp tilt
gravlet trot shatter parry shake scratch
keystone heavy crumble parry stomp shudder
anvilon march topple parry crown hat
buttress waddle topple stagger stomp stretch
bastior heavy crumble parry stomp glance
wicket roll curl bristle coil sniff
rivetusk heavy topple skid rear puff
skifer heavy crumble parry coil doze
cobbit roll curl tumble shake paw
latchkin march shatter tumble leap scratch
ironhide heavy topple skid stomp paw
gearling roll shatter spin spinup twirl
wardstone hop crumble parry levitate glance
aegisaur heavy crumble parry rear stretch
lanternaut march deflate stagger bloom listen
pennykin hop curl tumble spinup preen
cairnox heavy topple skid stomp shudder
rivvet march shatter stagger spinup hat
bulwink heavy crumble parry coil doze
mortarr march crumble stagger stomp tilt
turrum crab shatter spin coil listen
colossum heavy topple parry crown puff
citadrel heavy crumble parry crown glance
tuffel heavy crumble parry stomp scratch
slabbo march crumble parry stomp hat
tinkit crab shatter tumble wings preen
gatelin march crumble parry levitate glance
rampor heavy crumble skid rear shudder
cragmaw trot topple skid shake sniff
clapper trot topple parry leap listen
plumbob march drift flutter wings sway
mortice heavy curl parry coil stretch
archonel heavy crumble skid rear sway
marn march deflate stagger stomp hat
thundrum heavy topple stagger stomp bob
beamish trot snuff tumble leap sniff
auroram trot shatter parry rear listen
prismane trot shatter recoil rear paw
solarch prowl snuff bristle crown stretch
heliora march snuff flutter wings preen
lumlet hop snuff wobble bloom sway
prismew prowl shatter recoil leap stretch
raylynx prowl snuff recoil coil scratch
novaryn flutter snuff flutter wings twirl
sundial heavy shatter skid spinup doze
filament slither snuff whip levitate bob
choriel hop drift flutter wings tilt
halowl flutter drift flutter levitate tilt
zipzap flutter shatter flutter spinup glance
glintor march shatter stagger crown hat
zenithar flutter topple flutter crown preen
talora prowl snuff skid rear shudder
daybreak march drift flutter wings sway
prismill hop shatter spin spinup listen
dawnlet hop drift tumble wings puff
voltik waddle curl recoil shake glance
stellit float snuff wobble levitate twirl
corusk slither shatter whip crown bob
astralon march topple parry crown glance
lenslet hop shatter flutter wings tilt
sunspool slither scatter whip spinup twirl
noctilus float shadow flutter wings sway
plumm flutter shadow flutter wings twirl
twinkit prowl curl recoil leap scratch
lullamoth flutter shadow flutter levitate doze
silkin float shadow flutter wings stretch
hushwing flutter shadow flutter wings doze
sablefin swim shadow whip levitate sway
umbrette hop shadow spin bloom twirl
creptile prowl shadow recoil coil tilt
umbralisk slither shadow whip crown glance
brontik trot curl parry stomp paw
wispin float shadow wobble levitate bob
duskit trot shadow recoil leap listen
mimble waddle curl tumble shake sniff
mirrow float shatter spin levitate glance
veloura hop curl recoil spinup preen
nyxie float shadow flutter wings twirl
eclipsa flutter shadow flutter crown preen
lunessa float shadow stagger crown sway
vexara float shadow whip wings tilt
murkit prowl shadow recoil coil stretch
shadeling hop shadow wobble bloom hat
quillow roll curl bristle shake doze
gloamer hop shadow tumble leap listen
moonstitch march shadow flutter wings bob
phantusk heavy shadow skid rear shudder
moonmask float shadow spin levitate hat
nihilune float shatter wobble crown bob
noxlet waddle shadow flutter spinup puff
sootveil float drift flutter wings sway
veilet float pour wobble bloom bob
hushkin flutter drift flutter wings doze
inkmaw crab pour wobble coil puff
somnol march deflate stagger crown doze
revenor slither shadow whip coil shudder
olumo flutter drift flutter wings glance
`;
export const lives = Object.freeze(Object.fromEntries(sheet.trim().split('\n').map(line => {
  const [id,gait,fall,react,wake,habit] = line.split(' ');
  return [id,Object.freeze({ gait, fall, react, wake, habit })];
})));

const TAU = Math.PI*2;
const clamp = x => Math.min(1,Math.max(0,x));
const ease = x => { const t = clamp(x); return t*t*(3-2*t); };
const bump = x => x <= 0 || x >= 1 ? 0 : Math.sin(Math.PI*x);
const rise = (p,a,b) => ease((p-a)/(b-a));
// In by `a`, held, out again between `b` and 1.
const held = (p,a,b,end = 1) => rise(p,0,a)*(1-rise(p,b,end));
const ring = (p,at,rate,fade) => p < at ? 0 : Math.cos((p-at)*rate)*Math.exp(-(p-at)*fade);
const hash = text => { let h = 2166136261; for (const letter of text) h = Math.imul(h^letter.charCodeAt(0),16777619); h ^= h>>>13; h = Math.imul(h,1274126177); return ((h^(h>>>16))>>>0)/4294967296; };
const memo = new Map();
// A number that is this legend's own, the same every time: between lo and hi.
const own = (id,salt,lo,hi) => {
  const key = id+'/'+salt;
  if (!memo.has(key)) memo.set(key,hash(key));
  return lo+(hi-lo)*memo.get(key);
};
const handed = (id,salt) => own(id,salt,0,1) < .5 ? -1 : 1;

// What a pose is made of. Lengths are in body heights, angles in radians. x y z move the body; px leans it forward (+) or
// back, ry turns it, rz tips it; sx sy sz stretch it; h.. is the head; fl fr hl hr swing the limbs (minus reaches forward),
// uf lifts and folds them; sp opens arms or wings, wg beats them; ty tx move the tail; tw twists the spine, bend curls it.
export const still = () => ({ x:0,y:0,z:0,px:0,ry:0,rz:0,sx:1,sy:1,sz:1,hx:0,hy:0,hz:0,fl:0,fr:0,hl:0,hr:0,ufl:0,ufr:0,uhl:0,uhr:0,sp:0,wg:0,ty:0,tx:0,tw:0,bend:0,pivot:0 });

// ── Walking ── `at` counts strides. Every gait begins and ends in the pose the body rests in.
export const strideOf = id => ({ trot:.78, heavy:.62, prowl:.86, slither:.80, hop:.62, float:1.3, swim:1.05, roll:1.55, waddle:.44, march:.60, flutter:.85, crab:.40, boot:.66 })[lives[id]?.gait ?? 'trot']*own(id,'stride',.86,1.16);
const gaits = {
  trot(o,id,a,k) { const n = own(id,'g1',.24,.46), b = own(id,'g2',.035,.075), w = own(id,'g3',-.5,.5);
    o.fl = -Math.sin(a)*n*k; o.fr = -o.fl; o.hl = Math.sin(a+w)*n*.9*k; o.hr = -o.hl;
    o.ufl = Math.max(0,Math.cos(a))*.8*k; o.ufr = Math.max(0,-Math.cos(a))*.8*k; o.uhl = o.ufr; o.uhr = o.ufl;
    o.y = Math.abs(Math.sin(a+.4))*b*k; o.px = (own(id,'g4',-.02,.10)+Math.sin(2*a+w)*own(id,'g5',.02,.06))*k; o.rz = Math.sin(a)*own(id,'g6',-.05,.05)*k;
    o.hx = -Math.sin(2*a-.6)*own(id,'g7',.05,.13)*k; o.ty = Math.sin(a*2)*.25*k; },
  heavy(o,id,a,k) { const n = own(id,'g1',.16,.30), r = own(id,'g2',.05,.12), plant = Math.max(0,Math.sin(2*a-.5))**3;
    o.fl = -Math.sin(a)*n*k; o.fr = Math.sin(a)*n*k; o.hl = -Math.sin(a-1.5)*n*k; o.hr = -o.hl;
    o.ufl = Math.max(0,Math.cos(a))*.6*k; o.ufr = Math.max(0,-Math.cos(a))*.6*k; o.uhl = Math.max(0,Math.cos(a-1.5))*.5*k; o.uhr = Math.max(0,-Math.cos(a-1.5))*.5*k;
    o.rz = Math.sin(a)*r*k; o.x = Math.sin(a)*r*.35*k; o.sy = 1-plant*own(id,'g3',.025,.06)*k; o.sx = o.sz = 1+plant*.022*k;
    o.y = -.008*k+Math.max(0,Math.cos(2*a-.5))*own(id,'g4',.008,.03)*k; o.px = (own(id,'g5',.02,.12)-plant*.05)*k; o.tw = Math.sin(a)*own(id,'g6',-.14,.14)*k; o.hx = plant*own(id,'g7',.05,.14)*k; },
  prowl(o,id,a,k) { const n = own(id,'g1',.34,.56), low = own(id,'g2',.03,.075);
    o.fl = -Math.sin(a)*n*k; o.fr = -o.fl; o.hl = -Math.sin(a+2.4)*n*.9*k; o.hr = -o.hl;
    o.ufl = Math.max(0,Math.cos(a))*k; o.ufr = Math.max(0,-Math.cos(a))*k; o.uhl = Math.max(0,Math.cos(a+2.4))*.9*k; o.uhr = Math.max(0,-Math.cos(a+2.4))*.9*k;
    o.y = -low*k; o.px = own(id,'g3',.04,.15)*k; o.hx = -own(id,'g4',.06,.22)*k; o.rz = Math.sin(a)*own(id,'g5',.02,.075)*k;
    o.tw = Math.sin(a+own(id,'g8',-.6,.6))*own(id,'g6',.05,.16)*k; o.ry = Math.sin(a)*own(id,'g7',-.06,.06)*k; o.ty = Math.sin(a-1)*.4*k; },
  slither(o,id,a,k) { const n = own(id,'g1',.20,.42), late = own(id,'g2',.5,1.5);
    o.x = Math.sin(a)*own(id,'g3',.06,.15)*k; o.ry = Math.cos(a)*n*k; o.rz = -Math.sin(a)*own(id,'g4',.03,.12)*k; o.tw = -Math.cos(a-late)*n*.8*k; o.bend = Math.sin(a*2)*own(id,'g5',.02,.09)*k;
    o.hy = -Math.cos(a-late*.5)*n*own(id,'g6',.5,1)*k; o.y = -Math.abs(Math.sin(a))*own(id,'g7',.005,.035)*k; o.ty = Math.sin(a-late*2)*.7*k; o.px = own(id,'g8',-.04,.10)*k; },
  hop(o,id,a,k) { const u = (a/TAU)%1, up = clamp((u-.16)/.66), air = 4*up*(1-up), press = u < .16 ? bump(u/.32+.0) : u > .82 ? Math.sin(Math.PI*(u-.82)/.18) : 0, side = Math.floor(a/TAU)%2 ? -1 : 1;
    o.y = air*own(id,'g1',.13,.30)*k; o.sy = 1+(air*.06-press*own(id,'g2',.10,.20))*k; o.sx = o.sz = 1-(air*.03-press*.07)*k;
    o.px = (Math.cos(Math.PI*up)*-own(id,'g3',.04,.20)*(up > 0 && up < 1 ? 1 : 0)+press*.08)*k; o.rz = side*air*own(id,'g4',-.14,.14)*k; o.ry = side*air*own(id,'g8',-.12,.12)*k;
    o.fl = o.fr = -air*own(id,'g5',.1,.7)*k; o.hl = o.hr = (air*own(id,'g6',.15,.55))*k; o.uhl = o.uhr = air*.9*k; o.ufl = o.ufr = air*.5*k; o.sp = air*own(id,'g7',.05,.4)*k; o.hx = (press*.16-air*.08)*k; },
  float(o,id,a,k) { const lean = own(id,'g1',.08,.24);
    o.y = (own(id,'g2',.04,.12)+Math.sin(a+own(id,'g8',0,3))*own(id,'g3',.015,.05))*k; o.px = lean*k; o.rz = Math.sin(a*.5+own(id,'g9',0,6))*own(id,'g4',.03,.13)*k; o.ry = Math.sin(a*.5)*own(id,'g5',-.16,.16)*k;
    o.hl = own(id,'g6',.1,.5)*k; o.hr = o.hl*own(id,'g7',.5,1.2); o.fl = o.fr = .24*k; o.hx = -lean*.8*k; o.sp = (.12+.1*Math.sin(a))*k; o.tx = -.3*k; o.x = Math.sin(a*.5)*own(id,'g10',-.07,.07)*k; },
  swim(o,id,a,k) { const n = own(id,'g1',.10,.24);
    o.y = (own(id,'g2',.03,.10)+Math.sin(a)*own(id,'g3',.03,.08))*k; o.px = -Math.cos(a)*n*k; o.ry = Math.sin(a+own(id,'g8',0,3))*own(id,'g4',.05,.2)*k; o.rz = Math.sin(a*.5+own(id,'g9',0,5))*own(id,'g5',.06,.22)*k;
    o.bend = Math.sin(a-1)*own(id,'g6',.06,.20)*k; o.ty = Math.sin(a*2)*.6*k; o.tx = Math.cos(a-.8)*.4*k; o.wg = Math.sin(a)*own(id,'g7',.2,.55)*k; o.hx = Math.cos(a-.6)*n*.7*k; },
  // A round body rolls: whole turns, so it arrives on its feet.
  roll(o,id,a,k,whole) { o.px = whole; o.pivot = .5; const tilt = Math.sin(whole*.5); o.rz = tilt*own(id,'g1',-.22,.22); o.y = Math.abs(Math.sin(whole))*own(id,'g2',.02,.06)+Math.abs(Math.sin(whole*2))*own(id,'g3',.01,.07); o.ry = tilt*own(id,'g4',-.2,.2);
    const tuck = Math.min(1,Math.abs(tilt)*2.4); o.fl = o.fr = tuck*own(id,'g5',.3,.8); o.hl = o.hr = -tuck*own(id,'g6',.3,.8); o.hx = tuck*own(id,'g7',.2,.6); o.sy = 1-tuck*own(id,'g8',.02,.10); },
  waddle(o,id,a,k) { const r = own(id,'g1',.09,.20), late = own(id,'g2',-.7,.7);
    o.rz = Math.sin(a)*r*k; o.ry = Math.sin(a+late)*own(id,'g3',.07,.24)*k; o.y = Math.abs(Math.sin(a))*own(id,'g4',.015,.05)*k; o.x = Math.sin(a)*own(id,'g5',-.02,.05)*k; o.px = (own(id,'g6',-.05,.09)+Math.sin(a*2)*.03)*k;
    o.hl = Math.sin(a)*.4*k; o.hr = -o.hl; o.uhl = Math.max(0,Math.sin(a))*.6*k; o.uhr = Math.max(0,-Math.sin(a))*.6*k; o.fl = -Math.sin(a)*own(id,'g7',.1,.45)*k; o.fr = -o.fl; o.sp = own(id,'g8',.05,.35)*k; o.hz = -Math.sin(a)*r*.7*k; o.ty = -Math.sin(a)*.4*k; },
  march(o,id,a,k) { const snap = Math.tanh(Math.sin(a)*own(id,'g1',1.2,3.2)), n = own(id,'g2',.32,.62);
    o.hl = -snap*n*k; o.hr = -o.hl; o.uhl = Math.max(0,Math.cos(a))*1.0*k; o.uhr = Math.max(0,-Math.cos(a))*1.0*k; o.fl = snap*n*own(id,'g3',.4,1)*k; o.fr = -o.fl;
    o.y = Math.abs(Math.cos(a))*own(id,'g4',.015,.055)*k; o.px = own(id,'g5',-.09,.09)*k; o.tw = snap*own(id,'g6',-.16,.16)*k; o.rz = snap*own(id,'g7',-.07,.07)*k; o.hx = -Math.abs(Math.sin(a))*own(id,'g8',.02,.12)*k; o.ry = snap*own(id,'g9',-.08,.08)*k; },
  flutter(o,id,a,k) { const jag = Math.sin(a)+.5*Math.sin(a*2.3+own(id,'g9',0,6));
    o.y = (own(id,'g1',.08,.20)+jag*own(id,'g2',.025,.075))*Math.min(1,k*1.2); o.rz = Math.sin(a*.7+own(id,'g3',0,6))*own(id,'g4',.05,.22)*k; o.px = (own(id,'g5',.04,.22)+Math.cos(a)*.06)*k; o.ry = Math.sin(a*.9)*own(id,'g6',-.17,.17)*k;
    o.wg = Math.sin(a*own(id,'g7',2.4,4))*.75*k; o.sp = own(id,'g8',.2,.5)*k; o.hl = o.hr = .45*k; o.fl = o.fr = .1*k; o.hx = -.12*k; o.x = Math.sin(a*.7)*own(id,'g10',-.08,.08)*k; },
  crab(o,id,a,k) { const side = handed(id,'g0'), fast = a*2;
    o.ry = side*own(id,'g1',.55,.95)*k; o.hy = -side*own(id,'g2',.35,.6)*k; o.y = (-own(id,'g3',.01,.04)+Math.abs(Math.sin(fast))*own(id,'g4',.012,.04))*k; o.rz = Math.sin(fast)*own(id,'g5',.03,.09)*k+side*own(id,'g6',-.07,.07)*k;
    o.fl = Math.sin(fast)*.4*k; o.fr = Math.sin(fast+2)*.4*k; o.hl = Math.sin(fast+3.1)*.4*k; o.hr = Math.sin(fast+5)*.4*k; o.ufl = Math.max(0,Math.sin(fast+1))*.5*k; o.ufr = Math.max(0,Math.sin(fast+3))*.5*k; o.sp = own(id,'g7',.1,.4)*k; o.px = own(id,'g8',-.08,.10)*k; },
  // Tovo drives his boot from the inside: heel, sole, toe, and a small jump to the next step.
  boot(o,id,a,k) { const u = (a/TAU)%1, air = bump((u-.45)/.4);
    o.px = (Math.sin(u*TAU)*.24)*k; o.y = (Math.abs(Math.sin(u*TAU))*.05+air*.11)*k; o.sy = 1+(air*.03-bump((u-.86)/.14)*.05)*k; o.ry = (Math.floor(a/TAU)%2 ? -1 : 1)*air*.12*k; o.hx = -Math.sin(u*TAU)*.5*k; o.fl = -air*1.1*k; o.fr = -air*.7*k; o.hz = Math.sin(a)*.12*k; },
};
export function walkPose(id,{ k = 1, at = 0, lap = 0, limp = 0 },o = still()) {
  const life = lives[id]; if (!life) return o;
  gaits[life.gait](o,id,at*TAU,k,lap*TAU);
  if (limp) { const drop = Math.max(0,Math.sin(at*TAU+.6))**2*limp*k; o.rz += drop*.13*handed(id,'limp'); o.sy -= drop*.05; o.hx += drop*.14; o.y -= life.gait === 'float' || life.gait === 'swim' ? drop*.04 : 0; }
  return o;
}

// ── Falling ── The body goes first, and what it is made of goes after it. `mix` is how much of the plain old topple
// stays underneath, `gone` when it starts to come apart.
export const falls = Object.freeze({
  crumble:{ mix:.10, gone:.30, style:0 }, scatter:{ mix:.16, gone:.26, style:1 }, snuff:{ mix:.08, gone:.24, style:2 }, pour:{ mix:.06, gone:.42, style:3 }, shadow:{ mix:.05, gone:.40, style:4 },
  shatter:{ mix:.05, gone:.34, style:5 }, topple:{ mix:.12, gone:.56, style:0 }, drift:{ mix:.20, gone:.50, style:1 }, curl:{ mix:.10, gone:.54, style:6 }, deflate:{ mix:.06, gone:.52, style:6 },
});
const fallPoses = {
  // The knees go, then the chest, and the pile settles with a last shudder.
  crumble(o,id,p) { const s = handed(id,'f0'), drop = rise(p,.02,own(id,'f1',.38,.62)), jolt = ring(p,own(id,'f2',.20,.36),own(id,'f3',24,44),7);
    o.sy = 1-drop*own(id,'f4',.24,.46); o.sx = 1+drop*own(id,'f5',.02,.18); o.sz = 1+drop*own(id,'f6',.02,.18); o.px = drop*own(id,'f7',-.28,.42)+jolt*.06; o.rz = s*(drop*own(id,'f8',.04,.38)+jolt*.05); o.ry = s*drop*own(id,'f9',-.35,.35); o.x = s*drop*own(id,'f10',-.05,.12); o.hx = drop*own(id,'f11',.1,.6); o.fl = o.fr = drop*own(id,'f12',-.4,.5); },
  // The wind takes it: it leans with the gust, turns, and lifts off the stone.
  scatter(o,id,p) { const s = handed(id,'f0'), gust = rise(p,0,own(id,'f1',.45,.8)), quiver = Math.sin(p*own(id,'f2',30,58))*(1-p)*.05;
    o.rz = s*gust*own(id,'f3',.10,.62); o.px = -gust*own(id,'f4',-.18,.40)+quiver; o.ry = s*gust*own(id,'f5',.2,1.3); o.x = s*gust*gust*own(id,'f6',.05,.42); o.y = rise(p,.3,1)*own(id,'f7',.02,.32); o.sy = 1+gust*own(id,'f8',-.14,.12); o.sp = gust*own(id,'f9',.2,.9); o.fl = -gust*own(id,'f10',0,.8); o.fr = -gust*own(id,'f11',0,.8); o.hx = -gust*own(id,'f12',-.2,.4); },
  // The flame flares once, then sinks into itself.
  snuff(o,id,p) { const s = handed(id,'f0'), flare = bump(p/own(id,'f1',.26,.46)), sink = rise(p,own(id,'f2',.20,.36),own(id,'f13',.7,1));
    o.sy = 1+flare*own(id,'f3',.05,.18)-sink*own(id,'f4',.28,.62); o.sx = o.sz = 1-flare*.04-sink*own(id,'f5',.02,.26); o.px = -flare*own(id,'f6',.08,.32)+sink*own(id,'f7',-.10,.36); o.rz = s*sink*own(id,'f8',-.12,.36); o.ry = s*sink*own(id,'f9',-.7,.7); o.hx = -flare*.3+sink*own(id,'f10',.1,.6); o.fl = -flare*own(id,'f11',.1,.8); o.fr = -flare*own(id,'f12',.1,.8); o.sp = flare*.4; },
  // It loses its shape from the top down and spreads.
  pour(o,id,p) { const s = handed(id,'f0'), melt = rise(p,.04,own(id,'f1',.70,.98)), wave = Math.sin(p*own(id,'f2',10,22)+own(id,'f3',0,3))*(1-p);
    o.sy = 1-melt*own(id,'f4',.58,.84); o.sx = 1+melt*own(id,'f5',.12,.52)+wave*.05; o.sz = 1+melt*own(id,'f6',.12,.52)-wave*.05; o.rz = wave*own(id,'f7',.04,.18)+s*melt*own(id,'f8',-.1,.2); o.px = melt*own(id,'f9',-.18,.28); o.ry = s*melt*own(id,'f10',-.9,.9); o.hx = melt*own(id,'f11',0,.7); o.z = -melt*own(id,'f12',-.06,.12); },
  // Folded shut like paper, and drawn down into its own shadow.
  shadow(o,id,p) { const s = handed(id,'f0'), fold = rise(p,own(id,'f1',.05,.25),own(id,'f2',.62,.95)), shiver = Math.sin(p*own(id,'f3',26,50))*bump(p*1.6)*.05;
    o.sz = 1-fold*own(id,'f4',.35,.8); o.sx = 1-fold*own(id,'f5',-.25,.5); o.sy = 1-fold*own(id,'f6',.05,.55)+bump(p*2)*.05; o.ry = s*fold*own(id,'f7',.3,2.2); o.rz = shiver+s*fold*own(id,'f8',-.28,.28); o.px = fold*own(id,'f9',-.30,.34); o.y = -fold*own(id,'f10',-.12,.10); o.sp = -fold*own(id,'f11',.1,.7); o.hx = fold*own(id,'f12',0,.6); },
  // Locks solid, tips a hand's breadth, and breaks.
  shatter(o,id,p) { const s = handed(id,'f0'), lock = rise(p,0,.10), tip = rise(p,.12,own(id,'f1',.42,.7)), buzz = Math.sin(p*own(id,'f2',90,150))*bump(p/.4)*.018;
    o.px = -lock*own(id,'f3',.02,.24)+tip*own(id,'f4',-.45,.45)+buzz; o.rz = s*tip*own(id,'f5',.05,.55)+buzz; o.ry = s*tip*own(id,'f6',-.5,.5); o.y = tip*own(id,'f7',-.05,.06); o.sy = 1+lock*own(id,'f8',-.03,.07); o.hx = -lock*own(id,'f9',0,.4); o.fl = -lock*own(id,'f10',-.3,.7); o.fr = -lock*own(id,'f11',-.3,.7); o.sp = lock*own(id,'f12',0,.4); },
  // All its weight, one way, and it bounces once.
  topple(o,id,p) { const s = handed(id,'f0'), way = own(id,'f1',-1,1), land = own(id,'f2',.42,.60), t = clamp((p-.08)/(land-.08)), over = p < land ? t*t*t*.2+t*t*.8 : 1-Math.abs(Math.sin((p-land)*own(id,'f3',12,20)))*.10*Math.exp(-(p-land)*7);
    const sway = -bump(p/.16)*own(id,'f4',.04,.14); o.rz = s*(sway+over*own(id,'f5',.8,1.32)*Math.sqrt(1-way*way*.7)); o.px = sway+over*way*own(id,'f6',.5,.95); o.ry = s*over*own(id,'f7',-.45,.55); o.y = over*own(id,'f8',.03,.12); o.hx = over*own(id,'f9',-.4,.4); o.fl = over*own(id,'f10',-.7,.4); o.fr = over*own(id,'f11',-.7,.4); o.hl = over*own(id,'f12',-.5,.4); },
  // A feather's way down: round and round, and it lands without a sound.
  drift(o,id,p) { const s = handed(id,'f0'), down = rise(p,0,.95), turn = own(id,'f1',1.6,4.6), wide = own(id,'f2',.08,.26);
    o.y = bump(clamp(p*1.15))*own(id,'f3',.16,.42); o.x = s*Math.sin(p*turn*1.5)*wide; o.z = (Math.cos(p*turn*1.5)-1)*wide*.6; o.ry = s*down*turn; o.rz = s*Math.sin(p*own(id,'f4',6,12))*own(id,'f5',.12,.44)+s*down*own(id,'f6',.1,.6); o.px = down*own(id,'f7',-.3,.7); o.sp = (1-p)*own(id,'f8',.3,1); o.wg = Math.sin(p*own(id,'f9',14,30))*.4*(1-p); o.hx = down*own(id,'f10',.1,.7); o.hl = o.hr = own(id,'f11',.1,.6)*down; },
  // Rolls up small, the way it sleeps.
  curl(o,id,p) { const s = handed(id,'f0'), in1 = rise(p,.02,own(id,'f1',.36,.62)), lie = rise(p,own(id,'f2',.28,.46),own(id,'f3',.66,.9));
    o.bend = in1*own(id,'f4',.35,.8); o.hx = in1*own(id,'f5',.4,1); o.fl = -in1*own(id,'f6',.3,.9); o.fr = -in1*own(id,'f7',.3,.9); o.hl = -in1*own(id,'f8',.4,.9); o.hr = o.hl; o.ufl = o.ufr = in1*.6; o.uhl = o.uhr = in1*.8; o.sy = 1-in1*own(id,'f9',.12,.34); o.px = in1*own(id,'f10',.1,.5); o.rz = s*lie*own(id,'f11',.45,1.25); o.ry = s*lie*own(id,'f12',-.7,.7); o.y = lie*own(id,'f13',.02,.10); o.ty = s*in1*1.1; },
  // The air goes out of it.
  deflate(o,id,p) { const s = handed(id,'f0'), out = rise(p,.05,own(id,'f1',.7,.96)), flap = Math.sin(p*own(id,'f2',18,40))*(1-p)*bump(p*1.2);
    o.sy = 1-out*own(id,'f3',.42,.74); o.sx = 1+out*own(id,'f4',.02,.24)+flap*.06; o.sz = 1+out*own(id,'f5',.02,.24)-flap*.05; o.rz = flap*own(id,'f6',.05,.2)+s*out*own(id,'f7',-.15,.38); o.px = out*own(id,'f8',-.2,.55); o.ry = s*out*own(id,'f9',-.7,.7)+flap*.1; o.hx = out*own(id,'f10',.3,.9); o.fl = out*own(id,'f11',-.2,.5); o.fr = out*own(id,'f12',-.2,.5); },
};

// ── Struck ── `p` runs 0–1 through the reaction. The blow decides the way: from above it presses down, from below it
// lifts, from the side it turns. The body decides what it does about it.
const reactMix = { parry:.25, flutter:.45, skid:.5, tumble:.3, whip:.4, stagger:.5, spin:.3, wobble:.4, bristle:.45, recoil:.55 };
const reactPoses = {
  parry(o,id,q,s) { const up = held(q,.09,.42), shove = ring(q,.05,own(id,'r1',26,40),8); o.ry = s*up*own(id,'r2',.18,.55); o.px = -up*own(id,'r3',-.12,.18)-shove*.07; o.rz = s*up*own(id,'r4',-.16,.20); o.sy = 1-up*own(id,'r5',.03,.12); o.z = -shove*own(id,'r6',.02,.06); o.fl = -up*own(id,'r7',.2,1.1); o.fr = -up*own(id,'r8',0,.7); o.hx = up*own(id,'r9',.1,.45); o.hy = -s*up*own(id,'r10',.1,.4); },
  flutter(o,id,q,s) { const up = bump(q)*(1-q*.3); o.y = up*own(id,'r1',.10,.24); o.z = -bump(q*1.0)*own(id,'r2',.06,.22); o.px = -held(q,.1,.4)*own(id,'r3',.12,.50); o.rz = s*Math.sin(q*own(id,'r4',5,10))*(1-q)*own(id,'r5',.12,.42); o.ry = s*up*own(id,'r6',-.4,.4); o.wg = Math.sin(q*own(id,'r7',26,44))*(1-q)*.9; o.sp = up*own(id,'r8',.2,.8); o.hl = o.hr = up*own(id,'r9',.2,.7); },
  skid(o,id,q,s) { const back = held(q,.12,.5), dig = ring(q,.06,own(id,'r1',14,24),5); o.z = -back*own(id,'r2',.08,.22); o.px = -dig*own(id,'r3',.05,.16)+back*own(id,'r4',.02,.18); o.sy = 1-back*own(id,'r5',.03,.10); o.ry = s*back*own(id,'r6',-.26,.26); o.rz = s*dig*own(id,'r7',.02,.10); o.fl = -back*own(id,'r8',.1,.55); o.fr = -back*own(id,'r9',.1,.55); o.hl = o.hr = back*own(id,'r10',.05,.4); o.hx = back*own(id,'r11',-.1,.35); },
  tumble(o,id,q,s) { const over = ease(clamp(q/own(id,'r1',.62,.86))); o.px = -over*TAU; o.pivot = .5; o.y = bump(clamp(q/.8))*own(id,'r2',.06,.26); o.z = -bump(q)*own(id,'r3',.12,.30); o.rz = s*bump(q)*own(id,'r4',-.4,.4); o.ry = s*bump(q)*own(id,'r5',-.5,.5); const tuck = bump(clamp(q/.8)); o.hl = o.hr = -tuck*own(id,'r6',.2,.8); o.hx = tuck*own(id,'r7',.1,.6); o.sy = 1-tuck*own(id,'r8',.02,.12); },
  whip(o,id,q,s) { const n = own(id,'r1',.18,.42), f = own(id,'r2',9,17), d = Math.exp(-q*own(id,'r3',2,4))*Math.min(1,q*12); o.bend = -Math.sin(q*f+.6)*n*d; o.ry = s*Math.sin(q*f-.6)*n*.9*d; o.tw = -s*Math.sin(q*f-1.4)*n*d; o.x = s*Math.sin(q*f-1)*own(id,'r4',.03,.13)*d; o.hx = Math.sin(q*f-1.6)*n*1.2*d; o.px = -d*own(id,'r5',.03,.24); o.rz = s*Math.cos(q*f)*own(id,'r6',.02,.16)*d; o.ty = s*Math.sin(q*f-2.4)*d; },
  stagger(o,id,q,s) { const one = bump(clamp(q/.42)), two = bump(clamp((q-.34)/.5)); o.z = -(one*own(id,'r1',.06,.16)+two*own(id,'r2',.03,.11)); o.rz = s*(one*own(id,'r3',.10,.32)-two*own(id,'r4',.06,.24)); o.px = -one*own(id,'r5',.08,.30)+two*own(id,'r6',.02,.16); o.ry = s*(one*own(id,'r7',-.3,.45)-two*.1); o.hl = -one*.6; o.hr = -two*.6; o.uhl = one; o.uhr = two; o.fl = one*own(id,'r8',-.9,.5); o.fr = two*own(id,'r9',-.9,.5); o.hx = -one*.25+two*own(id,'r10',.05,.4); },
  // Turned right round by the blow, and square to the enemy again when it stops.
  spin(o,id,q,s) { const round = ease(clamp(q/own(id,'r1',.58,.84))); o.ry = s*round*TAU; o.y = bump(q)*own(id,'r2',.03,.15); o.rz = s*bump(q)*own(id,'r3',.06,.32); o.z = -bump(q)*own(id,'r4',.05,.18); o.px = -bump(q)*own(id,'r5',-.12,.28); o.sp = bump(q)*own(id,'r6',.2,.8); },
  wobble(o,id,q,s) { const f = own(id,'r1',14,26), d = Math.exp(-q*own(id,'r2',2.4,4.4))*Math.min(1,q*14), w = Math.sin(q*f); o.sy = 1-Math.cos(q*f)*d*own(id,'r3',.12,.28); o.sx = 1+w*d*own(id,'r4',.05,.20); o.sz = 1+Math.cos(q*f)*d*own(id,'r5',.05,.20); o.rz = s*w*d*own(id,'r6',.06,.30); o.px = -Math.cos(q*f*.7)*d*own(id,'r7',.04,.26); o.y = Math.max(0,w)*d*own(id,'r8',.02,.13); o.ry = s*Math.sin(q*f*.6)*d*own(id,'r9',-.3,.3); },
  bristle(o,id,q,s) { const puff = held(q,.10,.55), buzz = Math.sin(q*own(id,'r1',60,100))*puff; o.sx = 1+puff*own(id,'r2',.05,.18); o.sy = 1+puff*own(id,'r3',-.10,.12); o.sz = 1+puff*own(id,'r4',.03,.16); o.rz = buzz*.03+s*puff*own(id,'r5',-.12,.18); o.px = -puff*own(id,'r6',-.20,.26); o.z = -puff*own(id,'r7',.03,.14); o.ry = s*puff*own(id,'r8',-.35,.35)+buzz*.02; o.hx = puff*own(id,'r9',-.3,.4); o.fl = o.fr = -puff*own(id,'r10',0,.5); o.sp = puff*own(id,'r11',.1,.6); },
  recoil(o,id,q,s) { const back = bump(clamp(q/own(id,'r1',.5,.8))), land = bump(clamp((q-.55)/.45)); o.z = -back*own(id,'r2',.10,.28); o.y = back*own(id,'r3',.03,.18); o.px = -back*own(id,'r4',.04,.36)+land*own(id,'r5',.04,.20); o.ry = s*back*own(id,'r6',.05,.5); o.rz = s*back*own(id,'r7',-.22,.22); o.bend = -back*own(id,'r8',.05,.28); o.fl = -back*own(id,'r9',.1,.8); o.fr = -back*own(id,'r10',.1,.8); o.sy = 1-land*own(id,'r11',.04,.13); o.tx = back*.5; o.hx = land*.2; },
};
const blowPose = (o,from,q,power) => { const n = Math.exp(-q*5)*Math.min(1,q*14)*power; if (from === 'above') { o.sy -= .20*n; o.sx += .07*n; o.sz += .07*n; o.hx += .3*n; o.y -= .02*n; } else if (from === 'below') { o.y += .18*bump(q)*power; o.px -= .18*n; o.hx -= .35*n; } else if (from === 'round') { o.rz *= 1.35; o.ry *= 1.35; } else o.z -= .04*n; };

// ── Awakening ── `p` 0–1, the light breaks out at .53.
const wakeMix = .55;
const wakePoses = {
  rear(o,id,p) { const g = held(p,.36,.44,.54), u = held(p-.40,.14,.42,.6); o.sy = 1-g*own(id,'w1',.06,.16)+u*.05; o.px = g*own(id,'w2',.05,.24)-u*own(id,'w3',.26,.58); o.y = u*own(id,'w4',.02,.12); o.fl = -u*own(id,'w5',.5,1.2); o.fr = -u*own(id,'w6',.5,1.2); o.ufl = u*.5; o.ufr = u*.5; o.hl = o.hr = u*own(id,'w3',.26,.58)*.8; o.hx = g*.2-u*own(id,'w7',.1,.45); o.rz = u*own(id,'w8',-.16,.16); o.ry = u*own(id,'w9',-.35,.35); },
  wings(o,id,p) { const g = held(p,.38,.46,.56), u = held(p-.42,.13,.36,.58); o.sp = -g*.5+u*own(id,'w1',.8,1.5); o.y = -g*.02+u*own(id,'w2',.08,.30); o.px = g*own(id,'w3',.08,.30)-u*own(id,'w4',.06,.34); o.wg = Math.sin(p*own(id,'w5',18,34))*u*.35; o.sy = 1-g*own(id,'w6',.04,.13)+u*own(id,'w10',-.02,.07); o.ry = u*own(id,'w7',-.5,.5); o.rz = Math.sin(p*own(id,'w11',8,16))*u*own(id,'w8',-.14,.14); o.hx = g*.35-u*own(id,'w9',.05,.4); o.hl = o.hr = u*.4; },
  coil(o,id,p) { const g = held(p,.40,.46,.56), u = held(p-.44,.12,.36,.56), s = handed(id,'w0'); o.ry = s*(g*own(id,'w1',.3,1.0)-u*own(id,'w2',.05,.45)); o.tw = s*g*own(id,'w3',.1,.5); o.bend = g*own(id,'w4',.05,.35)-u*own(id,'w5',.05,.3); o.sy = 1-g*own(id,'w6',.10,.26)+u*own(id,'w7',.06,.20); o.sx = o.sz = 1+g*.06-u*.05; o.y = u*own(id,'w8',.01,.10); o.hx = g*.3-u*own(id,'w9',.1,.4); o.rz = -s*u*own(id,'w10',-.12,.2); o.ty = s*g; },
  stomp(o,id,p) { const n = 2+Math.round(own(id,'w1',0,1)), e = p/.56, i = Math.min(n-1,Math.floor(e*n)), q = e < 1 ? e*n-i : 1, s = i%2 ? -1 : 1, up = e < 1 ? bump(q) : 0, u = held(p-.46,.10,.34,.54); o.rz = s*up*own(id,'w2',.08,.22); o.y = up*own(id,'w3',.03,.10)*(1+i*.4); o.uhl = s > 0 ? up : 0; o.uhr = s < 0 ? up : 0; o.ufl = o.uhr; o.ufr = o.uhl; o.fl = -o.ufl*.6; o.fr = -o.ufr*.6; o.px = up*own(id,'w4',-.12,.12)-u*own(id,'w5',.05,.26); o.sy = 1+u*own(id,'w6',.03,.13)-(e < 1 ? (1-up)*.05 : 0); o.sx = 1+u*own(id,'w7',.01,.11); o.sp = u*own(id,'w8',.2,.9); o.ry = s*up*own(id,'w9',-.2,.2); o.hx = -u*own(id,'w10',.05,.4); },
  spinup(o,id,p) { const s = handed(id,'w0'), turns = 1+Math.round(own(id,'w1',0,1)), t = rise(p,own(id,'w2',.10,.24),own(id,'w3',.60,.76)); o.ry = s*t*TAU*turns; o.y = bump(clamp((p-.12)/.75))*own(id,'w4',.06,.26); o.sy = 1-held(p,.12,.18,.3)*own(id,'w5',.06,.16)+bump(p)*own(id,'w6',.02,.10); o.sp = bump(p)*own(id,'w7',.3,1.1); o.rz = s*bump(p)*own(id,'w8',.02,.20); o.px = bump(clamp(p*1.4-.4))*own(id,'w9',-.24,.14); o.fl = o.fr = -bump(p)*own(id,'w10',.1,.8); },
  // Opens like a flower: small and shut, and then all of it at once.
  bloom(o,id,p) { const g = held(p,.40,.47,.57), u = p < .45 ? 0 : ease((p-.45)/.10)*(1-rise(p,.8,1)), r = ring(p,.55,own(id,'w1',16,30),own(id,'w2',5,9)); o.sy = 1-g*own(id,'w3',.18,.38)+u*own(id,'w4',.08,.20)+r*.05*u; o.sx = 1-g*own(id,'w5',-.06,.12)+u*own(id,'w6',.02,.12)-r*.04*u; o.sz = o.sx; o.sp = -g*.7+u*own(id,'w7',.5,1.3); o.fl = o.fr = g*.4-u*own(id,'w8',.2,1.1); o.hx = g*own(id,'w9',.3,.7)-u*own(id,'w10',.1,.4); o.y = u*own(id,'w11',.02,.14); o.ry = (g-u*.5)*own(id,'w12',-.6,.6); o.rz = u*own(id,'w13',-.12,.12); },
  leap(o,id,p) { const g = held(p,.30,.36,.46), t = clamp((p-.40)/own(id,'w1',.36,.48)), air = 4*t*(1-t), s = handed(id,'w0'), land = bump(clamp((p-.84)/.16)); o.sy = 1-g*own(id,'w2',.10,.24)+air*.07-land*own(id,'w3',.05,.14); o.y = air*own(id,'w4',.24,.52); o.px = g*.12+(t > 0 && t < 1 ? (t-.5)*own(id,'w5',.1,.6) : 0); o.ry = s*ease(t)*(own(id,'w6',0,1) < .4 ? TAU : 0)+s*air*own(id,'w7',-.3,.3); o.rz = s*air*own(id,'w8',-.3,.3); o.fl = -air*own(id,'w9',.3,1.1); o.fr = -air*own(id,'w10',.3,1.1); o.hl = o.hr = air*own(id,'w11',.2,.7); o.ufl = o.ufr = air*.4; o.hx = -air*.25; },
  shake(o,id,p) { const f = own(id,'w1',34,62), n = held(p,.18,.50,.64), u = held(p-.52,.10,.24,.46), w = Math.sin(p*f)*n; o.rz = w*own(id,'w2',.08,.24); o.ry = Math.sin(p*f-.7)*n*own(id,'w3',.05,.24); o.tw = Math.sin(p*f-1.3)*n*own(id,'w4',.05,.25); o.hz = -w*.3; o.hy = Math.sin(p*f-1.8)*n*.35; o.sy = 1-n*own(id,'w5',.02,.12)+u*own(id,'w6',.06,.17); o.px = n*own(id,'w7',.04,.24)-u*own(id,'w8',.08,.34); o.sp = u*own(id,'w9',.2,.9); o.y = u*own(id,'w10',.01,.12); o.hx = -u*.25; },
  levitate(o,id,p) { const u = held(p,own(id,'w1',.42,.60),own(id,'w2',.70,.84)), s = handed(id,'w0'); o.y = u*own(id,'w3',.16,.42)+Math.sin(p*own(id,'w4',9,18))*u*.025; o.ry = s*rise(p,.1,.9)*(own(id,'w5',0,1) < .45 ? TAU : 0)+s*u*own(id,'w6',-.45,.45); o.px = -u*own(id,'w7',-.10,.36); o.rz = Math.sin(p*own(id,'w8',5,10))*u*own(id,'w9',.03,.17); o.sp = u*own(id,'w10',.2,1); o.hl = o.hr = u*own(id,'w11',.1,.5); o.hx = -u*own(id,'w12',.05,.4); o.sy = 1+u*own(id,'w13',-.03,.08); o.fl = o.fr = u*own(id,'w14',-.6,.3); },
  // The great ones bow first. Then they stand up to their full height and look down.
  crown(o,id,p) { const bow = held(p,.28,own(id,'w1',.36,.46),.58), u = held(p-.44,own(id,'w2',.10,.18),.40,.56), r = ring(p,.56,own(id,'w3',18,30),6); o.px = bow*own(id,'w4',.16,.44)-u*own(id,'w5',.08,.30)-r*.03*u; o.sy = 1-bow*own(id,'w6',.06,.20)+u*own(id,'w7',.08,.20); o.sx = 1+u*own(id,'w8',.0,.10); o.sz = 1+u*own(id,'w9',.0,.10); o.y = u*own(id,'w10',.02,.16); o.hx = bow*own(id,'w11',.3,.8)-u*own(id,'w12',-.1,.28); o.sp = -bow*.3+u*own(id,'w13',.4,1.3); o.fl = bow*.3-u*own(id,'w14',0,.8); o.fr = bow*.3-u*own(id,'w15',0,.8); o.ry = bow*own(id,'w16',-.3,.3)+u*own(id,'w17',-.3,.3); o.ty = Math.sin(p*14)*u*.5; },
};

// ── Joy ── On top of the celebration it already has: the way this body cannot stand still.
function cheerPose(o,id,p) {
  const e = bump(p)**.7, s = handed(id,'c0'), f = own(id,'c1',7,19), w = Math.sin(p*f+own(id,'c2',0,6)), n = Math.abs(Math.sin(p*own(id,'c3',6,15)));
  const { gait } = lives[id], light = gait === 'flutter' || gait === 'float' || gait === 'swim', heavy = gait === 'heavy' || gait === 'march';
  o.y = e*(light ? own(id,'c4',.08,.28)+w*.03 : n*own(id,'c4',.03,heavy ? .12 : .26)); o.rz = s*e*(w*own(id,'c5',.02,heavy ? .13 : .24)+own(id,'c6',-.12,.12)); o.ry = s*e*Math.sin(p*own(id,'c7',4,13))*own(id,'c8',-.6,.6);
  o.px = -e*own(id,'c9',-.14,.34)+e*Math.cos(p*f)*own(id,'c10',0,.12); o.sy = 1+e*(n-.4)*own(id,'c11',.02,.15); o.sp = e*own(id,'c12',.1,1); o.fl = -e*(own(id,'c13',.1,1)+w*.25); o.fr = -e*(own(id,'c14',.1,1)-w*.25); o.hx = -e*own(id,'c15',-.1,.4); o.hz = e*w*own(id,'c16',-.2,.2); o.wg = light ? w*e*.7 : 0; o.ty = Math.sin(p*30)*e*.5; o.x = s*e*w*own(id,'c17',-.05,.05);
}

// ── Resting ── A breath deep enough to see, a sway of its own, and now and then the thing only it does.
const habits = {
  sniff(o,id,q) { const e = held(q,.18,.8), n = Math.abs(Math.sin(q*own(id,'h5',18,32))); o.px += e*own(id,'h6',.08,.22); o.hx += e*(own(id,'h7',.14,.36)-n*.10); o.hy += Math.sin(q*6)*e*own(id,'h8',-.4,.4); o.y -= e*.01; },
  glance(o,id,q) { const s = handed(id,'h0'), a = held(q,.10,.36,.44), b = held(q-.48,.08,.32,.42); o.hy += s*(a-b)*own(id,'h6',.35,.7); o.ry += s*(a-b)*own(id,'h7',.06,.26); o.tw += s*(a-b)*.1; o.sy += (a+b)*own(id,'h8',.0,.035); },
  tilt(o,id,q) { const s = handed(id,'h0'), e = held(q,.22,.74); o.hz += s*e*own(id,'h6',.22,.48); o.rz += s*e*own(id,'h7',.03,.13); o.hy -= s*e*own(id,'h8',.0,.25); o.y += bump(q*3)*.01; },
  stretch(o,id,q) { const e = held(q,.36,.66); o.px += e*own(id,'h6',.10,.28); o.bend -= e*own(id,'h7',.10,.3); o.fl -= e*own(id,'h8',.4,.9); o.fr -= e*own(id,'h9',.4,.9); o.hx -= e*own(id,'h10',.12,.35); o.sz *= 1+e*own(id,'h11',.03,.09); o.sy *= 1-e*.05; o.tx += e*.5; },
  shudder(o,id,q) { const e = bump(q)**.5*(1-q*.3), w = Math.sin(q*own(id,'h6',44,76)); o.rz += w*e*own(id,'h7',.05,.12); o.tw += Math.sin(q*50-1)*e*own(id,'h8',.04,.16); o.hz -= w*e*.18; o.sx *= 1+e*own(id,'h9',.01,.05); o.y += e*.008; },
  paw(o,id,q) { const s = handed(id,'h0'), n = Math.max(0,Math.sin(q*own(id,'h5',12,22)))*held(q,.12,.8); if (s > 0) { o.fl += (n*1.1-.35*held(q,.12,.8))*.8; o.ufl += n*.8; } else { o.fr += (n*1.1-.35*held(q,.12,.8))*.8; o.ufr += n*.8; } o.px += held(q,.12,.8)*own(id,'h6',.05,.18); o.hx += held(q,.12,.8)*own(id,'h7',.10,.32); o.rz -= s*held(q,.12,.8)*own(id,'h8',.02,.08); },
  bob(o,id,q) { const w = Math.sin(q*own(id,'h5',12,24)), e = bump(q); o.y += Math.abs(w)*e*own(id,'h6',.03,.08); o.sy *= 1+w*e*own(id,'h7',.02,.07); o.hx += w*e*own(id,'h8',.05,.2); o.rz += Math.sin(q*TAU)*e*own(id,'h9',-.08,.08); },
  preen(o,id,q) { const s = handed(id,'h0'), e = held(q,.2,.78), n = Math.sin(q*own(id,'h5',22,38)); o.hy += s*e*own(id,'h6',.5,.95); o.hx += e*(own(id,'h7',.15,.4)+n*.07); o.sp += e*own(id,'h8',.15,.55); o.rz -= s*e*own(id,'h9',.03,.12); o.ry += s*e*own(id,'h10',.02,.2); },
  doze(o,id,q) { const sink = q < .72 ? ease(q/.72) : 1-ease((q-.72)/.06), wake = bump(clamp((q-.74)/.2)); o.hx += sink*own(id,'h6',.22,.5)-wake*.18; o.px += sink*own(id,'h7',.03,.14); o.sy *= 1-sink*own(id,'h8',.03,.07)+wake*.03; o.rz += sink*own(id,'h9',-.10,.10); },
  scratch(o,id,q) { const s = handed(id,'h0'), e = held(q,.16,.8), n = Math.sin(q*own(id,'h5',40,64)); if (s > 0) { o.hl -= e*(.7+n*.3); o.uhl += e; } else { o.hr -= e*(.7+n*.3); o.uhr += e; } o.rz += s*e*own(id,'h6',.07,.18); o.hz += s*e*own(id,'h7',.15,.4)+n*e*.04; o.hy += s*e*own(id,'h8',.1,.4); o.y += n*e*.004; },
  puff(o,id,q) { const e = held(q,.42,.6,.78), out = bump(clamp((q-.62)/.3)); o.sx *= 1+e*own(id,'h6',.04,.11); o.sz *= 1+e*own(id,'h7',.04,.11); o.sy *= 1+e*own(id,'h8',.01,.06)-out*.05; o.px += -e*own(id,'h9',.03,.13)+out*.09; o.hx += -e*.12+out*own(id,'h10',.1,.3); },
  sway(o,id,q) { const w = Math.sin(q*TAU*(1+Math.round(own(id,'h5',0,1)))), e = bump(q)**.5; o.rz += w*e*own(id,'h6',.08,.18); o.x += w*e*own(id,'h7',.01,.05); o.tw += Math.sin(q*TAU-1)*e*own(id,'h8',.05,.2); o.hz -= w*e*own(id,'h9',.05,.2); },
  hat(o,id,q) { const s = handed(id,'h0'), e = held(q,.24,.6,.78), nod = bump(clamp((q-.7)/.26)); if (s > 0) { o.fl -= e*own(id,'h6',1.1,1.7); o.ufl += e*.7; } else { o.fr -= e*own(id,'h6',1.1,1.7); o.ufr += e*.7; } o.hx += e*own(id,'h7',.08,.22)+nod*.14; o.hz -= s*e*own(id,'h8',.05,.2); o.rz -= s*e*own(id,'h9',.02,.07); },
  listen(o,id,q) { const s = handed(id,'h0'), e = held(q,.12,.84), hop = bump(clamp((q-.3)/.12)); o.hy += s*e*own(id,'h6',.25,.6); o.hz += s*e*own(id,'h7',.1,.3); o.sy *= 1+e*own(id,'h8',.02,.06)+hop*.02; o.hx -= e*own(id,'h9',.06,.22); o.px -= e*own(id,'h10',.0,.08); },
  twirl(o,id,q) { const s = handed(id,'h0'); o.ry += s*ease(q)*TAU; o.y += bump(q)*own(id,'h6',.03,.10); o.sp += bump(q)*own(id,'h7',.2,.7); o.rz += s*bump(q)*own(id,'h8',.02,.13); o.hy += s*bump(clamp(q*2))*own(id,'h9',.1,.35); },
};
// How long the habit takes and how often it comes. A legend never does it in step with its neighbour.
export function habitAt(id,t) {
  const life = lives[id]; if (!life) return null;
  const every = own(id,'h1',5.2,9.4), long = ({ glance:1.9, doze:2.8, sniff:1.5, stretch:1.9, shudder:.75, twirl:1.1, sway:2.2, preen:1.8, hat:1.6 })[life.habit] ?? 1.4;
  const q = ((t+own(id,'h2',0,every))%every)/long;
  return q < 1 ? q : null;
}
function idlePose(o,id,t,quiet) {
  const rate = own(id,'i1',1.5,2.9), a = t*rate+own(id,'i2',0,TAU), b = t*rate*own(id,'i3',.36,.66)+own(id,'i4',0,TAU), n = quiet ? .45 : 1, { gait } = lives[id];
  const airy = gait === 'float' || gait === 'flutter' || gait === 'swim';
  o.sy = 1+Math.sin(a)*own(id,'i5',.012,.030)*n; o.sx = 1-Math.sin(a+own(id,'i6',-.5,.5))*own(id,'i7',.003,.016)*n; o.sz = 1+Math.sin(a)*own(id,'i8',-.012,.016)*n;
  o.rz = Math.sin(b)*own(id,'i9',.012,.048)*n; o.x = Math.sin(b)*own(id,'i10',-.004,.018)*n; o.px = (Math.sin(a-own(id,'i11',.3,1.4))*own(id,'i12',.006,.030)+own(id,'i13',-.03,.03))*n; o.ry = Math.sin(b*.7+1)*own(id,'i14',-.07,.07)*n;
  o.hx = Math.sin(a-1)*own(id,'i15',.015,.06)*n; o.hz = Math.sin(b-.8)*own(id,'i16',-.07,.07)*n; o.tw = Math.sin(b-.5)*own(id,'i17',-.06,.06)*n; o.ty = Math.sin(a*.9)*own(id,'i18',.06,.3)*n;
  if (airy) o.y = (.02+Math.sin(a*.8)*own(id,'i19',.012,.034))*n;
  if (quiet) return;
  const q = habitAt(id,t);
  if (q !== null) habits[lives[id].habit](o,id,q);
}

// ── Blows with too little body in them ── [coil back, turn away, lift, drive forward, tip] for the ones that stood still
// while their effect did the work, and for the four pairs that swung alike.
const english = {
  askefroe:[-.26,.55,.10,.24,.18], pipple:[-.14,-.50,.16,.16,-.22], bulwink:[-.10,.10,.05,.30,.06], mirrow:[.16,.62,.14,-.10,.10], coalossus:[-.34,.22,.05,.30,-.08], colossum:[-.24,-.34,.04,.34,.12],
  lumlet:[-.18,.30,.22,.26,-.14], mossum:[-.22,-.42,.10,.20,.16], rivvet:[-.12,.48,.08,.28,-.10], skifer:[-.16,-.12,.03,.26,-.05], tuffel:[-.36,.18,.08,.32,.08], clapper:[.20,-.14,.05,-.16,.10],
  cairnflare:[-.20,.30,.12,.20,.14], coralump:[-.08,-.36,.03,.30,-.12], wispin:[.10,.44,.16,.12,.24], nyxie:[-.24,-.30,.20,.22,-.16], daybreak:[-.22,.20,.12,.26,-.10], moonstitch:[.08,-.52,.06,.12,.22], snuffin:[-.18,-.24,.18,.28,.20], lenslet:[.14,.36,.10,.10,-.24],
};
function swingPose(o,id,p,hand,again) {
  const e = english[id], back = held(p,.34,.46,.58), hit = p < .5 ? 0 : p < .59 ? ((p-.5)/.09)**2 : 1-rise(p,.64,.90);
  if (e) { o.px = back*e[0]+hit*e[3]; o.ry = hand*back*e[1]; o.y = back*e[2]*.6; o.rz = hand*(back*e[4]-hit*e[4]*.6); o.sy = 1-back*.08+(p > .59 ? hit*.03 : 0); o.sz = 1+hit*.07; o.fl = back*.3-hit*.5; o.fr = back*.3-hit*.5; o.hx = back*.12-hit*.1; }
  // The second time in a match it knows the enemy: from the other side, and with more behind it.
  if (again) { const n = 1+Math.min(2,again)*.25; o.px += (-back*.14+hit*.10)*n; o.ry -= hand*back*.34*n; o.rz -= hand*back*.12*n; o.sy -= back*.07*n; o.sz += hit*.06*n; o.y += back*.03*n; }
}
// The first steps onto the board for the fifty who came with The Way Home.
function enterPose(o,id,p) {
  const k = bump(p)**.45, turns = Math.max(1,Math.round(2/strideOf(id)));
  walkPose(id,{ k, at:p*turns, lap:ease(p) },o);
  const land = bump(clamp((p-.80)/.20)); o.sy -= land*own(id,'e1',.05,.13); o.sx += land*.03; o.sp += held(p-.30,.2,.5,.7)*own(id,'e2',.1,.7); o.hx -= held(p-.55,.12,.32,.45)*own(id,'e3',.05,.3); o.rz += bump(p)*own(id,'e4',-.1,.1);
}

// The whole of it. `mix` tells the rig how much of its shared motion to keep under this one.
export function lifePose(id,state) {
  const life = lives[id], o = still(); let mix = 1;
  if (!life || state.calm) return { pose:o, mix };
  const { action, progress:p = 0, t = 0 } = state;
  if (action === 'walk' || state.walk?.k > .001) walkPose(id,action === 'walk' ? { k:bump(p)**.3, at:p*3, lap:ease(p) } : state.walk,o);
  else if (action === 'idle') idlePose(o,id,t+(state.facing < 0 ? 3.7 : 0),state.quiet);
  else if (action === 'fall') { mix = falls[life.fall].mix; fallPoses[life.fall](o,id,p); }
  else if (action === 'hit') { mix = reactMix[life.react]; if (p > 0 && p < 1) { const side = state.blowSide ?? handed(id,'r0'), power = .62+.55*(state.power ?? .5); reactPoses[life.react](o,id,p,side); if (power !== 1 && life.react !== 'tumble' && life.react !== 'spin') for (const key in o) if (key !== 'pivot') o[key] = key[0] === 's' && key !== 'sp' ? 1+(o[key]-1)*power : o[key]*power; blowPose(o,state.blow,p,power); } }
  else if (action === 'wake') { mix = wakeMix; wakePoses[life.wake](o,id,p); }
  else if (action === 'cheer') cheerPose(o,id,p);
  else if (action === 'enter') { if (state.home) enterPose(o,id,p); }
  else if (action === 'attack') {
    swingPose(o,id,p,state.hand ?? 1,state.again ?? 0);
    // Struck in the middle of its own swing: half of what it would have done, on top of the blow it is giving.
    if (state.hurt > 0 && state.hurt < 1 && !['tumble','spin'].includes(life.react)) {
      const jar = still(); reactPoses[life.react](jar,id,state.hurt,state.blowSide ?? 1);
      for (const key in o) if (key !== 'pivot') o[key] += key[0] === 's' && key !== 'sp' ? (jar[key]-1)*.5 : jar[key]*.5;
    }
  }
  // Feet stay on the stone: what would sink into the ground becomes a bend of the body instead.
  if (o.y < 0 && action !== 'fall' && life.gait !== 'float' && life.gait !== 'swim' && life.gait !== 'flutter') { o.sy *= 1+o.y; o.y = 0; }
  return { pose:o, mix };
}
// Whole strides for a stretch of ground, and never faster than the body could manage.
export const stridesFor = (id,distance,height) => {
  const { gait } = lives[id] ?? {}; if (gait === 'roll') return 1;
  return Math.min({ heavy:2, float:2, swim:2, hop:2, boot:2, slither:2 }[gait] ?? 3,Math.max(1,Math.round(distance/(strideOf(id)*Math.max(.5,height)))));
};
// How its own thing shows itself when it wakes.
const wakeWays = ['ring','climb','crown','burst','rise','orbit'];
export const wakeOf = id => ({ way:wakeWays[Math.floor(own(id,'t1',0,5.999))], turns:handed(id,'t2')*own(id,'t3',.45,1.5), wide:own(id,'t4',.62,.95), late:own(id,'t5',.02,.09) });
