# Boras, bar brasserie (site vitrine)

Site statique (HTML/CSS/JS, sans build) pour **Boras**, bar brasserie, grillades et sandwichs, dans la galerie de l'Hyper U, 12 rue Gustave Eiffel, 77170 Brie-Comte-Robert.

Le site est pensé comme la devanture du restaurant : store rayé, vitrine à lettrage doré, porte avec pancarte Ouvert/Fermé (calée sur l'heure de Paris), plaque « Appeler », porte-menu avec la carte complète.

## Fichiers
- `public/index.html` : la page
- `public/styles.css` : le style (mobile d'abord)
- `public/main.js` : **la carte** (`MENU`), **les photos** (`PHOTOS`), la pancarte et les horaires
- `public/fonts/` : polices auto-hébergées (Rozha One, Yesteryear, Libre Franklin, licence OFL)
- `public/photos/` : photos du restaurant à déposer (voir `LISEZ-MOI.txt`)
- `render.yaml` : déploiement Render (site statique gratuit)
- `PRODUCT.md`, `DESIGN.md` : faits produit et règles de design

## Ajouter les photos
Déposez les fichiers dans `public/photos/` avec les noms listés dans `public/photos/LISEZ-MOI.txt`, puis `git add`, `git commit`, `git push` : Render redéploie tout seul. Tant qu'une photo manque, un dessin doré la remplace.

## Modifier la carte
Tableau `MENU` dans `public/main.js`. `price: null` affiche « en salle ».
Prix vérifiés : salades (photo de la carte, sept. 2024) et formule du midi 19 € (avis client, juin 2025). Les autres prix sont à demander au restaurant.

## En local
`python -m http.server 5178 --directory public` puis http://localhost:5178
