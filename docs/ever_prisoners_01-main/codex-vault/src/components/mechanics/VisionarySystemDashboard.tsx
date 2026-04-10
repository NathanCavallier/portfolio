'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useQuery } from '@tanstack/react-query'
import { 
  EyeIcon, 
  BoltIcon,
  ExclamationTriangleIcon,
  ClockIcon,
  StarIcon,
  FireIcon,
  BeakerIcon,
  AcademicCapIcon,
  ShieldExclamationIcon
} from '@heroicons/react/24/outline'

interface VisionarySystemProps {
  prisonId: string
}

interface VisionaryAbility {
  id: string
  name: string
  category: 'perception' | 'manipulation' | 'creation' | 'destruction'
  power_requirement: number
  energy_cost: number
  cooldown_time: number
  range_limit: string
  description: string
  mastery_levels: Array<{
    level: number
    efficiency_bonus: number
    cost_reduction: number
    new_applications: string[]
  }>
}

interface VisionaryCharacter {
  character_id: string
  name: string
  power_percentage: number
  awakening_date: string
  current_energy: number
  max_energy: number
  fatigue_level: number
  known_abilities: Array<{
    ability_id: string
    ability_name: string
    mastery_level: number
    times_used: number
    success_rate: number
    last_used?: string
  }>
  ability_slots_used: number
  max_ability_slots: number
  personal_cost_multipliers: {
    base_multiplier: number
    trauma_penalty: number
    enhancement_bonus: number
  }
}

interface PowerLevel {
  level_name: string
  min_percentage: number
  max_percentage: number
  visionary_count: number
  typical_abilities: string[]
  cost_multipliers: {
    energy_cost: number
    learning_difficulty: number
    failure_risk: number
  }
}

interface VisionarySystem {
  prison_id: string
  total_population: number
  visionary_count: number
  current_percentage: number
  power_levels: PowerLevel[]
  balance_mechanisms: Array<{
    id: string
    name: string
    mechanism_type: string
    effectiveness: number
    current_status: 'active' | 'dormant' | 'triggered'
  }>
  visionaries: VisionaryCharacter[]
  available_abilities: VisionaryAbility[]
}

