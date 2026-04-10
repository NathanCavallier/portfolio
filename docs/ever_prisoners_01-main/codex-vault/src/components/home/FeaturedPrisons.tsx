'use client'

import React from 'react'
import Link from 'next/link'
import { useFeaturedPrisons } from '@/hooks/useAdvancedData'
import { Loader2, ExternalLink, Shield, Users, Zap } from 'lucide-react'
import type { Prison as PrisonType } from '@/types/api'

interface PrisonCardProps {
  prison: PrisonType
}

const PrisonCard: React.FC<PrisonCardProps> = ({ prison }) => {
  const getPriorityColor = (level: number) => {
    switch (level) {
      case 1: return 'bg-red-500'
      case 2: return 'bg-orange-500'
      case 3: return 'bg-yellow-500'
      default: return 'bg-gray-500'
    }
  }

  const getPriorityLabel = (level: number) => {
    switch (level) {
      case 1: return 'Critique'
      case 2: return 'Élevée'
      case 3: return 'Moyenne'
      default: return 'Standard'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'active': return 'text-green-400'
      case 'development': return 'text-blue-400'
      case 'concept': return 'text-yellow-400'
      default: return 'text-gray-400'
    }
  }

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg overflow-hidden hover:bg-gray-800/70 transition-all duration-300 group">
      {/* En-tête de carte */}
      <div className="p-6 border-b border-gray-700">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center space-x-3">
            <div className={`w-3 h-3 rounded-full ${getPriorityColor(prison.priority_level)}`} />
            <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
              {getPriorityLabel(prison.priority_level)}
            </span>
          </div>
          <div className={`text-sm font-medium ${getStatusColor(prison.development_status)}`}>
            {prison.development_status}
          </div>
        </div>
        
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
          {prison.name}
        </h3>
        
        {prison.codename && (
          <p className="text-sm text-blue-400 font-mono mb-3">
            Code: {prison.codename}
          </p>
        )}
      </div>

      {/* Corps de carte */}
      <div className="p-6">
        {/* Loi fondamentale */}
        <div className="mb-4">
          <div className="flex items-center space-x-2 mb-2">
            <Shield className="w-4 h-4 text-red-400" />
            <span className="text-sm font-medium text-gray-300">Loi Fondamentale</span>
          </div>
          <p className="text-sm text-gray-200 italic border-l-2 border-red-400 pl-3">
            "{prison.core_law}"
          </p>
        </div>

        {/* Informations géographiques */}
        {prison.geography && (
          <div className="mb-4">
            <div className="flex items-center space-x-2 mb-1">
              <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="text-sm font-medium text-gray-300">Géographie</span>
            </div>
            <p className="text-sm text-gray-400">{prison.geography}</p>
          </div>
        )}

        {/* Population estimée */}
        {prison.population_estimate && (
          <div className="mb-4">
            <div className="flex items-center space-x-2 mb-1">
              <Users className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-medium text-gray-300">Population</span>
            </div>
            <p className="text-sm text-gray-400">
              ~{prison.population_estimate.toLocaleString()} personnes
            </p>
          </div>
        )}

        {/* Ressources */}
        {(prison.hard_resources?.length || prison.soft_resources?.length) && (
          <div className="mb-4">
            <div className="flex items-center space-x-2 mb-2">
              <Zap className="w-4 h-4 text-yellow-400" />
              <span className="text-sm font-medium text-gray-300">Ressources</span>
            </div>
            <div className="space-y-1">
              {prison.hard_resources?.slice(0, 2).map((resource, index) => (
                <span key={index} className="inline-block bg-gray-700 text-xs px-2 py-1 rounded mr-1 mb-1">
                  {resource}
                </span>
              ))}
              {prison.soft_resources?.slice(0, 2).map((resource, index) => (
                <span key={index} className="inline-block bg-blue-900/50 text-xs px-2 py-1 rounded mr-1 mb-1">
                  {resource}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Pied de carte */}
      <div className="px-6 pb-6">
        <Link 
          href={`/prisons/${prison.id}`}
          className="flex items-center justify-center w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors group"
        >
          <span className="mr-2">Explorer la prison</span>
          <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  )
}

export function FeaturedPrisons() {
  const { data: response, isLoading, error } = useFeaturedPrisons(6)

  const prisons = response?.prisons || []

  if (error) {
    return (
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-6">Prisons en Vedette</h2>
        <div className="bg-red-900/20 border border-red-700 rounded-lg p-6 text-center">
          <p className="text-red-400">
            Erreur lors du chargement des prisons en vedette
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="mb-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">Prisons en Vedette</h2>
        <Link 
          href="/prisons"
          className="text-blue-400 hover:text-blue-300 transition-colors flex items-center space-x-1"
        >
          <span>Voir toutes</span>
          <ExternalLink className="w-4 h-4" />
        </Link>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, index) => (
            <div key={index} className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
              <div className="animate-pulse">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-16 h-4 bg-gray-600 rounded"></div>
                  <div className="w-20 h-4 bg-gray-600 rounded"></div>
                </div>
                <div className="w-3/4 h-6 bg-gray-600 rounded mb-2"></div>
                <div className="w-1/2 h-4 bg-gray-600 rounded mb-4"></div>
                <div className="space-y-2">
                  <div className="w-full h-4 bg-gray-600 rounded"></div>
                  <div className="w-5/6 h-4 bg-gray-600 rounded"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : prisons && prisons.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {prisons.map((prison) => (
            <PrisonCard key={prison.id} prison={prison} />
          ))}
        </div>
      ) : (
        <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-8 text-center">
          <div className="text-gray-400 mb-4">
            <Shield className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p className="text-lg">Aucune prison en vedette disponible</p>
            <p className="text-sm mt-2">
              Les prisons seront affichées ici une fois qu'elles seront ajoutées au système.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}