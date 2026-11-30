// Monde 4 — Les collines : fonctions de plusieurs variables, différentielles, incertitudes.
import { sec, rngFor, fmt, tex, close, parseNum, poly, angTol, deg, cf } from './common.js';
import { sceneText } from '../art.js';
import { genLiars } from '../puzzles/liars.js';
import { genPipes } from '../puzzles/pipes.js';

const V = 'L4v1';
export const GUARDS = ['Ardoise', 'Basalte', 'Calcaire', 'Dolomie'];
const TYPES = { min: 1, max: 2, col: 3 };

export function gen(id, att = {}, prev = {}) {
  const R = (pid) => rngFor(id, V, pid, att);
  const g = {};
  let r = R('4.1');
  { const type = r.pick(['min', 'max', 'col']); let a, b, c;
    do { a = r.int(-3, 3); b = r.int(-3, 3); c = r.int(-3, 3); } while (!a || !c || 4 * a * c - b * b === 0 || (type === 'min' && !(4 * a * c - b * b > 0 && a > 0)) || (type === 'max' && !(4 * a * c - b * b > 0 && a < 0)) || (type === 'col' && !(4 * a * c - b * b < 0)));
    const x0 = r.int(-3, 3), y0 = r.int(-3, 3), d = -(2 * a * x0 + b * y0), e = -(b * x0 + 2 * c * y0), k = r.int(-5, 9);
    const f = (x, y) => a * x * x + b * x * y + c * y * y + d * x + e * y + k;
    const px = (Math.round(prev.M2 || 5) % 3) + 1; let py = r.int(-2, 2), fx, fy;
    do { fx = 2 * a * px + b * py + d; fy = b * px + 2 * c * py + e; if (fx === 0 && fy === 0) py++; } while (fx === 0 && fy === 0);
    g.f = { a, b, c, d, e, k, type, x0, y0, P: [px, py], fP: f(px, py), fx, fy, fc: f(x0, y0), tex: poly([[a, 'x^2'], [b, 'xy'], [c, 'y^2'], [d, 'x'], [e, 'y'], [k, '']]) };
    g.f.ang = deg(Math.atan2(fy, fx)); g.f.dx = 0.1; g.f.dy = -0.2; g.f.df = fx * 0.1 - fy * 0.2; g.f.nat = TYPES[type]; }
  r = R('4.7'); g.pipes = genPipes(r, 5, 4);
  r = R('4.8');
  { let p = 0, q = 0; while (!p) p = r.int(-4, 4); while (!q) q = r.int(-4, 4); let A, B, N;
    do { A = [r.int(-2, 2), r.int(-2, 2)]; B = [r.int(1, 3), r.int(-3, 3)]; const F = ([x, y]) => x * x * y + p * x + q * y; N = F(B) - F(A); } while (N === 0 || Math.abs(N) > 60);
    g.form = { p, q, A, B, N }; }
  r = R('4.9');
  { const k = r.int(1, 6), Q = [r.int(-2, 3), r.int(1, 3)]; g.lap = { k, Q, v: 6 * Q[0] * Q[1] + 2 * k }; }
  r = R('4.10');
  { const rr = r.int(2, 8), h = r.int(5, 20), dr = r.pick([0.05, 0.1]), dh = r.pick([0.1, 0.2]);
    const er = 2 * dr / rr, eh = dh / h; g.unc = { r: rr, h, dr, dh, max: 100 * (er + eh), quad: 100 * Math.sqrt(er * er + eh * eh) }; }
  r = R('4.11'); g.liars = genLiars(r);
  return g;
}
export const keys = (g, prev) => ({ ...prev, N1: g.form.N, N2: g.f.fc });
const sc = (kind, txt) => (g) => sceneText('collines', kind, typeof txt === 'function' ? txt(g) : txt);
const fdef = (g) => `$$f(x, y) = ${g.f.tex}$$`;

