import { QueryClient } from '@tanstack/react-query'
import { toast } from 'react-hot-toast'

// Configuration avancée React Query avec stratégies de cache
export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 5 * 60 * 1000, // 5 minutes
            gcTime: 10 * 60 * 1000, // 10 minutes (remplace cacheTime)
            retry: (failureCount, error: unknown) => {
                const err = error as { status?: number }
                if (err?.status === 404) return false
                if (err?.status && err.status >= 400 && err.status < 500) return false
                return failureCount < 3
            },
            refetchOnWindowFocus: false,
            refetchOnMount: true,
            refetchOnReconnect: 'always',
        },
        mutations: {
            retry: 1,
            onError: (error: unknown) => {
                const err = error as { message?: string }
                toast.error(err?.message || 'Une erreur est survenue')
            },
        },
    },
})

// Stratégies de cache par type de données
export const CACHE_STRATEGIES = {
    // Données statiques - cache long
    prisons: {
        staleTime: 10 * 60 * 1000, // 10 minutes
        gcTime: 30 * 60 * 1000,    // 30 minutes
    },
    factions: {
        staleTime: 10 * 60 * 1000,
        gcTime: 30 * 60 * 1000,
    },
    artifacts: {
        staleTime: 15 * 60 * 1000, // 15 minutes (plus stable)
        gcTime: 60 * 60 * 1000,    // 1 heure
    },

    // Données dynamiques - cache court
    globalStats: {
        staleTime: 2 * 60 * 1000,  // 2 minutes
        gcTime: 5 * 60 * 1000,     // 5 minutes
    },
    search: {
        staleTime: 1 * 60 * 1000,  // 1 minute
        gcTime: 5 * 60 * 1000,     // 5 minutes
    },

    // Données personnalisées - pas de cache
    userPreferences: {
        staleTime: 0,              // Toujours fresh
        gcTime: 0,                 // Pas de cache
    },
}

// Cache keys constants avec patterns
export const QUERY_KEYS = {
    // Entités principales
    prisons: ['prisons'] as const,
    prison: (id: string) => ['prisons', id] as const,
    prisonsWithFilters: (filters: Record<string, unknown>) => ['prisons', 'filtered', filters] as const,

    factions: ['factions'] as const,
    faction: (id: string) => ['factions', id] as const,
    factionsWithFilters: (filters: Record<string, unknown>) => ['factions', 'filtered', filters] as const,

    characters: ['characters'] as const,
    character: (id: string) => ['characters', id] as const,

    artifacts: ['artifacts'] as const,
    artifact: (id: string) => ['artifacts', id] as const,

    // Données globales
    globalStats: ['globalStats'] as const,
    featuredPrisons: (limit: number) => ['featuredPrisons', limit] as const,

    // Recherche
    search: (query: string, filters?: Record<string, unknown>) => ['search', query, filters] as const,
    searchSuggestions: (query: string) => ['searchSuggestions', query] as const,

    // Relations
    prisonFactions: (prisonId: string) => ['prisons', prisonId, 'factions'] as const,
    prisonCharacters: (prisonId: string) => ['prisons', prisonId, 'characters'] as const,
    prisonArtifacts: (prisonId: string) => ['prisons', prisonId, 'artifacts'] as const,

    factionInfluences: (factionId: string) => ['factions', factionId, 'influences'] as const,

    // Analytics
    prisonMetrics: (prisonId: string) => ['analytics', 'prison', prisonId] as const,
    globalMetrics: ['analytics', 'global'] as const,
}

// Fonctions d'invalidation intelligente
export const invalidateQueries = {
    // Invalide toutes les requêtes liées aux prisons
    prisons: () => {
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.prisons })
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.globalStats })
        queryClient.invalidateQueries({ queryKey: ['featuredPrisons'] })
    },

    // Invalide une prison spécifique et ses relations
    prison: (id: string) => {
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.prison(id) })
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.prisonFactions(id) })
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.prisonCharacters(id) })
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.prisonArtifacts(id) })
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.globalStats })
    },

    // Invalide toutes les requêtes liées aux factions
    factions: () => {
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.factions })
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.globalStats })
    },

    // Invalide une faction spécifique
    faction: (id: string) => {
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.faction(id) })
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.factionInfluences(id) })
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.globalStats })
    },

    // Invalide tout (pour les grosses modifications)
    all: () => {
        queryClient.invalidateQueries()
    },

    // Invalide seulement les stats globales
    globalStats: () => {
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.globalStats })
        queryClient.invalidateQueries({ queryKey: ['featuredPrisons'] })
    }
}

// Fonctions de prefetch
export const prefetchQueries = {
    // Prefetch les données liées à une prison
    prisonRelations: (prisonId: string) => {
        queryClient.prefetchQuery({
            queryKey: QUERY_KEYS.prisonFactions(prisonId),
            staleTime: CACHE_STRATEGIES.prisons.staleTime,
        })
        queryClient.prefetchQuery({
            queryKey: QUERY_KEYS.prisonCharacters(prisonId),
            staleTime: CACHE_STRATEGIES.prisons.staleTime,
        })
    },

    // Prefetch données pour le dashboard admin
    adminDashboard: () => {
        queryClient.prefetchQuery({
            queryKey: QUERY_KEYS.globalStats,
            staleTime: CACHE_STRATEGIES.globalStats.staleTime,
        })
        queryClient.prefetchQuery({
            queryKey: QUERY_KEYS.featuredPrisons(5),
            staleTime: CACHE_STRATEGIES.prisons.staleTime,
        })
    }
}