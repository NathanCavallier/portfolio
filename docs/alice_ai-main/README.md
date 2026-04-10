# Alice AI

Ce dépôt contient le back‑end Express/MongoDB et le front‑end Next.js de **Alice**, une assistante personnelle. Les instructions ci‑dessous expliquent comment installer et lancer le projet en local.

## Prérequis


## Installation pas à pas

1. Clonez le dépôt puis placez‑vous à sa racine.

```bash
git clone <repo-url>
cd alice_ai
```

1. Copiez le fichier `.env.example` vers `.env` et adaptez les valeurs si nécessaire.

```bash
cp .env.example .env
```

1. Installez les dépendances du back‑end puis du front‑end.

```bash
cd backend && npm install
cd ../web && npm install
```

## Lancement avec npm

Dans deux terminaux séparés :

```bash
# Terminal 1 – back‑end
cd backend
npm start
```

```bash
# Terminal 2 – front‑end
cd web
npm run dev
```

L'application sera disponible sur `http://localhost:3000` et l'API sur le port défini dans `.env` (par défaut `5002`).

### Pagination, Tri et Filtres

Les endpoints de liste (`/notes`, `/tasks`, `/projects`) renvoient un objet:

```json
{
   "data": [],
   "meta": { "page": 1, "limit": 20, "total": 0, "hasNext": false }
}
```

Paramètres communs:

- `page` (int, >=1) page courante (défaut 1)
- `limit` (int, 1-100) taille de page (défaut 20)
- `search` (string) recherche plein texte partielle (champs supportés selon ressource)
- `sort` (string) champ avec préfixe optionnel `-` pour ordre descendant. Ex: `-updatedAt`.

Spécifiques Notes:

- `tags` (csv) ex: `tags=idea,ref` (match ALL via $all)
- Champs tri autorisés: `createdAt`, `updatedAt`, `title`

Spécifiques Tasks:

- `tags` (csv), `status` (`completed` ou `incomplete`), `priority` (csv: `low,high`)
- Tri autorisé: `dueDate`, `createdAt`, `priority`, `title`

Spécifiques Projects:

- `status` (csv: `active,on_hold,completed`)
- Tri autorisé: `createdAt`, `updatedAt`, `name`

Réponses d'erreur normalisées:

```json
{ "statusCode": 400, "message": "Erreur ...", "error": "Détail technique optionnel" }
```

### Indexes MongoDB

Pour accélérer pagination/tri/filtres:

- Notes: `(user, updatedAt)`, `(user, createdAt)`, `(user, tags)`, `(user, isPinned, updatedAt)`
- Tasks: `(user, dueDate)`, `(user, isCompleted, dueDate)`, `(user, priority)`, `(user, createdAt)`, `(user, tags)`
- Projects: `(user, updatedAt)`, `(user, status)`, `(user, createdAt)`

Ces indexes sont définis dans les schémas Mongoose et se créent au lancement si `autoIndex` activé (dev). En prod, exécuter `Model.syncIndexes()` ou déployer via un script de migration.

## Lancement avec Docker

Si Docker est installé, copiez d'abord `.env.example` vers `.env` et, pour
utiliser la base MongoDB du conteneur, ajustez par exemple
`MONGODB_URI=mongodb://mongodb:27017/alice`. Lancez ensuite l'ensemble via :

```bash
docker-compose up --build
```

Cette commande démarre les services `mongodb`, `backend` et `web`. L'interface
est accessible sur `http://localhost:3000` et l'API sur le port défini dans
`.env`.

## Lint du code

Un script permet de lancer ESLint sur l'ensemble du dépôt :

```bash
npm run lint
```

Corrigez les éventuelles erreurs avant de committer vos modifications.

## Tests

Avant d'exécuter les tests ou de lancer les serveurs de développement,
assurez-vous que les dépendances ont bien été installées dans `backend`
et `web` :

```bash
cd backend && npm install
cd ../web && npm install
```

Les commandes `npm test` de ces sous-répertoires s'appuient sur Jest, qui
est installé localement avec `npm install`.

## Génération d'une clé JWT

Un script `generate-secret.js` permet de générer une clé aléatoire :

```bash
node generate-secret.js
```

Copiez la valeur retournée dans la variable `JWT_SECRET` de votre `.env`.


## Configuration du modèle Live2D

Pour afficher l'avatar animé dans l'interface de chat, copiez un dossier de modèle Live2D complet (par exemple `kei_basic_free`) dans `web/public/assets/live2d_models/`. Le fichier principal `*.model3.json` doit alors être accessible depuis `public/assets/live2d_models/<nom_du_modele>/`.

Le composant `AliceAvatar` est utilisé dans `web/src/app/chat/page.tsx` et la propriété `modelPath` pointe par défaut vers :

```text
/assets/live2d_models/kei_basic_free/kei_basic_free.model3.json
```

Le script `live2dcubismcore.js` est chargé automatiquement via `web/src/app/layout.tsx`.
