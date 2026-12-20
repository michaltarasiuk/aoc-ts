import assert from "node:assert";

import {fetchInput, isDefined, raise} from "../lib.ts";

const input = await fetchInput(2026, 7);

interface Point {
  x: number;
  y: number;
}

type Known = Map<string, Point>;
type Resolve = (known: Known) => Point | null;

function parseInstruction(instruction: string): Resolve {
  let m: RegExpMatchArray | null;
  if ((m = instruction.match(/^is at (?<x>[+-]?\d+),(?<y>[+-]?\d+)$/))) {
    const {x = raise("Missing x"), y = raise("Missing y")} = m.groups!;
    const point = {x: Number(x), y: Number(y)};
    return () => point;
  }
  if ((m = instruction.match(/^is (?<dx>[+-]?\d+),(?<dy>[+-]?\d+) from (?<from>[A-Z]+)$/))) {
    const dx = Number(m.groups?.dx ?? raise("Missing dx"));
    const dy = Number(m.groups?.dy ?? raise("Missing dy"));
    const from = m.groups?.from ?? raise("Missing from");
    return known => {
      const point = known.get(from);
      return isDefined(point) ? {x: point.x + dx, y: point.y + dy} : null;
    };
  }
  if ((m = instruction.match(/^is between (?<a>[A-Z]+) and (?<b>[A-Z]+)$/))) {
    const {a = raise("Missing a"), b = raise("Missing b")} = m.groups!;
    return known => {
      const pointA = known.get(a);
      const pointB = known.get(b);
      return isDefined(pointA) && isDefined(pointB)
        ? {x: (pointA.x + pointB.x) / 2, y: (pointA.y + pointB.y) / 2}
        : null;
    };
  }
  throw new Error(`Unknown instruction: ${instruction}`);
}

const rules = input.split("\n").map(l => {
  const [name = raise("Missing name"), instruction = raise("Missing instruction")] =
    l.split(/ (.*)/);
  return {name, resolve: parseInstruction(instruction)};
});

const known: Known = new Map();
const queue = [...rules];
let shovel: Point | undefined;

while (!isDefined(shovel)) {
  const rule = queue.shift();
  if (!isDefined(rule)) raise("Missing SHOVEL");

  const resolved = rule.resolve(known);
  if (isDefined(resolved)) {
    known.set(rule.name, resolved);
    if (rule.name === "SHOVEL") shovel = resolved;
  } else {
    queue.push(rule);
  }
}

assert.deepStrictEqual(shovel, {x: 15684, y: 14878}, "Part 1 failed");
