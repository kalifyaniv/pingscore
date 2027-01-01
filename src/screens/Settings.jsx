import { useState } from "react";

export default function Settings({ t, data, change }) {
  const [asking, setAsking] = useState(false); // are we waiting for a "yes, delete"?
  const count = data.games.length;

  function deleteAll() {
    change({ games: [] });
    setAsking(false);
  }

  return (
    <div className="body">
      <div className="title">{t("settings")}</div>
      <div className="sub">{t("language")}</div>
      <div className="seg">
        <button className={data.lang === "en" ? "on" : ""} onClick={() => change({ lang: "en" })}>English</button>
        <button className={data.lang === "he" ? "on" : ""} onClick={() => change({ lang: "he" })}>עברית</button>
      </div>

      <div className="sub">{t("history")}</div>
      {!asking && (
        <button className="ghost danger-text" disabled={count === 0} onClick={() => setAsking(true)}>
          🗑️ {t("clear")} ({count})
        </button>
      )}
      {asking && (
        <div className="card center warning" role="alertdialog">
          <div style={{ fontSize: 40 }}>⚠️</div>
          <b>{t("clearAsk")} ({count})</b>
          <small>{t("clearNote")}</small>
          <button className="ghost" onClick={() => setAsking(false)}>{t("cancel")}</button>
          <button className="danger" onClick={deleteAll}>{t("clearYes")}</button>
        </div>
      )}
    </div>
  );
}
