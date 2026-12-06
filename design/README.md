# NOMA — Home responsive en HTML/CSS

Ouvrir `index.html` dans un navigateur. Les animations utilisent CSS et JavaScript natifs, sans bibliothèque ni service externe. Tous les visuels et la police sont locaux. Le contenu reste visible lorsque JavaScript est désactivé.

Pour servir la page depuis ce dossier :

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Puis ouvrir `http://127.0.0.1:4173/`.

## Fichiers

- `index.html` : contenu et structure sémantique de Home.
- `styles.css` : styles, couleurs, typographie et proportions desktop.
- `assets/` : logos, photos et vidéo NOMA, six concepts fictifs et police Inter.
- `REFERENCE-PROPORTIONS.md` : relevés de la capture de référence.
- `PAPER-PLAN.md` : état de la maquette Paper.
- `ANIMATIONS.md` : effets relevés sur Innovix, cadence NOMA et vérifications.

La version desktop reprend la composition Paper à 1440 px de large. La vidéo d’ouverture conserve son format d’origine sur tous les écrans. Elle se lance en boucle, sans son, lorsqu’au moins la moitié du lecteur est visible, sauf si la préférence de réduction des mouvements est active. Les commandes du navigateur permettent de mettre la vidéo en pause et d’activer le son.

Des règles à 1199, 1023, 809 et 359 px adaptent les colonnes, la typographie, les images et le footer. Sur téléphone, un bouton ouvre les quatre liens de navigation. Le titre du hero s’aligne à gauche. La vidéo et la signature précèdent le visuel secondaire, le texte et le bouton de contact.

La palette associe le blanc du fond au beige du manifeste, à la sauge des cartes, au vert forêt des boutons et au vert profond du footer. Le vert clair souligne les actions et l’invitation à prendre contact.

Les liens vers About, Pages, Contact, les services, le portfolio, le journal et les projets pointent vers leurs futures pages `.html`. Ces pages ne sont pas créées dans cette étape. Le lien e-mail du footer est opérationnel. Le carrousel Approche suit le comportement d’Innovix avec trois cartes et une boucle manuelle sur desktop, deux cartes et un défilement automatique sur tablette, puis une liste sur téléphone. Le mode de réduction des mouvements affiche les trois cartes en liste.

Inter est distribuée sous la SIL Open Font License, conservée dans `assets/Inter-LICENSE.txt`.
