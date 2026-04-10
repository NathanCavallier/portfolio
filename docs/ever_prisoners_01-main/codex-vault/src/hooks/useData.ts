import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
    graphqlClient,
    GET_PRISONS,
    GET_PRISON_DETAIL,
    GET_FACTIONS,
    GET_CHARACTERS,
    GET_ARTIFACTS,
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
    Faction as FactionType,
    Character as CharacterType,
    Artifact as ArtifactType,
    GlobalStats,
    PrisonFilters,
    PaginationInput,
    PrisonOrderBy,
    PrisonInput,
    PrisonUpdateInput
} from '@/types/api'
import { toast } from 'react-hot-toast'

// Types pour les données de l'API (supprimés - utilisant ceux de /types/api.ts)
export interface PrisonStats {
    faction_count: number
    character_count: number
    visionary_count: number
    visionary_percentage?: number
    artifacts_count?: number
}

export interface PrisonFaction {
    faction_id: string
    influence_level: number
    faction: FactionType
}

// Hooks React Query avec @tanstack/react-query v5
// Hooks pour récupérer les données
export const usePrisons = () => {
    return useQuery<PrisonType[]>({
        queryKey: QUERY_KEYS.prisons,
        queryFn: async (): Promise<PrisonType[]> => {
            const data = await graphqlClient.request(GET_PRISONS) as { prisons: PrisonType[] }
            return data.prisons
        },
    })
}

export const usePrison = (id: string) => {
    return useQuery({
        queryKey: ['prison', id],
        queryFn: async (): Promise<PrisonType> => {
            const data: any = await graphqlClient.request(GET_PRISON_DETAIL, { id })
            return data.prison
        },
        enabled: !!id,
        staleTime: 5 * 60 * 1000,
        refetchOnWindowFocus: false,
    })
}

export const useFactions = () => {
    return useQuery({
        queryKey: ['factions'],
        queryFn: async (): Promise<FactionType[]> => {
            const data: any = await graphqlClient.request(GET_FACTIONS)
            return data.factions
        },
        staleTime: 5 * 60 * 1000,
        refetchOnWindowFocus: false,
    })
}

export const useCharacters = () => {
    return useQuery({
        queryKey: ['characters'],
        queryFn: async (): Promise<CharacterType[]> => {
            const data: any = await graphqlClient.request(GET_CHARACTERS)
            return data.characters
        },
        staleTime: 5 * 60 * 1000,
        refetchOnWindowFocus: false,
    })
}

export const useArtifacts = () => {
    return useQuery({
        queryKey: ['artifacts'],
        queryFn: async (): Promise<ArtifactType[]> => {
            const data: any = await graphqlClient.request(GET_ARTIFACTS)
            return data.artifacts
        },
        staleTime: 5 * 60 * 1000,
        refetchOnWindowFocus: false,
    })
}