const fetchVisionarySystem = async (prisonId: string): Promise<VisionarySystem> => {
  // Simulation - à remplacer par vraie requête GraphQL
  return {
    prison_id: prisonId,
    total_population: 12847,
    visionary_count: 26,
    current_percentage: 0.202,
    power_levels: [
      {
        level_name: 'Émergent',
        min_percentage: 0.01,
        max_percentage: 0.25,
        visionary_count: 18,
        typical_abilities: ['Perception accrue', 'Intuition développée', 'Empathie étendue'],
        cost_multipliers: { energy_cost: 1.0, learning_difficulty: 1.0, failure_risk: 0.3 }
      },
      {
        level_name: 'Accompli',
        min_percentage: 0.26,
        max_percentage: 0.75,
        visionary_count: 6,
        typical_abilities: ['Manipulation mineure', 'Création d\'illusions', 'Télépathie limitée'],
        cost_multipliers: { energy_cost: 1.5, learning_difficulty: 2.0, failure_risk: 0.15 }
      },
      {
        level_name: 'Maître',
        min_percentage: 0.76,
        max_percentage: 1.50,
        visionary_count: 2,
        typical_abilities: ['Altération de la réalité', 'Voyage interdimensionnel', 'Manipulation temporelle'],
        cost_multipliers: { energy_cost: 3.0, learning_difficulty: 5.0, failure_risk: 0.05 }
      },
      {
        level_name: 'Transcendant',
        min_percentage: 1.51,
        max_percentage: 2.00,
        visionary_count: 0,
        typical_abilities: ['Création de réalité', 'Omniscience locale', 'Immortalité conditionnelle'],
        cost_multipliers: { energy_cost: 10.0, learning_difficulty: 20.0, failure_risk: 0.01 }
      }
    ],
    balance_mechanisms: [
      {
        id: '1',
        name: 'Épuisement Cosmique',
        mechanism_type: 'natural_limit',
        effectiveness: 0.85,
        current_status: 'active'
      },
      {
        id: '2',
        name: 'Pression Sociale',
        mechanism_type: 'social_pressure',
        effectiveness: 0.62,
        current_status: 'active'
      }
    ],
    visionaries: [
      {
        character_id: '1',
        name: 'Aria la Tisseuse',
        power_percentage: 1.23,
        awakening_date: '2023-08-15T10:30:00Z',
        current_energy: 234,
        max_energy: 450,
        fatigue_level: 0.52,
        known_abilities: [
          {
            ability_id: '1',
            ability_name: 'Tissage de Réalité',
            mastery_level: 7,
            times_used: 156,
            success_rate: 0.89,
            last_used: '2025-01-19T14:20:00Z'
          },
          {
            ability_id: '2',
            ability_name: 'Vision Temporelle',
            mastery_level: 4,
            times_used: 23,
            success_rate: 0.65
          }
        ],
        ability_slots_used: 2,
        max_ability_slots: 4,
        personal_cost_multipliers: {
          base_multiplier: 0.85,
          trauma_penalty: 1.2,
          enhancement_bonus: 0.9
        }
      },
      {
        character_id: '2', 
        name: 'Kael l\'Observateur',
        power_percentage: 0.34,
        awakening_date: '2024-12-02T08:45:00Z',
        current_energy: 89,
        max_energy: 120,
        fatigue_level: 0.24,
        known_abilities: [
          {
            ability_id: '3',
            ability_name: 'Perception Augmentée',
            mastery_level: 3,
            times_used: 67,
            success_rate: 0.92,
            last_used: '2025-01-20T09:15:00Z'
          }
        ],
        ability_slots_used: 1,
        max_ability_slots: 2,
        personal_cost_multipliers: {
          base_multiplier: 1.1,
          trauma_penalty: 1.0,
          enhancement_bonus: 1.0
        }
      }
    ],
    available_abilities: [
      {
        id: '1',
        name: 'Tissage de Réalité',
        category: 'creation',
        power_requirement: 1.0,
        energy_cost: 180,
        cooldown_time: 240,
        range_limit: '50 mètres',
        description: 'Permet de modifier localement la structure de la réalité',
        mastery_levels: [
          { level: 1, efficiency_bonus: 0.0, cost_reduction: 0.0, new_applications: [] },
          { level: 5, efficiency_bonus: 0.25, cost_reduction: 0.15, new_applications: ['Permanence temporaire'] },
          { level: 10, efficiency_bonus: 0.50, cost_reduction: 0.30, new_applications: ['Création d\'objets complexes'] }
        ]
      },
      {
        id: '2',
        name: 'Vision Temporelle',
        category: 'perception',
        power_requirement: 0.8,
        energy_cost: 120,
        cooldown_time: 180,
        range_limit: 'Personnel',
        description: 'Vision de fragments du passé ou de futurs potentiels',
        mastery_levels: [
          { level: 1, efficiency_bonus: 0.0, cost_reduction: 0.0, new_applications: [] },
          { level: 3, efficiency_bonus: 0.15, cost_reduction: 0.10, new_applications: ['Visions plus précises'] },
          { level: 7, efficiency_bonus: 0.35, cost_reduction: 0.25, new_applications: ['Influence sur les probabilités'] }
        ]
      },
      {
        id: '3',
        name: 'Perception Augmentée',
        category: 'perception',
        power_requirement: 0.1,
        energy_cost: 25,
        cooldown_time: 60,
        range_limit: '1 kilomètre',
        description: 'Augmentation des sens au-delà des limites humaines',
        mastery_levels: [
          { level: 1, efficiency_bonus: 0.0, cost_reduction: 0.0, new_applications: [] },
          { level: 2, efficiency_bonus: 0.10, cost_reduction: 0.05, new_applications: ['Détection d\'émotions'] },
          { level: 5, efficiency_bonus: 0.30, cost_reduction: 0.20, new_applications: ['Perception de l\'invisible'] }
        ]
      }
    ]
  }
}

