'use client'

import React, { useState } from 'react'
import { Search, Filter, X } from 'lucide-react'
import type { PrisonFilters } from '@/types/api'

interface SearchBarProps {
  onSearch: (query: string, filters: PrisonFilters) => void
  isLoading?: boolean
}

export function AdvancedSearchBar({ onSearch, isLoading = false }: SearchBarProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState<PrisonFilters>({})

  const handleSearch = () => {
    const searchFilters = {
      ...filters,
      ...(searchQuery.trim() && { search: searchQuery.trim() })
    }
    onSearch(searchQuery.trim(), searchFilters)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  const clearFilters = () => {
    setFilters({})
    setSearchQuery('')
    onSearch('', {})
  }

  const hasActiveFilters = Object.keys(filters).some(key => {
    const value = filters[key as keyof PrisonFilters]
    return value !== undefined && value !== null && value !== ''
  })

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg p-6 mb-8">
      {/* Barre de recherche principale */}
      <div className="flex space-x-4 mb-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Rechercher des prisons, codes, lois..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={handleKeyPress}
            className="w-full bg-gray-900 border border-gray-600 rounded-lg py-3 pl-10 pr-4 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            disabled={isLoading}
          />
        </div>
        
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`flex items-center space-x-2 px-4 py-3 rounded-lg border transition-colors ${
            showFilters || hasActiveFilters
              ? 'bg-blue-600 border-blue-500 text-white'
              : 'bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600'
          }`}
        >
          <Filter className="w-5 h-5" />
          <span>Filtres</span>
          {hasActiveFilters && (
            <span className="bg-white text-blue-600 text-xs px-2 py-1 rounded-full">
              {Object.values(filters).filter(v => v).length}
            </span>
          )}
        </button>

        <button
          onClick={handleSearch}
          disabled={isLoading}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white px-6 py-3 rounded-lg transition-colors flex items-center space-x-2"
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
              <span>Recherche...</span>
            </>
          ) : (
            <span>Rechercher</span>
          )}
        </button>
      </div>

      {/* Panneau de filtres avancés */}
      {showFilters && (
        <div className="border-t border-gray-700 pt-4 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-white">Filtres avancés</h3>
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="text-red-400 hover:text-red-300 flex items-center space-x-1 text-sm"
              >
                <X className="w-4 h-4" />
                <span>Effacer tout</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Niveau de priorité */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Niveau de priorité
              </label>
              <select
                aria-label="Niveau de priorité"
                value={filters.priority_level || ''}
                onChange={(e) => setFilters(prev => ({
                  ...prev,
                  priority_level: e.target.value ? parseInt(e.target.value) : undefined
                }))}
                className="w-full bg-gray-900 border border-gray-600 rounded-lg py-2 px-3 text-white focus:outline-none focus:border-blue-500"
              >
                <option value="">Tous les niveaux</option>
                <option value="1">Critique (1)</option>
                <option value="2">Élevée (2)</option>
                <option value="3">Moyenne (3)</option>
                <option value="4">Standard (4+)</option>
              </select>
            </div>

            {/* Statut de développement */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Statut
              </label>
              <select
                aria-label="Statut de développement"
                value={filters.development_status || ''}
                onChange={(e) => setFilters(prev => ({
                  ...prev,
                  development_status: e.target.value || undefined
                }))}
                className="w-full bg-gray-900 border border-gray-600 rounded-lg py-2 px-3 text-white focus:outline-none focus:border-blue-500"
              >
                <option value="">Tous les statuts</option>
                <option value="active">Actif</option>
                <option value="development">En développement</option>
                <option value="concept">Concept</option>
                <option value="archived">Archivé</option>
              </select>
            </div>

            {/* Pilier */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Pilier
              </label>
              <input
                type="text"
                placeholder="ex: Temps, Espace..."
                value={filters.pillar || ''}
                onChange={(e) => setFilters(prev => ({
                  ...prev,
                  pillar: e.target.value || undefined
                }))}
                className="w-full bg-gray-900 border border-gray-600 rounded-lg py-2 px-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
              />
            </div>

            {/* Visionnaires */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Visionnaires
              </label>
              <select
                aria-label="Présence de visionnaires"
                value={filters.hasVisionaries === undefined ? '' : filters.hasVisionaries.toString()}
                onChange={(e) => setFilters(prev => ({
                  ...prev,
                  hasVisionaries: e.target.value === '' ? undefined : e.target.value === 'true'
                }))}
                className="w-full bg-gray-900 border border-gray-600 rounded-lg py-2 px-3 text-white focus:outline-none focus:border-blue-500"
              >
                <option value="">Tous</option>
                <option value="true">Avec visionnaires</option>
                <option value="false">Sans visionnaires</option>
              </select>
            </div>
          </div>

          {/* Actions du panneau de filtres */}
          <div className="flex justify-end space-x-3 pt-4 border-t border-gray-700">
            <button
              onClick={() => setShowFilters(false)}
              className="px-4 py-2 text-gray-300 hover:text-white transition-colors"
            >
              Fermer
            </button>
            <button
              onClick={handleSearch}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors"
            >
              Appliquer les filtres
            </button>
          </div>
        </div>
      )}
    </div>
  )
}