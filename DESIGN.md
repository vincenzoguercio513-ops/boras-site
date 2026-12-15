---
name: Boras
description: Direction « Braise » pour une brasserie-grill familiale de la galerie Hyper U de Brie-Comte-Robert. Fond noir chaud, titres serif condensés en capitales, accents orange braise.
colors:
  coal: "#0f0d0c"
  coal-raised: "#171412"
  coal-card: "#211c19"
  ember: "#e8642c"
  ember-soft: "#f08a55"
  cream: "#efe6d8"
  muted: "#b2a594"
  hairline: "rgba(239, 230, 216, .14)"
  hairline-strong: "rgba(239, 230, 216, .28)"
  open-green: "#5fcf8a"
typography:
  display:
    fontFamily: "Instrument Serif, Times New Roman, serif"
    fontSize: "clamp(3.1rem, 13vw, 6.6rem)"
    fontWeight: 400
    lineHeight: 0.95
    textTransform: uppercase
  headline:
    fontFamily: "Instrument Serif, Times New Roman, serif"
    fontSize: "clamp(3rem, 12vw, 5.4rem)"
    fontWeight: 400
    lineHeight: 0.95
    textTransform: uppercase
  body:
    fontFamily: "Barlow, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Barlow, Arial, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 700
    letterSpacing: "0.14em"
    textTransform: uppercase
radius: 4px
---

# Boras : direction « Braise »

Inspirée d'une référence vidéo de site burger premium fournie par l'utilisateur (déc. 2026) : ambiance sombre et chaude, typographie de magazine, la nourriture mise en lumière comme sur un grill. Adaptée à Boras, pas copiée : nom, contenu et faits restent ceux du restaurant.

## Principes

- **Le fond est du charbon, la braise est rare.** L'orange `ember` sert aux actions, aux prix, aux traits du dessin et aux sur-titres. Jamais en grand aplat hors boutons et formule.
- **Titres serif condensés en capitales** (Instrument Serif), texte courant en Barlow. Les noms de plats de la carte sont en serif, les prix aussi.
- **Filets fins** (`hairline`) à la place des ombres et des cartes épaisses.
- **Lueur** : dégradés radiaux orange très légers derrière le dessin du hero et des emplacements photo, comme une braise.

## Composants

- **Hero** : titre H1 à gauche ; à droite, un dessin de burger au trait orange lumineux avec trois annotations reliées par un trait et un point (Fait maison, Frites maison, Formule midi 19 €). Sous 1040 px les annotations disparaissent et le dessin passe en fond atténué. Si `photos/hero.jpg` existe, la photo remplace le dessin.
- **Sur-titre** (`.eyebrow`) : trait de 28 px + libellé en capitales espacées, orange.
- **Formule** : encadré au filet orange, prix en serif 3,6 rem.
- **Onglets de la carte** : libellés en capitales, l'onglet actif est souligné en orange.
- **Nos plats** : cartes sombres, image 4:3 en haut, nom du plat en serif sous l'image.
- **Bandeau défilant** (`.marquee`) : « Grillades — Burgers — Salades — Boras » en contour orange, décoratif (`aria-hidden`), arrêté si l'utilisateur réduit les animations.
- **Boutons** : plein orange avec texte charbon (action principale) ou contour crème qui passe à l'orange au survol.

## Fonctions conservées

Carte en HTML statique (onglets ajoutés en JS), statut ouvert/fermé à l'heure de Paris, Google Maps chargé seulement après accord, barre d'appel mobile, données structurées Restaurant.
