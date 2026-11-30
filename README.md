# Rubik's Cube Solver

[![make.fun · rubiks-cube-solver-01-run-20261129](https://make.fun/badge/rubiks-cube-solver-01-run-20261129.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261129)
[![rank](https://make.fun/badge/rubiks-cube-solver-01-run-20261129/cryoras/makefun-rubiks-solver/rank.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261129)
[![reward](https://make.fun/badge/rubiks-cube-solver-01-run-20261129/cryoras/makefun-rubiks-solver/reward.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261129)

![License: MIT](https://img.shields.io/badge/license-MIT-536d53)

A fast, deterministic Rubik's Cube solver: one program answers 10 scrambled
3x3x3 cubes, each scored by how short its solution is. Built for
[the make.fun "Build the best Rubik's Cube solver" bounty](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129).

## How it works

Two-phase search (Kociemba-style, MIT-licensed core from the bounty kit) with
a fixed, deterministic node budget per cube — no wall-clock cutoffs, so two
runs always write byte-identical solutions. Target: beat the house two-phase
baseline (564,967 on the practice set, 21–22 moves) with solutions averaging
around 18 moves.

## Usage

```sh
MAKEFUN_INPUT_DIR=/input MAKEFUN_OUTPUT_DIR=/output node main.ts
```

Reads `/input/<id>/cube.txt` (54-letter Kociemba facelet string) and writes
`/output/<id>/solution.txt` (space-separated moves, half-turn metric).

## License

MIT. The two-phase core derives from the bounty kit's MIT-licensed baseline;
see [vendor/two-phase/NOTICE](vendor/two-phase/NOTICE) and
[vendor/two-phase/LICENSE](vendor/two-phase/LICENSE) for attribution and its
license.
