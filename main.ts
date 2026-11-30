// Plain JavaScript syntax for Node 22 type stripping.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const INPUT_DIR = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const NODE_BUDGET = 50_000_000;

initTables();
for (const id of readdirSync(INPUT_DIR).sort()) {
  const facelets = readFileSync(join(INPUT_DIR, id, 'cube.txt'), 'utf8').trim();
  const cube = Cube.fromFacelets(facelets);
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);
  const result = solve(cube, { maxLength: 22, nodes: NODE_BUDGET, first: false });
  if (result.moves === null) throw new Error(`no solution found for ${id}`);
  const dir = join(OUTPUT_DIR, id);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'solution.txt'), result.moves.map(moveName).join(' ') + '\n');
}
