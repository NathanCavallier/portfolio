'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  CheckIcon,
  XMarkIcon,
  InformationCircleIcon,
  LightBulbIcon
} from '@heroicons/react/24/outline'
import { MultilingualPrison } from '@/types/multilingual'
import { ContentGenerator, generateId } from '@/utils/contentGenerator'
import { createMultilingualContent } from '@/locales'
import WYSIWYGEditor from './WYSIWYGEditor'
import NarrativePlanner from './NarrativePlanner'

interface PrisonCreatorProps {
  onSave: (prison: Partial<MultilingualPrison>) => void
  onCancel: () => void
  initialData?: Partial<MultilingualPrison>
}

// Données de la grille universelle pour les prisons
const PILLARS = [
  { id: 'Chronos', name: 'Chronos', desc: 'Temps & Temporalité' },
  { id: 'Polis', name: 'Polis', desc: 'Société & Gouvernance' },
  { id: 'Logos', name: 'Logos', desc: 'Connaissance & Langage' },
  { id: 'Soma', name: 'Soma', desc: 'Corps & Émotions' },
  { id: 'Ananke', name: 'Ananké', desc: 'Nécessité & Destin' },
  { id: 'Maya', name: 'Maya', desc: 'Illusion & Perception' },
  { id: 'Topos', name: 'Topos', desc: 'Espace & Lieu' }
]

const PRIORITY_LEVELS = [
  { id: 'Alpha', name: 'Alpha', desc: 'Prison critique - Pilier fondamental' },
  { id: 'Beta', name: 'Beta', desc: 'Prison importante - Développement complexe' },
  { id: 'Gamma', name: 'Gamma', desc: 'Prison standard - Cas d\'usage spécifique' }
]

const TEMPLATES_EXEMPLAIRES = {
  'Maya-Emotion': {
    name: { fr: 'Royaume Chromatopsique', en: 'Chromatopsic Kingdom' },
    surnom: { fr: 'La Cage où l\'on se noie dans ses sentiments', en: 'The Cage Where One Drowns in Feelings' },
    grandRecit: { 
      fr: 'Le monde a été peint par les émotions primordiales des Dieux. Nos sentiments sont des échos de ce pouvoir divin.', 
      en: 'The world was painted by the primordial emotions of the Gods. Our feelings are echoes of this divine power.' 
    },
    promesse: { 
      fr: 'Une société en harmonie où les émotions sont célébrées et canalisées par des rituels', 
      en: 'A society in harmony where emotions are celebrated and channeled through rituals' 
    },
    verite: { 
      fr: 'Ce n\'est pas une théocratie, c\'est une ferme. L\'Empathovore se nourrit de l\'énergie émotionnelle brute', 
      en: 'This is not a theocracy, it\'s a farm. The Empathovore feeds on raw emotional energy' 
    }
  }
}

