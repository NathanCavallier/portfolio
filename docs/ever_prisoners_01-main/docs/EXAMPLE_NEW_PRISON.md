# 🔧 Exemple Pratique : Ajouter une Nouvelle Prison

Ce guide vous montre comment créer et intégrer une nouvelle prison dans le Codex-vault.

## 1. Création avec Template (Méthode Rapide)

```typescript
import { ContentGenerator } from '@/utils/contentGenerator'

// Créer la prison "Bibliothèque des Silences"
const nouvellePrison = ContentGenerator.createPrisonTemplate(
  'Bibliothèque des Silences',
  'Library of Silences', 
  'Logos', // Pilier : Connaissance & Langage
  'Beta'   // Priorité
)

// Personnaliser le contenu
nouvellePrison.guardian = {
  fr: 'Le Bibliothécaire Muet',
  en: 'The Mute Librarian'
}

nouvellePrison.escapeCondition = {
  fr: 'Prononcer le mot qui n\'a jamais été écrit',
  en: 'Speak the word that was never written'
}

nouvellePrison.theme = {
  fr: 'Silence, Connaissance Interdite, Censure',
  en: 'Silence, Forbidden Knowledge, Censorship'
}

nouvellePrison.lore = {
  fr: 'Dans les couloirs infinis de cette bibliothèque, chaque livre lu devient muet. Les prisonniers perdent progressivement leur voix à mesure qu\'ils accumulent les connaissances.',
  en: 'In the infinite corridors of this library, each book read becomes mute. Prisoners progressively lose their voice as they accumulate knowledge.'
}
```

## 2. Création Manuelle Complète

```typescript
import { MultilingualPrison } from '@/types/multilingual'
import { generateId } from '@/utils/contentGenerator'

const bibliothequeDesSilences: MultilingualPrison = {
  id: generateId('prison'),
  name: {
    fr: 'Bibliothèque des Silences',
    en: 'Library of Silences'
  },
  description: {
    fr: 'Une prison-bibliothèque où la connaissance se paye par la perte de la parole',
    en: 'A prison-library where knowledge is paid for by the loss of speech'
  },
  pillar: 'Logos',
  priority: 'Beta',
  status: 'Actif',
  guardian: {
    fr: 'Le Bibliothécaire Muet',
    en: 'The Mute Librarian'
  },
  escapeCondition: {
    fr: 'Prononcer le mot qui n\'a jamais été écrit',
    en: 'Speak the word that was never written'
  },
  theme: {
    fr: 'Silence, Connaissance Interdite, Censure',
    en: 'Silence, Forbidden Knowledge, Censorship'
  },
  lore: {
    fr: 'Dans les couloirs infinis de cette bibliothèque, chaque livre lu devient muet. Les prisonniers perdent progressivement leur voix à mesure qu\'ils accumulent les connaissances. Certains disent qu\'au centre se trouve le Livre des Mots Perdus, contenant tous les termes que l\'humanité a oubliés.',
    en: 'In the infinite corridors of this library, each book read becomes mute. Prisoners progressively lose their voice as they accumulate knowledge. Some say that at the center lies the Book of Lost Words, containing all the terms humanity has forgotten.'
  },
  mechanics: {
    timeDistortion: 0.8, // Le temps s'écoule plus lentement
    difficultyRating: 4,  // Difficulté élevée
    uniqueRules: [
      {
        fr: 'Chaque livre lu retire une syllabe de votre vocabulaire',
        en: 'Each book read removes a syllable from your vocabulary'
      },
      {
        fr: 'La communication non-verbale est interdite',
        en: 'Non-verbal communication is forbidden'
      }
    ]
  },
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  version: '1.0.0',
  author: 'Créateur Ever Prisoners',
  tags: ['logos', 'beta', 'silence', 'connaissance']
}
```

## 3. Intégration dans les Données

Modifiez le fichier `/src/app/prisons/page.tsx` pour ajouter la nouvelle prison :

```typescript
// Ajoutez votre prison dans le tableau existant
const prisons: Prison[] = [
  // ... prisons existantes
  {
    id: bibliothequeDesSilences.id,
    name: bibliothequeDesSilences.name.fr, // Version française pour l'affichage
    description: bibliothequeDesSilences.description.fr,
    pillar: bibliothequeDesSilences.pillar,
    priority: bibliothequeDesSilences.priority,
    status: bibliothequeDesSilences.status,
    guardian: bibliothequeDesSilences.guardian.fr,
    escapeCondition: bibliothequeDesSilences.escapeCondition.fr,
    theme: bibliothequeDesSilences.theme.fr,
    lore: bibliothequeDesSilences.lore.fr
  }
]
```