export const level4 = {
  n: 4, version: V, title: 'Les collines', gen, keys,
  intro: [['narr', 'Un passage secret mène **dehors**, vers des collines couvertes de brouillard.'], ['sigma', 'L\'altitude dépend de **deux** coordonnées : $f(x, y)$.\nDr B. a écrit : « **suivez la pente** ». Il faut donc des **dérivées partielles**.']],
  puzzles: [
    { id: '4.1', title: 'L\'altitude', notion: 'plusieurs-variables', art: sc('map', (g) => [`P(${g.f.P[0]} ; ${g.f.P[1]})`]),
      story: () => 'La carte des collines donne l\'**altitude** $f(x, y)$ en chaque point.\nVous êtes au point P.',
      postits: (g) => [`$f(x,y) = ${g.f.tex}$`, `$P(${g.f.P[0]} ; ${g.f.P[1]})$`],
      statement: (g) => sec({ data: [fdef(g), `Le point $P(${g.f.P[0]} ; ${g.f.P[1]})$ ; son abscisse vient de votre clé M2.`], find: 'L\'altitude $f(P)$.', form: 'Un entier.' }),
      inputs: [{ key: 'z', label: 'f(P)' }], check: (v, g) => parseNum(v.z) === g.f.fP,
      hints: ['Remplacez $x$ et $y$ par les coordonnées de P.', 'Attention aux signes : $(-2)^2 = 4$.', (g) => `$x = ${g.f.P[0]}$, $y = ${g.f.P[1]}$`],
      success: [['sigma', (g) => `Altitude **${g.f.fP}**. Maintenant : dans quelle direction ça monte ?`]] },
    { id: '4.2', title: 'Les deux pentes', notion: 'plusieurs-variables', art: sc('board', ['∂f/∂x  ?', '∂f/∂y  ?']),
      story: () => 'Une pente vers l\'**est** (selon $x$), une pente vers le **nord** (selon $y$).',
      postits: (g) => [`$f(x,y) = ${g.f.tex}$`, `$P(${g.f.P[0]} ; ${g.f.P[1]})$`],
      statement: (g) => sec({ data: [fdef(g)], find: `1) Les dérivées partielles $\\dfrac{\\partial f}{\\partial x}$ et $\\dfrac{\\partial f}{\\partial y}$. 2) Leurs valeurs au point $P(${g.f.P[0]} ; ${g.f.P[1]})$.`, form: 'Deux entiers.' }),
      inputs: [{ key: 'x', label: '∂f/∂x (P)' }, { key: 'y', label: '∂f/∂y (P)' }],
      check: (v, g) => parseNum(v.x) === g.f.fx && parseNum(v.y) === g.f.fy,
      partial: (v, g) => parseNum(v.x) === g.f.fy && parseNum(v.y) === g.f.fx ? 'Les deux valeurs sont inversées.' : null,
      hints: ['Notion : dérivées partielles (fiche « Plusieurs variables »).', 'Pour $\\partial f/\\partial x$, dérivez en $x$ en traitant $y$ comme une constante.', '$\\dfrac{\\partial}{\\partial x}(bxy) = by$ et $\\dfrac{\\partial}{\\partial y}(bxy) = bx$.'],
      success: [['sigma', 'Les deux pentes sont connues. Elles forment le **gradient**.']] },
    { id: '4.3', title: 'La boussole', notion: 'plusieurs-variables', art: sc('map', ['↑ N']),
      story: () => 'La **plus forte montée** suit le gradient.\nIl faut régler la boussole sur sa direction.',
      postits: (g) => [`$\\nabla f(P) = (${g.f.fx} ; ${g.f.fy})$`, 'Angle avec l\'axe des $x$'],
      statement: (g) => sec({ data: [`Au point P : $\\overrightarrow{\\nabla f}(P) = (${g.f.fx} ; ${g.f.fy})$.`], find: 'L\'angle orienté (en degrés, entre −180 et 180) entre l\'axe des $x$ et le gradient.', form: 'À 1° près.' }),
      inputs: [{ key: 'a', label: 'Angle (°)' }], check: (v, g) => Math.abs(parseNum(v.a)) <= 181 && angTol(parseNum(v.a), g.f.ang, 1),
      partial: (v, g) => angTol(parseNum(v.a), g.f.ang + 180, 1) ? 'C\'est la direction de la plus forte descente.' : null,
      hints: ['Placez le vecteur dans le plan : dans quel quadrant est-il ?', '$\\tan\\theta = \\dfrac{\\partial f/\\partial y}{\\partial f/\\partial x}$, puis corrigez selon le quadrant.', 'Si $\\partial f / \\partial x < 0$, ajoutez ou retranchez 180° au résultat de $\\arctan$.'],
      success: [['sigma', 'Boussole réglée. On fait **un petit pas**.']] },
    { id: '4.4', title: 'Le petit pas', notion: 'differentielle', art: sc('board', (g) => [`dx = ${fmt(g.f.dx)}`, `dy = ${fmt(g.f.dy)}`, 'df ?']),
      story: () => 'Un petit pas déplace légèrement la position.\nDe combien l\'altitude change-t-elle ? La **différentielle** donne une très bonne estimation.',
      postits: (g) => [`$\\nabla f(P) = (${g.f.fx} ; ${g.f.fy})$`, `$dx = ${tex(g.f.dx)}$`, `$dy = ${tex(g.f.dy)}$`],
      statement: (g) => sec({ data: [`Au point P : $\\dfrac{\\partial f}{\\partial x} = ${g.f.fx}$ et $\\dfrac{\\partial f}{\\partial y} = ${g.f.fy}$.`, `Déplacement : $dx = ${tex(g.f.dx)}$ et $dy = ${tex(g.f.dy)}$.`], find: 'La variation approchée $df = \\dfrac{\\partial f}{\\partial x}dx + \\dfrac{\\partial f}{\\partial y}dy$.', form: 'À 0,01 près.' }),
      inputs: [{ key: 'd', label: 'df' }], check: (v, g) => close(parseNum(v.d), g.f.df, { abs: 0.006 }),
      hints: ['Notion : différentielle totale (fiche « Plusieurs variables »).', 'Multipliez chaque dérivée partielle par le déplacement correspondant, puis additionnez.', 'Attention : $dy$ est négatif.'],
      success: [['sigma', 'Bonne estimation. Cherchons maintenant **le point où tout s\'aplatit**.']] },
    { id: '4.5', title: 'Le replat', notion: 'extremums', art: sc('map', ['∇f = 0']),
      story: () => 'Quelque part, les deux pentes sont **nulles** : c\'est un **point critique**.\nDr B. y a laissé une trace.',
      postits: (g) => [`$f(x,y) = ${g.f.tex}$`, '$\\partial f/\\partial x = 0$', '$\\partial f/\\partial y = 0$'],
      statement: (g) => sec({ data: [fdef(g)], find: '1) Écrire le système $\\dfrac{\\partial f}{\\partial x} = 0$, $\\dfrac{\\partial f}{\\partial y} = 0$. 2) Le résoudre : coordonnées $(x_0 ; y_0)$ du point critique.', form: 'Deux entiers.' }),
      inputs: [{ key: 'x', label: 'x₀' }, { key: 'y', label: 'y₀' }],
      check: (v, g) => parseNum(v.x) === g.f.x0 && parseNum(v.y) === g.f.y0,
      hints: ['Notion : points critiques (fiche « Extremums »).', 'Le système est linéaire en $x$ et $y$ : méthode de substitution ou de combinaison.', 'Vérifiez que les deux dérivées s\'annulent bien en votre point.'],
      success: [['sigma', (g) => `Point critique $(${g.f.x0} ; ${g.f.y0})$, altitude **${g.f.fc}**. N2 au carnet.\nMais est-ce un sommet, un creux… ou un col ?`]], carnet: (g) => ({ N2: `N2 = altitude du point critique = ${g.f.fc}` }) },
    { id: '4.6', title: 'Sommet, creux ou col ?', notion: 'extremums', art: sc('board', ['r t − s²  ?', '1 = minimum', '2 = maximum', '3 = col']),
      story: () => 'Un **creux** (minimum), un **sommet** (maximum), ou un **col** (ni l\'un ni l\'autre) ?',
      postits: (g) => [`$f(x,y) = ${g.f.tex}$`, '$r = f_{xx}$, $s = f_{xy}$, $t = f_{yy}$'],
      statement: (g) => sec({ data: [fdef(g), `Point critique $(${g.f.x0} ; ${g.f.y0})$.`], find: '1) Les dérivées secondes $r = f\'\'_{xx}$, $s = f\'\'_{xy}$, $t = f\'\'_{yy}$. 2) La nature du point critique.', form: 'Tapez 1 pour un minimum, 2 pour un maximum, 3 pour un col.' }),
      inputs: [{ key: 'n', label: 'Nature (1, 2 ou 3)' }], check: (v, g) => parseNum(v.n) === g.f.nat,
      hints: ['Notion : critère $rt - s^2$ (fiche « Extremums »).', 'Si $rt - s^2 < 0$ : col. Si $rt - s^2 > 0$ : extremum.', 'Extremum : minimum si $r > 0$, maximum si $r < 0$.'],
      success: [['sigma', 'Exact. Le brouillard se lève sur **un sentier**.']] },
    { id: '4.7', title: 'Le sentier', notion: 'logique', kind: 'pipes', data: 'pipes', art: sc('', []),
      story: () => 'Le sentier est fait de **dalles pivotantes**.\nIl faut relier l\'entrée à la sortie.',
      postits: () => ['Touchez une dalle pour la tourner', 'Relier IN à OUT'],
      statement: () => sec({ ctx: 'Chaque dalle tourne d\'un quart de tour quand on la touche.', find: 'Un chemin continu de IN à OUT.', form: 'Le passage s\'ouvre dès que le chemin est complet.' }),
      check: (v) => v.solved === true,
      hints: ['Commencez par les dalles à côté de IN et de OUT.', 'Un virage relie deux côtés voisins ; une ligne droite deux côtés opposés.', 'Toutes les dalles ne servent pas forcément.'],
      success: [['sigma', 'Le sentier mène à **un col**, où une stèle vous attend.']] },
    { id: '4.8', title: 'La stèle du col', notion: 'formes-exactes', art: sc('parchment', (g) => ['ω = (2xy + p)dx', '    + (x² + q)dy', `de A à B`]),
      story: () => 'La stèle demande le **travail** d\'une forme différentielle entre deux points.\nL\'Approximateur pense qu\'il faut calculer une intégrale le long d\'un chemin tortueux. Pas forcément…',
      postits: (g) => [`$\\omega = (2xy ${g.form.p < 0 ? '-' : '+'} ${Math.abs(g.form.p)})\\,dx + (x^2 ${g.form.q < 0 ? '-' : '+'} ${Math.abs(g.form.q)})\\,dy$`, `$A(${g.form.A[0]} ; ${g.form.A[1]})$`, `$B(${g.form.B[0]} ; ${g.form.B[1]})$`],
      statement: (g) => sec({ data: [`$$\\omega = (2xy ${g.form.p < 0 ? '-' : '+'} ${Math.abs(g.form.p)})\\,dx + (x^2 ${g.form.q < 0 ? '-' : '+'} ${Math.abs(g.form.q)})\\,dy$$`, `Points $A(${g.form.A[0]} ; ${g.form.A[1]})$ et $B(${g.form.B[0]} ; ${g.form.B[1]})$.`], find: '1) Vérifier que $\\omega$ est exacte et trouver un potentiel $F$ tel que $dF = \\omega$. 2) La valeur de $\\int_A^B \\omega = F(B) - F(A)$.', form: 'Un entier.' }),
      inputs: [{ key: 'N', label: 'F(B) − F(A)' }], check: (v, g) => parseNum(v.N) === g.form.N,
      hints: ['Notion : formes différentielles exactes (fiche « Formes exactes »).', 'Exacte si $\\dfrac{\\partial P}{\\partial y} = \\dfrac{\\partial Q}{\\partial x}$ : ici $2x = 2x$.', 'Potentiel : $F(x, y) = x^2 y + px + qy$.'],
      success: [['sigma', (g) => `**${g.form.N}.** Le chemin n'avait aucune importance. N1 au carnet.`]], carnet: (g) => ({ N1: `N1 = travail de A à B = ${g.form.N}` }) },
    { id: '4.9', title: 'La source', notion: 'plusieurs-variables', art: sc('board', (g) => [`g = x³y + ${g.lap.k === 1 ? '' : g.lap.k}y²`, 'Δg ?']),
      story: () => 'Au pied du col, une **source**. Son débit est donné par un **laplacien**.',
      postits: (g) => [`$g(x,y) = x^3 y + ${cf(g.lap.k, 'y^2')}$`, `$Q(${g.lap.Q[0]} ; ${g.lap.Q[1]})$`, '$\\Delta g = g_{xx} + g_{yy}$'],
      statement: (g) => sec({ data: [`$g(x, y) = x^3 y + ${cf(g.lap.k, 'y^2')}$ et le point $Q(${g.lap.Q[0]} ; ${g.lap.Q[1]})$.`], find: 'La valeur du laplacien $\\Delta g = \\dfrac{\\partial^2 g}{\\partial x^2} + \\dfrac{\\partial^2 g}{\\partial y^2}$ au point $Q$.', form: 'Un entier.' }),
      inputs: [{ key: 'v', label: 'Δg(Q)' }], check: (v, g) => parseNum(v.v) === g.lap.v,
      hints: ['Dérivez deux fois par rapport à $x$, puis deux fois par rapport à $y$.', '$g_{xx} = 6xy$ ; $g_{yy} = 2k$.', 'Additionnez, puis remplacez par les coordonnées de Q.'],
      success: [['sigma', 'La source s\'éclaircit. Au fond, **un cylindre de métal**.']] },
    { id: '4.10', title: 'Le cylindre', notion: 'incertitudes', art: sc('board', (g) => [`r = ${g.unc.r} ± ${fmt(g.unc.dr)}`, `h = ${g.unc.h} ± ${fmt(g.unc.dh)}`, 'V = π r² h']),
      story: () => 'Le cylindre a été mesuré… avec une **incertitude**.\nL\'Approximateur affirme que son volume est « exact ». Évaluons l\'erreur.',
      postits: (g) => [`$r = ${g.unc.r} \\pm ${tex(g.unc.dr)}$`, `$h = ${g.unc.h} \\pm ${tex(g.unc.dh)}$`, '$V = \\pi r^2 h$'],
      statement: (g) => sec({ data: [`Rayon $r = ${g.unc.r} \\pm ${tex(g.unc.dr)}$ et hauteur $h = ${g.unc.h} \\pm ${tex(g.unc.dh)}$ (même unité).`, 'Volume $V = \\pi r^2 h$.'], find: '1) L\'incertitude relative maximale $\\dfrac{\\Delta V}{V}$ (somme des contributions). 2) L\'incertitude relative quadratique (racine de la somme des carrés).', form: 'Les deux en %, à 0,01 % près.' }),
      inputs: [{ key: 'a', label: 'Max (%)' }, { key: 'b', label: 'Quadratique (%)' }],
      check: (v, g) => close(parseNum(v.a), g.unc.max, { abs: 0.011 }) && close(parseNum(v.b), g.unc.quad, { abs: 0.011 }),
      partial: (v, g) => close(parseNum(v.a), 100 * (g.unc.dr / g.unc.r + g.unc.dh / g.unc.h), { abs: 0.011 }) ? 'Le rayon est au carré : sa contribution est doublée.' : null,
      hints: ['Notion : propagation des incertitudes (fiche « Incertitudes »).', 'Différentielle logarithmique : $\\dfrac{dV}{V} = 2\\dfrac{dr}{r} + \\dfrac{dh}{h}$.', 'Quadratique : $\\sqrt{\\left(2\\dfrac{\\Delta r}{r}\\right)^2 + \\left(\\dfrac{\\Delta h}{h}\\right)^2}$.'],
      success: [['sigma', 'Le cylindre s\'ouvre : il contient **les badges de quatre gardiennes de pierre**.']] },
    { id: '4.11', title: 'Les gardiennes', notion: 'logique', kind: 'liars', data: 'liars', names: GUARDS, word: 'la complice', art: sc('', []),
      story: () => 'Quatre **gardiennes de pierre** surveillent la tour.\nUne seule ment : **la complice** de l\'Approximateur.',
      postits: () => ['**1 seule** gardienne ment', 'La menteuse = la complice'],
      statement: () => sec({ ctx: '<b>Règle :</b> exactement une gardienne ment ; c\'est la complice.', find: 'Quelle gardienne est la complice ?', form: 'Touchez-la dans la liste.' }),
      check: (v, g) => +v.pick === g.liars.liar,
      hints: ['Supposez qu\'une gardienne ment, puis vérifiez les trois autres phrases.', 'Testez les quatre hypothèses.', 'Une seule hypothèse ne mène à aucune contradiction.'],
      success: [['sigma', 'La complice s\'effrite. **La tour** est ouverte.']] },
  ],
  outro: [['narr', 'Au sommet du col se dresse **une tour en spirale**.\nTout en haut, une lumière clignote : **Dr B. !**'], ['sigma', 'Une hélice, des surfaces, des volumes… On va **intégrer**. Beaucoup.']],
};
