import { Link } from "react-router";

const BUTTON = "w-full rounded-lg py-3 px-6 font-medium transition duration-200";

/** Shown for a room link whose room is gone, or when the server lost our game. */
export default function RoomEnded({ roomName, interrupted, onOpenRoom, onPlayAI }) {
  // AI and daily rooms are one-offs. Named rooms are often a group's regular meeting
  // place, so offer to open those again.
  const reusable = !/^(AI-Game|Daily)-/i.test(roomName);

  return (
    <section className="mx-auto w-full max-w-md rounded-lg bg-gray-800 p-6 text-center shadow-lg">
      <h1 className="text-2xl font-bold text-blue-400">
        {interrupted ? "This game was interrupted" : reusable ? "Nobody is in this room" : "This game has ended"}
      </h1>
      <p className="mt-2 mb-6 text-gray-300">
        {interrupted
          ? "The server restarted, so this game could not continue. Sorry about that."
          : reusable
            ? "Open it and anyone with the link can join you."
            : "Start your own game. It only takes a second."}
      </p>
      <div className="space-y-3">
        {reusable && (
          <button onClick={onOpenRoom} className={`${BUTTON} bg-green-600 text-white hover:bg-green-700`}>
            Open {roomName}
          </button>
        )}
        <button
          onClick={onPlayAI}
          className={`${BUTTON} text-white ${reusable ? "bg-gray-700 hover:bg-gray-600" : "bg-green-600 hover:bg-green-700"}`}
        >
          Play against AI
        </button>
        <Link to="/play/multiplayer" className={`${BUTTON} block bg-gray-700 text-white hover:bg-gray-600`}>
          Play with friends
        </Link>
      </div>
    </section>
  );
}
