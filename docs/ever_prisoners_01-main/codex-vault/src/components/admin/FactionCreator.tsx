'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  CheckIcon,
  XMarkIcon,
  InformationCircleIcon,
  UserGroupIcon,
  PlusIcon,
  MinusIcon
} from '@heroicons/react/24/outline'
import { MultilingualFaction } from '@/types/multilingual'
import { generateId } from '@/utils/contentGenerator'
import { createMultilingualContent } from '@/locales'
import WYSIWYGEditor from './WYSIWYGEditor'

interface FactionCreatorProps {
  onSave: (faction: Partial<MultilingualFaction>) => void
  onCancel: () => void
  initialData?: Partial<MultilingualFaction>
  existingFactions?: Array<{id: string, name: string}>
}

const FACTION_TYPES = [
  { id: 'Politique', name: 'Politique', desc: 'Contrôle par l\'autorité et les structures' },
  { id: 'Mystique', name: 'Mystique', desc: 'Contrôle par les croyances et les rituels' },
  { id: 'Temporelle', name: 'Temporelle', desc: 'Contrôle par la manipulation du temps' },
  { id: 'Rebelle', name: 'Rebelle', desc: 'Opposition active aux systèmes établis' },
  { id: 'Gardienne', name: 'Gardienne', desc: 'Protection des mécanismes de la prison' }
]

const INFLUENCE_LEVELS = [
  { id: 'Locale', name: 'Locale', desc: 'Influence dans une zone spécifique' },
  { id: 'Régionale', name: 'Régionale', desc: 'Influence sur plusieurs prisons' },
  { id: 'Universelle', name: 'Universelle', desc: 'Influence trans-dimensionnelle' }
]

const RELATIONSHIP_TYPES = [
  { id: 'Alliance', name: 'Alliance', color: 'text-green-400', desc: 'Coopération active' },
  { id: 'Rivalité', name: 'Rivalité', color: 'text-orange-400', desc: 'Compétition non-hostile' },
  { id: 'Neutralité', name: 'Neutralité', color: 'text-gray-400', desc: 'Indifférence mutuelle' },
  { id: 'Conflit', name: 'Conflit', color: 'text-red-400', desc: 'Opposition directe' }
]

