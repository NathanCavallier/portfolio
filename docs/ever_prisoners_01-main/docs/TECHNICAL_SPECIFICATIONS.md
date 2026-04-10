# Ever Prisoners - Spécificités Techniques Avancées

## Vue d'ensemble

Ce système implémente les mécaniques sophistiquées de l'univers Ever Prisoners, alignées sur votre vision créative avec une architecture technique robuste.

## 🏛️ Stack de Lois - Architecture Légale Hiérarchique

### Concept
- **Axiomes Fondamentaux** : Lois immuables inscrites dans la réalité de chaque prison
- **Lois Locales** : Dérivées des axiomes, adaptées par les factions
- **Interprétations** : Variations contextuelles créant des conflits
- **Mécanisme de Résolution** : Système de médiation et d'arbitrage

### Implémentation Technique
```sql
-- Structure hiérarchique
Axioms (immutable=true, priority=1) 
  ↓ 
Local_Laws (derived_from_axiom=true, enforcement_level=1-10)
  ↓
Law_Interpretations (influence_weight, followers_count)
  ↓
Conflicts (active/resolved, impact_level)
```

### Métriques Clés
- **Stabilité du Stack** : 0.0 (chaos) à 1.0 (ordre parfait)
- **Niveau d'Application** : Efficacité de l'enforcement (1-10)
- **Conflits Actifs** : Contradictions non résolues entre lois

## 💰 Économie des Ressources - Système de Conversion Traçable

### Types de Ressources
1. **Hard Resources** : Matières physiques (Cristaux, Structures, Outils)
2. **Soft Resources** : Ressources conceptuelles (Mémoires, Connaissances, Émotions)  
3. **Energy Resources** : Essence temporelle, Énergie visionnaire
4. **Currencies** : Monnaies locales avec taux de change dynamiques

### Mécaniques de Conversion
- **Taux Base** : Ratio fondamental de transformation
- **Multiplicateurs Dynamiques** : 
  - Facteur de trafic (demande)
  - Pénalité de stabilité (conditions)
  - Facteur temporel (moment optimal)
- **Traçabilité Cryptographique** : Hash de vérification pour chaque transaction

### Exemple de Conversion
```javascript
// Cristallisation Mnésique
Input: { memory_fragments: 5, temporal_essence: 100 }
Output: { crystallized_matter: 2 }
Base_Rate: 0.87
Success_Rate: 0.92
Conditions: ["safe_environment", "visionary_presence"]
```

## 🌐 Nexus - Réseau de Portails Sophistiqué

### Types de Nexus
- **PORTAL_ARCANIC** : Portails magiques stables
- **DREAM_BRIDGE** : Passages oniriques
- **MIRROR_GATE** : Connexions par reflets
- **RITUAL_CIRCLE** : Activation par cérémonie
- **EQUATION_WORMHOLE** : Tunnels mathématiques
- **TEMPORAL_RIFT** : Failles dans le temps

### Système de Coûts Dynamiques
```json
{
  "base_cost": {"energy": 150, "memory_fragments": 2},
  "dynamic_multipliers": {
    "traffic_factor": 1.2,    // Plus de trafic = plus cher
    "stability_factor": 0.8,  // Instabilité = coût imprévisible  
    "time_factor": 1.0        // Moments optimaux = réduction
  }
}
```

### Prérequis de Passage
- **Ressources** : Matériaux nécessaires
- **Connaissances** : Savoirs spécialisés requis
- **Relations** : Autorisations de factions
- **Niveau de Puissance** : Seuil visionnaire minimum

### Contrôle d'Accès
- Niveaux : `public` → `restricted` → `private` → `forbidden`
- Whitelist/Blacklist par faction
- Conditions de contournement d'urgence

## 👁️ Système Visionnaires 2% - Équilibrage Sophistiqué

### Distribution des Niveaux
1. **Émergent** (0.01-0.25%) : Perception accrue, intuition développée
2. **Accompli** (0.26-0.75%) : Manipulation mineure, télépathie limitée  
3. **Maître** (0.76-1.50%) : Altération réalité, voyage interdimensionnel
4. **Transcendant** (1.51-2.00%) : Création de réalité, omniscience locale

### Mécanismes d'Équilibrage
- **Épuisement Cosmique** : Limite naturelle d'énergie
- **Pression Sociale** : Résistance de la population
- **Rareté des Ressources** : Limitation par les matériaux
- **Effets Secondaires** : Traumas et pénalités d'usage

