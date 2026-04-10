# 🛠️ Ever Prisoners - Guide d'Implémentation Codex Vault

*Guide technique détaillé pour transformer le Codex Vault en interface pleinement opérationnelle*

**Date de création** : 26 septembre 2025  
**Statut** : 🟡 READY TO IMPLEMENT  

---

## 📋 Vue d'ensemble de l'Implémentation

### 🎯 **Objectif Principal**
Transformer le Codex Vault actuel (interface statique avec WYSIWYG) en **plateforme dynamique complète** permettant :
- ✅ Visualisation temps réel des données Ever Prisoners
- ✅ Création/modification interactive du contenu
- ✅ Gestion des relations entre entités
- ✅ Interface d'administration professionnelle

### 📊 **État Actuel vs État Cible**

| Composant | État Actuel | État Cible |
|-----------|-------------|------------|
| **Pages** | Statiques avec données mock | Dynamiques via API GraphQL |
| **Formulaires** | WYSIWYG fonctionnel mais sans sauvegarde | Création/modification avec persistance |
| **Données** | Hardcodées dans composants | Chargées depuis PostgreSQL |
| **Navigation** | Basique | Avec recherche globale et filtres |
| **Admin** | Créateurs isolés | Dashboard intégré |

---

## 🏗️ Phase 1 : Préparatifs et Infrastructure (Jour 1-2)

### 1.1 Enhanced React Query Configuration

**Fichier** : `src/lib/query-client.ts` (à créer)

```typescript
import { QueryClient } from '@tanstack/react-query'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes
      retry: (failureCount, error: any) => {
        if (error?.status === 404) return false
        return failureCount < 3
      },
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 1,
    },
  },
})

// Cache keys constants
export const QUERY_KEYS = {
  prisons: ['prisons'] as const,
  prison: (id: string) => ['prisons', id] as const,
  factions: ['factions'] as const,
  faction: (id: string) => ['factions', id] as const,
  characters: ['characters'] as const,
  character: (id: string) => ['characters', id] as const,
  artifacts: ['artifacts'] as const,
  artifact: (id: string) => ['artifacts', id] as const,
  globalStats: ['globalStats'] as const,
  search: (query: string) => ['search', query] as const,
}
```

### 1.2 Enhanced GraphQL Client

**Fichier** : `src/lib/graphql-client.ts` (à étendre)

```typescript
import { GraphQLClient } from 'graphql-request'

const endpoint = process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT || 'http://localhost:4000/graphql'

export const graphqlClient = new GraphQLClient(endpoint, {
  headers: {
    'Content-Type': 'application/json',
  },
})

// Query helpers
export const queryWithErrorHandling = async <T>(
  query: string,
  variables?: any
): Promise<T> => {
  try {
    return await graphqlClient.request<T>(query, variables)
  } catch (error: any) {
    console.error('GraphQL Error:', error)
    throw new Error(error.response?.errors?.[0]?.message || 'Une erreur est survenue')
  }
}

// Nouvelles requêtes pour l'implémentation

export const GET_GLOBAL_STATS = `
  query GetGlobalStats {
    globalStats {
      totalPrisons
      totalFactions
      totalCharacters
      totalVisionaries
      totalArtifacts
      lastUpdated
    }
  }
`

export const GET_FEATURED_PRISONS = `
  query GetFeaturedPrisons($limit: Int = 5) {
    prisons(limit: $limit, orderBy: priority_level_DESC) {
      id
      name
      codename
      priority_level
      development_status
      stats {
        faction_count
        character_count
        visionary_count
      }
    }
  }
`

export const GET_PRISONS_WITH_FILTERS = `
  query GetPrisonsWithFilters(
    $filters: PrisonFilters
    $pagination: PaginationInput
    $orderBy: PrisonOrderBy
  ) {
    prisons(filters: $filters, pagination: $pagination, orderBy: $orderBy) {
      data {
        id
        name
        codename
        core_law
        priority_level
        development_status
        population_estimate
        pillar_id
        pillar {
          id
          name
          color
        }
        stats {
          faction_count
          character_count
          visionary_count
          visionary_percentage
        }
        created_at
        updated_at
      }
      pagination {
        total
        page
        limit
        hasMore
      }
    }
  }
`

// Mutations
export const CREATE_PRISON_MUTATION = `
  mutation CreatePrison($input: PrisonInput!) {
    createPrison(input: $input) {
      id
      name
      codename
      core_law
      success
      message
    }
  }
`

export const UPDATE_PRISON_MUTATION = `
  mutation UpdatePrison($id: ID!, $input: PrisonUpdateInput!) {
    updatePrison(id: $id, input: $input) {
      id
      name
      codename
      success
      message
    }
  }
`

export const DELETE_PRISON_MUTATION = `
  mutation DeletePrison($id: ID!) {
    deletePrison(id: $id) {
      success
      message
    }
  }
`
```

### 1.3 Enhanced Data Hooks

