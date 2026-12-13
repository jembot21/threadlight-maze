// The ledger and live score use the same arithmetic, including rewinds and cuts.
export function earnScore(s, kind, amount) {
  s.ledger[kind] = (s.ledger[kind] || 0) + amount;
  s.score += amount;
}

export function spendScore(s, amount) {
  const cost = Math.min(s.score, amount);
  s.ledger.cost += cost; s.score -= cost;
}

export function finishScore(s) {
  earnScore(s, 'time', Math.max(0, Math.round((s.config.par - s.time) * 50)));
  earnScore(s, 'exit', 5000);
  // Preserve exact ledger equality after fractional per-frame time charges.
  const fraction = s.score - Math.floor(s.score);
  s.ledger.cost += fraction; s.score = Math.floor(s.score);
  s.best = Math.max(s.best, s.score);
  s.starRank = s.time < s.config.par && s.steps < s.config.steps ? 3 : s.time < s.config.par ? 2 : 1;
  s.rank = ['', 'B', 'A', 'S'][s.starRank];
  s.stars ??= {};
  s.stars[s.level] = Math.max(s.stars[s.level] || 0, s.starRank);
  if (!s.shot) try {
    localStorage.setItem('threadlight-best', s.best);
    localStorage.setItem('threadlight-stars', JSON.stringify(s.stars));
  } catch { /* Storage is optional; the current run still completes. */ }
}
