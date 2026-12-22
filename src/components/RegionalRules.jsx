import { Link } from "react-router";

// Regional facts follow John McLeod's survey of the game:
// https://www.pagat.com/climbing/bigtwo.html
const GUIDES = {
  "/pusoy-dos": {
    heading: "Pusoy Dos: rules and free online play",
    intro:
      "Pusoy Dos is the Filipino form of Big 2. Four players get 13 cards each and race to empty their hands, and the 2 is the highest card in the deck. If you know one game, you can sit down and play the other. The main thing to relearn is the suit order.",
    comparison: [
      ["Highest suit", "Diamonds", "Spades"],
      ["Suit order, high to low", "♦ ♥ ♠ ♣", "♠ ♥ ♣ ♦"],
      ["Who starts", "Whoever holds the 3♣", "Whoever holds the 3♦"],
      ["Best single card", "2♦", "2♠"],
    ],
    sections: [
      ["What stays the same", "Cards rank 3, 4, 5 and so on up to K, A, 2. You play singles, pairs, three of a kind or five-card hands, and each play must beat the last one with the same number of cards. First to run out of cards wins."],
      ["Scoring", "Pusoy Dos is usually scored with a point for the winner of each hand, rather than penalty points for the cards everyone else is holding. House rules vary, so agree on them before you play for anything."],
      ["Pusoy Dos is not Pusoy", "Pusoy on its own usually means the 13-card game where you arrange your hand into three poker hands. Pusoy Dos is the shedding game described here."],
    ],
  },
  "/capsa-banting": {
    heading: "Capsa Banting: rules and free online play",
    intro:
      "Capsa Banting is the Indonesian name for Big 2. Each player gets 13 cards, the 2 is the highest card, and the first player to get rid of every card wins.",
    comparison: [
      ["Suit order, high to low", "♠ ♥ ♣ ♦", "♠ ♥ ♣ ♦"],
      ["After you pass", "You are out until the next round", "You are out until the next round"],
      ["A-2-3-4-5 and 2-3-4-5-6", "The highest straights", "Not allowed"],
      ["Highest straight", "One containing a 2", "J-Q-K-A-2"],
    ],
    sections: [
      ["Capsa Banting or Capsa Susun?", "They use the same 13 cards but are different games. In Capsa Susun you arrange your cards into three poker hands and compare them. In Capsa Banting you take turns playing cards to the table until someone runs out."],
      ["Starting the game", "The 3♦ opens the first deal. In Indonesia the game is often played in sets of ten deals, and only the first deal of a set has to open with the 3♦. Here, every game does."],
      ["Last cards", "Around a table you are expected to announce when you are down to one or two cards. Online you can always see how many cards everyone has left."],
    ],
  },
  "/cho-dai-di": {
    heading: "Cho Dai Di (鋤大D): rules and free online play",
    intro:
      "Cho Dai Di, written 鋤大D or 鋤大地, is what Big 2 is called in Cantonese. In Singapore and Malaysia you will also see Chor Dai Di, or simply Dai Di. The 2 is the biggest card, spades are the biggest suit, and the first player out of cards wins.",
    comparison: [
      ["Suit order, high to low", "♠ ♥ ♣ ♦", "♠ ♥ ♣ ♦"],
      ["Who starts", "Whoever holds the 3♦", "Whoever holds the 3♦"],
      ["After you pass", "You can often rejoin on your next turn", "You are out until the next round"],
      ["Four of a kind", "Often beats only five-card hands", "Beats any non-bomb hand"],
    ],
    sections: [
      ["Scoring by cards left", "A common way to score is one penalty point for each card left in your hand. With 10 to 12 cards left it doubles, and if you never played a card it triples, to 39 points."],
      ["The dragon", "Some Hong Kong tables have a rule for a hand with one card of every rank from 3 up to 2, called a dragon. If you are dealt one, you win on the spot. Big 2 Live does not use this rule."],
      ["Rules to check first", "Some groups play without flushes or three of a kind, and straights are ranked in several different ways. It is worth a quick check before you join a new table."],
    ],
  },
};

const NAMES = {
  "/pusoy-dos": "Pusoy Dos",
  "/capsa-banting": "Capsa Banting",
  "/cho-dai-di": "Cho Dai Di",
};

export function RegionalLinks({ current }) {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2">
      {Object.entries(NAMES)
        .filter(([path]) => path !== current)
        .map(([path, name]) => (
          <li key={path}>
            <Link to={path} className="font-medium text-blue-400 hover:text-blue-300">{name}</Link>
          </li>
        ))}
    </ul>
  );
}

export default function RegionalRules({ path }) {
  const guide = GUIDES[path];

  return (
    <article className="mx-auto w-full max-w-3xl py-8">
      <div className="rounded-lg bg-gray-800 p-5 shadow-lg sm:p-8">
        <h1 className="text-3xl font-bold text-blue-400">{guide.heading}</h1>
        <p className="mt-4 text-gray-200">{guide.intro}</p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link to="/play/ai" className="rounded-lg bg-green-600 px-6 py-3 text-center font-medium text-white transition hover:bg-green-700">
            Play against AI
          </Link>
          <Link to="/play/multiplayer" className="rounded-lg bg-gray-700 px-6 py-3 text-center font-medium text-white transition hover:bg-gray-600">
            Play with friends
          </Link>
        </div>

        <h2 className="mt-8 mb-3 text-xl font-semibold text-blue-300">How it compares with our tables</h2>
        <p className="mb-3 text-gray-300">Every game on Big 2 Live uses the rules in the last column.</p>
        <div className="overflow-x-auto rounded-lg bg-gray-900">
          <table className="w-full text-left text-sm">
            <thead className="text-gray-400">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">Rule</th>
                <th scope="col" className="px-4 py-3 font-medium">{NAMES[path]}</th>
                <th scope="col" className="px-4 py-3 font-medium">Big 2 Live</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {guide.comparison.map(([rule, regional, ours]) => (
                <tr key={rule}>
                  <th scope="row" className="px-4 py-3 font-medium text-gray-200">{rule}</th>
                  <td className="px-4 py-3 text-gray-300">{regional}</td>
                  <td className="px-4 py-3 text-gray-300">{ours}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {guide.sections.map(([heading, text]) => (
          <section key={heading} className="mt-6">
            <h2 className="mb-2 text-xl font-semibold text-blue-300">{heading}</h2>
            <p className="text-gray-300">{text}</p>
          </section>
        ))}

        <div className="mt-8 border-t border-gray-700 pt-5 text-gray-300">
          <p className="mb-3">
            New to the game? Read the <Link to="/rules" className="font-medium text-blue-400 hover:text-blue-300">full Big 2 rules</Link>. Also played as:
          </p>
          <RegionalLinks current={path} />
          <p className="mt-5 text-sm text-gray-400">
            Rules differ from table to table. Regional details here are based on{" "}
            <a href="https://www.pagat.com/climbing/bigtwo.html" className="text-blue-400 hover:text-blue-300">Pagat&apos;s survey of Big Two</a>.
          </p>
        </div>
      </div>
    </article>
  );
}