export default function PrisonCreator({ onSave, onCancel, initialData }: PrisonCreatorProps) {
  const [currentStep, setCurrentStep] = useState(1)
  const [prisonData, setPrisonData] = useState<Partial<MultilingualPrison>>(
    initialData || {
      id: generateId('prison'),
      pillar: 'Maya',
      priority: 'Beta',
      status: 'Actif',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      version: '1.0.0'
    }
  )
  
  // State pour la planification narrative
  const [narrativeChapters, setNarrativeChapters] = useState<any[]>([])
  const [prisonType, setPrisonType] = useState<'majeure' | 'secondaire' | 'mineure'>('majeure')

  const updateField = (field: string, value: any) => {
    setPrisonData(prev => ({ ...prev, [field]: value }))
  }

  const updateMultilingualField = (field: string, lang: 'fr' | 'en', value: string) => {
    setPrisonData(prev => ({
      ...prev,
      [field]: {
        ...((prev as any)[field] || {}),
        [lang]: value
      }
    }))
  }

  const handleSave = () => {
    const finalData = {
      ...prisonData,
      narrativeStructure: {
        type: prisonType,
        chapters: narrativeChapters,
        completed: narrativeChapters.filter(c => c.completed).length,
        total: narrativeChapters.length
      }
    }
    onSave(finalData)
  }

  const applyTemplate = (templateKey: string) => {
    const template = TEMPLATES_EXEMPLAIRES[templateKey as keyof typeof TEMPLATES_EXEMPLAIRES]
    if (template) {
      setPrisonData(prev => ({
        ...prev,
        name: template.name,
        surnom: template.surnom,
        grandRecit: template.grandRecit,
        promesse: template.promesse,
        verite: template.verite,
        pillar: 'Maya'
      }))
    }
  }

  const steps = [
    { id: 1, title: 'Identité & Thème', icon: '🏰' },
    { id: 2, title: 'Illusion Fondatrice', icon: '✨' },
    { id: 3, title: 'Structure Narrative', icon: '�' }
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gray-900/50 rounded-2xl p-8 border border-gray-800/50 max-w-4xl mx-auto"
    >
      {/* En-tête avec progress */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
          🏰 Architecte de Prison-Royaume
        </h2>
        
        {/* Barre de progression */}
        <div className="flex justify-between items-center mb-6">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${
                  currentStep >= step.id 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-700 text-gray-300'
                }`}
              >
                {step.icon}
              </div>
              <div className="ml-2 hidden md:block">
                <div className={`text-sm font-medium ${
                  currentStep >= step.id ? 'text-blue-400' : 'text-gray-400'
                }`}>
                  {step.title}
                </div>
              </div>
              {index < steps.length - 1 && (
                <div className={`w-8 h-0.5 mx-4 ${
                  currentStep > step.id ? 'bg-blue-600' : 'bg-gray-700'
                }`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Templates exemplaires */}
      {currentStep === 1 && (
        <div className="mb-6 p-4 bg-blue-900/20 rounded-lg border border-blue-500/30">
          <h3 className="text-lg font-semibold text-blue-400 mb-3 flex items-center gap-2">
            <LightBulbIcon className="w-5 h-5" />
            Template Exemplaire Disponible
          </h3>
          <button
            onClick={() => applyTemplate('Maya-Emotion')}
            className="px-4 py-2 bg-blue-600/30 hover:bg-blue-600/50 text-blue-300 rounded-lg border border-blue-500/30 transition-all duration-300"
          >
            📊 Appliquer : Royaume Chromatopsique (Prison Émotionnelle)
          </button>
        </div>
      )}

      {/* Contenu des étapes */}
      <div className="space-y-6">
        {/* Étape 1: Identité & Thème */}
        {currentStep === 1 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Nom de la prison */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Nom de la Prison (Français) *
                </label>
                <input
                  type="text"
                  value={prisonData.name?.fr || ''}
                  onChange={(e) => updateMultilingualField('name', 'fr', e.target.value)}
                  placeholder="ex: Le Royaume Chromatopsique"
                  className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Prison Name (English) *
                </label>
                <input
                  type="text"
                  value={prisonData.name?.en || ''}
                  onChange={(e) => updateMultilingualField('name', 'en', e.target.value)}
                  placeholder="ex: The Chromatopsic Kingdom"
                  className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>

              {/* Surnom / Titre Poétique */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Surnom / Titre Poétique (FR)
                </label>
                <input
                  type="text"
                  value={(prisonData as any).surnom?.fr || ''}
                  onChange={(e) => updateMultilingualField('surnom', 'fr', e.target.value)}
                  placeholder="ex: Celle où l'on se noie dans ses sentiments"
                  className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Nickname / Poetic Title (EN)
                </label>
                <input
                  type="text"
                  value={(prisonData as any).surnom?.en || ''}
                  onChange={(e) => updateMultilingualField('surnom', 'en', e.target.value)}
                  placeholder="ex: The Cage Where One Drowns in Feelings"
                  className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Pilier de la Captivité */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-3">
                Pilier de la Captivité Associé *
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
                {PILLARS.map(pillar => (
                  <button
                    key={pillar.id}
                    onClick={() => updateField('pillar', pillar.id)}
                    className={`p-3 rounded-lg border text-center transition-all duration-300 ${
                      prisonData.pillar === pillar.id
                        ? 'bg-purple-600/30 border-purple-500 text-purple-300'
                        : 'bg-gray-800/30 border-gray-700 text-gray-300 hover:border-purple-500/50'
                    }`}
                  >
                    <div className="font-semibold text-sm">{pillar.name}</div>
                    <div className="text-xs mt-1 opacity-75">{pillar.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Priorité */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-3">
                Niveau de Priorité *
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {PRIORITY_LEVELS.map(priority => (
                  <button
                    key={priority.id}
                    onClick={() => updateField('priority', priority.id)}
                    className={`p-4 rounded-lg border text-left transition-all duration-300 ${
                      prisonData.priority === priority.id
                        ? 'bg-blue-600/30 border-blue-500 text-blue-300'
                        : 'bg-gray-800/30 border-gray-700 text-gray-300 hover:border-blue-500/50'
                    }`}
                  >
                    <div className="font-semibold">{priority.name}</div>
                    <div className="text-sm mt-1 opacity-75">{priority.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Étape 2: L'Illusion Fondatrice */}
        {currentStep === 2 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="bg-yellow-900/20 rounded-lg p-4 border border-yellow-500/30 mb-6">
              <div className="flex items-center gap-2 mb-2">
                <InformationCircleIcon className="w-5 h-5 text-yellow-400" />
                <h3 className="font-semibold text-yellow-400">La Promesse de la Cage</h3>
              </div>
              <p className="text-yellow-300 text-sm">
                Définissez l'illusion que vivent les 98% - l'histoire qu'ils se racontent, 
                la beauté apparente qui les maintient captifs, et la vérité inavouable qui se cache derrière.
              </p>
            </div>

            {/* Grand Récit Officiel */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Le Grand Récit Officiel (FR) *
              </label>
              <WYSIWYGEditor
                content={(prisonData as any).grandRecit?.fr || ''}
                onChange={(value) => updateMultilingualField('grandRecit', 'fr', value)}
                placeholder="ex: Le monde a été peint par les émotions primordiales des Dieux..."
              />
              
              <label className="block text-sm font-medium text-gray-300 mb-2 mt-4">
                The Official Grand Narrative (EN) *
              </label>
              <WYSIWYGEditor
                content={(prisonData as any).grandRecit?.en || ''}
                onChange={(value) => updateMultilingualField('grandRecit', 'en', value)}
                placeholder="ex: The world was painted by the primordial emotions of the Gods..."
              />
            </div>

            {/* La Promesse / Beauté Apparente */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                La Promesse / Beauté Apparente (FR) *
              </label>
              <WYSIWYGEditor
                content={(prisonData as any).promesse?.fr || ''}
                onChange={(value) => updateMultilingualField('promesse', 'fr', value)}
                placeholder="ex: Une société en harmonie où les émotions sont célébrées..."
              />
              
              <label className="block text-sm font-medium text-gray-300 mb-2 mt-4">
                The Promise / Apparent Beauty (EN) *
              </label>
              <WYSIWYGEditor
                content={(prisonData as any).promesse?.en || ''}
                onChange={(value) => updateMultilingualField('promesse', 'en', value)}
                placeholder="ex: A society in harmony where emotions are celebrated..."
              />
            </div>

            {/* La Vérité Inavouable */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                La Vérité Inavouable / Ce qui est caché (FR) *
              </label>
              <WYSIWYGEditor
                content={(prisonData as any).verite?.fr || ''}
                onChange={(value) => updateMultilingualField('verite', 'fr', value)}
                placeholder="ex: Ce n'est pas une théocratie, c'est une ferme. L'Empathovore se nourrit..."
              />
              
              <label className="block text-sm font-medium text-gray-300 mb-2 mt-4">
                The Unspeakable Truth / What is Hidden (EN) *
              </label>
              <WYSIWYGEditor
                content={(prisonData as any).verite?.en || ''}
                onChange={(value) => updateMultilingualField('verite', 'en', value)}
                placeholder="ex: This is not a theocracy, it's a farm. The Empathovore feeds..."
              />
            </div>
          </motion.div>
        )}

        {/* Étape 3: Structure Narrative */}
        {currentStep === 3 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="bg-amber-900/20 rounded-lg p-4 border border-amber-500/30 mb-6">
              <div className="flex items-center gap-2 mb-2">
                <InformationCircleIcon className="w-5 h-5 text-amber-400" />
                <h3 className="font-semibold text-amber-200">Structure Narrative Universelle</h3>
              </div>
              <p className="text-amber-100 text-sm">
                Définissez la structure narrative de votre prison selon le modèle universel en 9 étapes.
                Cette approche garantit une expérience complète et cohérente pour toute adaptation média.
              </p>
            </div>

            {/* Sélection du type de prison */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-300 mb-3">
                Type de Prison (détermine la longueur narrative) *
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { 
                    id: 'majeure', 
                    title: 'Prison Majeure', 
                    subtitle: '7-10 chapitres', 
                    desc: 'Focus principal - Arc complet', 
                    color: 'border-red-500/50 text-red-400' 
                  },
                  { 
                    id: 'secondaire', 
                    title: 'Prison Secondaire', 
                    subtitle: '3-5 chapitres', 
                    desc: 'Prison significative - Arc partiel', 
                    color: 'border-yellow-500/50 text-yellow-400' 
                  },
                  { 
                    id: 'mineure', 
                    title: 'Prison Mineure', 
                    subtitle: '1-2 chapitres', 
                    desc: 'Donjon/Zone - Arc minimal', 
                    color: 'border-gray-500/50 text-gray-400' 
                  }
                ].map(type => (
                  <button
                    key={type.id}
                    onClick={() => setPrisonType(type.id as 'majeure' | 'secondaire' | 'mineure')}
                    className={`p-4 rounded-lg border-2 transition-all text-left ${
                      prisonType === type.id 
                        ? `${type.color} bg-opacity-20` 
                        : 'border-gray-700 text-gray-400 hover:border-gray-600'
                    }`}
                  >
                    <h4 className="font-medium mb-1">{type.title}</h4>
                    <p className="text-sm opacity-75 mb-2">{type.subtitle}</p>
                    <p className="text-xs opacity-60">{type.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            <NarrativePlanner
              prisonName={prisonData.name?.fr || prisonData.name?.en || 'Prison Sans Nom'}
              narrativeData={narrativeChapters}
              onChange={setNarrativeChapters}
              prisonType={prisonType}
            />
          </motion.div>
        )}

        {/* Navigation des étapes */}
        <div className="flex justify-between pt-6 border-t border-gray-800">
          <div className="flex gap-3">
            <button
              onClick={onCancel}
              className="px-6 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-all duration-300"
            >
              <XMarkIcon className="w-4 h-4 inline mr-2" />
              Annuler
            </button>
            
            {currentStep > 1 && (
              <button
                onClick={() => setCurrentStep(prev => prev - 1)}
                className="px-6 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-all duration-300"
              >
                ← Précédent
              </button>
            )}
          </div>

          <div className="flex gap-3">
            {currentStep < steps.length ? (
              <button
                onClick={() => setCurrentStep(prev => prev + 1)}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-all duration-300"
              >
                Suivant →
              </button>
            ) : (
              <button
                onClick={handleSave}
                className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-all duration-300"
              >
                <CheckIcon className="w-4 h-4 inline mr-2" />
                Créer la Prison
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}