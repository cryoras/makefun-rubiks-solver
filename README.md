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
a fixed four-view portfolio: axis 0 forward/inverse, then axis 1 forward/inverse.
Each view searches up to 20 moves with a 7,999,999-node budget. Solutions are
mapped back, replay-verified, and compared by length; ties keep the earlier view.
Only when all four searches return null, an original-view search uses up to
22 moves and 17,999,999 nodes, stopping at its first solution. A missing or
invalid final answer fails explicitly. All stopping and selection are deterministic.

The core counts the terminating entry before checking its cap, so the portfolio
plus fallback visits at most 50,000,000 counted search entries per cube
(49,999,995 reported). This finite cap does not guarantee coverage of every cube.
The MIT core and cube model are unchanged from v1.

## Local v2 verification

The official practice scorer gives **715,552 / 1,000,000** (v1: 670,078),
with all ten solutions independently checked. Lengths in input order:
`16, 19, 18, 20, 17, 19, 20, 19, 20, 17` (mean 18.5).
Two fresh runs on each runtime produced byte-identical solution files:
Node 24.22.1 took 17.424 s and 17.006 s; Node 22.21.0 took 17.165 s and
17.399 s. All runs were pinned to CPU 0; timings are local measurements.
The fallback was unused on practice and on ten fresh 16–18-move scrambles,
all independently checker-verified. Rotation/inversion/mapping verification
passed 13,300 checks on 100 random cubes; ten entry-policy tests passed.
The real core's fallback-budget search was also independently replay-checked.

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
