# Advent of Code

My [Advent of Code](https://adventofcode.com) solutions in TypeScript, from 2015 to 2026. They run on [Bun](https://bun.sh).

I also solve puzzles in [Rust](https://github.com/michaltarasiuk/aoc-rs) and [SQL](https://github.com/michaltarasiuk/aoc-sql).

## Setup

```sh
bun install
cp .env.example .env
```

Set `session` in `.env` to the value of your `session` cookie from adventofcode.com.

## Usage

```sh
bun run new 26 12        # create year-26/day-12.ts and download the input
bun year-26/day-12.ts    # run a day
bun run tsc:check        # check types
bun run fmt              # format
```

Each day is one file that ends with assertions for its answers. No output means the answers are correct.

The assertions hold the answers for my inputs, so they will fail with yours.

Inputs are downloaded once and kept in `inputs/`. They are not committed, as the [author asks](https://adventofcode.com/about).
