# Boras — Brasserie maison (site vitrine)

Site statique (HTML/CSS/JS, sans build) pour **Boras**, brasserie au 12 rue Gustave Eiffel, 77170 Brie-Comte-Robert.

- `public/index.html` : page unique (hero, formule midi, la maison, incontournables, goûter, horaires et accès)
- `public/main.js` : **contenu de la carte** (tableau `MENU`) et interactions (fenêtre « La carte », horaires du jour, ouvert/fermé)
- `public/styles.css` : design system noir et or (inspiré de la carte papier du restaurant)
- `render.yaml` : déploiement Render (static site, plan gratuit)

## Modifier la carte
Éditez `MENU` dans `public/main.js`. `price: null` affiche « Prix en salle ».
Seuls les prix des **salades** (photo de la carte, sept. 2024) et la **formule à 19 €** (avis client, juin 2025) sont connus : complétez ou corrigez les autres prix avec le restaurant.

## Lancer en local
Ouvrez `public/index.html` dans un navigateur, ou lancez `npx serve public`.
