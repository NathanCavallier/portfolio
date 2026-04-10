'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  UsersIcon, 
  EyeIcon, 
  BuildingOfficeIcon,
  StarIcon,
  ClockIcon,
  ShieldCheckIcon,
  SparklesIcon,
  HeartIcon,
  BookmarkIcon
} from '@heroicons/react/24/outline'
import { 
  HeartIcon as HeartSolidIcon,
  BookmarkIcon as BookmarkSolidIcon
} from '@heroicons/react/24/solid'
import { useState } from 'react'
import { Prison } from '@/types/api'

interface PrisonCardProps {
  prison: Prison
  viewMode?: 'grid' | 'list'
  showActions?: boolean
  index?: number
}

export default function PrisonCard({ 
  prison, 
  viewMode = 'grid', 
  showActions = true,
  index = 0 
}: PrisonCardProps) {
  const [isFavorited, setIsFavorited] = useState(false)
  const [isBookmarked, setIsBookmarked] = useState(false)

  // Fonction pour générer une couleur basée sur le nom
  const getColorFromName = (name: string) => {
    const colors = [
      'from-blue-600 to-purple-700',
      'from-purple-600 to-pink-700',
      'from-green-600 to-blue-700',
      'from-yellow-600 to-orange-700',
      'from-red-600 to-pink-700',
      'from-indigo-600 to-purple-700',
      'from-teal-600 to-blue-700',
      'from-orange-600 to-red-700'
    ]
    let hash = 0
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash)
    }
    return colors[Math.abs(hash) % colors.length]
  }

  const getPriorityColor = (level: number) => {
    switch (level) {
      case 1: return 'text-red-400 bg-red-500/10 border-red-500/20'
      case 2: return 'text-orange-400 bg-orange-500/10 border-orange-500/20'
      case 3: return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20'
      case 4: return 'text-green-400 bg-green-500/10 border-green-500/20'
      case 5: return 'text-gray-400 bg-gray-500/10 border-gray-500/20'
      default: return 'text-gray-400 bg-gray-500/10 border-gray-500/20'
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

  const formatNumber = (num?: number) => {
    if (!num) return 'N/A'
    return new Intl.NumberFormat('fr-FR').format(num)
  }

  const formatPercentage = (num?: number) => {
    if (!num && num !== 0) return 'N/A'
    return `${Math.round(num * 100)}%`
  }

  const colorGradient = getColorFromName(prison.name)
  const stats = prison.stats || {
    faction_count: 0,
    character_count: 0,
    visionary_count: 0,
    visionary_percentage: 0
  }

  const handleFavorite = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsFavorited(!isFavorited)
    // TODO: Appel API pour sauvegarder les favoris
  }

  const handleBookmark = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsBookmarked(!isBookmarked)
    // TODO: Appel API pour sauvegarder les bookmarks
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      className="group relative"
    >
      <Link href={`/prisons/${prison.id}`}>
        <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl overflow-hidden transition-all duration-300 group-hover:border-purple-500/50 group-hover:shadow-lg group-hover:shadow-purple-500/10">
          {/* Header avec gradient */}
          <div className={`bg-gradient-to-br ${colorGradient} p-4 relative overflow-hidden`}>
            {/* Actions flottantes */}
            {showActions && (
              <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={handleFavorite}
                  className="p-1 bg-black/30 backdrop-blur-sm rounded-full hover:bg-black/50 transition-colors"
                  title={isFavorited ? 'Retirer des favoris' : 'Ajouter aux favoris'}
                >
                  {isFavorited ? (
                    <HeartSolidIcon className="w-4 h-4 text-red-400" />
                  ) : (
                    <HeartIcon className="w-4 h-4 text-white" />
                  )}
                </button>
                <button
                  onClick={handleBookmark}
                  className="p-1 bg-black/30 backdrop-blur-sm rounded-full hover:bg-black/50 transition-colors"
                  title={isBookmarked ? 'Retirer des bookmarks' : 'Ajouter aux bookmarks'}
                >
                  {isBookmarked ? (
                    <BookmarkSolidIcon className="w-4 h-4 text-yellow-400" />
                  ) : (
                    <BookmarkIcon className="w-4 h-4 text-white" />
                  )}
                </button>
              </div>
            )}

            {/* Badge de statut */}
            <div className="absolute top-2 left-2">
              <span 
                className="inline-flex items-center gap-1 bg-black/30 backdrop-blur-sm px-2 py-1 rounded-full text-xs text-white"
                title={`Statut: ${prison.development_status}`}
              >
                {getStatusIcon(prison.development_status)}
                {prison.development_status}
              </span>
            </div>

            <div className="pt-8">
              <h3 className="text-xl font-bold text-white mb-1 group-hover:text-purple-100 transition-colors">
                {prison.name}
              </h3>
              <p className="text-gray-200 text-sm font-mono opacity-80">
                {prison.codename}
              </p>
              
              {/* Pilier */}
              {prison.pillar && (
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-lg">{getPillarIcon(prison.pillar.name)}</span>
                  <span className="text-purple-100 text-sm font-medium">
                    {prison.pillar.name}
                  </span>
                </div>
              )}
            </div>
          </div>
          
          <div className="p-4 space-y-4">
            {/* Loi fondamentale */}
            <div className="bg-gray-800/30 rounded-lg p-3">
              <h4 className="text-purple-300 font-medium text-sm mb-2 flex items-center">
                <SparklesIcon className="w-4 h-4 mr-2" />
                Loi Fondamentale
              </h4>
              <p className="text-gray-300 text-sm leading-relaxed line-clamp-2 italic">
                "{prison.core_law}"
              </p>
            </div>
            
            {/* Statistiques en grille */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3 text-center">
                <div className="flex items-center justify-center text-blue-400 mb-1">
                  <UsersIcon className="w-4 h-4 mr-1" />
                  <span className="font-bold text-lg">
                    {formatNumber(prison.population_estimate)}
                  </span>
                </div>
                <div className="text-xs text-gray-400">Population</div>
              </div>
              
              <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-3 text-center">
                <div className="flex items-center justify-center text-purple-400 mb-1">
                  <EyeIcon className="w-4 h-4 mr-1" />
                  <span className="font-bold text-lg">
                    {stats.visionary_count || 0}
                  </span>
                </div>
                <div className="text-xs text-gray-400">Visionnaires</div>
              </div>
            </div>

            {/* Statistiques secondaires */}
            <div className="grid grid-cols-3 gap-2 text-center">
              <div>
                <div className="text-green-400 font-semibold">{stats.faction_count || 0}</div>
                <div className="text-xs text-gray-500">Factions</div>
              </div>
              <div>
                <div className="text-yellow-400 font-semibold">{stats.character_count || 0}</div>
                <div className="text-xs text-gray-500">Personnages</div>
              </div>
              <div>
                <div className="text-orange-400 font-semibold">
                  {(prison.hard_resources?.length || 0) + (prison.soft_resources?.length || 0)}
                </div>
                <div className="text-xs text-gray-500">Ressources</div>
              </div>
            </div>
            
            {/* Footer avec priorité et géographie */}
            <div className="border-t border-gray-800 pt-3 space-y-2">
              <div className="flex justify-between items-center">
                <span 
                  className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(prison.priority_level)}`}
                >
                  Priorité {prison.priority_level}
                </span>
                
                {prison.geography && (
                  <div className="flex items-center text-xs text-gray-400">
                    <BuildingOfficeIcon className="w-3 h-3 mr-1" />
                    <span className="truncate max-w-20" title={prison.geography}>
                      {prison.geography}
                    </span>
                  </div>
                )}
              </div>

              {/* Timestamp */}
              <div className="flex items-center justify-between text-xs text-gray-500">
                <div className="flex items-center">
                  <ClockIcon className="w-3 h-3 mr-1" />
                  Créé le {new Date(prison.created_at).toLocaleDateString('fr-FR')}
                </div>
                
                {prison.updated_at !== prison.created_at && (
                  <div className="text-purple-400">
                    Modifié
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}