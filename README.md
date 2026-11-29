# Radio Zigomar

Projet complet de Radio Zigomar : site public, lecteur radio persistant, métadonnées du direct, historique des titres, pochettes des programmes, page Le Bistrot et espace d’administration.

## Fonctionnalités

- Lecteur radio persistant avec flux audio et métadonnées SSE Zeno.
- Association automatique des pochettes via les URLs GitHub Pages du dossier [`pochettes/`](./pochettes/).
- Historique local des titres avec heure de détection et pochette.
- Pages d’accueil, contact, administration et Le Bistrot de Zigomar.
- Backend tRPC, authentification et persistance des messages de contact.

## Deux modes de déploiement

### Version complète avec backend

Prérequis : Node.js 20+, pnpm et les variables d’environnement du projet.

Le dépôt conserve l’application complète : frontend React, serveur Node.js/Express/tRPC, Drizzle et schéma MySQL/TiDB. GitHub est adapté pour héberger le code source et GitHub Pages pour des fichiers statiques, mais GitHub Pages ne lance pas le serveur Node.js et ne fournit pas la base de données. La version complète doit donc être déployée sur un hébergeur compatible avec Node.js, MySQL/TiDB et les variables d’environnement du projet.

```bash
pnpm install
pnpm dev
pnpm check
pnpm test
pnpm build
```

### Version frontend statique GitHub Pages

Le workflow [`.github/workflows/pages.yml`](./.github/workflows/pages.yml) construit et publie automatiquement le frontend à chaque push sur `main`. Il utilise `VITE_STATIC_SITE=true`, la base `/cafe-zigomar/`, le routage hash et les assets locaux de `client/public/assets/`. Le build statique est généré dans `docs/`, qui contient l’`index.html` et tous les fichiers nécessaires à l’affichage.

Pour reproduire le build localement :

```bash
pnpm install
pnpm build:static
```

La page publique, le lecteur radio, les métadonnées disponibles côté navigateur, l’historique local, les pochettes et la page `Le Bistrot` restent utilisables dans ce mode. Le formulaire de contact persistant, l’authentification et l’administration nécessitent la version backend ; la route statique `/admin` affiche donc une information explicative au lieu d’appeler tRPC.

Deux méthodes sont possibles dans les réglages du dépôt GitHub : **Settings → Pages → GitHub Actions** pour utiliser le workflow, ou **Deploy from a branch → `main` → `/docs`** pour servir directement le dossier généré. L’adresse attendue est ensuite : `https://zigomar007.github.io/cafe-zigomar/`.

## Pochettes

Les règles du lecteur utilisent les liens directs GitHub Pages. Pour remplacer une pochette, conservez exactement son nom et son emplacement dans `pochettes/`. Une nouvelle émission nécessite l’ajout d’une règle de titre dans `client/src/components/RadioPlayer.tsx`.