**Fichier** : `src/hooks/useData.ts` (à étendre)

```typescript
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { 
  graphqlClient, 
  QUERY_KEYS,
  GET_GLOBAL_STATS,
  GET_FEATURED_PRISONS,
  GET_PRISONS_WITH_FILTERS,
  CREATE_PRISON_MUTATION,
  UPDATE_PRISON_MUTATION,
  DELETE_PRISON_MUTATION,
  queryWithErrorHandling 
} from '@/lib/graphql-client'
import { toast } from 'react-hot-toast'

// Hook pour les statistiques globales
export const useGlobalStats = () => {
  return useQuery({
    queryKey: QUERY_KEYS.globalStats,
    queryFn: () => queryWithErrorHandling(GET_GLOBAL_STATS),
    staleTime: 30 * 1000, // 30 secondes
  })
}

// Hook pour les prisons vedettes
export const useFeaturedPrisons = (limit = 5) => {
  return useQuery({
    queryKey: ['featuredPrisons', limit],
    queryFn: () => queryWithErrorHandling(GET_FEATURED_PRISONS, { limit }),
    staleTime: 2 * 60 * 1000, // 2 minutes
  })
}

// Hook pour les prisons avec filtres
export const usePrisonsWithFilters = (
  filters?: PrisonFilters,
  pagination?: PaginationInput,
  orderBy?: PrisonOrderBy
) => {
  return useQuery({
    queryKey: ['prisons', 'filtered', filters, pagination, orderBy],
    queryFn: () => queryWithErrorHandling(GET_PRISONS_WITH_FILTERS, {
      filters,
      pagination,
      orderBy
    }),
    keepPreviousData: true, // Pour la pagination smooth
  })
}

// Hooks de mutations
export const usePrisonMutations = () => {
  const queryClient = useQueryClient()

  const createPrison = useMutation({
    mutationFn: (input: PrisonInput) => 
      queryWithErrorHandling(CREATE_PRISON_MUTATION, { input }),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.prisons })
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.globalStats })
      toast.success('Prison créée avec succès!')
    },
    onError: (error: Error) => {
      toast.error(`Erreur: ${error.message}`)
    }
  })

  const updatePrison = useMutation({
    mutationFn: ({ id, input }: { id: string, input: PrisonUpdateInput }) =>
      queryWithErrorHandling(UPDATE_PRISON_MUTATION, { id, input }),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.prison(variables.id) })
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.prisons })
      toast.success('Prison mise à jour avec succès!')
    },
    onError: (error: Error) => {
      toast.error(`Erreur: ${error.message}`)
    }
  })

  const deletePrison = useMutation({
    mutationFn: (id: string) => 
      queryWithErrorHandling(DELETE_PRISON_MUTATION, { id }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.prisons })
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.globalStats })
      toast.success('Prison supprimée avec succès!')
    },
    onError: (error: Error) => {
      toast.error(`Erreur: ${error.message}`)
    }
  })

  return { createPrison, updatePrison, deletePrison }
}
```

### 1.4 Types TypeScript Enhanced

**Fichier** : `src/types/api.ts` (à créer)

```typescript
// Types pour les filtres et pagination
export interface PrisonFilters {
  pillar?: string
  priority_level?: number
  development_status?: string
  search?: string
  hasVisionaries?: boolean
}

export interface PaginationInput {
  page: number
  limit: number
}

export interface PaginationResult {
  total: number
  page: number
  limit: number
  hasMore: boolean
}

export enum PrisonOrderBy {
  NAME_ASC = 'name_ASC',
  NAME_DESC = 'name_DESC',
  PRIORITY_ASC = 'priority_level_ASC',
  PRIORITY_DESC = 'priority_level_DESC',
  CREATED_ASC = 'created_at_ASC',
  CREATED_DESC = 'created_at_DESC',
}

// Types pour les inputs de création/modification
export interface PrisonInput {
  name: string
  codename: string
  core_law: string
  derived_rules?: string[]
  hard_resources?: string[]
  soft_resources?: string[]
  local_currencies?: Record<string, any>
  geography?: string
  climate?: string
  population_estimate?: number
  priority_level: number
  development_status: string
  pillar_id: string
}

export interface PrisonUpdateInput extends Partial<PrisonInput> {}

// Types pour les réponses paginées
export interface PrisonsResponse {
  data: Prison[]
  pagination: PaginationResult
}

// Types pour les statistiques globales
export interface GlobalStats {
  totalPrisons: number
  totalFactions: number
  totalCharacters: number
  totalVisionaries: number
  totalArtifacts: number
  lastUpdated: string
}
```

---

## 🏠 Phase 2 : Page d'Accueil Dynamique (Jour 2-3)

### 2.1 Composant HomePage Refactorisé

**Fichier** : `src/app/page.tsx` (à refactoriser)

