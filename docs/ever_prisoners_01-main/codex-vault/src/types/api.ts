// Types pour les filtres et pagination
export interface PrisonFilters {
    pillar?: string | string[]
    priority?: string | string[]
    status?: string | string[]
    search?: string
    population?: { min?: number; max?: number }
    securityLevel?: { min?: number; max?: number }
    hasVisionaries?: boolean

    // Compatibilité avec l'API existante
    priority_level?: number
    development_status?: string

    // Nouveaux filtres pour GraphQL
    pillarCategories?: string[]
    priorityLevels?: number[]
    developmentStatus?: string[]
    populationRange?: { min?: number; max?: number }
    securityLevelRange?: { min?: number; max?: number }
    geography?: string[]
    climate?: string[]
    minFactionCount?: number
}

export interface PaginationInput {
    page: number
    limit: number
}

export interface PaginationResult {
    current_page: number
    per_page: number
    total_count: number
    total_pages: number
    has_next_page: boolean
    has_previous_page: boolean
    // Compatibilité ancienne version
    total?: number
    page?: number
    limit?: number
    hasMore?: boolean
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
    local_currencies?: Record<string, unknown>
    geography?: string
    climate?: string
    population_estimate?: number
    priority_level: number
    development_status: string
    pillar_id: string
}

export interface PrisonUpdateInput extends Partial<PrisonInput> { }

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

// Types existants étendus
export interface Prison {
    id: string
    name: string
    codename: string
    core_law: string
    derived_rules?: string[]
    hard_resources?: string[]
    soft_resources?: string[]
    local_currencies?: Record<string, unknown>
    geography?: string
    climate?: string
    population_estimate?: number
    priority_level: number
    development_status: string
    pillar_id: string
    pillar?: {
        id: string
        name: string
        color: string
    }
    stats?: {
        faction_count: number
        character_count: number
        visionary_count: number
        visionary_percentage: number
    }
    factions?: Faction[]
    characters?: Character[]
    artifacts?: Artifact[]
    created_at: string
    updated_at: string
}

export interface Faction {
    id: string
    name: string
    category: string
    symbol?: string
    description?: string
    influence_level?: number
    created_at: string
}

export interface Character {
    id: string
    name: string
    title?: string
    status?: string
    is_visionary: boolean
    visionary_level?: number
    special_abilities?: string[]
    faction_id?: string
    prison_id?: string
    backstory?: string
    created_at: string
}

export interface Artifact {
    id: string
    name: string
    category: string
    description?: string
    power_description?: string
    cost_description?: string
    power_cost?: number
    prison_id?: string
    created_at: string
}

// Types pour les réponses API
export interface ApiResponse<T> {
    data?: T
    success: boolean
    message: string
}

// Types pour les recherches
export interface SearchResult {
    id: string
    name: string
    type: 'prison' | 'faction' | 'character' | 'artifact'
    description?: string
    url: string
}