// What the legends remember. Each creature has three short memories, unlocked by fighting beside it.
// Also the words the card guide explains, and the three decks a new Awakener can borrow.
(() => {
  const memories = {
    forgepup: ["Furnax said stay. So I stayed.", "I could hear the hammer. I couldn’t hear Furnax.", "I moved one paw. Just to keep your foot warm."],
    furnax: ["I made a hammer with a handle just short enough for a pup.", "I tried to mend the world. The crack ran straight through my workshop.", "Somewhere out there a very good dog is looking after my tools."],
    scoriax: ["A spark crossed the world. That’s how my story starts.", "The little ones still come and sit. We get to the last page and listen.", "Leave the page open. I think the ending is on its way here."],
    calderon: ["One word a year. I let the others pile up.", "I nearly spent this year’s word on a particularly nice cloud.", "Then I saw you. Hello."],
    heartwood: ["One step a day. It gives the tree on my back time to look around.", "There’s a gap in my rings just as wide as a year.", "When Oldbough laughs, the gap feels a little less cold."],
    oldbough: ["I can tell which door is open by the way the wind whistles.", "A hundred little beds. I tuck the very highest one in first.", "I made another door by my shoulder. Do you like the view?"],
    fernwick: ["I know every root on the road.", "I trip over the same one every night.", "Today a little hand reached out to catch my lamp. I think it was the root."],
    yggrum: ["Pip, Linn and Tall. Those are the trees on my shoulders.", "Pip wants a lullaby. Tall wants a marching song.", "I sing both. Linn puts leaves in his ears."],
    wardstone: ["I keep the names of everyone who comes through. Even the sparrows.", "There’s a space on my belt. I know exactly whose name belongs there.", "Say Wardstone again. Slowly. I want to feel the letters settle."],
    gatelin: ["Lost things tickle when they tumble through my gate.", "A little brass button rolled down the stairs and straight into the mist.", "If you meet a girl with a lantern, tell her which way it went."],
    slabbo: ["What did the wall say to the other wall?", "Oh, wait. I had this. Give me a minute.", "Meet you at the corner! Why are you groaning?"],
    gravlet: ["I put my chin on the stone and purred. The stone purred back.", "Then I couldn’t make a sound. I pressed my ear to the yard.", "The smallest pebble was still humming our tune."],
    prismew: ["I keep one stripe of each colour in my tail.", "One whisker poked out. The big mane moved to cover it.", "I saved the reddest stripe for my friend."],
    novaryn: ["There was only one ray of light at first. Mine.", "When I gave some away I shut my eyes. I expected the dark.", "I opened one eye. Two bright noses!"],
    stellit: ["I told the one about the moon and the bucket.", "Astralon was very quiet. I began to worry.", "Then came a snort. A star popped out. I have never been prouder."],
    glintor: ["My armour used to be a gate.", "There’s a dent in the front from a little brass key.", "When a friend knocks, I know exactly where to tap back."],
    mirrow: ["I show each visitor their very best day.", "Sometimes someone looks in and all I see is water.", "I keep the space ready. Tomorrow might be wonderful."],
    lullamoth: ["Everyone falls asleep before the fifth line.", "I tried singing it first. I fell asleep instead.", "Lean in. Just three words. You belong here."],
    revenor: ["Lost things come to me at night.", "A button made two little taps against my scales.", "I rolled it to the lake. Perhaps its coat was waiting there."],
    skimmit: ["I can write half my name in ripples. The sea finishes it badly.", "I held the fifth ring still. Just long enough for a friend to write in it.", "We saved you a place. I hope the waves take it to the right shore."],
    leviarch: ["A great bell rides on my back. I hum its note while I sleep.", "I lifted it. Only the wood creaked. I tried again, very gently.", "Put your ear to my side. I still have the note."],
    harbrook: ["My green light comes on before the first boat leaves.", "One night I held it so long I forgot which arm was mine.", "I can wait. A boat should always have a light to come home to."],
    ombi: ['The first thing I saw was your hand. It was warm, so I stayed.', 'Before the Hollow, I kept one lantern lit on the forge road. Just one.', 'Kazrith let me sleep in the curl of its tail. I think it still knows me.'],
    askefroe: ['I hid under the ash for so long I forgot I was hiding.', 'The forge children used to race me. I let them win, mostly.', 'Ash is not the end of a fire. It is where the next one sleeps.'],
    cindrel: ['My tail went out once. I cried until it lit again.', 'I know every warm rock between the forge and the sea.', 'The Hollow passed right over me. I was too small to notice. Lucky.'],
    brazik: ['I carried coal to the forge every morning. Nobody asked me to.', 'When the lights went out, I kept carrying. There was nowhere to bring it.', 'Give me something to carry and I am happy. That is all.'],
    kazrith: ["When I was small, the smith could carry me in one hand.", "Now the smoke can’t rise. The sky is sitting on the chimneys.", "One warm breath. That’s all I need to give them room."],
    revling: ['I felt the wave coming and nobody believed me.', 'There was a harbour here with blue lanterns. I counted them every night.', 'The sea remembers everything. You only have to ask it slowly.'],
    rillik: ['I followed a current under the reef and came out somewhere with no name.', 'I showed the lantern boats the safe way home. All of them.', 'The whirlpool was not always hungry. Something fell into it that it cannot swallow.'],
    pipple: ['My bubbles used to carry messages. Now they just pop.', 'I once blew a bubble so big a gull sat on it.', 'If you hold a bubble up to the light, you can see the old reef inside.'],
    glintfin: ['The ice sings when it cracks. I sing back.', 'I guarded the cold spring where the moon comes to drink.', 'Frost is only water that decided to stay.'],
    bulo: ["My passengers made soup on the shore of my left shoulder.", "One morning the street names washed away. Even the smell of soup went with them.", "Tell me about a place you know. I have room for a whole village."],
    mossum: ['I began as an acorn that stayed where it fell.', 'A bird lived in my cap for a whole summer. I did not move once.', 'Roots talk to each other. They told me you were coming.'],
    nubbin: ['I am not small. I am early.', 'I planted myself next to the tallest tree so I would know which way to grow.', 'One day I will have a village in my branches. You can live there.'],
    agerly: ['I know the name of every seed I have planted.', 'The Hollow took the names. I planted them again anyway.', 'A garden is a promise that someone will come back.'],
    verdantler: ['My antlers drop each winter and the forest grows where they land.', 'I led the herds along paths older than the map.', 'I waited at the crossing for someone who knew the way. Then you came.'],
    cindervale: ["I used to fly the letters from the forge.", "The little house on the envelope means something. I can almost say it.", "I keep a pinch of light under my wing for the very last door."],
    murkit: ["Without my purr I could sneak up on anyone.", "I sat under a hundred chairs. Nobody said hello.", "If you hear a rumble at the door, let me in. I could slip under it. I’d rather you opened it."],
    plumm: ['I have worn so many faces that mine got shy.', 'Someone once made a mask of me. I wore it for a week.', 'Under the mask there is another mask. Under that one, I am smiling.'],
    nyxie: ['I sleep in the day and keep the moon company at night.', 'The moon told me a secret. It is about you, and it is good.', 'I dust the lake with light so the fish can find their way.'],
    vexara: ['If my shadow stands still, I have already left.', 'I guarded a door in the mist. I never learned what was behind it.', 'The Hollow and I both hide. I come back. It does not.'],
    lunessa: ["I count every sleeper. I do the snorers first.", "A voice asked if it counted too. I stopped to think. My number slipped away.", "I can still say one. Will you stand where I can see you?"],
    skifer: ['I get in the way. It is what I am best at.', 'A wall is just many of me, standing still.', 'I stood in the gate when the others ran. I am not brave. I am slow.'],
    pebblo: ['I rolled down a hill once and it was the best day.', 'The builders used me to check if the ground was flat. It never was.', 'I have a crack on my left side. A flower lives in it.'],
    tuffel: ['One of my stones is loose. Nobody knows which door it opens.', 'I was built to hold something up. I forgot what, so I hold up everything.', 'When the walls fell, I stayed standing. Someone had to be the corner.'],
    ironhide: ['I pulled the great gate shut every dusk.', 'My plates were made by the forge folk. I never thanked them.', 'I do not charge at things. I walk, and they move.'],
    aegisaur: ["For a thousand years nobody knocked. Then three taps. So polite.", "I remember how to open the Great Gate. Why won’t it shut?", "One day I’ll choose who comes through. I’d like that."],
    glimmo: ['My belly glows when I am happy. I cannot hide it.', 'I lit the way across the dunes for travellers who were late.', 'The crystals sing at noon. I hum along, a little flat.'],
    halowl: ['I see best at the moment just before the sun comes up.', 'I watched over the sleeping crystals so nobody would step on them.', 'A light does not have to be big. It has to be on.'],
    olumo: ['Every speck of dust on my wings is a star without a home.', 'I carried a whole sky across the desert once. I lost only two stars.', 'When you win, I let one star go home.'],
    brontik: ['Even the smallest thunder starts with a spark.', 'I chased a storm for three days to ask it a question.', 'The storm said: be loud when it matters. Then it rained on me.'],
    prismane: ["Red went first. I stood very still.", "A small nose tickled my knee. I pretended it was grass.", "If you see a striped tail under my mane, keep our secret."],
  };

  // Words on cards, each with a plain meaning and a tiny before/after example.
  const terms = {
    cost: { name: 'Energy cost', icon: 'bolt', text: 'How much energy it takes to play the card. You get more energy each round.', example: ['Round 1 · 2 energy', 'Play a 2, or two 1s'] },
    power: { name: 'Power', icon: 'sword', text: 'How hard it hits, and how much it adds to your lane score.', example: ['3 Power in a lane', '+3 to your lane'] },
    health: { name: 'Health', icon: 'heart', text: 'How much damage it can take. At 0 it goes back to sleep.', example: ['4 Health, hit for 3', '1 Health left'] },
    element: { name: 'Element', icon: 'spark', text: 'Each legend belongs to one of six elements. An element that beats another gets +1 Power in a clash.', example: ['Ember against Grove', 'Ember hits with +1'] },
    ability: { name: 'Ability', icon: 'awaken', text: 'Something special this legend does. The small word above it says when it happens.', example: ['"On Play"', 'It happens when the card lands'] },
    rarity: { name: 'Rarity', icon: 'spark', text: 'How hard the card is to find. Rarer is not stronger. Rarer does more unusual things.', example: ['One point', 'Four points'] },
    'On Play': { name: 'On Play', icon: 'arrow', text: 'After both sides lock in, all cards land. Then your legends use their abilities in the order you chose. Moving a legend does not play it again.', example: ['Emberhorn finds an empty lane', 'Bulo pushes a rival in'] },
    'On Awakening': { name: 'On Awakening', icon: 'awaken', text: 'Choose a legend already on the board. It needs to survive the On Play abilities to wake up.', example: ['Awaken Lapwyn', 'Draw a card if one is left'] },
    Draw: { name: 'Draw a card', icon: 'stack', text: 'A bonus card comes from your deck after you lock in. Look for +1 in your hand next round. An empty deck gives no card.', example: ['Play Halowl', 'Use the new card next round'] },
    Initiative: { name: 'Initiative', icon: 'spark', text: 'One side resolves its play abilities first. The other side goes first next round. Both front legends still strike together.', example: ['You go first now', 'Your rival goes first next round'] },
    Overtime: { name: 'Overtime', icon: 'crown', text: 'Tied after round six in Rivals? Draw four fresh cards. Take the lead at round end to win. Solo, co-op and Classic battles skip overtime.', example: ['You take two bridges', 'Your rival takes one. You win!'] },
    Passive: { name: 'Passive', icon: 'shield', text: 'Always on while the legend stands on the board.', example: ['It is on the board', 'The effect is active'] },
    'Round Start': { name: 'Round Start', icon: 'replay', text: 'Happens at the start of every round while it is on the board.', example: ['A new round begins', 'The ability fires'] },
    'When defeated': { name: 'When defeated', icon: 'moon', text: 'Happens when the legend runs out of Health.', example: ['Health reaches 0', 'The ability fires'] },
    Awakening: { name: 'Awakening', icon: 'awaken', text: 'Spend one Wake on a legend already on the board to give it +2 Power and +2 Health. Some legends do something extra.', example: ['3 Power · 3 Health', '5 Power · 5 Health'] },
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

  if (Animyth.wayHomeEnabled) {
    const lore = globalThis.AnimythHomeText;
    Animyth.crossings ??= {};
    for (const [id,entry] of Object.entries(lore)) {
      memories[id] = entry.memories;
      Animyth.crossings[id] = {friend:entry.friend, text:entry.crossing ?? lore[entry.friend].crossing};
    }
    terms.footprint = {name:'Footprint', icon:'shield', example:['Ombi falls in front', 'Protect Mossum next turn'], text:'When your front falls in a clash, the friend left alone can take a protector next round. Play here, then choose Protect. Leaving the new card behind is also fine.'};
  }
  Object.assign(Animyth, { memories, terms, starterDecks: starters });
})();