const getPowerLevelColor = (level: string) => {
  switch (level) {
    case 'Émergent': return 'text-green-400'
    case 'Accompli': return 'text-blue-400'
    case 'Maître': return 'text-purple-400'
    case 'Transcendant': return 'text-gold-400'
    default: return 'text-gray-400'
  }
}

const getPowerLevelBg = (level: string) => {
  switch (level) {
    case 'Émergent': return 'bg-green-400/20'
    case 'Accompli': return 'bg-blue-400/20'
    case 'Maître': return 'bg-purple-400/20'
    case 'Transcendant': return 'bg-yellow-400/20'
    default: return 'bg-gray-400/20'
  }
}

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'perception': return <EyeIcon className="w-4 h-4" />
    case 'manipulation': return <BeakerIcon className="w-4 h-4" />
    case 'creation': return <StarIcon className="w-4 h-4" />
    case 'destruction': return <FireIcon className="w-4 h-4" />
    default: return <BoltIcon className="w-4 h-4" />
  }
}

const getEnergyBarColor = (percentage: number) => {
  if (percentage >= 0.7) return 'bg-green-400'
  if (percentage >= 0.4) return 'bg-yellow-400'
  return 'bg-red-400'
}

const getFatigueColor = (fatigue: number) => {
  if (fatigue >= 0.8) return 'text-red-400'
  if (fatigue >= 0.5) return 'text-yellow-400'
  return 'text-green-400'
}

