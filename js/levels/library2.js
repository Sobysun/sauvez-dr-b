// Fiches des mondes 2 à 6.
export const LIBRARY2 = {
  matrices: { title: 'Matrices 2×2', body: `<p><b>Produit</b> : $\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}\\begin{pmatrix} x \\\\ y \\end{pmatrix} = \\begin{pmatrix} ax + by \\\\ cx + dy \\end{pmatrix}$ (ligne × colonne).</p>
<p><b>Déterminant</b> : $\\det\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc$. La matrice est inversible si et seulement si $\\det \\neq 0$.</p>
<p><b>Inverse</b> : $\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}^{-1} = \\dfrac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$.</p>
<p><b>Contrôle</b> : $A A^{-1} = I = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$. Si $Y = AX$, alors $X = A^{-1}Y$.</p>
<p><b>Piège</b> : en général $AB \\neq BA$.</p>` },
  systemes3: { title: 'Systèmes 3×3 (pivot de Gauss)', body: `<p><b>Principe</b> : on combine les lignes pour faire apparaître des zéros sous la diagonale, sans changer les solutions.</p>
<ol><li>Choisir une ligne pivot (coefficient de $x$ non nul, idéalement 1).</li><li>Éliminer $x$ des deux autres lignes : $L_i \\leftarrow L_i - \\lambda L_1$.</li><li>Recommencer avec $y$ sur le système 2×2 restant.</li><li>Remonter : $z$, puis $y$, puis $x$.</li></ol>
<p><b>Contrôle</b> : remplacer la solution dans <b>les trois</b> équations de départ.</p>` },
  rotation: { title: 'Rotations du plan', body: `<p>La rotation de centre $O$ et d'angle $\\theta$ (sens direct, inverse des aiguilles d'une montre) a pour matrice</p>
$$R_\\theta = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$$
<p>donc $x' = x\\cos\\theta - y\\sin\\theta$, $y' = x\\sin\\theta + y\\cos\\theta$.</p>
<p><b>Propriétés</b> : $\\det R_\\theta = 1$, les distances sont conservées, $R_\\theta^{-1} = R_{-\\theta}$.</p>
<p><b>Contrôle</b> : $x'^2 + y'^2 = x^2 + y^2$.</p>` },
  integrales: { title: 'Intégrales et aires', body: `<p>Si $F' = f$ sur $[a ; b]$ : $\\displaystyle\\int_a^b f(x)\\,dx = F(b) - F(a)$.</p>
<p><b>Aire entre deux courbes</b> : si $f \\ge g$ sur $[a ; b]$, $\\mathcal A = \\int_a^b (f - g)\\,dx$.</p>
<p><b>Méthode</b> : 1) résoudre $f(x) = g(x)$ pour les bornes ; 2) vérifier qui est au-dessus ; 3) intégrer la différence.</p>
<p><b>Primitives usuelles</b> : $x^n \\to \\dfrac{x^{n+1}}{n+1}$ ; $e^{ax} \\to \\dfrac{e^{ax}}{a}$ ; $\\dfrac{1}{x} \\to \\ln|x|$.</p>` },
  ipp: { title: 'Intégration par parties', body: `$$\\int_a^b u\\,v'\\,dx = \\big[u\\,v\\big]_a^b - \\int_a^b u'\\,v\\,dx$$
<p><b>Choix</b> : dériver ce qui se simplifie ($u$ = polynôme, $\\ln$), intégrer ce qui se primitive facilement ($v'$ = exponentielle, $\\sin$, $\\cos$).</p>
<p><b>Exemple</b> : $\\int_0^1 x e^{x}\\,dx = [x e^x]_0^1 - \\int_0^1 e^x\\,dx = e - (e - 1) = 1$.</p>` },
  'valeur-moyenne': { title: 'Valeur moyenne', body: `<p>La valeur moyenne de $f$ sur $[a ; b]$ est</p>$$\\mu = \\frac{1}{b - a}\\int_a^b f(x)\\,dx.$$
<p><b>Interprétation</b> : le rectangle de base $[a ; b]$ et de hauteur $\\mu$ a la même aire que le domaine sous la courbe.</p>
<p><b>Piège</b> : ne pas oublier de diviser par la longueur $b - a$.</p>` },
  'valeurs-propres': { title: 'Valeurs et vecteurs propres', body: `<p>$\\lambda$ est valeur propre de $A$ s'il existe $\\vec u \\neq \\vec 0$ avec $A\\vec u = \\lambda \\vec u$.</p>
<p><b>Calcul</b> : les valeurs propres sont les racines du polynôme caractéristique $\\det(A - \\lambda I) = 0$. Pour une 2×2 : $\\lambda^2 - (\\mathrm{tr}A)\\lambda + \\det A = 0$.</p>
<p><b>Vecteurs propres</b> : résoudre $(A - \\lambda I)\\vec u = \\vec 0$.</p>
<p><b>Contrôles</b> : $\\lambda_1 + \\lambda_2 = \\mathrm{tr}A$ et $\\lambda_1\\lambda_2 = \\det A$. Une matrice symétrique réelle a des valeurs propres réelles.</p>` },
  diagonalisation: { title: 'Diagonalisation et puissances', body: `<p>Si $A$ a deux valeurs propres distinctes, $A = P D P^{-1}$ avec $D = \\begin{pmatrix} \\lambda_1 & 0 \\\\ 0 & \\lambda_2 \\end{pmatrix}$ et $P$ formée des vecteurs propres (en colonnes).</p>
<p><b>Puissances</b> : $A^n = P D^n P^{-1}$ et $D^n = \\begin{pmatrix} \\lambda_1^n & 0 \\\\ 0 & \\lambda_2^n \\end{pmatrix}$.</p>
<p><b>Astuce</b> : pour une petite puissance, on peut aussi élever au carré plusieurs fois ($A^4 = (A^2)^2$).</p>` },
  ed1: { title: 'Équations différentielles d\'ordre 1', body: `<p><b>Homogène</b> : $y' + ay = 0 \\iff y(t) = C e^{-at}$, avec $C = y(0)$.</p>
<p><b>Second membre</b> : solution générale = solution homogène + une solution particulière.</p>
<ul><li>Constante $b$ : $y_p = \\dfrac{b}{a}$, donc $y = \\dfrac{b}{a} + Ce^{-at}$.</li>
<li>$\\cos(\\omega t)$ : chercher $y_p = \\alpha\\cos\\omega t + \\beta\\sin\\omega t$ et identifier ; amplitude $\\dfrac{1}{\\sqrt{a^2 + \\omega^2}}$.</li></ul>
<p><b>Méthode</b> : la constante $C$ se trouve <b>à la fin</b>, avec la condition initiale appliquée à la solution générale complète.</p>` },
  ed2: { title: 'Équations différentielles d\'ordre 2', body: `<p>$y'' + py' + qy = 0$. Équation caractéristique : $r^2 + pr + q = 0$, $\\Delta = p^2 - 4q$.</p>
<ul><li>$\\Delta > 0$ : $y = Ae^{r_1 t} + Be^{r_2 t}$.</li><li>$\\Delta = 0$ : $y = (A + Bt)e^{rt}$.</li>
<li>$\\Delta < 0$, $r = -\\alpha \\pm i\\beta$ : $y = e^{-\\alpha t}(A\\cos\\beta t + B\\sin\\beta t)$ (pseudo-périodique).</li></ul>
<p><b>Conditions initiales</b> : $y(0)$ et $y'(0)$ donnent $A$ et $B$.</p>` },
  suites: { title: 'Suites', body: `<ul><li><b>Arithmétique</b> : $u_{n+1} = u_n + r$, $u_n = u_0 + nr$ (différences constantes).</li>
<li><b>Géométrique</b> : $u_{n+1} = q\\,u_n$, $u_n = u_0 q^n$ (quotients constants).</li>
<li><b>Arithmético-géométrique</b> : $u_{n+1} = a u_n + b$.</li></ul>
<p><b>Méthode</b> : calculer les différences, puis les quotients ; si rien n'est constant, chercher $u_{n+1}$ en fonction de $u_n$.</p>` },
  'plusieurs-variables': { title: 'Fonctions de plusieurs variables', body: `<p><b>Dérivée partielle</b> : $\\dfrac{\\partial f}{\\partial x}$ se calcule en dérivant par rapport à $x$, $y$ étant traité comme une constante.</p>
<p><b>Gradient</b> : $\\overrightarrow{\\nabla f} = \\left(\\dfrac{\\partial f}{\\partial x} ; \\dfrac{\\partial f}{\\partial y}\\right)$, direction de la plus forte croissance.</p>
<p><b>Différentielle</b> : $df = \\dfrac{\\partial f}{\\partial x}dx + \\dfrac{\\partial f}{\\partial y}dy$ ; pour un petit déplacement, $\\Delta f \\approx df$.</p>
<p><b>Laplacien</b> : $\\Delta f = \\dfrac{\\partial^2 f}{\\partial x^2} + \\dfrac{\\partial^2 f}{\\partial y^2}$.</p>` },
  differentielle: { title: 'Différentielle totale', body: `<p>$$df = \\frac{\\partial f}{\\partial x}\\,dx + \\frac{\\partial f}{\\partial y}\\,dy$$</p><p>Pour de petites variations $dx$ et $dy$, la variation réelle de $f$ est très proche de $df$ (approximation affine).</p><p><b>Piège</b> : respecter le signe des déplacements.</p>` },
  extremums: { title: 'Extremums à deux variables', body: `<p><b>Point critique</b> : $\\dfrac{\\partial f}{\\partial x} = \\dfrac{\\partial f}{\\partial y} = 0$.</p>
<p><b>Nature</b> (notations de Monge) : $r = f''_{xx}$, $s = f''_{xy}$, $t = f''_{yy}$ au point critique.</p>
<ul><li>$rt - s^2 > 0$ et $r > 0$ : minimum local.</li><li>$rt - s^2 > 0$ et $r < 0$ : maximum local.</li><li>$rt - s^2 < 0$ : point col (selle).</li><li>$rt - s^2 = 0$ : on ne peut pas conclure ainsi.</li></ul>` },
  'formes-exactes': { title: 'Formes différentielles exactes', body: `<p>$\\omega = P\\,dx + Q\\,dy$ est exacte s'il existe $F$ avec $dF = \\omega$, c'est-à-dire $F_x = P$, $F_y = Q$.</p>
<p><b>Critère</b> (sur un domaine sans trou) : $\\dfrac{\\partial P}{\\partial y} = \\dfrac{\\partial Q}{\\partial x}$.</p>
<p><b>Conséquence</b> : $\\int_A^B \\omega = F(B) - F(A)$, quel que soit le chemin.</p>
<p><b>Trouver F</b> : intégrer $P$ en $x$ (à une fonction de $y$ près), puis dériver en $y$ et identifier avec $Q$.</p>` },
  incertitudes: { title: 'Propagation des incertitudes', body: `<p>Pour $V = k\\,x^a y^b$ : $\\dfrac{dV}{V} = a\\dfrac{dx}{x} + b\\dfrac{dy}{y}$ (différentielle logarithmique).</p>
<ul><li><b>Majorant</b> : $\\dfrac{\\Delta V}{V} \\le |a|\\dfrac{\\Delta x}{x} + |b|\\dfrac{\\Delta y}{y}$.</li>
<li><b>Quadratique</b> (erreurs indépendantes) : $\\dfrac{\\Delta V}{V} = \\sqrt{\\left(a\\dfrac{\\Delta x}{x}\\right)^2 + \\left(b\\dfrac{\\Delta y}{y}\\right)^2}$.</li></ul>
<p>L'estimation quadratique est toujours inférieure ou égale au majorant.</p>` },
  courbes: { title: 'Courbes paramétrées', body: `<p>Une courbe $t \\mapsto (x(t), y(t))$ a pour vecteur vitesse $(x'(t), y'(t))$.</p>
<ul><li>Tangente horizontale : $y'(t) = 0$ et $x'(t) \\neq 0$.</li><li>Tangente verticale : $x'(t) = 0$ et $y'(t) \\neq 0$.</li></ul>
<p><b>Longueur d'arc</b> : $L = \\displaystyle\\int_a^b \\sqrt{x'(t)^2 + y'(t)^2}\\,dt$ (ajouter $z'^2$ dans l'espace).</p>
<p><b>Hélice</b> : $(R\\cos t, R\\sin t, ht)$. Calculatrice en radians !</p>` },
  polaires: { title: 'Coordonnées polaires', body: `<p>$x = r\\cos\\theta$, $y = r\\sin\\theta$.</p><p><b>Aire</b> balayée par $r = r(\\theta)$ entre $\\theta_1$ et $\\theta_2$ : $\\mathcal A = \\dfrac{1}{2}\\displaystyle\\int_{\\theta_1}^{\\theta_2} r(\\theta)^2\\,d\\theta$.</p>
<p><b>Linéarisation</b> : $\\cos^2 u = \\dfrac{1 + \\cos 2u}{2}$, $\\sin^2 u = \\dfrac{1 - \\cos 2u}{2}$.</p>` },
  curvilignes: { title: 'Intégrales curvilignes', body: `<p>Le long d'un chemin $\\Gamma$ paramétré par $t \\mapsto (x(t), y(t))$, $t \\in [a ; b]$ :</p>
$$\\int_\\Gamma P\\,dx + Q\\,dy = \\int_a^b \\big(P\\,x'(t) + Q\\,y'(t)\\big)\\,dt.$$
<p><b>Raccourci</b> : si la forme est exacte ($dF = \\omega$), le résultat vaut $F(\\text{fin}) - F(\\text{début})$, sans paramétrer.</p>` },
  'integrales-doubles': { title: 'Intégrales doubles', body: `<p><b>Fubini</b> sur un rectangle : $\\iint_{[a;b]\\times[c;d]} f\\,dx\\,dy = \\int_c^d\\left(\\int_a^b f(x, y)\\,dx\\right)dy$.</p>
<p><b>Domaine non rectangulaire</b> : bornes intérieures fonctions de la variable extérieure, ex. $\\int_0^a\\int_0^x f\\,dy\\,dx$. Faire un dessin !</p>
<p><b>Centre de gravité</b> (plaque homogène) : $y_G = \\dfrac{1}{\\mathcal A}\\iint y\\,dx\\,dy$ ; pour plusieurs morceaux, barycentre pondéré par les aires.</p>
<p>Demi-disque de rayon $R$ ($y \\ge 0$) : $y_G = \\dfrac{4R}{3\\pi}$.</p>` },
  'integrales-triples': { title: 'Intégrales triples', body: `<p><b>Cylindriques</b> : $x = r\\cos\\theta$, $y = r\\sin\\theta$, $z = z$, et $dV = r\\,dr\\,d\\theta\\,dz$.</p>
<p><b>Volume</b> : $V = \\iiint dV$. <b>Moment</b> par rapport à l'axe $Oz$ : $\\iiint (x^2 + y^2)\\,dV = \\iiint r^3\\,dr\\,d\\theta\\,dz$.</p>
<p><b>Piège</b> : oublier le facteur $r$ du changement de variables.</p>` },
  complexes: { title: 'Nombres complexes', body: `<p>$z = a + ib$, $i^2 = -1$. Module $|z| = \\sqrt{a^2 + b^2}$ ; argument $\\theta$ avec $\\cos\\theta = \\dfrac{a}{|z|}$, $\\sin\\theta = \\dfrac{b}{|z|}$.</p>
<p><b>Forme exponentielle</b> : $z = |z|e^{i\\theta}$ ; multiplier par $e^{i\\varphi}$ = tourner de $\\varphi$.</p>
<p><b>Racines n-ièmes</b> de $\\rho e^{i\\theta}$ : $\\rho^{1/n}e^{i(\\theta + 2k\\pi)/n}$, $k = 0, \\ldots, n - 1$.</p>
<p><b>Second degré</b>, $\\Delta < 0$ : $z = \\dfrac{-b \\pm i\\sqrt{-\\Delta}}{2a}$ (solutions conjuguées).</p>` },
  laplace: { title: 'Transformée de Laplace', body: `<p>$F(s) = \\mathcal L[f](s) = \\displaystyle\\int_0^{+\\infty} f(t)e^{-st}\\,dt$, linéaire.</p>
<p><b>Table</b> : $1 \\to \\dfrac1s$ ; $e^{-at} \\to \\dfrac{1}{s + a}$ ; $t\\,e^{-at} \\to \\dfrac{1}{(s + a)^2}$ ; $\\sin\\omega t \\to \\dfrac{\\omega}{s^2 + \\omega^2}$ ; $\\cos\\omega t \\to \\dfrac{s}{s^2 + \\omega^2}$.</p>
<p><b>Dérivées</b> : $\\mathcal L[y'] = sY - y(0)$ ; $\\mathcal L[y''] = s^2Y - sy(0) - y'(0)$.</p>
<p><b>Méthode</b> : transformer l'équation, isoler $Y(s)$, décomposer en éléments simples, revenir à $y(t)$ avec la table.</p>` },
  bezier: { title: 'Courbes de Bézier', body: `<p>Bézier cubique de points de contrôle $P_0, P_1, P_2, P_3$ :</p>
$$B(t) = (1-t)^3P_0 + 3t(1-t)^2P_1 + 3t^2(1-t)P_2 + t^3P_3, \\quad t \\in [0 ; 1].$$
<p>$B(0) = P_0$, $B(1) = P_3$ ; $B'(0) = 3(P_1 - P_0)$, $B'(1) = 3(P_3 - P_2)$.</p>
<p>Au milieu : $B\\left(\\tfrac12\\right) = \\dfrac{P_0 + 3P_1 + 3P_2 + P_3}{8}$.</p>` },
};
