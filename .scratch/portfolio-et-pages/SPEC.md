---
title: Remplacement du portfolio fictif, Clients de confiance et pages Réalisations & Expertises
status: ready-for-agent
---

## Problem Statement

La page d’accueil actuelle de NOMA Agency présente uniquement des concepts fictifs dans son portfolio et renvoie vers des pages de détail qui n’existent pas encore. Par ailleurs, les réalisations concrètes de l’agence sont principalement des productions visuelles et vidéos publiées sur les comptes Instagram des clients, alors que certaines expertises (comme le web design ou le branding) n’ont pas encore de cas client dédié à exposer publiquement. L’agence a besoin de remplacer le portfolio fictif par ses vrais **Clients de confiance** et ses vraies **Réalisations** (complétées par des **Preuves NOMA**), puis de livrer la page portfolio, chaque **Page Réalisation** et chaque **Page Expertise** dans le strict respect de son identité éditoriale et de ses maquettes de référence.

## Solution

Déployer la mise à jour en deux phases ordonnées :

1. **Phase 1 — Page d’accueil** :
   - Introduire un bandeau « Ils nous font confiance » présentant les sept **Clients de confiance** avec leur logo, leur nom et un lien uniforme vers leur **Compte Instagram**, sans attribuer d’expertises détaillées par client.
   - Remplacer les six cartes fictives du portfolio par trois **Réalisations** clients réelles (*Djabi Café*, *NANYÉLÉ*, *Hervens Designs*) et trois **Preuves NOMA** (*Making-off événementiel*, *Exigence visuelle 140p*, *Identité & Web design NOMA*), en conservant le gabarit desktop en deux colonnes grâce à un cadrage studio qui préserve les ratios verticaux et séries photo sans rognage destructif.
   - Remplacer les aperçus visuels résiduels des lignes d’**Expertise** par des médias réels de l’agence et des **Réalisations**.

2. **Phase 2 — Pages dédiées** :
   - Préparer les relevés de design, d’artboards et d’animations depuis les deux pages de référence Innovix (page service et page détail de réalisation), puis maquetter/documenter avant intégration selon le protocole de compétences du projet.
   - Créer la page portfolio complète regroupant les six **Réalisations** et le bandeau des sept **Clients de confiance**.
   - Créer les six **Pages Réalisations** (lecteur média pleine taille avec contrôles, récit sobre, et encadré sombre d’identité client affichant Client, Pays, **Compte Instagram** et lien de publication).
   - Créer les six **Pages Expertises** fidèles au contenu et au ton déjà documentés dans le brief de l’agence.

## User Stories

1. En tant que visiteur découvrant NOMA sur la page d’accueil, je veux voir immédiatement les logos et noms des **Clients de confiance** qui travaillent déjà avec l’agence, afin d’évaluer sa crédibilité dès le premier parcours.
2. En tant que visiteur intéressé par un **Client de confiance**, je veux cliquer sur sa pastille pour ouvrir son **Compte Instagram** officiel dans un nouvel onglet, afin de vérifier sa présence réelle sur les réseaux sociaux.
3. En tant que visiteur parcourant le portfolio de la page d’accueil, je veux voir de vraies **Réalisations** vidéo et photo ainsi que des **Preuves NOMA** à la place des concepts fictifs, afin de juger le niveau concret de l’agence.
4. En tant que visiteur sur mobile ou desktop, je veux que les vidéos du portfolio se lancent en boucle muette dès qu’elles entrent dans l’écran sans rognage ni déformation de leur format vertical ou paysage, afin de profiter immédiatement des réalisations même sans survol de souris.
5. En tant que visiteur sur ordinateur ayant activé la préférence de mouvement réduit ou sans JavaScript, je veux voir une image de couverture nette à la place des vidéos animées et garder tout le contenu lisible, afin que le site reste accessible et fluide en toute circonstance.
6. En tant que visiteur survolant la liste des six **Expertises** sur la page d’accueil, je veux que les aperçus visuels au survol montrent de véritables visuels NOMA et clients plutôt que d’anciennes illustrations fictives, afin que toute la page soit cohérente.
7. En tant que visiteur cliquant sur le lien « Nos projets » du pied de page, je veux accéder à une page portfolio dédiée présentant toutes les **Réalisations** et tous les **Clients de confiance**, afin d’explorer l’ensemble des preuves de l’agence au même endroit.
8. En tant que visiteur cliquant sur une carte de **Réalisation**, je veux accéder à sa **Page Réalisation** dédiée pour visionner la vidéo avec son et contrôles (ou parcourir la galerie photo complète), lire le contexte du projet et consulter l’encadré sombre d’identité client avec son **Compte Instagram** et le lien vers la publication.
9. En tant que visiteur cliquant sur une ligne d’**Expertise** sur la page d’accueil ou dans le pied de page, je veux accéder à sa **Page Expertise** structurée selon la mise en page de référence, afin de comprendre l’approche de NOMA avec ses propres textes et visuels de marque.
10. En tant que visiteur naviguant au clavier ou avec un lecteur d’écran sur toutes les nouvelles pages, je veux des liens, boutons, contrôles vidéo, contrastes et titres sémantiques clairs, afin de parcourir le site sans obstacle.
11. En tant que propriétaire de l’agence, je veux que les sept logos hétérogènes (avatars carrés basse définition, logo PDF, visuels haute définition) soient normalisés et optimisés avant mise en ligne, afin qu’aucun logo ne soit pixelisé ou ne ralentisse le chargement.
12. En tant que mainteneur du projet, je veux que le brief, les relevés de référence, le suivi de maquette et l’intégration finale respectent l’ordre des compétences outillées du dépôt, afin de préserver la fidélité visuelle et comportementale du site.