## 4. Validation et Test

```typescript
import { ContentValidator } from '@/utils/contentGenerator'

// Valider la nouvelle prison
const errors = ContentValidator.validatePrison(bibliothequeDesSilences)

if (errors.length === 0) {
  console.log('✅ Prison valide !')
} else {
  console.log('❌ Erreurs trouvées:', errors)
}
```

## 5. Ajout d'Artefacts Liés

Créons un artefact associé à cette prison :

```typescript
const signetEternel = ContentGenerator.createArtifactTemplate(
  'Signet Éternel',
  'Eternal Bookmark',
  'Outil',
  bibliothequeDesSilences.id
)

signetEternel.description = {
  fr: 'Un signet qui marque non pas une page, mais un moment dans le temps',
  en: 'A bookmark that marks not a page, but a moment in time'
}

signetEternel.power = 3
signetEternel.rarity = 'Épique'

signetEternel.effects = {
  primary: {
    fr: 'Permet de revenir à la page précédemment lue',
    en: 'Allows returning to the previously read page'
  },
  secondary: [
    {
      fr: 'Révèle les mots effacés',
      en: 'Reveals erased words'
    }
  ],
  sideEffects: [
    {
      fr: 'Risque de perdre une syllabe à chaque utilisation',
      en: 'Risk of losing a syllable with each use'
    }
  ]
}

signetEternel.requirements = [
  {
    fr: 'Avoir lu au moins 100 livres dans la Bibliothèque',
    en: 'Have read at least 100 books in the Library'
  }
]

signetEternel.warnings = [
  {
    fr: 'Usage excessif peut mener au mutisme complet',
    en: 'Excessive use may lead to complete muteness'
  }
]
```

## 6. Création d'une Faction Associée

```typescript
const gardiensDuSilence = ContentGenerator.createFactionTemplate(
  'Gardiens du Silence',
  'Guardians of Silence',
  'Mystique'
)

gardiensDuSilence.description = {
  fr: 'Anciens prisonniers devenus gardiens, ils protègent les connaissances dangereuses',
  en: 'Former prisoners turned guardians, they protect dangerous knowledge'
}

gardiensDuSilence.goals = [
  {
    fr: 'Préserver les connaissances interdites',
    en: 'Preserve forbidden knowledge'
  },
  {
    fr: 'Empêcher la propagation de vérités dangereuses',
    en: 'Prevent the spread of dangerous truths'
  }
]

gardiensDuSilence.methods = [
  {
    fr: 'Surveillance silencieuse',
    en: 'Silent surveillance'
  },
  {
    fr: 'Effacement sélectif de mémoires',
    en: 'Selective memory erasure'
  }
]

gardiensDuSilence.associatedPrisons = [bibliothequeDesSilences.id]
```

## 7. Test et Finalisation

1. **Lancez l'application** : `npm run dev`
2. **Naviguez vers** `/prisons`
3. **Vérifiez** que la nouvelle prison apparaît
4. **Testez les filtres** (Pilier : Logos, Priorité : Beta)
5. **Validez les traductions** en changeant de langue

## 8. Export et Documentation

```typescript
// Export pour sauvegarde
const prisonsData = [bibliothequeDesSilences]
const jsonExport = ContentImportExport.exportToJSON(prisonsData, 'prison')

// Export Markdown pour documentation
const markdownDoc = ContentImportExport.exportPrisonsToMarkdown(
  [bibliothequeDesSilences], 
  'fr'
)
```

## 9. Bonnes Pratiques Spécifiques

### Cohérence Thématique
- ✅ **Respecter le pilier** : Logos = Connaissance, Langage
- ✅ **Ironie conceptuelle** : Accumuler la connaissance = Perdre la parole
- ✅ **Condition d'évasion logique** : En rapport avec le thème

### Traductions
- ✅ **Français d'abord** : Langue créative de référence  
- ✅ **Anglais fidèle** : Préservation du sens et de l'atmosphère
- ✅ **Terminologie cohérente** : "Bibliothécaire" = "Librarian"

### Mécaniques
- ✅ **Règles uniques** : Spécifiques à cette prison
- ✅ **Équilibre gameplay** : Challenging mais pas impossible
- ✅ **Intégration système** : Compatible avec les mécaniques globales

Cette méthodologie vous permet de créer du contenu riche et cohérent pour l'univers Ever Prisoners ! 🏛️📚