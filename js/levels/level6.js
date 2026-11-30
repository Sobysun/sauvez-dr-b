// Monde 6 — Le cœur de l'Approximateur : complexes, transformée de Laplace, courbes de Bézier.
import { sec, rngFor, fmt, tex, close, parseNum, angTol, deg, cf } from './common.js';
import { sceneText } from '../art.js';
import { genLiars } from '../puzzles/liars.js';

const V = 'L6v1';
export const SERVERS = ['Alpha', 'Bêta', 'Gamma', 'Delta'];
const cx = (a, b) => (b === 0 ? `${a}` : `${a === 0 ? '' : a}${b < 0 ? ' - ' : a === 0 ? '' : ' + '}${Math.abs(b) === 1 ? '' : Math.abs(b)}i`);

export function gen(id, att = {}, prev = {}) {
  const R = (pid) => rngFor(id, V, pid, att);
  const g = {};
  let r = R('6.1');
  { const [u, v, h] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 6, 10], [6, 8, 10]]);
    const s1 = Math.floor(prev.P1 || 3) % 2 ? -1 : 1, s2 = r.pick([1, -1]); const a = s1 * u, b = s2 * v;
    g.z = { a, b, m: h, arg: deg(Math.atan2(b, a)) }; }
  r = R('6.2');
  { const th = r.pick([30, 45, 60, 90, 120]); const t = th * Math.PI / 180; g.rot = { th, x: g.z.a * Math.cos(t) - g.z.b * Math.sin(t), y: g.z.a * Math.sin(t) + g.z.b * Math.cos(t) }; }
  r = R('6.3');
  { const n = r.pick([3, 4]), m = r.int(2, 3), phi = r.pick([60, 90, 120, 180, 240, 270]); g.roots = { n, m, rho: m ** n, phi, arg: phi / n }; }
  r = R('6.4'); { const p = r.int(-4, 4), q = r.int(1, 5); g.quad = { p, q, b: -2 * p, c: p * p + q * q }; }
  r = R('6.5');
  { const st = Array(9).fill(0); let pressed;
    do { pressed = Array.from({ length: 9 }, () => (r.next() < 0.45 ? 1 : 0)); } while (pressed.reduce((a, x) => a + x, 0) < 2);
    pressed.forEach((pr, i) => { if (!pr) return; const rr = Math.floor(i / 3), c = i % 3; [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dr, dc]) => { const a = rr + dr, b = c + dc; if (a >= 0 && a < 3 && b >= 0 && b < 3) st[a * 3 + b] ^= 1; }); });
    if (st.every((x) => !x)) st[4] = 1, st[1] = 1, st[3] = 1, st[5] = 1, st[7] = 1; // une pression au centre
    g.lights = { n: 3, start: st }; }
  r = R('6.6'); { const a = r.int(1, 4), w = r.int(1, 4), s0 = r.int(1, 3); g.lap = { a, w, s0, F: 1 / (s0 + a) ** 2 + w / (s0 * s0 + w * w) }; }
  r = R('6.7');
  { const m = r.int(1, 3), n = m + r.int(1, 2), y0 = r.int(1, 5), v0 = r.int(-4, 4); const A = (v0 + n * y0) / (n - m), B = y0 - A;
    g.ed = { m, n, p: m + n, q: m * n, y0, v0, A, B, y1: A * Math.exp(-m) + B * Math.exp(-n) }; }
  r = R('6.8');
  { const P = [[0, 0], [r.int(0, 3), r.int(2, 6)], [r.int(4, 7), r.int(2, 6)], [r.int(6, 9), r.int(-1, 2)]];
    g.bez = { P, h: [(P[0][0] + 3 * P[1][0] + 3 * P[2][0] + P[3][0]) / 8, (P[0][1] + 3 * P[1][1] + 3 * P[2][1] + P[3][1]) / 8], d: [3 * (P[1][0] - P[0][0]), 3 * (P[1][1] - P[0][1])] }; }
  r = R('6.10'); g.liars = genLiars(r);
  const fl = (x) => Math.floor((x ?? 0) + 1e-9);
  g.final = { parts: [fl(prev.L1), prev.M2 ?? 0, prev.N1 ?? 0, fl(prev.P1)] }; g.final.code = g.final.parts.reduce((a, x) => a + x, 0);
  return g;
}
export const keys = (g, prev) => ({ ...prev, Z: g.final.code });
const sc = (kind, txt) => (g) => sceneText('coeur', kind, typeof txt === 'function' ? txt(g) : txt);

