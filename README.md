# Bloc-notes

Petite application de prise de notes en JavaScript vanille. Aucune dépendance.
C'est le projet de départ des exercices de la séance 2.

## Démarrage

Ouvrez `index.html` dans un navigateur, ou servez le dossier :

```bash
npx serve .
```

## Tests

Les tests utilisent le module `node:test` intégré à Node (aucune installation requise) :

```bash
npm test
```

## Structure

```
index.html          Interface (une seule page)
css/style.css       Styles
js/storage.js       Logique des notes (fonctions pures, testées)
js/app.js           Interaction avec le DOM et localStorage
test/storage.test.js
```

## Conventions du projet

- JavaScript vanille, pas de framework, pas de dépendance externe.
- Le code et les commentaires sont en français.
- `js/storage.js` ne touche jamais au DOM; `js/app.js` ne contient aucune logique métier.
- Toute nouvelle logique dans `storage.js` doit être couverte par un test.
- On insère du texte dans la page avec `textContent`, jamais avec `innerHTML`.

## Bogues connus

- Le compteur de notes ne se met pas à jour immédiatement après une suppression.
- L'ordre des notes semble parfois incorrect quand les dates de création sont éloignées.