```typescript
import { Suspense } from 'react'
import { GlobalStatsDisplay } from '@/components/home/GlobalStatsDisplay'
import { FeaturedPrisons } from '@/components/home/FeaturedPrisons'
import { RecentActivity } from '@/components/home/RecentActivity'
import { QuickActions } from '@/components/home/QuickActions'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'

export default function HomePage() {
  return (
    <div className="space-y-8 p-6">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">
          Codex Vault - Ever Prisoners
        </h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Interface centrale de gestion de l'univers des 48 prisons-royaumes
        </p>
      </div>

      {/* Statistiques globales */}
      <Suspense fallback={<LoadingSpinner />}>
        <GlobalStatsDisplay />
      </Suspense>

      {/* Actions rapides */}
      <QuickActions />

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Prisons vedettes */}
        <Suspense fallback={<LoadingSpinner />}>
          <FeaturedPrisons />
        </Suspense>

        {/* Activité récente */}
        <Suspense fallback={<LoadingSpinner />}>
          <RecentActivity />
        </Suspense>
      </div>
    </div>
  )
}
```

### 2.2 Composant GlobalStatsDisplay

**Fichier** : `src/components/home/GlobalStatsDisplay.tsx` (à créer)

```typescript
'use client'

import { useGlobalStats } from '@/hooks/useData'
import { Card } from '@/components/ui/Card'
import { 
  BuildingOfficeIcon, 
  UserGroupIcon, 
  SparklesIcon, 
  CubeIcon 
} from '@heroicons/react/24/outline'
import { ErrorDisplay } from '@/components/ui/ErrorDisplay'

export const GlobalStatsDisplay = () => {
  const { data: stats, isLoading, error } = useGlobalStats()

  if (isLoading) {
    return <GlobalStatsLoading />
  }

  if (error) {
    return <ErrorDisplay error={error} />
  }

  const statItems = [
    {
      label: 'Prisons-Royaumes',
      value: stats?.globalStats?.totalPrisons || 0,
      icon: BuildingOfficeIcon,
      color: 'text-blue-400',
    },
    {
      label: 'Factions Actives',
      value: stats?.globalStats?.totalFactions || 0,
      icon: UserGroupIcon,
      color: 'text-green-400',
    },
    {
      label: 'Visionnaires',
      value: stats?.globalStats?.totalVisionaries || 0,
      icon: SparklesIcon,
      color: 'text-purple-400',
    },
    {
      label: 'Artefacts',
      value: stats?.globalStats?.totalArtifacts || 0,
      icon: CubeIcon,
      color: 'text-orange-400',
    },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {statItems.map((item) => (
        <Card key={item.label} className="p-6 text-center">
          <item.icon className={`h-8 w-8 mx-auto mb-4 ${item.color}`} />
          <div className="text-3xl font-bold mb-2">{item.value}</div>
          <div className="text-sm text-gray-400">{item.label}</div>
        </Card>
      ))}
    </div>
  )
}

const GlobalStatsLoading = () => (
  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
    {[...Array(4)].map((_, i) => (
      <Card key={i} className="p-6 animate-pulse">
        <div className="h-8 w-8 bg-gray-700 rounded mx-auto mb-4" />
        <div className="h-8 bg-gray-700 rounded mb-2" />
        <div className="h-4 bg-gray-700 rounded" />
      </Card>
    ))}
  </div>
)
```

### 2.3 Composant FeaturedPrisons

**Fichier** : `src/components/home/FeaturedPrisons.tsx` (à créer)

```typescript
'use client'

import { useFeaturedPrisons } from '@/hooks/useData'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { ErrorDisplay } from '@/components/ui/ErrorDisplay'
import Link from 'next/link'

export const FeaturedPrisons = () => {
  const { data, isLoading, error } = useFeaturedPrisons(5)

  if (isLoading) {
    return <FeaturedPrisonsLoading />
  }

  if (error) {
    return <ErrorDisplay error={error} />
  }

  const prisons = data?.prisons || []

  return (
    <Card className="p-6">
      <h3 className="text-xl font-bold mb-4">Prisons Prioritaires</h3>
      <div className="space-y-4">
        {prisons.map((prison: any) => (
          <Link 
            key={prison.id} 
            href={`/prisons/${prison.id}`}
            className="block hover:bg-gray-800/50 p-3 rounded-lg transition-colors"
          >
            <div className="flex justify-between items-start mb-2">
              <div>
                <h4 className="font-semibold">{prison.name}</h4>
                <p className="text-sm text-gray-400">{prison.codename}</p>
              </div>
              <Badge variant="priority" level={prison.priority_level}>
                Priorité {prison.priority_level}
              </Badge>
            </div>
            <div className="flex gap-4 text-sm text-gray-400">
              <span>{prison.stats?.faction_count || 0} factions</span>
              <span>{prison.stats?.character_count || 0} personnages</span>
              <span>{prison.stats?.visionary_count || 0} visionnaires</span>
            </div>
          </Link>
        ))}
      </div>
      <Link 
        href="/prisons" 
        className="block text-center mt-4 text-blue-400 hover:text-blue-300"
      >
        Voir toutes les prisons →
      </Link>
    </Card>
  )
}

const FeaturedPrisonsLoading = () => (
  <Card className="p-6">
    <div className="h-6 bg-gray-700 rounded mb-4 w-40" />
    <div className="space-y-4">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="animate-pulse">
          <div className="h-4 bg-gray-700 rounded mb-2" />
          <div className="h-3 bg-gray-700 rounded w-2/3 mb-2" />
          <div className="flex gap-4">
            <div className="h-3 bg-gray-700 rounded w-16" />
            <div className="h-3 bg-gray-700 rounded w-20" />
            <div className="h-3 bg-gray-700 rounded w-18" />
          </div>
        </div>
      ))}
    </div>
  </Card>
)
```

