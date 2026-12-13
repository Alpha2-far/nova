# NOMA — Home responsive en HTML/CSS

Ouvrir `index.html` dans un navigateur. Les animations utilisent CSS et JavaScript natifs, sans bibliothèque ni service externe. Tous les visuels et la police sont locaux. Le contenu reste visible lorsque JavaScript est désactivé.

Pour servir la page depuis ce dossier :

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Puis ouvrir `http://127.0.0.1:4173/`.

## Fichiers

- `index.html` : contenu et structure sémantique de Home (bandeau **Clients de confiance**, six **Réalisations** & **Preuves NOMA**, aperçus d’**Expertises** réels).
- `about.html` : présentation de NOMA Agency, repères clés, six expertises et emplacements réservés pour deux experts.
- `services.html` : page d’ensemble des six expertises avec descriptions et aperçus visuels au survol.
- `portfolio.html` : page portfolio dédiée regroupant les six **Réalisations** et les sept **Clients de confiance**.
- `contact.html` & `404.html` : page de prise de contact (formulaire minimaliste et accès direct) et page d’erreur 404 sans pied de page.
- `terms-conditions.html` & `privacy-policy.html` : conditions générales d’utilisation et politique de confidentialité rédigées selon la loi n° 2017-20 portant Code du numérique en République du Bénin (Livre V / APDP).
- `projects/*.html` : les six **Pages Réalisations** (`djabi-cafe`, `nanyele`, `hervens-designs`, `making-off-noma`, `exigence-visuelle-140p`, `identite-web-noma`).
- `services/*.html` : les six **Pages Expertises** (`strategie-communication`, `branding-design-graphique`, `creation-contenu`, `social-media`, `web-design`, `photographie-video`).
- `styles.css` : styles, couleurs, typographie, cadrage studio et proportions desktop/tablette/mobile.
- `site.js` : moteur natif d’animations, menu mobile, carrousel Approche et lecture vidéo progressive par `IntersectionObserver`.
- `assets/` : logos, photos et vidéo NOMA, logos/médias clients (`assets/clients/`), preuves vidéo NOMA (`assets/noma/`), posters WebP et police Inter.
- `PORTFOLIO.md` : inventaire éditorial des sept **Clients de confiance** et des six **Réalisations**.
- `REFERENCE-PROPORTIONS.md` & `reference/` : relevés de la référence Home et des pages Phase 2 (`design-system.md`, `artboards.md`, `animations.md`).
- `PAPER-PLAN.md` : état et repli documenté de la maquette Paper.
- `ANIMATIONS.md` : effets relevés sur Innovix, cadence NOMA et vérifications.

La version desktop reprend la composition Paper à 1440 px de large. La vidéo d’ouverture conserve son format d’origine sur tous les écrans. Elle se lance en boucle, sans son ni commandes, lorsqu’au moins la moitié du visuel est visible. Si la préférence de réduction des mouvements est active, l’image d’attente reste affichée.

Des règles à 1199, 1023, 809 et 359 px adaptent les colonnes, la typographie, les images et le footer. Sur téléphone, un bouton ouvre les quatre liens de navigation. Le titre du hero s’aligne à gauche. La vidéo et la signature précèdent le visuel secondaire, le texte et le bouton de contact.

La palette associe le blanc du fond au beige du manifeste, à la sauge des cartes, au vert forêt des boutons et au vert profond du footer. Le vert clair souligne les actions et l’invitation à prendre contact.

Les liens vers `about.html`, `services.html`, `portfolio.html`, `contact.html`, `terms-conditions.html`, `privacy-policy.html`, `404.html`, les six **Pages Expertises** (`services/*.html`) et les six **Pages Réalisations** (`projects/*.html`) sont actifs, tout comme le menu déroulant `Pages`. Le lien e-mail et le lien Instagram du footer sont opérationnels. Le carrousel Approche suit le comportement d’Innovix avec trois cartes et une boucle manuelle sur desktop, deux cartes et un défilement automatique sur tablette, puis une liste sur téléphone. Le mode de réduction des mouvements affiche les trois cartes en liste et garde les vidéos sur leur poster WebP.

Inter est distribuée sous la SIL Open Font License, conservée dans `assets/Inter-LICENSE.txt`.
