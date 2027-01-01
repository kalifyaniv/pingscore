import Avatar from "../Avatar.jsx";

export default function Win({ t, data, rematch, home, undoWin }) {
  const game = data.games.at(-1);
  if (!game) return null;
  const best = game.score[0] > game.score[1] ? 0 : 1;

  return (
    <div className="body center">
      <div style={{ fontSize: 90, marginTop: 20 }}>🏆</div>
      <div className="title">{game.names[best]} {t("wins")}</div>
      <div className="card row between">
        <Avatar name={game.names[0]} i={0} />
        <div className="score" style={{ fontSize: 42 }}>{game.score[0]} : {game.score[1]}</div>
        <Avatar name={game.names[1]} i={1} />
      </div>
      <div className="grow" />
      <button className="cta" onClick={rematch}>{t("rematch")}</button>
      <button className="ghost" onClick={home}>{t("newPlayers")}</button>
      <button onClick={undoWin}><small>{t("undoLast")}</small></button>
    </div>
  );
}
