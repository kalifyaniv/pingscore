import { useState } from "react";
import Avatar from "../Avatar.jsx";

export default function History({ t, data, change }) {
  const [asking, setAsking] = useState(null); // the date of the game we may delete

  function remove(date) {
    change({ games: data.games.filter(game => game.date !== date) });
    setAsking(null);
  }

  return (
    <div className="body">
      <div className="title">{t("history")}</div>
      {data.games.length === 0 && <p className="card center">{t("empty")}</p>}
      {[...data.games].reverse().map(game => (
        <div key={game.date} className={`card ${asking === game.date ? "warning" : ""}`} style={{ flex: "none" }}>
          <div className="row between">
            <Avatar name={game.names[0]} i={0} />
            <div className="center">
              <div className="score">{game.score[0]} : {game.score[1]}</div>
              <small>{game.names[game.score[0] > game.score[1] ? 0 : 1]} · {t("won")}<br />{new Date(game.date).toLocaleDateString(data.lang)}</small>
              {asking !== game.date && (
                <div><button className="trash" aria-label={t("deleteGame")} onClick={() => setAsking(game.date)}>🗑️</button></div>
              )}
            </div>
            <Avatar name={game.names[1]} i={1} />
          </div>
          {asking === game.date && (
            <div className="warning-box center" role="alertdialog">
              <b>⚠️ {t("deleteAsk")}</b>
              <div className="seg">
                <button onClick={() => setAsking(null)}>{t("keep")}</button>
                <button className="danger" onClick={() => remove(game.date)}>{t("deleteYes")}</button>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
