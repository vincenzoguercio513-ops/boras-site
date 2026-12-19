---
name: Boras
description: Style « bouillon parisien » pour une brasserie-grill familiale de la galerie Hyper U de Brie-Comte-Robert. Blanc, noir, un seul rouge, police ronde et grasse en capitales, formes en arche et en pilule.
colors:
  red: "#c8102e"
  red-dark: "#a50d26"
  red-soft: "#fbe9ec"
  ink: "#1a1717"
  muted: "#5f5856"
  paper: "#ffffff"
  paper-2: "#f6f3f0"
  line: "#e9e3de"
  night: "#1d1a19"
typography:
  display:
    fontFamily: "Outfit, Avenir Next, Segoe UI, Arial, sans-serif"
    fontSize: "clamp(2.8rem, 11.5vw, 5.8rem)"
    fontWeight: 800
    lineHeight: 0.98
    textTransform: uppercase
  headline:
    fontFamily: "Outfit"
    fontSize: "clamp(2.6rem, 10vw, 4.6rem)"
    fontWeight: 800
    color: red
    textTransform: uppercase
  body:
    fontFamily: "Outfit"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
radius: "28px pour les blocs, pilule (999px) pour boutons, onglets et menu"
---

# Boras : style « bouillon parisien »

Inspiré du site du Bouillon Chartier, que l'utilisateur a donné en référence le 19 déc. 2026. Seul le style est repris (mise en page, couleurs, formes), pas leur marque : nom, logo, photos et textes restent ceux de Boras.

## Principes

- **Blanc, noir, un seul rouge** (`#c8102e`). Le rouge porte les titres de section, les boutons, les prix, les icônes et le pied de page.
- **Une seule police**, Outfit (ronde, géométrique). Les titres sont en capitales, en graisse 800.
- **Formes** : boutons, onglets et menu en pilule ; photos des plats en arche, en ovale et en arche inversée (alternés) ; plan en arche ; pied de page rouge avec de très grands bords arrondis en haut.
- **Écho flou** : sous chaque titre de section, le sur-titre (`.eyebrow`) est un grand mot rouge flou et semi-transparent qui chevauche le titre. Il est décoratif (`aria-hidden`).
- **Détails** : séparateur en tirets rouges décalés (`.dashes`), texte en courbe en SVG (`.curve`), apparition en fondu flou au défilement (classe `.reveal`, ajoutée par main.js, désactivée si l'utilisateur réduit les animations ; sans JS tout est visible).
- **Hero** : photo en noir et blanc (`hero.jpg`, filtre grayscale) avec un voile sombre et un texte centré. Sans photo, fond anthracite avec le dessin du burger en trait blanc très léger.

## Fonctions conservées

Carte en HTML statique (onglets ajoutés en JS), statut ouvert/fermé à l'heure de Paris, Google Maps chargé seulement après accord, barre d'appel mobile (pilule flottante), données structurées Restaurant.
