// Guests have no account to save to, so keep their record on this device.
const KEY = "big2LocalStats";
const EMPTY = { played: 0, wins: 0, streak: 0, best: 0 };

export function getLocalStats() {
  try {
    return { ...EMPTY, ...JSON.parse(localStorage.getItem(KEY)) };
  } catch {
    return { ...EMPTY };
  }
}

export function recordLocalResult(won) {
  const stats = getLocalStats();
  stats.played += 1;
  if (won) {
    stats.wins += 1;
    stats.streak += 1;
    stats.best = Math.max(stats.best, stats.streak);
  } else {
    stats.streak = 0;
  }
  try {
    localStorage.setItem(KEY, JSON.stringify(stats));
  } catch {
    // Storage can be full or blocked; the end screen still works without it.
  }
  return stats;
}
