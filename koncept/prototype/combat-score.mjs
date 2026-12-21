import { homeLines } from './way-home-moves.mjs';

// Blocking notes for the existing rigs. Each line is a deliberate combination
// of gesture, contact, celebration, accent note (MIDI), interval and handedness.
// The sign mirrors the movement. No random seed or change to battle timing.
const parts = `
ombi spring fork salute 67 7
askefroe scoop fan bounce 74 -5
kazrith coil corona crown 43 12
cindrel flare cut hover 79 4
pyrrit plunge comet flutter 71 -7
sootling flick spray skip 72 3
flarrow glide fork flutter 76 12
brazik brace drum salute 51 -7
kindra flick comet wave 69 7
emberhorn hook fork rear 52 5
scoriax hook corona salute 56 -4
tindertusk shove fan stamp 46 -7
ashwing glide fan hover 62 12
forgepup bound drum shake 60 7
magmole scoop quake shake 48 -5
cairnflare brace comet stamp 54 12
vulkit spring cut skip 75 -4
slagmaw bite drum rear 39 5
pyrelisk coil fork sway 59 -7
furnax shove corona crown 44 12
coalossus hammer quake stamp 33 -12
ignarok plunge quake crown 40 7
embermane bite fan shake 47 -5
solfurn flare corona salute 58 12
calderon hammer drum crown 35 -7
revling bound spray shake 73 -5
bulo scoop bubbles bounce 63 7
rillik glide spray flutter 78 7
glintfin glide cut sway 84 -7
dribble spring bubbles bounce 81 4
pipple flick bubbles skip 76 -5
murl bite bubbles shake 66 5
skimmit spring spray skip 80 7
brinket brace bubbles salute 62 -4
lapwyn bound fan bounce 72 12
ondeel coil spray sway 64 7
coralump brace quake stamp 41 5
swashle hook cut wave 69 -7
mistrel flare bubbles hover 75 12
tidewhisk bound cut shake 74 7
pearlback shove bubbles crown 48 7
keluma coil bubbles hover 68 -5
surgefin plunge spray sway 61 12
nautilux coil corona hover 70 -7
harbrook hammer spray stamp 42 5
glacielle flare fork wave 81 7
marrowave hook spray rear 57 -5
abyssoth bite spray crown 34 -7
thalmora scoop corona sway 55 12
leviarch plunge bubbles rear 38 -12
mossum glide petals flutter 72 7
agerly spring petals shake 67 -5
cindervale brace petals crown 50 12
spriggle flick petals bounce 82 7
nubbin scoop petals skip 78 4
mothlet flare petals flutter 84 -5
budlow spring fan bounce 70 3
thornip flick fork shake 71 -7
loamy scoop drum bounce 52 7
fernwick hook petals wave 65 -5
burrowl plunge petals shake 63 4
petalynx bound petals skip 74 12
barkbit bite petals shake 64 -4
hollo flare petals sway 57 -7
mulchin shove petals bounce 54 7
briarback brace fork stamp 45 -5
willowisp coil petals hover 81 12
verdantler hook petals rear 58 7
grumroot hammer petals salute 40 -7
mosshorn shove quake rear 49 12
thicketusk scoop fork stamp 44 -5
oldbough brace petals wave 43 7
sylvara glide petals crown 76 -7
heartwood flare quake crown 48 12
yggrum hammer petals stamp 36 -12
plumm flick corona bounce 66 -4
vexara coil cut crown 52 -7
wispin flare comet hover 79 12
murkit spring cut shake 73 -5
noxlet plunge cut flutter 71 3
lullamoth glide corona flutter 76 -7
duskit bound comet skip 77 7
shadeling flick cut sway 62 -5
veilet coil comet sway 74 4
hushwing plunge corona hover 69 -12
mirrow flare cut wave 72 -7
gloamer glide comet sway 64 -5
inkmaw bite cut shake 47 -4
umbrette flick fan wave 75 7
nyxie spring comet flutter 82 -7
phantusk shove cut rear 46 -5
somnol scoop comet sway 60 -12
creptile bite comet sway 53 7
eclipsa flare corona hover 70 -5
moonmask hook comet salute 61 4
revenor brace cut crown 43 -7
noctilus coil fan hover 56 12
umbralisk coil quake rear 42 -5
lunessa flare comet crown 68 7
nihilune plunge comet crown 37 -12
skifer shove drum stamp 46 -4
tuffel hammer quake salute 38 7
pebblo spring drum bounce 67 -7
cobbit bound quake skip 64 5
rivvet flick drum salute 72 4
tinkit flick fork wave 79 -5
gravlet coil drum hover 63 -7
latchkin bite drum wave 60 5
bulwink brace drum shake 54 -4
slabbo hammer drum stamp 45 7
keystone brace quake salute 50 -5
ironhide shove drum rear 40 5
mortarr scoop drum salute 48 -7
gatelin brace fan wave 58 7
anvilon hammer fork stamp 43 12
gearling hook drum bounce 69 -7
turrum flare drum salute 51 4
cragmaw bite quake rear 39 -5
buttress shove quake stamp 41 -7
wardstone brace corona crown 47 12
colossum hammer fan stamp 34 7
rampor shove fork rear 42 -7
bastior hook quake salute 37 5
aegisaur brace drum crown 36 -7
citadrel hammer corona crown 32 12
olumo flare fork flutter 76 7
brontik hammer fork salute 50 -5
glimmo spring corona bounce 81 12
twinkit bound fork skip 78 -7
lumlet flick corona hover 85 4
zipzap spring fork skip 88 7
dawnlet glide corona hover 79 7
beamish flick comet salute 74 12
prismew bound corona shake 80 -5
halowl glide fork hover 77 12
voltik flick fork bounce 83 -7
solette flare fan wave 75 4
raylynx bound fork rear 67 12
glintor hook fork wave 72 -5
stellit plunge fork flutter 82 7
auroram shove comet rear 59 -7
lanternaut scoop corona hover 69 12
thundrum hammer corona stamp 45 -7
corusk coil fork hover 73 4
prismane bite fork crown 57 7
heliora flare corona wave 80 12
zenithar plunge fan salute 66 -7
astralon glide comet crown 71 7
solarch brace fork crown 58 5
novaryn plunge corona crown 64 12`;

