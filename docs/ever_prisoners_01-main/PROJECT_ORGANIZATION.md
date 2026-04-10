# 🌟 Ever Prisoners - Organisation des Projets

## Vue d'ensemble de l'écosystème

Ever Prisoners est un univers transmedia organisé autour du **Codex Vault** (interface de développement central) et de plusieurs branches de production spécialisées.

## 📋 Structure Actuelle du Dépôt Principal

### `ever_prisoners_01/` - **Dépôt Principal (Hub)**
- **Rôle** : Centre névralgique et coordination
- **Contenu** : Outils de développement, API, base de données, documentation

```
ever_prisoners_01/
├── 🏛️ codex-vault/              # Interface admin - Création de contenu
├── 🔗 api/                      # API GraphQL pour tous les projets
├── 🗄️ database/                 # Schémas et données centralisées
├── 📚 docs/                     # Documentation technique globale
├── 🎮 game-development/         # Développement jeux (nouveau)
├── 📖 comics-production/        # Production BD/Manga (nouveau)
├── 🎬 audiovisual/              # Contenu audiovisuel (nouveau)
└── 🌐 web-projects/             # Projets web publics (à créer)
```

## 🎯 Organisation Proposée par Domaine

### 🎮 **Game Development**
#### Dossier Local : `game-development/`
- **pc-game/** - Jeu PC principal (Unity/Unreal/Godot)
- **mobile-game/** - Version mobile (Unity/Flutter/React Native)
- **console-adaptations/** - Adaptations console
- **web-game/** - Version navigateur (WebGL)
- **shared-assets/** - Assets partagés entre plateformes
- **game-design-docs/** - Documents de game design

#### Dépôts GitHub Suggérés :
- `ever-prisoners-pc-game` (Privé - Code source principal)
- `ever-prisoners-mobile` (Privé - Version mobile)
- `ever-prisoners-console` (Privé - Adaptations console)
- `ever-prisoners-game-assets` (Privé - Assets partagés)

### 📖 **Comics & Manga Production**
#### Dossier Local : `comics-production/`
- **scripts/** - Scénarios par prison (utilise la structure narrative du Codex)
- **character-designs/** - Designs de personnages
- **storyboards/** - Story-boards par chapitre
- **artwork/** - Illustrations et planches
- **lettering/** - Textes et bulles
- **printing-ready/** - Fichiers prêts pour impression

#### Dépôt GitHub Suggéré :
- `ever-prisoners-comics` (Privé - Production BD/Manga)

### 🎬 **Audiovisual Content**
#### Dossier Local : `audiovisual/`
- **animation-episodes/** - Épisodes animés par prison
- **motion-graphics/** - Animations UI/marketing
- **sound-design/** - Musiques et effets sonores
- **voice-acting/** - Doublages et scripts audio
- **video-marketing/** - Contenus promotionnels

#### Dépôt GitHub Suggéré :
- `ever-prisoners-audiovisual` (Privé - Contenu audiovisuel)

### 🌐 **Web & Community Projects**
#### Dossier Local : `web-projects/` (à créer)
- **public-webapp/** - Site web public
- **community-platform/** - Plateforme communautaire
- **marketing-site/** - Site marketing
- **admin-dashboard/** - Dashboard administrateur public

#### Dépôts GitHub Suggérés :
- `ever-prisoners-webapp` (Public - Site principal)
- `ever-prisoners-community` (Public - Outils communautaires)

## 🔄 Workflow de Développement Intégré

### 1. **Codex Vault → Tous les Projets**
Le Codex Vault génère le contenu qui alimente tous les autres projets :
- Exports JSON pour les jeux
- Scripts structurés pour les BD
- Storyboards pour l'animation
- Contenu web pour les sites

### 2. **API Centrale**
L'API GraphQL sert tous les projets :
- Données de jeux en temps réel
- Contenu pour les apps web
- Métadonnées pour la production

### 3. **Assets Partagés**
- Designs de personnages utilisés partout
- Palettes de couleurs cohérentes
- Typographies et identité visuelle

## 📊 Matrice de Responsabilités

| Aspect | Codex Vault | Game Dev | Comics | Audiovisuel | Web |
|--------|-------------|----------|---------|-------------|-----|
| **Lore & Histoire** | ✅ Création | 📥 Consomme | 📥 Adapte | 📥 Adapte | 📥 Diffuse |
| **Personnages** | ✅ Définit | 🎨 Modélise | 🎨 Dessine | 🎨 Anime | 📷 Présente |
| **Structure Narrative** | ✅ Plan 9 étapes | 🎮 Niveaux | 📚 Chapitres | 📺 Épisodes | 📄 Articles |
| **Assets Visuels** | 📝 Spécifie | 🎨 Produit | 🎨 Produit | 🎨 Produit | 🖼️ Utilise |

## 🚀 Plan de Migration vers Dépôts Séparés

### Phase 1 : Développement Local (Actuel)
- Tous les dossiers dans `ever_prisoners_01`
- Développement et prototypage rapide
- Synchronisation facile

### Phase 2 : Extraction Selective
Quand un domaine atteint une maturité suffisante :
1. Créer le dépôt spécialisé
2. Migrer le code/contenu
3. Configurer les pipelines CI/CD
4. Maintenir les liens avec l'API centrale

### Phase 3 : Écosystème Mature
- Dépôts spécialisés indépendants
- Workflows automatisés entre projets
- Releases coordonnées

## 🎯 Avantages de cette Organisation

### ✅ **Pour le Développement**
- **Séparation des préoccupations** : Chaque équipe se concentre sur son domaine
- **Cycles de release indépendants** : Les jeux et BD peuvent sortir à leur rythme
- **Sécurité adaptée** : Code source privé, contenu marketing public

### ✅ **Pour la Collaboration**
- **Équipes spécialisées** : Développeurs, artistes, scénaristes
- **Outils adaptés** : Git LFS pour les assets, workflows spécialisés
- **Permissions granulaires** : Accès selon les besoins

### ✅ **Pour la Production**
- **Pipelines optimisées** : CI/CD adapté à chaque type de contenu
- **Déploiements ciblés** : Jeux, sites web, publications
- **Tracking séparé** : Issues et features par projet

## 📋 Prochaines Étapes Recommandées

1. **Finaliser la structure locale** dans le dépôt actuel
2. **Développer les premiers prototypes** dans chaque domaine
3. **Identifier les domaines prioritaires** pour extraction
4. **Créer les premiers dépôts spécialisés** (probablement le jeu PC)
5. **Configurer les workflows inter-projets**

Cette organisation permet une **évolution progressive** du monodépôt vers un écosystème de projets spécialisés, tout en maintenant la cohérence narrative et artistique grâce au Codex Vault central.