---

## 🏰 Phase 3 : Pages de Consultation Dynamiques (Jour 3-5)

### 3.1 Page Liste des Prisons

**Fichier** : `src/app/prisons/page.tsx` (à refactoriser)

```typescript
'use client'

import { useState, useCallback } from 'react'
import { usePrisonsWithFilters } from '@/hooks/useData'
import { PrisonsList } from '@/components/prisons/PrisonsList'
import { PrisonFilters } from '@/components/prisons/PrisonFilters'
import { PaginationControls } from '@/components/ui/PaginationControls'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { ErrorDisplay } from '@/components/ui/ErrorDisplay'
import type { PrisonFilters as Filters, PaginationInput, PrisonOrderBy } from '@/types/api'

export default function PrisonsPage() {
  const [filters, setFilters] = useState<Filters>({})
  const [pagination, setPagination] = useState<PaginationInput>({
    page: 1,
    limit: 12
  })
  const [orderBy, setOrderBy] = useState<PrisonOrderBy>(PrisonOrderBy.PRIORITY_DESC)

  const { data, isLoading, error } = usePrisonsWithFilters(filters, pagination, orderBy)

  const handleFilterChange = useCallback((newFilters: Filters) => {
    setFilters(newFilters)
    setPagination(prev => ({ ...prev, page: 1 })) // Reset to first page
  }, [])

  const handlePageChange = useCallback((page: number) => {
    setPagination(prev => ({ ...prev, page }))
  }, [])

  return (
    <div className="space-y-6 p-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Registre des Prisons-Royaumes</h1>
        <div className="text-sm text-gray-400">
          {data?.prisons?.pagination?.total || 0} prisons au total
        </div>
      </div>

      <PrisonFilters 
        filters={filters}
        orderBy={orderBy}
        onFiltersChange={handleFilterChange}
        onOrderByChange={setOrderBy}
      />

      {isLoading && <LoadingSpinner />}
      
      {error && <ErrorDisplay error={error} />}

      {data && (
        <>
          <PrisonsList prisons={data.prisons.data} />
          
          <PaginationControls
            pagination={data.prisons.pagination}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </div>
  )
}
```

### 3.2 Composant PrisonFilters

**Fichier** : `src/components/prisons/PrisonFilters.tsx` (à créer)

