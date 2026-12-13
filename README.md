# NOVA Site Skills

Sept compétences pour préparer un dépôt, cadrer un brief, analyser une référence Framer, créer une maquette Paper puis intégrer le site et ses animations.

## Installer les compétences

Prérequis. Node.js 22.20 ou supérieur et npm.

Depuis la racine du projet cible, lance cette commande avec le chemin de l’archive `nova-site-skills-0.1.0.tgz`.

```sh
npx --yes --package=/chemin/vers/nova-site-skills-0.1.0.tgz -- nova-site-skills \
  --agent codex claude-code gemini-cli --skill '*' --yes
```

Garde les CLI que tu utilises après `--agent`. Ajoute `--global` pour installer les compétences pour tous tes projets. L’installateur copie les fichiers dans les dossiers utilisés par les agents sélectionnés, y compris les références incluses dans les compétences.

Si tu as déjà une copie du dépôt NOVA, tu peux aussi installer les compétences depuis son dossier `skills/`.

```sh
npx --yes skills@1.10.1 add /chemin/vers/NOVA/skills \
  --agent codex claude-code gemini-cli --skill '*' --copy --yes
```

Pour vérifier le contenu de l’archive avant l’installation, utilise `--list` à la place des options de sélection et de confirmation. Une nouvelle version s’installe avec la même commande et le chemin de sa nouvelle archive.

## Lancer les compétences

| Compétence | Résultat |
| --- | --- |
| `site-preparer-depot` | Instructions du dépôt, chemins des livrables et inventaire des ressources de marque |
| `site-preparer-brief` | Entretien et brief du site |
| `framer-relever-design` | Système de design adapté à la marque |
| `framer-mesurer-artboards` | Mesures et captures desktop et mobile |
| `framer-relever-animations` | Déclenchements, durées, courbes, interactions et rejeu |
| `paper-maquetter-site` | Maquette éditable et relevés Paper sauvegardés |
| `html-integrer-site` | Site responsive et animations vérifiées dans le navigateur |

Dans Codex, commence par `$site-preparer-depot`. Dans Claude Code, lance `/site-preparer-depot`. Ces deux agents ont une configuration d’invocation manuelle. Pour les autres CLI, mentionne la compétence par son nom selon leur interface.

Les relevés et la vérification utilisent Chrome DevTools ou un navigateur capable de mesurer les mêmes propriétés. La création et la lecture exacte de la maquette utilisent le MCP Paper connecté à l’agent.

## Fabriquer l’archive

À la racine du dépôt NOVA, lance `npm pack`. L’archive contient les compétences, leurs références, le manifeste npm et l’installateur.
