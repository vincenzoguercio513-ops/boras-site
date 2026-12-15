# Boras, bar brasserie (site vitrine)

Site statique (HTML/CSS/JS, sans build) pour **Boras**, bar brasserie, grillades et sandwichs, dans la galerie de l'Hyper U, 12 rue Gustave Eiffel, 77170 Brie-Comte-Robert.

Site de brasserie-grill classique : bandeau photo avec statut ouvert/fermé (heure de Paris), carte en onglets, photos des plats, infos pratiques, questions fréquentes, accès avec plan Google Maps chargé seulement après accord du visiteur.

## Fichiers
- `public/index.html` : la page
- `public/styles.css` : le style (mobile d'abord)
- `public/main.js` : onglets de la carte, statut ouvert/fermé, plan Google Maps après accord
- `public/fonts/` : polices auto-hébergées (Instrument Serif pour les titres, Barlow pour le texte, licence OFL)
- `public/photos/` : photos du restaurant à déposer (voir `LISEZ-MOI.txt`)
- `render.yaml` : déploiement Render (site statique gratuit)
- `PRODUCT.md`, `DESIGN.md` : faits produit et règles de design

## Ajouter les photos
Déposez les fichiers dans `public/photos/` avec les noms listés dans `public/photos/LISEZ-MOI.txt`, puis `git add`, `git commit`, `git push` : Render redéploie tout seul. Tant qu'une photo manque, un dessin la remplace.

## Modifier la carte
La carte est écrite directement dans `public/index.html` (bloc commenté « LA CARTE »), pour que Google et les moteurs IA la lisent sans JavaScript. Pensez à reporter les nouveaux prix dans le bloc JSON-LD (`hasMenu`) en haut de la page et dans `public/llms.txt`.
Prix vérifiés : salades (photo de la carte, sept. 2024) et formule du midi 19 € (avis client, juin 2025). Les autres prix sont à demander au restaurant.

## SEO
`robots.txt`, `sitemap.xml`, `llms.txt` et `og-image.png` (image de partage générée en Python avec Pillow) sont dans `public/`. Après un changement de domaine, remplacer `boras-brasserie.onrender.com` partout (canonical, og, JSON-LD, sitemap, robots, llms).

## En local
`python -m http.server 5178 --directory public` puis http://localhost:5178
