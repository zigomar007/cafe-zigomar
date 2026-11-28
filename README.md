# Radio Zigomar

Projet complet de Radio Zigomar : site public, lecteur radio persistant, métadonnées du direct, historique des titres, pochettes des programmes, page Le Bistrot et espace d’administration.

## Fonctionnalités

- Lecteur radio persistant avec flux audio et métadonnées SSE Zeno.
- Association automatique des pochettes via les URLs GitHub Pages du dossier [`pochettes/`](./pochettes/).
- Historique local des titres avec heure de détection et pochette.
- Pages d’accueil, contact, administration et Le Bistrot de Zigomar.
- Backend tRPC, authentification et persistance des messages de contact.

## Développement local

Prérequis : Node.js 20+, pnpm et les variables d’environnement du projet.

```bash
pnpm install
pnpm dev
```

Vérifications :

```bash
pnpm check
pnpm test
pnpm build
```

Le projet complet utilise un backend Node.js et une base MySQL/TiDB. Il ne peut donc pas fonctionner uniquement comme un site GitHub Pages statique. Le dépôt GitHub contient le code source et les pochettes ; le déploiement applicatif reste à effectuer sur un hébergeur compatible avec le backend et les variables d’environnement.

## Pochettes

Les règles du lecteur utilisent les liens directs GitHub Pages. Pour remplacer une pochette, conservez exactement son nom et son emplacement dans `pochettes/`. Une nouvelle émission nécessite l’ajout d’une règle de titre dans `client/src/components/RadioPlayer.tsx`.
