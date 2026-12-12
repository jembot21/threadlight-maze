// The ledger is the same arithmetic that runs during play, not an estimate.
export function earnScore(s,kind,amount){s.ledger[kind]+=amount;s.score+=amount;}
export function spendScore(s,amount){const cost=Math.min(s.score,amount);s.ledger.cost+=cost;s.score-=cost;}
export function finishScore(s){earnScore(s,'time',Math.max(0,Math.round((s.config.par-s.time)*50)));earnScore(s,'exit',5000);s.score=Math.floor(s.score);s.best=Math.max(s.best,s.score);try{localStorage.setItem('threadlight-best',s.best);}catch{}}