```typescript
'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/Card'
import { SearchInput } from '@/components/ui/SearchInput'
import { Select } from '@/components/ui/Select'
import { Button } from '@/components/ui/Button'
import { FunnelIcon, XMarkIcon } from '@heroicons/react/24/outline'
import type { PrisonFilters as Filters, PrisonOrderBy } from '@/types/api'

interface PrisonFiltersProps {
  filters: Filters
  orderBy: PrisonOrderBy
  onFiltersChange: (filters: Filters) => void
  onOrderByChange: (orderBy: PrisonOrderBy) => void
}

export const PrisonFilters = ({
  filters,
  orderBy,
  onFiltersChange,
  onOrderByChange
}: PrisonFiltersProps) => {
  const [isExpanded, setIsExpanded] = useState(false)
  const [localFilters, setLocalFilters] = useState<Filters>(filters)

  const handleApplyFilters = () => {
    onFiltersChange(localFilters)
    setIsExpanded(false)
  }

  const handleClearFilters = () => {
    const emptyFilters = {}
    setLocalFilters(emptyFilters)
    onFiltersChange(emptyFilters)
  }

  const hasActiveFilters = Object.keys(filters).length > 0

  return (
    <Card className="p-4">
      <div className="flex gap-4 items-center">
        <SearchInput
          placeholder="Rechercher par nom, code ou loi..."
          value={localFilters.search || ''}
          onChange={(search) => setLocalFilters(prev => ({ ...prev, search }))}
          onSubmit={() => onFiltersChange(localFilters)}
          className="flex-1"
        />

        <Select
          value={orderBy}
          onChange={onOrderByChange}
          options={[
            { value: PrisonOrderBy.PRIORITY_DESC, label: 'Priorité (haute)' },
            { value: PrisonOrderBy.PRIORITY_ASC, label: 'Priorité (basse)' },
            { value: PrisonOrderBy.NAME_ASC, label: 'Nom (A-Z)' },
            { value: PrisonOrderBy.NAME_DESC, label: 'Nom (Z-A)' },
            { value: PrisonOrderBy.CREATED_DESC, label: 'Plus récent' },
          ]}
        />

        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-2"
        >
          <FunnelIcon className="h-4 w-4" />
          Filtres
          {hasActiveFilters && (
            <span className="bg-blue-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
              {Object.keys(filters).length}
            </span>
          )}
        </Button>
      </div>

      {isExpanded && (
        <div className="mt-4 pt-4 border-t border-gray-700">
          <div className="grid md:grid-cols-3 gap-4 mb-4">
            <Select
              label="Pilier"
              value={localFilters.pillar || ''}
              onChange={(pillar) => setLocalFilters(prev => ({ ...prev, pillar }))}
              options={[
                { value: '', label: 'Tous les piliers' },
                { value: 'law', label: 'Loi' },
                { value: 'power', label: 'Pouvoir' },
                { value: 'knowledge', label: 'Connaissance' },
                // ... autres piliers
              ]}
            />

            <Select
              label="Niveau de priorité"
              value={localFilters.priority_level?.toString() || ''}
              onChange={(level) => setLocalFilters(prev => ({ 
                ...prev, 
                priority_level: level ? parseInt(level) : undefined 
              }))}
              options={[
                { value: '', label: 'Toutes priorités' },
                { value: '1', label: 'Priorité 1' },
                { value: '2', label: 'Priorité 2' },
                { value: '3', label: 'Priorité 3' },
                { value: '4', label: 'Priorité 4' },
                { value: '5', label: 'Priorité 5' },
              ]}
            />

            <Select
              label="Statut de développement"
              value={localFilters.development_status || ''}
              onChange={(status) => setLocalFilters(prev => ({ ...prev, development_status: status }))}
              options={[
                { value: '', label: 'Tous statuts' },
                { value: 'concept', label: 'Concept' },
                { value: 'development', label: 'En développement' },
                { value: 'complete', label: 'Complet' },
                { value: 'published', label: 'Publié' },
              ]}
            />
          </div>

          <div className="flex justify-between">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClearFilters}
              className="text-gray-400"
            >
              <XMarkIcon className="h-4 w-4 mr-2" />
              Effacer les filtres
            </Button>
            
            <Button
              size="sm"
              onClick={handleApplyFilters}
            >
              Appliquer les filtres
            </Button>
          </div>
        </div>
      )}
    </Card>
  )
}
```

### 3.3 Composant PrisonsList Enhanced

**Fichier** : `src/components/prisons/PrisonsList.tsx` (à créer)

```typescript
'use client'

import { Prison } from '@/hooks/useData'
import { PrisonCard } from '@/components/prisons/PrisonCard'
import { EmptyState } from '@/components/ui/EmptyState'

interface PrisonsListProps {
  prisons: Prison[]
}

export const PrisonsList = ({ prisons }: PrisonsListProps) => {
  if (prisons.length === 0) {
    return (
      <EmptyState
        title="Aucune prison trouvée"
        description="Aucune prison ne correspond aux critères de recherche."
        action={{
          label: "Effacer les filtres",
          href: "/prisons"
        }}
      />
    )
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {prisons.map((prison) => (
        <PrisonCard
          key={prison.id}
          prison={prison}
          showActions
        />
      ))}
    </div>
  )
}
```

---

## ⚙️ Phase 4 : Interface d'Administration (Jour 5-7)

### 4.1 Enhanced PrisonCreator avec Sauvegarde

**Fichier** : `src/components/admin/PrisonCreator.tsx` (à refactoriser)

