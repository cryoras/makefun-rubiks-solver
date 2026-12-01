// Cyclic coordinate views and group inversion, ported from the v2 research helpers.
import { Cube, FACES } from './cube.mjs';

export function inverse(cube) {
  const result = new Cube();
  for (let i = 0; i < 8; i++) {
    result.cp[cube.cp[i]] = i;
    result.co[cube.cp[i]] = (3 - cube.co[i]) % 3;
  }
  for (let i = 0; i < 12; i++) {
    result.ep[cube.ep[i]] = i;
    result.eo[cube.ep[i]] = cube.eo[i];
  }
  return result;
}

export const invertMoves = (moves) => moves.slice().reverse().map((m) => 3 * ((m / 3) | 0) + 2 - m % 3);

// Surface geometry: R=x+, U=y+, F=z+. A cyclic rotation sends (x,y,z) to (y,z,x).
const normal = [[0,1,0], [1,0,0], [0,0,1], [0,-1,0], [-1,0,0], [0,0,-1]];
const right = [[1,0,0], [0,0,-1], [1,0,0], [1,0,0], [0,0,1], [-1,0,0]];
const down = [[0,0,1], [0,-1,0], [0,-1,0], [0,0,-1], [0,-1,0], [0,-1,0]];
const rot = (v) => [v[1], v[2], v[0]];
const key = (n, p) => n.join(',') + ';' + p.join(',');
const locations = [];
const indices = new Map();
for (let f = 0; f < 6; f++) for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
  const n = normal[f];
  const p = n.map((value, k) => value + (c - 1) * right[f][k] + (r - 1) * down[f][k]);
  indices.set(key(n, p), locations.length);
  locations.push({ n, p });
}
export const faceMap = [1, 2, 0, 4, 5, 3];
const inverseFaceMap = [2, 0, 1, 5, 3, 4];

// Rotate sticker positions and colour names together, preserving canonical centres.
export function rotate(cube, times = 1) {
  let facelets = cube.toFacelets();
  for (let k = 0; k < times; k++) {
    const out = [];
    for (let i = 0; i < 54; i++) {
      const { n, p } = locations[i];
      out[indices.get(key(rot(n), rot(p)))] = FACES[faceMap[FACES.indexOf(facelets[i])]];
    }
    facelets = out.join('');
  }
  const result = Cube.fromFacelets(facelets);
  if (result === null) throw new Error('rotation produced invalid cube');
  return result;
}

export function unrotateMoves(moves, times) {
  return moves.map((m) => {
    let face = (m / 3) | 0;
    for (let k = 0; k < times; k++) face = inverseFaceMap[face];
    return 3 * face + m % 3;
  });
}

export function view(cube, axis, inverted) {
  const rotated = rotate(cube, axis);
  return inverted ? inverse(rotated) : rotated;
}

export function unview(moves, axis, inverted) {
  return unrotateMoves(inverted ? invertMoves(moves) : moves, axis);
}
