export function formatScore(score) {
  return score > 0 ? `+${score}` : String(score).replace("-", "−");
}

export function dailyShareText({ day, won, score }) {
  const date = new Date(`${day}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric", month: "short", timeZone: "UTC",
  });
  return `Big 2 Daily, ${date}: ${won ? "won" : "lost"} with ${formatScore(score)}. Same cards, your turn: https://big2.live/daily`;
}

export function formatCountdown(ms) {
  const minutes = Math.max(1, Math.ceil(ms / 60000));
  const hours = Math.floor(minutes / 60);
  return hours > 0 ? `${hours}h ${minutes % 60}m` : `${minutes}m`;
}
