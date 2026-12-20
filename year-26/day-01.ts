import assert from "node:assert";

import {fetchInput} from "../lib.ts";

const input = await fetchInput(2026, 1);

const idsByFrequency = Map.groupBy(input.split("\n"), id => Number(id))
  .entries()
  .toArray()
  .sort(([, x], [, y]) => y.length - x.length)
  .map(([id]) => id);

function product(ids: number[]) {
  return ids.reduce((a, b) => a * b, 1);
}

assert.strictEqual(product(idsByFrequency.slice(0, 3)), 51261734, "Part 1 failed");
assert.strictEqual(product(idsByFrequency.slice(-3)), 317759715, "Part 2 failed");
