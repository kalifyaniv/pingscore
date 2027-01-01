// The rules of ping pong. No screens here, only thinking.

export const countScore = points => [0, 1].map(i => points.filter(p => p === i).length);

// Win: reach the target AND lead by 2
export function winner(score, target) {
  for (const i of [0, 1]) {
    if (score[i] >= target && score[i] - score[1 - i] >= 2) return i;
  }
  return null;
}

// Serve changes every 2 points, and every point in extra time
export function server(score, target) {
  const total = score[0] + score[1];
  if (score[0] >= target - 1 && score[1] >= target - 1) return total % 2;
  return Math.floor(total / 2) % 2;
}

// Wins and points of every player, from all the games
export function totals(games) {
  const all = {};
  for (const game of games) {
    game.names.forEach((name, i) => {
      all[name] ??= { wins: 0, points: 0 };
      all[name].points += game.score[i];
      if (game.score[i] > game.score[1 - i]) all[name].wins += 1;
    });
  }
  return all;
}
