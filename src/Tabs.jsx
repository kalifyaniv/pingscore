const TABS = [["home", "🏓", "play"], ["champions", "🏆", "champions"], ["history", "🕘", "history"], ["settings", "⚙️", "settings"]];

export default function Tabs({ t, screen, go }) {
  return (
    <nav className="tabs">
      {TABS.map(([id, icon, word]) => (
        <button key={id} className={screen === id ? "on" : ""} onClick={() => go(id)}><b>{icon}</b>{t(word)}</button>
      ))}
    </nav>
  );
}
