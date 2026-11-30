// Monde 5 — La tour en spirale : courbes paramétrées, polaires, intégrales curvilignes et multiples.
import { sec, rngFor, fmt, tex, close, parseNum } from './common.js';
import { sceneText } from '../art.js';

const V = 'L5v1';
const ANG = [[Math.PI / 6, '\\dfrac{\\pi}{6}'], [Math.PI / 4, '\\dfrac{\\pi}{4}'], [Math.PI / 3, '\\dfrac{\\pi}{3}'], [Math.PI / 2, '\\dfrac{\\pi}{2}'], [2 * Math.PI / 3, '\\dfrac{2\\pi}{3}']];

export function gen(id, att = {}, prev = {}) {
  const R = (pid) => rngFor(id, V, pid, att);
  const g = {};
  let r = R('5.1');
  { const Rr = (Math.abs(Math.round(prev.N1 || 7)) % 4) + 2, h = r.int(1, 3), [t, tt] = r.pick(ANG);
    g.helix = { R: Rr, h, t, tt, p: [Rr * Math.cos(t), Rr * Math.sin(t), h * t] }; }
  r = R('5.2'); { const c = r.int(1, 4); g.tan = { c, x: c * c, y: -2 * c ** 3 }; }
  r = R('5.3'); { const T = r.pick([1, 2, 3, 0.5, 1.5]); g.arc = { T, L: (2 / 3) * ((1 + T * T) ** 1.5 - 1) }; }
  r = R('5.4'); { const a = r.int(2, 6), k = r.pick([2, 3, 4, 5]); g.rose = { a, k, A: Math.PI * a * a / (4 * k) }; }
  r = R('5.5'); { const a = r.int(1, 4), b = r.int(1, 5); g.curv = { a, b, I: a * a * b }; }
  r = R('5.6'); { const a = r.int(1, 4), b = r.int(1, 3); g.rect = { a, b, I: a * a * b / 2 + a * b ** 3 / 3 }; }
  r = R('5.7'); { const a = r.int(1, 4); g.tri = { a, I: a ** 4 / 8 }; }
  r = R('5.8'); { const Rr = r.int(1, 4), H = r.int(1, 5); const A1 = 2 * Rr * H, A2 = Math.PI * Rr * Rr / 2; g.cent = { R: Rr, H, y: (A1 * (-H / 2) + A2 * (4 * Rr / (3 * Math.PI))) / (A1 + A2) }; }
  r = R('5.9');
  { const base = [[2, 7, 6], [9, 5, 1], [4, 3, 8]]; let m = base.map((x) => x.slice());
    const t = r.int(0, 7); if (t & 1) m = m.map((row) => row.reverse()); if (t & 2) m = m.reverse(); if (t & 4) m = m[0].map((_, i) => m.map((row) => row[i]));
    const k = r.int(1, 9); const grid = m.flat().map((v) => 2 * v + k); const given = Array(9).fill(false);
    const others = r.shuffle([0, 1, 2, 3, 5, 6, 7, 8]); given[others[0]] = given[others[1]] = given[others[2]] = true;
    const all = Array.from({ length: 9 }, (_, i) => 2 * (i + 1) + k);
    g.magic = { grid, given, nums: all.filter((v) => !grid.some((gv, j) => given[j] && gv === v)), sum: 3 * (10 + k) }; }
  r = R('5.10'); { const Rr = r.int(1, 4), H = r.int(2, 6); g.vol = { R: Rr, H, V: 2 * Math.PI * Rr * Rr * H / 3, P: Math.PI * Rr ** 4 * H / 2 }; }
  return g;
}
export const keys = (g, prev) => ({ ...prev, P1: g.vol.P });
const sc = (kind, txt) => (g) => sceneText('tour', kind, typeof txt === 'function' ? txt(g) : txt);

