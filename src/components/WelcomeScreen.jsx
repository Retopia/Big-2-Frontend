import { Link } from "react-router";
import { Bot, CalendarDays, Trophy, Users } from "lucide-react";

const WelcomeScreen = () => {
  return (
    <div className="max-w-4xl mx-auto h-full flex flex-col justify-center">
      <div className="text-center mb-10 mt-6">
        <h1 className="text-5xl font-bold text-blue-400 mb-6">Big 2 Live</h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Play the classic Big 2 card game (also known as Deuces, Pusoy Dos, Capsa Banting or Cho Dai Di)
          online with friends or against AI opponents.
        </p>
      </div>

      <div className="grid gap-6 mt-12 sm:grid-cols-2">
        <Link
          to="/play/multiplayer"
          className="block bg-blue-900 p-8 rounded-lg text-center hover:bg-blue-800 transition transform hover:scale-105 hover:shadow-lg"
        >
          <Users className="mx-auto mb-4 h-12 w-12 text-blue-200" aria-hidden="true" />
          <h2 className="text-2xl font-bold mb-2">Play with Friends</h2>
          <p className="text-gray-300">Create or join a room to play with friends online</p>
        </Link>

        <Link
          to="/play/ai"
          className="block bg-indigo-900 p-8 rounded-lg text-center hover:bg-indigo-800 transition transform hover:scale-105 hover:shadow-lg"
        >
          <Bot className="mx-auto mb-4 h-12 w-12 text-indigo-200" aria-hidden="true" />
          <h2 className="text-2xl font-bold mb-2">Play with AI</h2>
          <p className="text-gray-300">Practice your skills against computer opponents</p>
        </Link>

        <Link
          to="/daily"
          className="block bg-gray-800 p-8 rounded-lg text-center hover:bg-gray-700 transition transform hover:scale-105 hover:shadow-lg"
        >
          <CalendarDays className="mx-auto mb-4 h-12 w-12 text-green-300" aria-hidden="true" />
          <h2 className="text-2xl font-bold mb-2">Daily Challenge</h2>
          <p className="text-gray-300">One deal a day, the same cards for everyone</p>
        </Link>

        <Link
          to="/leaderboard"
          className="block bg-gray-800 p-8 rounded-lg text-center hover:bg-gray-700 transition transform hover:scale-105 hover:shadow-lg"
        >
          <Trophy className="mx-auto mb-4 h-12 w-12 text-yellow-300" aria-hidden="true" />
          <h2 className="text-2xl font-bold mb-2">Leaderboard</h2>
          <p className="text-gray-300">View ranked ELO standings across registered players</p>
        </Link>
      </div>

      <div className="mt-10 mb-10 text-center">
        <Link to="/rules" className="text-blue-400 hover:text-blue-300 font-medium text-lg">
          Learn how to play →
        </Link>
      </div>
    </div>
  );
};

export default WelcomeScreen;
