import { useState } from "react";
import { countScore, server } from "../rules.js";

export default function Game({ t, data, points, addPoint, undo, quit }) {
  const [quitAsked, setQuitAsked] = useState(false); // tap twice to quit
  const score = countScore(points);
  const serving = server(score, data.target);

  return (
    <div className="body">
      <div className="row between">
        <button className="chip" onClick={() => (quitAsked || points.length === 0 ? quit() : setQuitAsked(true))}>
          {quitAsked ? t("quit") : "✕"}
        </button>
        <div className="sub">{t("first")} {data.target}</div>
        <span style={{ width: 40 }} />
      </div>
      {data.picked.map((name, i) => (
        <button key={i} className={`half c${i}`} onClick={() => { setQuitAsked(false); addPoint(i); }}>
          {serving === i && <span className="serve">● {t("serve")}</span>}
          {name}
          <strong>{score[i]}</strong>
          <span style={{ fontSize: 12 }}>{t("tap")}</span>
        </button>
      ))}
      <button className="ghost" onClick={() => { setQuitAsked(false); undo(); }}>↶ {t("undo")}</button>
    </div>
  );
}