```typescript
'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { usePrisonMutations } from '@/hooks/useData'
import { WYSIWYGEditor } from './WYSIWYGEditor'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Badge } from '@/components/ui/Badge'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { prisonSchema, type PrisonFormData } from '@/lib/validation/prison-schema'

interface PrisonCreatorProps {
  initialData?: Partial<PrisonFormData>
  mode?: 'create' | 'edit'
  prisonId?: string
}

export const PrisonCreator = ({ 
  initialData, 
  mode = 'create',
  prisonId 
}: PrisonCreatorProps) => {
  const router = useRouter()
  const { createPrison, updatePrison } = usePrisonMutations()
  const [previewMode, setPreviewMode] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    watch,
    setValue,
    control
  } = useForm<PrisonFormData>({
    resolver: zodResolver(prisonSchema),
    defaultValues: initialData || {
      priority_level: 3,
      development_status: 'concept'
    }
  })

  const watchedValues = watch()
  const isLoading = createPrison.isLoading || updatePrison.isLoading

  const onSubmit = async (data: PrisonFormData) => {
    try {
      if (mode === 'edit' && prisonId) {
        await updatePrison.mutateAsync({ id: prisonId, input: data })
        router.push(`/prisons/${prisonId}`)
      } else {
        const result = await createPrison.mutateAsync(data)
        router.push(`/prisons/${result.createPrison.id}`)
      }
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error)
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">
          {mode === 'edit' ? 'Modifier la Prison' : 'Nouvelle Prison-Royaume'}
        </h1>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => setPreviewMode(!previewMode)}
          >
            {previewMode ? 'Édition' : 'Aperçu'}
          </Button>
          <Button
            variant="outline"
            onClick={() => router.back()}
          >
            Annuler
          </Button>
        </div>
      </div>

      {previewMode ? (
        <PrisonPreview data={watchedValues} />
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Informations de base */}
          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-4">Informations de Base</h3>
            
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <Input
                label="Nom de la Prison *"
                placeholder="La Prison du Temps Éternel"
                error={errors.name?.message}
                {...register('name')}
              />
              
              <Input
                label="Nom de Code *"
                placeholder="TEMPS-01"
                error={errors.codename?.message}
                {...register('codename')}
              />
            </div>

            <div className="grid md:grid-cols-3 gap-4 mb-4">
              <Select
                label="Pilier *"
                options={[
                  { value: 'time', label: 'Temps' },
                  { value: 'space', label: 'Espace' },
                  { value: 'law', label: 'Loi' },
                  // ... autres piliers
                ]}
                error={errors.pillar_id?.message}
                {...register('pillar_id')}
              />

              <Select
                label="Niveau de Priorité *"
                options={[
                  { value: '1', label: 'Priorité 1 (Maximale)' },
                  { value: '2', label: 'Priorité 2 (Haute)' },
                  { value: '3', label: 'Priorité 3 (Moyenne)' },
                  { value: '4', label: 'Priorité 4 (Basse)' },
                  { value: '5', label: 'Priorité 5 (Minimale)' },
                ]}
                {...register('priority_level', { valueAsNumber: true })}
              />

              <Select
                label="Statut de Développement *"
                options={[
                  { value: 'concept', label: 'Concept' },
                  { value: 'development', label: 'En développement' },
                  { value: 'complete', label: 'Complet' },
                  { value: 'published', label: 'Publié' },
                ]}
                {...register('development_status')}
              />
            </div>
          </Card>

          {/* Loi Centrale et Règles */}
          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-4">Système Légal</h3>
            
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">
                Loi Centrale *
              </label>
              <WYSIWYGEditor
                content={watchedValues.core_law || ''}
                onChange={(content) => setValue('core_law', content)}
                placeholder="La loi fondamentale qui gouverne cette prison..."
              />
              {errors.core_law && (
                <p className="text-red-400 text-sm mt-2">{errors.core_law.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Règles Dérivées
              </label>
              <WYSIWYGEditor
                content={watchedValues.derived_rules?.join('\n\n') || ''}
                onChange={(content) => setValue('derived_rules', content.split('\n\n').filter(Boolean))}
                placeholder="Les règles qui découlent de la loi centrale..."
              />
            </div>
          </Card>

          {/* Environnement et Ressources */}
          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-4">Environnement</h3>
            
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Géographie
                </label>
                <WYSIWYGEditor
                  content={watchedValues.geography || ''}
                  onChange={(content) => setValue('geography', content)}
                  placeholder="Description du territoire, du relief, des caractéristiques géographiques..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Climat
                </label>
                <WYSIWYGEditor
                  content={watchedValues.climate || ''}
                  onChange={(content) => setValue('climate', content)}
                  placeholder="Conditions climatiques, phénomènes météorologiques..."
                />
              </div>
            </div>

            <Input
              label="Estimation de Population"
              type="number"
              placeholder="50000"
              {...register('population_estimate', { valueAsNumber: true })}
            />
          </Card>

          {/* Actions */}
          <div className="flex justify-end gap-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.back()}
              disabled={isLoading}
            >
              Annuler
            </Button>
            
            <Button
              type="submit"
              disabled={!isValid || isLoading}
              className="min-w-[120px]"
            >
              {isLoading ? (
                <LoadingSpinner size="sm" />
              ) : (
                mode === 'edit' ? 'Mettre à jour' : 'Créer la Prison'
              )}
            </Button>
          </div>
        </form>
      )}
    </div>
  )
}
```

### 4.2 Schema de Validation

**Fichier** : `src/lib/validation/prison-schema.ts` (à créer)

```typescript
import { z } from 'zod'

export const prisonSchema = z.object({
  name: z.string().min(3, 'Le nom doit contenir au moins 3 caractères'),
  codename: z.string().min(2, 'Le nom de code est requis'),
  core_law: z.string().min(10, 'La loi centrale doit être plus détaillée'),
  derived_rules: z.array(z.string()).optional(),
  hard_resources: z.array(z.string()).optional(),
  soft_resources: z.array(z.string()).optional(),
  local_currencies: z.record(z.any()).optional(),
  geography: z.string().optional(),
  climate: z.string().optional(),
  population_estimate: z.number().positive().optional(),
  priority_level: z.number().min(1).max(5),
  development_status: z.enum(['concept', 'development', 'complete', 'published']),
  pillar_id: z.string().min(1, 'Le pilier est requis'),
})

export type PrisonFormData = z.infer<typeof prisonSchema>
```

