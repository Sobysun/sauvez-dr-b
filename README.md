# Sauvez Dr B. !

Escape game mathématique pour étudiants d'IUT : Dr B. a été enlevé par l'Approximateur, et seules les mathématiques peuvent le sauver.

- Jouer : https://sobysun.github.io/sauvez-dr-b/
- Application installable (Android : « Installer l'application » ; iPhone : Safari → Partager → « Sur l'écran d'accueil »).
- Fonctionne hors ligne, sauvegarde sur l'appareil, aucune donnée envoyée.

## Organisation du code

| Dossier | Contenu |
| --- | --- |
| `js/app.js` | Boucle de jeu, interface, sauvegarde, certificat |
| `js/art.js` | Illustrations SVG des décors et des mondes |
| `js/levels/` | Données, textes et générateurs de chaque niveau ; bibliothèque des notions |
| `js/puzzles/` | Énigmes interactives (menteurs, circuit, plan mesurable) |
| `js/engine/` | Aléatoire déterministe, nombres, sauvegarde, calculatrice SIGMA, répliques |
| `js/config.js` | **TEST_MODE** : mettre `false` avant de diffuser aux étudiants |
| `tests/` | `node tests/level1.test.mjs 4000` vérifie des milliers de tirages |
| `tools/build-sw.mjs` | Régénère `sw.js` (cache hors ligne) avant chaque publication |

## Règles de maintenance

- Un générateur publié (`L1v1`…) ne doit **jamais** être modifié : les données des étudiants et les certificats en dépendent. Pour corriger, créer une nouvelle version.
- Après toute modification : `node tests/level1.test.mjs` puis `node tools/build-sw.mjs`.

## Licences

Code du jeu : © Dr M. S. Bendilmi. Bibliothèque incluse : [KaTeX](https://katex.org) (MIT).