## Implementation Decisions

- **Modèle éditorial et séparation des concepts** : les **Clients de confiance** ne portent aucune étiquette ou liste d’expertises vendues ; ils sont uniquement présentés par leur logo, leur nom de marque et leur **Compte Instagram**. Les **Expertises** sans cas client média sont illustrées par des **Preuves NOMA** produites par l’agence pour elle-même, sans inventer de clients ni de résultats chiffrés.
- **Séquence de livraison en deux phases** : la Phase 1 actualise uniquement la page d’accueil et prépare les ressources médias ; la Phase 2 exécute d’abord les relevés de référence et la maquette (avec repli local documenté si le quota Paper est indisponible), puis intègre la page portfolio, les six **Pages Réalisations** et les six **Pages Expertises**.
- **Normalisation et optimisation des ressources médias** : conversion du logo vectoriel PDF en format image web net pour *The Beauty Clinic by Shade*, redimensionnement web du logo haute résolution de *Gloya*, uniformisation des sept logos dans un composant pastille de taille maîtrisée pour accommoder les avatars Instagram de faible résolution sans perte visuelle, et extraction d’images d’attente légères pour chaque vidéo locale.
- **Cadrage studio sur la grille desktop existante** : maintien des proportions de carte desktop existantes et des transitions de survol documentées. Les vidéos paysage occupent tout le cadre en recouvrement ; les vidéos verticales et les séries multi-photos sont mises en scène à l’intérieur du cadre sur un fond aux couleurs de la charte afin de préserver intégralement leur format d’origine.
- **Lecture vidéo progressive sur la page d’accueil** : les vidéos du portfolio utilisent un chargement différé avec image d’attente et un observateur d’intersection pour démarrer en boucle muette à l’entrée dans la fenêtre et s’arrêter sous préférence de mouvement réduit.
- **Architecture des Pages Réalisations** : alignement sur la mise en page de la référence de projet fournie (en-tête centré, grand lecteur média avec contrôles audio/vidéo ou galerie multi-images, colonne de récit sobre et carte latérale sombre contenant quatre champs fixes : Client, Pays, **Compte Instagram**, et lien de publication quand une URL directe est documentée).
- **Architecture des Pages Expertises** : alignement sur la mise en page de la référence de service fournie (grand titre centré, large visuel d’ouverture arrondi, sections éditoriales alimentées exclusivement à partir du brief et de la page d’accueil documentés, avec renvoi vers la prise de contact et les réalisations associées).
- **Pipeline méthodologique** : enchaînement obligatoire des étapes de préparation de brief, relevés de design/artboards/animations sur les URLs de référence, maquettage (ou repli local documenté) et intégration vérifiée dans le navigateur aux largeurs desktop, tablette et mobile.

## Testing Decisions

- **Couture de test principale (seam unique)** : le site rendu servi localement en HTTP et inspecté dans un navigateur réel (Chrome) sur les trois largeurs cibles (desktop, tablette, mobile) constitue la couture de vérification de bout en bout, complétée par une vérification automatisée de l’intégrité des liens internes et des ressources médias locales.
- **Critères de comportement vérifiés** :
  - Chaque page du périmètre se charge sans erreur console ni ressource manquante (images, polices, vidéos, images d’attente), et sans débordement horizontal sur desktop, tablette et mobile.
  - Toutes les pastilles de **Clients de confiance** pointent vers les URLs Instagram exactes documentées ; aucune mention « Concept fictif » ni ancien visuel fictif ne subsiste sur le site.
  - Les vidéos du portfolio sur l’accueil affichent leur image d’attente avant lecture, jouent en boucle muette lorsqu’elles sont visibles à l’écran, et restent fixes sous préférence de mouvement réduit ou sans JavaScript.
  - Sur chaque **Page Réalisation**, le lecteur vidéo ou la galerie s’affiche sans rognage et l’encadré client expose les liens attendus.
  - Les animations de révélation, le survol des cartes et des lignes d’expertise, le carrousel et le menu mobile respectent les paramètres mesurés existants et l’accessibilité clavier.

## Out of Scope

- Les pages d’agence complémentaires non couvertes par cette phase : page À propos, page Contact, page Journal et page ou menu déroulant complet Pages.
- L’ajout de filtres interactifs par expertise sur la page portfolio ou l’attribution détaillée de prestations aux **Clients de confiance**.
- L’intégration directe d’iframes ou de scripts tiers Instagram/TikTok dans les pages.
- L’ajout de réalisations médias pour *Corniche*, *Sofitel Cotonou*, *The Beauty Clinic by Shade* ou *Gloya* tant que leurs visuels ne sont pas fournis.

## Further Notes

- L’intégration des phases 1 et 2 doit explicitement réutiliser les compétences locales du dépôt dans leur ordre prescrit (mise à jour du brief/inventaire, relevés Framer sur les deux URLs de référence, maquettage Paper ou repli local en cas de limite de quota, intégration et vérification Chrome).
- Les URLs Instagram à utiliser sont strictement celles consignées dans le fichier d’inventaire client validé (profils confirmés des sept clients et de NOMA, ainsi que les deux liens de publication explicites pour *NANYÉLÉ* et le *Making-off NOMA*).