export const level6 = {
  n: 6, version: V, title: 'Le cœur de l\'Approximateur', gen, keys,
  intro: [['approx', 'Bienvenue dans mon **cœur**. Ici, $i^2 = 1$ et π = 3.\nVous allez **adorer**.'], ['sigma', '$i^2 = -1$. Toujours.\nDernier monde : **nombres complexes**, **Laplace**, **Bézier**. On libère Dr B.']],
  puzzles: [
    { id: '6.1', title: 'Le premier écran', notion: 'complexes', art: sc('screen', (g) => [`z = ${cx(g.z.a, g.z.b)}`, '|z| ?  arg z ?']),
      story: () => 'Le premier écran affiche **un nombre complexe**.\nPour le désactiver : son **module** et son **argument**.',
      postits: (g) => [`$z = ${cx(g.z.a, g.z.b)}$`, '$|z| = \\sqrt{a^2 + b^2}$'],
      statement: (g) => sec({ data: [`$z = ${cx(g.z.a, g.z.b)}$`], find: '1) Le module $|z|$. 2) Un argument $\\theta$ de $z$ en degrés, entre −180 et 180.', form: 'Module exact ; argument à 1° près.' }),
      inputs: [{ key: 'm', label: '|z|' }, { key: 'a', label: 'arg z (°)' }],
      check: (v, g) => parseNum(v.m) === g.z.m && Math.abs(parseNum(v.a)) <= 361 && angTol(parseNum(v.a), g.z.arg, 1),
      partial: (v, g) => parseNum(v.m) === g.z.m ? 'Le module est bon. Vérifiez le quadrant de l\'argument.' : null,
      hints: ['Notion : forme trigonométrique (fiche « Complexes »).', '$\\cos\\theta = a/|z|$ et $\\sin\\theta = b/|z|$.', 'Placez $z$ dans le plan : le signe de $a$ et de $b$ donne le quadrant.'],
      success: [['sigma', 'Premier écran éteint. Le deuxième **tourne**.']] },
    { id: '6.2', title: 'L\'écran tournant', notion: 'complexes', art: sc('screen', (g) => [`z × e^(i${g.rot.th}°)`]),
      story: () => 'Multiplier par $e^{i\\theta}$, c\'est **tourner** d\'un angle $\\theta$.',
      postits: (g) => [`$z = ${cx(g.z.a, g.z.b)}$`, `$\\theta = ${g.rot.th}°$`],
      statement: (g) => sec({ data: [`$z = ${cx(g.z.a, g.z.b)}$ et $\\theta = ${g.rot.th}°$.`], find: '$z\' = z\\,e^{i\\theta}$ sous forme algébrique $x + iy$.', form: 'Donnez $x$ et $y$ à 0,01 près.' }),
      inputs: [{ key: 'x', label: 'x = Re z\'' }, { key: 'y', label: 'y = Im z\'' }],
      check: (v, g) => close(parseNum(v.x), g.rot.x, { abs: 0.011 }) && close(parseNum(v.y), g.rot.y, { abs: 0.011 }),
      hints: ['$e^{i\\theta} = \\cos\\theta + i\\sin\\theta$', 'Développez $(a + ib)(\\cos\\theta + i\\sin\\theta)$ en utilisant $i^2 = -1$.', '$x = a\\cos\\theta - b\\sin\\theta$ ; $y = a\\sin\\theta + b\\cos\\theta$.'],
      success: [['sigma', 'Deuxième écran éteint. Le troisième se **divise**.']] },
    { id: '6.3', title: 'Les racines', notion: 'complexes', art: sc('screen', (g) => [`z^${g.roots.n} = w`, `|w| = ${g.roots.rho}`, `arg w = ${g.roots.phi}°`]),
      story: () => 'L\'écran s\'est divisé en plusieurs morceaux : ce sont les **racines n-ièmes** d\'un complexe.',
      postits: (g) => [`$z^${g.roots.n} = w$`, `$w = ${g.roots.rho}\\,e^{i\\,${g.roots.phi}°}$`],
      statement: (g) => sec({ data: [`$w = ${g.roots.rho}\\,e^{i\\theta}$ avec $\\theta = ${g.roots.phi}°$.`], find: `1) Le module commun des solutions de $z^${g.roots.n} = w$. 2) Le plus petit argument positif parmi ces solutions (en degrés).`, form: 'Deux nombres.' }),
      inputs: [{ key: 'm', label: 'Module' }, { key: 'a', label: 'Plus petit argument (°)' }],
      check: (v, g) => close(parseNum(v.m), g.roots.m, { abs: 0.01 }) && Math.abs(parseNum(v.a)) <= 361 && angTol(parseNum(v.a), g.roots.arg, 0.5),
      hints: ['Notion : racines n-ièmes (fiche « Complexes »).', '$z = \\rho^{1/n}\\,e^{i(\\theta + 2k\\pi)/n}$, $k = 0, \\ldots, n-1$.', `Le plus petit argument positif correspond à $k = 0$.`],
      success: [['sigma', 'Les morceaux s\'éteignent un par un.']] },
    { id: '6.4', title: 'L\'équation interdite', notion: 'complexes', art: sc('board', (g) => [`z² ${g.quad.b < 0 ? '−' : '+'} ${Math.abs(g.quad.b)}z + ${g.quad.c} = 0`, 'Δ < 0 ?']),
      story: () => 'L\'Approximateur affirme que cette équation **n\'a pas de solution**.\nDans ℝ, oui. Dans ℂ, non.',
      postits: (g) => [`$z^2 ${g.quad.b < 0 ? '-' : '+'} ${Math.abs(g.quad.b)}z + ${g.quad.c} = 0$`],
      statement: (g) => sec({ data: [`$$z^2 ${g.quad.b < 0 ? '-' : '+'} ${Math.abs(g.quad.b)}z + ${g.quad.c} = 0$$`], find: '1) Le discriminant $\\Delta$. 2) La solution de partie imaginaire positive.', form: 'Donnez sa partie réelle et sa partie imaginaire.' }),
      inputs: [{ key: 'x', label: 'Partie réelle' }, { key: 'y', label: 'Partie imaginaire (> 0)' }],
      check: (v, g) => parseNum(v.x) === g.quad.p && parseNum(v.y) === g.quad.q,
      hints: ['$\\Delta = b^2 - 4c < 0$.', 'Les solutions sont $\\dfrac{-b \\pm i\\sqrt{-\\Delta}}{2}$.', 'Elles sont conjuguées : prenez celle avec $+i$.'],
      success: [['sigma', 'L\'équation avait bien des solutions. Un **tableau de lampes** s\'allume.']] },
    { id: '6.5', title: 'Les lampes', notion: 'logique', kind: 'lights', data: 'lights', art: sc('panel', []),
      story: () => 'Toutes les lampes doivent être **éteintes**.\nChaque lampe touchée **inverse** son état et celui de ses voisines (haut, bas, gauche, droite).',
      postits: () => ['Objectif : tout éteindre', 'Toucher = inverser la lampe + ses 4 voisines'],
      statement: () => sec({ ctx: 'Toucher une lampe change son état et celui de ses voisines directes.', find: 'Éteindre toutes les lampes.', form: 'Touchez les lampes dans la grille.' }),
      check: (v) => v.solved === true,
      hints: ['Toucher deux fois la même lampe revient à ne rien faire.', 'L\'ordre des touches n\'a aucune importance.', 'Essayez d\'éteindre la première ligne en touchant la ligne du dessous.'],
      success: [['sigma', 'Noir complet. Puis, au loin, un **signal**.']] },
    { id: '6.6', title: 'Le signal', notion: 'laplace', art: sc('screen', (g) => [`f(t) = t e^(−${g.lap.a === 1 ? '' : g.lap.a}t) + sin(${g.lap.w === 1 ? '' : g.lap.w}t)`, `F(${g.lap.s0}) ?`]),
      story: () => 'Le signal de l\'Approximateur doit être traduit dans le **domaine de Laplace**.',
      postits: (g) => [`$f(t) = t\\,e^{${cf(-g.lap.a, 't')}} + \\sin(${cf(g.lap.w, 't')})$`, `But : $F(${g.lap.s0})$`],
      statement: (g) => sec({ data: [`$f(t) = t\\,e^{${cf(-g.lap.a, 't')}} + \\sin(${cf(g.lap.w, 't')})$ pour $t \\ge 0$.`, 'Transformées usuelles : $\\mathcal L[t\\,e^{-at}] = \\dfrac{1}{(s + a)^2}$ et $\\mathcal L[\\sin\\omega t] = \\dfrac{\\omega}{s^2 + \\omega^2}$.'], find: `La transformée $F(s)$, puis sa valeur en $s = ${g.lap.s0}$.`, form: 'À 1 % près.' }),
      inputs: [{ key: 'F', label: `F(${'s₀'})` }], check: (v, g) => close(parseNum(v.F), g.lap.F, { rel: 0.01 }),
      hints: ['Notion : transformée de Laplace (fiche « Laplace »).', 'La transformée de Laplace est **linéaire** : additionnez les deux transformées.', (g) => `$F(${g.lap.s0}) = \\dfrac{1}{(${g.lap.s0} + ${g.lap.a})^2} + \\dfrac{${g.lap.w}}{${g.lap.s0}^2 + ${g.lap.w}^2}$`],
      success: [['sigma', 'Traduit. Le signal pilote **le verrou de la chaise** de Dr B.']] },
    { id: '6.7', title: 'Le verrou de la chaise', notion: 'laplace', art: sc('screen', (g) => [`y'' + ${g.ed.p}y' + ${g.ed.q}y = 0`, `y(0) = ${g.ed.y0}, y'(0) = ${g.ed.v0}`, 'y(1) ?']),
      story: () => 'Le verrou obéit à une **équation différentielle**.\nLaplace la transforme en simple **équation algébrique**.',
      postits: (g) => [`$y'' + ${g.ed.p}y' + ${g.ed.q}y = 0$`, `$y(0) = ${g.ed.y0}$`, `$y'(0) = ${g.ed.v0}$`],
      statement: (g) => sec({ data: [`$y'' + ${g.ed.p}y' + ${g.ed.q}y = 0$ avec $y(0) = ${g.ed.y0}$ et $y'(0) = ${g.ed.v0}$.`, '$\\mathcal L[y\'] = sY - y(0)$ ; $\\mathcal L[y\'\'] = s^2 Y - s\\,y(0) - y\'(0)$.'], find: '1) $Y(s)$. 2) Sa décomposition en éléments simples, puis $y(t)$. 3) La valeur $y(1)$.', form: 'À 1 % près.' }),
      inputs: [{ key: 'y', label: 'y(1)' }], check: (v, g) => close(parseNum(v.y), g.ed.y1, { rel: 0.01, abs: 0.002 }),
      hints: ['Notion : résolution par Laplace (fiche « Laplace »).', (g) => `$Y(s) = \\dfrac{${g.ed.y0}s + ${g.ed.v0 + g.ed.p * g.ed.y0}}{(s + ${g.ed.m})(s + ${g.ed.n})}$`, '$\\dfrac{A}{s + m} + \\dfrac{B}{s + n}$ donne $y(t) = A e^{-mt} + B e^{-nt}$.'],
      success: [['sigma', 'Clic. **La chaise est libre.** Mais la porte de sortie est une courbe…']] },
    { id: '6.8', title: 'La courbe de sortie', notion: 'bezier', art: sc('board', (g) => g.bez.P.map((p, i) => `P${i}(${p[0]} ; ${p[1]})`)),
      story: () => 'La sortie est tracée par **une courbe de Bézier** cubique.\nLe milieu de la courbe indique la poignée.',
      postits: (g) => g.bez.P.map((p, i) => `$P_${i}(${p[0]} ; ${p[1]})$`),
      statement: (g) => sec({ data: [g.bez.P.map((p, i) => `$P_${i}(${p[0]} ; ${p[1]})$`).join(', '), '$B(t) = (1-t)^3P_0 + 3t(1-t)^2P_1 + 3t^2(1-t)P_2 + t^3P_3$'], find: 'Les coordonnées du point $B\\left(\\tfrac12\\right)$.', form: 'Deux nombres (décimales exactes possibles).' }),
      inputs: [{ key: 'x', label: 'x' }, { key: 'y', label: 'y' }],
      check: (v, g) => close(parseNum(v.x), g.bez.h[0], { abs: 0.001 }) && close(parseNum(v.y), g.bez.h[1], { abs: 0.001 }),
      hints: ['Notion : courbes de Bézier (fiche « Bézier »).', 'En $t = \\tfrac12$, les poids sont $\\tfrac18$, $\\tfrac38$, $\\tfrac38$, $\\tfrac18$.', '$B\\left(\\tfrac12\\right) = \\dfrac{P_0 + 3P_1 + 3P_2 + P_3}{8}$'],
      success: [['sigma', 'Poignée trouvée. Il faut la tirer **dans la bonne direction**.']] },
    { id: '6.9', title: 'La direction', notion: 'bezier', art: sc('board', ["B'(0) ?"]),
      story: () => 'La courbe démarre **tangente** à un segment précis.',
      postits: (g) => [`$P_0(${g.bez.P[0][0]} ; ${g.bez.P[0][1]})$`, `$P_1(${g.bez.P[1][0]} ; ${g.bez.P[1][1]})$`],
      statement: (g) => sec({ data: [g.bez.P.map((p, i) => `$P_${i}(${p[0]} ; ${p[1]})$`).join(', ')], find: 'Le vecteur vitesse $B\'(0)$.', form: 'Deux entiers.' }),
      inputs: [{ key: 'x', label: 'x' }, { key: 'y', label: 'y' }],
      check: (v, g) => parseNum(v.x) === g.bez.d[0] && parseNum(v.y) === g.bez.d[1],
      partial: (v, g) => parseNum(v.x) === g.bez.d[0] / 3 && parseNum(v.y) === g.bez.d[1] / 3 ? 'C\'est la bonne direction, mais il manque un facteur.' : null,
      hints: ['Dérivez $B(t)$ puis prenez $t = 0$.', 'Seuls $P_0$ et $P_1$ interviennent en $t = 0$.', '$B\'(0) = 3(P_1 - P_0)$'],
      success: [['sigma', 'La porte s\'ouvre à moitié. **Quatre serveurs** bloquent encore le passage.']] },
    { id: '6.10', title: 'Les quatre serveurs', notion: 'logique', kind: 'liars', data: 'liars', names: SERVERS, word: 'le complice', art: sc('', []),
      story: () => 'Quatre **serveurs** de l\'Approximateur. Un seul est **complice** : c\'est le seul qui ment.',
      postits: () => ['**1 seul** serveur ment', 'Le menteur = le complice'],
      statement: () => sec({ ctx: '<b>Règle :</b> exactement un serveur ment ; c\'est le complice.', find: 'Quel serveur est le complice ?', form: 'Touchez-le dans la liste.' }),
      check: (v, g) => +v.pick === g.liars.liar,
      hints: ['Supposez qu\'un serveur ment, vérifiez les autres.', 'Testez les quatre hypothèses.', 'Une seule ne mène à aucune contradiction.'],
      success: [['sigma', 'Le complice s\'éteint. Il ne reste que **le code final**.']] },
    { id: '6.11', title: 'Le code final', notion: 'logique', art: sc('screen', ['CODE FINAL', '⌊L1⌋ + M2 + N1 + ⌊P1⌋']),
      story: () => 'Le code final combine **les clés de votre carnet**.\nTout le parcours mène ici.',
      postits: (g) => ['$\\lfloor L_1 \\rfloor + M_2 + N_1 + \\lfloor P_1 \\rfloor$', '$\\lfloor x \\rfloor$ = partie entière'],
      statement: () => sec({ data: ['$$\\text{Code} = \\lfloor L_1 \\rfloor + M_2 + N_1 + \\lfloor P_1 \\rfloor$$', 'Les clés sont dans votre carnet. $\\lfloor x \\rfloor$ est la partie entière (le plus grand entier inférieur ou égal à $x$).'], find: 'Le code final.', form: 'Un entier.' }),
      inputs: [{ key: 'c', label: 'Code' }], check: (v, g) => parseNum(v.c) === g.final.code,
      hints: ['Ouvrez le carnet : L1 (monde 2), M2 (monde 3), N1 (monde 4), P1 (monde 5).', 'Partie entière : $\\lfloor 7{,}9 \\rfloor = 7$ ; $\\lfloor -2{,}3 \\rfloor = -3$.', 'Additionnez les quatre nombres (attention aux signes).'],
      success: [['approx', 'Imposs… π n\'est pas égal à 3 ?! **ERREUR. ERREUR.**'], ['drb', '**Merci.** Vous êtes en retard de 0,000 minute. Parfait.']] },
  ],
  outro: [['narr', 'L\'Approximateur s\'éteint dans un dernier « environ ».\nDr B. se lève, époussette sa veste, et récupère **sa craie**.'], ['drb', 'Vous avez fait **des mathématiques**. Des vraies.\nRendez-vous lundi, **8 h 00 précises**.'], ['sigma', 'Fin. Enfin… jusqu\'au prochain approximateur.']],
  epilogue: [['drb', '**Moins de 10 indices sur tout le parcours ?**\nAlors un secret : π n\'est même pas égal à 3,14. Il n\'a **pas de fin**. Comme les maths.']],
};
