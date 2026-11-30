// Outils communs aux mondes : énoncés structurés, mise en forme, tirages.
import { Rng, normId } from '../engine/rng.js';
import { fmt, tex, close, parseNum, parseTime } from '../engine/num.js';
export { fmt, tex, close, parseNum, parseTime };

// Énoncé : contexte, données, ce qu'on cherche (étapes « 1) … 2) … »), format de réponse.
export const sec = ({ ctx, data = [], find, form }) => `${ctx ? `<p>${ctx}</p>` : ''}${data.length ? `<p class="lab">Données</p><ul class="dl">${data.map((d) => `<li>${d}</li>`).join('')}</ul>` : ''}<p class="lab">À trouver</p>${/^1\) /.test(find) ? `<ol class="steps">${find.split(/\s*\d\) /).filter(Boolean).map((x) => `<li>${x}</li>`).join('')}</ol>` : `<p>${find}</p>`}${form ? `<p class="fmt">✍️ ${form}</p>` : ''}`;

// Tirage propre à une énigme et à un essai (cohérence : chaque énigme a sa graine).
export const rngFor = (id, version, pid, att = {}) => new Rng(`${normId(id)}|${version}|${pid}|${att[pid] || 0}`);

// Nombres signés pour les formules : « + 3 », « − 3 »
export const sg = (n, first = false) => (first ? (n < 0 ? `-${Math.abs(n)}` : `${n}`) : (n < 0 ? ` - ${Math.abs(n)}` : ` + ${n}`));
// Terme « coef·var » propre : 1x → x, −1x → −x, 0 → rien
export function term(c, v, first = false) {
  if (c === 0) return '';
  const a = Math.abs(c), s = c < 0 ? (first ? '-' : ' - ') : (first ? '' : ' + ');
  return `${s}${a === 1 && v ? '' : a}${v}`;
}
export const poly = (terms) => { let out = '', first = true; for (const [c, v] of terms) { const t = term(c, v, first); if (t) { out += t; first = false; } } return out || '0'; };
export const r2 = (x) => Math.round(x * 100) / 100;
export const deg = (rad) => rad * 180 / Math.PI;
export const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
export const matTex = (M) => `\\begin{pmatrix} ${M.map((r) => r.map((x) => tex(x, 4)).join(' & ')).join(' \\\\ ')} \\end{pmatrix}`;
export const angTol = (v, exact, tol = 1) => { if (!isFinite(v)) return false; let d = Math.abs(((v - exact) % 360 + 540) % 360 - 180); return d <= tol; };
// Coefficient devant une variable : 1·t → t, 0,5·t → 0,5t
export const cf = (c, v) => (c === 1 ? v : c === -1 ? `-${v}` : `${tex(c)}${v}`);
