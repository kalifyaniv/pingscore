export default function Settings({ t, data, change }) {
  return (
    <div className="body">
      <div className="title">{t("settings")}</div>
      <div className="sub">{t("language")}</div>
      <div className="seg">
        <button className={data.lang === "en" ? "on" : ""} onClick={() => change({ lang: "en" })}>English</button>
        <button className={data.lang === "he" ? "on" : ""} onClick={() => change({ lang: "he" })}>עברית</button>
      </div>
    </div>
  );
}
