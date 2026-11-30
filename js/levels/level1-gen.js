// Niveau 1 — générateur des données propres à chaque joueur (fonction pure, versionnée).
// Ne JAMAIS modifier un générateur publié : créer une nouvelle version.
import { Rng, normId } from '../engine/rng.js';
import { genLiars } from '../puzzles/liars.js';
import { genPipes } from '../puzzles/pipes.js';

export const L1_VERSION = 'L1v2';
export const L1_IDS = ['1.1', '1.2', '1.3', '1.4', '1.5', '1.6', '1.7', '1.8', '1.9', '1.10', '1.11'];
const r2 = (x) => Math.round(x * 100) / 100;
const r1 = (x) => Math.round(x * 10) / 10;

// att : numéro d'essai de chaque énigme ({ '1.5': 3, … }). Chaque énigme a son propre tirage,
// et les énigmes suivantes utilisent les résultats exacts des précédentes : tout reste cohérent.
export function genLevel1(id, att = {}) {
  const R = (pid) => new Rng(`${normId(id)}|${L1_VERSION}|${pid}|${att[pid] || 0}`);
  let rng;
  const g = {};

  rng = R('1.1');
  // 1 — Puissances et notation scientifique
  {
    let u, v, w, m0;
    for (;;) {
      u = rng.int(2, 9); v = rng.int(2, 9);
      const N = u * v * v;
      const divs = []; for (let d = 2; d <= 20; d++) if (N % d === 0 && d !== N) divs.push(d);
      if (!divs.length) continue;
      w = rng.pick(divs); m0 = N / w; break;
    }
    const p = rng.int(-5, 6), q = rng.int(-4, 4), r = rng.int(-6, 5);
    let e = p + 2 * q - r, m = m0;
    while (m >= 10) { m /= 10; e++; }
    m = Math.round(m * 1e6) / 1e6;
    g.e1 = { u, v, w, p, q, r, mant: m, exp: e };
  }

  rng = R('1.2');
  // 2 — Trinôme « mal factorisé »
  {
    const a = rng.pick([1, 2, 3, -1, 2]);
    let x1, x2;
    do { x1 = rng.int(-9, 9); x2 = rng.int(-9, 9); } while (x1 === x2 || x1 === 0 || x2 === 0 || x1 === -x2);
    const lo = Math.min(x1, x2), hi = Math.max(x1, x2);
    g.e2 = { a, b: -a * (lo + hi), c: a * lo * hi, lo, hi, wrong: [lo, -hi] };
  }

  rng = R('1.3');
  // 3 — Système 2×2 (rangée x, colonne y du casier)
  {
    const x = rng.int(1, 9), y = rng.int(1, 9);
    let a1, b1, a2, b2;
    do { a1 = rng.int(2, 7); b1 = rng.int(2, 7); a2 = rng.int(2, 7); b2 = rng.int(2, 7); } while (a1 * -b2 - a2 * b1 === 0 || a1 === a2);
    g.e3 = { x, y, a1, b1, c1: a1 * x + b1 * y, a2, b2, c2: a2 * x - b2 * y, locker: 10 * x + y };
  }

  rng = R('1.4');
  // 4 — Menteurs
  g.e4 = genLiars(rng);

  rng = R('1.5');
  // 5 & 6 — Exponentielle : f(t) = a + b e^{-kt}, t en minutes depuis l'enlèvement
  {
    const a = rng.int(10, 30), b = rng.int(40, 90), k = rng.int(15, 50) / 1000;
    const Te = 7 * 60 + rng.int(5, 38);          // heure réelle de l'enlèvement
    const R1 = 7 * 60 + 50, R2 = 8 * 60;          // relevés affichés à l'énigme 5
    const f = (t) => a + b * Math.exp(-k * t);
    const f0 = r2(f(0)), f1 = r2(f(R1 - Te)), f2 = r2(f(R2 - Te));
    // Valeurs exactes déduites des nombres AFFICHÉS (c'est ce que le joueur peut calculer)
    const kx = Math.log((f1 - a) / (f2 - a)) / (R2 - R1);
    g.e5 = { a, f0, f1, f2, R1, R2, k: kx };
    // Énigme 6 : même compteur, mais l'heure du relevé change à chaque essai
    const r6 = R('1.6'); const R6 = r6.pick([7 * 60 + 55, 8 * 60, 8 * 60 + 5, 8 * 60 + 10]);
    const f6 = r2(f(R6 - Te));
    const t6 = Math.log((f0 - a) / (f6 - a)) / kx;
    g.e6 = { R: R6, f: f6, t2: t6, T: R6 - t6 };
    g.K1 = Te;
  }

  rng = R('1.7');
  // 7 — Plan : longueurs BA, BC et angle B ; calcul de AC (Al-Kashi)
  {
    const L1 = rng.int(12, 30), L2 = rng.int(12, 30), th = rng.int(40, 140);
    const AC = Math.sqrt(L1 * L1 + L2 * L2 - 2 * L1 * L2 * Math.cos(th * Math.PI / 180));
    const rot = rng.int(-30, 30);
    g.e7 = { L1, L2, th, AC, rot };
    g.K2 = AC;
  }

  rng = R('1.8');
  // 8 — Circuit
  g.e8 = genPipes(rng, 5, 4);

  rng = R('1.9');
  // 9 — Boîte ouverte dans un rectangle a × b
  {
    const a = Math.round(g.K2), b = a + rng.int(6, 20);
    const x = ((a + b) - Math.sqrt(a * a - a * b + b * b)) / 6;
    const V = x * (a - 2 * x) * (b - 2 * x);
    g.e9 = { a, b, x, V };
    g.K3 = V;
  }

  rng = R('1.10');
  // 10 — Régression linéaire
  {
    const al = rng.int(15, 45) / 10, be = rng.int(5, 20);
    const xs = [2, 4, 6, 8, 10, 12];
    const ys = xs.map((x) => r1(al * x + be + (rng.next() * 3 - 1.5)));
    const n = xs.length, mx = xs.reduce((s, v) => s + v, 0) / n, my = ys.reduce((s, v) => s + v, 0) / n;
    let sxy = 0, sxx = 0; xs.forEach((x, i) => { sxy += (x - mx) * (ys[i] - my); sxx += (x - mx) ** 2; });
    const A = sxy / sxx, B = my - A * mx, X = 20;
    g.e10 = { xs, ys, A, B, X, Y: A * X + B };
  }

  rng = R('1.11');
  // 11 — Probabilités conditionnelles (formule de Bayes)
  {
    const n = [rng.int(4, 9), rng.int(4, 9), rng.int(4, 9)];
    const o = n.map((v) => rng.int(1, v - 1));
    const pr = o.map((v, i) => v / n[i]);
    const P = pr[2] / (pr[0] + pr[1] + pr[2]);
    g.e11 = { n, o, P };
    g.K4 = Math.round(P * 1000);
  }
  return g;
}

// Réponses attendues, utilisées pour le certificat (ordre fixe).
export function answerKey1(g) {
  // Clé des réponses du joueur (pour le certificat)
  return [g.e1.mant, g.e1.exp, g.e2.lo, g.e2.hi, g.e3.x, g.e3.y, g.e4.liar, Math.round(g.e5.k * 1e4),
    g.K1, Math.round(g.K2 * 10), Math.round(g.e9.x * 100), Math.round(g.K3), Math.round(g.e10.Y * 10), g.K4].join('|');
}
