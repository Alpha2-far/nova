# NOMA — Plan de la maquette Paper

## Sources et périmètre

- Source métier : `../Brief.md`.
- Contenu proposé : `../Home.md`, version 2.
- Référence : `../image.png` ; relevés dans `REFERENCE-PROPORTIONS.md`.
- Demande : Home desktop et header Home · About · Pages · Contact ; portfolio fictif autorisé.
- Cette étape crée **Home uniquement**. Le site pourra compter jusqu’à 17 pages ; toutes les autres pages sont hors du périmètre actuel.
- Le header et le footer préfigurent des liens vers des pages dédiées, y compris une page pour chaque catégorie de service. Ils ne sont pas convertis en ancres de Home.
- Aucun ticket associé. L’inventaire final des autres pages sera défini lors des étapes suivantes.

## Écran

| Écran | Visiteur | But | Format | Sections | État |
| --- | --- | --- | --- | --- | --- |
| Home | Marque recherchant un accompagnement créatif | Comprendre NOMA, explorer ses expertises et prendre contact | Desktop 1440 px, page longue | Header, hero, présentation, manifeste, six expertises, six concepts portfolio, approche, vision, invitation, footer | designing — finition du footer bloquée par la limite Paper |

## Composants

- Header : logo, quatre entrées, Home actif, chevron Pages, bouton de contact.
- Action : pilule et flèche diagonale dans un cercle séparé ; variante sur fond clair et sur fond sombre.
- Ligne d’expertise : intitulé, numéro, description courte et action, avec colonnes alignées.
- Carte de portfolio : illustration, titre, catégorie, mention Concept fictif.
- Carte d’approche : numéro, verbe et paragraphe.
- Carte de vision : image, catégorie, titre et court texte.
- Footer : logo blanc, navigation, expertises, contact et copyright.

## États et limites

La maquette représente l’état statique lisible de Home sur desktop uniquement. Survol, focus clavier et menu Pages ouvert ne sont pas dessinés dans cette étape. Les boutons de contact préfigurent la future page Contact ; l’e-mail du footer constitue un lien distinct. Aucune page de détail, page de catégorie ou autre page du site n’est créée pendant cette étape.

## Référence Paper

- Fichier : [NOMA Agency — Home](https://app.paper.design/file/01M873YHG8G8Q513WS6GQQE1FV).
- Page : [Home](https://app.paper.design/file/01M873YHG8G8Q513WS6GQQE1FV/p-1-0).
- Artboard unique : NOMA — Home Desktop · 1440 px.
- Dimensions finales confirmées par `get_basic_info` : **1440 × 8237 px**. Un seul artboard et une seule page Home sont présents ; la hauteur est liée au contenu.
- Révision : 2.
- Revue : designing ; aucune approbation visuelle utilisateur enregistrée.

## État de réalisation

Créés et vérifiés par captures Paper : header, hero, présentation, manifeste, six lignes d’expertise, six cartes de concepts fictifs, trois cartes d’approche, trois cartes de vision et invitation de contact.

Le footer contient sa structure, la colonne marque, la colonne Agence et les six liens de la colonne Expertises. La limite hebdomadaire d’appels MCP Paper a ensuite interrompu les ajouts. L’interface de secours n’est pas disponible dans la session : le service d’accès aux applications et aux navigateurs ne démarre pas.

**Finitions encore nécessaires dans Paper :**

- Colonne Contact : titre « Contact », `noma.agencybj@gmail.com`, « Bénin ».
- Séparateur inférieur : ligne pleine de 1296 × 1 px, couleur `#495444`.
- Dernière ligne : « © 2026 NOMA Agency. » à gauche et « Creative Marketing Agency » à droite, Inter 16 px / 24 px, couleur `#C4CBB9`.
- Capture finale du footer.

Ces éléments sont déjà définis dans `../Home.md`. La colonne Contact prévue mesure 312 px ; ses textes utilisent 20 px / 28 px pour le titre, 17 px / 28 px pour l’e-mail et 18 px / 28 px pour le pays. La ligne basse utilise l’espace restant du footer, avec un retrait inférieur de 72 px.

Les six illustrations de portfolio sont conservées dans `assets/portfolio-*.svg`. Les versions utilisées pour ORÍ et SÈVE sont les fichiers `-v2.svg`, avec les petites étiquettes ajustées pour tenir dans les emballages.

## Couverture

Le contenu couvre toutes les sections visibles de la référence avec des équivalents NOMA. Les témoignages et les articles sont remplacés par l’approche et la vision. Les projets du portfolio sont explicitement fictifs. Prochaine intervention : terminer et vérifier le footer, puis revoir la Home desktop complète.

---

## Phase 2 — Portfolio, Pages Réalisations et Pages Expertises

### Sources et périmètre Phase 2

- Inventaire et médias : `PORTFOLIO.md`, `../Brief.md`, `../Home.md`, `../GLOSSARY.md`.
- Relevés Framer mesurés dans Chrome DevTools (`1440 px`, `1024 px`, `390 px`) :
  - `reference/design-system.md` (correspondance des tokens Innovix vers la charte NOMA et la police `Inter`) ;
  - `reference/artboards.md` (proportions desktop, tablette et mobile pour **Portfolio**, **Page Réalisation** et **Page Expertise**) ;
  - `reference/animations.md` (apparitions au chargement, glissement latéral de la carte client, survols et repli `prefers-reduced-motion`).
- Références visuelles associées : `../image copy 10.png` (`/service/branding-identity`) et `../image copy 11.png` (`/work/ronald-i-personal-portfolio`).

### Écrans Phase 2 prévus

| Écran / Gabarit | Cible HTML | Modèle de référence | Format | Statut maquette |
| --- | --- | --- | --- | --- |
| **Portfolio** | `portfolio.html` | Grille NOMA + bandeau **Clients de confiance** | `1440 / 1024 / 390 px` | Repli local documenté (intégré depuis `styles.css` + `reference/artboards.md`) |
| **Page Réalisation** (×6) | `projects/*.html` | `work/ronald-i-personal-portfolio` (`image copy 11.png`) | `1440 / 1024 / 390 px` | Repli local documenté (`reference/artboards.md`, carte sombre 4 lignes `Client`, `Pays`, `Compte Instagram`, `Publication`) |
| **Page Expertise** (×6) | `services/*.html` | `service/branding-identity` (`image copy 10.png`) | `1440 / 1024 / 390 px` | Repli local documenté (`reference/artboards.md`, colonne éditoriale `960 px`) |

### État MCP Paper pour la Phase 2

Lors du contrôle du 13 décembre 2026 via `get_basic_info({ fileId: "01M873YHG8G8Q513WS6GQQE1FV" })`, le fichier Paper existant (`NOMA Agency — Home`, page `p-1-0`, artboard `2-0` à `1440 × 8237 px`, 241 nœuds) est lisible en métadonnées mais les appels d’écriture/export (`get_font_family_info`, `get_tokens`) renvoient `Edit access is required to use MCP for this file`. Conformément au repli prévu par `skills/paper-maquetter-site` et `skills/html-integrer-site`, l’intégration Phase 2 s’appuie directement sur le système de design NOMA déjà livré (`styles.css`), les relevés Framer exacts (`reference/*.md`) et la vérification visuelle dans Chrome aux trois largeurs.
