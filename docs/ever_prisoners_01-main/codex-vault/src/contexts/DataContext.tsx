'use client'

import { createContext, useContext, useEffect, type ReactNode } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { queryClient } from '@/lib/query-client'
import { useAppStore } from '../store/appStore'
import { toast } from 'sonner'

// Context pour partager les données et l'état global
interface DataContextValue {
  // États de loading généraux
  isGlobalLoading: boolean
  isPrisonsLoading: boolean
  isFactionsLoading: boolean
  
  // Fonctions utilitaires pour les notifications
  showSuccess: (message: string) => void
  showError: (message: string) => void
  showWarning: (message: string) => void
  showInfo: (message: string) => void
  
  // Gestion des erreurs global
  handleGlobalError: (error: Error, context?: string) => void
  
  // État de connexion (pour les fonctionnalités futures)
  isOnline: boolean
}

const DataContext = createContext<DataContextValue | null>(null)

// Provider principal combinant React Query et Zustand
export function DataProvider({ children }: { children: ReactNode }) {
  const { 
    ui,
    setLoading,
    addNotification,
    removeNotification 
  } = useAppStore()
  
  // État de connexion réseau
  const isOnline = typeof navigator !== 'undefined' ? navigator.onLine : true

  // Fonctions utilitaires pour les notifications
  const showSuccess = (message: string) => {
    toast.success(message)
    addNotification({ type: 'success', message })
  }

  const showError = (message: string) => {
    toast.error(message)
    addNotification({ type: 'error', message })
  }

  const showWarning = (message: string) => {
    toast.warning(message)
    addNotification({ type: 'warning', message })
  }

  const showInfo = (message: string) => {
    toast.info(message)
    addNotification({ type: 'info', message })
  }

  // Gestion globale des erreurs
  const handleGlobalError = (error: Error, context?: string) => {
    console.error('Global error:', error, context ? `Context: ${context}` : '')
    
    const errorMessage = error.message || 'Une erreur inattendue s\'est produite'
    const contextMessage = context ? `${context}: ${errorMessage}` : errorMessage
    
    showError(contextMessage)
    
    // Pour les erreurs critiques, on peut ajouter des actions supplémentaires
    if (error.name === 'NetworkError' || error.message.includes('fetch')) {
      showWarning('Problème de connexion détecté')
    }
  }

  // Auto-suppression des notifications après 5 secondes
  useEffect(() => {
    const intervals: NodeJS.Timeout[] = []
    
    ui.notifications.forEach((notification) => {
      const timeElapsed = Date.now() - notification.timestamp
      const remainingTime = Math.max(0, 5000 - timeElapsed)
      
      if (remainingTime > 0) {
        const interval = setTimeout(() => {
          removeNotification(notification.id)
        }, remainingTime)
        
        intervals.push(interval)
      }
    })
    
    return () => {
      intervals.forEach(interval => clearTimeout(interval))
    }
  }, [ui.notifications, removeNotification])

  // Synchronisation du loading state avec les requêtes React Query
  useEffect(() => {
    const syncLoadingStates = () => {
      // Ici on pourrait écouter les changements d'état des requêtes
      // pour synchroniser automatiquement les loading states
    }
    
    syncLoadingStates()
  }, [setLoading])

  // Surveillance de l'état de connexion
  useEffect(() => {
    const handleOnline = () => {
      showInfo('Connexion rétablie')
    }
    
    const handleOffline = () => {
      showWarning('Connexion perdue - mode hors ligne')
    }
    
    if (typeof window !== 'undefined') {
      window.addEventListener('online', handleOnline)
      window.addEventListener('offline', handleOffline)
      
      return () => {
        window.removeEventListener('online', handleOnline)
        window.removeEventListener('offline', handleOffline)
      }
    }
  }, [])

  const contextValue: DataContextValue = {
    isGlobalLoading: ui.loading.global,
    isPrisonsLoading: ui.loading.prisons,
    isFactionsLoading: ui.loading.factions,
    showSuccess,
    showError,
    showWarning,
    showInfo,
    handleGlobalError,
    isOnline
  }

  return (
    <QueryClientProvider client={queryClient}>
      <DataContext.Provider value={contextValue}>
        {children}
        <ReactQueryDevtools 
          initialIsOpen={false} 
          buttonPosition="bottom-left"
        />
      </DataContext.Provider>
    </QueryClientProvider>
  )
}

// Hook pour utiliser le contexte
export function useDataContext() {
  const context = useContext(DataContext)
  
  if (!context) {
    throw new Error('useDataContext must be used within a DataProvider')
  }
  
  return context
}

// Hook combiné pour l'état global et les données
export function useAppData() {
  const dataContext = useDataContext()
  const appState = useAppStore()
  
  return {
    ...dataContext,
    ...appState,
  }
}

// Provider avec gestion d'erreurs pour Next.js
export function AppDataProvider({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <DataProvider>
        {children}
      </DataProvider>
    </div>
  )
}