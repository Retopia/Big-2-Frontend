import BackButton from "./BackButton";

export default function Changelog() {
  const updates = [
    {
      title: "Resume the Daily Challenge",
      date: "December 23, 2026",
      changes: [
        "Leaving a daily challenge by accident no longer costs you the attempt: resume it from the Daily page before your turn timer runs out",
        "Fixed refreshing the page mid-game showing the lobby instead of your cards",
        "Fixed the site not responding after you were removed from a game for being away",
      ],
    },
    {
      title: "Daily Challenge, Game Results & Saved Stats",
      date: "December 22, 2026",
      changes: [
        "Added a daily challenge: one deal a day, the same cards for everyone, with standings and streaks",
        "Games now end on a results screen with final standings, rating changes and a Play again button",
        "AI, casual and daily games now count towards the stats on your profile",
        "You can pick your cards while you wait for your turn, and a rejected play stays selected",
        "Links to finished games now say so and offer a new game",
        "Added guides to Pusoy Dos, Capsa Banting and Cho Dai Di",
        "Fixed LLM opponents falling back to the standard AI when they corrected themselves mid-answer",
      ],
    },
    {
      title: "Accounts, Ranked ELO, Leaderboards & Profiles",
      date: "June 24, 2026",
      changes: [
        "Added player accounts — register or log in to save your stats across devices",
        "Introduced ranked ELO games with a global leaderboard of registered players",
        "Added player profiles with match history and a rating-over-time trend",
        "Added a 'Copy invite link' button so you can pull friends into your room instantly",
        "Added a turn timer: players who go idle on their own turn are removed so games no longer stall",
        "Refreshed the interface with a persistent navigation bar and a cleaner mobile layout",
        "Fixed a range of stability issues around turns, reconnects, room cleanup, and ranked result recording",
      ],
    },
    {
      title: "Admin Tools, Stability Fixes, and Smarter AI",
      date: "February 22, 2026",
      changes: [
        "Added a secure Admin Panel with room controls, player visibility, announcements, and live LLM model switching",
        "Fixed room and username validation/sanitization issues that could break games with invalid characters or encoded names",
        "Improved Standard AI strategy to play more varied hands with stronger pressure-based decision making",
      ],
    },
    {
      title: "AI Opponents and Strategy Improvements",
      date: "October 31, 2025",
      changes: [
        "Added support for LLM Opponents with advanced strategies",
        "Improved AI response time with timeout handling",
        "Optimized Standard AI blocking strategy for better gameplay",
      ],
    },
    {
      title: "UI Enhancements and Gameplay Improvements",
      date: "October 28, 2025",
      changes: [
        "Table area now shows last played hand and current player's turn",
        "Added hover animation when selecting cards",
        "Reduced overall height of Game Controls for better visibility",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white py-8">
      <div className="container mx-auto px-4 max-w-3xl">
        <BackButton to="/" label="Back" />

        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-blue-400 mb-2">Changelog</h1>
          <p className="text-gray-400">Track updates and new features</p>
        </div>

        <div className="space-y-6">
          {updates.map((update, index) => (
            <div
              key={index}
              className="bg-gray-800 rounded-lg p-6 border border-gray-700"
            >
              <div className="mb-4">
                <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-2">
                  <h2 className="text-xl font-bold text-blue-400">
                    {update.title}
                  </h2>
                  <span className="text-sm text-gray-400">{update.date}</span>
                </div>
              </div>
              <ul className="space-y-2">
                {update.changes.map((change, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-blue-400 mr-2">•</span>
                    <span className="text-gray-300">{change}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="text-gray-500 text-sm">
            More updates coming soon! Follow development on{" "}
            <a
              href="https://github.com/Retopia"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300"
            >
              GitHub
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
