import { useEffect } from "react";
import { useOutletContext } from "react-router";
import BackButton from "./BackButton";
import { formatCountdown, formatScore } from "../utils/daily";

export default function DailyChallenge() {
  const { socket, daily, startDaily, lobbyControlsData } = useOutletContext();

  useEffect(() => {
    const load = () => socket.emit("requestDaily");
    if (socket.connected) load();
    socket.on("connect", load);
    return () => socket.off("connect", load);
  }, [socket]);

  const ready = Boolean(daily?.available && lobbyControlsData.username);

  return (
    <div className="mx-auto w-full max-w-xl py-8">
      <BackButton to="/" label="Back" />
      <section className="mt-4 rounded-lg bg-gray-800 p-6 shadow-lg">
        <h1 className="text-2xl font-bold text-blue-400">Daily challenge</h1>
        <p className="mt-2 text-gray-300">
          Everyone gets the same 13 cards against the same three AI players. Win, and you score
          every card they still hold. Lose, and you score minus the cards left in your hand.
        </p>

        {daily?.mine && (
          <div className="mt-5 rounded-lg bg-gray-900 p-4 text-center">
            <p className="text-3xl font-bold text-yellow-300">{formatScore(daily.mine.score)}</p>
            <p className="mt-1 text-sm text-gray-300">
              Rank {daily.mine.rank} of {daily.totalPlayers} today · {daily.streak}-day streak
            </p>
          </div>
        )}

        <button
          onClick={startDaily}
          disabled={!ready}
          className={`mt-5 w-full rounded-lg px-6 py-3 font-medium transition ${
            ready ? "bg-green-600 text-white hover:bg-green-700" : "cursor-not-allowed bg-gray-600 text-gray-400"
          }`}
        >
          {daily?.inProgress
            ? "Resume today's game"
            : daily?.played
              ? "Replay for practice"
              : "Play today's deal"}
        </button>
        <p className="mt-3 text-center text-sm text-gray-400">
          {daily && !daily.available
            ? "The daily challenge is unavailable right now."
            : daily?.inProgress
              ? "Your game is still running. Get back before your turn timer runs out."
              : daily?.played
                ? `You have used today's attempt. Next deal in ${formatCountdown(daily.resetsInMs)}.`
                : "Only your first attempt counts. If you leave, it ends when your turn timer runs out."}
        </p>
      </section>

      <section className="mt-6 overflow-hidden rounded-lg bg-gray-800 shadow-lg">
        <h2 className="border-b border-gray-700 px-6 py-4 text-lg font-semibold text-blue-300">
          Today&apos;s standings
        </h2>
        {!daily ? (
          <p className="p-6 text-center text-gray-400">Loading…</p>
        ) : daily.leaderboard.length === 0 ? (
          <p className="p-6 text-center text-gray-400">No scores yet today. Yours could be the first.</p>
        ) : (
          <ol className="divide-y divide-gray-700">
            {daily.leaderboard.map((row, index) => (
              <li key={index} className={`flex items-center gap-3 px-6 py-3 ${row.isYou ? "bg-blue-900/40" : ""}`}>
                <span className="w-8 shrink-0 font-bold text-gray-400">{row.rank}</span>
                <span className="flex min-w-0 flex-1 gap-1">
                  <span className="truncate">{row.name}</span>
                  {row.isYou && <span className="shrink-0 text-gray-400">(you)</span>}
                </span>
                <span className="shrink-0 text-sm text-gray-400">{row.plays} plays</span>
                <span className={`w-12 shrink-0 text-right font-semibold ${row.won ? "text-green-300" : "text-red-300"}`}>
                  {formatScore(row.score)}
                </span>
              </li>
            ))}
          </ol>
        )}
      </section>
    </div>
  );
}
