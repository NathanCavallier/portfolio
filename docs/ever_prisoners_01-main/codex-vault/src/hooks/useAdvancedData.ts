import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
    GET_GLOBAL_STATS,
    GET_FEATURED_PRISONS,
    GET_PRISONS_WITH_FILTERS,
    CREATE_PRISON_MUTATION,
    UPDATE_PRISON_MUTATION,
    DELETE_PRISON_MUTATION,
    queryWithErrorHandling
} from '@/lib/graphql-client'
import { QUERY_KEYS } from '@/lib/query-client'
import {
    Prison as PrisonType,
    GlobalStats,
    PrisonFilters,
    PaginationInput,
    PrisonOrderBy,
    PrisonInput,
    PrisonUpdateInput
} from '@/types/api'
import { toast } from 'react-hot-toast'

// Hook pour les statistiques globales
export const useGlobalStats = () => {
    return useQuery({
        queryKey: QUERY_KEYS.globalStats,
        queryFn: async () => {
            const data = await queryWithErrorHandling<{ globalStats: GlobalStats }>(GET_GLOBAL_STATS)
            return data
        },
        staleTime: 30 * 1000, // 30 secondes
    })
}

// Hook pour les prisons vedettes
export const useFeaturedPrisons = (limit = 5) => {
    return useQuery({
        queryKey: ['featuredPrisons', limit],
        queryFn: async () => {
            const data = await queryWithErrorHandling<{ prisons: PrisonType[] }>(GET_FEATURED_PRISONS, { limit })
            return data
        },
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
        queryFn: async () => {
            const data = await queryWithErrorHandling<{
                prisons: {
                    data: PrisonType[],
                    pagination: {
                        total: number,
                        page: number,
                        limit: number,
                        hasMore: boolean
                    }
                }
            }>(GET_PRISONS_WITH_FILTERS, {
                filters,
                pagination,
                orderBy
            })
            return data
        },
        placeholderData: (previousData) => previousData, // Pour la pagination smooth
        enabled: true,
    })
}

// Hooks de mutations
export const usePrisonMutations = () => {
    const queryClient = useQueryClient()

    const createPrison = useMutation({
        mutationFn: async (input: PrisonInput) => {
            const data = await queryWithErrorHandling<{
                createPrison: {
                    id: string,
                    name: string,
                    codename: string,
                    success: boolean,
                    message: string
                }
            }>(CREATE_PRISON_MUTATION, { input })
            return data
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.prisons })
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.globalStats })
            toast.success('Prison créée avec succès!')
        },
        onError: (error: Error) => {
            toast.error(`Erreur: ${error.message}`)
        }
    })

    const updatePrison = useMutation({
        mutationFn: async ({ id, input }: { id: string, input: PrisonUpdateInput }) => {
            const data = await queryWithErrorHandling<{
                updatePrison: {
                    id: string,
                    name: string,
                    success: boolean,
                    message: string
                }
            }>(UPDATE_PRISON_MUTATION, { id, input })
            return data
        },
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
        mutationFn: async (id: string) => {
            const data = await queryWithErrorHandling<{
                deletePrison: {
                    success: boolean,
                    message: string
                }
            }>(DELETE_PRISON_MUTATION, { id })
            return data
        },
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