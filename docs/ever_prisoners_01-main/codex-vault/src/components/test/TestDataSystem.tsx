'use client'

import { useAppStore } from '@/store/appStore'
import { useDataContext } from '@/contexts/DataContext'
import { useGlobalStats } from '@/hooks/useAdvancedData'

export default function TestDataSystem() {
  // Test du store Zustand
  const { 
    viewMode, 
    searchQuery, 
    preferences,
    setViewMode, 
    setSearchQuery, 
    addNotification 
  } = useAppStore()

  // Test du contexte de données
  const { 
    showSuccess, 
    showError, 
    showWarning,
    showInfo,
    isOnline 
  } = useDataContext()

  // Test des hooks avancés
  const { 
    data: globalStats, 
    isLoading: isGlobalStatsLoading 
  } = useGlobalStats()

  const handleTestNotifications = () => {
    showSuccess('✅ Système de cache et état opérationnel !')
    showWarning('⚠️  Test des notifications toast')
    addNotification({
      type: 'info',
      message: '📊 Données synchronisées avec Zustand'
    })
  }

  const handleToggleViewMode = () => {
    const newMode = viewMode === 'viewer' ? 'admin' : 'viewer'
    setViewMode(newMode)
    showInfo(`🔄 Mode basculé vers: ${newMode}`)
  }

  const handleTestSearch = () => {
    const testQuery = 'prison du temps'
    setSearchQuery(testQuery)
    showInfo(`🔍 Requête de recherche: "${testQuery}"`)
  }

  return (
    <div className="bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 rounded-xl p-6 border border-purple-500/30 shadow-2xl">
      <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-6">
        🧪 Test Système de Cache et États - Phase 1.2
      </h2>
      
      {/* État du système */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <div className="bg-black/30 rounded-lg p-4 border border-purple-500/20">
          <h3 className="text-lg font-semibold text-purple-300 mb-2">🎯 Mode d&apos;affichage</h3>
          <p className="text-white">
            <span className="font-mono bg-purple-500/20 px-2 py-1 rounded">{viewMode}</span>
          </p>
          <button 
            onClick={handleToggleViewMode}
            className="mt-2 px-3 py-1 bg-purple-600 hover:bg-purple-700 rounded text-sm transition-colors"
          >
            Basculer le mode
          </button>
        </div>

        <div className="bg-black/30 rounded-lg p-4 border border-purple-500/20">
          <h3 className="text-lg font-semibold text-purple-300 mb-2">🔍 Recherche actuelle</h3>
          <p className="text-white">
            <span className="font-mono bg-purple-500/20 px-2 py-1 rounded">
              {searchQuery || 'Aucune recherche'}
            </span>
          </p>
          <button 
            onClick={handleTestSearch}
            className="mt-2 px-3 py-1 bg-purple-600 hover:bg-purple-700 rounded text-sm transition-colors"
          >
            Test recherche
          </button>
        </div>

        <div className="bg-black/30 rounded-lg p-4 border border-purple-500/20">
          <h3 className="text-lg font-semibold text-purple-300 mb-2">🌐 État connexion</h3>
          <p className="text-white">
            <span className={`font-mono px-2 py-1 rounded ${
              isOnline 
                ? 'bg-green-500/20 text-green-300' 
                : 'bg-red-500/20 text-red-300'
            }`}>
              {isOnline ? '🟢 En ligne' : '🔴 Hors ligne'}
            </span>
          </p>
        </div>
      </div>

      {/* Préférences utilisateur */}
      <div className="bg-black/30 rounded-lg p-4 border border-purple-500/20 mb-6">
        <h3 className="text-lg font-semibold text-purple-300 mb-3">⚙️ Préférences utilisateur</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div>
            <span className="text-gray-400 text-sm">Thème:</span>
            <p className="text-white font-mono">{preferences.theme}</p>
          </div>
          <div>
            <span className="text-gray-400 text-sm">Langue:</span>
            <p className="text-white font-mono">{preferences.language}</p>
          </div>
          <div>
            <span className="text-gray-400 text-sm">Items/page:</span>
            <p className="text-white font-mono">{preferences.itemsPerPage}</p>
          </div>
          <div>
            <span className="text-gray-400 text-sm">Vue:</span>
            <p className="text-white font-mono">{preferences.defaultView}</p>
          </div>
        </div>
      </div>

      {/* État des données */}
      <div className="bg-black/30 rounded-lg p-4 border border-purple-500/20 mb-6">
        <h3 className="text-lg font-semibold text-purple-300 mb-3">📊 Données React Query</h3>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-gray-400">Statistiques globales:</span>
            <div className="flex items-center gap-2">
              {isGlobalStatsLoading && (
                <div className="w-4 h-4 border-2 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
              )}
              <span className={`font-mono px-2 py-1 rounded text-sm ${
                globalStats 
                  ? 'bg-green-500/20 text-green-300' 
                  : 'bg-yellow-500/20 text-yellow-300'
              }`}>
                {globalStats ? '✅ Chargées' : '⏳ En attente'}
              </span>
            </div>
          </div>
          
          {globalStats && (
            <div className="text-sm text-gray-300 bg-slate-800/50 rounded p-2">
              📈 {globalStats.globalStats.totalPrisons} prisons • 👥 {globalStats.globalStats.totalCharacters} personnages • 
              ⚔️ {globalStats.globalStats.totalFactions} factions
            </div>
          )}
        </div>
      </div>

      {/* Actions de test */}
      <div className="flex gap-3 flex-wrap">
        <button 
          onClick={handleTestNotifications}
          className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105"
        >
          🧪 Test Notifications
        </button>
      </div>

      <div className="mt-6 p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
        <p className="text-green-300 text-sm">
          <strong>✅ Phase 1.2 Complète!</strong><br />
          Système de cache et états opérationnel avec React Query + Zustand + DataContext
        </p>
      </div>
    </div>
  )
}