'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useQuery } from '@tanstack/react-query'
import { 
  CurrencyDollarIcon, 
  ArrowRightIcon,
  ClockIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon 
} from '@heroicons/react/24/outline'

interface ResourceEconomyProps {
  prisonId: string
}

interface ResourcePool {
  id: string
  name: string
  resource_type: 'hard' | 'soft' | 'currency' | 'energy'
  current_quantity: number
  max_capacity?: number
  replenishment_rate: number
  controlled_by_faction?: {
    id: string
    name: string
  }
  scarcity_level: 'abundant' | 'stable' | 'scarce' | 'critical'
}

interface ResourceConversion {
  id: string
  name: string
  input_resources: { [key: string]: number }
  output_resources: { [key: string]: number }
  conversion_rate: number
  efficiency_factors: any
  cooldown_time?: number
  success_rate: number
}

interface ConversionLog {
  id: string
  executor_name: string
  input_provided: { [key: string]: number }
  output_received: { [key: string]: number }
  efficiency_achieved: number
  timestamp: string
}

interface ResourceEconomy {
  prison_id: string
  resource_pools: ResourcePool[]
  conversions: ResourceConversion[]
  recent_transactions: ConversionLog[]
  market_dynamics: {
    inflation_rate: number
    trade_volume: number
    market_manipulation_level: number
  }
}

const fetchResourceEconomy = async (prisonId: string): Promise<ResourceEconomy> => {
  // Simulation - à remplacer par vraie requête GraphQL
  return {
    prison_id: prisonId,
    resource_pools: [
      {
        id: '1',
        name: 'Essence Temporelle',
        resource_type: 'energy',
        current_quantity: 2847,
        max_capacity: 5000,
        replenishment_rate: 12.5,
        controlled_by_faction: {
          id: '1',
          name: 'Chronarques'
        },
        scarcity_level: 'stable'
      },
      {
        id: '2', 
        name: 'Fragments de Mémoire',
        resource_type: 'soft',
        current_quantity: 156,
        replenishment_rate: 2.1,
        scarcity_level: 'scarce'
      },
      {
        id: '3',
        name: 'Matières Cristallisées',
        resource_type: 'hard',
        current_quantity: 8924,
        max_capacity: 15000,
        replenishment_rate: 45.2,
        scarcity_level: 'abundant'
      }
    ],
    conversions: [
      {
        id: '1',
        name: 'Cristallisation Mnésique',
        input_resources: { '2': 5, '1': 100 },
        output_resources: { '3': 2 },
        conversion_rate: 0.87,
        efficiency_factors: {},
        cooldown_time: 120,
        success_rate: 0.92
      },
      {
        id: '2',
        name: 'Distillation Temporelle',
        input_resources: { '3': 10 },
        output_resources: { '1': 250 },
        conversion_rate: 1.2,
        efficiency_factors: {},
        success_rate: 0.78
      }
    ],
    recent_transactions: [
      {
        id: '1',
        executor_name: 'Alexis le Navigateur',
        input_provided: { '2': 3, '1': 150 },
        output_received: { '3': 1 },
        efficiency_achieved: 0.65,
        timestamp: '2025-01-20T14:30:00Z'
      }
    ],
    market_dynamics: {
      inflation_rate: 0.023,
      trade_volume: 1247.8,
      market_manipulation_level: 0.15
    }
  }
}

const getScarcityColor = (level: string) => {
  switch (level) {
    case 'abundant': return 'text-green-400'
    case 'stable': return 'text-blue-400'  
    case 'scarce': return 'text-yellow-400'
    case 'critical': return 'text-red-400'
    default: return 'text-gray-400'
  }
}

const getScarcityBg = (level: string) => {
  switch (level) {
    case 'abundant': return 'bg-green-400/20'
    case 'stable': return 'bg-blue-400/20'
    case 'scarce': return 'bg-yellow-400/20'
    case 'critical': return 'bg-red-400/20'
    default: return 'bg-gray-400/20'
  }
}

const getResourceTypeIcon = (type: string) => {
  switch (type) {
    case 'currency': return '💰'
    case 'energy': return '⚡'
    case 'hard': return '🏗️'
    case 'soft': return '💭'
    default: return '📦'
  }
}

