// Page metadata, shared by the running app (hooks/useSeo.js) and the build step that
// writes a static HTML file per page (scripts/prerender.mjs). Keep it free of imports.
export const SITE_URL = "https://big2.live";

export const PAGES = {
  "/": {
    title: "Play Big 2 Online Free | Multiplayer & vs AI | Big 2 Live",
    description:
      "Play Big 2 (Pusoy Dos, Capsa Banting, Cho Dai Di) online free. Play friends in a private room, practise against AI, take the daily challenge or climb the ranked leaderboard.",
    priority: "1.0",
  },
  "/daily": {
    title: "Daily Big 2 Challenge: One Deal, Everyone Plays It | Big 2 Live",
    description:
      "A new Big 2 deal every day. Everyone gets the same 13 cards against the same three AI opponents. Play once, compare scores and keep your streak going.",
    priority: "0.9",
  },
  "/rules": {
    title: "How to Play Big 2: Rules, Card Rankings & Strategy | Big 2 Live",
    description:
      "Learn Big 2 in five minutes: card and suit rankings, every legal combination, how bombs work, basic strategy and answers to common questions.",
    priority: "0.9",
  },
  "/pusoy-dos": {
    title: "Pusoy Dos Rules & Free Online Play | Big 2 Live",
    description:
      "How Pusoy Dos is played in the Philippines, how its suit order differs from Big 2, and where to play a free game online against friends or AI.",
    priority: "0.8",
  },
  "/capsa-banting": {
    title: "Capsa Banting Rules & Free Online Play | Big 2 Live",
    description:
      "Capsa Banting is the Indonesian name for Big 2. See how it is played, how it differs from Capsa Susun, and play free online against friends or AI.",
    priority: "0.8",
  },
  "/cho-dai-di": {
    title: "Cho Dai Di (鋤大D) Rules & Free Online Play | Big 2 Live",
    description:
      "Cho Dai Di, Chor Dai Di or Dai Di: how Big 2 is played in Hong Kong, Singapore and Malaysia, how it is scored, and where to play free online.",
    priority: "0.8",
  },
  "/play/multiplayer": {
    title: "Play Big 2 with Friends Online | Big 2 Live",
    description:
      "Create a Big 2 room, share the link and play with two to four people. Free, in your browser, no download or account needed.",
    priority: "0.8",
  },
  "/play/ai": {
    title: "Play Big 2 vs AI Opponents | Big 2 Live",
    description:
      "Practise Big 2 against one to three computer opponents. Choose the standard AI or a language model. Free, with no download or account.",
    priority: "0.8",
  },
  "/leaderboard": {
    title: "Big 2 Ranked Elo Leaderboard | Big 2 Live",
    description: "See the top ranked Big 2 players, their Elo ratings and win records on Big 2 Live.",
    priority: "0.7",
  },
  "/changelog": {
    title: "Changelog | Big 2 Live",
    description: "New features and fixes on Big 2 Live.",
    priority: "0.3",
  },
  "/contact": {
    title: "Contact | Big 2 Live",
    description: "Report a bug, suggest a feature or get in touch with the maker of Big 2 Live.",
    priority: "0.3",
  },
};

export function canonicalUrl(path) {
  return `${SITE_URL}${path}`;
}
