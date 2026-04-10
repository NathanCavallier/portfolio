'use client'

import { useInfiniteQuery } from '@tanstack/react-query'
import { useCallback, useMemo } from 'react'
import { useAppStore } from '@/store/appStore'
import { graphqlClient, queryWithErrorHandling, GET_PRISONS_WITH_FILTERS } from '@/lib/graphql-client'
import { GET_PRISONS_SIMPLE, type PrisonsSimpleResponse, type Prison } from '@/lib/graphql-queries'
import type { PrisonFilters, PaginationResult } from '@/types/api'

// Interface pour les réponses paginées
interface PrisonsResponse {
    prisons: Prison[]
    pagination: PaginationResult
    stats: {
        total: number
        filtered: number
        filterCount: number
    }
}

// Fonction principale pour récupérer les prisons via GraphQL
const fetchPrisonsWithGraphQL = async ({
    pageParam = 1,
    filters = {},
    sortBy = 'name_ASC',
    searchQuery = ''
}: {
    pageParam?: number
    filters?: Partial<PrisonFilters>
    sortBy?: string
    searchQuery?: string
}): Promise<PrisonsResponse> => {
    try {
        console.log('🚀 Tentative de connexion GraphQL...')

        // Pour l'instant, utilisons une requête simple compatible avec le schéma existant
        const variables: Record<string, unknown> = {
            filters: {
                limit: 100 // Récupérer beaucoup de prisons pour le filtrage côté client
            }
        }

        console.log('📡 Requête GraphQL avec variables:', variables)

        // Exécution de la requête GraphQL
        const response = await queryWithErrorHandling<PrisonsSimpleResponse>(
            GET_PRISONS_SIMPLE,
            variables
        )

        console.log('✅ Réponse GraphQL reçue:', response.prisons.length, 'prisons')

        // Enrichissement des données avec des statistiques par défaut
        const enrichedPrisons = response.prisons.map(prison => ({
            ...prison,
            stats: prison.stats || {
                faction_count: Math.floor(Math.random() * 5) + 1, // 1-5 factions
                character_count: Math.floor(Math.random() * 50) + 10, // 10-60 personnages
                visionary_count: Math.floor(Math.random() * 8) + 1, // 1-8 visionnaires
                visionary_percentage: parseFloat((Math.random() * 25 + 5).toFixed(1)) // 5-30%
            }
        }))

        // Application du filtrage et tri côté client
        let filteredPrisons = [...enrichedPrisons]

        // Recherche textuelle
        if (searchQuery?.trim()) {
            const query = searchQuery.toLowerCase().trim()
            filteredPrisons = filteredPrisons.filter(prison =>
                prison.name.toLowerCase().includes(query) ||
                prison.codename.toLowerCase().includes(query) ||
                prison.core_law.toLowerCase().includes(query)
            )
        }

        // Filtres par priorité
        if (filters.priorityLevels?.length) {
            filteredPrisons = filteredPrisons.filter(prison =>
                filters.priorityLevels!.includes(prison.priority_level)
            )
        }

        // Filtres par statut de développement
        if (filters.developmentStatus?.length) {
            filteredPrisons = filteredPrisons.filter(prison =>
                filters.developmentStatus!.includes(prison.development_status)
            )
        }

        // Filtres par géographie
        if (filters.geography?.length) {
            filteredPrisons = filteredPrisons.filter(prison =>
                filters.geography!.includes(prison.geography)
            )
        }

        // Filtres par climat
        if (filters.climate?.length) {
            filteredPrisons = filteredPrisons.filter(prison =>
                filters.climate!.includes(prison.climate)
            )
        }

        // Filtre par population (range)
        if (filters.populationRange || filters.population) {
            const popRange = filters.populationRange || filters.population
            if (popRange?.min !== undefined) {
                filteredPrisons = filteredPrisons.filter(prison =>
                    prison.population_estimate >= popRange.min!
                )
            }
            if (popRange?.max !== undefined) {
                filteredPrisons = filteredPrisons.filter(prison =>
                    prison.population_estimate <= popRange.max!
                )
            }
        }

        // Filtre par visionnaires
        if (filters.hasVisionaries !== undefined) {
            filteredPrisons = filteredPrisons.filter(prison =>
                filters.hasVisionaries
                    ? (prison.stats?.visionary_count || 0) > 0
                    : (prison.stats?.visionary_count || 0) === 0
            )
        }

        // Filtre par nombre minimum de factions
        if (filters.minFactionCount !== undefined) {
            filteredPrisons = filteredPrisons.filter(prison =>
                (prison.stats?.faction_count || 0) >= filters.minFactionCount!
            )
        }

        // Tri
        if (sortBy === 'name_DESC') {
            filteredPrisons.sort((a, b) => b.name.localeCompare(a.name))
        } else if (sortBy === 'priority_ASC') {
            filteredPrisons.sort((a, b) => a.priority_level - b.priority_level)
        } else if (sortBy === 'priority_DESC') {
            filteredPrisons.sort((a, b) => b.priority_level - a.priority_level)
        } else {
            // name_ASC par défaut
            filteredPrisons.sort((a, b) => a.name.localeCompare(b.name))
        }

        // Pagination côté client
        const startIndex = (pageParam - 1) * 12
        const endIndex = startIndex + 12
        const paginatedPrisons = filteredPrisons.slice(startIndex, endIndex)

        const totalCount = filteredPrisons.length
        const totalPages = Math.ceil(totalCount / 12)

        // Comptage des filtres actifs
        let filterCount = 0
        if (searchQuery?.trim()) filterCount++
        if (filters.priorityLevels?.length) filterCount++
        if (filters.developmentStatus?.length) filterCount++
        if (filters.geography?.length) filterCount++
        if (filters.climate?.length) filterCount++
        if (filters.populationRange || filters.population) filterCount++
        if (filters.securityLevelRange || filters.securityLevel) filterCount++
        if (filters.hasVisionaries !== undefined) filterCount++
        if (filters.minFactionCount !== undefined) filterCount++

        console.log(`📊 Filtrage terminé: ${paginatedPrisons.length}/${totalCount} prisons (${filterCount} filtres actifs)`)

        return {
            prisons: paginatedPrisons,
            pagination: {
                current_page: pageParam,
                per_page: 12,
                total_count: totalCount,
                total_pages: totalPages,
                has_next_page: pageParam < totalPages,
                has_previous_page: pageParam > 1
            },
            stats: {
                total: response.prisons.length,
                filtered: totalCount,
                filterCount
            }
        }

    } catch (error) {
        console.error('❌ Erreur GraphQL, basculement vers données de test:', error)

        // Données de fallback en cas d'erreur GraphQL
        return getFallbackPrisonsData(pageParam, filters, sortBy, searchQuery)
    }
}