export default function VisionarySystemDashboard({ prisonId }: VisionarySystemProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'visionaries' | 'abilities' | 'balance'>('overview')
  const [selectedVisionary, setSelectedVisionary] = useState<VisionaryCharacter | null>(null)
  
  const { data: system, isLoading, error } = useQuery({
    queryKey: ['visionarySystem', prisonId],
    queryFn: () => fetchVisionarySystem(prisonId)
  })

  if (isLoading) {
    return (
      <div className="bg-gray-900 rounded-lg p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-gray-700 rounded w-1/2"></div>
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-20 bg-gray-700 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (error || !system) {
    return (
      <div className="bg-red-900/20 border border-red-500 rounded-lg p-6">
        <p className="text-red-400">Erreur lors du chargement du Système Visionnaire</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="bg-gray-900 rounded-lg p-6 border border-gray-700">
        <h2 className="text-2xl font-bold text-white flex items-center mb-4">
          <EyeIcon className="w-6 h-6 mr-2" />
          Système Visionnaire - 2% Population
        </h2>
        
        {/* Métriques principales */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          <div className="bg-gray-800 rounded p-3 text-center">
            <div className="text-sm text-gray-400">Population Totale</div>
            <div className="text-lg font-semibold text-white">
              {system.total_population.toLocaleString()}
            </div>
          </div>
          
          <div className="bg-gray-800 rounded p-3 text-center">
            <div className="text-sm text-gray-400">Visionnaires</div>
            <div className="text-lg font-semibold text-purple-400">
              {system.visionary_count}
            </div>
          </div>
          
          <div className="bg-gray-800 rounded p-3 text-center">
            <div className="text-sm text-gray-400">Pourcentage Actuel</div>
            <div className={`text-lg font-semibold ${
              system.current_percentage > 2.0 ? 'text-red-400' : 
              system.current_percentage > 1.5 ? 'text-yellow-400' : 'text-green-400'
            }`}>
              {system.current_percentage.toFixed(3)}%
            </div>
          </div>
          
          <div className="bg-gray-800 rounded p-3 text-center">
            <div className="text-sm text-gray-400">Capacités Connues</div>
            <div className="text-lg font-semibold text-blue-400">
              {system.available_abilities.length}
            </div>
          </div>
        </div>

        {/* Navigation par onglets */}
        <div className="flex space-x-2">
          {[
            { key: 'overview', label: 'Vue d\'ensemble', icon: <EyeIcon className="w-4 h-4" /> },
            { key: 'visionaries', label: 'Visionnaires', icon: <StarIcon className="w-4 h-4" /> },
            { key: 'abilities', label: 'Capacités', icon: <BoltIcon className="w-4 h-4" /> },
            { key: 'balance', label: 'Équilibre', icon: <ShieldExclamationIcon className="w-4 h-4" /> }
          ].map(({ key, label, icon }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key as any)}
              className={`px-4 py-2 rounded-lg transition-colors flex items-center space-x-2 ${
                activeTab === key 
                  ? 'bg-purple-600 text-white' 
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              {icon}
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Contenu des onglets */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Distribution des niveaux de puissance */}
          <div className="bg-gray-800 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Distribution des Niveaux</h3>
            <div className="space-y-3">
              {system.power_levels.map((level) => (
                <div key={level.level_name} className={`rounded-lg p-3 ${getPowerLevelBg(level.level_name)}`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`font-semibold ${getPowerLevelColor(level.level_name)}`}>
                      {level.level_name}
                    </span>
                    <span className="text-white font-medium">{level.visionary_count}</span>
                  </div>
                  <div className="text-xs text-gray-400 mb-2">
                    {level.min_percentage}% - {level.max_percentage}%
                  </div>
                  <div className="text-xs text-gray-300">
                    {level.typical_abilities.join(', ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mécanismes d'équilibre */}
          <div className="bg-gray-800 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Mécanismes d'Équilibre</h3>
            <div className="space-y-3">
              {system.balance_mechanisms.map((mechanism) => (
                <div key={mechanism.id} className="bg-gray-900/50 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-white">{mechanism.name}</span>
                    <div className={`px-2 py-1 rounded text-xs ${
                      mechanism.current_status === 'active' ? 'bg-green-600 text-green-100' :
                      mechanism.current_status === 'triggered' ? 'bg-red-600 text-red-100' :
                      'bg-gray-600 text-gray-100'
                    }`}>
                      {mechanism.current_status}
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400 capitalize">
                      {mechanism.mechanism_type.replace('_', ' ')}
                    </span>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-gray-400">Efficacité:</span>
                      <span className={`text-sm font-semibold ${
                        mechanism.effectiveness >= 0.8 ? 'text-green-400' :
                        mechanism.effectiveness >= 0.6 ? 'text-yellow-400' : 'text-red-400'
                      }`}>
                        {Math.round(mechanism.effectiveness * 100)}%
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'visionaries' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {system.visionaries.map((visionary) => (
            <motion.div
              key={visionary.character_id}
              className={`bg-gray-800 border rounded-lg p-4 cursor-pointer transition-all ${
                selectedVisionary?.character_id === visionary.character_id 
                  ? 'border-purple-500 bg-gray-700' 
                  : 'border-gray-600'
              }`}
              onClick={() => setSelectedVisionary(
                selectedVisionary?.character_id === visionary.character_id ? null : visionary
              )}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-white">{visionary.name}</h4>
                <div className="flex items-center space-x-2">
                  <span className="text-purple-400 font-semibold">
                    {visionary.power_percentage.toFixed(2)}%
                  </span>
                  <span className="px-2 py-1 bg-purple-600/50 text-purple-200 text-xs rounded">
                    {system.power_levels.find(l => 
                      visionary.power_percentage >= l.min_percentage && 
                      visionary.power_percentage <= l.max_percentage
                    )?.level_name || 'Transcendant'}
                  </span>
                </div>
              </div>

              {/* Barre d'énergie */}
              <div className="mb-3">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-400">Énergie</span>
                  <span className="text-gray-300">
                    {visionary.current_energy}/{visionary.max_energy}
                  </span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all ${
                      getEnergyBarColor(visionary.current_energy / visionary.max_energy)
                    }`}
                    style={{ width: `${(visionary.current_energy / visionary.max_energy) * 100}%` }}
                  />
                </div>
              </div>

              {/* Statistiques rapides */}
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div className="text-center">
                  <div className="text-gray-400">Fatigue</div>
                  <div className={`font-semibold ${getFatigueColor(visionary.fatigue_level)}`}>
                    {Math.round(visionary.fatigue_level * 100)}%
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-gray-400">Capacités</div>
                  <div className="text-blue-400 font-semibold">
                    {visionary.ability_slots_used}/{visionary.max_ability_slots}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-gray-400">Éveil</div>
                  <div className="text-gray-300 font-semibold">
                    {Math.round((Date.now() - new Date(visionary.awakening_date).getTime()) / (1000 * 60 * 60 * 24))}j
                  </div>
                </div>
              </div>

              {/* Détails étendus */}
              <AnimatePresence>
                {selectedVisionary?.character_id === visionary.character_id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="mt-4 pt-4 border-t border-gray-600 space-y-3"
                  >
                    {/* Capacités maîtrisées */}
                    <div>
                      <h5 className="font-medium text-gray-300 mb-2">Capacités Maîtrisées</h5>
                      <div className="space-y-2">
                        {visionary.known_abilities.map((ability) => (
                          <div key={ability.ability_id} className="bg-gray-900/50 rounded p-2">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-sm text-white font-medium">
                                {ability.ability_name}
                              </span>
                              <div className="flex items-center space-x-2">
                                <AcademicCapIcon className="w-3 h-3 text-yellow-400" />
                                <span className="text-xs text-yellow-400">
                                  Niveau {ability.mastery_level}
                                </span>
                              </div>
                            </div>
                            <div className="grid grid-cols-3 gap-2 text-xs">
                              <div className="text-center">
                                <div className="text-gray-500">Utilisations</div>
                                <div className="text-gray-300">{ability.times_used}</div>
                              </div>
                              <div className="text-center">
                                <div className="text-gray-500">Succès</div>
                                <div className={`${
                                  ability.success_rate >= 0.8 ? 'text-green-400' :
                                  ability.success_rate >= 0.6 ? 'text-yellow-400' : 'text-red-400'
                                }`}>
                                  {Math.round(ability.success_rate * 100)}%
                                </div>
                              </div>
                              <div className="text-center">
                                <div className="text-gray-500">Dernière</div>
                                <div className="text-gray-300">
                                  {ability.last_used ? 
                                    Math.round((Date.now() - new Date(ability.last_used).getTime()) / (1000 * 60 * 60)) + 'h' 
                                    : 'Jamais'
                                  }
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Modificateurs personnels */}
                    <div>
                      <h5 className="font-medium text-gray-300 mb-2">Modificateurs Personnels</h5>
                      <div className="grid grid-cols-3 gap-2 text-xs">
                        <div className="text-center bg-gray-900/50 rounded p-2">
                          <div className="text-gray-400">Base</div>
                          <div className="text-blue-400 font-semibold">
                            ×{visionary.personal_cost_multipliers.base_multiplier}
                          </div>
                        </div>
                        <div className="text-center bg-gray-900/50 rounded p-2">
                          <div className="text-gray-400">Trauma</div>
                          <div className="text-red-400 font-semibold">
                            ×{visionary.personal_cost_multipliers.trauma_penalty}
                          </div>
                        </div>
                        <div className="text-center bg-gray-900/50 rounded p-2">
                          <div className="text-gray-400">Bonus</div>
                          <div className="text-green-400 font-semibold">
                            ×{visionary.personal_cost_multipliers.enhancement_bonus}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      )}

      {activeTab === 'abilities' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {system.available_abilities.map((ability) => (
            <div key={ability.id} className="bg-gray-800 rounded-lg p-4 border border-gray-600">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  {getCategoryIcon(ability.category)}
                  <h4 className="font-semibold text-white">{ability.name}</h4>
                </div>
                <span className="px-2 py-1 bg-purple-600/50 text-purple-200 text-xs rounded capitalize">
                  {ability.category}
                </span>
              </div>

              <p className="text-sm text-gray-300 mb-3">{ability.description}</p>

              <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                <div>
                  <span className="text-gray-400">Puissance requise:</span>
                  <div className="text-purple-400 font-semibold">
                    {ability.power_requirement}%
                  </div>
                </div>
                <div>
                  <span className="text-gray-400">Coût énergétique:</span>
                  <div className="text-yellow-400 font-semibold">
                    {ability.energy_cost}
                  </div>
                </div>
                <div>
                  <span className="text-gray-400">Rechargement:</span>
                  <div className="text-blue-400 font-semibold">
                    {ability.cooldown_time}min
                  </div>
                </div>
                <div>
                  <span className="text-gray-400">Portée:</span>
                  <div className="text-green-400 font-semibold">
                    {ability.range_limit}
                  </div>
                </div>
              </div>

              {/* Niveaux de maîtrise */}
              <div>
                <h5 className="text-sm font-medium text-gray-300 mb-2">Niveaux de Maîtrise</h5>
                <div className="space-y-1">
                  {ability.mastery_levels.filter(ml => ml.level === 1 || ml.level === 5 || ml.level === 10).map((ml) => (
                    <div key={ml.level} className="bg-gray-900/50 rounded p-2 text-xs">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-yellow-400 font-medium">Niveau {ml.level}</span>
                        <div className="flex space-x-2">
                          <span className="text-green-400">
                            +{Math.round(ml.efficiency_bonus * 100)}% eff.
                          </span>
                          <span className="text-blue-400">
                            -{Math.round(ml.cost_reduction * 100)}% coût
                          </span>
                        </div>
                      </div>
                      {ml.new_applications.length > 0 && (
                        <div className="text-gray-400">
                          Nouvelles applications: {ml.new_applications.join(', ')}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'balance' && (
        <div className="space-y-4">
          <div className="bg-gray-800 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Mécanismes d'Équilibre Détaillés</h3>
            <div className="space-y-4">
              {system.balance_mechanisms.map((mechanism) => (
                <div key={mechanism.id} className="bg-gray-900/50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-white">{mechanism.name}</h4>
                    <div className="flex items-center space-x-2">
                      <span className={`px-3 py-1 rounded text-sm ${
                        mechanism.current_status === 'active' ? 'bg-green-600 text-green-100' :
                        mechanism.current_status === 'triggered' ? 'bg-red-600 text-red-100' :
                        'bg-gray-600 text-gray-100'
                      }`}>
                        {mechanism.current_status}
                      </span>
                      <div className="text-right">
                        <div className="text-xs text-gray-400">Efficacité</div>
                        <div className={`text-sm font-semibold ${
                          mechanism.effectiveness >= 0.8 ? 'text-green-400' :
                          mechanism.effectiveness >= 0.6 ? 'text-yellow-400' : 'text-red-400'
                        }`}>
                          {Math.round(mechanism.effectiveness * 100)}%
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mb-3">
                    <span className="text-sm text-gray-400 capitalize">
                      Type: {mechanism.mechanism_type.replace('_', ' ')}
                    </span>
                  </div>

                  {/* Jauge d'efficacité visuelle */}
                  <div className="w-full bg-gray-700 rounded-full h-2 mb-2">
                    <div 
                      className={`h-2 rounded-full transition-all ${
                        mechanism.effectiveness >= 0.8 ? 'bg-green-400' :
                        mechanism.effectiveness >= 0.6 ? 'bg-yellow-400' : 'bg-red-400'
                      }`}
                      style={{ width: `${mechanism.effectiveness * 100}%` }}
                    />
                  </div>

                  {/* Description des effets */}
                  <div className="text-sm text-gray-300">
                    {mechanism.mechanism_type === 'natural_limit' && 
                      'Limite naturelle imposée par les lois physiques de la prison-royaume.'
                    }
                    {mechanism.mechanism_type === 'social_pressure' && 
                      'Pression exercée par la société pour maintenir l\'équilibre des pouvoirs.'
                    }
                    {mechanism.mechanism_type === 'resource_scarcity' && 
                      'Rareté des ressources nécessaires à l\'utilisation des pouvoirs visionnaires.'
                    }
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Alertes système */}
          <div className="bg-yellow-900/20 border border-yellow-500 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <ExclamationTriangleIcon className="w-5 h-5 text-yellow-400 mr-2" />
              <span className="font-semibold text-yellow-300">Surveillance Active</span>
            </div>
            <p className="text-yellow-200 text-sm">
              Le pourcentage actuel de visionnaires ({system.current_percentage.toFixed(3)}%) 
              reste dans les limites acceptables. Les mécanismes d'équilibre sont fonctionnels.
            </p>
            {system.current_percentage > 1.8 && (
              <p className="text-red-300 text-sm mt-2">
                ⚠️ Attention: Approche de la limite critique de 2%. 
                Mécanismes de régulation renforcés recommandés.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}