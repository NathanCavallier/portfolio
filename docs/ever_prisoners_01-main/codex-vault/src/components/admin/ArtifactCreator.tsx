'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  ArrowLeftIcon, 
  ArrowRightIcon, 
  CheckIcon,
  XMarkIcon,
  InformationCircleIcon,
  PlusIcon,
  MinusIcon
} from '@heroicons/react/24/outline'
import { MultilingualArtifact } from '@/types/multilingual'
import { MultilingualContent } from '@/locales'
import WYSIWYGEditor from './WYSIWYGEditor'

declare module '@/types/multilingual' {
  interface MultilingualArtifact {
    origin?: MultilingualContent
  }
}

interface ArtifactCreatorProps {
  onSave: (artifact: Partial<MultilingualArtifact>) => void
  onCancel: () => void
  initialData?: Partial<MultilingualArtifact>
}

export default function ArtifactCreator({ onSave, onCancel, initialData }: ArtifactCreatorProps) {
  const [currentStep, setCurrentStep] = useState(1)
  const [artifactData, setArtifactData] = useState<Partial<MultilingualArtifact>>(initialData || {})
  const [secondaryEffects, setSecondaryEffects] = useState<MultilingualContent[]>([])
  const [sideEffects, setSideEffects] = useState<MultilingualContent[]>([])

  const steps = [
    { number: 1, title: 'Informations de base' },
    { number: 2, title: 'Pouvoirs & Effets' },
    { number: 3, title: 'Prérequis & Avertissements' },
    { number: 4, title: 'Histoire & Contexte' }
  ]

  const artifactTypes: MultilingualArtifact['type'][] = [
    'Arme', 'Outil', 'Amulette', 'Clé', 'Livre', 'Autre'
  ]

  const rarityLevels: Array<{ value: MultilingualArtifact['rarity'], label: string, color: string }> = [
    { value: 'Commun', label: 'Commun', color: 'text-gray-400' },
    { value: 'Rare', label: 'Rare', color: 'text-green-400' },
    { value: 'Épique', label: 'Épique', color: 'text-blue-400' },
    { value: 'Légendaire', label: 'Légendaire', color: 'text-purple-400' },
    { value: 'Mythique', label: 'Mythique', color: 'text-orange-400' }
  ]

  // Fonctions pour gérer les effets secondaires
  const addSecondaryEffect = () => {
    setSecondaryEffects([...secondaryEffects, { fr: '', en: '', es: '', de: '', ja: '' }])
  }

  const updateSecondaryEffect = (index: number, lang: keyof MultilingualContent, value: string) => {
    const updated = [...secondaryEffects]
    updated[index] = { ...updated[index], [lang]: value }
    setSecondaryEffects(updated)
  }

  const removeSecondaryEffect = (index: number) => {
    setSecondaryEffects(secondaryEffects.filter((_, i) => i !== index))
  }

  // Fonctions pour gérer les effets de bord
  const addSideEffect = () => {
    setSideEffects([...sideEffects, { fr: '', en: '', es: '', de: '', ja: '' }])
  }

  const updateSideEffect = (index: number, lang: keyof MultilingualContent, value: string) => {
    const updated = [...sideEffects]
    updated[index] = { ...updated[index], [lang]: value }
    setSideEffects(updated)
  }

  const removeSideEffect = (index: number) => {
    setSideEffects(sideEffects.filter((_, i) => i !== index))
  }

  const canProceedToStep = (step: number): boolean => {
    switch (step) {
      case 1:
        return !!(artifactData.name?.fr && artifactData.name?.en && artifactData.type && 
                 artifactData.rarity && artifactData.power)
      case 2:
        return !!(artifactData.effects?.primary?.fr && artifactData.effects?.primary?.en)
      case 3:
        return true // Les prérequis sont optionnels
      case 4:
        return !!(artifactData.lore?.fr && artifactData.lore?.en)
      default:
        return false
    }
  }

  const nextStep = () => {
    if (currentStep < 4 && canProceedToStep(currentStep)) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSave = () => {
    const finalEffects = {
      primary: artifactData.effects?.primary || { fr: '', en: '', es: '', de: '', ja: '' },
      ...(secondaryEffects.length > 0 && { secondary: secondaryEffects }),
      ...(sideEffects.length > 0 && { sideEffects: sideEffects })
    }

    const finalArtifact: Partial<MultilingualArtifact> = {
      ...artifactData,
      effects: finalEffects,
      type: artifactData.type || 'Autre',
      rarity: artifactData.rarity || 'Commun'
    }

    onSave(finalArtifact)
  }

  return (
    <div className="bg-black/80 backdrop-blur-lg rounded-xl border border-amber-500/30 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-amber-400">Créateur d'Artefacts</h2>
          <p className="text-gray-400 text-sm">Étape {currentStep} de 4 - {steps[currentStep - 1].title}</p>
        </div>
        <button
          onClick={onCancel}
          className="text-gray-400 hover:text-white transition-colors"
          aria-label="Fermer"
        >
          <XMarkIcon className="w-6 h-6" />
        </button>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          {steps.map((step, index) => (
            <div key={step.number} className="flex items-center">
              <div className={`
                w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold
                ${currentStep >= step.number 
                  ? 'bg-amber-500 text-black' 
                  : 'bg-gray-700 text-gray-400'
                }
              `}>
                {currentStep > step.number ? (
                  <CheckIcon className="w-5 h-5" />
                ) : (
                  step.number
                )}
              </div>
              {index < steps.length - 1 && (
                <div className={`
                  w-12 h-0.5 mx-2
                  ${currentStep > step.number ? 'bg-amber-500' : 'bg-gray-700'}
                `} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="mb-8">
        {/* Étape 1: Informations de base */}
        {currentStep === 1 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="bg-amber-900/20 rounded-lg p-4 border border-amber-500/30 mb-6">
              <div className="flex items-center gap-2 mb-2">
                <InformationCircleIcon className="w-5 h-5 text-amber-400" />
                <h3 className="font-semibold text-amber-400">Identité de l'Artefact</h3>
              </div>
              <p className="text-amber-300 text-sm">
                Définissez les caractéristiques fondamentales de cet artefact.
              </p>
            </div>

            {/* Nom */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Nom (FR) *
                </label>
                <input
                  type="text"
                  value={artifactData.name?.fr || ''}
                  onChange={(e) => {
                    setArtifactData(prev => ({
                      ...prev,
                      name: {
                        ...prev.name,
                        fr: e.target.value,
                        en: prev.name?.en || '',
                        es: prev.name?.es || '',
                        de: prev.name?.de || '',
                        ja: prev.name?.ja || ''
                      }
                    }))
                  }}
                  placeholder="ex: Clé de Probabilité"
                  className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Name (EN) *
                </label>
                <input
                  type="text"
                  value={artifactData.name?.en || ''}
                  onChange={(e) => {
                    setArtifactData(prev => ({
                      ...prev,
                      name: {
                        ...prev.name,
                        fr: prev.name?.fr || '',
                        en: e.target.value,
                        es: prev.name?.es || '',
                        de: prev.name?.de || '',
                        ja: prev.name?.ja || ''
                      }
                    }))
                  }}
                  placeholder="ex: Probability Key"
                  className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
                />
              </div>
            </div>

            {/* Type */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-3">
                Type d'Artefact *
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {artifactTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => setArtifactData(prev => ({ ...prev, type }))}
                    className={`
                      p-3 rounded-lg border text-sm font-medium transition-all
                      ${artifactData.type === type
                        ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                        : 'bg-gray-800/30 border-gray-700 text-gray-400 hover:border-amber-500/50'
                      }
                    `}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Rareté */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-3">
                Niveau de Rareté *
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {rarityLevels.map((rarity) => (
                  <button
                    key={rarity.value}
                    onClick={() => setArtifactData(prev => ({ ...prev, rarity: rarity.value }))}
                    className={`
                      p-3 rounded-lg border text-sm font-medium transition-all text-left
                      ${artifactData.rarity === rarity.value
                        ? 'bg-amber-500/20 border-amber-500'
                        : 'bg-gray-800/30 border-gray-700 hover:border-amber-500/50'
                      }
                    `}
                  >
                    <div className={artifactData.rarity === rarity.value ? 'text-amber-300' : rarity.color}>
                      {rarity.label}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Niveau de Puissance */}
            <div>
              <label htmlFor="power-range" className="block text-sm font-medium text-gray-300 mb-3">
                Niveau de Puissance * ({artifactData.power || 1}/5)
              </label>
              <div className="flex items-center space-x-4">
                <input
                  id="power-range"
                  type="range"
                  min="1"
                  max="5"
                  value={artifactData.power || 1}
                  onChange={(e) => setArtifactData(prev => ({ ...prev, power: parseInt(e.target.value) }))}
                  className="flex-1 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                  title={`Niveau de puissance: ${artifactData.power || 1}`}
                />
                <span className="text-amber-400 font-semibold min-w-[2rem] text-center">
                  {artifactData.power || 1}
                </span>
              </div>
              <div className="text-xs text-gray-500 mt-2">
                1 = Très faible • 3 = Modéré • 5 = Extrême
              </div>
            </div>
          </motion.div>
        )}

        {/* Étape 2: Pouvoirs & Effets */}
        {currentStep === 2 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="bg-amber-900/20 rounded-lg p-4 border border-amber-500/30 mb-6">
              <div className="flex items-center gap-2 mb-2">
                <InformationCircleIcon className="w-5 h-5 text-amber-400" />
                <h3 className="font-semibold text-amber-400">Capacités & Manifestations</h3>
              </div>
              <p className="text-amber-300 text-sm">
                Définissez l'effet principal de cet artifact et ses manifestations dans le monde.
              </p>
            </div>

            {/* Effet Principal */}
            {/* Effet Principal */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Effet Principal (FR) *
              </label>
              <WYSIWYGEditor
                content={artifactData.effects?.primary?.fr || ''}
                onChange={(content) => {
                  setArtifactData(prev => ({
                    ...prev,
                    effects: {
                      ...prev.effects,
                      primary: {
                        ...prev.effects?.primary,
                        fr: content,
                        en: prev.effects?.primary?.en || '',
                        es: prev.effects?.primary?.es || '',
                        de: prev.effects?.primary?.de || '',
                        ja: prev.effects?.primary?.ja || ''
                      }
                    }
                  }))
                }}
                placeholder="ex: Permet de manipuler les probabilités dans un rayon de 10 mètres..."
                minHeight="120px"
                maxHeight="200px"
              />
              
              <label className="block text-sm font-medium text-gray-300 mb-2 mt-4">
                Primary Effect (EN) *
              </label>
              <WYSIWYGEditor
                content={artifactData.effects?.primary?.en || ''}
                onChange={(content) => {
                  setArtifactData(prev => ({
                    ...prev,
                    effects: {
                      ...prev.effects,
                      primary: {
                        ...prev.effects?.primary,
                        fr: prev.effects?.primary?.fr || '',
                        en: content,
                        es: prev.effects?.primary?.es || '',
                        de: prev.effects?.primary?.de || '',
                        ja: prev.effects?.primary?.ja || ''
                      }
                    }
                  }))
                }}
                placeholder="ex: Allows manipulation of probabilities within a 10-meter radius..."
                minHeight="120px"
                maxHeight="200px"
              />
            </div>

            {/* Effets secondaires */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="block text-sm font-medium text-gray-300">
                  Effets Secondaires (Optionnel)
                </label>
                <button
                  onClick={addSecondaryEffect}
                  className="px-3 py-1 bg-amber-600/30 hover:bg-amber-600/50 text-amber-300 rounded border border-amber-500/30 text-sm flex items-center gap-1"
                >
                  <PlusIcon className="w-4 h-4" />
                  Ajouter
                </button>
              </div>

              <div className="space-y-4">
                {secondaryEffects.map((effect, index) => (
                  <div key={index} className="p-4 bg-gray-800/30 rounded-lg border border-gray-700">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-300">Effet secondaire {index + 1}</span>
                      <button
                        onClick={() => removeSecondaryEffect(index)}
                        className="text-red-400 hover:text-red-300"
                        title="Supprimer cet effet"
                      >
                        <MinusIcon className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="space-y-2">
                      <textarea
                        value={effect.fr || ''}
                        onChange={(e) => updateSecondaryEffect(index, 'fr', e.target.value)}
                        placeholder="Décrivez l'effet secondaire en français"
                        rows={2}
                        className="w-full px-3 py-2 bg-gray-700/50 border border-gray-600 rounded text-white placeholder-gray-400 text-sm"
                      />
                      <textarea
                        value={effect.en || ''}
                        onChange={(e) => updateSecondaryEffect(index, 'en', e.target.value)}
                        placeholder="Describe the secondary effect in English"
                        rows={2}
                        className="w-full px-3 py-2 bg-gray-700/50 border border-gray-600 rounded text-white placeholder-gray-400 text-sm"
                      />
                    </div>
                  </div>
                ))}
                {secondaryEffects.length === 0 && (
                  <div className="text-center py-4 text-gray-500 text-sm italic">
                    Aucun effet secondaire défini.
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* Étape 3: Prérequis & Avertissements */}
        {currentStep === 3 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="bg-amber-900/20 rounded-lg p-4 border border-amber-500/30 mb-6">
              <div className="flex items-center gap-2 mb-2">
                <InformationCircleIcon className="w-5 h-5 text-amber-400" />
                <h3 className="font-semibold text-amber-400">Conditions & Précautions</h3>
              </div>
              <p className="text-amber-300 text-sm">
                Définissez les conditions d'utilisation et les avertissements nécessaires.
              </p>
            </div>

            {/* Prérequis */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Prérequis (FR)
                </label>
                <textarea
                  value={artifactData.requirements?.[0]?.fr ?? ''}
                  onChange={(e) => {
                    setArtifactData(prev => {
                      const existingRequirements = Array.isArray(prev.requirements) ? prev.requirements : []
                      const current = existingRequirements[0]
                      const rest = existingRequirements.slice(1)
                      const base: MultilingualContent = {
                        fr: current?.fr ?? '',
                        en: current?.en ?? '',
                        es: current?.es ?? '',
                        de: current?.de ?? '',
                        ja: current?.ja ?? ''
                      }
                      return {
                        ...prev,
                        requirements: [{ ...base, fr: e.target.value }, ...rest]
                      }
                    })
                  }}
                  placeholder="ex: Niveau de conscience minimum requis, formation spéciale..."
                  rows={3}
                  className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
                />
                <textarea
                  value={artifactData.requirements?.[0]?.en ?? ''}
                  onChange={(e) => {
                    setArtifactData(prev => {
                      const existingRequirements = Array.isArray(prev.requirements) ? prev.requirements : []
                      const current = existingRequirements[0]
                      const rest = existingRequirements.slice(1)
                      const base: MultilingualContent = {
                        fr: current?.fr ?? '',
                        en: current?.en ?? '',
                        es: current?.es ?? '',
                        de: current?.de ?? '',
                        ja: current?.ja ?? ''
                      }
                      return {
                        ...prev,
                        requirements: [{ ...base, en: e.target.value }, ...rest]
                      }
                    })
                  }}
                  placeholder="ex: Minimum consciousness level required, special training..."
                  rows={3}
                  className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
                />
              </div>
            </div>

            {/* Avertissements */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Avertissements (FR)
                </label>
                <textarea
                  value={artifactData.warnings?.[0]?.fr ?? ''}
                  onChange={(e) => {
                    setArtifactData(prev => {
                      const existingWarnings = Array.isArray(prev.warnings) ? prev.warnings : []
                      const current = existingWarnings[0]
                      const rest = existingWarnings.slice(1)
                      const base: MultilingualContent = {
                        fr: current?.fr ?? '',
                        en: current?.en ?? '',
                        es: current?.es ?? '',
                        de: current?.de ?? '',
                        ja: current?.ja ?? ''
                      }
                      return {
                        ...prev,
                        warnings: [{ ...base, fr: e.target.value }, ...rest]
                      }
                    })
                  }}
                  placeholder="ex: ATTENTION: Usage prolongé peut causer des distorsions temporelles..."
                  rows={3}
                  className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Warnings (EN)
                </label>
                <textarea
                  value={artifactData.warnings?.[0]?.en ?? ''}
                  onChange={(e) => {
                    setArtifactData(prev => {
                      const existingWarnings = Array.isArray(prev.warnings) ? prev.warnings : []
                      const current = existingWarnings[0]
                      const rest = existingWarnings.slice(1)
                      const base: MultilingualContent = {
                        fr: current?.fr ?? '',
                        en: current?.en ?? '',
                        es: current?.es ?? '',
                        de: current?.de ?? '',
                        ja: current?.ja ?? ''
                      }
                      return {
                        ...prev,
                        warnings: [{ ...base, en: e.target.value }, ...rest]
                      }
                    })
                  }}
                  placeholder="ex: WARNING: Prolonged use may cause temporal distortions..."
                  rows={3}
                  className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
                />
              </div>
            </div>

            {/* Effets de bord */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="block text-sm font-medium text-gray-300">
                  Effets de Bord / Risques (Optionnel)
                </label>
                <button
                  onClick={addSideEffect}
                  className="px-3 py-1 bg-red-600/30 hover:bg-red-600/50 text-red-300 rounded border border-red-500/30 text-sm flex items-center gap-1"
                >
                  <PlusIcon className="w-4 h-4" />
                  Ajouter
                </button>
              </div>

              <div className="space-y-4">
                {sideEffects.map((effect, index) => (
                  <div key={index} className="p-4 bg-red-900/20 rounded-lg border border-red-500/30">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-red-300">Risque {index + 1}</span>
                      <button
                        onClick={() => removeSideEffect(index)}
                        className="text-red-400 hover:text-red-300"
                        title="Supprimer ce risque"
                      >
                        <MinusIcon className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="space-y-2">
                      <textarea
                        value={effect.fr || ''}
                        onChange={(e) => updateSideEffect(index, 'fr', e.target.value)}
                        placeholder="Décrivez le risque ou effet de bord en français"
                        rows={2}
                        className="w-full px-3 py-2 bg-red-900/30 border border-red-600 rounded text-white placeholder-red-400 text-sm"
                      />
                      <textarea
                        value={effect.en || ''}
                        onChange={(e) => updateSideEffect(index, 'en', e.target.value)}
                        placeholder="Describe the risk or side effect in English"
                        rows={2}
                        className="w-full px-3 py-2 bg-red-900/30 border border-red-600 rounded text-white placeholder-red-400 text-sm"
                      />
                    </div>
                  </div>
                ))}
                {sideEffects.length === 0 && (
                  <div className="text-center py-4 text-gray-500 text-sm italic">
                    Aucun effet de bord défini.
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* Étape 4: Histoire & Contexte */}
        {currentStep === 4 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="bg-amber-900/20 rounded-lg p-4 border border-amber-500/30 mb-6">
              <div className="flex items-center gap-2 mb-2">
                <InformationCircleIcon className="w-5 h-5 text-amber-400" />
                <h3 className="font-semibold text-amber-400">Récit & Contexte</h3>
              </div>
              <p className="text-amber-300 text-sm">
                Racontez l'histoire de cet artefact et son rôle dans l'univers des Prisonniers Éternels.
              </p>
            </div>

            {/* Histoire/Lore */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Histoire & Contexte (FR) *
              </label>
              <WYSIWYGEditor
                content={artifactData.lore?.fr || ''}
                onChange={(content) => {
                  setArtifactData(prev => ({
                    ...prev,
                    lore: {
                      ...prev.lore,
                      fr: content,
                      en: prev.lore?.en || '',
                      es: prev.lore?.es || '',
                      de: prev.lore?.de || '',
                      ja: prev.lore?.ja || ''
                    }
                  }))
                }}
                placeholder="ex: Forgée dans les ateliers temporels du Secteur Chronos, cette clé fut créée par l'Architecte Temporel Kairos pour permettre aux gardiens de manipuler les flux probabilistes..."
                minHeight="160px"
                maxHeight="300px"
              />
              
              <label className="block text-sm font-medium text-gray-300 mb-2 mt-4">
                History & Context (EN) *
              </label>
              <WYSIWYGEditor
                content={artifactData.lore?.en || ''}
                onChange={(content) => {
                  setArtifactData(prev => ({
                    ...prev,
                    lore: {
                      ...prev.lore,
                      fr: prev.lore?.fr || '',
                      en: content,
                      es: prev.lore?.es || '',
                      de: prev.lore?.de || '',
                      ja: prev.lore?.ja || ''
                    }
                  }))
                }}
                placeholder="ex: Forged in the temporal workshops of the Chronos Sector, this key was created by the Temporal Architect Kairos to allow guardians to manipulate probability flows..."
                minHeight="160px"
                maxHeight="300px"
              />
            </div>

            {/* Origine */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Origine (FR)
                </label>
                <textarea
                  value={artifactData.origin?.fr || ''}
                  onChange={(e) => {
                    setArtifactData(prev => ({
                      ...prev,
                      origin: {
                        ...prev.origin,
                        fr: e.target.value,
                        en: prev.origin?.en || '',
                        es: prev.origin?.es || '',
                        de: prev.origin?.de || '',
                        ja: prev.origin?.ja || ''
                      }
                    }))
                  }}
                  placeholder="ex: Créé par l'Architecte Kairos dans le Secteur Chronos..."
                  rows={3}
                  className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Origin (EN)
                </label>
                <textarea
                  value={artifactData.origin?.en || ''}
                  onChange={(e) => {
                    setArtifactData(prev => ({
                      ...prev,
                      origin: {
                        ...prev.origin,
                        fr: prev.origin?.fr || '',
                        en: e.target.value,
                        es: prev.origin?.es || '',
                        de: prev.origin?.de || '',
                        ja: prev.origin?.ja || ''
                      }
                    }))
                  }}
                  placeholder="ex: Created by Architect Kairos in the Chronos Sector..."
                  rows={3}
                  className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
                />
              </div>
            </div>

            {/* Statut actuel */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Statut Actuel
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { value: 'Actif', label: 'Actif', color: 'bg-green-600/30 border-green-500 text-green-300' },
                  { value: 'Dormant', label: 'Dormant', color: 'bg-blue-600/30 border-blue-500 text-blue-300' },
                  { value: 'Perdu', label: 'Perdu', color: 'bg-red-600/30 border-red-500 text-red-300' },
                  { value: 'Scellé', label: 'Scellé', color: 'bg-gray-600/30 border-gray-500 text-gray-300' }
                ].map((status) => (
                  <button
                    key={status.value}
                    onClick={() => setArtifactData(prev => ({ ...prev, status: status.value as "Actif" | "Dormant" | "Perdu" | "Scellé" }))}
                    className={`
                      p-3 rounded-lg border text-sm font-medium transition-all
                      ${artifactData.status === status.value
                        ? status.color
                        : 'bg-gray-800/30 border-gray-700 text-gray-400 hover:border-amber-500/50'
                      }
                    `}
                  >
                    {status.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Récapitulatif final */}
            <div className="bg-gray-900/50 rounded-lg p-4 border border-gray-700">
              <h4 className="text-lg font-semibold text-amber-400 mb-3">Récapitulatif</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-400">Nom:</span>
                  <span className="ml-2 text-white">{artifactData.name?.fr || '---'}</span>
                </div>
                <div>
                  <span className="text-gray-400">Type:</span>
                  <span className="ml-2 text-white">{artifactData.type || '---'}</span>
                </div>
                <div>
                  <span className="text-gray-400">Rareté:</span>
                  <span className="ml-2 text-white">{artifactData.rarity || '---'}</span>
                </div>
                <div>
                  <span className="text-gray-400">Puissance:</span>
                  <span className="ml-2 text-white">{artifactData.power || '---'}/5</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center">
        <div className="flex space-x-3">
          <button
            onClick={prevStep}
            disabled={currentStep === 1}
            className="px-4 py-2 bg-gray-700 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-600 transition-colors flex items-center gap-2"
          >
            <ArrowLeftIcon className="w-4 h-4" />
            Précédent
          </button>
          
          {currentStep < 4 ? (
            <button
              onClick={nextStep}
              disabled={!canProceedToStep(currentStep)}
              className="px-4 py-2 bg-amber-600 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-amber-700 transition-colors flex items-center gap-2"
            >
              Suivant
              <ArrowRightIcon className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleSave}
              disabled={!canProceedToStep(currentStep)}
              className="px-4 py-2 bg-green-600 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-green-700 transition-colors flex items-center gap-2"
            >
              <CheckIcon className="w-4 h-4" />
              Créer l'Artefact
            </button>
          )}
        </div>

        <button
          onClick={onCancel}
          className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
        >
          Annuler
        </button>
      </div>
    </div>
  )
}