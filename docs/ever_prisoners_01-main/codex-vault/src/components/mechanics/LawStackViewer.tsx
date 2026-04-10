'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useQuery } from '@tanstack/react-query'
import { 
  ScaleIcon, 
  ExclamationTriangleIcon,
  CheckCircleIcon,
  XCircleIcon,
  Bars3Icon 
} from '@heroicons/react/24/outline'

interface LawStackProps {
  prisonId: string
}

interface Axiom {
  id: string
  name: string
  fundamental_principle: string
  immutable: boolean
  enforcement_mechanism: string
  violation_consequences: any
  priority: number
}

interface LocalLaw {
  id: string
  name: string
  description: string
  derived_from_axiom: boolean
  enforcement_level: number
  exceptions: string[]
  created_by_faction?: {
    id: string
    name: string
    category: string
  }
}

interface LawConflict {
  id: string
  conflict_type: string
  current_status: 'active' | 'resolved' | 'escalating'
  impact_level: number
  conflicting_laws: string[]
}

interface LawStack {
  id: string
  axiom: Axiom
  local_laws: LocalLaw[]
  conflicts: LawConflict[]
  stability_rating: number
}

const fetchLawStack = async (prisonId: string): Promise<LawStack> => {
  // Simulation de données - à remplacer par une vraie requête GraphQL
  return {
    id: '1',
    axiom: {
      id: '1',
      name: 'Axiome de Perpétuité',
      fundamental_principle: 'Rien ne peut être définitivement détruit, seulement transformé',
      immutable: true,
      enforcement_mechanism: 'Lois physiques inhérentes',
      violation_consequences: { 
        temporal_backlash: 'high',
        reality_stress: 8,
        karmic_debt: true 
      },
      priority: 1
    },
    local_laws: [
      {
        id: '1',
        name: 'Loi de Conservation Énergétique',
        description: 'Toute énergie utilisée doit être compensée par une source équivalente',
        derived_from_axiom: true,
        enforcement_level: 9,
        exceptions: ['Urgences vitales', 'Rituels de passage'],
        created_by_faction: {
          id: '1',
          name: 'Gardiens de l\'Équilibre',
          category: 'maintenance'
        }
      },
      {
        id: '2',
        name: 'Restriction des Matériaux Temporels',
        description: 'Les objets du passé ou du futur ne peuvent être détruits',
        derived_from_axiom: true,
        enforcement_level: 7,
        exceptions: ['Autorisation du Conseil', 'Auto-défense'],
      }
    ],
    conflicts: [
      {
        id: '1',
        conflict_type: 'contradiction',
        current_status: 'active',
        impact_level: 6,
        conflicting_laws: ['1', '2']
      }
    ],
    stability_rating: 0.73
  }
}

