// Énigme des menteurs : 4 robots, un seul ment (c'est le complice). Solution unique garantie.
export const ROBOTS = ['Bolt', 'Pixel', 'Tork', 'Nano'];

function truth(st, acc) {
  switch (st.t) {
    case 'is': return acc === st.x;
    case 'not': return acc !== st.x;
    case 'or': return acc === st.x || acc === st.y;
    case 'nor': return acc !== st.x && acc !== st.y;
  }
}
export function sayText(st, self, names = ROBOTS) {
  const n = (i) => (i === self ? 'moi' : names[i]);
  switch (st.t) {
    case 'is': return st.x === self ? 'C\'est moi le complice.' : `Le complice, c'est ${names[st.x]}.`;
    case 'not': return st.x === self ? 'Je ne suis pas le complice.' : `${names[st.x]} n'est pas le complice.`;
    case 'or': return `Le complice est ${n(st.x)} ou ${n(st.y)}.`;
    case 'nor': return `Ni ${n(st.x)} ni ${n(st.y)} ne sont complices.`;
  }
}
export function solutions(stmts) {
  const sols = [];
  for (let L = 0; L < 4; L++) {
    let ok = true;
    for (let r = 0; r < 4; r++) { const t = truth(stmts[r], L); if ((r === L) === t) { ok = false; break; } }
    if (ok) sols.push(L);
  }
  return sols;
}
export function genLiars(rng) {
  for (let tries = 0; tries < 5000; tries++) {
    const stmts = [];
    for (let r = 0; r < 4; r++) {
      const t = rng.pick(['is', 'not', 'or', 'nor', 'not']);
      let x = rng.int(0, 3), y = rng.int(0, 3);
      while (y === x) y = rng.int(0, 3);
      if (t === 'is' && x === r) x = (x + 1) % 4; // personne ne s'accuse
      stmts.push({ t, x, y });
    }
    const sols = solutions(stmts);
    // Solution unique, et pas uniquement des "je ne suis pas complice".
    const kinds = new Set(stmts.map((s) => s.t));
    if (sols.length === 1 && kinds.size >= 2) return { stmts, liar: sols[0] };
  }
  throw new Error('liars: aucune configuration trouvée');
}
