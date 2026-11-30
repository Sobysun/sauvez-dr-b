// Tests mondes 2 à 6 : génération chaînée, valeurs finies, réponses exactes acceptées, unicité des énigmes logiques.
import { genLevel1 } from '../js/levels/level1-gen.js';
import { level2 } from '../js/levels/level2.js';
import { level3 } from '../js/levels/level3.js';
import { level4 } from '../js/levels/level4.js';
import { level5 } from '../js/levels/level5.js';
import { level6 } from '../js/levels/level6.js';
import { solutions } from '../js/puzzles/liars.js';
const f = (x) => String(Math.round(x * 1e6) / 1e6).replace('.', ',');
const A = {
  '2.1': (g) => ({ d: g.det }), '2.2': (g) => ({ a: g.inv[0][0], b: g.inv[0][1], c: g.inv[1][0], d: g.inv[1][1] }),
  '2.3': (g) => ({ a: g.X[0], b: g.X[1], c: g.X[2], d: g.X[3] }), '2.4': () => ({ solved: true }),
  '2.5': (g) => ({ x: g.sys.v[0], y: g.sys.v[1], z: g.sys.v[2] }), '2.6': (g) => ({ x: f(g.rot.q[0]), y: f(g.rot.q[1]) }),
  '2.7': (g) => ({ A: f(g.area.A) }), '2.8': (g) => ({ I: f(g.ipp.I) }), '2.9': (g) => ({ m: f(g.mean.M) }), '2.10': (g) => ({ n: g.bal.W }), '2.11': (g) => ({ D: f(g.code) }),
  '3.1': (g) => ({ a: g.l1, b: g.l2 }), '3.2': (g) => ({ a: f(g.ang) }), '3.3': (g) => ({ v: g.pow.v }), '3.4': (g) => ({ pick: g.liars.liar }),
  '3.5': (g) => ({ y: f(g.ed1.y) }), '3.6': (g) => ({ t: f(g.ed1b.t) }), '3.7': (g) => ({ A: f(g.sin.A) }), '3.8': (g) => ({ z: g.regZero, n: g.regNeg }),
  '3.9': (g) => ({ t: f(g.osc.t) }), '3.10': (g) => ({ u: g.seq.u[5] }), '3.11': (g) => ({ d: g.detA }),
  '4.1': (g) => ({ z: g.f.fP }), '4.2': (g) => ({ x: g.f.fx, y: g.f.fy }), '4.3': (g) => ({ a: f(g.f.ang) }), '4.4': (g) => ({ d: f(g.f.df) }),
  '4.5': (g) => ({ x: g.f.x0, y: g.f.y0 }), '4.6': (g) => ({ n: g.f.nat }), '4.7': () => ({ solved: true }), '4.8': (g) => ({ N: g.form.N }),
  '4.9': (g) => ({ v: g.lap.v }), '4.10': (g) => ({ a: f(g.unc.max), b: f(g.unc.quad) }), '4.11': (g) => ({ pick: g.liars.liar }),
  '5.1': (g) => ({ x: f(g.helix.p[0]), y: f(g.helix.p[1]), z: f(g.helix.p[2]) }), '5.2': (g) => ({ x: g.tan.x, y: g.tan.y }), '5.3': (g) => ({ L: f(g.arc.L) }),
  '5.4': (g) => ({ A: f(g.rose.A) }), '5.5': (g) => ({ I: g.curv.I }), '5.6': (g) => ({ I: f(g.rect.I) }), '5.7': (g) => ({ J: f(g.tri.I) }), '5.8': (g) => ({ y: f(g.cent.y) }),
  '5.9': () => ({ solved: true }), '5.10': (g) => ({ V: f(g.vol.V) }), '5.11': (g) => ({ P: f(g.vol.P) }),
  '6.1': (g) => ({ m: g.z.m, a: f(g.z.arg) }), '6.2': (g) => ({ x: f(g.rot.x), y: f(g.rot.y) }), '6.3': (g) => ({ m: g.roots.m, a: f(g.roots.arg) }),
  '6.4': (g) => ({ x: g.quad.p, y: g.quad.q }), '6.5': () => ({ solved: true }), '6.6': (g) => ({ F: f(g.lap.F) }), '6.7': (g) => ({ y: f(g.ed.y1) }),
  '6.8': (g) => ({ x: f(g.bez.h[0]), y: f(g.bez.h[1]) }), '6.9': (g) => ({ x: g.bez.d[0], y: g.bez.d[1] }), '6.10': (g) => ({ pick: g.liars.liar }), '6.11': (g) => ({ c: g.final.code }),
};
// solveur exhaustif du carré magique : unicité de la complétion
function magicSols({ grid, given, nums, sum }) {
  const cells = grid.map((v, i) => (given[i] ? v : null)); const free = cells.map((v, i) => (v == null ? i : -1)).filter((i) => i >= 0); let n = 0;
  const L = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  const rec = (k, used) => { if (k === free.length) { if (L.every((l) => l.reduce((a, i) => a + cells[i], 0) === sum)) n++; return; } for (const v of nums) if (!used.has(v)) { cells[free[k]] = v; used.add(v); rec(k + 1, used); used.delete(v); } cells[free[k]] = null; };
  rec(0, new Set()); return n;
}
const Ls = [level2, level3, level4, level5, level6]; let bad = 0, n = 0; const errs = [];
const N = +(process.argv[2] || 600);
for (let i = 0; i < N; i++) {
  const id = String(200000 + i * 104729);
  const att = {}; if (i % 3) for (const L of Ls) for (const p of L.puzzles) att[p.id] = (i * 7 + p.id.length) % 32;
  const g1 = genLevel1(id, {}); let prev = { K1: g1.K1, K2: g1.K2, K3: g1.K3, K4: g1.K4 };
  for (const L of Ls) {
    const g = L.gen(id, att, prev);
    if (/NaN|Infinity|null/.test(JSON.stringify(g))) { bad++; errs.push(`${L.n} non fini`); }
    for (const p of L.puzzles) {
      n++;
      if (!A[p.id]) { bad++; errs.push(`pas de réponse ${p.id}`); continue; }
      if (!p.check(A[p.id](g), g)) { bad++; errs.push(`${p.id} refuse ${JSON.stringify(A[p.id](g))}`); }
      if (p.inputs && p.check(Object.fromEntries(p.inputs.map((x) => [x.key, '123456789'])), g)) { bad++; errs.push(`${p.id} accepte n'importe quoi`); }
      if (p.kind === 'liars' && solutions(g[p.data].stmts).length !== 1) { bad++; errs.push(`${p.id} menteurs non unique`); }
      if (p.kind === 'magic' && magicSols(g[p.data]) < 1) { bad++; errs.push(`${p.id} carré insoluble`); }
      try { p.statement(g); p.postits(g); p.art(g); p.story(g); } catch (e) { bad++; errs.push(`${p.id} ${e.message}`); }
    }
    prev = L.keys(g, prev);
  }
}
console.log(`${N} tirages, ${n} énigmes testées, ${bad} échecs`); if (errs.length) console.log([...new Set(errs)].slice(0, 15).join('\n'));
process.exit(bad ? 1 : 0);
