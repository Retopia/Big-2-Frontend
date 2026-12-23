// Build-time only: renders the pages that are pure content, so search engines can read
// them without running JavaScript. main.jsx replaces this markup when the app starts.
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router";
import GameRules from "./components/GameRules";
import RegionalRules from "./components/RegionalRules";
import WelcomeScreen from "./components/WelcomeScreen";

const CONTENT = {
  "/": <WelcomeScreen />,
  "/rules": <GameRules />,
  "/pusoy-dos": <RegionalRules path="/pusoy-dos" />,
  "/capsa-banting": <RegionalRules path="/capsa-banting" />,
  "/cho-dai-di": <RegionalRules path="/cho-dai-di" />,
};

export function render(path) {
  if (!CONTENT[path]) return "";
  return renderToStaticMarkup(
    <MemoryRouter initialEntries={[path]}>
      <div className="min-h-screen bg-gray-900 text-white">
        <main className="container mx-auto px-4">{CONTENT[path]}</main>
      </div>
    </MemoryRouter>
  );
}