---

## 🔍 Phase 5 : Système de Recherche et Filtres (Jour 7-8)

### 5.1 Composant GlobalSearchBar

**Fichier** : `src/components/search/GlobalSearchBar.tsx` (à créer)

```typescript
'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline'
import { useGlobalSearch } from '@/hooks/useGlobalSearch'
import { SearchSuggestions } from './SearchSuggestions'
import { useDebounce } from '@/hooks/useDebounce'

export const GlobalSearchBar = () => {
  const [query, setQuery] = useState('')
  const [isFocused, setIsFocused] = useState(false)
  const debouncedQuery = useDebounce(query, 300)
  const inputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

  const { data: suggestions, isLoading } = useGlobalSearch(debouncedQuery, {
    enabled: debouncedQuery.length >= 2
  })

  // Raccourci clavier pour focus
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault()
        inputRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`)
      setIsFocused(false)
    }
  }

  const showSuggestions = isFocused && debouncedQuery.length >= 2

  return (
    <div className="relative">
      <form onSubmit={handleSubmit} className="relative">
        <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
        
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)}
          placeholder="Rechercher... (Ctrl+K)"
          className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        
        {isLoading && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
            <div className="animate-spin h-4 w-4 border-2 border-blue-500 border-t-transparent rounded-full" />
          </div>
        )}
      </form>

      {showSuggestions && suggestions && (
        <SearchSuggestions 
          suggestions={suggestions}
          onSelect={(item) => {
            router.push(item.url)
            setQuery('')
            setIsFocused(false)
          }}
        />
      )}
    </div>
  )
}
```

### 5.2 Hook useGlobalSearch

**Fichier** : `src/hooks/useGlobalSearch.ts` (à créer)

```typescript
import { useQuery } from '@tanstack/react-query'
import { queryWithErrorHandling, QUERY_KEYS } from '@/lib/graphql-client'

const GLOBAL_SEARCH_QUERY = `
  query GlobalSearch($query: String!, $limit: Int = 10) {
    search(query: $query, limit: $limit) {
      prisons {
        id
        name
        codename
        core_law
      }
      factions {
        id
        name
        category
        description
      }
      characters {
        id
        name
        title
        backstory
      }
      artifacts {
        id
        name
        description
        power_description
      }
    }
  }
`

export interface SearchResult {
  id: string
  name: string
  type: 'prison' | 'faction' | 'character' | 'artifact'
  description?: string
  url: string
}

export const useGlobalSearch = (query: string, options?: { enabled?: boolean }) => {
  return useQuery({
    queryKey: QUERY_KEYS.search(query),
    queryFn: () => queryWithErrorHandling(GLOBAL_SEARCH_QUERY, { query }),
    enabled: (options?.enabled ?? true) && query.length >= 2,
    staleTime: 30 * 1000, // 30 seconds
    select: (data) => {
      const results: SearchResult[] = []
      
      // Transform prisons
      data.search.prisons?.forEach((prison: any) => {
        results.push({
          id: prison.id,
          name: prison.name,
          type: 'prison',
          description: prison.codename,
          url: `/prisons/${prison.id}`
        })
      })
      
      // Transform factions
      data.search.factions?.forEach((faction: any) => {
        results.push({
          id: faction.id,
          name: faction.name,
          type: 'faction',
          description: faction.category,
          url: `/factions/${faction.id}`
        })
      })
      
      // Transform characters
      data.search.characters?.forEach((character: any) => {
        results.push({
          id: character.id,
          name: character.name,
          type: 'character',
          description: character.title,
          url: `/characters/${character.id}`
        })
      })
      
      // Transform artifacts
      data.search.artifacts?.forEach((artifact: any) => {
        results.push({
          id: artifact.id,
          name: artifact.name,
          type: 'artifact',
          description: artifact.description,
          url: `/artifacts/${artifact.id}`
        })
      })
      
      return results
    }
  })
}

// Hook useDebounce
export const useDebounce = <T>(value: T, delay: number): T => {
  const [debouncedValue, setDebouncedValue] = useState<T>(value)

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => {
      clearTimeout(handler)
    }
  }, [value, delay])

  return debouncedValue
}
```

---

## 🎨 Phase 6 : Composants UI Avancés

### 6.1 Composants UI de Base

**Fichier** : `src/components/ui/Card.tsx`

```typescript
import { cn } from '@/lib/utils'

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
}

