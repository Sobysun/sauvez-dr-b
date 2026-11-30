// Bibliothèque : une fiche par notion. Une fiche se débloque quand la notion apparaît dans une énigme.
export const LIBRARY = {
  puissances: {
    title: 'Puissances et notation scientifique',
    body: `<p>Pour $a, b \\neq 0$ et $m, n$ entiers :</p>
$$a^m a^n = a^{m+n} \\qquad \\frac{a^m}{a^n} = a^{m-n} \\qquad (a^m)^n = a^{mn} \\qquad (ab)^n = a^n b^n$$
<p><b>Notation scientifique</b> : tout réel non nul s'écrit de façon unique $a \\times 10^n$ avec $1 \\le a < 10$.</p>
<p><b>Méthode</b> : regrouper les nombres d'un côté, les puissances de 10 de l'autre, puis ramener la mantisse entre 1 et 10.</p>
<p><b>Exemple</b> : $\\dfrac{(6 \\times 10^{4})(5 \\times 10^{-7})}{1{,}5 \\times 10^{-5}} = \\dfrac{30}{1{,}5} \\times 10^{4-7+5} = 20 \\times 10^{2} = 2 \\times 10^{3}$.</p>
<p><b>Piège</b> : $(2 \\times 10^3)^2 = 4 \\times 10^6$, pas $2 \\times 10^6$.</p>`,
  },
  'second-degre': {
    title: 'Équations du second degré',
    body: `<p>Pour $ax^2 + bx + c = 0$ avec $a \\neq 0$, on calcule $\\Delta = b^2 - 4ac$.</p>
<ul><li>$\\Delta > 0$ : deux racines $x_{1,2} = \\dfrac{-b \\pm \\sqrt{\\Delta}}{2a}$ et $ax^2+bx+c = a(x-x_1)(x-x_2)$.</li>
<li>$\\Delta = 0$ : une racine double $-\\dfrac{b}{2a}$.</li><li>$\\Delta < 0$ : pas de racine réelle.</li></ul>
<p><b>Contrôle</b> : $x_1 + x_2 = -\\dfrac{b}{a}$ et $x_1 x_2 = \\dfrac{c}{a}$. Toujours redévelopper une factorisation pour la vérifier.</p>
<p><b>Exemple</b> : $3x^2 - 5x - 2$ : $\\Delta = 49$, racines $-\\frac13$ et $2$.</p>`,
  },
  systemes: {
    title: 'Systèmes de deux équations',
    body: `<p><b>Substitution</b> : on exprime une inconnue en fonction de l'autre, puis on remplace.</p>
<p><b>Combinaison</b> : on multiplie les équations pour qu'une inconnue disparaisse en les additionnant.</p>
<p><b>Exemple</b> : $\\begin{cases}2x+3y=8\\\\5x-2y=1\\end{cases}$ : on multiplie par 2 et 3 puis on additionne : $19x = 19$, $x = 1$, puis $y = 2$.</p>
<p><b>Toujours</b> vérifier le couple trouvé dans les deux équations.</p>`,
  },
  'exp-ln': {
    title: 'Exponentielle et logarithme',
    body: `<p>$\\ln$ est la réciproque de $\\exp$ : pour $y > 0$, $e^{x} = y \\iff x = \\ln y$.</p>
$$\\ln(ab) = \\ln a + \\ln b \\qquad \\ln\\frac{a}{b} = \\ln a - \\ln b \\qquad e^{a}e^{b} = e^{a+b}$$
<p><b>Méthode</b> pour $A + B e^{-kt} = C$ : isoler l'exponentielle $e^{-kt} = \\dfrac{C-A}{B}$, puis passer au logarithme : $t = -\\dfrac{1}{k}\\ln\\dfrac{C-A}{B}$.</p>
<p><b>Astuce</b> : le quotient de deux valeurs $\\dfrac{f(t_1)-A}{f(t_2)-A} = e^{-k(t_1-t_2)}$ élimine $B$.</p>`,
  },
  'produit-scalaire': {
    title: 'Produit scalaire et Al-Kashi',
    body: `<p>$\\vec u \\cdot \\vec v = \\|\\vec u\\|\\,\\|\\vec v\\| \\cos\\theta = xx' + yy'$. Deux vecteurs sont orthogonaux si et seulement si leur produit scalaire est nul.</p>
<p><b>Théorème d'Al-Kashi</b> : dans un triangle $ABC$,</p>
$$AC^2 = BA^2 + BC^2 - 2\\,BA \\cdot BC \\cos\\widehat{B}$$
<p>Si $\\widehat B = 90^\\circ$, on retrouve Pythagore.</p>
<p><b>Réflexe</b> : vérifier que la calculatrice est en degrés.</p>`,
  },
  derivation: {
    title: 'Dérivation et optimisation',
    body: `<p>Dérivées usuelles : $(x^n)' = nx^{n-1}$, $(uv)' = u'v + uv'$.</p>
<p><b>Méthode</b> pour trouver un maximum sur un intervalle :</p>
<ol><li>écrire la fonction et son domaine utile ;</li><li>calculer la dérivée et chercher où elle s'annule ;</li><li>étudier le signe de $f'$ (tableau de variations) ;</li><li>calculer la valeur au maximum.</li></ol>
<p><b>Exemple</b> : $V(x) = x(30-2x)^2$ sur $]0;15[$ : $V'(x) = (30-2x)(30-6x)$, maximum en $x = 5$.</p>`,
  },
  regression: {
    title: 'Régression linéaire',
    body: `<p>La droite des moindres carrés $y = ax + b$ d'une série $(x_i, y_i)$ :</p>
$$a = \\frac{\\operatorname{cov}(x,y)}{V(x)} = \\frac{\\sum (x_i-\\bar x)(y_i-\\bar y)}{\\sum (x_i-\\bar x)^2} \\qquad b = \\bar y - a\\bar x$$
<p>Elle passe par le point moyen $(\\bar x, \\bar y)$. Pour estimer $y$ en dehors des données (extrapolation), on remplace $x$ dans l'équation, en restant prudent sur l'interprétation.</p>`,
  },
  probabilites: {
    title: 'Probabilités conditionnelles',
    body: `<p>$P_B(A) = P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)}$.</p>
<p><b>Probabilités totales</b> : si $T_1, T_2, T_3$ partitionnent l'univers, $P(O) = \\sum P(T_i)\\,P(O \\mid T_i)$.</p>
<p><b>Formule de Bayes</b> : $P(T_3 \\mid O) = \\dfrac{P(T_3)\\,P(O \\mid T_3)}{P(O)}$.</p>
<p><b>Réflexe</b> : dessiner l'arbre pondéré. Ne pas confondre $P(O \\mid T_3)$ et $P(T_3 \\mid O)$.</p>`,
  },
  logique: {
    title: 'Raisonner par hypothèses',
    body: `<p>Pour une énigme de logique : faire une hypothèse, en tirer toutes les conséquences, et chercher une contradiction.</p>
<p>Si une hypothèse mène à une contradiction, elle est fausse. Si une seule hypothèse tient, c'est la bonne. C'est le raisonnement par disjonction des cas.</p>`,
  },
};
import { LIBRARY2 } from './library2.js';
Object.assign(LIBRARY, LIBRARY2);