export const level5 = {
  n: 5, version: V, title: 'La tour en spirale', gen, keys,
  intro: [['narr', 'La tour s\'enroule autour d\'un axe : **un escalier en hélice**.'], ['sigma', 'Courbes **paramétrées**, coordonnées **polaires**, intégrales **doubles et triples**.\nSur les murs, l\'Approximateur a écrit « π = 3 » partout. **Ignorez.**']],
  puzzles: [
    { id: '5.1', title: 'L\'escalier', notion: 'courbes', art: sc('board', ['x = R cos t', 'y = R sin t', 'z = h t']),
      story: () => 'L\'escalier est une **hélice**. Dr B. a laissé une marque sur une marche.',
      postits: (g) => [`$R = ${g.helix.R}$, $h = ${g.helix.h}$`, `$t = ${g.helix.tt}$`],
      statement: (g) => sec({ data: [`Hélice : $x = R\\cos t$, $y = R\\sin t$, $z = h\\,t$ avec $R = ${g.helix.R}$ (vient de votre clé N1) et $h = ${g.helix.h}$.`], find: `Les coordonnées du point de paramètre $t = ${g.helix.tt}$.`, form: 'Donnez $x$, $y$, $z$ à 0,01 près (radians !).' }),
      inputs: [{ key: 'x', label: 'x' }, { key: 'y', label: 'y' }, { key: 'z', label: 'z' }],
      check: (v, g) => [0, 1, 2].every((i) => close(parseNum(v['xyz'[i]]), g.helix.p[i], { abs: 0.011 })),
      partial: (v, g) => close(parseNum(v.z), g.helix.h * 3 * g.helix.t / Math.PI, { abs: 0.011 }) && g.helix.h ? 'π = 3 ? C\'est exactement ce que veut l\'Approximateur.' : null,
      hints: ['Notion : courbes paramétrées (fiche « Courbes »).', 'Calculatrice en **radians**.', '$z = h \\times t$ : n\'arrondissez pas $\\pi$ à 3 !'],
      success: [['sigma', 'Marche trouvée. Elle mène à **un palier** courbe.']] },
    { id: '5.2', title: 'Le palier', notion: 'courbes', art: sc('board', (g) => ['x = t²', `y = t³ − ${3 * g.tan.c ** 2}t`, 'tangente horizontale ?']),
      story: () => 'Le palier est le point où la rampe devient **horizontale**.',
      postits: (g) => [`$x = t^2$`, `$y = t^3 - ${3 * g.tan.c ** 2}t$`, '$t > 0$'],
      statement: (g) => sec({ data: [`Courbe : $x(t) = t^2$, $y(t) = t^3 - ${3 * g.tan.c ** 2}t$.`], find: '1) Les valeurs de $t$ où la tangente est horizontale ($y\'(t) = 0$, $x\'(t) \\neq 0$). 2) Les coordonnées du point correspondant à $t > 0$.', form: 'Deux entiers : $x$ puis $y$.' }),
      inputs: [{ key: 'x', label: 'x' }, { key: 'y', label: 'y' }],
      check: (v, g) => parseNum(v.x) === g.tan.x && parseNum(v.y) === g.tan.y,
      hints: ['Tangente horizontale : $y\'(t) = 0$ et $x\'(t) \\neq 0$.', '$y\'(t) = 3t^2 - 3c^2$.', 'Remplacez la valeur positive de $t$ dans $x(t)$ et $y(t)$.'],
      success: [['sigma', 'Le palier. Il faut maintenant mesurer **la longueur de la rampe**.']] },
    { id: '5.3', title: 'La rampe', notion: 'courbes', art: sc('board', (g) => ['x = t²', 'y = (2/3) t³', `t de 0 à ${fmt(g.arc.T)}`]),
      story: () => 'Combien de corde faut-il pour longer la rampe ? Il faut sa **longueur d\'arc**.',
      postits: (g) => ['$x = t^2$', '$y = \\frac{2}{3}t^3$', `$t \\in [0 ; ${tex(g.arc.T)}]$`],
      statement: (g) => sec({ data: [`$x(t) = t^2$, $y(t) = \\dfrac{2}{3}t^3$, pour $t \\in [0 ; ${tex(g.arc.T)}]$.`], find: 'La longueur $L = \\int_0^T \\sqrt{x\'(t)^2 + y\'(t)^2}\\,dt$.', form: 'À 1 % près.' }),
      inputs: [{ key: 'L', label: 'L' }], check: (v, g) => close(parseNum(v.L), g.arc.L, { rel: 0.01 }),
      hints: ['Notion : longueur d\'arc (fiche « Courbes »).', '$x\'^2 + y\'^2 = 4t^2 + 4t^4 = 4t^2(1 + t^2)$, donc la racine vaut $2t\\sqrt{1 + t^2}$.', 'Primitive de $2t\\sqrt{1 + t^2}$ : $\\dfrac{2}{3}(1 + t^2)^{3/2}$.'],
      success: [['sigma', 'Corde suffisante. En haut : **une rosace** au plafond.']] },
    { id: '5.4', title: 'La rosace', notion: 'polaires', art: sc('board', (g) => [`r = ${g.rose.a} cos(${g.rose.k}θ)`, 'aire d\'un pétale ?']),
      story: () => 'Une **rosace** décrite en coordonnées **polaires**.\nL\'aire d\'un seul pétale ouvre la trappe.',
      postits: (g) => [`$r = ${g.rose.a}\\cos(${g.rose.k}\\theta)$`, '$\\mathcal A = \\frac{1}{2}\\int r^2\\,d\\theta$'],
      statement: (g) => sec({ data: [`Courbe polaire : $r = ${g.rose.a}\\cos(${g.rose.k}\\theta)$.`, `Un pétale correspond à $\\theta \\in \\left[-\\dfrac{\\pi}{${2 * g.rose.k}} ; \\dfrac{\\pi}{${2 * g.rose.k}}\\right]$.`], find: 'L\'aire d\'un pétale : $\\mathcal A = \\dfrac{1}{2}\\int r^2\\,d\\theta$.', form: 'À 1 % près.' }),
      inputs: [{ key: 'A', label: 'Aire' }], check: (v, g) => close(parseNum(v.A), g.rose.A, { rel: 0.01 }),
      hints: ['Notion : aires en coordonnées polaires (fiche « Polaires »).', 'Linéarisez : $\\cos^2 u = \\dfrac{1 + \\cos 2u}{2}$.', 'Sur un pétale, le terme en $\\cos$ s\'intègre à 0.'],
      success: [['sigma', 'La trappe s\'ouvre sur **un fil tendu** entre deux points.']] },
    { id: '5.5', title: 'Le fil', notion: 'curvilignes', art: sc('board', ['∫ 2xy dx + x² dy', 'le long de la parabole']),
      story: () => 'Un fil suit **une parabole**. Il faut le **travail** d\'une forme le long du fil.',
      postits: (g) => ['$\\omega = 2xy\\,dx + x^2\\,dy$', `De $O(0;0)$ à $B(${g.curv.a} ; ${g.curv.b})$`, `Parabole $y = \\frac{${g.curv.b}}{${g.curv.a * g.curv.a}}x^2$`],
      statement: (g) => sec({ data: ['$\\omega = 2xy\\,dx + x^2\\,dy$', `Chemin : la parabole $y = \\dfrac{${g.curv.b}}{${g.curv.a * g.curv.a}}x^2$, de $O(0 ; 0)$ à $B(${g.curv.a} ; ${g.curv.b})$.`], find: 'L\'intégrale curviligne $\\int_\\Gamma \\omega$.', form: 'Un entier.' }),
      inputs: [{ key: 'I', label: '∫ω' }], check: (v, g) => close(parseNum(v.I), g.curv.I, { abs: 1e-6 }),
      hints: ['Notion : intégrale curviligne (fiche « Intégrales curvilignes »).', 'Avant de paramétrer : la forme est-elle exacte ? Comparez $\\partial P/\\partial y$ et $\\partial Q/\\partial x$.', 'Potentiel $F = x^2 y$ : l\'intégrale vaut $F(B) - F(O)$.'],
      success: [['sigma', 'Le fil vibre. Un **plancher rectangulaire** s\'allume.']] },
    { id: '5.6', title: 'Le plancher', notion: 'integrales-doubles', art: sc('board', (g) => [`[0 ; ${g.rect.a}] × [0 ; ${g.rect.b}]`, '∬ (x + y²) dx dy']),
      story: () => 'Le plancher est **chauffé** de façon inégale.\nLa chaleur totale est une **intégrale double**.',
      postits: (g) => [`$D = [0 ; ${g.rect.a}] \\times [0 ; ${g.rect.b}]$`, '$\\iint_D (x + y^2)\\,dx\\,dy$'],
      statement: (g) => sec({ data: [`Domaine $D = [0 ; ${g.rect.a}] \\times [0 ; ${g.rect.b}]$.`], find: '$I = \\iint_D (x + y^2)\\,dx\\,dy$.', form: 'À 1 % près.' }),
      inputs: [{ key: 'I', label: 'I' }], check: (v, g) => close(parseNum(v.I), g.rect.I, { rel: 0.01 }),
      hints: ['Notion : intégrales doubles, théorème de Fubini (fiche « Intégrales doubles »).', 'Intégrez d\'abord en $x$ (avec $y$ fixé), puis en $y$.', '$I = \\dfrac{a^2 b}{2} + \\dfrac{a b^3}{3}$'],
      success: [['sigma', 'Exact. Le plancher bascule… il devient **triangulaire**.']] },
    { id: '5.7', title: 'Le plancher triangulaire', notion: 'integrales-doubles', art: sc('board', (g) => [`0 ≤ y ≤ x ≤ ${g.tri.a}`, '∬ x y dx dy']),
      story: () => 'Même principe, mais les bornes **dépendent** maintenant de $x$.',
      postits: (g) => [`$0 \\le y \\le x \\le ${g.tri.a}$`, '$\\iint xy\\,dx\\,dy$'],
      statement: (g) => sec({ data: [`Domaine $T = \\{(x, y) : 0 \\le y \\le x \\le ${g.tri.a}\\}$.`], find: '$J = \\iint_T xy\\,dx\\,dy$.', form: 'À 1 % près.' }),
      inputs: [{ key: 'J', label: 'J' }], check: (v, g) => close(parseNum(v.J), g.tri.I, { rel: 0.01 }),
      partial: (v, g) => close(parseNum(v.J), g.tri.a ** 4 / 4, { rel: 0.01 }) ? 'Ça, c\'est le carré entier, pas le triangle.' : null,
      hints: ['Dessinez le triangle : $x$ va de 0 à $a$, et pour chaque $x$, $y$ va de 0 à $x$.', '$\\int_0^x xy\\,dy = \\dfrac{x^3}{2}$.', '$J = \\int_0^a \\dfrac{x^3}{2}\\,dx$.'],
      success: [['sigma', 'Le triangle se stabilise. Reste **une porte en arche** déséquilibrée.']] },
    { id: '5.8', title: 'L\'équilibre de la porte', notion: 'integrales-doubles', art: sc('board', ['rectangle + demi-disque', 'y_G ?']),
      story: () => 'La porte est un **rectangle** surmonté d\'un **demi-disque**.\nPour la soulever, il faut la saisir à son **centre de gravité**.',
      postits: (g) => [`Rectangle $2R \\times H$ sous l\'axe`, `Demi-disque $R = ${g.cent.R}$ au-dessus`, `$H = ${g.cent.H}$`],
      statement: (g) => sec({ data: [`Rectangle : $-R \\le x \\le R$, $-H \\le y \\le 0$, avec $R = ${g.cent.R}$ et $H = ${g.cent.H}$.`, 'Demi-disque : centre $O$, rayon $R$, $y \\ge 0$. Son centre de gravité est à $y = \\dfrac{4R}{3\\pi}$.', 'Plaque homogène.'], find: 'L\'ordonnée $y_G$ du centre de gravité de la porte entière.', form: 'À 0,01 près.' }),
      inputs: [{ key: 'y', label: 'y_G' }], check: (v, g) => close(parseNum(v.y), g.cent.y, { abs: 0.011 }),
      hints: ['Notion : centre de gravité (fiche « Intégrales doubles »).', 'Barycentre des deux parties, pondérées par leurs aires.', '$y_G = \\dfrac{A_1 y_1 + A_2 y_2}{A_1 + A_2}$ avec $y_1 = -H/2$.'],
      success: [['sigma', 'Porte soulevée. Derrière : **un carré** de dalles numérotées.']] },
    { id: '5.9', title: 'Les dalles paires', notion: 'logique', kind: 'magic', data: 'magic', art: sc('', []),
      story: () => 'Encore un **carré magique**… mais avec des nombres **décalés**.',
      postits: (g) => [`Somme magique : ${g.magic.sum}`, `Nombres libres : ${g.magic.nums.join(', ')}`],
      statement: (g) => sec({ ctx: 'Complétez la grille : chaque nombre est utilisé une seule fois.', find: `Une grille où chaque ligne, colonne et diagonale vaut ${g.magic.sum}.`, form: 'Touchez une case vide pour faire défiler les nombres.' }),
      check: (v) => v.solved === true,
      hints: ['Le centre vaut un tiers de la somme magique.', 'Deux cases symétriques par rapport au centre ont pour somme 2 fois le centre.', 'Les coins et les milieux des côtés ne jouent pas le même rôle.'],
      success: [['sigma', 'Les dalles s\'abaissent : **le dernier étage**.']] },
    { id: '5.10', title: 'Le cône inversé', notion: 'integrales-triples', art: sc('board', (g) => [`R = ${g.vol.R}, H = ${g.vol.H}`, '0 ≤ z ≤ H r / R']),
      story: () => 'Le dernier étage est un **cylindre** dans lequel on a creusé un cône.\nSon **volume** est le code.',
      postits: (g) => [`$R = ${g.vol.R}$, $H = ${g.vol.H}$`, 'Cylindriques : $dV = r\\,dr\\,d\\theta\\,dz$'],
      statement: (g) => sec({ data: [`Solide : $0 \\le r \\le R$, $0 \\le \\theta \\le 2\\pi$, $0 \\le z \\le \\dfrac{H}{R}r$ (coordonnées cylindriques), avec $R = ${g.vol.R}$ et $H = ${g.vol.H}$.`], find: 'Le volume $V = \\iiint dV$.', form: 'À 1 % près.' }),
      inputs: [{ key: 'V', label: 'V' }], check: (v, g) => close(parseNum(v.V), g.vol.V, { rel: 0.01 }),
      partial: (v, g) => close(parseNum(v.V), g.vol.V / 2, { rel: 0.01 }) ? 'N\'oubliez pas le $r$ de l\'élément de volume.' : null,
      hints: ['Notion : intégrales triples en cylindriques (fiche « Intégrales triples »).', '$V = \\int_0^{2\\pi}\\int_0^R \\dfrac{H}{R}r \\cdot r\\,dr\\,d\\theta$.', 'Résultat : $\\dfrac{2\\pi R^2 H}{3}$ (le cylindre moins le cône).'],
      success: [['sigma', 'Le sol tremble : **le noyau de l\'Approximateur** est juste au-dessus.']] },
    { id: '5.11', title: 'Le moment d\'inertie', notion: 'integrales-triples', art: sc('screen', ['∭ (x² + y²) dV', 'cylindre R, H']),
      story: () => 'Pour faire tourner la porte du noyau, il faut son **moment d\'inertie géométrique**.',
      postits: (g) => [`Cylindre $R = ${g.vol.R}$, $H = ${g.vol.H}$`, '$x^2 + y^2 = r^2$'],
      statement: (g) => sec({ data: [`Cylindre plein : $0 \\le r \\le ${g.vol.R}$, $0 \\le z \\le ${g.vol.H}$.`], find: '$P = \\iiint (x^2 + y^2)\\,dV$.', form: 'À 1 % près.' }),
      inputs: [{ key: 'P', label: 'P' }], check: (v, g) => close(parseNum(v.P), g.vol.P, { rel: 0.01 }),
      hints: ['En cylindriques, $x^2 + y^2 = r^2$ et $dV = r\\,dr\\,d\\theta\\,dz$.', '$P = 2\\pi H \\int_0^R r^3\\,dr$.', 'Résultat : $\\dfrac{\\pi R^4 H}{2}$.'],
      success: [['sigma', (g) => `**P ≈ ${fmt(g.vol.P, 3)}.** La porte du noyau tourne. P1 au carnet.`]], carnet: (g) => ({ P1: `P1 = moment d'inertie ≈ ${fmt(g.vol.P, 3)}` }) },
  ],
  outro: [['narr', 'Le sommet de la tour : **le cœur de l\'Approximateur**.\nUne salle rouge, des écrans partout… et Dr B., ligoté à sa chaise, une craie à la main.'], ['approx', 'Vous ne passerez pas. Ici, tout est **complexe**.'], ['sigma', 'Parfait. **Nous aussi.**']],
};
