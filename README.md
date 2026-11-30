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
| `js/levels/` | Six mondes (`level1.js` … `level6.js`) : générateurs chaînés, énoncés, indices ; bibliothèque des notions |
| `js/puzzles/` | Énigmes interactives (menteurs, circuit, plan mesurable, carré magique, lampes) |
| `js/engine/` | Aléatoire déterministe, nombres, sauvegarde, calculatrice SIGMA, répliques |
| `js/config.js` | Empreinte du code du **mode prof** (menu → 🎓 Mode prof : toutes les énigmes ouvertes + tiroir Solution) |
| `js/levels/answers.js` | Réponses attendues de chaque énigme (mode prof et tests) |
| `tests/` | `node tests/level1.test.mjs` et `node tests/worlds.test.mjs` vérifient des milliers de tirages |
| `tools/build-sw.mjs` | Régénère `sw.js` (cache hors ligne) avant chaque publication |

## Règles de maintenance

- Un générateur publié (`L1v1`…) ne doit **jamais** être modifié : les données des étudiants et les certificats en dépendent. Pour corriger, créer une nouvelle version.
- Chaque monde utilise les clés du monde précédent (K1…K4, L1, L2, M1, M2, N1, N2, P1).
- Certificat : un par monde, code = empreinte du n° étudiant, du monde, des indices et des étoiles.
- Après toute modification : `node tests/level1.test.mjs`, `node tests/worlds.test.mjs`, puis `node tools/build-sw.mjs`.

## Licences

Code du jeu : © Dr M. S. Bendilmi. Bibliothèque incluse : [KaTeX](https://katex.org) (MIT).