export default function FactionCreator({ onSave, onCancel, initialData, existingFactions = [] }: FactionCreatorProps) {
  const [currentStep, setCurrentStep] = useState(1)
  const [factionData, setFactionData] = useState<Partial<MultilingualFaction>>(
    initialData || {
      id: generateId('faction'),
      type: 'Politique',
      influence: 'Régionale',
      goals: [],
      methods: [],
      relationships: {},
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      version: '1.0.0'
    }
  )

  const updateField = (field: string, value: any) => {
    setFactionData(prev => ({ ...prev, [field]: value }))
  }

  const updateMultilingualField = (field: string, lang: 'fr' | 'en', value: string) => {
    setFactionData(prev => ({
      ...prev,
      [field]: {
        ...((prev as any)[field] || {}),
        [lang]: value
      }
    }))
  }

  const addGoal = () => {
    setFactionData(prev => ({
      ...prev,
      goals: [
        ...(prev.goals || []),
        createMultilingualContent('[Nouvel objectif]', '[New goal]')
      ]
    }))
  }

  const updateGoal = (index: number, lang: 'fr' | 'en', value: string) => {
    setFactionData(prev => ({
      ...prev,
      goals: (prev.goals || []).map((goal, i) => 
        i === index ? { ...goal, [lang]: value } : goal
      )
    }))
  }

  const removeGoal = (index: number) => {
    setFactionData(prev => ({
      ...prev,
      goals: (prev.goals || []).filter((_, i) => i !== index)
    }))
  }

  const addMethod = () => {
    setFactionData(prev => ({
      ...prev,
      methods: [
        ...(prev.methods || []),
        createMultilingualContent('[Nouvelle méthode]', '[New method]')
      ]
    }))
  }

  const updateMethod = (index: number, lang: 'fr' | 'en', value: string) => {
    setFactionData(prev => ({
      ...prev,
      methods: (prev.methods || []).map((method, i) => 
        i === index ? { ...method, [lang]: value } : method
      )
    }))
  }

  const removeMethod = (index: number) => {
    setFactionData(prev => ({
      ...prev,
      methods: (prev.methods || []).filter((_, i) => i !== index)
    }))
  }

  const updateRelationship = (factionId: string, field: string, value: any) => {
    setFactionData(prev => ({
      ...prev,
      relationships: {
        ...prev.relationships,
        [factionId]: {
          type: 'Neutralité' as const,
          description: createMultilingualContent('', ''),
          strength: 0,
          ...(prev.relationships?.[factionId] || {}),
          [field]: value
        }
      }
    }))
  }

  const steps = [
    { id: 1, title: 'Identité & Type', icon: '👥' },
    { id: 2, title: 'Objectifs & Méthodes', icon: '🎯' },
    { id: 3, title: 'Relations & Influence', icon: '🌐' },
    { id: 4, title: 'Histoire & Philosophie', icon: '📜' }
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
          <UserGroupIcon className="w-8 h-8 text-green-400" />
          Architecte de Faction
        </h2>
        
        {/* Barre de progression */}
        <div className="flex justify-between items-center mb-6">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${
                  currentStep >= step.id 
                    ? 'bg-green-600 text-white' 
                    : 'bg-gray-700 text-gray-300'
                }`}
              >
                {step.icon}
              </div>
              <div className="ml-2 hidden md:block">
                <div className={`text-sm font-medium ${
                  currentStep >= step.id ? 'text-green-400' : 'text-gray-400'
                }`}>
                  {step.title}
                </div>
              </div>
              {index < steps.length - 1 && (
                <div className={`w-8 h-0.5 mx-4 ${
                  currentStep > step.id ? 'bg-green-600' : 'bg-gray-700'
                }`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Contenu des étapes */}
      <div className="space-y-6">
        {/* Étape 1: Identité & Type */}
        {currentStep === 1 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Nom de la faction */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Nom de la Faction (FR) *
                </label>
                <input
                  type="text"
                  value={factionData.name?.fr || ''}
                  onChange={(e) => updateMultilingualField('name', 'fr', e.target.value)}
                  placeholder="ex: Les Chronophages"
                  className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:border-green-500 focus:ring-1 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Faction Name (EN) *
                </label>
                <input
                  type="text"
                  value={factionData.name?.en || ''}
                  onChange={(e) => updateMultilingualField('name', 'en', e.target.value)}
                  placeholder="ex: The Time Devourers"
                  className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:border-green-500 focus:ring-1 focus:ring-green-500"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Description Courte (FR) *
              </label>
              <WYSIWYGEditor
                content={factionData.description?.fr || ''}
                onChange={(value) => updateMultilingualField('description', 'fr', value)}
                placeholder="ex: Anciens prisonniers devenus gardiens, ils manipulent les flux temporels..."
              />
              
              <label className="block text-sm font-medium text-gray-300 mb-2 mt-4">
                Short Description (EN) *
              </label>
              <WYSIWYGEditor
                content={factionData.description?.en || ''}
                onChange={(value) => updateMultilingualField('description', 'en', value)}
                placeholder="ex: Former prisoners turned guardians, they manipulate temporal flows..."
              />
            </div>

            {/* Type de faction */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-3">
                Type de Faction *
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
                {FACTION_TYPES.map(type => (
                  <button
                    key={type.id}
                    onClick={() => updateField('type', type.id)}
                    className={`p-3 rounded-lg border text-center transition-all duration-300 ${
                      factionData.type === type.id
                        ? 'bg-green-600/30 border-green-500 text-green-300'
                        : 'bg-gray-800/30 border-gray-700 text-gray-300 hover:border-green-500/50'
                    }`}
                  >
                    <div className="font-semibold text-sm">{type.name}</div>
                    <div className="text-xs mt-1 opacity-75">{type.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Niveau d'influence */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-3">
                Niveau d'Influence *
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {INFLUENCE_LEVELS.map(level => (
                  <button
                    key={level.id}
                    onClick={() => updateField('influence', level.id)}
                    className={`p-4 rounded-lg border text-left transition-all duration-300 ${
                      factionData.influence === level.id
                        ? 'bg-blue-600/30 border-blue-500 text-blue-300'
                        : 'bg-gray-800/30 border-gray-700 text-gray-300 hover:border-blue-500/50'
                    }`}
                  >
                    <div className="font-semibold">{level.name}</div>
                    <div className="text-sm mt-1 opacity-75">{level.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Étape 2: Objectifs & Méthodes */}
        {currentStep === 2 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="bg-blue-900/20 rounded-lg p-4 border border-blue-500/30 mb-6">
              <div className="flex items-center gap-2 mb-2">
                <InformationCircleIcon className="w-5 h-5 text-blue-400" />
                <h3 className="font-semibold text-blue-400">Motivation & Actions</h3>
              </div>
              <p className="text-blue-300 text-sm">
                Définissez ce que cette faction veut accomplir et comment elle s'y prend.
              </p>
            </div>

            {/* Objectifs */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="block text-sm font-medium text-gray-300">
                  Objectifs de la Faction
                </label>
                <button
                  onClick={addGoal}
                  className="px-3 py-1 bg-green-600/30 hover:bg-green-600/50 text-green-300 rounded border border-green-500/30 text-sm flex items-center gap-1"
                >
                  <PlusIcon className="w-4 h-4" />
                  Ajouter
                </button>
              </div>

              <div className="space-y-4">
                {(factionData.goals || []).map((goal, index) => (
                  <div key={index} className="p-4 bg-gray-800/30 rounded-lg border border-gray-700">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-300">Objectif {index + 1}</span>
                      <button
                        onClick={() => removeGoal(index)}
                        className="text-red-400 hover:text-red-300"
                        title="Supprimer cet objectif"
                      >
                        <MinusIcon className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="space-y-2">
                      <input
                        type="text"
                        value={goal.fr || ''}
                        onChange={(e) => updateGoal(index, 'fr', e.target.value)}
                        placeholder="Objectif en français"
                        className="w-full px-3 py-2 bg-gray-700/50 border border-gray-600 rounded text-white placeholder-gray-400 text-sm"
                      />
                      <input
                        type="text"
                        value={goal.en || ''}
                        onChange={(e) => updateGoal(index, 'en', e.target.value)}
                        placeholder="Goal in English"
                        className="w-full px-3 py-2 bg-gray-700/50 border border-gray-600 rounded text-white placeholder-gray-400 text-sm"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Méthodes */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="block text-sm font-medium text-gray-300">
                  Méthodes & Tactiques
                </label>
                <button
                  onClick={addMethod}
                  className="px-3 py-1 bg-purple-600/30 hover:bg-purple-600/50 text-purple-300 rounded border border-purple-500/30 text-sm flex items-center gap-1"
                >
                  <PlusIcon className="w-4 h-4" />
                  Ajouter
                </button>
              </div>

              <div className="space-y-4">
                {(factionData.methods || []).map((method, index) => (
                  <div key={index} className="p-4 bg-gray-800/30 rounded-lg border border-gray-700">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-300">Méthode {index + 1}</span>
                      <button
                        onClick={() => removeMethod(index)}
                        className="text-red-400 hover:text-red-300"
                        title="Supprimer cette méthode"
                      >
                        <MinusIcon className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="space-y-2">
                      <input
                        type="text"
                        value={method.fr || ''}
                        onChange={(e) => updateMethod(index, 'fr', e.target.value)}
                        placeholder="Méthode en français"
                        className="w-full px-3 py-2 bg-gray-700/50 border border-gray-600 rounded text-white placeholder-gray-400 text-sm"
                      />
                      <input
                        type="text"
                        value={method.en || ''}
                        onChange={(e) => updateMethod(index, 'en', e.target.value)}
                        placeholder="Method in English"
                        className="w-full px-3 py-2 bg-gray-700/50 border border-gray-600 rounded text-white placeholder-gray-400 text-sm"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Étape 3: Relations & Influence */}
        {currentStep === 3 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="bg-purple-900/20 rounded-lg p-4 border border-purple-500/30 mb-6">
              <div className="flex items-center gap-2 mb-2">
                <InformationCircleIcon className="w-5 h-5 text-purple-400" />
                <h3 className="font-semibold text-purple-400">Réseau d'Alliances</h3>
              </div>
              <p className="text-purple-300 text-sm">
                Définissez les relations de cette faction avec d'autres groupes et son influence.
              </p>
            </div>

            {/* Relations avec d'autres factions */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-3">
                Relations avec d'Autres Factions
              </label>
              <div className="space-y-4">
                {existingFactions.map(faction => (
                  <div key={faction.id} className="p-4 bg-gray-800/30 rounded-lg border border-gray-700">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-medium text-white">{faction.name}</span>
                      <div className="flex items-center gap-2">
                        <select
                          value={factionData.relationships?.[faction.id]?.type || 'Neutralité'}
                          onChange={(e) => updateRelationship(faction.id, 'type', e.target.value)}
                          className="px-3 py-1 bg-gray-700 border border-gray-600 rounded text-white text-sm"
                          title="Type de relation"
                        >
                          {RELATIONSHIP_TYPES.map(type => (
                            <option key={type.id} value={type.id}>{type.name}</option>
                          ))}
                        </select>
                        <input
                          type="range"
                          min="0"
                          max="10"
                          value={factionData.relationships?.[faction.id]?.strength || 5}
                          onChange={(e) => updateRelationship(faction.id, 'strength', parseInt(e.target.value))}
                          className="w-20"
                          title="Force de la relation"
                        />
                        <span className="text-sm text-gray-400 w-8 text-center">
                          {factionData.relationships?.[faction.id]?.strength || 5}
                        </span>
                      </div>
                    </div>
                    <textarea
                      value={factionData.relationships?.[faction.id]?.description?.fr || ''}
                      onChange={(e) => updateRelationship(faction.id, 'description', {
                        ...(factionData.relationships?.[faction.id]?.description || {}),
                        fr: e.target.value
                      })}
                      placeholder="Description de la relation..."
                      rows={2}
                      className="w-full px-3 py-2 bg-gray-700/50 border border-gray-600 rounded text-white placeholder-gray-400 text-sm"
                    />
                  </div>
                ))}
                {existingFactions.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    Aucune autre faction n'est disponible pour établir des relations.
                  </div>
                )}
              </div>
            </div>

            {/* Zones d'influence - Utiliser le champ lore */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Histoire & Lore de la Faction (FR)
              </label>
              <WYSIWYGEditor
                content={factionData.lore?.fr || ''}
                onChange={(value) => updateMultilingualField('lore', 'fr', value)}
                placeholder="ex: Histoire, zones d'influence, structure organisationnelle..."
              />
              
              <label className="block text-sm font-medium text-gray-300 mb-2 mt-4">
                Faction History & Lore (EN)
              </label>
              <WYSIWYGEditor
                content={factionData.lore?.en || ''}
                onChange={(value) => updateMultilingualField('lore', 'en', value)}
                placeholder="ex: History, influence zones, organizational structure..."
              />
            </div>
          </motion.div>
        )}

        {/* Étape 4: Finalisation */}
        {currentStep === 4 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="bg-amber-900/20 rounded-lg p-4 border border-amber-500/30 mb-6">
              <div className="flex items-center gap-2 mb-2">
                <InformationCircleIcon className="w-5 h-5 text-amber-400" />
                <h3 className="font-semibold text-amber-400">Finalisation</h3>
              </div>
              <p className="text-amber-300 text-sm">
                Vérifiez et finalisez votre faction avant de la créer.
              </p>
            </div>

            {/* Résumé complet de création */}
            <div className="bg-gray-800/30 rounded-lg p-6 border border-gray-700">
              <h3 className="font-semibold text-white mb-4 text-lg">Résumé de la Faction</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div>
                    <span className="text-gray-400 font-medium">Nom (FR):</span>
                    <div className="text-white mt-1">{factionData.name?.fr || '[Non défini]'}</div>
                  </div>
                  <div>
                    <span className="text-gray-400 font-medium">Name (EN):</span>
                    <div className="text-white mt-1">{factionData.name?.en || '[Non défini]'}</div>
                  </div>
                  <div>
                    <span className="text-gray-400 font-medium">Type:</span>
                    <div className="text-white mt-1">{factionData.type}</div>
                  </div>
                  <div>
                    <span className="text-gray-400 font-medium">Influence:</span>
                    <div className="text-white mt-1">{factionData.influence}</div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <span className="text-gray-400 font-medium">Objectifs définis:</span>
                    <div className="text-white mt-1">{factionData.goals?.length || 0}</div>
                  </div>
                  <div>
                    <span className="text-gray-400 font-medium">Méthodes définies:</span>
                    <div className="text-white mt-1">{factionData.methods?.length || 0}</div>
                  </div>
                  <div>
                    <span className="text-gray-400 font-medium">Relations:</span>
                    <div className="text-white mt-1">{Object.keys(factionData.relationships || {}).length} établie(s)</div>
                  </div>
                  <div>
                    <span className="text-gray-400 font-medium">Lore:</span>
                    <div className="text-white mt-1">
                      {factionData.lore?.fr ? 'Défini' : 'Non défini'}
                    </div>
                  </div>
                </div>
              </div>
              
              {factionData.description?.fr && (
                <div className="mt-6">
                  <span className="text-gray-400 font-medium">Description:</span>
                  <div className="text-white mt-2 p-3 bg-gray-700/30 rounded italic">
                    "{factionData.description.fr}"
                  </div>
                </div>
              )}

              {(factionData.goals?.length || 0) > 0 && (
                <div className="mt-6">
                  <span className="text-gray-400 font-medium">Objectifs principaux:</span>
                  <div className="mt-2 space-y-1">
                    {factionData.goals?.slice(0, 3).map((goal, index) => (
                      <div key={index} className="text-white text-sm flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                        {goal.fr}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Message d'encouragement */}
            <div className="text-center">
              <div className="inline-flex items-center gap-2 text-green-400 bg-green-900/20 px-4 py-2 rounded-lg">
                <CheckIcon className="w-5 h-5" />
                <span>Votre faction est prête à être créée !</span>
              </div>
            </div>
          </motion.div>
        )}

        {/* Navigation */}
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
                className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-all duration-300"
              >
                Suivant →
              </button>
            ) : (
              <button
                onClick={() => onSave(factionData)}
                className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-all duration-300"
              >
                <CheckIcon className="w-4 h-4 inline mr-2" />
                Créer la Faction
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}