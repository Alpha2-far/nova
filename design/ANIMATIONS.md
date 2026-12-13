# Animation de la Home NOMA

Les valeurs viennent des animations observées dans Chrome et des paramètres publiés par Framer. [Home Innovix](https://innovix.framer.website/)

| Élément | Animation reproduite |
| --- | --- |
| Titre du hero | Chaque caractère monte de 10 px en 500 ms, avec un intervalle de 50 ms et la courbe de ressort relevée dans Chrome. |
| Introduction et images du hero | Départ au chargement, à +60 px et avec une opacité de 0,001. Durée de 600 ms après un délai de 400 ms. |
| Bouton du hero | Même déplacement, en 400 ms après un délai de 600 ms. |
| Signature du hero | Entrée au défilement de +60 px en 600 ms. |
| Présentation | Texte et bouton depuis la droite à +50 px, en 600 ms après un délai de 200 ms. Collage depuis la gauche à −50 px, en 600 ms. Sur téléphone, les trois entrées viennent du bas à +50 px. |
| Compteur | De 00 à 06 en 1,5 s à chaque retour dans la fenêtre. |
| Titres, portfolio et vision | Entrée depuis +50 px en 600 ms, après 200 ms. Les cartes alignées sur une même rangée partagent cette cadence. |
| Expertises | La liste entre d’un bloc depuis +50 px en 600 ms, après 400 ms. Au survol, l’aperçu apparaît et pivote de 7° en 400 ms. |
| Clients de confiance | Déclenchement une fois entré dans la zone de lecture (`rootMargin: 0px 0px -22% 0px`) : sur desktop, les sept pastilles arrivent successivement une par une (`0 ms` à `960 ms`, pas de `160 ms`) ; sur mobile, chaque pastille apparaît à son entrée (`-14 %`). |
| Menu `Pages` & mobile | Menu déroulant `Pages` animé au survol, au clic et au clavier (chevron `180°`, panneau `opacity + translateY`) ; sur mobile, masquage immédiat avant peinture via `.js` pour éviter tout flash au rechargement. |
| Liens d’action | Deux flèches se relaient dans le même cadre, en 400 ms après 100 ms pour les boutons principaux et en 400 ms pour les expertises. |
| Portfolio au survol | Zoom à 1,1, voile à 0,6 et flèche centrée en 400 ms. |
| Vision au survol | Zoom à 1,1 en 400 ms, après 100 ms. |
| Approche | À partir de 1200 px, trois cartes visibles, espace de 19 px et boucle manuelle. De 810 à 1199 px, deux cartes visibles, espace de 24 px et défilement toutes les 1,5 s dans la fenêtre. Sous 810 px, les trois cartes s’affichent en liste. Le ressort utilise une raideur de 200, un amortissement de 40 et une masse de 1. |
| Header desktop | Se retire de 120 px lors du défilement vers le bas et revient lorsqu’on remonte. Le ressort utilise une raideur de 300, un amortissement de 40 et une masse de 1. |
| Invitation et footer | L’invitation entre d’un bloc. Les colonnes et la ligne de copyright montent de 50 px en 600 ms, avec les délais de la référence. |

Les apparitions se rejouent à l’entrée dans la fenêtre, en descendant comme en remontant. Le titre et les visuels du hero démarrent ensemble au chargement, puis se rejouent au moment où chacun revient à l’écran. Les éléments retrouvent leur état initial à 72 px hors de la fenêtre pour éviter un clignotement au bord de l’écran.

Les effets reposent sur CSS et les API natives du navigateur. Le focus clavier révèle immédiatement son élément. La préférence de réduction des mouvements affiche le contenu et arrête le compteur et le carrousel.
