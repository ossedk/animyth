// Public puzzles are fixed content. Neither campaign state nor a visitor's deck enters the link.
(() => {
  const {battle:B, starterDeck, cards}=Animyth;
  const cases=[
    ['mossum','tuffel','bulo','skifer'],
    ['mossum','skifer','bulo','rillik'],
    ['mossum','skifer','bulo','revling'],
    ['pipple','skifer','mossum','rillik'],
    ['mossum','skifer','bulo','pipple'],
    ['mossum','skifer','bulo','brontik']
  ];
  const ids = ['wave-1','wave-2'];
  const action=(id,lane)=>({plays:[{id,lane}]});
  function create(index) {
    if(!Number.isInteger(index)||!cases[index])return null;
    const [ally,west,id,foe]=cases[index];
    const deck = (...a)=>[...new Set(['ombi','askefroe',...a,...starterDeck])].slice(0,12);
    const decks=[deck(ally,id),deck(west,foe,...([1,2].includes(index)?['rillik','revling']:[]))];
    let seed=210;
    let start=B.createMatch(0,{deck:decks[0],foe:decks[1],stage:{rounds:4,traits:false,wakes:0},random:()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)});
    decks.forEach((d,i)=>{start.sides[i].hand=d.slice(0,4);start.sides[i].deck=d.slice(4);});
    for (const [a,b,x,y] of [['ombi','ombi',1,1],['askefroe','askefroe',1,1],[ally,west,2,0]])
      start=B.resolveRound(start,[action(a,x),action(b,y)],false).state;
    const answer=lane=>B.resolveRound(start,[action(id,lane),action(foe,1)]);
    const preview=B.preview(start,1,[{id:foe,lane:1}]);
    return {start,preview,answer,id,foe,west,ally};
  }
  function explain(index,lane) {
    const {state:s}=create(index).answer(lane), {events,lanes}=s.history.at(-1);
    const wave=events.find(e=>e.kind==='boelge');
    if(wave) {
      const [a,b]=s.sides.map(team=>team.board[wave.destination][0]);
      const move='Bulo sent '+cards[wave.target].name+' east. ';
      if (!a&&!b) return move+'Both fell. Neither side scores there.';
      if (!a) return move+'Mossum fell. The Keeper holds the east.';
      if (lanes[wave.destination].winner===0) return move+'Both sides have the same power. Neither scores there.';
      if (lanes[wave.destination].winner===-1) return move+'The Keeper had more power in the east.';
      return move+'Mossum held on with '+a.life+' '+(a.life===1?'heart':'hearts')+(b?' and won on power.':'.');
    }
    if(index===3&&lane===1)return 'Rillik and Mossum fell together. Pipple and Shaleback each held one bridge.';
    if(lanes[0].winner===0)return 'Lockstone took 1 power from Bulo. They tied on the left.';
    if(lane===2)return 'Two friends, one bridge. The Keeper held the other two.';
    if(lanes[0].winner>0&&lanes[2].winner>0)return 'You held both outer bridges. One was enough for each friend.';
    return 'The Keeper held the middle. Count the power left on each bridge.';
  }
  Animyth.crossingsGame={create,explain,ids,index:code=>ids.indexOf(code)};
})();
