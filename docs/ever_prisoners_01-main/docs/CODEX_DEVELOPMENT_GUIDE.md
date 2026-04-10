# 🌍 Guide Complet de Développement Ever Prisoners Codex-vault

## Vue d'ensemble

Le Codex-vault Ever Prisoners est une application Next.js 15 multilingue conçue pour la gestion et l'exploration interactive de l'univers Ever Prisoners. Cette documentation vous guide pour étendre et développer le contenu.

## 🚀 Démarrage Rapide

### Installation et Lancement
```bash
cd /codex-vault
npm install
npm run dev
```

L'application sera accessible sur `http://localhost:3000` (ou 3001 si le port est occupé).

## 🌐 Architecture Multilingue

### Structure des Langues
- **Langues supportées :** Français (fr), Anglais (en), Espagnol (es), Allemand (de), Japonais (ja)
- **Langue par défaut :** Français
- **Configuration :** `next.config.ts` avec i18n intégré

### URLs Multilingues
```
/fr/prisons    → Version française
/en/prisons    → Version anglaise
/es/prisons    → Version espagnole
/               → Langue par défaut (français)
```

### Système de Traductions
- **Fichiers :** `/src/locales/fr.ts`, `/src/locales/en.ts`
- **Hook :** `useTranslations()` pour accéder aux traductions
- **Structure :** Organisation hiérarchique par section

```typescript
// Exemple d'utilisation
import { useT } from '@/hooks/useTranslations'

const t = useT()
const title = t('prisons.title') // → "Registre des Prisons-Royaumes"
```

## 📊 Structure de Données Multilingues

### Types de Base
Tous les contenus utilisent l'interface `MultilingualContent` :

```typescript
interface MultilingualContent {
  fr: string;    // Français (obligatoire)
  en: string;    // Anglais (obligatoire)  
  es?: string;   // Espagnol (optionnel)
  de?: string;   // Allemand (optionnel)
  ja?: string;   // Japonais (optionnel)
}
```

### Types Principaux
- **MultilingualPrison** : Prisons-Royaumes
- **MultilingualFaction** : Factions et alliances
- **MultilingualArtifact** : Artefacts de pouvoir

## 🔧 Outils de Développement

### Générateur de Contenu
```typescript
import { ContentGenerator } from '@/utils/contentGenerator'

// Créer une nouvelle prison
const prison = ContentGenerator.createPrisonTemplate(
  'Prison du Nexus', 
  'Nexus Prison', 
  'Topos', 
  'Alpha'
)

// Créer une faction
const faction = ContentGenerator.createFactionTemplate(
  'Gardiens du Temps',
  'Time Keepers',
  'Temporelle'
)

// Créer un artefact
const artifact = ContentGenerator.createArtifactTemplate(
  'Sablier Éternel',
  'Eternal Hourglass',
  'Outil',
  'prison_du_temps'
)
```

### Validation
```typescript
import { ContentValidator } from '@/utils/contentGenerator'

const errors = ContentValidator.validatePrison(prison)
if (errors.length === 0) {
  // Contenu valide
}
```

### Import/Export
```typescript
import { ContentImportExport } from '@/utils/contentGenerator'

// Export JSON
const jsonData = ContentImportExport.exportToJSON(prisons, 'prison')

// Import JSON  
const importedPrisons = ContentImportExport.importFromJSON(jsonString)

// Export Markdown
const markdown = ContentImportExport.exportPrisonsToMarkdown(prisons, 'fr')
```

## 🛠️ Interface d'Administration

Accédez à `/admin` pour :
- **Créer du nouveau contenu** avec templates pré-définis
- **Importer/Exporter** des données JSON
- **Valider** le contenu avant publication
- **Gérer** les traductions et versions

### Templates Disponibles
- **Prisons :** Temporelle, Sociale, Mentale
- **Factions :** Gardiens, Révolutionnaires, Mystiques  
- **Artefacts :** Clé, Amulette, Grimoire

## 📈 Workflow de Développement

### 1. Planification du Contenu
- Déterminer le **type** (Prison/Faction/Artefact)
- Choisir le **Pilier** de référence (pour les prisons)
- Définir la **priorité** et la **rareté**

