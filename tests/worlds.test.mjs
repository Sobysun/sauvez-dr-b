// Tests mondes 2 à 6 : génération chaînée, valeurs finies, réponses exactes acceptées, unicité des énigmes logiques.
import { genLevel1 } from '../js/levels/level1-gen.js';
import { level2 } from '../js/levels/level2.js';
import { level3 } from '../js/levels/level3.js';
import { level4 } from '../js/levels/level4.js';
import { level5 } from '../js/levels/level5.js';
import { level6 } from '../js/levels/level6.js';
import { solutions } from '../js/puzzles/liars.js';
import { ANSWERS as A, lightsSolution } from '../js/levels/answers.js';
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
      if (p.kind === 'lights' && !lightsSolution(g[p.data])) { bad++; errs.push(`${p.id} lampes insolubles`); }
      if (p.kind === 'magic' && magicSols(g[p.data]) < 1) { bad++; errs.push(`${p.id} carré insoluble`); }
      try { p.statement(g); p.postits(g); p.art(g); p.story(g); } catch (e) { bad++; errs.push(`${p.id} ${e.message}`); }
    }
    prev = L.keys(g, prev);
  }
}
console.log(`${N} tirages, ${n} énigmes testées, ${bad} échecs`); if (errs.length) console.log([...new Set(errs)].slice(0, 15).join('\n'));
process.exit(bad ? 1 : 0);