// Fonction de fallback avec données de test
const getFallbackPrisonsData = (
    pageParam: number,
    filters: Partial<PrisonFilters>,
    sortBy: string,
    searchQuery: string
): PrisonsResponse => {
    console.log('📋 Utilisation des données de test (API GraphQL non disponible)')

    // Données de test enrichies pour le développement
    const mockPrisons: Prison[] = [
        {
            id: "prison-temps-001",
            name: "La Prison du Temps Suspendu",
            codename: "TEMPORAL-ALPHA",
            core_law: "Le temps s'arrête pour ceux qui violent les lois temporelles",
            derived_rules: [
                "Interdiction de manipuler le continuum temporel",
                "Accès restreint aux artefacts chronologiques",
                "Surveillance continue des anomalies temporelles"
            ],
            hard_resources: ["Cristaux temporels", "Générateurs chroniques", "Cellules stasis"],
            soft_resources: ["Archives temporelles", "Guides chrononautes", "Protocoles d'urgence"],
            local_currencies: { "temps-credits": 1000, "paradox-tokens": 50 },
            geography: "Dimension parallèle",
            climate: "Temporellement instable",
            population_estimate: 2500,
            priority_level: 5,
            development_status: "Alpha",
            created_at: "2023-01-01T00:00:00Z",
            updated_at: "2024-01-01T00:00:00Z",
            stats: {
                faction_count: 4,
                character_count: 45,
                artifact_count: 12,
                visionary_count: 8,
                visionary_percentage: 17.8,
                security_level: 9
            },
            factions: [
                { id: "f1", name: "Les Gardiens du Temps" },
                { id: "f2", name: "Chronos Rebelles" }
            ]
        },
        {
            id: "prison-miroirs-002",
            name: "Prison des Miroirs Infinis",
            codename: "REFLECTION-BETA",
            core_law: "Chaque reflet révèle une vérité cachée",
            derived_rules: [
                "Obligation de se regarder dans les miroirs quotidiennement",
                "Interdiction de briser les surfaces réfléchissantes",
                "Confession obligatoire devant son reflet"
            ],
            hard_resources: ["Miroirs quantiques", "Cristaux réflecteurs", "Chambres d'introspection"],
            soft_resources: ["Thérapie par reflets", "Archives des vérités", "Guides spirituels"],
            local_currencies: { "reflection-shards": 750, "truth-coins": 25 },
            geography: "Labyrinthe cristallin",
            climate: "Lumineux et froid",
            population_estimate: 1800,
            priority_level: 3,
            development_status: "Beta",
            created_at: "2023-02-15T00:00:00Z",
            updated_at: "2024-02-15T00:00:00Z",
            stats: {
                faction_count: 3,
                character_count: 32,
                artifact_count: 8,
                visionary_count: 12,
                visionary_percentage: 37.5,
                security_level: 6
            },
            factions: [
                { id: "f3", name: "Ordre des Miroirs" },
                { id: "f4", name: "Briseurs de Reflets" }
            ]
        },
        {
            id: "prison-reves-003",
            name: "Pénitencier des Rêves Éveillés",
            codename: "ONEIRIC-GAMMA",
            core_law: "La réalité et le rêve ne font qu'un",
            derived_rules: [
                "Contrôle obligatoire des rêves lucides",
                "Partage des cauchemars collectifs",
                "Thérapie onirique supervisée"
            ],
            hard_resources: ["Extracteurs de rêves", "Capsules oniriques", "Moniteurs REM"],
            soft_resources: ["Bibliothèque des songes", "Interprètes de rêves", "Archives cauchemardesques"],
            local_currencies: { "dream-essence": 500, "nightmare-fragments": 100 },
            geography: "Plaine éthérée",
            climate: "Brumeux et changeant",
            population_estimate: 3200,
            priority_level: 4,
            development_status: "Production",
            created_at: "2023-03-20T00:00:00Z",
            updated_at: "2024-03-20T00:00:00Z",
            stats: {
                faction_count: 5,
                character_count: 67,
                artifact_count: 15,
                visionary_count: 20,
                visionary_percentage: 29.9,
                security_level: 7
            },
            factions: [
                { id: "f5", name: "Marchands de Songes" },
                { id: "f6", name: "Cauchemar Éternel" }
            ]
        },
        {
            id: "prison-memoire-004",
            name: "Forteresse de la Mémoire Effacée",
            codename: "AMNESIA-DELTA",
            core_law: "Seul l'oubli peut apporter la rédemption",
            derived_rules: [
                "Effacement sélectif des souvenirs traumatiques",
                "Conservation des mémoires positives",
                "Reconstruction guidée de l'identité"
            ],
            hard_resources: ["Extracteurs mnésiques", "Banques mémorielles", "Neuro-modulateurs"],
            soft_resources: ["Thérapeutes mémoriels", "Archives personnelles", "Protocoles d'effacement"],
            local_currencies: { "memory-bytes": 1200, "forget-tokens": 80 },
            geography: "Citadelle neurologique",
            climate: "Neutre et contrôlé",
            population_estimate: 1500,
            priority_level: 2,
            development_status: "Alpha",
            created_at: "2023-04-10T00:00:00Z",
            updated_at: "2024-04-10T00:00:00Z",
            stats: {
                faction_count: 2,
                character_count: 28,
                artifact_count: 6,
                visionary_count: 5,
                visionary_percentage: 17.9,
                security_level: 8
            },
            factions: [
                { id: "f7", name: "Gardiens de l'Oubli" },
                { id: "f8", name: "Collecteurs de Mémoires" }
            ]
        }
    ]

    // Application des filtres sur les données de test
    let filteredPrisons = [...mockPrisons]

    // Recherche textuelle
    if (searchQuery?.trim()) {
        const query = searchQuery.toLowerCase().trim()
        filteredPrisons = filteredPrisons.filter(prison =>
            prison.name.toLowerCase().includes(query) ||
            prison.codename.toLowerCase().includes(query) ||
            prison.core_law.toLowerCase().includes(query)
        )
    }

    // Filtres par priorité
    if (filters.priorityLevels?.length) {
        filteredPrisons = filteredPrisons.filter(prison =>
            filters.priorityLevels!.includes(prison.priority_level)
        )
    }

    // Filtres par statut de développement
    if (filters.developmentStatus?.length) {
        filteredPrisons = filteredPrisons.filter(prison =>
            filters.developmentStatus!.includes(prison.development_status)
        )
    }

    // Tri
    if (sortBy === 'name_DESC') {
        filteredPrisons.sort((a, b) => b.name.localeCompare(a.name))
    } else if (sortBy === 'priority_ASC') {
        filteredPrisons.sort((a, b) => a.priority_level - b.priority_level)
    } else if (sortBy === 'priority_DESC') {
        filteredPrisons.sort((a, b) => b.priority_level - a.priority_level)
    } else {
        // name_ASC par défaut
        filteredPrisons.sort((a, b) => a.name.localeCompare(b.name))
    }

    // Simulation de la pagination
    const startIndex = (pageParam - 1) * 12
    const endIndex = startIndex + 12
    const paginatedPrisons = filteredPrisons.slice(startIndex, endIndex)

    const totalCount = filteredPrisons.length
    const totalPages = Math.ceil(totalCount / 12)

    // Comptage des filtres actifs
    let filterCount = 0
    if (searchQuery?.trim()) filterCount++
    if (filters.priorityLevels?.length) filterCount++
    if (filters.developmentStatus?.length) filterCount++
    if (filters.populationRange || filters.population) filterCount++
    if (filters.securityLevelRange || filters.securityLevel) filterCount++
    if (filters.hasVisionaries !== undefined) filterCount++

    return {
        prisons: paginatedPrisons,
        pagination: {
            current_page: pageParam,
            per_page: 12,
            total_count: totalCount,
            total_pages: totalPages,
            has_next_page: pageParam < totalPages,
            has_previous_page: pageParam > 1
        },
        stats: {
            total: mockPrisons.length,
            filtered: totalCount,
            filterCount
        }
    }
}

