# 🎮 Game Development - Ever Prisoners

## Structure des Projets Gaming

### 🖥️ PC Game (Principal)
- **Engine** : Unity 2023.x / Unreal Engine 5 / Godot 4
- **Genre** : Aventure narrative / Puzzle-Platformer
- **Perspective** : Visionnaire navigant dans les prisons-royaumes

#### Architecture Technique
```
pc-game/
├── Assets/
│   ├── Scripts/
│   │   ├── Core/              # Systèmes centraux
│   │   ├── Prison/            # Logique des prisons
│   │   ├── Character/         # Système de personnages
│   │   └── UI/                # Interface utilisateur
│   ├── Prefabs/               # Objets pré-configurés
│   ├── Scenes/                # Scènes par prison
│   ├── Materials/             # Matériaux et shaders
│   └── Audio/                 # Sons et musiques
├── ProjectSettings/           # Configuration Unity/Engine
└── Documentation/
```

#### Intégration Codex Vault
- **Import automatique** des données de prisons via API GraphQL
- **Structure narrative** → Progression des niveaux (9 étapes)
- **Lore et descriptions** → Textes de jeu et dialogues
- **Artefacts** → Objets collectibles avec pouvoirs contextuels

### 📱 Mobile Game
- **Engine** : Unity avec adaptations mobiles
- **Genre** : Puzzle narratif simplifié
- **Monétisation** : Freemium avec épisodes premium

#### Spécificités Mobiles
```
mobile-game/
├── Simplified-Gameplay/       # Mécaniques simplifiées
├── Touch-Controls/           # Contrôles tactiles
├── Episode-System/           # Système épisodique
└── Monetization/            # Achats intégrés
```

### 🕹️ Console Adaptations
- **PlayStation / Xbox** : Version complète avec adaptations manettes
- **Nintendo Switch** : Version portable optimisée

### 🌐 Web Game
- **WebGL Build** : Version navigateur
- **Marketing Tool** : Démos jouables des prisons

## 🔗 Liens avec l'Écosystème

### Data Flow depuis Codex Vault
1. **Prisons** → Niveaux/Mondes de jeu
2. **Factions** → PNJ et antagonistes  
3. **Artefacts** → Items et pouvoirs
4. **Structure narrative** → Progression et quêtes

### Assets Partagés
- **Character Designs** → Modèles 3D
- **Environmental Art** → Textures et environnements
- **UI Elements** → Interface cohérente

## 🎯 Objectifs de Développement

### Phase 1 : Prototype (Q1 2026)
- [ ] Prototype d'une prison complète (ex: Prison Émotionnelle)
- [ ] Intégration API Codex Vault
- [ ] Mécaniques de base du Visionnaire

### Phase 2 : Vertical Slice (Q2 2026)  
- [ ] 3 prisons jouables
- [ ] Systèmes de progression
- [ ] Interface finalisée

### Phase 3 : Production (Q3-Q4 2026)
- [ ] Les 48 prisons implémentées
- [ ] Polish et optimisation
- [ ] Tests et débuggage

## 🛠️ Outils de Développement

### Intégration Continue
- **Version Control** : Git LFS pour les assets
- **Build Pipeline** : Builds automatiques multi-plateformes
- **Testing** : Tests unitaires et d'intégration

### Collaboration
- **Art Pipeline** : Import automatique des assets depuis les outils 2D/3D
- **Localization** : Système multilingue connecté au Codex
- **Analytics** : Tracking du gameplay pour itération