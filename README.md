# One Word for Monday

[![make.fun · u-jackxyz72-one-word-for-monday-b652034d](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-word-for-monday-b652034d)
[![rank](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d/gy-builds/one-word-for-monday/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d/leaderboard)
[![reward](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d/gy-builds/one-word-for-monday/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d)

Entry: **Mondaze**

One word to replace Monday — brisk, easy to say, and it slides straight into any sentence where "Monday" would go.

## How it works

`main.ts` writes the single word `Mondaze` to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). It self-checks that the entry is 1–20 characters and exactly one word, and throws otherwise. Deterministic: no input, no network, no clock, no randomness.

## Local test

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
```