export default function LawStackViewer({ prisonId }: LawStackProps) {
  const [selectedLaw, setSelectedLaw] = useState<LocalLaw | null>(null)
  const [showConflicts, setShowConflicts] = useState(false)
  
  const { data: lawStack, isLoading, error } = useQuery({
    queryKey: ['lawStack', prisonId],
    queryFn: () => fetchLawStack(prisonId)
  })

  const getStabilityColor = (rating: number) => {
    if (rating >= 0.8) return 'text-green-400'
    if (rating >= 0.6) return 'text-yellow-400'
    if (rating >= 0.4) return 'text-orange-400'
    return 'text-red-400'
  }

  const getStabilityBg = (rating: number) => {
    if (rating >= 0.8) return 'bg-green-400'
    if (rating >= 0.6) return 'bg-yellow-400'
    if (rating >= 0.4) return 'bg-orange-400'
    return 'bg-red-400'
  }

  const getConflictStatusIcon = (status: string) => {
    switch (status) {
      case 'resolved':
        return <CheckCircleIcon className="w-5 h-5 text-green-400" />
      case 'escalating':
        return <ExclamationTriangleIcon className="w-5 h-5 text-red-400" />
      default:
        return <XCircleIcon className="w-5 h-5 text-yellow-400" />
    }
  }

  if (isLoading) {
    return (
      <div className="bg-gray-900 rounded-lg p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-gray-700 rounded w-1/3"></div>
          <div className="space-y-2">
            <div className="h-4 bg-gray-700 rounded"></div>
            <div className="h-4 bg-gray-700 rounded w-5/6"></div>
          </div>
        </div>
      </div>
    )
  }

  if (error || !lawStack) {
    return (
      <div className="bg-red-900/20 border border-red-500 rounded-lg p-6">
        <p className="text-red-400">Erreur lors du chargement du Stack de Lois</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* En-tête avec indicateur de stabilité */}
      <div className="bg-gray-900 rounded-lg p-6 border border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-white flex items-center">
            <ScaleIcon className="w-6 h-6 mr-2" />
            Stack de Lois
          </h2>
          <div className="flex items-center space-x-2">
            <span className="text-gray-400">Stabilité:</span>
            <div className="flex items-center">
              <div className="w-24 h-2 bg-gray-700 rounded-full mr-2">
                <div 
                  className={`h-full rounded-full transition-all duration-300 ${getStabilityBg(lawStack.stability_rating)}`}
                  style={{ width: `${lawStack.stability_rating * 100}%` }}
                />
              </div>
              <span className={`font-semibold ${getStabilityColor(lawStack.stability_rating)}`}>
                {Math.round(lawStack.stability_rating * 100)}%
              </span>
            </div>
          </div>
        </div>

        {/* Axiome Fondamental */}
        <div className="bg-blue-900/30 border border-blue-500/50 rounded-lg p-4 mb-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-semibold text-blue-300">
              {lawStack.axiom.name}
            </h3>
            <div className="flex items-center space-x-2">
              <span className="px-2 py-1 bg-blue-600 text-blue-100 text-xs rounded">
                Priorité {lawStack.axiom.priority}
              </span>
              {lawStack.axiom.immutable && (
                <span className="px-2 py-1 bg-purple-600 text-purple-100 text-xs rounded">
                  Immuable
                </span>
              )}
            </div>
          </div>
          <p className="text-gray-300 mb-3">
            {lawStack.axiom.fundamental_principle}
          </p>
          <div className="text-sm text-gray-400">
            <span className="font-medium">Mécanisme:</span> {lawStack.axiom.enforcement_mechanism}
          </div>
        </div>

        {/* Conflits actifs */}
        {lawStack.conflicts.length > 0 && (
          <div className="mb-6">
            <button
              onClick={() => setShowConflicts(!showConflicts)}
              className="flex items-center text-yellow-400 hover:text-yellow-300 transition-colors"
            >
              <ExclamationTriangleIcon className="w-5 h-5 mr-2" />
              {lawStack.conflicts.length} conflit(s) détecté(s)
              <Bars3Icon className={`w-4 h-4 ml-2 transform transition-transform ${showConflicts ? 'rotate-90' : ''}`} />
            </button>
            
            <AnimatePresence>
              {showConflicts && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="mt-3 space-y-2"
                >
                  {lawStack.conflicts.map((conflict) => (
                    <div key={conflict.id} className="bg-yellow-900/20 border border-yellow-500/50 rounded p-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          {getConflictStatusIcon(conflict.current_status)}
                          <span className="ml-2 text-yellow-300 font-medium">
                            {conflict.conflict_type.charAt(0).toUpperCase() + conflict.conflict_type.slice(1)}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-gray-400">Impact:</span>
                          <span className="text-sm font-semibold text-yellow-400">
                            {conflict.impact_level}/10
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Liste des Lois Locales */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {lawStack.local_laws.map((law) => (
          <motion.div
            key={law.id}
            className={`bg-gray-800 border rounded-lg p-4 cursor-pointer transition-all duration-200 hover:border-blue-500 ${
              selectedLaw?.id === law.id ? 'border-blue-500 bg-gray-700' : 'border-gray-600'
            }`}
            onClick={() => setSelectedLaw(selectedLaw?.id === law.id ? null : law)}
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex items-start justify-between mb-2">
              <h4 className="font-semibold text-white">{law.name}</h4>
              <div className="flex items-center space-x-1">
                {law.derived_from_axiom && (
                  <span className="px-2 py-1 bg-blue-600/50 text-blue-200 text-xs rounded">
                    Axiomatique
                  </span>
                )}
                <span className="px-2 py-1 bg-gray-600 text-gray-200 text-xs rounded">
                  Niveau {law.enforcement_level}
                </span>
              </div>
            </div>
            
            <p className="text-gray-300 text-sm mb-3">{law.description}</p>
            
            {law.created_by_faction && (
              <div className="text-xs text-gray-400">
                Créée par: <span className="text-gray-300">{law.created_by_faction.name}</span>
              </div>
            )}

            <AnimatePresence>
              {selectedLaw?.id === law.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="mt-4 pt-4 border-t border-gray-600"
                >
                  {law.exceptions.length > 0 && (
                    <div>
                      <h5 className="font-medium text-gray-300 mb-2">Exceptions:</h5>
                      <ul className="list-disc list-inside space-y-1">
                        {law.exceptions.map((exception, index) => (
                          <li key={index} className="text-sm text-gray-400">
                            {exception}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </div>
  )
}