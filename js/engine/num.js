// Lecture et écriture des nombres à la française, vérification des réponses.

export function fmt(x, dec = 2) {
  if (!isFinite(x)) return String(x);
  const r = Math.round(x * Math.pow(10, dec)) / Math.pow(10, dec);
  let s = r.toFixed(dec);
  if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, '');
  return s.replace('-', '−').replace('.', ',');
}
// Pour KaTeX : virgule décimale correcte.
export function tex(x, dec = 2) { return fmt(x, dec).replace('−', '-').replace(',', '{,}'); }

// Accepte "3,5", "3.5", "-2", "−2", "1/3", "2,5e-3", "2,5×10^-3", espaces.
export function parseNum(raw) {
  if (raw == null) return NaN;
  let s = String(raw).trim().replace(/\s+/g, '').replace(/−/g, '-').replace(/,/g, '.');
  if (!s) return NaN;
  s = s.replace(/[x×\*]10\^?\(?(-?\d+)\)?/i, 'e$1');
  const frac = s.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/);
  if (frac) return parseFloat(frac[1]) / parseFloat(frac[2]);
  if (!/^-?(\d+\.?\d*|\.\d+)(e-?\d+)?$/i.test(s)) return NaN;
  return parseFloat(s);
}

// "7h31", "7:31", "07 h 31" -> minutes depuis minuit
export function parseTime(raw) {
  const m = String(raw || '').trim().toLowerCase().match(/^(\d{1,2})\s*[h:]\s*(\d{1,2})?\s*(min)?$/);
  if (!m) return NaN;
  const h = +m[1], mi = m[2] ? +m[2] : 0;
  if (h > 23 || mi > 59) return NaN;
  return h * 60 + mi;
}
export function fmtTime(min) {
  const m = Math.round(min); return `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}`;
}

// Vérifie une valeur : tolérance relative (rel) ou absolue (abs).
export function close(val, exact, { rel = 0.01, abs = 0 } = {}) {
  if (!isFinite(val)) return false;
  const tol = Math.max(abs, Math.abs(exact) * rel);
  return Math.abs(val - exact) <= tol + 1e-12;
}
