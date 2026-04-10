# Ever Prisoners - Projet Transmédia

## Vision
Un univers de Prisons-Royaumes où 98% des habitants ignorent leur emprisonnement, et 2% de Visionnaires perçoivent les failles de la réalité.

## Architecture Technique

### Core System (Codex Vault)
- **Frontend**: Next.js 14+ avec TypeScript
- **Backend**: Node.js avec Express/Fastify
- **Base de données**: PostgreSQL pour la cohérence ACID + Redis pour cache
- **API**: GraphQL pour queries complexes du lore
- **Documentation**: Obsidian/GitBook pour bible vivante

### Applications
- **Web Codex**: Interface d'exploration de l'univers
- **Mobile Game**: React Native ou Flutter
- **Admin Tools**: Gestion du contenu et mécaniques

### Déploiement
- **Cloud**: Azure/Vercel pour scalabilité
- **CI/CD**: GitHub Actions
- **Monitoring**: Application Insights pour analytics

## Structure du Projet
```
ever_prisoners_01/
├── docs/                 # Bible de l'univers & documentation
├── codex-vault/          # Application web principale
├── mobile-game/          # Jeu mobile RPG
├── api/                  # Backend API centrale
├── database/             # Schémas & migrations
├── tools/                # Outils de développement
└── assets/               # Ressources partagées
```

## Roadmap Technique
1. **Phase 1**: Codex Vault (bible interactive)
2. **Phase 2**: API et structure données
3. **Phase 3**: Prototype mobile pour Prison Primordiale
4. **Phase 4**: Extensions transmédia

## Prochaines Étapes
1. Setup de l'environnement de développement
2. Modélisation des données (Prisons, Lois, Personnages)
3. Interface Codex pour exploration
4. Prototypage des mécaniques de jeu