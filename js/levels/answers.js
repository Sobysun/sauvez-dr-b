// Réponses attendues de chaque énigme (mode prof et tests automatiques).
import { fmt, fmtTime } from '../engine/num.js';
const f = (x, d = 4) => fmt(x, d).replace(/(,\d*?)0+$/, '$1').replace(/,$/, '');
export const ANSWERS = {
  '1.1': (g) => ({ a: fmt(g.e1.mant, 6).replace(/(,\d*?)0+$/, '$1').replace(/,$/, ''), n: String(g.e1.exp) }),
  '1.2': (g) => ({ x1: String(g.e2.lo), x2: String(g.e2.hi) }), '1.3': (g) => ({ x: String(g.e3.x), y: String(g.e3.y) }),
  '1.4': (g) => ({ pick: g.e4.liar }), '1.5': (g) => ({ k: f(g.e5.k) }), '1.6': (g) => ({ t: fmtTime(g.e6.T) }),
  '1.7': (g) => ({ ac: f(g.e7.AC, 2) }), '1.8': () => ({ solved: true }), '1.9': (g) => ({ x: f(g.e9.x, 3), V: f(g.e9.V, 1) }),
  '1.10': (g) => ({ y: f(g.e10.Y, 2) }), '1.11': (g) => ({ p: f(g.e11.P, 3) }),
  '2.1': (g) => ({ d: g.det }), '2.2': (g) => ({ a: g.inv[0][0], b: g.inv[0][1], c: g.inv[1][0], d: g.inv[1][1] }),
  '2.3': (g) => ({ a: g.X[0], b: g.X[1], c: g.X[2], d: g.X[3] }), '2.4': () => ({ solved: true }),
  '2.5': (g) => ({ x: g.sys.v[0], y: g.sys.v[1], z: g.sys.v[2] }), '2.6': (g) => ({ x: f(g.rot.q[0]), y: f(g.rot.q[1]) }),
  '2.7': (g) => ({ A: f(g.area.A) }), '2.8': (g) => ({ I: f(g.ipp.I) }), '2.9': (g) => ({ m: f(g.mean.M) }), '2.10': (g) => ({ n: g.bal.W }), '2.11': (g) => ({ D: f(g.code) }),
  '3.1': (g) => ({ a: g.l1, b: g.l2 }), '3.2': (g) => ({ a: f(g.ang, 2) }), '3.3': (g) => ({ v: g.pow.v }), '3.4': (g) => ({ pick: g.liars.liar }),
  '3.5': (g) => ({ y: f(g.ed1.y) }), '3.6': (g) => ({ t: f(g.ed1b.t) }), '3.7': (g) => ({ A: f(g.sin.A) }), '3.8': (g) => ({ z: g.regZero, n: g.regNeg }),
  '3.9': (g) => ({ t: f(g.osc.t) }), '3.10': (g) => ({ u: g.seq.u[5] }), '3.11': (g) => ({ d: g.detA }),
  '4.1': (g) => ({ z: g.f.fP }), '4.2': (g) => ({ x: g.f.fx, y: g.f.fy }), '4.3': (g) => ({ a: f(g.f.ang, 2) }), '4.4': (g) => ({ d: f(g.f.df) }),
  '4.5': (g) => ({ x: g.f.x0, y: g.f.y0 }), '4.6': (g) => ({ n: g.f.nat }), '4.7': () => ({ solved: true }), '4.8': (g) => ({ N: g.form.N }),
  '4.9': (g) => ({ v: g.lap.v }), '4.10': (g) => ({ a: f(g.unc.max), b: f(g.unc.quad) }), '4.11': (g) => ({ pick: g.liars.liar }),
  '5.1': (g) => ({ x: f(g.helix.p[0]), y: f(g.helix.p[1]), z: f(g.helix.p[2]) }), '5.2': (g) => ({ x: g.tan.x, y: g.tan.y }), '5.3': (g) => ({ L: f(g.arc.L) }),
  '5.4': (g) => ({ A: f(g.rose.A) }), '5.5': (g) => ({ I: g.curv.I }), '5.6': (g) => ({ I: f(g.rect.I) }), '5.7': (g) => ({ J: f(g.tri.I) }), '5.8': (g) => ({ y: f(g.cent.y) }),
  '5.9': () => ({ solved: true }), '5.10': (g) => ({ V: f(g.vol.V) }), '5.11': (g) => ({ P: f(g.vol.P) }),
  '6.1': (g) => ({ m: g.z.m, a: f(g.z.arg, 2) }), '6.2': (g) => ({ x: f(g.rot.x), y: f(g.rot.y) }), '6.3': (g) => ({ m: g.roots.m, a: f(g.roots.arg, 2) }),
  '6.4': (g) => ({ x: g.quad.p, y: g.quad.q }), '6.5': () => ({ solved: true }), '6.6': (g) => ({ F: f(g.lap.F) }), '6.7': (g) => ({ y: f(g.ed.y1) }),
  '6.8': (g) => ({ x: f(g.bez.h[0]), y: f(g.bez.h[1]) }), '6.9': (g) => ({ x: g.bez.d[0], y: g.bez.d[1] }), '6.10': (g) => ({ pick: g.liars.liar }), '6.11': (g) => ({ c: g.final.code }),
};
// Lampes : quelles cases toucher (recherche exhaustive, 2^9 combinaisons)
export function lightsSolution({ n, start }) {
  const N = n * n;
  for (let m = 0; m < 1 << N; m++) {
    const st = start.slice();
    for (let i = 0; i < N; i++) if (m >> i & 1) { const r = Math.floor(i / n), c = i % n; [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([a, b]) => { const rr = r + a, cc = c + b; if (rr >= 0 && rr < n && cc >= 0 && cc < n) st[rr * n + cc] ^= 1; }); }
    if (st.every((x) => !x)) return Array.from({ length: N }, (_, i) => m >> i & 1);
  }
  return null;
}
