// Niveau 1 — Le bureau de Dr B. : textes, énigmes, indices, récompenses.
import { genLevel1, answerKey1, L1_VERSION } from './level1-gen.js';
import { fmt, tex, fmtTime, close, parseNum, parseTime } from '../engine/num.js';
import { ROBOTS, sayText } from '../puzzles/liars.js';

const sgn = (n) => (n < 0 ? `- ${-n}` : `+ ${n}`);
const pw = (e) => `10^{${e}}`;
const poly = (a, b, c) => {
  const A = a === 1 ? '' : a === -1 ? '-' : a;
  const B = b === 0 ? '' : ` ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}x`;
  const C = c === 0 ? '' : ` ${sgn(c)}`;
  return `${A}x^2${B}${C}`;
};
const fac = (a, r, s) => `${a === 1 ? '' : a === -1 ? '-' : a}(x ${r > 0 ? '-' : '+'} ${Math.abs(r)})(x ${s > 0 ? '-' : '+'} ${Math.abs(s)})`;

// Énoncé structuré : contexte, données, ce qu'on cherche, format de la réponse.
const sec = ({ ctx, data = [], find, form }) => `${ctx ? `<p>${ctx}</p>` : ''}${data.length ? `<p class="lab">Données</p><ul class="dl">${data.map((d) => `<li>${d}</li>`).join('')}</ul>` : ''}<p class="lab">À trouver</p>${/^1\) /.test(find) ? `<ol class="steps">${find.split(/\s*\d\) /).filter(Boolean).map((x) => `<li>${x}</li>`).join('')}</ol>` : `<p>${find}</p>`}${form ? `<p class="fmt">✍️ ${form}</p>` : ''}`;


// Schéma du patron de la boîte : feuille a × b, carrés de côté x aux coins, pliage.
function boxDiagram(a, b) {
  const W = 230, H = Math.round(W * a / b), X = 34, ox = 30, oy = 22;
  const sq = (x, y) => `<rect x="${x}" y="${y}" width="${X}" height="${X}" fill="#ffd6d6" stroke="#e63946" stroke-width="2"/><line x1="${x}" y1="${y}" x2="${x + X}" y2="${y + X}" stroke="#e63946" stroke-width="1.5"/><line x1="${x + X}" y1="${y}" x2="${x}" y2="${y + X}" stroke="#e63946" stroke-width="1.5"/>`;
  return `<svg viewBox="0 0 420 ${H + 70}" class="schema" role="img" aria-label="Patron de la boîte">
  <defs><marker id="ar" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 z" fill="#2b1d4f"/></marker></defs>
  <rect x="${ox}" y="${oy}" width="${W}" height="${H}" fill="#e3b27c" stroke="#8a5226" stroke-width="2.5"/>
  ${sq(ox, oy)}${sq(ox + W - X, oy)}${sq(ox, oy + H - X)}${sq(ox + W - X, oy + H - X)}
  <rect x="${ox + X}" y="${oy + X}" width="${W - 2 * X}" height="${H - 2 * X}" fill="none" stroke="#5a3418" stroke-width="1.8" stroke-dasharray="6 4"/>
  <line x1="${ox}" y1="${oy + H + 18}" x2="${ox + W}" y2="${oy + H + 18}" stroke="#2b1d4f" stroke-width="1.5" marker-start="url(#ar)" marker-end="url(#ar)"/>
  <text x="${ox + W / 2}" y="${oy + H + 36}" text-anchor="middle" font-size="15" font-weight="800" fill="#2b1d4f">${b} cm</text>
  <line x1="${ox - 14}" y1="${oy}" x2="${ox - 14}" y2="${oy + H}" stroke="#2b1d4f" stroke-width="1.5" marker-start="url(#ar)" marker-end="url(#ar)"/>
  <text x="${ox - 18}" y="${oy + H / 2}" text-anchor="middle" font-size="15" font-weight="800" fill="#2b1d4f" transform="rotate(-90 ${ox - 18} ${oy + H / 2})">${a} cm</text>
  <text x="${ox + X / 2}" y="${oy - 6}" text-anchor="middle" font-size="14" font-style="italic" font-weight="700" fill="#e63946">x</text>
  <text x="${ox + X + 8}" y="${oy + X / 2 + 5}" font-size="14" font-style="italic" font-weight="700" fill="#e63946">x</text>
  <text x="${ox + W / 2}" y="${oy + H / 2 + 5}" text-anchor="middle" font-size="12" fill="#5a3418">fond de la boîte</text>
  <path d="M${ox + W + 18} ${oy + H / 2} h34" stroke="#2b1d4f" stroke-width="2" marker-end="url(#ar)"/><text x="${ox + W + 35}" y="${oy + H / 2 - 8}" text-anchor="middle" font-size="11" fill="#2b1d4f">plier</text>
  <g transform="translate(${ox + W + 62} ${oy + H / 2 - 40})">
    <polygon points="0,30 60,30 60,80 0,80" fill="#c48a4f" stroke="#8a5226" stroke-width="2"/><polygon points="60,30 90,12 90,62 60,80" fill="#b07a42" stroke="#8a5226" stroke-width="2"/>
    <polygon points="0,30 30,12 90,12 60,30" fill="#5a3418" opacity=".55" stroke="#8a5226" stroke-width="2"/>
    <line x1="-8" y1="30" x2="-8" y2="80" stroke="#e63946" stroke-width="2"/><text x="-14" y="60" text-anchor="end" font-size="14" font-style="italic" font-weight="700" fill="#e63946">x</text>
  </g>
  <text x="${ox}" y="${oy + H + 58}" font-size="11" fill="#6c5f8c"><tspan fill="#e63946" font-weight="700">■</tspan> carrés découpés   <tspan font-weight="700">- - -</tspan> lignes de pliage</text>
</svg>`;
}

