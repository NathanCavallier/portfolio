'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useQuery } from '@tanstack/react-query'
import { 
  GlobeAltIcon, 
  BoltIcon,
  ExclamationTriangleIcon,
  ClockIcon,
  EyeIcon,
  LockClosedIcon
} from '@heroicons/react/24/outline'

interface NexusNetworkProps {
  prisonIds: string[]
}

interface NexusPoint {
  id: string
  from_prison_id: string
  to_prison_id: string
  from_prison_name: string
  to_prison_name: string
  nexus_type: 'PORTAL_ARCANIC' | 'DREAM_BRIDGE' | 'MIRROR_GATE' | 'RITUAL_CIRCLE' | 'EQUATION_WORMHOLE' | 'TEMPORAL_RIFT'
  stability_rating: number
  traffic_level: number
  access_level: 'public' | 'restricted' | 'private' | 'forbidden'
  base_cost: {
    energy?: number
    memory_fragments?: number
    temporal_essence?: number
  }
  dynamic_costs: {
    traffic_multiplier: number
    stability_penalty: number
    time_of_day_factor: number
  }
  passage_requirements: Array<{
    type: 'resource' | 'knowledge' | 'relationship' | 'power_level'
    description: string
    required_value: any
  }>
  controlled_by_faction?: {
    id: string
    name: string
  }
  recent_anomalies: Array<{
    type: string
    severity: number
    detected_at: string
  }>
}

interface NexusNetwork {
  id: string
  name: string
  nexus_points: NexusPoint[]
  network_stability: number
  total_traffic: number
  maintenance_cost: {
    daily_energy: number
    weekly_maintenance: number
  }
}

const fetchNexusNetwork = async (prisonIds: string[]): Promise<NexusNetwork> => {
  // Simulation - à remplacer par vraie requête GraphQL
  return {
    id: '1',
    name: 'Réseau Principal des Prisons-Royaumes',
    network_stability: 0.76,
    total_traffic: 847,
    maintenance_cost: {
      daily_energy: 2340,
      weekly_maintenance: 156
    },
    nexus_points: [
      {
        id: '1',
        from_prison_id: '1',
        to_prison_id: '2', 
        from_prison_name: 'Prison Primordiale',
        to_prison_name: 'Prison Originelle',
        nexus_type: 'PORTAL_ARCANIC',
        stability_rating: 0.82,
        traffic_level: 234,
        access_level: 'public',
        base_cost: {
          energy: 150,
          memory_fragments: 2
        },
        dynamic_costs: {
          traffic_multiplier: 1.2,
          stability_penalty: 0.8,
          time_of_day_factor: 1.0
        },
        passage_requirements: [
          {
            type: 'power_level',
            description: 'Niveau de puissance visionnaire minimum',
            required_value: 0.05
          }
        ],
        controlled_by_faction: {
          id: '1',
          name: 'Gardiens des Passages'
        },
        recent_anomalies: []
      },
      {
        id: '2',
        from_prison_id: '2',
        to_prison_id: '3',
        from_prison_name: 'Prison Originelle', 
        to_prison_name: 'Prison du Temps',
        nexus_type: 'TEMPORAL_RIFT',
        stability_rating: 0.45,
        traffic_level: 12,
        access_level: 'restricted',
        base_cost: {
          temporal_essence: 500,
          energy: 300
        },
        dynamic_costs: {
          traffic_multiplier: 0.8,
          stability_penalty: 1.8,
          time_of_day_factor: 2.1
        },
        passage_requirements: [
          {
            type: 'knowledge',
            description: 'Connaissance des Flux Temporels',
            required_value: 'intermediate'
          },
          {
            type: 'relationship',
            description: 'Autorisation du Conseil Temporel',
            required_value: 'approved'
          }
        ],
        recent_anomalies: [
          {
            type: 'temporal_distortion',
            severity: 7,
            detected_at: '2025-01-20T10:30:00Z'
          }
        ]
      }
    ]
  }
}

const getNexusTypeIcon = (type: string) => {
  switch (type) {
    case 'PORTAL_ARCANIC': return '🌀'
    case 'DREAM_BRIDGE': return '💭'
    case 'MIRROR_GATE': return '🪞'
    case 'RITUAL_CIRCLE': return '⭕'
    case 'EQUATION_WORMHOLE': return '🧮'
    case 'TEMPORAL_RIFT': return '⏰'
    default: return '🌐'
  }
}

const getNexusTypeName = (type: string) => {
  switch (type) {
    case 'PORTAL_ARCANIC': return 'Portail Arcanique'
    case 'DREAM_BRIDGE': return 'Pont Onirique'
    case 'MIRROR_GATE': return 'Porte-Miroir'
    case 'RITUAL_CIRCLE': return 'Cercle Rituel'
    case 'EQUATION_WORMHOLE': return 'Trou de Ver Équationnel'
    case 'TEMPORAL_RIFT': return 'Faille Temporelle'
    default: return type
  }
}

