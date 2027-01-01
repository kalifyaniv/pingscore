// What the phone remembers
const START = { names: ["Player 1", "Player 2"], picked: ["Player 1", "Player 2"], target: 11, lang: "en", games: [] };

export function load() {
  try {
    return { ...START, ...JSON.parse(localStorage.getItem("pingscore")) };
  } catch {
    return START;
  }
}

export function save(data) {
  try { localStorage.setItem("pingscore", JSON.stringify(data)); } catch { /* the phone said no */ }
}
