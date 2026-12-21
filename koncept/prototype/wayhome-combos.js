// The first pairing follows the collection sheet. The counter is played
// by the opposing player. Keep card references independent of display names.
(() => {
  const tips = (...entries) => {
    const pairs = [];
    for (let i = 0; i < entries.length; i += 2) pairs.push({ id: entries[i], tip: entries[i+1] });
    const counter = pairs.pop();
    return { pairs, counter };
  };
  globalThis.AnimythHomeCombos = {
    tovo: tips(
      'mossum', 'Protect Mossum on a footprint. Tovo can take the rear hit while Mossum keeps growing.',
      'sunspool', 'Protect Sunspool from a rear hit so a later bonus draw can still show your next card.',
      'lapwyn', 'Protect Lapwyn from a rear hit, then wake it to draw a card.',
      'cindrel', 'Hit Tovo with Cindrel first. Leviarch can then drop him before the wave reaches the back.'),
    clapper: tips(
      'ombi', 'Wake Ombi in front. Clapper takes a four-damage clash down to two, keeping Ombi alive.',
      'brontik', 'Play Brontik into a waiting enemy. Clapper can keep that big first hit from being the last.',
      'leviarch', 'Hit both rows before the clash. Clapper will have just 2 Health left to share the blow.'),
    wicket: tips(
      'tuffel', 'Put Wicket behind Lockstone to keep the wall in front when Mortice wakes.',
      'aegisaur', 'Wedge Aegisaur in front before the Reef Gate washes this bridge. Keep its armour facing out.',
      'bulo', 'Push the front to an empty bridge where a friend waits. Wicket only stops row changes.'),
    pennykin: tips(
      'pipple', 'Lead with Pipple against Forgepup. If Pipple falls, its chill leaves Pennykin one short.',
      'tinkit', 'Lead with Tinkit against Reefling. Lose by one and both friends bank Energy.',
      'latchkin', 'Boost your front with Latchkin. Winning by a wider margin denies Pennykin the coin.'),
    mortice: tips(
      'vexara', 'Chill their front with Vexara, then wake Mortice. The old front still scores less in back.',
      'brontik', 'Send Brontik behind Mortice for extra Power, then bring their fragile back up to face Mortice.',
      'wicket', 'Play Wicket behind your front before Mortice wakes to keep both rows in place.'),
    plumbob: tips(
      'skifer', 'Put Plumbob behind Shaleback against a boosted front. Its printed hit may leave you standing.',
      'kazrith', 'Give Kazrith the front. Plumbob lets it hit for 8 even through a chill.',
      'aegisaur', 'Lead with Aegisaur. Its armour still cuts 2 from the printed hit.'),
    rivetusk: tips(
      'halowl', 'Draw with Halowl behind Rivetusk. Even a lethal Twin Strike stops at the front.',
      'loftling', 'Let Loftling tend Rivetusk after small clashes. A huge Twin Strike still stops short of the nest.',
      'keystone', 'Place Keystone in back for 1 more Power up front. Rivetusk keeps Twin Strike away from it.',
      'leviarch', 'Use Leviarch to hit the rear directly before Rivetusk can stop any clash damage.'),
    cairnox: tips(
      'pearlback', 'Protect a wounded Cairnox with Pearlback. The extra 2 Health can lift its score back to 5.',
      'skifer', 'Lead with Shaleback. If it holds the front, a healthy Cairnox scores 5 behind it.',
      'mortice', 'Wake Mortice to pull Cairnox to the front and take away its Health bonus at scoring.'),
    archonel: tips(
      'tuffel', 'Stand Lockstone on an outer bridge. Wake Archonel in the middle to add 1 Health to the wall.',
      'aegisaur', 'Place Aegisaur on the other flank. The extra Health goes further behind its armour.',
      'pyrelisk', 'Finish a wounded outer front before Archonel wakes and there is no one there to help.'),
    snuffin: tips(
      'brazik', 'On round three play both for 3, leaving 1 unused. You can spend 7 Energy next round.',
      'ignarok', 'Play both on round five and leave 1 unused. Start the last round with 10 Energy.',
      'cindrel', 'Meet Snuffin with Cindrel. The spark and clash can finish it before it saves any Energy.'),
    kettlekit: tips(
      'brontik', 'If you reveal second, put Kettlekit behind a chilled Brontik to clear up to 2 lost Power.',
      'mossum', 'Play behind a slowed Mossum. Clear the chill and soften the enemy hit by 1.',
      'vexara', 'Reveal Vexara second so the chill lands after Kettlekit has whistled.'),
    scuttlejaw: tips(
      'cindrel', 'Play Cindrel first on a crowded bridge. Its spark opens the way for 2 damage to the back.',
      'scoriax', 'Play Scoriax first. Its drain opens the rear hit and can heal Scoriax after the clash.',
      'tovo', 'Protect a survivor with Tovo. He can take the second hit meant for the back.'),
    sparrax: tips(
      'mossum', 'Wait for Mossum to grow twice, then pass that 2 Power to a weaker neighbouring front.',
      'magmole', 'Play Magmole into an occupied bridge first. Pass its new 2 Power to the next bridge.',
      'pyrelisk', 'Reveal first and finish the wounded donor before Sparrax can pass on its bonus.'),
    flintail: tips(
      'shadeling', 'Strike the west front with Shadeling. Reveal Flintail next to hit the east front too.',
      'cindrel', 'Lead with Cindrel on the east bridge. Even a finishing spark gives Flintail a shot west.',
      'dewlap', 'Store a drop on the first bridge. If it stops the whole spark, Flintail has nothing to copy.'),
    searloom: tips(
      'forgepup', 'Put Forgepup in front. Its armour turns a hit of 4 into 3, leaving 1 Health for a stitch.',
      'aegisaur', 'A fresh Aegisaur can face an 8-Power strike and still have the 1 Health Searloom needs.',
      'cindrel', 'Take 1 Health off the front before a close clash to leave Searloom no one to mend.'),
    kilnbat: tips(
      'leviarch', 'On round five play Leviarch and wake a waiting Kilnbat. Together they hit the rear for 4.',
      'scuttlejaw', 'Use Cindrel then Scuttlejaw. Wake Kilnbat to finish a rear left at 1 Health.',
      'brazik', 'Play Brazik before waking Kilnbat. Its extra Energy covers the full cost next round.',
      'skifer', 'Hold a bridge with Shaleback alone. With every rear empty, Kilnbat has no target.'),
    orryx: tips(
      'gatelin', 'Play Gatelin behind Orryx to weaken the first hit and keep the ram in place.',
      'clapper', 'Let Clapper share the opening blow. If Orryx lives, its next hit gains 3 Power.',
      'mistrel', 'Chill the enemy front with Mistrel. A hit of 5 falls to 3 while Orryx charges.',
      'glacielle', 'Save Glacielle for the second clash. A chill of 3 cancels the charged hit’s bonus.'),
    dewlap: tips(
      'thalmora', 'Wake Thalmora with Dewlap at full Health. Keep the spare healing for the next enemy play.',
      'fernwick', 'Play Fernwick beside a healthy Dewlap to store a drop even on a quiet bridge.',
      'cindrel', 'Spend Cindrel’s spark on the drop, then send a bigger hit through.'),
    burrby: tips(
      'mossum', 'Put Burrby behind Mossum. If Bulo pushes Mossum to an empty bridge, Burrby can follow.',
      'tollfin', 'Pair Burrby with Tollfin. If a push moves both and Tollfin lives, you draw a card.',
      'tuffel', 'Put Burrby behind Lockstone. After a push into an empty lane, they can take the wall with them.',
      'pyrelisk', 'Finish the wounded front before a move. Burrby stays on the bridge alone.'),
    loftling: tips(
      'tuffel', 'Put Loftling behind Lockstone. Each small hit that gets past the wall is easier to mend.',
      'forgepup', 'Armour cuts the hit by 1. Keep Loftling in back to heal another 1 next round.',
      'mortice', 'Wake Mortice before scoring. A Loftling out in front cannot tend the nest.'),
    bramblet: tips(
      'vulkit', 'If Vulkit falls to a reveal hit, Bramblet inherits 2 Power and softens both blows.',
      'mulchin', 'Put a wounded Mulchin in front. A reveal knockout leaves Bramblet its parting gift.',
      'askefroe', 'Use Ashfrog to finish the front in the clash. Bramblet only cushions earlier falls.'),
    fiddlefern: tips(
      'rillik', 'Give Fiddlefern 1 Power with Rillik, then wake it to turn that gift into extra Health.',
      'furnax', 'Play Furnax beside Fiddlefern before waking it. Trade the full 2 Power for 2 Health.',
      'pyrelisk', 'Hit Fiddlefern at 2 Health before it wakes. The gift cannot save it yet.'),
    mulberryn: tips(
      'askefroe', 'Let Ashfrog take the clash. If Mulberryn is left alone, you can wait a round to Protect.',
      'marn', 'Let Marn fall in front. Mulberryn can keep the stronger footprint through a quiet round.',
      'vulkit', 'Let a wounded Vulkit fall in the clash. Mulberryn keeps both the footprint and 2 extra Power.',
      'bulo', 'Push the lone survivor off the footprint before it can keep that seat.'),
    ringrove: tips(
      'aegisaur', 'Play Aegisaur in round four. Bring Ringrove in round six to restore 2 Health before the clash.',
      'skifer', 'Start with Shaleback. Bring Ringrove two rounds later to mend up to 2 Health.',
      'solfurn', 'Reveal first and finish a veteran at 3 Health before Ringrove can reach it.'),
    canopaw: tips(
      'skifer', 'Hold one outer bridge with Shaleback. With all three occupied, Canopaw sends it 1 Power.',
      'mossum', 'Grow Mossum on the other flank. Keep both sides standing to collect the extra point of Power.',
      'pyrelisk', 'Clear a weak outer bridge before scoring. Canopaw needs a friend on each side.'),
    lenslet: tips(
      'mossum', 'Play beside Mossum on a bridge about to open. If it is Narrow Pass, both gain 1 Power.',
      'budlow', 'Help Budlow hold the front. An early High Ground adds 1 Power before its next growth.',
      'pipple', 'Contest the same bridge with Pipple. Narrow Pass helps your small cards too.'),
    filament: tips(
      'pyrrit', 'Hit a front with Cindrel, play Filament there, then play Pyrrit next door for both bonuses.',
      'ombi', 'Reveal Ombi on the next bridge straight after Filament. Spend 3 Energy for a 4-Power front.',
      'somnol', 'Chill the cheaper front with Somnol. The thread gives back only 1 of the 3 lost Power.'),
    sundial: tips(
      'mossum', 'When you reveal second, put Sundial behind Mossum to mend a spark before the clash.',
      'ironhide', 'Restore up to 2 Health lost on reveal. Ironhide’s armour handles the clash that follows.',
      'pyrelisk', 'Finish a front at 2 Health on reveal. Sundial cannot bring it back.'),
    prismill: tips(
      'ombi', 'When Narrow Pass opens in the middle, copy it onto an active outer bridge with Ombi.',
      'aegisaur', 'Copy Giant Steps from the middle onto Aegisaur’s outer bridge for 1 more Power.',
      'skifer', 'Match their Narrow Pass with Shaleback. Both sides can use the copied rule.'),
    sunspool: tips(
      'halowl', 'Draw with Halowl while Sunspool is out. Check the next card in your pile before planning.',
      'olumo', 'Play Olumo for an extra card while Sunspool is safe on another bridge. Only you see the peek.',
      'solfurn', 'Reveal first and remove a wounded Sunspool before the bonus draw.'),
    choriel: tips(
      'cindrel', 'Start with Cindrel and Ombi on separate bridges. Play Choriel on the third to toughen both.',
      'filament', 'Play Filament then Ombi next door. Give both 1 extra Health with Choriel on the last bridge.',
      'pipple', 'Chill a front with Pipple, play a friend on another bridge, then send Choriel to the third.',
      'pyrelisk', 'Reveal first and catch a 2-Health singer with Pyrelisk before Choriel can help.'),
    talora: tips(
      'skifer', 'Put Talora behind Shaleback against Veil. The sturdy front hits for 3 instead of 2.',
      'ironhide', 'Let Ironhide soak up a Veil attack while Talora adds 1 to the return blow.',
      'ombi', 'Lead with Ombi on this bridge. Talora only lends the advantage against a Veil front.'),
    daybreak: tips(
      'gatelin', 'Play Gatelin behind Daybreak in the middle to soften the hit before the delayed Wake.',
      'skifer', 'Keep Shaleback in front of Daybreak. If the heron survives, both outer fronts grow stronger.',
      'solfurn', 'Hit Daybreak with Solfurn. Finish the heron in the clash before its Wake can land.'),
    sootveil: tips(
      'rillik', 'Play behind a chilled Rillik on a footprint. Leave Rillik in front to hit at full strength.',
      'brontik', 'Let Brontik keep the front on a footprint. Sootveil can take a chill of 2 off its shoulders.',
      'vexara', 'Reveal Vexara after Sootveil. A late chill stays on the front.'),
    silkin: tips(
      'mossum', 'Grow Mossum in the middle. Send up to 2 more Power from Silkin on an outer bridge.',
      'canopaw', 'Hold all three bridges. Silkin sends Power in while Canopaw sends 1 to each flank.',
      'skifer', 'Lead with Shaleback in the middle. An outer Silkin can double its score from 2 to 4.',
      'pyrelisk', 'Finish the last friend in the middle before scoring to cut off Silkin’s delivery.'),
    mimble: tips(
      'tuffel', 'Hold the west with Lockstone. A lone Mimble that ties in the middle now heads east.',
      'silkin', 'Send 2 Power from the west. A middle tie at 5 can let Mimble slip east after scoring.',
      'ombi', 'Wake Ombi next to a lone Mimble. That extra Power can turn a loss into a tie and a move.',
      'pipple', 'Chill Mimble in a close race. Break the tie and it cannot slip away.'),
    quillow: tips(
      'skifer', 'Leave Shaleback in front. Borrow a high base Power from the enemy back for this clash.',
      'forgepup', 'Let Forgepup keep its armour and borrow a stronger enemy back’s base Power.',
      'wicket', 'Keep the heavy hitter in front. Wicket in the back offers just 2 base Power to borrow.'),
    hushkin: tips(
      'forgepup', 'Play Forgepup first, then Hushkin here. After the clash, the owl can shelter the wounded pup.',
      'mossum', 'Play Mossum then Hushkin on one bridge. If both live, Mossum grows safely in back.',
      'pyrelisk', 'Hit the first arrival before the clash. If it falls, Hushkin has no one to swap with.'),
    sablefin: tips(
      'tuffel', 'Put Lockstone behind Sablefin. Wake the ray and the wall still weakens both enemies.',
      'cairnox', 'Keep Cairnox healthy behind Sablefin. Even in dark water it can score 5 from Health.',
      'keystone', 'Place Keystone behind Sablefin. The front still gets 1 extra Power when the ink spreads.',
      'mortice', 'Wake Mortice to put Sablefin in the back. Its own ink now hides its base Power.'),
    veloura: tips(
      'vulkit', 'Keep Veloura in the middle. If an outer Vulkit falls on reveal, she can guard its heir.',
      'mulchin', 'Let a wounded Mulchin hold the west. Veloura can take its place if a spark finishes it.',
      'bulo', 'Push Veloura out of the middle before the reveal ends so she misses the rescue.'),
    moonstitch: tips(
      'oldbough', 'Swap an outer Oldbough in back to send its aura to the front that needs more Power.',
      'clapper', 'Line up both outer backs. Swap Clapper behind the friend facing the heavier hit.',
      'harbrook', 'Keep Harbrook in front. Swap a wounded friend in behind it to recover up to 2 Health.',
      'leviarch', 'Wash away one fragile outer back before Moonstitch wakes to stop the swap.'),
    skifflet: tips(
      'harbrook', 'Leave a space beside Harbrook. The first wounded passenger to arrive heals up to 2.',
      'tollfin', 'Send a wounded Tollfin to the next bridge after scoring for a bonus draw.',
      'mossum', 'Leave a space behind a sturdy neighbour. Skifflet can ferry an injured Mossum there to grow.',
      'solfurn', 'Finish a passenger at 3 Health before scoring. The ferry leaves empty.'),
    reedpip: tips(
      'mossum', 'Play alone in the middle. Bring a stranded outer Mossum into the back to keep growing.',
      'tollfin', 'Fetch Tollfin from an outer footprint. Keep it alive in back for an extra card.',
      'tuffel', 'Bring Lockstone from an outer footprint. Its wall weakens the enemy facing Reedpip.',
      'pyrelisk', 'Reveal first and finish the friend on the outer footprint before Reedpip arrives.'),
    brinebud: tips(
      'bulo', 'Push a front with Bulo into Brinebud’s bridge while the enemy side there is empty.',
      'slipwake', 'Push an enemy toward Brinebud with Bulo, then reveal Slipwake to join the fight.',
      'zipzap', 'Push one enemy into Brinebud with Bulo. Zipzap can hit the front left behind for 2.',
      'gatelin', 'Reveal Gatelin on the threatened bridge to stop Bulo pushing your front into Brinebud.'),
    dabbin: tips(
      'pyrrit', 'Skip a stone from an empty crossing. Play Pyrrit beside the hurt front’s bridge for +2.',
      'scuttlejaw', 'Skip a stone onto a crowded bridge, then send Scuttlejaw there to hit the rear.',
      'mirrow', 'Skip a stone from the west to the middle. Play Pyrrit west, then Mirrow in the middle to copy its spark.',
      'skifer', 'Meet Dabbin with Shaleback. An occupied bridge stops the stone before it skips.'),
    slipwake: tips(
      'bulo', 'Push with Bulo, then play Slipwake. Leave a space beside the friend waiting for the push.',
      'brinebud', 'Push toward Brinebud with Bulo. Reveal Slipwake next to join Brinebud against a weaker foe.',
      'harbrook', 'Push toward Harbrook with Bulo. If Slipwake took a spark on reveal, the crossing can heal it.',
      'gatelin', 'Stop Bulo’s push with Gatelin. Without the push, Slipwake stays where it landed.'),
    tollfin: tips(
      'swashle', 'Swap Tollfin into a safer front with Swashle. Survive through scoring for an extra card.',
      'skifflet', 'Keep Skifflet beside a wounded Tollfin and leave room next door for the ferry.',
      'harbrook', 'Use Swashle to swap a wounded Tollfin to Harbrook’s bridge. Heal on arrival and draw if it lives.',
      'solfurn', 'Finish a wounded Tollfin before it can move and collect the extra draw.'),
    moorla: tips(
      'mossum', 'Wake Moorla alone next to a wounded Mossum to pull it into shelter before the clash.',
      'tollfin', 'Pull an injured Tollfin behind Moorla for a safe ride and an extra draw.',
      'tuffel', 'Pull a wounded Lockstone into the back. Its wall cuts the hit coming at Moorla by 1.',
      'bulo', 'Push Moorla away from the wounded front before she wakes. She can only reach next door.'),
    deepchorus: tips(
      'swashle', 'Swap two wounded fronts with Swashle. Each survivor heals 1 after scoring.',
      'moonstitch', 'Wake Moonstitch to trade two injured outer backs. Deepchorus can mend both.',
      'harbrook', 'Swap two wounded fronts with Swashle. Harbrook can heal an arrival for 2 before the bell heals 1 more.',
      'solfurn', 'Drop one of the intended fronts before Swashle swaps them. Neither can make the crossing.'),
    marn: tips(
      'mossum', 'Let Marn fall in front of Mossum. Protect it next round and the new front blocks 2 damage.',
      'mulberryn', 'Leave Mulberryn behind Marn. Wait one round if you need to save the stronger footprint.',
      'skifer', 'Protect with Shaleback on Marn’s footprint. A clash hit of 3 now costs it just 1 Health.',
      'pyrelisk', 'Finish a wounded Marn before the clash. A reveal knockout leaves no footprint.'),
  };
})();
