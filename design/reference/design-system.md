# NOMA Agency — Système de design des pages Phase 2

Sources : mesures Chrome DevTools sur les deux références Framer ([`service/branding-identity`](https://innovix.framer.website/service/branding-identity) et [`work/ronald-i-personal-portfolio`](https://innovix.framer.website/work/ronald-i-personal-portfolio)), recoupées avec [`image copy 10.png`](../../image%20copy%2010.png) et [`image copy 11.png`](../../image%20copy%2011.png), et adaptées au système NOMA déjà livré dans `design/styles.css`.

## 1. Breakpoints et grille

| Variante | Plage CSS | Largeur mesurée | Largeur utile | Gouttière latérale |
| --- | --- | --- | --- | --- |
| Desktop | `>= 1200px` | `1440px` | `1296px` (`max-width: 1336px`, padding `20px` ou `90%` / `1296px`) | `72px` (`5%`) |
| Tablette | `810px – 1199px` | `1024px` | `770px` (`max-width: 810px`, padding `20px`) | `127px` |
| Mobile | `<= 809px` | `390px` | `350px` (`calc(100% - 40px)`) | `20px` |

## 2. Typographie (adaptation NOMA)

La référence Innovix utilise *Clash Grotesk* (`500`, `600`) pour les titres et *General Sans* (`400`, `500`) pour le corps. Conformément au brief NOMA et à `design/styles.css`, toutes les pages Phase 2 utilisent exclusivement la police locale **`Inter`** (`assets/InterVariable.woff2`, `--font: "Inter", Arial, sans-serif`).

| Rôle | Desktop (`>= 1200px`) | Tablette (`810–1199px`) | Mobile (`<= 809px`) | Graisse & style |
| --- | --- | --- | --- | --- |
| Titre `<h1>` (Expertise & Réalisation) | `72px / 79.2px` (`1.1`) | `56px / 61.6px` | `40px / 44px` | `800` (ou `700`), majuscules, centré, `-0.035em` |
| Titre `<h1>` (Page Portfolio) | `48px / 64px` | `40px / 48px` | `clamp(28px, 7.8vw, 36px)` | `800`, majuscules, `-0.035em` |
| Sous-titre éditorial (`<h2>` / `<h3>` Page Expertise) | `32px / 38.4px` (`1.2`) | `28px / 33.6px` | `24px / 28.8px` | `600`, `-0.025em` |
| Corps éditorial (`<p>`, `<li>`) | `20px / 36px` (`1.8`) | `18px / 32.4px` | `18px / 32.4px` | `400`, espacement supérieur `20px` (`0` sur le 1er paragraphe) |
| Badge catégorie (`Réalisation client` / `Preuve NOMA`) | `16px / 19.2px` | `15px / 18px` | `15px / 18px` | `500`, pilule `8px 16px`, rayon `45px` |
| Carte d’identité client (labels & valeurs) | `20px / 36px` | `18px / 32.4px` | `18px / 32.4px` | `500` |
| Titre invitation footer (`<h2>`) | `48px / 56px` | `40px / 48px` | `30px / 34px` | `800`, majuscules, centré |

## 3. Palette (correspondance Innovix → NOMA)

| Rôle | Valeur Innovix relevée | Token / Valeur NOMA (`design/styles.css`) | Usage Phase 2 |
| --- | --- | --- | --- |
| Fond courant | `#FFFFFF` | `--paper` (`#fff`) | Fond général de toutes les pages |
| Header collant au défilement | `#FFFDF9` | `color-mix(in srgb, var(--paper) 88%, transparent)` | Barre de navigation desktop |
| Encre principale (H1, H2, titres) | `#00170F` | `--ink` (`#172820`) | Titres, fond de la carte client sombre et du footer |
| Surface / pilule sombre | `#183028` | `--forest` (`#35493c`) | Badge catégorie, boutons principaux |
| Accent marque / repères | — | `--olive` (`#626b50`) | Surtitres `.eyebrow`, liens actifs, focus |
| Texte éditorial courant | `#374B42` | `--muted` (`#60695d`) | Paragraphes longs et listes |
| Bordures / contours header | `#8B9793` | `#abb2a4` / `--line` (`#e2e5db`) | Bouton outline, bordures de pastilles **Clients de confiance** |
| Valeurs sur fond sombre | `#F3F6EA` | `--linen` (`#f3eee4`) / `--paper` | Valeurs à droite dans la carte d’identité client |
| Accent chartreuse | `#C5E86C` | `--accent` (`#c9dc9f`) | Texte du badge sur fond `--forest`, flèche CTA, invitation footer |
| Surface studio douce | — | `--card` (`#f0f3e8`), `--sage` (`#e4ead5`), `--linen` (`#f3eee4`) | Fonds de mise en scène des vidéos 9:16 et séries photo |
| Séparateurs carte client | `rgba(139, 151, 147, 0.2)` | `rgba(196, 203, 185, 0.22)` | 3 lignes `1px` entre les 4 champs de la carte client |
| Texte secondaire footer | `#8B9793` | `--footer-muted` (`#c4cbb9`) | Liens inactifs et mentions ; lien actif de la page courante en `#fff` |

## 4. Composants réutilisables Phase 2

1. **Header & Footer communs** : identiques à `design/index.html` (`Home · About · Pages · Contact`, bouton outline `Parlons de votre projet`, invitation `VOTRE HISTOIRE MÉRITE UNE IMAGE.`, 4 colonnes + copyright). Sur chaque **Page Expertise**, le lien correspondant dans la colonne `Expertises` du footer porte `aria-current="page"` (style `#fff`).
2. **En-tête d’Expertise** : `<h1>` centré en majuscules + bannière média arrondie (`20–24px`, `1296 × 763px` sur desktop).
3. **Colonne éditoriale d’Expertise** : `max-width: 960px` centré dans `1296px` sur desktop (`100%` sur tablette/mobile), structurée en sections `<h2>` + `<p>` puis bloc de renvoi vers les **Réalisations** / `@noma_agencybj`.
4. **En-tête de Page Réalisation** : badge pilule (`Réalisation client` ou `Preuve NOMA`), `<h1>` centré, puis grand cadre média arrondi (`1296 × 736px` sur desktop pour le format paysage ou mise en scène studio `9:16` / galerie 3 colonnes pour les formats verticaux et séries photo).
5. **Bloc d’identité client sombre (à droite)** : `width: 379px` (desktop/tablette), `100%` (mobile), fond `--ink`, rayon `20px` (`16px` mobile), padding `40px 32px` (`32px 24px` tablette, `24px 20px` mobile), 4 paires label/valeur séparées par 3 filets `1px` : `Client`, `Pays`, `Compte Instagram`, `Publication`.
6. **Grille Portfolio & bandeau Clients de confiance** : réutilisation directe de `.portfolio-grid`, `.project-card`, `.project-stage`, `.project-triptych` et `.trust-grid` / `.trust-card` livrés dans `design/styles.css`.