// Lateral step, lift, bank, torso drive, neck, anticipation apex, leading paw.
const gestures = {
  spring:[.19,.25,.13,-.09,.17,.34,.15], scoop:[-.12,.13,-.14,-.27,-.23,.4,.32],
  coil:[.31,.04,.24,.13,-.17,.29,.04], flare:[0,.16,.03,-.21,.23,.38,-.16],
  plunge:[-.16,.29,-.19,.23,.09,.24,.1], flick:[.08,.04,.13,-.05,-.08,.43,.42],
  glide:[.32,.12,.32,-.1,.12,.25,-.17], brace:[-.035,0,.03,.19,.16,.39,.11],
  hook:[-.29,.03,-.23,.05,-.09,.32,.37], shove:[.055,0,.06,.24,.1,.36,.15],
  bound:[.13,.18,.1,-.16,.19,.32,.18], bite:[.12,.025,.11,.14,.29,.41,0],
  hammer:[-.07,.085,-.08,.31,.16,.33,.31]
};
const contact = {
  fork:[.53,1.06], fan:[1.02,1.2], corona:[.12,1.15], cut:[-.46,.91], comet:[-.75,1.22],
  spray:[.84,.93], drum:[.03,1], quake:[.17,1.25], bubbles:[.38,.88], petals:[-.36,.94]
};
export const score=Object.fromEntries(parts.trim().split('\n').concat(homeLines('score')).map(line=>{
  const [id,gesture,mark,joy,note,interval]=line.split(' ');
  const [step,lift,bank,drive,nod,peak,paw]=gestures[gesture];
  const [angle,span]=contact[mark], side=Math.sign(interval);
  const pitch=440*2**((+note-69)/12);
  // Lower voices brace early, higher voices wait and spring. Vary only the
  // preparation and recovery windows; the rule engine owns contact.
  const beat=(+note-32)/56;
  const gather=peak*.64+(.19+.26*beat)*.36;
  const rebound=.70+.12*(1-beat);
  return [id,{id,gesture,mark,joy,step:step*side,lift,bank:bank*side,drive,nod,peak:gather,rebound,paw,
    side,angle:angle*side,span,pitch,ratio:2**(+interval/12)}];
}));
const hump=(p,at,length)=>Math.max(0,1-((p-at)/length)**2)**2;
// Body rig contact is .59 even for ranged moves, which release before impact.
export function gestureAt(s,p){
  const wind=hump(p,s.peak,Math.min(s.peak,.59-s.peak));
  const snap=hump(p,.59,.135),trail=hump(p,s.rebound,Math.min(.21,1-s.rebound));
  const turn=s.side*(wind*.18-snap*.11+trail*.05);
  return {bx:s.drive*(snap-wind*.72),hx:s.nod*(snap-.55*wind-.4*trail),
    by:turn*(s.gesture==='coil'||s.gesture==='hook'?2:1),hy:-turn*.65,
    fa:s.paw*(wind-snap),fb:s.paw*(.35*snap-.6*wind)};
}
export function celebration(s,p){
  const a=hump(p,.34,.31),b=hump(p,.70,.28),all=Math.sin(Math.PI*p);
  let jump=0,yaw=0,roll=0,pitch=0,arms=0;
  switch(s.joy){
    case 'stamp': pitch=-.22*a+.17*b; jump=.085*a;arms=a;break;
    case 'salute':yaw=-.29*all;pitch=-.14*a;arms=all;break;
    case 'rear':pitch=-.37*a-.12*b;jump=.10*a;arms=a;break;
    case 'shake':yaw=.32*Math.sin(p*5*Math.PI)*all;roll=.1*(a-b);break;
    case 'flutter':jump=.32*all;roll=.24*(a-b);arms=a+b;break;
    case 'bounce':jump=.32*a+.17*b;pitch=.21*(b-a);break;
    case 'skip':jump=.18*a+.26*b;roll=.22*(b-a);yaw=.28*all;break;
    case 'crown':pitch=-.22*all;arms=all;jump=.055*all;break;
    case 'wave':yaw=.2*all;arms=a+b;roll=.18*(a-b);break;
    case 'sway':yaw=.34*(a-b);pitch=-.2*all;break;
    case 'hover':jump=.21*all;pitch=-.18*a;roll=.14*all;break;
  }
  return {jump,yaw:yaw*s.side,roll:roll*s.side,pitch,arms};
}
