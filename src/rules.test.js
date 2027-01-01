import { test } from "node:test";
import assert from "node:assert/strict";
import { winner, server, totals } from "./rules.js";

test("11:10 is not a win, 12:10 is", () => {
  assert.equal(winner([11, 10], 11), null);
  assert.equal(winner([12, 10], 11), 0);
  assert.equal(winner([7, 11], 11), 1);
});

test("serve changes every 2 points, then every point in extra time", () => {
  assert.deepEqual([[0, 0], [1, 0], [1, 1], [2, 2]].map(s => server(s, 11)), [0, 0, 1, 0]);
  assert.deepEqual([[10, 10], [11, 10], [11, 11]].map(s => server(s, 11)), [0, 1, 0]);
});

test("totals count wins and points", () => {
  const games = [{ names: ["A", "B"], score: [11, 5] }, { names: ["B", "A"], score: [12, 10] }];
  assert.deepEqual(totals(games), { A: { wins: 1, points: 21 }, B: { wins: 1, points: 17 } });
});
