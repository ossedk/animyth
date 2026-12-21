// Test accounts earn their decks through the same battles as the client.
export async function completedHome({homeChapters:R, wayHome:H, battle:B}) {
  const solutions = [
    [['skifer',1,true]], [['clapper',1,true]], null,
    [['scoriax',0],['pyrrit',1]], [['scoriax',0],['pyrrit',1],['mirrow',2]], null,
    [['agerly',1]], [['cindervale',2]], null,
    [['prismill',0]], [['prismill',2]], null,
    [['silkin',2]], [['silkin',2]], null,
    [['skifflet',1]], [['skifflet',1]], null
  ];
  async function complete(i) {
    const full=i%3===2;
    for (let seed=1;seed<100;seed++) {
      const saved=full ? {seed,deck:R.homeDeck(Math.floor(i/3)),call:null,rounds:[]} : null;
      const run=R.create(i,false,false,null,saved);
      let state=run.state;
      while (state.outcome===null) {
        const plan=full ? B.choosePlan(state,0) :
          {plays:solutions[i].map(([id,lane,cover])=>({id,lane,...(cover && {cover:true})}))};
        const {bot}=await run.round();
        state=B.resolveRound(state,[plan,bot],false).state;
        run.adopt(state,plan);
      }
      if (R.solved(i,state)) return run.home.proof;
    }
    throw new Error('Unfinished test crossing '+i);
  }
  const proofs=[];
  for (let i=0;i<18;i++) proofs.push(await complete(i));
  for (let i=0;i<18;i++) if (i%3!==2) proofs.push(await complete(i));
  return H.clean({step:19, companion:'clapper', badges:Array(6).fill(3), proofs,
    picks:H.groups.map((_,i)=>H.options(i).slice(0,3))});
}
