// Plain JavaScript syntax for Node 22 type stripping.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';
import { view, unview } from './views.mjs';

const INPUT_DIR = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const VIEWS = [[0, false], [0, true], [1, false], [1, true]];

initTables();
for (const id of readdirSync(INPUT_DIR).sort()) {
  const facelets = readFileSync(join(INPUT_DIR, id, 'cube.txt'), 'utf8').trim();
  const cube = Cube.fromFacelets(facelets);
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);
  let best = null;
  let allNull = true;
  for (const [axis, inverted] of VIEWS) {
    const result = solve(view(cube, axis, inverted), {
      maxLength: 20, nodes: 7_999_999, first: false,
    });
    if (result.moves === null) continue;
    allNull = false;
    const moves = unview(result.moves, axis, inverted);
    if (!cube.clone().apply(moves).isSolved()) continue;
    if (best === null || moves.length < best.length) best = moves;
  }
  if (allNull) {
    const result = solve(cube, { maxLength: 22, nodes: 17_999_999, first: true });
    if (result.moves !== null && cube.clone().apply(result.moves).isSolved()) best = result.moves;
  }
  if (best === null) throw new Error(`no valid solution found within node caps for ${id}`);
  const dir = join(OUTPUT_DIR, id);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'solution.txt'), best.map(moveName).join(' ') + '\n');
}
