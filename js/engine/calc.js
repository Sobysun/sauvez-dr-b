// Évaluateur sûr pour la calculatrice SIGMA (descente récursive, pas d'eval).
export function evaluate(src, { deg = true, ans = 0 } = {}) {
  const s = String(src).replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/,/g, '.').replace(/π/g, 'pi').replace(/√/g, 'sqrt').replace(/\s+/g, '');
  let i = 0;
  const toRad = (x) => (deg ? x * Math.PI / 180 : x), fromRad = (x) => (deg ? x * 180 / Math.PI : x);
  const F = {
    sqrt: Math.sqrt, ln: Math.log, log: Math.log10, exp: Math.exp, abs: Math.abs,
    sin: (x) => Math.sin(toRad(x)), cos: (x) => Math.cos(toRad(x)), tan: (x) => Math.tan(toRad(x)),
    asin: (x) => fromRad(Math.asin(x)), acos: (x) => fromRad(Math.acos(x)), atan: (x) => fromRad(Math.atan(x)),
  };
  const peek = () => s[i];
  function expr() { let v = term(); while (peek() === '+' || peek() === '-') { const op = s[i++]; const w = term(); v = op === '+' ? v + w : v - w; } return v; }
  function term() { let v = unary(); while (peek() === '*' || peek() === '/') { const op = s[i++]; const w = unary(); v = op === '*' ? v * w : v / w; } return v; }
  function unary() { if (peek() === '-') { i++; return -unary(); } if (peek() === '+') { i++; return unary(); } return power(); }
  function power() { const b = atom(); if (peek() === '^') { i++; return Math.pow(b, unary()); } return b; }
  function atom() {
    const c = peek();
    if (c === '(') { i++; const v = expr(); if (s[i++] !== ')') throw new Error('Parenthèse manquante'); return v; }
    const num = s.slice(i).match(/^(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/i);
    if (num) { i += num[0].length; return parseFloat(num[0]); }
    const id = s.slice(i).match(/^[a-z]+/i);
    if (id) {
      const name = id[0].toLowerCase(); i += id[0].length;
      if (name === 'pi') return Math.PI;
      if (name === 'e') return Math.E;
      if (name === 'ans') return ans;
      if (F[name]) { if (peek() !== '(') throw new Error(`${name}( attendu`); i++; const v = expr(); if (s[i++] !== ')') throw new Error('Parenthèse manquante'); return F[name](v); }
      throw new Error(`Inconnu : ${name}`);
    }
    throw new Error('Expression incomplète');
  }
  if (!s) throw new Error('Rien à calculer');
  const v = expr();
  if (i < s.length) throw new Error(`Caractère inattendu : ${s[i]}`);
  return v;
}
