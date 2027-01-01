import Avatar from "../Avatar.jsx";

export default function History({ t, data }) {
  return (
    <div className="body">
      <div className="title">{t("history")}</div>
      {data.games.length === 0 && <p className="card center">{t("empty")}</p>}
      {[...data.games].reverse().map(game => (
        <div key={game.date} className="card row between" style={{ flex: "none" }}>
          <Avatar name={game.names[0]} i={0} />
          <div className="center">
            <div className="score">{game.score[0]} : {game.score[1]}</div>
            <small>{game.names[game.score[0] > game.score[1] ? 0 : 1]} · {t("won")}<br />{new Date(game.date).toLocaleDateString(data.lang)}</small>
          </div>
          <Avatar name={game.names[1]} i={1} />
        </div>
      ))}
    </div>
  );
}
