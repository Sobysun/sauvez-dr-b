// Répliques de SIGMA. Règle : on se moque de l'erreur, jamais de la personne.
const WRONG = [
  ['Non.', 'Presque. Enfin, non.', 'Intéressant. Faux, mais intéressant.', 'L\'Approximateur aurait répondu pareil. Ce n\'est pas un compliment.'],
  ['Toujours non. Vous voulez un indice ? Il y a un bouton pour ça.', 'Ce nombre a de l\'ambition. Pas de justesse, mais de l\'ambition.', 'J\'ai vérifié trois fois. Moi, je ne me trompe pas.', 'Audacieux. Faux, mais audacieux.'],
  ['Bon. On respire, on relit l\'énoncé, et on ouvre la bibliothèque.', 'À ce stade, la fiche de la bibliothèque est votre meilleure amie. Après moi.', 'Dr B. attend. Patiemment. Dans le noir. Mais patiemment.'],
];
const WRONG_GENTLE = [
  ['Pas encore. Vérifiez le calcul.', 'Ce n\'est pas la bonne valeur.', 'Pas tout à fait.'],
  ['Toujours pas. Un indice peut aider.', 'Reprenez étape par étape.'],
  ['Prenez le temps de relire la fiche de la bibliothèque.'],
];
const RIGHT = ['Correct. Je suis presque fière.', 'Juste. Notez la date, c\'est rare.', 'Exact. Dr B. serait content.', 'Bien. Ne prenez pas la grosse tête.', 'Validé. Pas mal, pour un humain.'];
const RIGHT_GENTLE = ['Bravo, c\'est juste.', 'Exact !', 'Bien joué.'];
const LOCKED = ['Chaque chose en son temps. Il y a une énigme en cours.', 'Pas encore. L\'ordre, ça compte aussi en maths.', 'On finit ce qu\'on a commencé, d\'abord.'];
const MISSING_TOOL = { regle: 'Mesurer à l\'œil ? Très Approximateur. Il vous faut une règle.', rapporteur: 'Un angle, ça se mesure avec un rapporteur. Pas au feeling.', sigma: 'Il vous faut une calculatrice. Moi, par exemple. Encore faut-il me trouver.', crayon: 'Sans crayon ? Courageux.' };

export function wrongLine(nErr, gentle, rnd = Math.random) {
  const tiers = gentle ? WRONG_GENTLE : WRONG;
  const t = tiers[Math.min(tiers.length - 1, Math.floor((nErr - 1) / 2))];
  return t[Math.floor(rnd() * t.length)];
}
export function rightLine(gentle, rnd = Math.random) { const t = gentle ? RIGHT_GENTLE : RIGHT; return t[Math.floor(rnd() * t.length)]; }
export function lockedLine(rnd = Math.random) { return LOCKED[Math.floor(rnd() * LOCKED.length)]; }
export function missingToolLine(tool) { return MISSING_TOOL[tool] || 'Il vous manque un outil.'; }

export const TOOLS = {
  crayon: { name: 'Crayon', icon: '✏️', use: 'Écrire vos propres **post-it** dans chaque énigme, et prendre des notes dans le **carnet** 📓.', when: 'Pour garder un **résultat intermédiaire** (Δ, une valeur de b…) sans le perdre en changeant d\'écran.' },
  sigma: { name: 'SIGMA, la calculatrice', icon: '🧮', use: 'Calculatrice scientifique : + − × ÷, puissances, √, exp, ln, sin, cos, tan.', when: 'Dès qu\'un **calcul numérique** est long. Elle est **toujours en haut à droite** 🧮, sur la carte comme dans chaque énigme. Le bouton **« Mettre le résultat »** recopie la valeur dans votre réponse. Attention : **degrés ou radians** !' },
  regle: { name: 'Règle graduée', icon: '📏', use: 'Mesurer une **longueur sur un plan** : touchez deux points.', when: 'Quand une figure est **à l\'échelle** et que les longueurs ne sont pas écrites. Pensez à **convertir** avec l\'échelle du plan.' },
  rapporteur: { name: 'Rapporteur', icon: '📐', use: 'Mesurer un **angle** : touchez trois points (un côté, le **sommet**, l\'autre côté).', when: 'Quand un angle n\'est **pas donné** sur une figure, par exemple avant d\'appliquer Al-Kashi.' },
};
