import { useEffect, useState } from "react";
import { WORDS } from "./words.js";
import { load, save } from "./storage.js";
import { countScore, winner } from "./rules.js";
import Tabs from "./Tabs.jsx";
import Home from "./screens/Home.jsx";
import Game from "./screens/Game.jsx";
import Win from "./screens/Win.jsx";
import Champions from "./screens/Champions.jsx";
import History from "./screens/History.jsx";
import Settings from "./screens/Settings.jsx";

export default function App() {
  const [data, setData] = useState(load);
  const [screen, setScreen] = useState("home");
  const [points, setPoints] = useState([]); // who scored, in order

  const t = key => WORDS[data.lang][key];
  const change = changes => setData(old => ({ ...old, ...changes }));

  useEffect(() => {
    save(data);
    document.documentElement.lang = data.lang;
    document.documentElement.dir = data.lang === "he" ? "rtl" : "ltr";
  }, [data]);

  function start() {
    setPoints([]);
    setScreen("game");
  }

  function addPoint(player) {
    const next = [...points, player];
    const score = countScore(next);
    setPoints(next);
    if (winner(score, data.target) !== null) {
      change({ games: [...data.games, { names: [...data.picked], score, date: Date.now() }] });
      setScreen("win");
    }
  }

  function undoWin() {
    change({ games: data.games.slice(0, -1) });
    setPoints(points.slice(0, -1));
    setScreen("game");
  }

  const props = { t, data, change };

  if (screen === "game") {
    return <Game {...props} points={points} addPoint={addPoint}
      undo={() => setPoints(points.slice(0, -1))} quit={() => setScreen("home")} />;
  }
  if (screen === "win") {
    return <Win {...props} rematch={start} home={() => setScreen("home")} undoWin={undoWin} />;
  }

  const Screen = { home: Home, champions: Champions, history: History, settings: Settings }[screen];
  return (
    <>
      <Screen {...props} start={start} />
      <Tabs t={t} screen={screen} go={setScreen} />
    </>
  );
}
