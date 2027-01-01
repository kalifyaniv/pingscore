import { Fragment, useState } from "react";
import Avatar from "../Avatar.jsx";
import Logo from "../Logo.jsx";

export default function Home({ t, data, change, start }) {
  const [slot, setSlot] = useState(0); // which of the two players we are choosing
  const [newName, setNewName] = useState("");
  const custom = ![11, 21].includes(data.target);
  const [other, setOther] = useState(custom ? String(data.target) : "");

  function pick(name) {
    const picked = [...data.picked];
    if (picked[1 - slot] === name) picked[1 - slot] = picked[slot];
    picked[slot] = name;
    change({ picked });
    setSlot(1 - slot);
  }

  function addPlayer(event) {
    event.preventDefault();
    const name = newName.trim();
    if (!name) return;
    const picked = [...data.picked];
    if (picked[1 - slot] !== name) picked[slot] = name;
    change({ picked, names: data.names.includes(name) ? data.names : [...data.names, name] });
    setNewName("");
  }

  function chooseTarget(number) {
    change({ target: number });
    setOther("");
  }

  function finishOther() {
    if (other === "") return;
    const number = Math.min(21, Math.max(1, Math.round(Number(other)) || 11));
    change({ target: number });
    setOther([11, 21].includes(number) ? "" : String(number));
  }

  return (
    <div className="body">
      <div className="row"><Logo /><div><div className="title">PingScore</div><small>{t("ready")}</small></div></div>

      <div className="sub">{t("players")}</div>
      <div className="card row between">
        {data.picked.map((name, i) => (
          <Fragment key={i}>
            {i === 1 && <small>VS</small>}
            <button className={`slot ${slot === i ? "on" : ""}`} onClick={() => setSlot(i)}><Avatar name={name} i={i} />{name}</button>
          </Fragment>
        ))}
      </div>
      <div className="row">
        {data.names.map(name => <button key={name} className="chip" onClick={() => pick(name)}>{name}</button>)}
      </div>
      <form className="row between" onSubmit={addPlayer}>
        <input className="add" maxLength="12" placeholder={t("add")} value={newName} onChange={e => setNewName(e.target.value)} />
        <button className="chip">✓</button>
      </form>

      <div className="sub">{t("playTo")}</div>
      <div className="seg">
        {[11, 21].map(n => <button key={n} className={data.target === n ? "on" : ""} onClick={() => chooseTarget(n)}>{n}</button>)}
        <input type="number" min="1" max="21" placeholder={t("other")} className={custom ? "on" : ""}
          value={other} onChange={e => setOther(e.target.value)} onBlur={finishOther} />
      </div>

      <div className="grow" />
      <button className="cta" onClick={start}>▶ {t("start")}</button>
    </div>
  );
}