export const Card = ({ children, className, ...props }: CardProps) => {
  return (
    <div
      className={cn(
        "bg-gray-900 border border-gray-700 rounded-lg shadow-lg",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
```

**Fichier** : `src/components/ui/Button.tsx`

```typescript
import { cn } from '@/lib/utils'
import { ButtonHTMLAttributes, forwardRef } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost' | 'destructive'
  size?: 'sm' | 'md' | 'lg'
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'md', ...props }, ref) => {
    return (
      <button
        className={cn(
          // Base styles
          "inline-flex items-center justify-center rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:pointer-events-none disabled:opacity-50",
          
          // Variants
          {
            'bg-blue-600 text-white hover:bg-blue-700': variant === 'default',
            'border border-gray-600 bg-transparent hover:bg-gray-800': variant === 'outline',
            'hover:bg-gray-800 hover:text-gray-100': variant === 'ghost',
            'bg-red-600 text-white hover:bg-red-700': variant === 'destructive',
          },
          
          // Sizes
          {
            'h-8 px-3 text-sm': size === 'sm',
            'h-10 px-4': size === 'md',
            'h-12 px-6 text-lg': size === 'lg',
          },
          
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)

Button.displayName = 'Button'
```

**Fichier** : `src/components/ui/Input.tsx`

```typescript
import { cn } from '@/lib/utils'
import { InputHTMLAttributes, forwardRef } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, ...props }, ref) => {
    return (
      <div className="space-y-2">
        {label && (
          <label className="block text-sm font-medium text-gray-200">
            {label}
          </label>
        )}
        
        <input
          className={cn(
            "flex w-full rounded-lg border border-gray-600 bg-gray-800 px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:cursor-not-allowed disabled:opacity-50",
            error && "border-red-500 focus:ring-red-500",
            className
          )}
          ref={ref}
          {...props}
        />
        
        {error && (
          <p className="text-sm text-red-400">{error}</p>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'
```

### 6.2 Composants de Layout

**Fichier** : `src/components/ui/LoadingSpinner.tsx`

```typescript
import { cn } from '@/lib/utils'

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export const LoadingSpinner = ({ size = 'md', className }: LoadingSpinnerProps) => {
  return (
    <div
      className={cn(
        "animate-spin rounded-full border-2 border-gray-300 border-t-blue-600",
        {
          'h-4 w-4': size === 'sm',
          'h-8 w-8': size === 'md',
          'h-12 w-12': size === 'lg',
        },
        className
      )}
    />
  )
}
```

**Fichier** : `src/components/ui/ErrorDisplay.tsx`

```typescript
import { ExclamationTriangleIcon } from '@heroicons/react/24/outline'
import { Button } from './Button'

interface ErrorDisplayProps {
  error: Error | any
  onRetry?: () => void
  title?: string
}

export const ErrorDisplay = ({ 
  error, 
  onRetry, 
  title = "Une erreur est survenue" 
}: ErrorDisplayProps) => {
  const errorMessage = error?.message || 'Erreur inconnue'

  return (
    <div className="flex flex-col items-center justify-center p-8 text-center">
      <ExclamationTriangleIcon className="h-12 w-12 text-red-400 mb-4" />
      <h3 className="text-lg font-semibold text-gray-200 mb-2">{title}</h3>
      <p className="text-gray-400 mb-4">{errorMessage}</p>
      {onRetry && (
        <Button onClick={onRetry} variant="outline">
          Réessayer
        </Button>
      )}
    </div>
  )
}
```

---

## 📝 Checklist d'Implémentation

### Phase 1 - Infrastructure ✅
- [ ] Configuration React Query avancée
- [ ] Types TypeScript complets
- [ ] Hooks de données avec mutations
- [ ] Gestion d'erreurs centralisée

### Phase 2 - Page d'Accueil ✅
- [ ] Statistiques globales dynamiques
- [ ] Prisons vedettes
- [ ] Activité récente
- [ ] Actions rapides

### Phase 3 - Pages de Consultation ✅
- [ ] Liste des prisons avec filtres
- [ ] Page détail prison
- [ ] Pagination et recherche
- [ ] Interface responsive

### Phase 4 - Administration ✅
- [ ] Créateurs avec sauvegarde réelle
- [ ] Validation des formulaires
- [ ] Gestion des relations
- [ ] Notifications utilisateur

### Phase 5 - Recherche ✅
- [ ] Barre de recherche globale
- [ ] Auto-complétion
- [ ] Filtres avancés
- [ ] Résultats multi-entités

### Phase 6 - UI/UX ✅
- [ ] Composants UI cohérents
- [ ] Loading states
- [ ] Error boundaries
- [ ] Animations fluides

---

## 🎯 Commandes de Démarrage

```bash
# 1. Installer les dépendances additionnelles
cd codex-vault
npm install @hookform/resolvers zod react-hook-form

# 2. Démarrer le serveur API
cd ../api
npm run dev

# 3. Démarrer le Codex Vault
cd ../codex-vault
npm run dev

# 4. Tests de validation
cd ..
./scripts/validate-setup.sh --skip-build
```

---

**🚀 Le Codex Vault sera transformé en plateforme opérationnelle complète !**

*Guide d'implémentation créé le 26 septembre 2025*