### 2. Création
```typescript
// Option 1: Template rapide
const template = ContentGenerator.createPrisonTemplate(
  'Ma Nouvelle Prison',
  'My New Prison', 
  'Chronos'
)

// Option 2: Interface admin (/admin)
// Option 3: Création manuelle complète
```

### 3. Localisation
```typescript
// Structure multilingue obligatoire
const content = {
  name: {
    fr: 'Prison du Miroir Brisé',
    en: 'Shattered Mirror Prison',
    // Autres langues optionnelles
  },
  description: {
    fr: 'Une prison où la réalité se fragmente...',
    en: 'A prison where reality fragments...'
  }
}
```

### 4. Validation et Tests
- Utiliser `ContentValidator` pour vérifier la cohérence
- Tester sur l'interface publique
- Vérifier les traductions

### 5. Intégration
- Ajouter aux données existantes
- Mettre à jour les filtres si nécessaire
- Documenter les nouveautés

## 🎯 Bonnes Pratiques

### Cohérence de l'Univers
- **7 Piliers :** Chronos, Polis, Logos, Soma, Ananké, Maya, Topos
- **Priorités :** Alpha (critiques), Beta (importantes), Gamma (standard)
- **Ton :** Sombre, philosophique, poétique

### Traductions
- **Français d'abord :** Langue de référence
- **Cohérence terminologique :** Utiliser le glossaire établi
- **Contexte culturel :** Adapter sans perdre l'essence

### Structure
- **Identifiants :** Générés automatiquement
- **Versioning :** Suivi des modifications
- **Métadonnées :** Auteur, dates, tags

## 🔮 Fonctionnalités Avancées

### Système de Relations
```typescript
// Relations entre factions
relationships: {
  'faction_gardiens': {
    type: 'Alliance',
    description: { fr: 'Alliance tactique', en: 'Tactical alliance' },
    strength: 4
  }
}
```

### Révisions Collaboratives
```typescript
interface ContentRevision<T> {
  contentId: string;
  data: T;
  author: string;
  approved: boolean;
  // ... autres champs
}
```

### Modération
```typescript
interface ContentModerationStatus {
  status: 'pending' | 'approved' | 'rejected';
  moderatorNotes?: string;
  // ... autres champs
}
```

## 🗂️ Structure des Fichiers

```
/src
  /app                 # Pages Next.js
    /admin            # Interface administration
    /prisons          # Page des prisons
    /factions         # Page des factions
    /artifacts        # Page des artefacts
    /mechanics        # Page des mécaniques
  /components          # Composants réutilisables
  /hooks              # Hooks personnalisés
  /locales            # Traductions
  /types              # Définitions TypeScript
  /utils              # Utilitaires et helpers
```

## 📋 Checklist de Développement

### Nouveau Contenu
- [ ] Contenu FR complet
- [ ] Traduction EN complète  
- [ ] Validation réussie
- [ ] Test interface publique
- [ ] Documentation mise à jour

### Nouvelle Fonctionnalité
- [ ] Types TypeScript définis
- [ ] Traductions ajoutées
- [ ] Tests effectués
- [ ] Interface responsive
- [ ] Animations fluides

### Nouveau Langue
- [ ] Fichier de traduction créé
- [ ] Next.config.ts mis à jour
- [ ] Test de toutes les sections
- [ ] Validation du contenu existant

## 🚀 Étapes Suivantes

### Développement Immédiat
1. **Compléter les 48 prisons** avec contenu riche
2. **Étendre les factions** avec relations complexes
3. **Ajouter plus d'artefacts** avec effets détaillés
4. **Améliorer l'interface admin** avec éditeur WYSIWYG

### Fonctionnalités Futures
- **API GraphQL** pour données dynamiques
- **Base de données** pour persistance
- **Système d'utilisateurs** et contributions
- **Mode hors-ligne** avec PWA
- **Export PDF** des sections

Cette architecture vous permet de développer l'univers Ever Prisoners de manière scalable et maintenable. 🌟