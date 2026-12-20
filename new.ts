import {fetchInput, isDefined, raise} from "./lib.ts";

const [year, day] = Bun.argv.slice(2).map(Number);
if (!isDefined(year) || !isDefined(day)) raise("Usage: bun run new <year> <day>, e.g. 26 12");
if (!(year >= 15 && year <= 99)) raise("Year must be from 15 to 99");
if (!(day >= 1 && day <= 25)) raise("Day must be from 1 to 25");

const path = `year-${year}/day-${String(day).padStart(2, "0")}.ts`;
const file = Bun.file(`${import.meta.dir}/${path}`);
if (await file.exists()) raise(`${path} already exists`);

await fetchInput(2000 + year, day);
await Bun.write(
  file,
  `import assert from "node:assert";

import {fetchInput} from "../lib.ts";

const input = await fetchInput(${2000 + year}, ${day});

assert.strictEqual(input, "", "Part 1 failed");
assert.strictEqual(input, "", "Part 2 failed");
`,
);
console.log(`Created ${path}`);
