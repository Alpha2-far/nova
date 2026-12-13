# NOMA Agency — Artboards et proportions des pages Phase 2

Relevés effectués dans Chrome DevTools sur `https://innovix.framer.website/service/branding-identity` et `https://innovix.framer.website/work/ronald-i-personal-portfolio` aux largeurs `1440 px` (desktop), `1024 px` (tablette) et `390 px` (mobile), adaptés aux pages de NOMA.

---

## 1. Page Portfolio (`design/portfolio.html`)

| Zone | Desktop (`1440px`) | Tablette (`1024px`) | Mobile (`390px`) |
| --- | --- | --- | --- |
| En-tête de section | Padding haut `100px`, largeur utile `1296px`, `gap: 16px` | Padding haut `64px`, largeur `770px` | Padding haut `48px`, largeur `350px` |
| Grille des 6 **Réalisations** | 2 colonnes (`608px` + `80px` gouttière), ratio image/stage `608 / 474` | 2 colonnes (`gap: 48px 32px`) | 1 colonne (`gap: 36px`) |
| Bandeau **Clients de confiance** | 7 pastilles centrées en flex-wrap (`gap: 16px`, `min-height: 80px`), lien uniforme vers **Compte Instagram** | 2 colonnes souples (`gap: 12px`) | 1 colonne pleine largeur (`gap: 12px`) |

---

## 2. Pages Réalisations (`design/projects/*.html`, 6 pages)

Modèle de référence : `/work/ronald-i-personal-portfolio` (`image copy 11.png`).

| Élément | Desktop (`1440px`) | Tablette (`1024px`) | Mobile (`390px`) |
| --- | --- | --- | --- |
| Section titre | Padding `100px 0 60px` (sous header `112px`), `gap: 20px`, centré | `72px 0 40px`, `gap: 16px` | `48px 0 30px`, `gap: 14px` |
| Badge statut | Pilule `padding: 8px 16px`, rayon `45px`, fond `--forest`, texte `--accent` | Hauteur `~34px`, texte `15px` | Hauteur `~34px`, texte `15px` |
| Titre `<h1>` | `72px / 79.2px`, majuscules, centré | `56px / 61.6px` | `40px / 44px` |
| Cadre média principal | Conteneur `1296px`, rayon `20px` (paysage `1296 × 736px` ; vidéo 9:16 centrée en ratio natif dans scène studio sans rognage ; série 3 photos en grille `3 × 4:5`) | `770px` de large, ratio préservé | `350px` de large, ratio préservé |
| Pile contenu (`Content Stack`) | Flex horizontal `justify-content: space-between`, `gap: 45px` (`872px` récit + `379px` carte) | Flex colonne, `gap: 40px` | Flex colonne, `gap: 30px` |
| Récit gauche | `max-width: 872px`, `padding-right: 16px` (`856px` texte) | `100%` (`770px`), `padding-right: 16px` | `100%` (`350px`), `padding-right: 0` |
| Carte sombre client (droite) | `width: 379px`, padding `40px 32px`, `gap: 20px`, rayon `20px`, 4 lignes (`Client`, `Pays`, `Compte Instagram`, `Publication`) + 3 séparateurs `1px` | `width: 379px`, padding `32px 24px`, `gap: 18px` | `width: 100%`, padding `24px 20px`, `gap: 16px`, rayon `16px` |
| Navigation inter-projets | Lien retour `portfolio.html` + lien projet suivant | Idem | Empilé pleine largeur |

---

## 3. Pages Expertises (`design/services/*.html`, 6 pages)

Modèle de référence : `/service/branding-identity` (`image copy 10.png`).

| Élément | Desktop (`1440px`) | Tablette (`1024px`) | Mobile (`390px`) |
| --- | --- | --- | --- |
| En-tête & bannière | Padding `100px 0 60px` (sous header `112px`), `gap: 60px`, conteneur `1296px` | `72px 0 40px`, `gap: 40px`, `770px` | `48px 0 32px`, `gap: 30px`, `350px` |
| Titre `<h1>` | `72px / 79.2px`, majuscules, centré | `56px / 61.6px` | `40px / 44px` |
| Visuel d’ouverture | `1296 × 763px` (ou scène studio sans déformation pour formats portrait/vidéo), rayon `20px` | `770 × 388px` | `350 × 169px` (ou ratio adapté sans rognage) |
| Colonne éditoriale | `max-width: 960px` centré dans `1296px` | `100%` (`770px`) | `100%` (`350px`) |
| Sous-titres & texte | `<h2>` `32px / 38.4px`, `<p>` `20px / 36px` (`margin-top: 20px`) | `<h2>` `28px`, `<p>` `18px` | `<h2>` `24px`, `<p>` `18px` |
| Renvoi final | Lien vers `portfolio.html` / **Réalisation** associée et `@noma_agencybj` avant le footer commun | Idem | Idem |

---

## 4. Menu déroulant `Pages`, Page `404` et Page `Contact`

| Écran / Composant | Desktop (`1440px`) | Tablette (`1024px`) | Mobile (`390px`) |
| --- | --- | --- | --- |
| Menu `Pages` | Panneau flottant centré sous `Pages` (`width: 224px`, `padding: 20px`, `border-radius: 16px`, `gap: 8px`, ombre douce), chevron `180°` | Idem | Accordéon intégré dans `.main-nav` au clic sur `Pages` |
| Page `404.html` | Sans footer (`min-height` viewport) : illustration gauche (`~540px`) + bloc texte droite (`508px`, `<h1>` `72px` + bouton `Retour à l’accueil`) | Empilé centré ou 2 colonnes souples | Colonne unique : illustration (`277px`) au-dessus du titre `40px` et du bouton |
| Page `contact.html` | `<h1>` centré `72px` + carte formulaire blanche (`max-width: 900px`, `border-radius: 24px`, champs soulignés `1px`, bouton `Envoyer le message`) + pied de page commun | `<h1>` `56px`, carte pleine largeur utile (`770px`) | `<h1>` `40px`, carte `350px` avec padding réduit |

