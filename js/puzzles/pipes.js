// Circuit à reconnecter : tuiles à faire pivoter (N=1, E=2, S=4, W=8).
const DIRS = [[0, -1, 1, 4], [1, 0, 2, 8], [0, 1, 4, 1], [-1, 0, 8, 2]]; // dx, dy, bit, bit opposé

export function rot(mask, n = 1) {
  for (let i = 0; i < (n % 4); i++) mask = ((mask << 1) | (mask >> 3)) & 15;
  return mask;
}

export function genPipes(rng, W = 5, H = 4) {
  const r0 = rng.int(0, H - 1), r1 = rng.int(0, H - 1);
  // Chemin aléatoire auto-évitant de (0,r0) à (W-1,r1)
  let path = null;
  for (let t = 0; t < 2000 && !path; t++) {
    const seen = new Set([`0,${r0}`]); const p = [[0, r0]];
    let x = 0, y = r0, steps = 0;
    while (steps++ < 60) {
      if (x === W - 1 && y === r1) { path = p; break; }
      const opts = DIRS.map(([dx, dy]) => [x + dx, y + dy]).filter(([a, b]) => a >= 0 && a < W && b >= 0 && b < H && !seen.has(`${a},${b}`));
      if (!opts.length) break;
      // léger biais vers la droite
      const right = opts.filter(([a]) => a > x);
      [x, y] = rng.next() < 0.45 && right.length ? rng.pick(right) : rng.pick(opts);
      seen.add(`${x},${y}`); p.push([x, y]);
    }
    if (path && path.length < W + 2) path = null;
  }
  const grid = Array.from({ length: H }, () => Array(W).fill(0));
  const onPath = new Set(path.map(([a, b]) => `${a},${b}`));
  path.forEach(([x, y], i) => {
    let m = 0;
    const link = (q) => { if (!q) return; const dx = q[0] - x, dy = q[1] - y; const d = DIRS.find(([a, b]) => a === dx && b === dy); m |= d[2]; };
    link(path[i - 1]); link(path[i + 1]);
    if (i === 0) m |= 8; if (i === path.length - 1) m |= 2;
    grid[y][x] = m;
  });
  const fillers = [5, 3, 7, 5, 3]; // droit, coude, T
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (!onPath.has(`${x},${y}`)) grid[y][x] = rot(rng.pick(fillers), rng.int(0, 3));
  // Mélange
  let tiles;
  do { tiles = grid.map((row) => row.map((m) => rot(m, rng.int(0, 3)))); } while (solved(tiles, r0, r1));
  return { W, H, r0, r1, tiles, solution: grid };
}

export function solved(tiles, r0, r1) {
  const H = tiles.length, W = tiles[0].length;
  if (!(tiles[r0][0] & 8)) return false;
  const seen = new Set(['0,' + r0]); const q = [[0, r0]];
  while (q.length) {
    const [x, y] = q.shift(); const m = tiles[y][x];
    if (x === W - 1 && y === r1 && (m & 2)) return true;
    for (const [dx, dy, b, ob] of DIRS) {
      const a = x + dx, c = y + dy;
      if (!(m & b) || a < 0 || a >= W || c < 0 || c >= H) continue;
      if (!(tiles[c][a] & ob) || seen.has(`${a},${c}`)) continue;
      seen.add(`${a},${c}`); q.push([a, c]);
    }
  }
  return false;
}
