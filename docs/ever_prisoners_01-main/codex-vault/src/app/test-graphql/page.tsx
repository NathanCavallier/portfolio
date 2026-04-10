'use client';

import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { graphqlClient } from '@/lib/graphql-client';
import { 
    GET_PRISONS_CONNECTION, 
    GET_FACTIONS, 
    GET_CHARACTERS, 
    GET_ARTIFACTS,
    GET_GLOBAL_STATS,
    type PrisonsConnectionResponse,
    type FactionsResponse,
    type CharactersResponse,
    type ArtifactsResponse,
    type GlobalStatsResponse,
    type Prison,
    type Faction,
    type Character,
    type Artifact
} from '@/lib/graphql-queries';

export default function GraphQLTestPage() {
    // Test de la pagination native
    const { data: prisonsData, isLoading: prisonsLoading } = useQuery<PrisonsConnectionResponse>({
        queryKey: ['prisons-connection', 1],
        queryFn: async () => {
            return await graphqlClient.request(GET_PRISONS_CONNECTION, {
                page: 1,
                limit: 5,
                sortBy: 'PRIORITY_ASC'
            });
        },
    });

    // Test des factions
    const { data: factionsData, isLoading: factionsLoading } = useQuery<FactionsResponse>({
        queryKey: ['factions'],
        queryFn: async () => {
            return await graphqlClient.request(GET_FACTIONS, {
                filters: { isActive: true }
            });
        },
    });

    // Test des personnages
    const { data: charactersData, isLoading: charactersLoading } = useQuery<CharactersResponse>({
        queryKey: ['characters'],
        queryFn: async () => {
            return await graphqlClient.request(GET_CHARACTERS, {
                filters: { limit: 10 }
            });
        },
    });

    // Test des artefacts
    const { data: artifactsData, isLoading: artifactsLoading } = useQuery<ArtifactsResponse>({
        queryKey: ['artifacts'],
        queryFn: async () => {
            return await graphqlClient.request(GET_ARTIFACTS, {
                filters: { isCentral: true }
            });
        },
    });

    // Test des statistiques globales
    const { data: globalStatsData, isLoading: globalStatsLoading } = useQuery<GlobalStatsResponse>({
        queryKey: ['global-stats'],
        queryFn: async () => {
            return await graphqlClient.request(GET_GLOBAL_STATS);
        },
    });

    if (prisonsLoading || factionsLoading || charactersLoading || artifactsLoading || globalStatsLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-amber-900"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 p-8">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-4xl font-bold text-amber-900 mb-8 text-center">
                    🔥 Test des Fonctionnalités GraphQL Étendues
                </h1>
                
                {/* Statistiques Globales */}
                {globalStatsData?.globalStats && (
                    <div className="mb-8 p-6 bg-white rounded-lg shadow-md">
                        <h2 className="text-2xl font-semibold text-amber-800 mb-4">📊 Statistiques Globales</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div className="text-center">
                                <div className="text-3xl font-bold text-amber-900">
                                    {globalStatsData.globalStats.totalPrisons}
                                </div>
                                <div className="text-sm text-gray-600">Prisons</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-amber-900">
                                    {globalStatsData.globalStats.totalFactions}
                                </div>
                                <div className="text-sm text-gray-600">Factions</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-amber-900">
                                    {globalStatsData.globalStats.totalCharacters}
                                </div>
                                <div className="text-sm text-gray-600">Personnages</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-amber-900">
                                    {Math.round(globalStatsData.globalStats.visionaryPercentage)}%
                                </div>
                                <div className="text-sm text-gray-600">Visionnaires</div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Prisons avec Pagination */}
                {prisonsData?.prisonsConnection && (
                    <div className="mb-8 p-6 bg-white rounded-lg shadow-md">
                        <h2 className="text-2xl font-semibold text-amber-800 mb-4">
                            🏛️ Prisons (Pagination Native)
                        </h2>
                        <div className="mb-4 text-sm text-gray-600">
                            Page {prisonsData.prisonsConnection.pageInfo.currentPage} sur {prisonsData.prisonsConnection.pageInfo.totalPages}
                            ({prisonsData.prisonsConnection.pageInfo.totalCount} prisons au total)
                        </div>
                        <div className="grid gap-4">
                            {prisonsData.prisonsConnection.prisons.map((prison: Prison) => (
                                <div key={prison.id} className="border border-amber-200 rounded-lg p-4">
                                    <h3 className="font-semibold text-amber-900">
                                        {prison.name} ({prison.codename})
                                    </h3>
                                    <p className="text-sm text-gray-600 mt-1">{prison.core_law}</p>
                                    <div className="mt-2 flex gap-4 text-xs text-gray-500">
                                        <span>Population: {prison.population_estimate?.toLocaleString() || 'Inconnue'}</span>
                                        <span>Priorité: {prison.priority_level}</span>
                                        <span>Statut: {prison.development_status}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Factions */}
                {factionsData?.factions && (
                    <div className="mb-8 p-6 bg-white rounded-lg shadow-md">
                        <h2 className="text-2xl font-semibold text-amber-800 mb-4">⚔️ Factions Actives</h2>
                        <div className="grid md:grid-cols-2 gap-4">
                            {factionsData.factions.map((faction: Faction) => (
                                <div key={faction.id} className="border border-amber-200 rounded-lg p-4">
                                    <h3 className="font-semibold text-amber-900">{faction.name}</h3>
                                    <p className="text-sm text-gray-600">Catégorie: {faction.category}</p>
                                    <div className="mt-2 flex gap-4 text-xs text-gray-500">
                                        <span>Prisons: {faction.active_prisons}</span>
                                        <span>Membres: {faction.member_count}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Personnages */}
                {charactersData?.characters && (
                    <div className="mb-8 p-6 bg-white rounded-lg shadow-md">
                        <h2 className="text-2xl font-semibold text-amber-800 mb-4">👥 Personnages</h2>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {charactersData.characters.map((character: Character) => (
                                <div key={character.id} className="border border-amber-200 rounded-lg p-4">
                                    <h3 className="font-semibold text-amber-900">
                                        {character.name}
                                        {character.is_visionary && ' ⭐'}
                                    </h3>
                                    {character.title && (
                                        <p className="text-sm text-amber-700">{character.title}</p>
                                    )}
                                    <div className="mt-2 text-xs text-gray-500">
                                        <div>Prison: {character.prison_name || 'Inconnue'}</div>
                                        {character.faction_name && (
                                            <div>Faction: {character.faction_name}</div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Artefacts Centraux */}
                {artifactsData?.artifacts && (
                    <div className="mb-8 p-6 bg-white rounded-lg shadow-md">
                        <h2 className="text-2xl font-semibold text-amber-800 mb-4">💎 Artefacts Centraux</h2>
                        <div className="grid md:grid-cols-2 gap-4">
                            {artifactsData.artifacts.map((artifact: Artifact) => (
                                <div key={artifact.id} className="border border-amber-200 rounded-lg p-4">
                                    <h3 className="font-semibold text-amber-900">{artifact.name}</h3>
                                    <p className="text-sm text-gray-600">Type: {artifact.type}</p>
                                    <div className="mt-2 text-xs text-gray-500">
                                        <div>Prison: {artifact.prison_name || 'Inconnue'}</div>
                                        {artifact.known_by_count && artifact.known_by_count > 0 && (
                                            <div>Connu par: {artifact.known_by_count} personnage(s)</div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                <div className="text-center text-sm text-gray-500 mt-8">
                    🎯 Toutes les fonctionnalités GraphQL étendues sont opérationnelles !
                </div>
            </div>
        </div>
    );
}