// Vérifie des milliers de tirages du niveau 1 : valeurs raisonnables, réponses exactes acceptées.
import { level1 } from '../js/levels/level1.js';
import { solutions } from '../js/puzzles/liars.js';
import { solved } from '../js/puzzles/pipes.js';
import { fmt, fmtTime } from '../js/engine/num.js';
const N = +(process.argv[2] || 3000); let fails = 0;
const fail = (id, msg) => { if (fails++ < 15) console.log('ÉCHEC', id, msg); };
const answers = {
  '1.1': (g) => ({ a: fmt(g.e1.mant, 6), n: String(g.e1.exp) }),
  '1.2': (g) => ({ x1: String(g.e2.lo), x2: String(g.e2.hi) }),
  '1.3': (g) => ({ x: String(g.e3.x), y: String(g.e3.y) }),
  '1.4': (g) => ({ pick: g.e4.liar }),
  '1.5': (g) => ({ k: fmt(g.e5.k, 4) }),
  '1.6': (g) => ({ t: fmtTime(g.e6.T) }),
  '1.7': (g) => ({ ac: fmt(g.e7.AC, 2) }),
  '1.8': () => ({ solved: true }),
  '1.9': (g) => ({ x: fmt(g.e9.x, 3), V: fmt(g.e9.V, 1) }),
  '1.10': (g) => ({ y: fmt(g.e10.Y, 2) }),
  '1.11': (g) => ({ p: fmt(g.e11.P, 3) }),
};
const keys = new Set();
for (let i = 0; i < N; i++) {
  const id = String(21000000 + i * 7919); const g = level1.gen(id);
  if (!(g.e1.mant >= 1 && g.e1.mant < 10)) fail(id, 'mantisse');
  if (solutions(g.e4.stmts).length !== 1) fail(id, 'menteurs non unique');
  if (!solved(g.e8.solution, g.e8.r0, g.e8.r1) || solved(g.e8.tiles, g.e8.r0, g.e8.r1)) fail(id, 'circuit');
  if (!(g.e6.t2 > 8 && g.e6.t2 < 70) || !(g.K1 >= 425 && g.K1 <= 470)) fail(id, `heure ${g.K1}`);
  if (!(g.e9.x > 0 && g.e9.x < g.e9.a / 2)) fail(id, 'boîte');
  if (!(g.e11.P > 0 && g.e11.P < 1)) fail(id, 'proba');
  for (const p of level1.puzzles) {
    const v = answers[p.id](g); if (!p.check(v, g)) fail(id, `réponse exacte refusée ${p.id} ${JSON.stringify(v)}`);
    // les énoncés et indices se construisent sans erreur
    p.statement(g); p.hints.forEach((h) => (typeof h === 'function' ? h(g) : h));
  }
  // Une réponse grossièrement fausse est refusée
  if (level1.puzzles[4].check({ k: fmt(g.e5.k * 1.1, 4) }, g)) fail(id, 'tolérance k trop large');
  keys.add(level1.answerKey(g));
}
// Essais successifs : valeurs différentes mais cohérentes
import('../js/levels/level1-gen.js').then(({ genLevel1 }) => {
  let bad = 0, diff = 0;
  for (let i = 0; i < 300; i++) {
    const id = String(22000000 + i), att = {};
    for (const pid of ['1.1','1.2','1.3','1.5','1.6','1.7','1.9','1.11']) att[pid] = (i * 7 + pid.length) % 32;
    const g0 = genLevel1(id), g1 = genLevel1(id, att);
    if (JSON.stringify(g0.e1) !== JSON.stringify(g1.e1)) diff++;
    if (g1.e9.a !== Math.round(g1.K2)) bad++;
    if (Math.abs(g1.e6.T - g1.K1) > 1) bad++;
    const g2 = genLevel1(id, { ...att, '1.6': (att['1.6'] + 1) % 32 });
    if (g2.K1 !== g1.K1 || g2.e5.k !== g1.e5.k) bad++; // changer l'essai 6 ne change pas l'énigme 5
  }
  console.log(`Essais : ${diff}/300 jeux différents, ${bad} incohérence(s)`);
  if (bad) process.exitCode = 1;
});
console.log(`${N} tirages, ${fails} échec(s), ${keys.size} jeux de réponses différents`);
if (fails) process.exitCode = 1;
