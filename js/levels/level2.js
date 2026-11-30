// Monde 2 — La salle des archives : matrices et calcul intégral.
import { sec, rngFor, fmt, tex, close, parseNum, gcd, matTex, r2, cf, poly } from './common.js';
const eqx = (row) => poly([[row[0], 'x'], [row[1], 'y'], [row[2], 'z']]);
import { sceneText } from '../art.js';

const V = 'L2v1';
const WORDS = ['CAVE', 'TOUR', 'SOUS', 'NORD', 'PONT', 'MURS', 'CLEF', 'PORT'];
const num = (w) => [...w].map((c) => c.charCodeAt(0) - 64);

export function gen(id, att = {}, prev = {}) {
  const R = (pid) => rngFor(id, V, pid, att);
  const g = {};
  let r = R('2.1');
  { // Matrice clé : a vient de K1, déterminant ±1 pour un inverse entier
    const a = ((prev.K1 || 451) % 7) + 2; let b = r.int(1, 6); while (gcd(a, b) !== 1) b++;
    const s = r.pick([1, -1]); let c = 1; while ((s + b * c) % a !== 0) c++;
    const d = (s + b * c) / a; g.K = [[a, b], [c, d]]; g.det = a * d - b * c; g.inv = [[d / g.det, -b / g.det], [-c / g.det, a / g.det]];
  }
  r = R('2.3');
  { const w = r.pick(WORDS); const x = num(w); const [[a, b], [c, d]] = g.K;
    g.word = w; g.X = x; g.Y = [a * x[0] + b * x[1], c * x[0] + d * x[1], a * x[2] + b * x[3], c * x[2] + d * x[3]]; }
  r = R('2.4');
  { const base = [[2, 7, 6], [9, 5, 1], [4, 3, 8]]; let m = base.map((x) => x.slice());
    const t = r.int(0, 7); if (t & 1) m = m.map((row) => row.reverse()); if (t & 2) m = m.reverse(); if (t & 4) m = m[0].map((_, i) => m.map((row) => row[i]));
    const k = r.int(0, 6); const grid = m.flat().map((v) => v + k); const given = Array(9).fill(false);
    given[4] = true; const others = r.shuffle([0, 1, 2, 3, 5, 6, 7, 8]); given[others[0]] = given[others[1]] = true;
    g.magic = { grid, given, nums: Array.from({ length: 9 }, (_, i) => i + 1 + k).filter((v, i) => !given.some((gv, j) => gv && grid[j] === v)), sum: 3 * (k + 5) }; }
  r = R('2.5');
  { let M, D; do { M = [0, 1, 2].map(() => [0, 1, 2].map(() => { let c = 0; while (!c) c = r.int(-2, 5); return c; })); D = M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1]) - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0]) + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0]); } while (D === 0);
    const v = [r.int(1, 9), r.int(1, 9), r.int(1, 9)]; g.sys = { M, v, c: M.map((row) => row[0] * v[0] + row[1] * v[1] + row[2] * v[2]) }; }
  r = R('2.6');
  { const p = [r.int(2, 9), r.int(1, 8)], th = r.pick([30, 45, 60, 120, 135, 150]); const t = th * Math.PI / 180;
    g.rot = { p, th, q: [p[0] * Math.cos(t) - p[1] * Math.sin(t), p[0] * Math.sin(t) + p[1] * Math.cos(t)] }; }
  r = R('2.7');
  { const m = r.int(4, 9), n = r.int(1, m - 2); g.area = { m, n, A: (m - n) ** 3 / 6 }; }
  r = R('2.8');
  { const a = r.pick([1, 1.5, 2, 2.5, 3, 4]); g.ipp = { a, I: 1 - (a + 1) * Math.exp(-a) }; }
  r = R('2.9');
  { const p = r.int(1, 4), q = r.int(1, 9), a = r.int(2, 6); g.mean = { p, q, a, M: p * a * a / 3 + q }; }
  r = R('2.10');
  { const N = r.int(10, 80); g.bal = { N, W: Math.ceil(Math.log(N) / Math.log(3) - 1e-9) }; }
  g.code = g.area.A * g.mean.M - 1;
  return g;
}
export const keys = (g, prev) => ({ ...prev, L1: g.area.A, L2: g.mean.M });

