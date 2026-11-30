// Monde 3 — Le couloir des horloges : valeurs propres, diagonalisation, équations différentielles.
import { sec, rngFor, fmt, tex, close, parseNum, matTex, angTol, deg, cf } from './common.js';
import { sceneText } from '../art.js';
import { genLiars } from '../puzzles/liars.js';

const V = 'L3v1';
const mul = (A, B) => A.map((r, i) => B[0].map((_, j) => r.reduce((s, _, k) => s + A[i][k] * B[k][j], 0)));
export const CLOCKS = ['Tic', 'Tac', 'Bip', 'Dong'];

export function gen(id, att = {}, prev = {}) {
  const R = (pid) => rngFor(id, V, pid, att);
  const g = {};
  let r = R('3.1');
  { const [u, v, h] = r.pick([[3, 4, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13]]);
    const d = (Math.round(prev.L2 || 6) % 5) + 1, a = d + u, b = r.pick([1, -1]) * v / 2;
    g.A = [[a, b], [b, d]]; g.l1 = d + (u - h) / 2; g.l2 = d + (u + h) / 2;
    let ang = deg(Math.atan2(g.l2 - a, b)); if (ang < 0) ang += 180; if (ang >= 180) ang -= 180; g.ang = ang; }
  r = R('3.3');
  { const n = r.pick([3, 4, 5]); let P = [[1, 0], [0, 1]]; for (let i = 0; i < n; i++) P = mul(P, g.A); g.pow = { n, v: P[0][0] }; }
  r = R('3.4'); g.liars = genLiars(r);
  r = R('3.5');
  { const a = r.pick([0.2, 0.25, 0.4, 0.5, 0.8]), y0 = r.int(10, 50), t = r.int(2, 6); g.ed1 = { a, y0, t, y: y0 * Math.exp(-a * t) }; }
  r = R('3.6');
  { const a = r.pick([0.2, 0.5, 1, 2]), b = r.int(2, 12), q = r.pick([0.5, 0.6, 0.75, 0.8, 0.9]); g.ed1b = { a, b, c: q * b / a, t: -Math.log(1 - q) / a }; }
  r = R('3.7');
  { const a = r.int(1, 5), w = r.int(1, 6); g.sin = { a, w, A: 1 / Math.sqrt(a * a + w * w) }; }
  r = R('3.8');
  { const types = r.shuffle(['pos', 'zero', 'neg']); g.reg = types.map((t) => { if (t === 'zero') { const m = r.int(1, 5); return { t, p: 2 * m, q: m * m }; } if (t === 'pos') { const x1 = r.int(1, 4), x2 = x1 + r.int(1, 3); return { t, p: x1 + x2, q: x1 * x2 }; } const m = r.int(1, 3), w = r.int(1, 4); return { t, p: 2 * m, q: m * m + w * w }; });
    g.regNeg = g.reg.findIndex((e) => e.t === 'neg') + 1; g.regZero = g.reg.findIndex((e) => e.t === 'zero') + 1; }
  r = R('3.9');
  { const al = r.pick([0.2, 0.5, 1]), be = r.pick([1, 2, 3]), y0 = r.int(1, 5), v0 = r.int(-3, 3);
    const A = y0, B = (v0 + al * y0) / be; const phi = Math.atan2(B, A); let x = phi + Math.PI / 2; while (x <= 1e-9) x += Math.PI; while (x - Math.PI > 1e-9) x -= Math.PI;
    g.osc = { al, be, y0, v0, A, B, t: x / be }; }
  r = R('3.10');
  { const kind = r.pick(['ari', 'geo', 'rec']); let u = [];
    if (kind === 'ari') { const a = r.int(2, 20), d = r.int(3, 12); u = [0, 1, 2, 3, 4, 5].map((n) => a + d * n); }
    else if (kind === 'geo') { const a = r.int(1, 5), q = r.int(2, 3); u = [0, 1, 2, 3, 4, 5].map((n) => a * q ** n); }
    else { const c = r.int(1, 4); u = [r.int(1, 4)]; for (let i = 0; i < 5; i++) u.push(2 * u[i] + c); }
    g.seq = { kind, u }; }
  g.detA = g.l1 * g.l2;
  return g;
}
export const keys = (g, prev) => ({ ...prev, M1: g.osc.t, M2: g.l2 });
const sc = (kind, txt) => (g) => sceneText('horloges', kind, typeof txt === 'function' ? txt(g) : txt);
const eq2 = (p, q) => `y'' + ${cf(p, "y'")} + ${cf(q, 'y')} = 0`;