export default function ResourceEconomyTracker({ prisonId }: ResourceEconomyProps) {
  const [selectedConversion, setSelectedConversion] = useState<ResourceConversion | null>(null)
  const [activeTab, setActiveTab] = useState<'pools' | 'conversions' | 'transactions'>('pools')
  
  const { data: economy, isLoading, error } = useQuery({
    queryKey: ['resourceEconomy', prisonId],
    queryFn: () => fetchResourceEconomy(prisonId)
  })

  if (isLoading) {
    return (
      <div className="bg-gray-900 rounded-lg p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-gray-700 rounded w-1/2"></div>
          <div className="grid grid-cols-3 gap-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-24 bg-gray-700 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (error || !economy) {
    return (
      <div className="bg-red-900/20 border border-red-500 rounded-lg p-6">
        <p className="text-red-400">Erreur lors du chargement de l'économie des ressources</p>
      </div>
    )
  }

  const resourcePoolsById = economy.resource_pools.reduce((acc, pool) => {
    acc[pool.id] = pool
    return acc
  }, {} as { [key: string]: ResourcePool })

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="bg-gray-900 rounded-lg p-6 border border-gray-700">
        <h2 className="text-2xl font-bold text-white flex items-center mb-4">
          <CurrencyDollarIcon className="w-6 h-6 mr-2" />
          Économie des Ressources
        </h2>
        
        {/* Indicateurs du marché */}
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="bg-gray-800 rounded p-3 text-center">
            <div className="text-sm text-gray-400">Inflation</div>
            <div className={`text-lg font-semibold ${
              economy.market_dynamics.inflation_rate > 0.05 ? 'text-red-400' : 
              economy.market_dynamics.inflation_rate > 0.02 ? 'text-yellow-400' : 'text-green-400'
            }`}>
              {(economy.market_dynamics.inflation_rate * 100).toFixed(1)}%
            </div>
          </div>
          <div className="bg-gray-800 rounded p-3 text-center">
            <div className="text-sm text-gray-400">Volume d'échange</div>
            <div className="text-lg font-semibold text-blue-400">
              {economy.market_dynamics.trade_volume.toLocaleString()}
            </div>
          </div>
          <div className="bg-gray-800 rounded p-3 text-center">
            <div className="text-sm text-gray-400">Manipulation</div>
            <div className={`text-lg font-semibold ${
              economy.market_dynamics.market_manipulation_level > 0.3 ? 'text-red-400' : 
              economy.market_dynamics.market_manipulation_level > 0.1 ? 'text-yellow-400' : 'text-green-400'
            }`}>
              {(economy.market_dynamics.market_manipulation_level * 100).toFixed(0)}%
            </div>
          </div>
        </div>

        {/* Navigation par onglets */}
        <div className="flex space-x-2 mb-4">
          {[
            { key: 'pools', label: 'Réserves', count: economy.resource_pools.length },
            { key: 'conversions', label: 'Conversions', count: economy.conversions.length },
            { key: 'transactions', label: 'Historique', count: economy.recent_transactions.length }
          ].map(({ key, label, count }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key as any)}
              className={`px-4 py-2 rounded-lg transition-colors flex items-center ${
                activeTab === key 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              {label}
              <span className="ml-2 px-2 py-1 bg-black/20 rounded-full text-xs">
                {count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Contenu des onglets */}
      {activeTab === 'pools' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {economy.resource_pools.map((pool) => (
            <motion.div
              key={pool.id}
              className={`rounded-lg p-4 border border-gray-600 ${getScarcityBg(pool.scarcity_level)}`}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center">
                  <span className="text-2xl mr-2">
                    {getResourceTypeIcon(pool.resource_type)}
                  </span>
                  <h3 className="font-semibold text-white">{pool.name}</h3>
                </div>
                <span className={`px-2 py-1 rounded text-xs font-medium ${getScarcityColor(pool.scarcity_level)}`}>
                  {pool.scarcity_level}
                </span>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-400">Quantité:</span>
                  <span className="text-white font-medium">
                    {pool.current_quantity.toLocaleString()}
                    {pool.max_capacity && ` / ${pool.max_capacity.toLocaleString()}`}
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-400">Regen/h:</span>
                  <span className="text-green-400 font-medium">
                    +{pool.replenishment_rate}
                  </span>
                </div>

                {pool.controlled_by_faction && (
                  <div className="flex justify-between">
                    <span className="text-gray-400">Contrôlé par:</span>
                    <span className="text-blue-400 text-sm">
                      {pool.controlled_by_faction.name}
                    </span>
                  </div>
                )}

                {pool.max_capacity && (
                  <div className="mt-3">
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div 
                        className="bg-blue-400 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${(pool.current_quantity / pool.max_capacity) * 100}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {activeTab === 'conversions' && (
        <div className="space-y-4">
          {economy.conversions.map((conversion) => (
            <motion.div
              key={conversion.id}
              className="bg-gray-800 rounded-lg p-4 border border-gray-600"
              whileHover={{ scale: 1.01 }}
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold text-white">{conversion.name}</h3>
                <div className="flex items-center space-x-2">
                  <div className={`flex items-center ${
                    conversion.success_rate >= 0.9 ? 'text-green-400' :
                    conversion.success_rate >= 0.7 ? 'text-yellow-400' : 'text-red-400'
                  }`}>
                    {conversion.success_rate >= 0.9 ? <CheckCircleIcon className="w-4 h-4 mr-1" /> :
                     <ExclamationTriangleIcon className="w-4 h-4 mr-1" />}
                    <span className="text-sm font-medium">
                      {Math.round(conversion.success_rate * 100)}%
                    </span>
                  </div>
                  {conversion.cooldown_time && (
                    <div className="flex items-center text-gray-400 text-sm">
                      <ClockIcon className="w-4 h-4 mr-1" />
                      {conversion.cooldown_time}min
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-center space-x-4">
                {/* Inputs */}
                <div className="flex flex-col space-y-2">
                  {Object.entries(conversion.input_resources).map(([resourceId, quantity]) => {
                    const resource = resourcePoolsById[resourceId]
                    return (
                      <div key={resourceId} className="flex items-center space-x-2">
                        <span className="text-xl">{getResourceTypeIcon(resource?.resource_type || 'hard')}</span>
                        <span className="text-white">{resource?.name || `Ressource ${resourceId}`}</span>
                        <span className="text-red-400 font-medium">-{quantity}</span>
                      </div>
                    )
                  })}
                </div>

                <ArrowRightIcon className="w-6 h-6 text-gray-400" />

                {/* Outputs */}
                <div className="flex flex-col space-y-2">
                  {Object.entries(conversion.output_resources).map(([resourceId, quantity]) => {
                    const resource = resourcePoolsById[resourceId]
                    return (
                      <div key={resourceId} className="flex items-center space-x-2">
                        <span className="text-xl">{getResourceTypeIcon(resource?.resource_type || 'hard')}</span>
                        <span className="text-white">{resource?.name || `Ressource ${resourceId}`}</span>
                        <span className="text-green-400 font-medium">+{quantity}</span>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-gray-600">
                <div className="text-sm text-gray-400">
                  Taux de conversion: <span className="text-blue-400 font-medium">{conversion.conversion_rate}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {activeTab === 'transactions' && (
        <div className="space-y-3">
          {economy.recent_transactions.map((transaction) => (
            <div key={transaction.id} className="bg-gray-800 rounded-lg p-4 border border-gray-600">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white font-medium">{transaction.executor_name}</span>
                <span className="text-xs text-gray-400">
                  {new Date(transaction.timestamp).toLocaleString('fr-FR')}
                </span>
              </div>
              
              <div className="flex items-center justify-between text-sm">
                <div className="space-y-1">
                  <div className="text-gray-400">Apporté:</div>
                  {Object.entries(transaction.input_provided).map(([resourceId, quantity]) => (
                    <div key={resourceId} className="text-red-400">
                      {resourcePoolsById[resourceId]?.name || `Ressource ${resourceId}`}: -{quantity}
                    </div>
                  ))}
                </div>
                
                <ArrowRightIcon className="w-4 h-4 text-gray-400 mx-4" />
                
                <div className="space-y-1">
                  <div className="text-gray-400">Reçu:</div>
                  {Object.entries(transaction.output_received).map(([resourceId, quantity]) => (
                    <div key={resourceId} className="text-green-400">
                      {resourcePoolsById[resourceId]?.name || `Ressource ${resourceId}`}: +{quantity}
                    </div>
                  ))}
                </div>
                
                <div className="text-right">
                  <div className="text-gray-400">Efficacité:</div>
                  <div className={`font-medium ${
                    transaction.efficiency_achieved >= 0.8 ? 'text-green-400' :
                    transaction.efficiency_achieved >= 0.6 ? 'text-yellow-400' : 'text-red-400'
                  }`}>
                    {Math.round(transaction.efficiency_achieved * 100)}%
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}