const sc = (kind, txt) => (g) => sceneText('archives', kind, typeof txt === 'function' ? txt(g) : txt);

export const level2 = {
  n: 2, version: V, title: 'La salle des archives', gen, keys,
  intro: [['narr', '**Le message chiffré** défile sur l\'écran : des nombres, rien que des nombres.'], ['sigma', 'L\'Approximateur a chiffré son message avec **une matrice**, fabriquée à partir de **vos clés K1 à K4**.\nDirection **la salle des archives**.']],
  puzzles: [
    { id: '2.1', title: 'La matrice clé', notion: 'matrices', art: sc('screen', ['MATRICE CLE', 'K = ( a  b )', '    ( c  d )', 'det ?']),
      story: () => 'Sur l\'écran, la **matrice clé** de l\'Approximateur.\nAvant de l\'utiliser, il faut vérifier qu\'elle est **inversible**.',
      postits: (g) => [`$K = ${matTex(g.K)}$`, 'But : $\\det K$'],
      statement: (g) => sec({ data: [`$$K = ${matTex(g.K)}$$`, `Le coefficient en haut à gauche vient de votre clé K1.`], find: 'Le déterminant de $K$.', form: 'Un entier.' }),
      inputs: [{ key: 'd', label: 'det K' }], check: (v, g) => parseNum(v.d) === g.det,
      partial: (v, g) => parseNum(v.d) === g.K[0][0] * g.K[1][1] + g.K[0][1] * g.K[1][0] ? 'C\'est ad − bc, pas ad + bc.' : null,
      hints: ['Notion : déterminant d\'une matrice 2×2 (fiche « Matrices »).', 'Pour $\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$ : $\\det = ad - bc$.', (g) => `${g.K[0][0]} × ${g.K[1][1]} − ${g.K[0][1]} × ${g.K[1][0]}`],
      success: [['sigma', (g) => `**det K = ${g.det}.** Elle est inversible : on peut déchiffrer.`]] },
    { id: '2.2', title: 'L\'inverse', notion: 'matrices', art: sc('board', ['K × K⁻¹ = I', '', 'K⁻¹ = ?']),
      story: () => 'Pour déchiffrer, il faut **défaire** la multiplication par K.\nAutrement dit : calculer **K⁻¹**.',
      postits: (g) => [`$K = ${matTex(g.K)}$`, `$\\det K = ${g.det}$`, 'But : les 4 coefficients de $K^{-1}$'],
      statement: (g) => sec({ data: [`$$K = ${matTex(g.K)} \\quad \\det K = ${g.det}$$`], find: 'La matrice inverse $K^{-1} = \\begin{pmatrix} \\alpha & \\beta \\\\ \\gamma & \\delta \\end{pmatrix}$.', form: 'Donnez $\\alpha$, $\\beta$, $\\gamma$, $\\delta$ (ce sont des entiers).' }),
      inputs: [{ key: 'a', label: 'α' }, { key: 'b', label: 'β' }, { key: 'c', label: 'γ' }, { key: 'd', label: 'δ' }],
      check: (v, g) => ['a', 'b', 'c', 'd'].every((k, i) => parseNum(v[k]) === g.inv[Math.floor(i / 2)][i % 2]),
      hints: ['Notion : inverse d\'une matrice 2×2 (fiche « Matrices »).', '$K^{-1} = \\dfrac{1}{\\det K}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$ : on échange $a$ et $d$, on change le signe de $b$ et $c$.', 'Vérifiez : $K \\times K^{-1}$ doit donner la matrice identité.'],
      success: [['sigma', '**K⁻¹ trouvée.** On peut maintenant défaire le chiffrement.']] },
    { id: '2.3', title: 'Le message chiffré', notion: 'matrices', art: sc('screen', (g) => ['MESSAGE :', `(${g.Y[0]} ; ${g.Y[1]})`, `(${g.Y[2]} ; ${g.Y[3]})`, 'A=1 B=2 ... Z=26']),
      story: () => 'Le message est une suite de **vecteurs chiffrés** $Y = K X$.\nChaque nombre de $X$ est une **lettre** (A = 1, B = 2, … Z = 26).',
      postits: (g) => [`$K^{-1} = ${matTex(g.inv)}$`, `$Y_1 = (${g.Y[0]} ; ${g.Y[1]})$`, `$Y_2 = (${g.Y[2]} ; ${g.Y[3]})$`, '$X = K^{-1} Y$'],
      statement: (g) => sec({ data: [`Deux vecteurs chiffrés : $Y_1 = \\begin{pmatrix} ${g.Y[0]} \\\\ ${g.Y[1]} \\end{pmatrix}$ et $Y_2 = \\begin{pmatrix} ${g.Y[2]} \\\\ ${g.Y[3]} \\end{pmatrix}$.`, `Ils ont été obtenus par $Y = K X$ avec $K = ${matTex(g.K)}$.`], find: '1) Calculer $X_1 = K^{-1} Y_1$ et $X_2 = K^{-1} Y_2$. 2) Traduire les 4 nombres en lettres (A = 1, …, Z = 26).', form: 'Donnez les 4 nombres dans l\'ordre ; le mot s\'affichera.' }),
      inputs: [{ key: 'a', label: 'x₁' }, { key: 'b', label: 'x₂' }, { key: 'c', label: 'x₃' }, { key: 'd', label: 'x₄' }],
      check: (v, g) => ['a', 'b', 'c', 'd'].every((k, i) => parseNum(v[k]) === g.X[i]),
      hints: ['Notion : produit d\'une matrice par un vecteur (fiche « Matrices »).', '$\\begin{pmatrix} \\alpha & \\beta \\\\ \\gamma & \\delta \\end{pmatrix}\\begin{pmatrix} y \\\\ y\' \\end{pmatrix} = \\begin{pmatrix} \\alpha y + \\beta y\' \\\\ \\gamma y + \\delta y\' \\end{pmatrix}$', 'Les résultats sont des entiers entre 1 et 26.'],
      success: [['sigma', (g) => `Le mot est **${g.word}**.\nL'Approximateur a caché Dr B. au **sous-sol**… on approche.`]] },
    { id: '2.4', title: 'Le carré des archives', notion: 'logique', kind: 'magic', data: 'magic', art: sc('board', ['□ □ □', '□ □ □', '□ □ □']),
      story: () => 'Un **carré magique** bloque le tiroir des fiches.\nToutes les lignes, colonnes et diagonales doivent avoir **la même somme**.',
      postits: (g) => [`Nombres : ${g.magic.nums.join(', ')} (+ ceux déjà placés)`, `Somme magique : ${g.magic.sum}`],
      statement: (g) => sec({ ctx: 'Complétez la grille : chaque nombre est utilisé une seule fois.', find: `Une grille où chaque ligne, chaque colonne et les deux diagonales valent ${g.magic.sum}.`, form: 'Touchez une case vide pour faire défiler les nombres disponibles.' }),
      check: (v) => v.solved === true,
      hints: ['La case centrale vaut toujours le tiers de la somme magique.', 'Les cases opposées par rapport au centre ont une somme fixe : 2 fois le centre.', 'Commencez par la ligne ou la colonne qui contient déjà deux nombres.'],
      success: [['sigma', 'Le tiroir s\'ouvre : **trois fiches** et une équation griffonnée.']] },
    { id: '2.5', title: 'Les trois fiches', notion: 'systemes3', art: sc('parchment', ['Fiche 1, 2, 3...', 'x = rayonnage', 'y = étagère', 'z = boîte']),
      story: () => 'Trois fiches d\'archives donnent **trois équations**.\nLeur solution $(x, y, z)$ est l\'**adresse** de la boîte suivante.',
      postits: (g) => g.sys.M.map((row, i) => `$${eqx(row)} = ${g.sys.c[i]}$`),
      statement: (g) => sec({ data: [`$$\\begin{cases} ${g.sys.M.map((row, i) => `${eqx(row)} = ${g.sys.c[i]}`).join(' \\\\ ')} \\end{cases}$$`, '$x$, $y$, $z$ sont des entiers de 1 à 9.'], find: 'La solution $(x, y, z)$ du système.', form: 'Donnez $x$, $y$ puis $z$.' }),
      inputs: [{ key: 'x', label: 'x' }, { key: 'y', label: 'y' }, { key: 'z', label: 'z' }],
      check: (v, g) => ['x', 'y', 'z'].every((k, i) => parseNum(v[k]) === g.sys.v[i]),
      hints: ['Notion : systèmes linéaires, méthode du pivot de Gauss (fiche « Systèmes 3×3 »).', 'Utilisez une équation pour éliminer $x$ dans les deux autres : il reste un système 2×2 en $y$ et $z$.', 'Vérifiez votre solution dans les trois équations.'],
      success: [['sigma', '**Boîte trouvée.** Dedans : une carte… mais elle a été **tournée**.']] },
    { id: '2.6', title: 'La carte tournée', notion: 'rotation', art: sc('map', ['Carte pivotée de θ']),
      story: () => 'L\'Approximateur a fait **pivoter la carte** autour de son coin O.\nIl faut retrouver où le point P est arrivé.',
      postits: (g) => [`$P(${g.rot.p[0]} ; ${g.rot.p[1]})$`, `$\\theta = ${g.rot.th}°$`, 'But : coordonnées de $P\'$'],
      statement: (g) => sec({ data: [`Le point $P(${g.rot.p[0]} ; ${g.rot.p[1]})$ subit la rotation de centre $O$ et d\'angle $\\theta = ${g.rot.th}°$ (sens direct).`, 'Matrice de rotation : $R_\\theta = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$.'], find: 'Les coordonnées de l\'image $P\' = R_\\theta\\, P$.', form: 'Donnez $x\'$ et $y\'$ à 0,01 près.' }),
      inputs: [{ key: 'x', label: 'x\'' }, { key: 'y', label: 'y\'' }],
      check: (v, g) => close(parseNum(v.x), g.rot.q[0], { abs: 0.015 }) && close(parseNum(v.y), g.rot.q[1], { abs: 0.015 }),
      partial: (v, g) => { const t = -g.rot.th * Math.PI / 180, p = g.rot.p; return close(parseNum(v.x), p[0] * Math.cos(t) - p[1] * Math.sin(t), { abs: 0.015 }) ? 'Rotation dans le mauvais sens : le sens direct est le sens inverse des aiguilles d\'une montre.' : null; },
      hints: ['Notion : matrice de rotation (fiche « Rotations »).', '$x\' = x\\cos\\theta - y\\sin\\theta$ et $y\' = x\\sin\\theta + y\\cos\\theta$.', 'Calculatrice en degrés !'],
      success: [['sigma', 'Le point indique **le mur aux arches**. Allons-y.']] },
    { id: '2.7', title: 'L\'arche', notion: 'integrales', art: sc('board', (g) => [`f(x) = -x² + ${g.area.m}x`, `g(x) = ${g.area.n}x`, 'Aire entre les deux ?']),
      story: () => 'Une **arche** est dessinée entre deux courbes.\nSon **aire** est le code du verrou.',
      postits: (g) => [`$f(x) = -x^2 + ${g.area.m}x$`, `$g(x) = ${cf(g.area.n, 'x')}$`, 'But : aire entre les courbes'],
      statement: (g) => sec({ data: [`$f(x) = -x^2 + ${g.area.m}x$ et $g(x) = ${cf(g.area.n, 'x')}$.`, 'Les deux courbes se coupent en deux points ; entre eux, $f$ est au-dessus de $g$.'], find: '1) Les abscisses des deux points d\'intersection. 2) L\'aire du domaine compris entre les deux courbes.', form: 'Donnez l\'aire à 1 % près.' }),
      inputs: [{ key: 'A', label: 'Aire' }], check: (v, g) => close(parseNum(v.A), g.area.A, { rel: 0.01 }),
      hints: ['Notion : aire entre deux courbes (fiche « Intégrales »).', '$f(x) = g(x) \\iff x(-x + m - n) = 0$. Puis $\\mathcal A = \\int (f - g)\\,dx$ entre les deux racines.', (g) => `$\\mathcal A = \\int_0^{${g.area.m - g.area.n}} (-x^2 + ${g.area.m - g.area.n}x)\\,dx$`],
      success: [['sigma', (g) => `**Aire = ${fmt(g.area.A, 3)}.** Je note L1. Le verrou cède.`]], carnet: (g) => ({ L1: `L1 = aire de l'arche ≈ ${fmt(g.area.A, 3)}` }) },
    { id: '2.8', title: 'L\'inscription', notion: 'ipp', art: sc('parchment', (g) => ['∫ x e^(-x) dx', `de 0 à ${fmt(g.ipp.a)}`]),
      story: () => 'Sous l\'arche, une **inscription** gravée dans la pierre.\nL\'Approximateur l\'a estimée « à peu près 1 ». Vérifions.',
      postits: (g) => [`$\\int_0^{${tex(g.ipp.a)}} x\\,e^{-x}\\,dx$`, 'But : valeur à $10^{-3}$'],
      statement: (g) => sec({ data: [`$$I = \\int_0^{${tex(g.ipp.a)}} x\\,e^{-x}\\,dx$$`], find: 'La valeur exacte de $I$ par une intégration par parties, puis sa valeur approchée.', form: 'Donnez $I$ à 0,001 près.' }),
      inputs: [{ key: 'I', label: 'I' }], check: (v, g) => close(parseNum(v.I), g.ipp.I, { abs: 0.0011 }),
      hints: ['Notion : intégration par parties (fiche « Intégration par parties »).', 'Posez $u = x$, $v\' = e^{-x}$, donc $u\' = 1$, $v = -e^{-x}$.', '$I = [-x e^{-x}] + \\int e^{-x}\\,dx = 1 - (a + 1)e^{-a}$.'],
      success: [['sigma', (g) => `**I ≈ ${fmt(g.ipp.I, 4)}.** Pas « à peu près 1 ». L'Approximateur s'est encore trompé.`]] },
    { id: '2.9', title: 'L\'ascenseur', notion: 'valeur-moyenne', art: sc('screen', (g) => ['ASCENSEUR', `f(x) = ${g.mean.p}x² + ${g.mean.q}`, `moyenne sur [0 ; ${g.mean.a}] ?`]),
      story: () => 'L\'ascenseur est bloqué.\nSon cadran demande **la valeur moyenne** d\'une fonction.',
      postits: (g) => [`$f(x) = ${cf(g.mean.p, 'x^2')} + ${g.mean.q}$`, `Intervalle $[0 ; ${g.mean.a}]$`],
      statement: (g) => sec({ data: [`$f(x) = ${cf(g.mean.p, 'x^2')} + ${g.mean.q}$ sur l\'intervalle $[0 ; ${g.mean.a}]$.`], find: 'La valeur moyenne $\\mu = \\dfrac{1}{b - a}\\int_a^b f(x)\\,dx$.', form: 'Donnez $\\mu$ à 1 % près.' }),
      inputs: [{ key: 'm', label: 'μ' }], check: (v, g) => close(parseNum(v.m), g.mean.M, { rel: 0.01 }),
      partial: (v, g) => close(parseNum(v.m), g.mean.M * g.mean.a, { rel: 0.01 }) ? 'Ça, c\'est l\'intégrale. Il faut encore diviser par la longueur de l\'intervalle.' : null,
      hints: ['Notion : valeur moyenne d\'une fonction (fiche « Valeur moyenne »).', 'Primitive : $\\dfrac{p}{3}x^3 + qx$.', (g) => `$\\mu = \\dfrac{1}{${g.mean.a}}\\left[\\dfrac{${g.mean.p}}{3}x^3 + ${g.mean.q}x\\right]_0^{${g.mean.a}}$`],
      success: [['sigma', (g) => `**μ = ${fmt(g.mean.M, 3)}.** L2 au carnet. L'ascenseur se rallume.`]], carnet: (g) => ({ L2: `L2 = valeur moyenne ≈ ${fmt(g.mean.M, 3)}` }) },
    { id: '2.10', title: 'La balance', notion: 'logique', art: sc('scale', (g) => [`${g.bal.N} boîtes, 1 plus lourde`]),
      story: () => 'Dans l\'ascenseur, une **balance à deux plateaux** et des boîtes identiques.\nUne seule est **plus lourde** : c\'est elle qui contient le badge.',
      postits: (g) => [`${g.bal.N} boîtes`, '1 seule plus lourde', 'Balance à 2 plateaux'],
      statement: (g) => sec({ data: [`${g.bal.N} boîtes d\'apparence identique ; une seule est plus lourde que les autres.`, 'Une pesée compare deux groupes de boîtes : à gauche plus lourd, à droite plus lourd, ou équilibre.'], find: 'Le nombre minimal de pesées qui permet d\'être <b>sûr</b> de trouver la boîte lourde, quelle que soit la situation.', form: 'Un entier.' }),
      inputs: [{ key: 'n', label: 'Pesées' }], check: (v, g) => parseNum(v.n) === g.bal.W,
      hints: ['Une pesée a 3 issues possibles.', 'Avec $k$ pesées, on peut distinguer au plus $3^k$ situations.', 'Cherchez le plus petit $k$ tel que $3^k \\ge N$.'],
      success: [['sigma', 'Le badge ! L\'ascenseur peut descendre.']] },
    { id: '2.11', title: 'L\'étage caché', notion: 'matrices', art: sc('screen', ['ETAGE ?', 'det ( L1  1 )', '    ( 1  L2 )']),
      story: () => 'Le panneau de l\'ascenseur affiche une dernière matrice.\nSon **déterminant** donne l\'étage caché.',
      postits: (g) => [`L1 ≈ ${fmt(g.area.A, 3)}`, `L2 ≈ ${fmt(g.mean.M, 3)}`, '$\\det = L_1 L_2 - 1$'],
      statement: (g) => sec({ data: ['$$\\Delta = \\det\\begin{pmatrix} L_1 & 1 \\\\ 1 & L_2 \\end{pmatrix}$$', 'avec $L_1$ et $L_2$ notés dans votre carnet.'], find: 'La valeur de $\\Delta$.', form: 'Donnez $\\Delta$ à 1 % près.' }),
      inputs: [{ key: 'D', label: 'Δ' }], check: (v, g) => close(parseNum(v.D), g.code, { rel: 0.01 }),
      hints: ['$\\det\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc$', '$\\Delta = L_1 \\times L_2 - 1 \\times 1$', 'Reprenez L1 et L2 dans le carnet.'],
      success: [['sigma', '**Étage −3, salle Ω.** Accrochez-vous.']] },
  ],
  outro: [['narr', 'L\'ascenseur descend… **−1… −2… −3.**\nLes portes s\'ouvrent sur un couloir plein d\'**horloges** qui ne donnent pas la même heure.'], ['sigma', 'Des horloges qui oscillent. J\'espère que vous aimez **les équations différentielles**.']],
};
