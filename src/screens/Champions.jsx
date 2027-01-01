import { useState } from "react";
import { totals } from "../rules.js";

export default function Champions({ t, data }) {
  const [tab, setTab] = useState("wins");
  const list = Object.entries(totals(data.games)).sort((a, b) => b[1][tab] - a[1][tab]);

  return (
    <div className="body">
      <div className="title">{t("champions")}</div>
      <div className="seg">
        <button className={tab === "wins" ? "on" : ""} onClick={() => setTab("wins")}>{t("w")}</button>
        <button className={tab === "points" ? "on" : ""} onClick={() => setTab("points")}>{t("p")}</button>
      </div>
      {list.length === 0 && <p className="card center">{t("empty")}</p>}
      {list.map(([name, total], i) => (
        <div key={name} className="card row between">
          <div className="row"><span style={{ fontSize: 24 }}>{["🥇", "🥈", "🥉"][i] ?? i + 1}</span><b>{name}</b></div>
          <span className="score">{total[tab]}</span>
        </div>
      ))}
    </div>
  );
}
