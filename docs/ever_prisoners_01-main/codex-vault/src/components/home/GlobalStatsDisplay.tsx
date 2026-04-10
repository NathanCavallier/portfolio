'use client'

import React from 'react'
import { useGlobalStats } from '@/hooks/useAdvancedData'
import { Loader2 } from 'lucide-react'

interface StatsCardProps {
  title: string
  value: number
  description: string
  icon: React.ReactNode
  loading?: boolean
}

const StatsCard: React.FC<StatsCardProps> = ({ 
  title, 
  value, 
  description, 
  icon, 
  loading = false 
}) => (
  <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg p-6 hover:bg-gray-800/70 transition-colors">
    <div className="flex items-center justify-between mb-4">
      <div className="text-blue-400">{icon}</div>
      {loading && <Loader2 className="w-4 h-4 animate-spin text-gray-400" />}
    </div>
    <div className="space-y-2">
      <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider">
        {title}
      </h3>
      <div className="text-3xl font-bold text-white">
        {loading ? '---' : value.toLocaleString()}
      </div>
      <p className="text-sm text-gray-300">{description}</p>
    </div>
  </div>
)

export function GlobalStatsDisplay() {
  const { data: stats, isLoading, error } = useGlobalStats()

  if (error) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <div className="col-span-full bg-red-900/20 border border-red-700 rounded-lg p-6 text-center">
          <p className="text-red-400">
            Erreur lors du chargement des statistiques
          </p>
        </div>
      </div>
    )
  }

  const defaultStats = {
    totalPrisons: 0,
    totalFactions: 0,
    totalCharacters: 0,
    totalVisionaries: 0,
    totalArtifacts: 0,
    lastUpdated: new Date().toISOString()
  }

  const currentStats = stats?.globalStats || defaultStats

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
      <StatsCard
        title="Prisons Totales"
        value={currentStats.totalPrisons}
        description="Installations pénitentiaires actives"
        loading={isLoading}
        icon={
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
        }
      />

      <StatsCard
        title="Factions"
        value={currentStats.totalFactions}
        description="Organisations et groupes actifs"
        loading={isLoading}
        icon={
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        }
      />

      <StatsCard
        title="Visionnaires"
        value={currentStats.totalVisionaries}
        description="Leaders et penseurs influents"
        loading={isLoading}
        icon={
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        }
      />

      <StatsCard
        title="Artefacts"
        value={currentStats.totalArtifacts}
        description="Objets et technologies"
        loading={isLoading}
        icon={
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                  d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
        }
      />
    </div>
  )
}