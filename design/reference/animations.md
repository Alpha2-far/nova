# NOMA Agency — Animations des pages Phase 2

Relevés effectués sur les pages Innovix de référence et alignés sur le moteur d’animation déjà implémenté dans `design/ANIMATIONS.md`, `design/styles.css` et `design/index.html`.

| Élément | État initial | État final | Déclencheur & règle | Durée, délai et courbe |
| --- | --- | --- | --- | --- |
| Badge statut & `<h1>` | `opacity: 0.001`, `translateY(50px)` | `opacity: 1`, `translateY(0)` | Chargement de page (`reveal--mount`) ; rejeu à la ré-entrée si sorti à `72px` | `600ms`, délai `200ms` (titre Expertise) / `300ms` (badge & titre Réalisation), `cubic-bezier(0.5, 1, 0.89, 1)` |
| Visuel / lecteur principal (`Banner`) | `opacity: 0.001`, `translateY(50px)` | `opacity: 1`, `translateY(0)` | Chargement de page (`reveal--mount`) | `600ms`, délai `300ms` (Expertise) / `400ms` (Réalisation), `cubic-bezier(0.5, 1, 0.89, 1)` |
| Colonne éditoriale (`Rich text`) | `opacity: 0.001`, `translateY(50px)` | `opacity: 1`, `translateY(0)` | Chargement ou entrée dans la fenêtre | `600ms`, délai `300ms`, `cubic-bezier(0.5, 1, 0.89, 1)` |
| Carte sombre client (droite) | `opacity: 0`, `translateX(50px)` (`reveal--left` / slide latéral droite→gauche, ou `translateY(50px)` sur mobile) | `opacity: 1`, `translate(0, 0)` | Entrée dans la fenêtre (`IntersectionObserver`) | `600ms`, délai `200ms`, `cubic-bezier(0.5, 1, 0.89, 1)` |
| Grille `portfolio.html` & pastilles clients | `opacity: 0`, `translateY(50px)` | `opacity: 1`, `translateY(0)` | Entrée dans la fenêtre (`reveal--rise`) ; lecture vidéo muette auto sur `.project-video` quand visible `>= 35%` | `600ms`, délai `200ms`, `cubic-bezier(0.5, 1, 0.89, 1)` |
| Header desktop au scroll | `translateY(0)` | `translateY(-120px)` en descendant, retour à `0` en remontant + fond semi-opaque | Défilement desktop (`>= 1200px`) | Ressort `stiffness: 300, damping: 40, mass: 1` (`700ms`) |
| Invitation & colonnes footer | `opacity: 0`, `translateY(50px)` | `opacity: 1`, `translateY(0)` | Entrée dans la fenêtre, colonnes décalées (`200ms`, `300ms`, `400ms`) | `600ms`, `cubic-bezier(0.5, 1, 0.89, 1)` |
| Survol boutons & cartes | Flèche 1 visible, image à `scale(1)` | Relais à deux flèches (`400ms`), zoom carte (`1.06`) et flèche centrale | Survol fin (`hover: hover and pointer: fine`) ou focus clavier | `400ms`, `cubic-bezier(0.44, 0, 0.56, 1)` |
| Menu déroulant `Pages` | Panneau masqué (`opacity: 0`, `translateY(-8px)`), chevron à `0°` | Panneau visible (`opacity: 1`, `translateY(0)`), chevron à `180°` | Survol fin (`.nav-dropdown`) ou clic / focus clavier | `300ms`, `cubic-bezier(0.5, 1, 0.89, 1)` |
| Pages `404` et `Contact` | Illustration / titre / carte à `opacity: 0.001`, `+50px` | `opacity: 1`, `translateY(0)` | Chargement (`reveal--mount`) ; repli instantané sous `prefers-reduced-motion` | `600ms`, délais `200ms`–`400ms`, `cubic-bezier(0.5, 1, 0.89, 1)` |

## Accessibilité et repli

- **`prefers-reduced-motion: reduce`** : toutes les apparitions s’affichent immédiatement à `opacity: 1` sans translation, les vidéos d’aperçu restent sur leur image d’attente `.webp` et le header reste visible en permanence.
- **Sans JavaScript** : l’absence de classe `.motion-ready` garantit l’affichage complet de tous les blocs, textes, cartes clients et lecteurs vidéo.
- **Focus clavier** : la prise de focus dans un élément `.reveal` le révèle instantanément sans transition bloquante.