### Système d'Apprentissage
- **Slots de Capacités** : Limite d'aptitudes simultanées
- **Niveaux de Maîtrise** : 1-10 avec bonus d'efficacité
- **Coûts d'Apprentissage** : Exponentiels par niveau
- **Modificateurs Personnels** : Bonus/malus individuels

### Exemple de Visionnaire
```json
{
  "name": "Aria la Tisseuse",
  "power_percentage": 1.23,
  "level": "Maître",
  "known_abilities": [
    {
      "name": "Tissage de Réalité",
      "mastery_level": 7,
      "energy_cost": 180,
      "success_rate": 0.89,
      "cooldown": 240
    }
  ],
  "energy": {"current": 234, "max": 450},
  "fatigue_level": 0.52,
  "cost_modifiers": {
    "base": 0.85,
    "trauma_penalty": 1.2,
    "enhancement_bonus": 0.9
  }
}
```

## 🛠️ Architecture Technique

### Backend API
- **PostgreSQL** : Base de données relationnelle avec JSON
- **GraphQL** : API avec résolveurs personnalisés
- **Node.js/Express** : Serveur avec WebSockets temps réel

### Frontend React
- **Next.js 15** : Framework avec App Router
- **TypeScript** : Typage strict pour la complexité
- **Tailwind CSS** : Styling avec design system
- **Framer Motion** : Animations fluides
- **React Query v5** : Gestion d'état et cache

### Mécaniques de Jeu
- **Calculs Temps Réel** : Coûts dynamiques recalculés
- **Système d'Événements** : Réactions en chaîne
- **Intelligence Artificielle** : Équilibrage automatique
- **Métriques** : Analytics et monitoring continu

## 📊 Métriques et Analytics

### Dashboards Intégrés
1. **Vue d'Ensemble** : Statistiques globales du système
2. **Visionnaires** : Suivi individuel et collectif
3. **Capacités** : Analyse des pouvoirs et apprentissage
4. **Équilibrage** : Mécanismes de régulation

### Vues SQL Optimisées
```sql
-- Distribution des pouvoirs visionnaires
CREATE VIEW visionary_power_distribution AS SELECT...

-- Efficacité des nexus
CREATE VIEW nexus_efficiency_metrics AS SELECT...

-- Analytics des conversions
CREATE VIEW resource_conversion_analytics AS SELECT...
```

## 🎮 Interface Utilisateur

### Navigation Avancée
- Accès direct aux mécaniques via `/mechanics`
- Onglets spécialisés par système
- Indicateurs de statut temps réel
- Badges "Avancé" pour les fonctions complexes

### Composants Interactifs
- **LawStackViewer** : Visualisation de la hiérarchie légale
- **ResourceEconomyTracker** : Suivi économique en temps réel
- **NexusNetworkViewer** : Cartographie des connexions
- **VisionarySystemDashboard** : Tableau de bord des pouvoirs

### Expérience Utilisateur
- Animations fluides avec Framer Motion
- États de chargement et erreurs élégants
- Responsive design pour tous écrans
- Thème sombre optimisé pour l'immersion

## 🔧 Guide de Développement

### Installation
```bash
# Backend API
cd api && npm install && node src/app.js

# Frontend Next.js  
cd codex-vault && npm install && npm run dev
```

### Structure des Fichiers
```
api/src/
├── graphql/schema.graphql         # Schéma GraphQL de base
├── graphql/advanced-schema.graphql # Extensions techniques
└── graphql/resolvers.js           # Logique métier

codex-vault/src/
├── app/mechanics/page.tsx         # Page principale mécaniques
├── components/mechanics/          # Composants spécialisés
│   ├── LawStackViewer.tsx
│   ├── ResourceEconomyTracker.tsx
│   ├── NexusNetworkViewer.tsx
│   └── VisionarySystemDashboard.tsx
└── hooks/useData.ts              # Hooks React Query
```

### Prochaines Étapes
1. **Intégration Base de Données** : Implémentation des schémas étendus
2. **API GraphQL** : Résolveurs pour les mécaniques avancées
3. **Temps Réel** : WebSockets pour les mises à jour live
4. **Tests** : Suite de tests pour la logique métier
5. **Documentation** : Guide utilisateur détaillé

---

*Cette architecture technique transforme votre vision créative en système fonctionnel, maintenant l'immersion narrative tout en offrant une profondeur mécanique authentique.*