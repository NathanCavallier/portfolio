'use client'

import { memo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  BuildingOffice2Icon,
  UserGroupIcon,
  ShieldCheckIcon,
  ClockIcon,
  StarIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline'
import Link from 'next/link'
import type { Prison } from '@/types/api'

interface PrisonListViewProps {
  prisons: Prison[]
  loading?: boolean
  onLoadMore?: () => void
  hasMore?: boolean
}

const PrisonListItem = memo(({ prison, index }: { prison: Prison; index: number }) => {
  const getPriorityColor = (level: number) => {
    switch (level) {
      case 1: return 'text-red-400 bg-red-500/10'
      case 2: return 'text-orange-400 bg-orange-500/10'
      case 3: return 'text-yellow-400 bg-yellow-500/10'
      case 4: return 'text-green-400 bg-green-500/10'
      case 5: return 'text-gray-400 bg-gray-500/10'
      default: return 'text-gray-400 bg-gray-500/10'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case 'active': return '🟢'
      case 'development': return '🟡'
      case 'concept': return '🔵'
      case 'maintenance': return '🟠'
      case 'archived': return '⚫'
      default: return '⚪'
    }
  }

  const getPillarIcon = (pillar: string) => {
    const icons: Record<string, string> = {
      'Chronos': '⏳',
      'Topos': '🌍',
      'Psyche': '🧠',
      'Logos': '📜',
      'Pathos': '❤️',
      'Ethos': '⚖️',
      'Nomos': '🏛️',
      'Kosmos': '🌌'
    }
    return icons[pillar] || '🔷'
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="group relative"
    >
      <Link href={`/prisons/${prison.id}`}>
        <div className="bg-gray-900/50 border border-gray-800 hover:border-purple-500/50 rounded-lg p-4 transition-all duration-300 hover:bg-gray-900/70 hover:shadow-lg hover:shadow-purple-500/10">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-semibold text-white group-hover:text-purple-300 transition-colors truncate">
                {prison.name}
              </h3>
              <p className="text-sm text-gray-400 mt-1">
                {prison.codename}
              </p>
            </div>
            
            <div className="flex items-center gap-2 ml-4">
              {/* Statut */}
              <span 
                className="text-xs flex items-center gap-1"
                title={`Statut: ${prison.development_status}`}
              >
                {getStatusIcon(prison.development_status)}
              </span>
              
              {/* Priorité */}
              <span 
                className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(prison.priority_level)}`}
                title={`Priorité niveau ${prison.priority_level}`}
              >
                P{prison.priority_level}
              </span>
            </div>
          </div>

          {/* Loi fondamentale */}
          <div className="mb-3">
            <p className="text-sm text-gray-300 line-clamp-2 leading-relaxed">
              {prison.core_law}
            </p>
          </div>

          {/* Métriques et informations */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            {/* Population */}
            <div className="flex items-center gap-2">
              <UserGroupIcon className="w-4 h-4 text-blue-400 flex-shrink-0" />
              <div className="min-w-0">
                <p className="text-xs text-gray-400">Population</p>
                <p className="text-sm font-medium text-white truncate">
                  {prison.population_estimate?.toLocaleString() || 'Inconnue'}
                </p>
              </div>
            </div>

            {/* Géographie */}
            <div className="flex items-center gap-2">
              <BuildingOffice2Icon className="w-4 h-4 text-green-400 flex-shrink-0" />
              <div className="min-w-0">
                <p className="text-xs text-gray-400">Géographie</p>
                <p className="text-sm font-medium text-white truncate" title={prison.geography || 'Non définie'}>
                  {prison.geography || 'Non définie'}
                </p>
              </div>
            </div>

            {/* Pilier */}
            <div className="flex items-center gap-2">
              <span className="text-sm flex-shrink-0">{getPillarIcon(prison.pillar?.name || '')}</span>
              <div className="min-w-0">
                <p className="text-xs text-gray-400">Pilier</p>
                <p className="text-sm font-medium text-purple-300 truncate" title={prison.pillar?.name}>
                  {prison.pillar?.name || 'Non assigné'}
                </p>
              </div>
            </div>

            {/* Ressources */}
            <div className="flex items-center gap-2">
              <ShieldCheckIcon className="w-4 h-4 text-orange-400 flex-shrink-0" />
              <div className="min-w-0">
                <p className="text-xs text-gray-400">Ressources</p>
                <p className="text-sm font-medium text-white">
                  {(prison.hard_resources?.length || 0) + (prison.soft_resources?.length || 0)} total
                </p>
              </div>
            </div>
          </div>

          {/* Règles dérivées preview */}
          {prison.derived_rules && prison.derived_rules.length > 0 && (
            <div className="mb-3">
              <p className="text-xs text-gray-400 mb-1">Règles dérivées</p>
              <div className="flex flex-wrap gap-1">
                {prison.derived_rules.slice(0, 3).map((rule, idx) => (
                  <span
                    key={idx}
                    className="text-xs bg-purple-600/20 text-purple-300 px-2 py-1 rounded-full"
                  >
                    {rule.length > 30 ? `${rule.substring(0, 30)}...` : rule}
                  </span>
                ))}
                {prison.derived_rules.length > 3 && (
                  <span className="text-xs text-gray-500 px-2 py-1">
                    +{prison.derived_rules.length - 3} autres
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Visionnaires */}
          {prison.characters && prison.characters.filter(c => c.is_visionary).length > 0 && (
            <div className="mb-3">
              <p className="text-xs text-gray-400 mb-1">Visionnaires</p>
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {prison.characters
                    .filter(c => c.is_visionary)
                    .slice(0, 3)
                    .map((visionary, idx) => (
                    <div
                      key={visionary.id}
                      className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 border-2 border-gray-900 flex items-center justify-center"
                      title={visionary.name}
                    >
                      <span className="text-xs font-bold text-white">
                        {visionary.name.charAt(0)}
                      </span>
                    </div>
                  ))}
                </div>
                {prison.characters.filter(c => c.is_visionary).length > 3 && (
                  <span className="text-xs text-gray-500">
                    +{prison.characters.filter(c => c.is_visionary).length - 3} autres
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Footer avec timestamps et action */}
          <div className="flex items-center justify-between pt-3 border-t border-gray-800/50">
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <div className="flex items-center gap-1">
                <ClockIcon className="w-3 h-3" />
                Créé le {new Date(prison.created_at).toLocaleDateString('fr-FR')}
              </div>
              {prison.updated_at !== prison.created_at && (
                <div className="flex items-center gap-1">
                  <span>•</span>
                  Modifié le {new Date(prison.updated_at).toLocaleDateString('fr-FR')}
                </div>
              )}
            </div>
            
            <div className="flex items-center gap-1 text-purple-400 group-hover:text-purple-300 transition-colors">
              <span className="text-xs font-medium">Consulter</span>
              <ArrowRightIcon className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
})

PrisonListItem.displayName = 'PrisonListItem'

export function PrisonListView({ prisons, loading = false, onLoadMore, hasMore = false }: PrisonListViewProps) {
  return (
    <div className="space-y-4">
      <AnimatePresence mode="popLayout">
        {prisons.map((prison, index) => (
          <PrisonListItem
            key={prison.id}
            prison={prison}
            index={index}
          />
        ))}
      </AnimatePresence>

      {/* État de chargement */}
      {loading && (
        <div className="flex items-center justify-center py-8">
          <div className="flex items-center gap-3">
            <div className="w-5 h-5 border-2 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
            <span className="text-gray-400">Chargement des prisons...</span>
          </div>
        </div>
      )}

      {/* Bouton Load More */}
      {!loading && hasMore && onLoadMore && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-center py-6"
        >
          <button
            onClick={onLoadMore}
            className="px-6 py-3 bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/30 text-purple-300 rounded-lg transition-all duration-300 hover:border-purple-400 hover:shadow-lg hover:shadow-purple-500/10"
          >
            Charger plus de prisons
          </button>
        </motion.div>
      )}

      {/* Message si pas de résultats */}
      {!loading && prisons.length === 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-12"
        >
          <BuildingOffice2Icon className="w-12 h-12 text-gray-600 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-400 mb-2">
            Aucune prison trouvée
          </h3>
          <p className="text-gray-500">
            Ajustez vos filtres ou lancez une nouvelle recherche
          </p>
        </motion.div>
      )}
    </div>
  )
}