const getStabilityColor = (rating: number) => {
  if (rating >= 0.8) return 'text-green-400'
  if (rating >= 0.6) return 'text-yellow-400' 
  if (rating >= 0.4) return 'text-orange-400'
  return 'text-red-400'
}

const getAccessLevelColor = (level: string) => {
  switch (level) {
    case 'public': return 'text-green-400'
    case 'restricted': return 'text-yellow-400'
    case 'private': return 'text-orange-400'
    case 'forbidden': return 'text-red-400'
    default: return 'text-gray-400'
  }
}

const getAccessLevelIcon = (level: string) => {
  switch (level) {
    case 'public': return <GlobeAltIcon className="w-4 h-4" />
    case 'restricted': return <EyeIcon className="w-4 h-4" />
    case 'private': 
    case 'forbidden': return <LockClosedIcon className="w-4 h-4" />
    default: return <GlobeAltIcon className="w-4 h-4" />
  }
}

export default function NexusNetworkViewer({ prisonIds }: NexusNetworkProps) {
  const [selectedNexus, setSelectedNexus] = useState<NexusPoint | null>(null)
  
  const { data: network, isLoading, error } = useQuery({
    queryKey: ['nexusNetwork', prisonIds],
    queryFn: () => fetchNexusNetwork(prisonIds)
  })

  const calculateTotalCost = (nexus: NexusPoint) => {
    const baseCosts = Object.entries(nexus.base_cost)
    const totalMultiplier = nexus.dynamic_costs.traffic_multiplier * 
                           nexus.dynamic_costs.stability_penalty * 
                           nexus.dynamic_costs.time_of_day_factor
    
    return baseCosts.map(([resource, cost]) => ({
      resource,
      cost: Math.round(cost * totalMultiplier)
    }))
  }

  if (isLoading) {
    return (
      <div className="bg-gray-900 rounded-lg p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-gray-700 rounded w-1/2"></div>
          <div className="space-y-2">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-20 bg-gray-700 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (error || !network) {
    return (
      <div className="bg-red-900/20 border border-red-500 rounded-lg p-6">
        <p className="text-red-400">Erreur lors du chargement du réseau Nexus</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* En-tête du réseau */}
      <div className="bg-gray-900 rounded-lg p-6 border border-gray-700">
        <h2 className="text-2xl font-bold text-white flex items-center mb-4">
          <GlobeAltIcon className="w-6 h-6 mr-2" />
          {network.name}
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-gray-800 rounded p-3 text-center">
            <div className="text-sm text-gray-400">Stabilité Réseau</div>
            <div className={`text-lg font-semibold ${getStabilityColor(network.network_stability)}`}>
              {Math.round(network.network_stability * 100)}%
            </div>
          </div>
          
          <div className="bg-gray-800 rounded p-3 text-center">
            <div className="text-sm text-gray-400">Trafic Total</div>
            <div className="text-lg font-semibold text-blue-400">
              {network.total_traffic}
            </div>
          </div>
          
          <div className="bg-gray-800 rounded p-3 text-center">
            <div className="text-sm text-gray-400">Coût Énergétique/Jour</div>
            <div className="text-lg font-semibold text-yellow-400">
              {network.maintenance_cost.daily_energy}
            </div>
          </div>
          
          <div className="bg-gray-800 rounded p-3 text-center">
            <div className="text-sm text-gray-400">Points Nexus</div>
            <div className="text-lg font-semibold text-purple-400">
              {network.nexus_points.length}
            </div>
          </div>
        </div>
      </div>

      {/* Liste des points Nexus */}
      <div className="space-y-4">
        {network.nexus_points.map((nexus) => (
          <motion.div
            key={nexus.id}
            className={`bg-gray-800 border rounded-lg p-4 cursor-pointer transition-all duration-200 ${
              selectedNexus?.id === nexus.id ? 'border-blue-500 bg-gray-700' : 'border-gray-600'
            }`}
            onClick={() => setSelectedNexus(selectedNexus?.id === nexus.id ? null : nexus)}
            whileHover={{ scale: 1.01 }}
          >
            {/* En-tête du Nexus */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">{getNexusTypeIcon(nexus.nexus_type)}</span>
                <div>
                  <h3 className="font-semibold text-white">
                    {getNexusTypeName(nexus.nexus_type)}
                  </h3>
                  <p className="text-sm text-gray-400">
                    {nexus.from_prison_name} → {nexus.to_prison_name}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                {/* Niveau d'accès */}
                <div className={`flex items-center space-x-1 ${getAccessLevelColor(nexus.access_level)}`}>
                  {getAccessLevelIcon(nexus.access_level)}
                  <span className="text-sm capitalize">{nexus.access_level}</span>
                </div>
                
                {/* Anomalies */}
                {nexus.recent_anomalies.length > 0 && (
                  <div className="flex items-center space-x-1 text-red-400">
                    <ExclamationTriangleIcon className="w-4 h-4" />
                    <span className="text-sm">{nexus.recent_anomalies.length}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Métriques rapides */}
            <div className="grid grid-cols-3 gap-4 mb-3">
              <div className="text-center">
                <div className="text-xs text-gray-400">Stabilité</div>
                <div className={`font-semibold ${getStabilityColor(nexus.stability_rating)}`}>
                  {Math.round(nexus.stability_rating * 100)}%
                </div>
              </div>
              <div className="text-center">
                <div className="text-xs text-gray-400">Trafic</div>
                <div className="text-blue-400 font-semibold">{nexus.traffic_level}</div>
              </div>
              <div className="text-center">
                <div className="text-xs text-gray-400">Coût Base</div>
                <div className="text-yellow-400 font-semibold">
                  {Object.values(nexus.base_cost)[0] || 0}
                </div>
              </div>
            </div>

            {nexus.controlled_by_faction && (
              <div className="text-xs text-gray-400 mb-2">
                Contrôlé par: <span className="text-purple-400">{nexus.controlled_by_faction.name}</span>
              </div>
            )}

            {/* Détails étendus */}
            {selectedNexus?.id === nexus.id && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                className="mt-4 pt-4 border-t border-gray-600 space-y-4"
              >
                {/* Coûts détaillés */}
                <div>
                  <h4 className="font-medium text-gray-300 mb-2">Coûts Actuels de Passage</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm text-gray-400 mb-1">Coûts de Base:</div>
                      {Object.entries(nexus.base_cost).map(([resource, cost]) => (
                        <div key={resource} className="text-sm text-yellow-400">
                          {resource.replace('_', ' ')}: {cost}
                        </div>
                      ))}
                    </div>
                    <div>
                      <div className="text-sm text-gray-400 mb-1">Coûts Réels:</div>
                      {calculateTotalCost(nexus).map(({ resource, cost }) => (
                        <div key={resource} className="text-sm text-orange-400 font-medium">
                          {resource.replace('_', ' ')}: {cost}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Prérequis */}
                {nexus.passage_requirements.length > 0 && (
                  <div>
                    <h4 className="font-medium text-gray-300 mb-2">Prérequis de Passage</h4>
                    <div className="space-y-1">
                      {nexus.passage_requirements.map((req, index) => (
                        <div key={index} className="text-sm text-gray-400 flex items-start">
                          <span className="text-blue-400 mr-2">•</span>
                          <span>{req.description}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Anomalies récentes */}
                {nexus.recent_anomalies.length > 0 && (
                  <div>
                    <h4 className="font-medium text-gray-300 mb-2 flex items-center">
                      <ExclamationTriangleIcon className="w-4 h-4 mr-2 text-red-400" />
                      Anomalies Récentes
                    </h4>
                    <div className="space-y-1">
                      {nexus.recent_anomalies.map((anomaly, index) => (
                        <div key={index} className="bg-red-900/20 border border-red-500/30 rounded p-2">
                          <div className="flex items-center justify-between">
                            <span className="text-red-400 font-medium">
                              {anomaly.type.replace('_', ' ')}
                            </span>
                            <div className="flex items-center space-x-2">
                              <span className="text-red-400 text-sm">
                                Sévérité: {anomaly.severity}/10
                              </span>
                              <ClockIcon className="w-3 h-3 text-gray-400" />
                              <span className="text-xs text-gray-400">
                                {new Date(anomaly.detected_at).toLocaleString('fr-FR')}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Multiplicateurs dynamiques */}
                <div>
                  <h4 className="font-medium text-gray-300 mb-2">Facteurs de Coût Dynamiques</h4>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-xs text-gray-400">Trafic</div>
                      <div className="text-sm font-medium text-blue-400">
                        ×{nexus.dynamic_costs.traffic_multiplier}
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-xs text-gray-400">Stabilité</div>
                      <div className={`text-sm font-medium ${
                        nexus.dynamic_costs.stability_penalty > 1 ? 'text-red-400' : 'text-green-400'
                      }`}>
                        ×{nexus.dynamic_costs.stability_penalty}
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-xs text-gray-400">Temporel</div>
                      <div className="text-sm font-medium text-purple-400">
                        ×{nexus.dynamic_costs.time_of_day_factor}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  )
}