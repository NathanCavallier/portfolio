'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  CogIcon, 
  ChartBarIcon,
  EyeIcon,
  GlobeAltIcon,
  ScaleIcon,
  BuildingLibraryIcon
} from '@heroicons/react/24/outline'
import LawStackViewer from '@/components/mechanics/LawStackViewer'
import ResourceEconomyTracker from '@/components/mechanics/ResourceEconomyTracker'
import NexusNetworkViewer from '@/components/mechanics/NexusNetworkViewer'
import VisionarySystemDashboard from '@/components/mechanics/VisionarySystemDashboard'
import PrisonRegistryViewer from '@/components/mechanics/PrisonRegistryViewer'

interface MechanicsPageProps {
  prisonId?: string
}

type ActiveSystem = 'laws' | 'economy' | 'nexus' | 'visionaries' | 'registry'

export default function MechanicsPage({ prisonId = '1' }: MechanicsPageProps) {
  const [activeSystem, setActiveSystem] = useState<ActiveSystem>('registry')

  const systemConfigs = [
    {
      key: 'registry' as ActiveSystem,
      title: 'Registre des Prisons',
      description: '48 Prisons & 7 Piliers',
      icon: <BuildingLibraryIcon className="w-5 h-5" />,
      color: 'bg-purple-600',
      hoverColor: 'hover:bg-purple-700'
    },
    {
      key: 'laws' as ActiveSystem,
      title: 'Stack de Lois',
      description: 'Hiérarchie axiomes → lois locales',
      icon: <ScaleIcon className="w-5 h-5" />,
      color: 'bg-blue-600',
      hoverColor: 'hover:bg-blue-700'
    },
    {
      key: 'economy' as ActiveSystem,
      title: 'Économie des Ressources',
      description: 'Conversions traçables et dynamiques',
      icon: <ChartBarIcon className="w-5 h-5" />,
      color: 'bg-green-600',
      hoverColor: 'hover:bg-green-700'
    },
    {
      key: 'nexus' as ActiveSystem,
      title: 'Réseau Nexus',
      description: 'Portails avec coûts et conditions',
      icon: <GlobeAltIcon className="w-5 h-5" />,
      color: 'bg-cyan-600',
      hoverColor: 'hover:bg-cyan-700'
    },
    {
      key: 'visionaries' as ActiveSystem,
      title: 'Système Visionnaires 2%',
      description: 'Pouvoirs, niveaux et équilibrage',
      icon: <EyeIcon className="w-5 h-5" />,
      color: 'bg-yellow-600',
      hoverColor: 'hover:bg-yellow-700'
    }
  ]

  const renderActiveSystem = () => {
    switch (activeSystem) {
      case 'registry':
        return <PrisonRegistryViewer />
      case 'laws':
        return <LawStackViewer prisonId={prisonId} />
      case 'economy':
        return <ResourceEconomyTracker prisonId={prisonId} />
      case 'nexus':
        return <NexusNetworkViewer prisonIds={[prisonId]} />
      case 'visionaries':
        return <VisionarySystemDashboard prisonId={prisonId} />
      default:
        return null
    }
  }

  const getSystemStatus = (system: ActiveSystem) => {
    switch (system) {
      case 'registry':
        return { status: 'comprehensive', value: '48' }
      case 'laws':
        return { status: 'stable', value: '73%' }
      case 'economy':
        return { status: 'active', value: '1.2k' }
      case 'nexus':
        return { status: 'maintenance', value: '2' }
      case 'visionaries':
        return { status: 'monitored', value: '0.20%' }
      default:
        return { status: 'unknown', value: '--' }
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'stable':
      case 'active':
      case 'comprehensive':
        return 'text-green-400'
      case 'maintenance':
        return 'text-yellow-400'
      case 'monitored':
        return 'text-cyan-400'
      default:
        return 'text-gray-400'
    }
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <div className="border-b border-gray-800 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">
                Mécaniques Avancées Ever Prisoners
              </h1>
              <p className="text-gray-400">
                Spécificités Techniques Alignées sur Votre Vision
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <CogIcon className="w-4 h-4" />
              <span>Système Actif: {systemConfigs.find(s => s.key === activeSystem)?.title}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex flex-wrap gap-3">
            {systemConfigs.map((system) => {
              const isActive = activeSystem === system.key
              const status = getSystemStatus(system.key)
              
              return (
                <motion.button
                  key={system.key}
                  onClick={() => setActiveSystem(system.key)}
                  className={`relative px-6 py-4 rounded-xl border transition-all duration-300 ${isActive ? `${system.color} text-white border-transparent shadow-lg` : `bg-gray-800/50 text-gray-300 border-gray-700/50 ${system.hoverColor} hover:border-gray-600/70`}`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center gap-3 mb-2">
                    {system.icon}
                    <span className="font-semibold">{system.title}</span>
                    {system.key === 'registry' && (
                      <span className="px-2 py-1 text-xs bg-purple-500/20 text-purple-300 rounded-full">
                        Nouveau
                      </span>
                    )}
                    {system.key !== 'registry' && (
                      <span className="px-2 py-1 text-xs bg-gray-700/50 text-gray-300 rounded-full">
                        Avancé
                      </span>
                    )}
                  </div>
                  <p className="text-sm opacity-80 mb-2">{system.description}</p>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-400">Statut:</span>
                    <span className={getStatusColor(status.status)}>
                      {status.status} • {status.value}
                    </span>
                  </div>
                </motion.button>
              )
            })}
          </div>
        </div>

        <motion.div
          key={activeSystem}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-gray-900/30 rounded-2xl p-8 border border-gray-800/50"
        >
          {renderActiveSystem()}
        </motion.div>

        <div className="mt-8 p-6 bg-gray-800/30 rounded-xl border border-gray-700/50">
          <h3 className="text-lg font-semibold text-white mb-3">Notes Techniques</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-gray-400">
            <div>
              <strong className="text-white">Base de Données:</strong>
              <br />PostgreSQL avec extensions JSON pour les données complexes
            </div>
            <div>
              <strong className="text-white">API:</strong>
              <br />GraphQL avec schémas étendus pour chaque système
            </div>
            <div>
              <strong className="text-white">Frontend:</strong>
              <br />Next.js 15, React 19, TypeScript, Framer Motion
            </div>
            <div>
              <strong className="text-white">Architecture:</strong>
              <br />Composants modulaires avec données simulées et intégration prête
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