export const level3 = {
  n: 3, version: V, title: 'Le couloir des horloges', gen, keys,
  intro: [['narr', 'Étage −3. Un couloir rempli d\'**horloges**. Aucune ne donne la même heure.'], ['sigma', 'Elles **oscillent**, elles **amortissent**… Bienvenue chez les **équations différentielles**.\nEt certaines horloges sont **complices** de l\'Approximateur.']],
  puzzles: [
    { id: '3.1', title: 'La matrice de l\'horloge', notion: 'valeurs-propres', art: sc('board', (g) => ['A =', `( ${g.A[0][0]}  ${g.A[0][1]} )`, `( ${g.A[1][0]}  ${g.A[1][1]} )`, 'λ ?']),
      story: () => 'Une matrice **symétrique** est gravée sur la première horloge.\nSes deux **valeurs propres** forment le code.',
      postits: (g) => [`$A = ${matTex(g.A)}$`, '$\\det(A - \\lambda I) = 0$'],
      statement: (g) => sec({ data: [`$$A = ${matTex(g.A)}$$`], find: '1) Le polynôme caractéristique $\\det(A - \\lambda I)$. 2) Les deux valeurs propres $\\lambda_1 < \\lambda_2$.', form: 'Donnez $\\lambda_1$ puis $\\lambda_2$ (des entiers).' }),
      inputs: [{ key: 'a', label: 'λ₁ (petite)' }, { key: 'b', label: 'λ₂ (grande)' }],
      check: (v, g) => parseNum(v.a) === g.l1 && parseNum(v.b) === g.l2,
      partial: (v, g) => parseNum(v.a) === g.l2 && parseNum(v.b) === g.l1 ? 'Les bonnes valeurs, dans le mauvais ordre.' : null,
      hints: ['Notion : valeurs propres (fiche « Valeurs propres »).', '$\\det(A - \\lambda I) = (a - \\lambda)(d - \\lambda) - b^2$.', (g) => `$\\lambda^2 - ${g.A[0][0] + g.A[1][1]}\\lambda + ${g.A[0][0] * g.A[1][1] - g.A[0][1] ** 2} = 0$`],
      success: [['sigma', '**Code accepté.** L\'horloge pivote : derrière, **un miroir**.']] },
    { id: '3.2', title: 'Le miroir', notion: 'valeurs-propres', art: sc('mirror', ['angle ?']),
      story: () => 'Pour ouvrir la salle des miroirs, il faut orienter le faisceau selon **un vecteur propre**.',
      postits: (g) => [`$A = ${matTex(g.A)}$`, `$\\lambda_2 = ${g.l2}$`, 'But : angle avec l\'horizontale'],
      statement: (g) => sec({ data: [`$A = ${matTex(g.A)}$, de plus grande valeur propre $\\lambda_2 = ${g.l2}$.`], find: '1) Un vecteur propre $\\vec u$ associé à $\\lambda_2$. 2) L\'angle (en degrés, entre 0 et 180) que fait la direction de $\\vec u$ avec l\'axe horizontal.', form: 'Donnez l\'angle à 1° près.' }),
      inputs: [{ key: 'a', label: 'Angle (°)' }], check: (v, g) => Math.abs(parseNum(v.a)) <= 361 && (angTol(parseNum(v.a), g.ang, 1) || angTol(parseNum(v.a), g.ang + 180, 1)),
      hints: ['Notion : vecteurs propres (fiche « Valeurs propres »).', 'Résolvez $(A - \\lambda_2 I)\\vec u = \\vec 0$ : la première ligne donne $(a - \\lambda_2)x + by = 0$.', 'Un vecteur propre est $\\vec u = (b ; \\lambda_2 - a)$. Angle : $\\arctan$ de la pente.'],
      success: [['sigma', 'Le faisceau frappe la cible. **La salle des miroirs s\'ouvre.**']] },
    { id: '3.3', title: 'Le coffret', notion: 'diagonalisation', art: sc('safe', (g) => [`A^${g.pow.n} ?`]),
      story: () => 'Un coffret demande un nombre **énorme**.\nL\'Approximateur parie que vous allez multiplier les matrices à la main… et vous tromper.',
      postits: (g) => [`$A = ${matTex(g.A)}$`, `$\\lambda_1 = ${g.l1}$, $\\lambda_2 = ${g.l2}$`, `But : coefficient (1,1) de $A^{${g.pow.n}}$`],
      statement: (g) => sec({ data: [`$A = ${matTex(g.A)}$, de valeurs propres $${g.l1}$ et $${g.l2}$.`], find: `Le coefficient en haut à gauche de $A^{${g.pow.n}}$.`, form: 'Un entier. La diagonalisation $A = PDP^{-1}$ évite les longs calculs.' }),
      inputs: [{ key: 'v', label: `Coefficient` }], check: (v, g) => parseNum(v.v) === g.pow.v,
      hints: ['Notion : diagonalisation et puissances (fiche « Diagonalisation »).', '$A^n = P D^n P^{-1}$ avec $D = \\mathrm{diag}(\\lambda_1, \\lambda_2)$.', 'Vous pouvez aussi calculer $A^2$, puis $A^4 = (A^2)^2$, etc.'],
      success: [['sigma', (g) => `**${g.pow.v}.** Exact. Le coffret contient la liste des horloges suspectes.`]] },
    { id: '3.4', title: 'Les horloges parlantes', notion: 'logique', kind: 'liars', data: 'liars', names: CLOCKS, word: 'la complice', art: (g) => sceneText('horloges', '', []),
      story: () => 'Quatre **horloges parlantes**. Une seule est **complice** de l\'Approximateur… et c\'est **la seule qui ment**.',
      postits: () => ['**1 seule** horloge ment', 'La menteuse = la complice'],
      statement: () => sec({ ctx: '<b>Règle :</b> exactement une horloge ment (sa phrase est fausse) ; c\'est la complice.', find: 'Quelle horloge est la complice ?', form: 'Touchez-la dans la liste.' }),
      check: (v, g) => +v.pick === g.liars.liar,
      hints: ['Supposez qu\'une horloge ment, puis vérifiez que les trois autres disent vrai.', 'Testez les quatre hypothèses une par une.', 'Une seule hypothèse ne mène à aucune contradiction.'],
      success: [['sigma', 'La complice s\'arrête net. Les autres reprennent leur tic-tac.']] },
    { id: '3.5', title: 'L\'aiguille qui ralentit', notion: 'ed1', art: sc('screen', (g) => ["y' + " + fmt(g.ed1.a) + 'y = 0', `y(0) = ${g.ed1.y0}`, `y(${g.ed1.t}) ?`]),
      story: () => 'L\'aiguille d\'une horloge **ralentit** : sa vitesse suit une équation différentielle.',
      postits: (g) => [`$y' + ${tex(g.ed1.a)}y = 0$`, `$y(0) = ${g.ed1.y0}$`, `But : $y(${g.ed1.t})$`],
      statement: (g) => sec({ data: [`$y' + ${tex(g.ed1.a)}\\,y = 0$ avec $y(0) = ${g.ed1.y0}$.`], find: `1) La solution $y(t)$. 2) La valeur $y(${g.ed1.t})$.`, form: 'À 1 % près.' }),
      inputs: [{ key: 'y', label: `y(${'t'})` }], check: (v, g) => close(parseNum(v.y), g.ed1.y, { rel: 0.01 }),
      hints: ['Notion : équation $y\' + ay = 0$ (fiche « Équations différentielles d\'ordre 1 »).', 'Solution : $y(t) = y(0)\\,e^{-at}$.', (g) => `$y(${g.ed1.t}) = ${g.ed1.y0}\\,e^{-${tex(g.ed1.a)} \\times ${g.ed1.t}}$`],
      success: [['sigma', 'Exact. L\'aiguille s\'arrête… et une deuxième horloge s\'emballe.']] },
    { id: '3.6', title: 'L\'horloge qui monte', notion: 'ed1', art: sc('screen', (g) => [`y' + ${g.ed1b.a === 1 ? '' : fmt(g.ed1b.a)}y = ${g.ed1b.b}`, 'y(0) = 0', `y = ${fmt(g.ed1b.c, 2)} ?`]),
      story: () => 'Cette horloge **se remplit** et tend vers une valeur limite.\nQuand atteindra-t-elle le seuil ?',
      postits: (g) => [`$y' + ${cf(g.ed1b.a, 'y')} = ${g.ed1b.b}$`, '$y(0) = 0$', `Seuil : $${tex(g.ed1b.c, 2)}$`],
      statement: (g) => sec({ data: [`$y' + ${cf(g.ed1b.a, 'y')} = ${g.ed1b.b}$ avec $y(0) = 0$.`], find: `1) La solution $y(t)$. 2) L\'instant $t$ où $y(t) = ${tex(g.ed1b.c, 2)}$.`, form: 'Donnez $t$ à 1 % près.' }),
      inputs: [{ key: 't', label: 't' }], check: (v, g) => close(parseNum(v.t), g.ed1b.t, { rel: 0.01 }),
      hints: ['Notion : second membre constant (fiche « Équations différentielles d\'ordre 1 »).', '$y(t) = \\dfrac{b}{a}\\left(1 - e^{-at}\\right)$ : solution particulière constante + solution homogène.', 'Isolez l\'exponentielle, puis passez au logarithme.'],
      success: [['sigma', 'Bien vu. **Le traceur de courbes** de SIGMA aurait confirmé.']] },
    { id: '3.7', title: 'Le balancier', notion: 'ed1', art: sc('screen', (g) => [`y' + ${g.sin.a === 1 ? '' : g.sin.a}y = cos(${g.sin.w === 1 ? '' : g.sin.w}t)`, 'amplitude ?']),
      story: () => 'Un balancier est **forcé** par une impulsion périodique.\nAu bout d\'un moment, il oscille avec une **amplitude fixe**.',
      postits: (g) => [`$y' + ${cf(g.sin.a, 'y')} = \\cos(${cf(g.sin.w, 't')})$`, 'But : amplitude du régime établi'],
      statement: (g) => sec({ data: [`$y' + ${cf(g.sin.a, 'y')} = \\cos(${cf(g.sin.w, 't')})$.`], find: '1) Une solution particulière de la forme $y_p = \\alpha\\cos(\\omega t) + \\beta\\sin(\\omega t)$. 2) Son amplitude $\\sqrt{\\alpha^2 + \\beta^2}$.', form: 'À 1 % près.' }),
      inputs: [{ key: 'A', label: 'Amplitude' }], check: (v, g) => close(parseNum(v.A), g.sin.A, { rel: 0.01 }),
      hints: ['Notion : second membre sinusoïdal (fiche « Équations différentielles d\'ordre 1 »).', 'Remplacez $y_p$ dans l\'équation et identifiez les coefficients de $\\cos$ et de $\\sin$.', '$\\alpha = \\dfrac{a}{a^2 + \\omega^2}$, $\\beta = \\dfrac{\\omega}{a^2 + \\omega^2}$.'],
      success: [['sigma', 'Le balancier se calme. Reste **le pendule central**.']] },
    { id: '3.8', title: 'Les trois pendules', notion: 'ed2', art: sc('board', (g) => g.reg.map((e, i) => `(E${i + 1}) ${eq2(e.p, e.q)}`)),
      story: () => 'Trois pendules, trois **comportements** : l\'un retombe sans osciller, l\'autre juste à la limite, le dernier **oscille**.',
      postits: (g) => g.reg.map((e, i) => `$(E_${i + 1})\\ ${eq2(e.p, e.q)}$`),
      statement: (g) => sec({ data: g.reg.map((e, i) => `$(E_${i + 1}) : ${eq2(e.p, e.q)}$`), find: '1) Le numéro de l\'équation dont l\'équation caractéristique a une <b>racine double</b>. 2) Le numéro de celle qui n\'a <b>pas de racine réelle</b> (régime pseudo-périodique).', form: 'Deux numéros entre 1 et 3.' }),
      inputs: [{ key: 'z', label: 'Racine double' }, { key: 'n', label: 'Pas de racine réelle' }],
      check: (v, g) => parseNum(v.z) === g.regZero && parseNum(v.n) === g.regNeg,
      hints: ['Notion : équation caractéristique (fiche « Équations différentielles d\'ordre 2 »).', 'Pour $y\'\' + py\' + qy = 0$ : $r^2 + pr + q = 0$, $\\Delta = p^2 - 4q$.', '$\\Delta = 0$ : racine double ; $\\Delta < 0$ : pas de racine réelle.'],
      success: [['sigma', 'Le pendule central se libère. **À vous de l\'arrêter.**']] },
    { id: '3.9', title: 'Le pendule central', notion: 'ed2', art: sc('screen', (g) => [`y(0) = ${g.osc.y0}, y'(0) = ${g.osc.v0}`, '1er passage', 'par 0 ?']),
      story: () => 'Le pendule central suit une oscillation **amortie**.\nIl faut trouver **le premier instant** où il passe par la position d\'équilibre.',
      postits: (g) => [`$y = e^{${cf(-g.osc.al, 't')}}(A\\cos ${cf(g.osc.be, 't')} + B\\sin ${cf(g.osc.be, 't')})$`, `$y(0) = ${g.osc.y0}$`, `$y'(0) = ${g.osc.v0}$`],
      statement: (g) => sec({ data: [`$y(t) = e^{${cf(-g.osc.al, 't')}}\\left(A\\cos(${cf(g.osc.be, 't')}) + B\\sin(${cf(g.osc.be, 't')})\\right)$`, `Conditions initiales : $y(0) = ${g.osc.y0}$ et $y'(0) = ${g.osc.v0}$.`], find: '1) Les constantes $A$ et $B$. 2) Le premier instant $t > 0$ où $y(t) = 0$.', form: 'Donnez $t$ à 1 % près (angles en radians).' }),
      inputs: [{ key: 't', label: 't' }], check: (v, g) => close(parseNum(v.t), g.osc.t, { rel: 0.01 }),
      hints: ['Notion : conditions initiales (fiche « Équations différentielles d\'ordre 2 »).', '$y(0) = A$ ; $y\'(0) = -\\alpha A + \\beta B$.', '$y(t) = 0 \\iff A\\cos(\\beta t) + B\\sin(\\beta t) = 0 \\iff \\tan(\\beta t) = -A/B$. Prenez la plus petite solution positive.'],
      success: [['sigma', (g) => `**t ≈ ${fmt(g.osc.t, 3)}.** Le pendule s'immobilise. M1 au carnet.`]], carnet: (g) => ({ M1: `M1 = premier passage par 0 ≈ ${fmt(g.osc.t, 3)}`, M2: `M2 = plus grande valeur propre = ${g.l2}` }) },
    { id: '3.10', title: 'Le digicode Ω', notion: 'suites', art: sc('screen', (g) => ['CODE Ω :', g.seq.u.slice(0, 5).join('  ') + '  ?']),
      story: () => 'La porte Ω affiche une **suite de nombres**. Il manque le suivant.',
      postits: (g) => [g.seq.u.slice(0, 5).join(' ; ') + ' ; ?'],
      statement: (g) => sec({ data: [`$${g.seq.u.slice(0, 5).join(' ;\\ ')} ;\\ \\ldots$`, 'La suite suit une règle simple (arithmétique, géométrique, ou chaque terme calculé à partir du précédent).'], find: 'Le terme suivant.', form: 'Un entier.' }),
      inputs: [{ key: 'u', label: 'Terme suivant' }], check: (v, g) => parseNum(v.u) === g.seq.u[5],
      hints: ['Notion : suites (fiche « Suites »).', 'Regardez les différences entre termes consécutifs, puis les quotients.', 'Si ni l\'un ni l\'autre n\'est constant, essayez $u_{n+1} = 2u_n + c$.'],
      success: [['sigma', 'La porte Ω s\'entrouvre… il reste un verrou.']] },
    { id: '3.11', title: 'La porte Ω', notion: 'valeurs-propres', art: sc('board', ['det A = ?', 'λ₁ × λ₂']),
      story: () => 'Dernier verrou : le **déterminant** de la matrice de la première horloge.\nIndice de SIGMA : pas besoin de le recalculer.',
      postits: (g) => [`$\\lambda_1 = ${g.l1}$, $\\lambda_2 = ${g.l2}$`],
      statement: (g) => sec({ data: [`La matrice $A$ de l\'énigme 1 a pour valeurs propres $${g.l1}$ et $${g.l2}$.`], find: 'Le déterminant de $A$, <b>sans le recalculer</b> à partir des coefficients.', form: 'Un entier.' }),
      inputs: [{ key: 'd', label: 'det A' }], check: (v, g) => parseNum(v.d) === g.detA,
      hints: ['Le déterminant est le produit des valeurs propres.', '$\\det A = \\lambda_1 \\lambda_2$', 'Vérification : $ad - b^2$ donne le même résultat.'],
      success: [['sigma', '**La porte Ω s\'ouvre.**']] },
  ],
  outro: [['narr', 'Derrière la porte Ω : une salle **vide**.\nSur le sol, une note de Dr B. : « Ils m\'ont déplacé dans **les collines**. Suivez **la pente**. »'], ['sigma', 'Une fonction de **deux variables**. Votre journée s\'améliore.']],
};