export const level1 = {
  n: 1, version: L1_VERSION, title: 'Le bureau de Dr B.',
  gen: genLevel1, answerKey: answerKey1,
  scenes: ['salle', 'couloir'],

  // Cinématique d'introduction : un plan = une image + une bulle (auto = avance seule après n ms)
  introCine: [
    { art: 'clock', who: 'narr', text: '**Lundi, 8 h 03.** Salle de TD.\nDr B. n\'est **pas là**. **Trois minutes** de retard.\nUn prof de maths **en retard** ? Impossible. Statistiquement : **0 %**.' },
    { art: 'sigmaWake', who: 'sigma', text: 'Je confirme : en vingt ans, Dr B. n\'a **jamais** été en retard.\nIl arrive toujours en avance. Précisément **7,000 min** d\'avance.' },
    { art: 'coffee', who: 'sigma', text: 'Son **café** est encore **chaud**.', auto: 2200 },
    { art: 'tablet', who: 'sigma', text: 'Sa **tablette** est **allumée**.', auto: 2200 },
    { art: 'keys', who: 'sigma', text: 'Et les **clés de sa Ford** sont là.\nIl n\'est **pas reparti**.', auto: 2600 },
    { art: 'sigmaScared', who: 'sigma', text: 'Il… il a été **KIDNAPPÉ** !', sfx: 'scared' },
    { art: 'approx', who: 'approx', text: '« Bonjour, chers arrondis. **J\'ai enlevé votre prof.**\nChez moi, **π = 3** et **2 + 2 ≈ 5**.\nPour le retrouver, il faudra **calculer**… si vous en êtes capables. »', evil: true, sfx: 'evil' },
    { art: 'sigmaSerious', who: 'sigma', text: '**Méfiez-vous de l\'Approximateur.**\nIl va semer de **faux indices**, des **calculs arrondis** et des **factorisations fausses**.\nNe croyez **rien** sans l\'avoir **vérifié**.\nCommencez par la **tablette** de Dr B.' },
  ],
  intro: [
    ['narr', 'Lundi, 8 h 02. Salle de TD. Les étudiants sont là, les copies aussi. Dr B., lui, n\'est pas là. En vingt ans, il n\'a jamais été en retard.'],
    ['narr', 'Sur son bureau : un café, une tablette verrouillée, une pile de copies… et quelque chose qui clignote dessous.'],
    ['goal', 'Fouille le bureau de Dr B. Touche les objets pour les examiner.'],
  ],

  // Objets à trouver avant la première énigme
  pickups: {
    crayon: { scene: 'salle', obj: 'pot', tool: 'crayon', lines: [['narr', 'Un crayon, dans le pot de Dr B. Indispensable : les calculs « de tête » font beaucoup de dégâts.'], ['goal', 'Quelque chose clignote sous la pile de copies…']] },
    sigma: {
      scene: 'salle', obj: 'copies', tool: 'sigma', lines: [
        ['sigma', 'Ah. Des étudiants. Super.'],
        ['sigma', 'Je suis SIGMA, la calculatrice de Dr B. Il a été enlevé ce matin. Par l\'Approximateur, une IA qui pense que π = 3. Oui, c\'est grave.'],
        ['sigma', 'Dr B. a caché des indices partout, et chaque indice se mérite par un calcul. Moi, je calcule. Vous, vous réfléchissez. Enfin… on va essayer.'],
        ['sigma', 'Tout ce que vous trouverez sera noté dans le carnet. Et si vous calez, il y a la bibliothèque. Ce n\'est pas de la triche, c\'est apprendre.'],
        ['goal', 'Commence par la tablette de Dr B.'],
      ],
    },
  },

  puzzles: [
    {
      id: '1.1', scene: 'salle', obj: 'tablette', title: 'La tablette verrouillée', notion: 'puissances',
      needs: ['sigma'],
      story: () => 'Post-it de Dr B. sur la tablette :\n**« Mon code ? E en notation scientifique. La mantisse, puis l\'exposant. »**',
      postits: (g) => [`$E = \\dfrac{(${g.e1.u} \\times ${pw(g.e1.p)})(${g.e1.v} \\times ${pw(g.e1.q)})^{2}}{${g.e1.w} \\times ${pw(g.e1.r)}}$`, 'But : $E = a \\times 10^{n}$ avec $1 \\le a < 10$'],
      statement: (g) => sec({
        ctx: 'Le code de la tablette est caché dans ce nombre :',
        data: [`$$E = \\dfrac{(${g.e1.u} \\times ${pw(g.e1.p)}) \\times (${g.e1.v} \\times ${pw(g.e1.q)})^{2}}{${g.e1.w} \\times ${pw(g.e1.r)}}$$`],
        find: 'Écrire $E$ en notation scientifique, c\'est-à-dire sous la forme $a \\times 10^{n}$ avec $1 \\le a < 10$ ($a$ est la <b>mantisse</b>, $n$ l\'<b>exposant</b>, un entier relatif).',
        form: 'Donnez $a$ exactement (exemple : 4,5) et $n$ (exemple : −3). Calculatrice inutile : tout se fait avec les règles des puissances.',
      }),
      inputs: [{ key: 'a', label: 'Mantisse a' }, { key: 'n', label: 'Exposant n' }],
      check: (v, g) => close(parseNum(v.a), g.e1.mant, { abs: 1e-6 }) && parseNum(v.n) === g.e1.exp,
      partial: (v, g) => close(parseNum(v.a) * 10 ** parseNum(v.n), g.e1.mant * 10 ** g.e1.exp, { rel: 1e-6 }) ? 'La valeur est juste, mais ce n\'est pas la notation scientifique : il faut 1 ≤ a < 10.' : null,
      hints: [
        'Notion : les règles de calcul sur les puissances et la notation scientifique (bibliothèque, fiche « Puissances »).',
        'Séparez les nombres et les puissances de 10. Attention : le carré porte sur tout le contenu de la parenthèse, le 10 compris.',
        (g) => `Partie numérique : ${g.e1.u} × ${g.e1.v}² ÷ ${g.e1.w}. Exposant : ${g.e1.p} + 2 × (${g.e1.q}) − (${g.e1.r}). Puis remettez la mantisse entre 1 et 10.`,
      ],
      success: [['sigma', '**La tablette s\'allume !** Message de Dr B., enregistré à 7 h 01 :'], ['drb', '« L\'Approximateur a piraté **l\'horloge** et **le digicode** du sous-sol.\nLes clés sont dans **mon tiroir**.\nEt vérifiez vos signes ! »']],
    },
    {
      id: '1.2', scene: 'salle', obj: 'tiroir', title: 'Le tiroir à deux cadrans', notion: 'second-degre',
      story: () => 'Le tiroir est fermé par **deux cadrans**.\nÉtiquette de l\'Approximateur : « Les cadrans = **les racines**. J\'ai même factorisé pour vous. De rien. »',
      postits: (g) => [`$P(x) = ${poly(g.e2.a, g.e2.b, g.e2.c)}$`, 'La factorisation de l\'Approximateur est <b>fausse</b>', 'But : les 2 solutions de $P(x) = 0$'],
      statement: (g) => sec({
        data: [`On considère le trinôme : $$P(x) = ${poly(g.e2.a, g.e2.b, g.e2.c)}$$`, `L\'Approximateur affirme que : $$P(x) = ${fac(g.e2.a, g.e2.wrong[0], g.e2.wrong[1])}$$ <b>Attention : cette factorisation contient une erreur.</b>`],
        find: 'Résoudre l\'équation $P(x) = 0$ : les deux solutions sont les réglages des deux cadrans.',
        form: 'Donnez d\'abord la plus petite solution, puis la plus grande (ce sont des entiers).',
      }),
      inputs: [{ key: 'x1', label: 'Plus petite racine' }, { key: 'x2', label: 'Plus grande racine' }],
      check: (v, g) => parseNum(v.x1) === g.e2.lo && parseNum(v.x2) === g.e2.hi,
      partial: (v, g) => (parseNum(v.x1) === g.e2.hi && parseNum(v.x2) === g.e2.lo) ? 'Les bonnes valeurs, dans le mauvais ordre.' : (parseNum(v.x1) === g.e2.wrong[0] && parseNum(v.x2) === -g.e2.wrong[1]) || (parseNum(v.x1) === Math.min(...g.e2.wrong) && parseNum(v.x2) === Math.max(...g.e2.wrong)) ? 'Vous avez cru l\'Approximateur. Redéveloppez sa factorisation.' : null,
      hints: [
        'Notion : équation du second degré, discriminant et factorisation (fiche « Second degré »).',
        'Développez la factorisation proposée et comparez au trinôme : le terme en x ne colle pas. Calculez plutôt Δ = b² − 4ac.',
        (g) => `Δ = (${g.e2.b})² − 4 × (${g.e2.a}) × (${g.e2.c}) = ${g.e2.b ** 2 - 4 * g.e2.a * g.e2.c}. Puis x = (−b ± √Δ) / (2a).`,
      ],
      reward: 'regle',
      success: [['sigma', '**Le tiroir s\'ouvre !**\nDedans : une **règle graduée** 📏 et un mot de Dr B. :\n« Mon casier : **rangée x, colonne y**. »']],
    },
    {
      id: '1.3', scene: 'salle', obj: 'casiers', title: 'Les casiers', notion: 'systemes',
      story: () => 'Mot de Dr B. :\n**« Les clés sont dans mon casier, rangée x, colonne y. »**\nPas en clair : l\'Approximateur lit par-dessus son épaule.',
      postits: (g) => [`$${g.e3.a1}x + ${g.e3.b1}y = ${g.e3.c1}$`, `$${g.e3.a2}x - ${g.e3.b2}y = ${g.e3.c2}$`, '$x$ = rangée, $y$ = colonne, entiers de 1 à 9'],
      statement: (g) => sec({
        ctx: 'Le mur compte des casiers numérotés par rangée $x$ et colonne $y$ (entiers de 1 à 9).',
        data: [`« ${g.e3.a1} fois la rangée plus ${g.e3.b1} fois la colonne font ${g.e3.c1}. »`, `« ${g.e3.a2} fois la rangée moins ${g.e3.b2} fois la colonne font ${fmt(g.e3.c2)}. »`, `Autrement dit : $$\\begin{cases} ${g.e3.a1}x + ${g.e3.b1}y = ${g.e3.c1} \\\\ ${g.e3.a2}x - ${g.e3.b2}y = ${g.e3.c2} \\end{cases}$$`],
        find: 'Résoudre le système pour trouver la rangée $x$ et la colonne $y$ du casier.',
        form: 'Donnez $x$ puis $y$.',
      }),
      inputs: [{ key: 'x', label: 'Rangée x' }, { key: 'y', label: 'Colonne y' }],
      check: (v, g) => parseNum(v.x) === g.e3.x && parseNum(v.y) === g.e3.y,
      partial: (v, g) => (parseNum(v.x) === g.e3.y && parseNum(v.y) === g.e3.x) ? 'Rangée et colonne inversées. Classique.' : null,
      hints: [
        'Notion : systèmes de deux équations à deux inconnues (fiche « Systèmes »).',
        'Combinaison : multipliez les équations pour que les y disparaissent quand on les additionne.',
        (g) => `Multipliez la 1re par ${g.e3.b2} et la 2e par ${g.e3.b1}, puis additionnez : ${g.e3.a1 * g.e3.b2 + g.e3.a2 * g.e3.b1}x = ${g.e3.c1 * g.e3.b2 + g.e3.c2 * g.e3.b1}.`,
      ],
      success: [['sigma', '**Casier ouvert !** Une feuille de Dr B. :\n« **4 robots** m\'ont vu partir. **Un seul ment** : c\'est le complice. »']],
    },
    {
      id: '1.4', scene: 'salle', obj: 'robots', title: 'L\'interrogatoire', notion: 'logique', kind: 'liars',
      story: () => '**4 robots** ont vu Dr B. partir.\nL\'un d\'eux est **le complice**… et c\'est **le seul à mentir**.',
      postits: () => ['<b>1 seul</b> robot ment', 'Le menteur = le complice', 'Les 3 autres disent vrai'],
      statement: (g) => sec({
        ctx: '<b>Règle :</b> exactement un robot ment (sa phrase est fausse) et c\'est le complice. Les trois autres disent la vérité.',
        data: g.e4.stmts.map((s, i) => `<b>${ROBOTS[i]}</b> : « ${sayText(s, i)} »`),
        find: 'Quel robot est le complice ?',
        form: 'Touchez le robot complice, dans le décor ou dans la liste ci-dessous.',
      }),
      check: (v, g) => +v.pick === g.e4.liar,
      hints: [
        'Supposez qu\'un robot est le menteur, puis vérifiez si les trois autres disent bien vrai.',
        'Testez les quatre hypothèses une par une. Une seule tient debout.',
        (g) => `Ce n\'est pas ${ROBOTS[(g.e4.liar + 1) % 4]}, ni ${ROBOTS[(g.e4.liar + 2) % 4]}.`,
      ],
      reward: 'rapporteur',
      success: [['robot', '**Bon, d\'accord. C\'est moi.**\nL\'Approximateur m\'a promis des arrondis à vie. Tenez, son **rapporteur** 📐.'], ['robot', 'Il a reprogrammé **l\'horloge de la salle**. Elle sait à quelle heure il est passé.']],
    },
    {
      id: '1.5', scene: 'salle', obj: 'horloge', title: 'L\'horloge piratée', notion: 'exp-ln',
      story: () => 'À l\'instant de l\'enlèvement, l\'Approximateur a lancé **un compteur** sur l\'horloge.\nUn compteur, ça **se calcule**.',
      postits: (g) => ['$f(t) = a + b\\,e^{-kt}$', `$a = ${g.e5.a}$`, `7 h 50 : $f = ${tex(g.e5.f1)}$`, `8 h 00 : $f = ${tex(g.e5.f2)}$`, 'But : $k$ (4 décimales)'],
      statement: (g) => sec({
        data: [`La valeur du compteur suit $f(t) = a + b\\,e^{-kt}$, où $t$ est le temps en minutes écoulé <b>depuis l\'enlèvement</b>, et $b > 0$, $k > 0$.`, `La valeur limite est $a = ${g.e5.a}$.`, `Deux relevés sont affichés : <table class="data"><tr><th>Heure</th><td>7 h 50</td><td>8 h 00</td></tr><tr><th>Valeur de $f$</th><td>${fmt(g.e5.f1)}</td><td>${fmt(g.e5.f2)}</td></tr></table>`, 'On ne connaît ni $b$ ni l\'heure de l\'enlèvement, mais on sait que les deux relevés sont séparés de 10 minutes.'],
        find: 'La constante $k$ (en min⁻¹).',
        form: 'Donnez $k$ arrondi au dix-millième (4 chiffres après la virgule, exemple : 0,0312).',
      }),
      inputs: [{ key: 'k', label: 'k (min⁻¹)' }],
      check: (v, g) => close(parseNum(v.k), g.e5.k, { rel: 0.02, abs: 0.00006 }),
      partial: (v, g) => close(parseNum(v.k), -g.e5.k, { rel: 0.02 }) ? 'Le signe. k est positif ici : la décroissance est déjà dans le « − ».' : null,
      hints: [
        'Notion : fonction exponentielle et logarithme (fiche « Exponentielle et ln »).',
        'Faites le quotient (f₁ − a) / (f₂ − a) : le b disparaît, il reste une exponentielle de k × (durée entre les relevés).',
        (g) => `(f₁ − a)/(f₂ − a) = e^(10k), donc k = ln(${fmt(g.e5.f1 - g.e5.a)} / ${fmt(g.e5.f2 - g.e5.a)}) / 10.`,
      ],
      success: [['sigma', '**k est dans le carnet.**\nIl ne manque plus que… **l\'heure**.']],
      carnet: (g) => ({ k: `k ≈ ${fmt(g.e5.k, 4)} min⁻¹` }),
    },
    {
      id: '1.6', scene: 'salle', obj: 'horloge', title: 'L\'heure de l\'enlèvement', notion: 'exp-ln',
      story: () => 'Dans les menus de l\'horloge : la **valeur du compteur au lancement**.\nOn peut remonter le temps.',
      postits: (g) => [`$a = ${g.e5.a}$, $k \\approx ${tex(g.e5.k, 4)}$`, `$f(0) = ${tex(g.e5.f0)}$`, `${fmtTime(g.e6.R)} : $f = ${tex(g.e6.f)}$`, 'But : l\'heure de l\'enlèvement (± 2 min)'],
      statement: (g) => sec({
        data: [`Même compteur : $f(t) = a + b\\,e^{-kt}$, avec $a = ${g.e5.a}$ et le $k$ trouvé à l\'énigme précédente (il est dans le carnet).`, `Au lancement ($t = 0$, instant de l\'enlèvement) : $f(0) = ${tex(g.e5.f0)}$.`, `À ${fmtTime(g.e6.R)}, le compteur valait $${tex(g.e6.f)}$.`],
        find: '1) La valeur de $b$. 2) La durée $t$ écoulée entre l\'enlèvement et ' + fmtTime(g.e6.R) + ', en résolvant $f(t) = ' + tex(g.e6.f) + '$. 3) L\'heure de l\'enlèvement.',
        form: 'Donnez l\'heure de l\'enlèvement, à 2 minutes près. Sur le clavier, tapez par exemple 7 h 25 avec la touche h.',
      }),
      inputs: [{ key: 't', label: 'Heure (ex. 7 h 25)', kind: 'time' }],
      check: (v, g) => close(parseTime(v.t), g.e6.T, { abs: 2 }),
      partial: (v, g) => { const p = parseNum(v.t); return close(p, g.e6.t2, { abs: 2 }) ? 'Ça, c\'est la durée écoulée depuis l\'enlèvement. On demande l\'heure.' : null; },
      hints: [
        'Notion : résoudre une équation avec une exponentielle en passant au logarithme.',
        'f(0) = a + b donne b. Ensuite résolvez a + b e^(−kt) = valeur relevée : t = ln(b / (f − a)) / k.',
        (g) => `b = ${fmt(g.e5.f0 - g.e5.a)}. La durée est d\'environ ${Math.round(g.e6.t2 / 5) * 5} minutes… à vous d\'être plus précis, puis de remonter le temps depuis ${fmtTime(g.e6.R)}.`,
      ],
      success: [['sigma', (g) => `**Dr B. a été enlevé à ${fmtTime(g.K1)}.**\nJe note : K1 = ${g.K1} (minutes après minuit).`], ['sigma', 'Le robot a parlé du **sous-sol**. Le plan est punaisé **au tableau**.']],
      carnet: (g) => ({ K1: `K1 = ${g.K1} (heure de l\'enlèvement, en minutes)` }),
    },
    {
      id: '1.7', scene: 'salle', obj: 'plan', title: 'Le plan du sous-sol', notion: 'produit-scalaire', kind: 'measure',
      needs: ['regle', 'rapporteur'],
      story: () => '**Plan du sous-sol.** Dr B. a été emmené de A à B, puis vers C.\nLe code de la porte = **la distance AC**… mais les longueurs ont été effacées.',
      postits: () => ['Échelle : <b>1 cm ↔ 2 m</b>', 'Mesurer $BA$, $BC$, $\\widehat{ABC}$', 'But : $AC$ en m (± 2 %)'],
      statement: () => sec({
        data: ['Le plan est à l\'échelle : <b>1 cm sur le plan représente 2 m en réalité</b>.', 'La règle 📏 mesure une longueur sur le plan (touchez deux points) ; le rapporteur 📐 mesure un angle (touchez trois points : un côté, le sommet, l\'autre côté).'],
        find: '1) Mesurer $BA$ et $BC$ sur le plan, et l\'angle $\\widehat{ABC}$. 2) Convertir les longueurs en mètres. 3) <b>Calculer</b> la distance réelle $AC$ (le triangle n\'est pas rectangle).',
        form: 'Donnez $AC$ en mètres, à 2 % près.',
      }),
      inputs: [{ key: 'ac', label: 'AC (m)' }],
      check: (v, g) => close(parseNum(v.ac), g.e7.AC, { rel: 0.02 }),
      partial: (v, g) => { const x = parseNum(v.ac); return close(x, g.e7.L1 + g.e7.L2, { rel: 0.02 }) ? 'On ne va pas en ligne droite de A à C en passant par B. Et non, on n\'additionne pas des longueurs de côtés.' : close(x, Math.hypot(g.e7.L1, g.e7.L2), { rel: 0.02 }) ? 'Pythagore ? Le triangle n\'est pas rectangle. Regardez l\'angle en B.' : null; },
      hints: [
        'Notion : produit scalaire et théorème d\'Al-Kashi (fiche « Produit scalaire »).',
        'Touchez la règle puis deux points pour mesurer, le rapporteur puis trois points pour l\'angle.',
        'AC² = BA² + BC² − 2 × BA × BC × cos(B). Calculatrice en degrés !',
      ],
      success: [['sigma', (g) => `**AC = ${fmt(g.K2, 2)} m.** Joli.\nK2 est dans le carnet.`], ['sigma', 'La porte du fond mène au **sous-sol**.\nÉvidemment, elle a un **digicode**.']],
      carnet: (g) => ({ K2: `K2 = AC ≈ ${fmt(g.K2, 3)} m` }),
    },
    {
      id: '1.8', scene: 'salle', obj: 'porte', title: 'Le digicode', notion: 'logique', kind: 'pipes',
      story: () => 'Le **digicode** du sous-sol a été débranché.\nIl faut le **recâbler**.',
      postits: () => ['Relier <b>IN</b> à <b>OUT</b>', 'Toucher = tourner d\'un quart de tour'],
      statement: () => sec({
        ctx: 'Chaque tuile est un morceau de câble. Touchez une tuile pour la faire tourner d\'un quart de tour.',
        find: 'Former un chemin continu qui relie l\'entrée <b>IN</b> (à gauche) à la sortie <b>OUT</b> (à droite).',
        form: 'Le circuit s\'allume en vert dès qu\'il est fermé. Toutes les tuiles ne servent pas.',
      }),
      check: (v) => v.solved === true,
      hints: ['Partez de l\'entrée et avancez tuile par tuile.', 'Les tuiles en bordure ne doivent pas pointer vers l\'extérieur, sauf l\'entrée et la sortie.', 'Le circuit n\'a pas besoin d\'utiliser toutes les tuiles.'],
      success: [['sigma', '**Bip. Porte ouverte !**\nLe couloir du sous-sol. Ça sent le carton… et le complot.']],
      unlockScene: 'couloir',
    },
    {
      id: '1.9', scene: 'couloir', obj: 'carton', title: 'La boîte de l\'Approximateur', notion: 'derivation',
      story: () => 'Un carton et une note de l\'Approximateur :\n« J\'ai fait **la plus grande boîte possible**. Trouvez son volume, si vous savez **dériver**. Ha. »',
      postits: (g) => [`Feuille : $${g.e9.a}$ cm × $${g.e9.b}$ cm`, 'Carrés de côté $x$ aux 4 coins', 'But : $x$ et $V_{\\max}$ (± 1 %)'],
      statement: (g) => sec({
        data: [`Une feuille de carton rectangulaire de $${g.e9.a}$ cm sur $${g.e9.b}$ cm.`, 'On découpe un carré de côté $x$ (en cm) à chacun des <b>4 coins</b> (en rouge), puis on replie les bords le long des pointillés : on obtient une <b>boîte sans couvercle</b> de hauteur $x$.', boxDiagram(g.e9.a, g.e9.b)],
        find: '1) Exprimer le volume $V(x)$ de la boîte. 2) Trouver la valeur de $x$, entre 0 et ' + fmt(g.e9.a / 2, 1) + ' cm, qui rend ce volume maximal. 3) Calculer ce volume maximal.',
        form: 'Donnez $x$ (en cm) et le volume maximal (en cm³), à 1 % près.',
      }),
      inputs: [{ key: 'x', label: 'x (cm)' }, { key: 'V', label: 'Volume max (cm³)' }],
      check: (v, g) => close(parseNum(v.x), g.e9.x, { rel: 0.01 }) && close(parseNum(v.V), g.e9.V, { rel: 0.01 }),
      partial: (v, g) => close(parseNum(v.x), g.e9.x, { rel: 0.01 }) ? 'x est juste. Le volume, en revanche…' : null,
      hints: [
        'Notion : dérivation et recherche d\'un maximum (fiche « Dérivation »).',
        (g) => `V(x) = x(${g.e9.a} − 2x)(${g.e9.b} − 2x), avec 0 < x < ${g.e9.a / 2}. Développez puis dérivez : V'(x) est un trinôme.`,
        (g) => `V'(x) = 12x² − ${4 * (g.e9.a + g.e9.b)}x + ${g.e9.a * g.e9.b}. Gardez la racine qui est dans l'intervalle.`,
      ],
      success: [['sigma', (g) => `**Volume maximal : ${fmt(g.K3, 1)} cm³.**\nK3 au carnet. L\'Approximateur va être vexé.`]],
      carnet: (g) => ({ K3: `K3 = volume max ≈ ${fmt(g.K3, 1)} cm³` }),
    },
    {
      id: '1.10', scene: 'couloir', obj: 'terminal', title: 'Le journal du digicode', notion: 'regression',
      story: () => 'Le vieux terminal affiche **le journal du digicode**.\nAu feutre, Dr B. : « Prolongez la tendance jusqu\'à **x = 20**. »',
      postits: (g) => [`$x$ : ${g.e10.xs.join(' ; ')}`, `$y$ : ${g.e10.ys.map((y) => fmt(y, 1)).join(' ; ')}`, 'But : $y$ pour $x = 20$ (± 1 %)'],
      statement: (g) => sec({
        data: [`Le journal donne 6 couples $(x\\,;\\,y)$ : <table class="data"><tr><th>$x$</th>${g.e10.xs.map((x) => `<td>${x}</td>`).join('')}</tr><tr><th>$y$</th>${g.e10.ys.map((y) => `<td>${fmt(y, 1)}</td>`).join('')}</tr></table>`, 'Les points sont presque alignés.'],
        find: '1) L\'équation $y = ax + b$ de la droite d\'ajustement par la méthode des moindres carrés (régression de $y$ en $x$). 2) La valeur de $y$ prévue par cette droite pour $x = 20$.',
        form: 'Donnez la valeur de $y$ pour $x = 20$, à 1 % près. Le mode statistique de la calculatrice est autorisé.',
      }),
      inputs: [{ key: 'y', label: 'y estimé pour x = 20' }],
      check: (v, g) => close(parseNum(v.y), g.e10.Y, { rel: 0.01 }),
      hints: [
        'Notion : ajustement affine par les moindres carrés (fiche « Régression »).',
        'a = cov(x, y) / var(x), puis b = ȳ − a x̄. La droite passe par le point moyen.',
        (g) => `x̄ = 7, ȳ ≈ ${fmt(g.e10.ys.reduce((s, v) => s + v, 0) / 6, 3)}. Il reste a, puis y = a × 20 + b.`,
      ],
      success: [['sigma', '**Le terminal affiche : « Badges → trousseaux ».**\nIl y en a trois, au mur.']],
    },
    {
      id: '1.11', scene: 'couloir', obj: 'badges', title: 'Les trousseaux de badges', notion: 'probabilites',
      story: () => '**3 trousseaux de badges.** Le n° 3 est celui de **l\'Approximateur**.\nUn seul badge suffit pour ouvrir la dernière porte.',
      postits: (g) => [`Badges : ${g.e11.n.join(' / ')}`, `Qui ouvrent : ${g.e11.o.join(' / ')}`, 'Chaque trousseau : proba 1/3', 'But : $P(T_3 \\mid \\text{ouvre})$'],
      statement: (g) => sec({
        data: [`<table class="data"><tr><th></th><th>T1</th><th>T2</th><th>T3</th></tr><tr><th>Nombre de badges</th>${g.e11.n.map((n) => `<td>${n}</td>`).join('')}</tr><tr><th>Dont badges qui ouvrent</th>${g.e11.o.map((n) => `<td>${n}</td>`).join('')}</tr></table>`, 'On choisit un trousseau au hasard (chacun avec la probabilité 1/3), puis un badge au hasard dans ce trousseau (tous ses badges ont la même chance d\'être tirés).', 'On constate que le badge tiré <b>ouvre</b> la porte.'],
        find: 'La probabilité que ce badge provienne du trousseau 3, sachant qu\'il ouvre la porte.',
        form: 'Donnez la probabilité arrondie au millième (exemple : 0,375) ou sous forme de fraction (exemple : 3/8).',
      }),
      inputs: [{ key: 'p', label: 'Probabilité' }],
      check: (v, g) => close(parseNum(v.p), g.e11.P, { abs: 0.005 }),
      partial: (v, g) => { const x = parseNum(v.p); return close(x, g.e11.o[2] / g.e11.n[2], { abs: 0.005 }) ? 'Ça, c\'est P(ouvre | trousseau 3). On demande l\'inverse : P(trousseau 3 | ouvre).' : close(x, g.e11.o[2] / g.e11.n[2] / 3, { abs: 0.005 }) ? 'Ça, c\'est P(trousseau 3 et ouvre). Il faut encore diviser par P(ouvre).' : null; },
      hints: [
        'Notion : probabilités conditionnelles et formule de Bayes (fiche « Probabilités »).',
        'Faites un arbre : 1/3 pour chaque trousseau, puis la proportion de badges qui ouvrent. P(ouvre) = somme des trois branches.',
        'P(T₃ | O) = P(T₃ ∩ O) / P(O).',
      ],
      success: [['sigma', (g) => `**P = ${fmt(g.e11.P, 3)}.** K4 = ${g.K4}.\nLes **quatre clés** sont au carnet. Direction la **dernière porte** ★.`]],
      carnet: (g) => ({ K4: `K4 = ${g.K4} (probabilité × 1000)` }),
      final: true,
    },
  ],

  outro: [
    ['narr', 'La dernière porte s\'ouvre sur **un écran**.\nUne grille de nombres défile… puis une signature : **« L\'Approximateur »**.'],
    ['sigma', '**Un message chiffré. Avec une matrice.** Évidemment.'],
    ['drb', '« Gardez **K1, K2, K3, K4** précieusement.\nEt apprenez **les matrices**. Vite. »'],
  ],
};
