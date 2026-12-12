// What the legends remember. Each creature has three short memories, unlocked by fighting beside it.
// Also the words the card guide explains, and the three decks a new Awakener can borrow.
(() => {
  const memories = {
    ombi: ['The first thing I saw was your hand. It was warm, so I stayed.', 'Before the Hollow, I kept one lantern lit on the forge road. Just one.', 'Kazrith let me sleep in the curl of its tail. I think it still knows me.'],
    askefroe: ['I hid under the ash for so long I forgot I was hiding.', 'The forge children used to race me. I let them win, mostly.', 'Ash is not the end of a fire. It is where the next one sleeps.'],
    cindrel: ['My tail went out once. I cried until it lit again.', 'I know every warm rock between the forge and the sea.', 'The Hollow passed right over me. I was too small to notice. Lucky.'],
    brazik: ['I carried coal to the forge every morning. Nobody asked me to.', 'When the lights went out, I kept carrying. There was nowhere to bring it.', 'Give me something to carry and I am happy. That is all.'],
    kazrith: ['I held the mountain shut so the fire would not burn the villages.', 'The Hollow did not fight me. It asked me what I was guarding, and I could not remember.', 'You did not wake me with strength. You reminded me who lives below the mountain.'],
    revling: ['I felt the wave coming and nobody believed me.', 'There was a harbour here with blue lanterns. I counted them every night.', 'The sea remembers everything. You only have to ask it slowly.'],
    rillik: ['I followed a current under the reef and came out somewhere with no name.', 'I showed the lantern boats the safe way home. All of them.', 'The whirlpool was not always hungry. Something fell into it that it cannot swallow.'],
    pipple: ['My bubbles used to carry messages. Now they just pop.', 'I once blew a bubble so big a gull sat on it.', 'If you hold a bubble up to the light, you can see the old reef inside.'],
    glintfin: ['The ice sings when it cracks. I sing back.', 'I guarded the cold spring where the moon comes to drink.', 'Frost is only water that decided to stay.'],
    bulo: ['The island on my back was a village once. I still hear its bell.', 'When someone remembers a lost place, a new tree grows on me.', 'I move slowly so nothing falls off. Not the trees. Not the memories.'],
    mossum: ['I began as an acorn that stayed where it fell.', 'A bird lived in my cap for a whole summer. I did not move once.', 'Roots talk to each other. They told me you were coming.'],
    nubbin: ['I am not small. I am early.', 'I planted myself next to the tallest tree so I would know which way to grow.', 'One day I will have a village in my branches. You can live there.'],
    agerly: ['I know the name of every seed I have planted.', 'The Hollow took the names. I planted them again anyway.', 'A garden is a promise that someone will come back.'],
    verdantler: ['My antlers drop each winter and the forest grows where they land.', 'I led the herds along paths older than the map.', 'I waited at the crossing for someone who knew the way. Then you came.'],
    cindervale: ['I carry one ember from the first forest fire. It never burned anyone.', 'On cold nights the saplings huddle under my wings.', 'The grove and the forge were friends once. I flew the letters between them.'],
    murkit: ['I am the shape in the corner of your eye. I mean well.', 'I collected lost buttons by the moonlit lake. I had hundreds.', 'In the mist, nobody can tell who is small. I liked that.'],
    plumm: ['I have worn so many faces that mine got shy.', 'Someone once made a mask of me. I wore it for a week.', 'Under the mask there is another mask. Under that one, I am smiling.'],
    nyxie: ['I sleep in the day and keep the moon company at night.', 'The moon told me a secret. It is about you, and it is good.', 'I dust the lake with light so the fish can find their way.'],
    vexara: ['If my shadow stands still, I have already left.', 'I guarded a door in the mist. I never learned what was behind it.', 'The Hollow and I both hide. I come back. It does not.'],
    lunessa: ['I kept the night court, where every sleeping thing is counted.', 'The Hollow asked to be counted too. I had no number for it.', 'I remember your name. The mist kept it safe for you.'],
    skifer: ['I get in the way. It is what I am best at.', 'A wall is just many of me, standing still.', 'I stood in the gate when the others ran. I am not brave. I am slow.'],
    pebblo: ['I rolled down a hill once and it was the best day.', 'The builders used me to check if the ground was flat. It never was.', 'I have a crack on my left side. A flower lives in it.'],
    tuffel: ['One of my stones is loose. Nobody knows which door it opens.', 'I was built to hold something up. I forgot what, so I hold up everything.', 'When the walls fell, I stayed standing. Someone had to be the corner.'],
    ironhide: ['I pulled the great gate shut every dusk.', 'My plates were made by the forge folk. I never thanked them.', 'I do not charge at things. I walk, and they move.'],
    aegisaur: ['They built the bastion around me while I slept.', 'I let the Hollow in. It knocked so politely.', 'A gate that never opens is only a wall. I am learning to open.'],
    glimmo: ['My belly glows when I am happy. I cannot hide it.', 'I lit the way across the dunes for travellers who were late.', 'The crystals sing at noon. I hum along, a little flat.'],
    halowl: ['I see best at the moment just before the sun comes up.', 'I watched over the sleeping crystals so nobody would step on them.', 'A light does not have to be big. It has to be on.'],
    olumo: ['Every speck of dust on my wings is a star without a home.', 'I carried a whole sky across the desert once. I lost only two stars.', 'When you win, I let one star go home.'],
    brontik: ['Even the smallest thunder starts with a spark.', 'I chased a storm for three days to ask it a question.', 'The storm said: be loud when it matters. Then it rained on me.'],
    prismane: ['I run where the light breaks into colours.', 'My mane was white until I ran through the singing crystals.', 'The Hollow has no colour. I think that is why it is sad.'],
  };

  // Words on cards, each with a plain meaning and a tiny before/after example.
  const terms = {
    cost: { name: 'Energy cost', icon: 'bolt', text: 'How much energy it takes to play the card. You get more energy each round.', example: ['Round 1 · 2 energy', 'Play a 2, or two 1s'] },
    power: { name: 'Power', icon: 'sword', text: 'How hard it hits, and how much it adds to your lane score.', example: ['3 Power in a lane', '+3 to your lane'] },
    health: { name: 'Health', icon: 'heart', text: 'How much damage it can take. At 0 it goes back to sleep.', example: ['4 Health, hit for 3', '1 Health left'] },
    element: { name: 'Element', icon: 'spark', text: 'Each legend belongs to one of six elements. An element that beats another gets +1 Power in a clash.', example: ['Ember against Grove', 'Ember hits with +1'] },
    ability: { name: 'Ability', icon: 'awaken', text: 'Something special this legend does. The small word above it says when it happens.', example: ['"On Play"', 'It happens when the card lands'] },
    rarity: { name: 'Rarity', icon: 'spark', text: 'How hard the card is to find. Rarer is not stronger. Rarer does more unusual things.', example: ['One point', 'Four points'] },
    'On Play': { name: 'On Play', icon: 'arrow', text: 'Happens once, at the moment you put the card on the board.', example: ['You place the card', 'The ability fires'] },
    'On Awakening': { name: 'On Awakening', icon: 'awaken', text: 'Happens when you Awaken this legend on the board.', example: ['You Awaken it', 'The ability fires'] },
    Passive: { name: 'Passive', icon: 'shield', text: 'Always on while the legend stands on the board.', example: ['It is on the board', 'The effect is active'] },
    'Round Start': { name: 'Round Start', icon: 'replay', text: 'Happens at the start of every round while it is on the board.', example: ['A new round begins', 'The ability fires'] },
    'When defeated': { name: 'When defeated', icon: 'moon', text: 'Happens when the legend runs out of Health.', example: ['Health reaches 0', 'The ability fires'] },
    Awakening: { name: 'Awakening', icon: 'awaken', text: 'Once or twice a match you can Awaken a legend on the board: +2 Power and +2 Health, and some legends do something extra.', example: ['3 Power · 3 Health', '5 Power · 5 Health'] },
    lane: { name: 'Lane', icon: 'stack', text: 'One of the three bridges. At the end of every round, after the fight, each lane is counted. Whoever has more Power left on it scores that lane’s points and keeps them. A tie scores nothing.', example: ['You 5 · Them 3', 'You win the lane'] },
    front: { name: 'Front and back', icon: 'sword', text: 'The first card you place in a lane stands in front and fights. The second stands behind and still adds its Power.', example: ['Front fights', 'Back supports'] },
    trait: { name: 'Lane trait', icon: 'globe', text: 'A special rule for one lane. Tap the lane’s name in battle to read it.', example: ['High Ground', 'Front units +1 Power'] },
    marks: { name: 'Marks', icon: 'pack', text: 'Every battle gives marks. Three marks make a pack. A win gives a whole pack.', example: ['A loss · 1 mark', 'A win · 1 pack'] },
    bond: { name: 'Bond', icon: 'heart', text: 'Play a legend to grow its Bond, win or lose. Choose a mark after one battle, a greeting after three, more marks at six and a pinned memory at ten. Power stays the same.', example: ['1 battle together', 'First memory'] },
  };

  // Three decks to borrow, one per companion, each built around one easy idea.
  const starters = [
    { id: 'spark', pal: 'ombi', name: 'Spark Pack', idea: 'Many small Ember legends. Awaken Kazrith and they all hit harder.',
      cards: ['ombi', 'askefroe', 'cindrel', 'brazik', 'kazrith', 'pipple', 'murkit', 'nubbin', 'mossum', 'halowl', 'brontik', 'tuffel'] },
    { id: 'roots', pal: 'mossum', name: 'Deep Roots', idea: 'Tough legends that heal each other. Hold two lanes and never let go.',
      cards: ['mossum', 'nubbin', 'agerly', 'cindervale', 'verdantler', 'skifer', 'pebblo', 'ironhide', 'tuffel', 'aegisaur', 'glimmo', 'rillik'] },
    { id: 'stream', pal: 'rillik', name: 'Slipstream', idea: 'Make the enemy weaker and slide past. Rillik boosts whoever stands beside it.',
      cards: ['rillik', 'pipple', 'revling', 'glintfin', 'bulo', 'murkit', 'plumm', 'nyxie', 'vexara', 'lunessa', 'olumo', 'halowl'] },
  ];

  Object.assign(Animyth, { memories, terms, starterDecks: starters });
})();
