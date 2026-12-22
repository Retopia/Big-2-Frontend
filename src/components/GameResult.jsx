import { useEffect } from "react";
import { Link } from "react-router";
import { useAuth } from "../context/useAuth";
import { copyTextToClipboard } from "../utils/clipboard";
import { dailyShareText, formatScore } from "../utils/daily";
import { track } from "../utils/analytics";
import { Card } from "./GameComponents";

const BUTTON = "font-medium py-3 px-6 rounded-lg transition duration-200 shadow-md";
const PRIMARY = `${BUTTON} bg-green-600 hover:bg-green-700 text-white`;
const SECONDARY = `${BUTTON} bg-gray-700 hover:bg-gray-600 text-white`;

function ordinal(n) {
  return ["1st", "2nd", "3rd", "4th"][n - 1] || `${n}th`;
}

function cardsLeftText(count) {
  if (count === 0) return "Out of cards";
  return count === 1 ? "1 card left" : `${count} cards left`;
}

function DailySummary({ daily, overview, addToast }) {
  const mine = daily.counted ? overview?.mine : null;

  const share = async () => {
    try {
      await copyTextToClipboard(dailyShareText(daily));
      addToast("Result copied. Paste it anywhere.", "success");
      track("Daily shared");
    } catch {
      addToast("Could not copy your result.", "error");
    }
  };

  return (
    <div className="mb-6 rounded-lg bg-gray-900 p-4 text-center">
      <p className="text-3xl font-bold text-yellow-300">{formatScore(daily.score)}</p>
      <p className="mt-1 text-sm text-gray-300">
        {!daily.counted
          ? "Practice replay. Your first attempt is the one that counts."
          : mine
            ? `${ordinal(mine.rank)} of ${overview.totalPlayers} today · ${overview.streak}-day streak`
            : "Daily challenge score"}
      </p>
      <div className="mt-3 flex flex-wrap justify-center gap-4 text-sm">
        {daily.counted && (
          <button onClick={share} className="font-medium text-blue-400 hover:text-blue-300">
            Copy result to share
          </button>
        )}
        <Link to="/daily" className="font-medium text-blue-400 hover:text-blue-300">
          Today&apos;s standings
        </Link>
      </div>
    </div>
  );
}

export default function GameResult({
  result, username, players, isCreator, daily, onPlayAgain, onLobby, onLeave, socket, addToast,
}) {
  const { user } = useAuth();
  const { standings, winner, winningPlay = [], rated, mode, localStats } = result;
  const won = winner === username;
  const isDaily = mode === "daily";
  const enoughPlayers = players.length >= 2;

  useEffect(() => {
    if (isDaily) socket.emit("requestDaily");
  }, [isDaily, socket]);

  return (
    <section
      aria-labelledby="result-heading"
      className="mx-auto w-full max-w-xl rounded-lg bg-gray-800 p-4 shadow-lg sm:p-6"
    >
      <h1
        id="result-heading"
        className={`text-center text-3xl font-bold ${won ? "text-green-300" : "text-blue-400"}`}
      >
        {won ? "You win!" : `${winner} wins`}
      </h1>

      {winningPlay.length > 0 && (
        <div className="mt-4 mb-6 text-center">
          <div className="flex flex-wrap justify-center gap-y-2">
            {winningPlay.map((card) => (
              <Card key={card.value + card.suit} suit={card.suit} value={card.value} />
            ))}
          </div>
          <p className="mt-2 text-sm text-gray-400">Winning play</p>
        </div>
      )}

      {result.daily && (
        <DailySummary daily={result.daily} overview={daily} addToast={addToast} />
      )}

      <ol className="mb-6 divide-y divide-gray-700 rounded-lg bg-gray-900">
        {standings.map((row) => (
          <li
            key={row.name}
            className={`flex items-center gap-3 px-4 py-3 ${row.name === username ? "bg-blue-900/40" : ""}`}
          >
            <span className={`w-9 shrink-0 font-bold ${row.placement === 1 ? "text-yellow-300" : "text-gray-400"}`}>
              {ordinal(row.placement)}
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex gap-1">
                <span className="truncate">{row.name}</span>
                {row.name === username && <span className="shrink-0 text-gray-400">(you)</span>}
              </span>
              <span className="block text-sm text-gray-400">{cardsLeftText(row.cardsLeft)}</span>
            </span>
            {rated && row.ratingDelta != null && (
              <span className="shrink-0 text-right text-sm">
                <span className="text-gray-300">{row.ratingAfter} </span>
                <span className={`font-semibold ${row.ratingDelta >= 0 ? "text-green-300" : "text-red-300"}`}>
                  {formatScore(row.ratingDelta)}
                </span>
              </span>
            )}
          </li>
        ))}
      </ol>

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
        {isCreator ? (
          <button
            onClick={onPlayAgain}
            disabled={!enoughPlayers}
            className={enoughPlayers ? PRIMARY : `${BUTTON} cursor-not-allowed bg-gray-600 text-gray-400`}
          >
            {isDaily ? "Replay this deal" : "Play again"}
          </button>
        ) : (
          <p className="self-center text-center text-gray-300">Waiting for the host to start again…</p>
        )}
        {!isDaily && <button onClick={onLobby} className={SECONDARY}>Back to room</button>}
        <button onClick={onLeave} className={SECONDARY}>Leave</button>
      </div>
      {isCreator && !enoughPlayers && (
        <p className="mt-3 text-center text-sm text-yellow-300">
          Everyone else has left. Go back to the room to invite someone or add an AI.
        </p>
      )}

      {user ? (
        <p className="mt-5 text-center text-sm text-gray-400">
          Saved to <Link to={`/profile/${user.id}`} className="text-blue-400 hover:text-blue-300">your profile</Link>
        </p>
      ) : (
        localStats && (
          <p className="mt-5 text-center text-sm text-gray-400">
            On this device: {localStats.wins} {localStats.wins === 1 ? "win" : "wins"} in{" "}
            {localStats.played} {localStats.played === 1 ? "game" : "games"}
            {localStats.streak > 1 && `, ${localStats.streak} in a row`}. Register to keep your record everywhere.
          </p>
        )
      )}
    </section>
  );
}
