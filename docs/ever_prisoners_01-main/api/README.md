# Ever Prisoners API

API GraphQL pour l'univers transmédia Ever Prisoners - Backend pour le Codex Vault et les applications futures.

## 🌟 Fonctionnalités

- **API GraphQL** complète avec schéma typé
- **Base de données PostgreSQL** avec modèles relationnels
- **Modèles de données** pour Prisons, Factions, Artefacts, Personnages
- **Queries avancées** avec filtres et relations
- **Mutations** pour création et mise à jour des données
- **Interface GraphiQL** pour le développement
- **Gestion d'erreurs** robuste

## 🏗️ Architecture

```
api/
├── src/
│   ├── app.js              # Serveur Express principal
│   ├── database/
│   │   ├── connection.js   # Connexion PostgreSQL
│   │   └── migrate.js      # Migrations et initialisation
│   ├── models/             # Modèles de données
│   │   ├── Prison.js
│   │   ├── Faction.js
│   │   ├── Artifact.js
│   │   ├── Character.js
│   │   └── index.js
│   └── graphql/
│       ├── schema.graphql  # Schéma GraphQL
│       └── resolvers.js    # Resolvers
├── scripts/
│   ├── dev-server.js      # Script de développement
│   └── test-api.js        # Tests de l'API
└── package.json
```

## 🚀 Installation et Configuration

### 1. Installation des dépendances
```bash
cd api
npm install
```

### 2. Configuration de l'environnement
```bash
# Copier le template d'environnement
cp .env.template .env

# Éditer les variables d'environnement
nano .env
```

Variables importantes à configurer :
- `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`
- `PORT` (défaut: 4000)
- `FRONTEND_URL` (défaut: http://localhost:3000)

### 3. Configuration de PostgreSQL

Créer la base de données :
```sql
CREATE DATABASE ever_prisoners;
CREATE USER your_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE ever_prisoners TO your_user;
```

### 4. Initialisation de la base de données
```bash
# Initialise la base avec le schéma et les données de base
npm run db:init
```

## 📡 Démarrage

### Mode développement
```bash
npm run dev
```

### Mode production
```bash
npm start
```

Le serveur démarre sur `http://localhost:4000` (ou le port configuré).

## 🔍 Endpoints

- **GraphQL API**: `/graphql`
- **GraphiQL Interface**: `/graphql` (en mode développement)
- **Health Check**: `/health`
- **API Info**: `/api/info`

## 🧪 Tests

### Tests fonctionnels complets
```bash
npm test
```

### Tests Jest (future implémentation)
```bash
npm run test:jest
```

## 📊 Utilisation GraphQL

### Requêtes d'exemple

#### Récupérer toutes les prisons avec leurs factions
```graphql
query GetPrisons {
  prisons {
    id
    name
    codename
    core_law
    priority_level
    factions {
      faction {
        name
        category
      }
      influence_level
    }
  }
}
```

#### Récupérer une prison spécifique avec tous ses détails
```graphql
query GetPrisonDetails($id: ID!) {
  prison(id: $id) {
    name
    codename
    core_law
    derived_rules
    hard_resources
    soft_resources
    geography
    climate
    population_estimate
    artifacts {
      name
      type
      powers
      is_central
    }
    stats {
      faction_count
      character_count
      visionary_count
      visionary_percentage
    }
  }
}
```

#### Récupérer tous les Visionnaires
```graphql
query GetVisionaries {
  visionaries {
    name
    title
    current_prison {
      name
      codename
    }
    faction {
      name
      category
    }
    artifacts {
      artifact {
        name
        type
        powers
      }
      mastery_level
    }
  }
}
```

### Mutations d'exemple

#### Créer une nouvelle prison
```graphql
mutation CreatePrison($input: PrisonInput!) {
  createPrison(input: $input) {
    id
    name
    codename
    core_law
    created_at
  }
}
```

Variables :
```json
{
  "input": {
    "name": "Nouvelle Prison",
    "codename": "nouvelle",
    "core_law": "Loi fondamentale",
    "derived_rules": ["Règle 1", "Règle 2"],
    "hard_resources": ["Ressource A"],
    "soft_resources": ["Ressource B"],
    "priority_level": 3
  }
}
```

## 🔧 Modèles de Données

### Prison
- Informations de base (nom, code, loi centrale)
- Ressources (dures/molles)
- Géographie et climat
- Relations avec factions, artefacts, personnages

### Faction
- Catégorie et croyances
- Méthodes et ressources contrôlées
- Structure de pouvoir
- Présence dans différentes prisons

### Artefact
- Type et pouvoirs
- Coûts d'utilisation
- Conditions de découverte
- Association avec personnages

### Character (Personnage)
- Profil complet (motivations, peurs, compétences)
- Statut Visionnaire
- Relations entre personnages
- Possession d'artefacts

## 🔒 Sécurité

- CORS configuré pour le frontend
- Validation des entrées (à implémenter avec Zod)
- Gestion des erreurs sécurisée
- Préparation pour JWT (authentification future)

## 📈 Performance

- Connexions PostgreSQL en pool
- Requêtes optimisées avec jointures
- Préparation pour Redis (cache futur)
- Pagination sur les requêtes importantes

## 🐛 Debug et Logging

En mode développement :
- Logs détaillés des requêtes
- Interface GraphiQL accessible
- Stack traces complètes des erreurs

## 📝 Contribution

1. Les modèles suivent les conventions de l'univers Ever Prisoners
2. Toutes les requêtes doivent gérer les cas d'erreur
3. Les relations entre entités doivent être maintenues
4. Documentation GraphQL obligatoire pour nouveaux types

## 🔮 Roadmap

- [ ] Authentification JWT
- [ ] Cache Redis
- [ ] Subscriptions GraphQL temps réel  
- [ ] API REST complémentaire
- [ ] Tests automatisés complets
- [ ] Monitoring et métriques