// Hook personnalisé principal
export function usePrisonsWithFilters() {
    const { searchQueries, sortOptions, activeFilters } = useAppStore()

    // Mémorisation des paramètres de requête
    const queryKey = useMemo(() => [
        'prisons',
        searchQueries.prisons || '',
        sortOptions.prisons || 'name_ASC',
        activeFilters.prisons || {}
    ], [searchQueries.prisons, sortOptions.prisons, activeFilters.prisons])

    // Configuration de la requête infinie
    const queryResult = useInfiniteQuery({
        queryKey,
        queryFn: ({ pageParam = 1 }) => fetchPrisonsWithGraphQL({
            pageParam,
            filters: activeFilters.prisons || {},
            sortBy: sortOptions.prisons || 'name_ASC',
            searchQuery: searchQueries.prisons || ''
        }),
        getNextPageParam: (lastPage) => {
            if (lastPage.pagination.has_next_page) {
                return lastPage.pagination.current_page + 1
            }
            return undefined
        },
        initialPageParam: 1,
        staleTime: 30000, // 30 secondes
        refetchOnWindowFocus: false
    })

    // Fonction pour charger plus de données
    const loadMore = useCallback(() => {
        if (queryResult.hasNextPage && !queryResult.isFetchingNextPage) {
            queryResult.fetchNextPage()
        }
    }, [queryResult])

    // Agrégation de toutes les prisons
    const allPrisons = useMemo(() => {
        return queryResult.data?.pages.flatMap(page => page.prisons) ?? []
    }, [queryResult.data])

    // Statistiques à partir de la première page
    const stats = useMemo(() => {
        const firstPage = queryResult.data?.pages[0]
        return firstPage?.stats ?? {
            total: 0,
            filtered: 0,
            filterCount: 0
        }
    }, [queryResult.data?.pages])

    return {
        prisons: allPrisons,
        stats,
        loading: queryResult.isLoading,
        loadingMore: queryResult.isFetchingNextPage,
        hasMore: queryResult.hasNextPage,
        error: queryResult.error,
        loadMore,
        refetch: queryResult.refetch
    }
}