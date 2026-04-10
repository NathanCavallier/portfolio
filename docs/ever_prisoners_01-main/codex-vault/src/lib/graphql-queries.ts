// Requêtes GraphQL compatibles avec le schéma actuel

// Requête simple compatible avec le schéma existant
export const GET_PRISONS_SIMPLE = `
  query GetPrisonsSimple($filters: PrisonFilters) {
    prisons(filters: $filters) {
      id
      name
      codename
      core_law
      derived_rules
      hard_resources
      soft_resources
      local_currencies
      geography
      climate
      population_estimate
      priority_level
      development_status
      created_at
      updated_at
    }
  }
`

// Requête avec pagination native - NOUVELLE FONCTIONNALITÉ
export const GET_PRISONS_CONNECTION = `
  query GetPrisonsConnection(
    $filters: PrisonFilters,
    $sortBy: PrisonSortBy = NAME_ASC,
    $page: Int = 1,
    $limit: Int = 12
  ) {
    prisonsConnection(
      filters: $filters,
      sortBy: $sortBy,
      page: $page,
      limit: $limit
    ) {
      prisons {
        id
        name
        codename
        core_law
        population_estimate
        priority_level
        development_status
        geography
        climate
        created_at
        stats {
          faction_count
          character_count
          visionary_count
          visionary_percentage
        }
      }
      pageInfo {
        hasNextPage
        hasPreviousPage
        totalCount
        currentPage
        totalPages
      }
      stats {
        totalCount
        filteredCount
        activeFiltersCount
        averagePopulation
      }
    }
  }
`

// Requête simple pour récupérer toutes les prisons
export const GET_ALL_PRISONS = `
  query GetAllPrisons {
    prisons {
      id
      name
      codename
      core_law
      population_estimate
      priority_level
      development_status
      geography
      climate
      created_at
      stats {
        faction_count
        character_count
        visionary_count
        visionary_percentage
      }
    }
  }
`

// Requête pour le détail d'une prison
export const GET_PRISON_DETAIL = `
  query GetPrison($id: ID!) {
    prison(id: $id) {
      id
      name
      codename
      core_law
      derived_rules
      hard_resources
      soft_resources
      local_currencies
      geography
      climate
      population_estimate
      priority_level
      development_status
      created_at
      updated_at
      
      stats {
        faction_count
        character_count
        artifact_count
        visionary_count
        visionary_percentage
        security_level
      }
      
      factions {
        id
        name
        type
        ideology
        member_count
        influence_level
        resources
        alliances
        conflicts
        leaders {
          id
          name
        }
      }
      
      characters {
        id
        name
        role
        origin
        skills
        faction_id
        is_visionary
      }
      
      artifacts {
        id
        name
        type
        origin
        properties
        location
        discovered_by
      }
    }
  }
`

// Nouvelles requêtes pour les entités étendues
export const GET_FACTIONS = `
  query GetFactions($filters: FactionFilters) {
    factions(filters: $filters) {
      id
      name
      category
      is_active
      active_prisons
      member_count
    }
  }
`

export const GET_CHARACTERS = `
  query GetCharacters($filters: CharacterFilters) {
    characters(filters: $filters) {
      id
      name
      title
      current_prison_id
      faction_id
      is_visionary
      prison_name
      faction_name
    }
  }
`

export const GET_ARTIFACTS = `
  query GetArtifacts($filters: ArtifactFilters) {
    artifacts(filters: $filters) {
      id
      name
      type
      prison_id
      is_central
      prison_name
      known_by_count
    }
  }
`

export const SEARCH_PRISONS = `
  query SearchPrisons($query: String!, $limit: Int = 10) {
    searchPrisons(query: $query, limit: $limit) {
      id
      name
      codename
      core_law
      population_estimate
      priority_level
      development_status
    }
  }
`

export const GET_GLOBAL_STATS = `
  query GetGlobalStats {
    globalStats {
      totalPrisons
      totalFactions
      totalCharacters
      totalArtifacts
      totalPopulation
      averagePopulationPerPrison
      mostCommonPriority
      mostCommonStatus
      visionaryPercentage
    }
  }
`

// Types TypeScript pour les réponses GraphQL
export interface PrisonsSimpleResponse {
  prisons: Prison[]
}

export interface PrisonsConnectionResponse {
  prisonsConnection: {
    prisons: Prison[]
    pageInfo: {
      hasNextPage: boolean
      hasPreviousPage: boolean
      totalCount: number
      currentPage: number
      totalPages: number
    }
    stats: {
      totalCount: number
      filteredCount: number
      activeFiltersCount: number
      averagePopulation: number
    }
  }
}

export interface PrisonDetailResponse {
  prison: Prison
}

export interface FactionsResponse {
  factions: Faction[]
}

export interface CharactersResponse {
  characters: Character[]
}

export interface ArtifactsResponse {
  artifacts: Artifact[]
}

export interface GlobalStatsResponse {
  globalStats: GlobalStats
}

// Nouvelles interfaces pour les entités étendues
export interface Faction {
  id: string
  name: string
  category: string
  is_active: boolean
  active_prisons: number
  member_count: number
}

export interface Character {
  id: string
  name: string
  title?: string
  current_prison_id: string
  faction_id?: string
  is_visionary: boolean
  prison_name?: string
  faction_name?: string
}

export interface Artifact {
  id: string
  name: string
  type: string
  prison_id: string
  is_central: boolean
  prison_name?: string
  known_by_count?: number
}

export interface GlobalStats {
  totalPrisons: number
  totalFactions: number
  totalCharacters: number
  totalArtifacts: number
  totalPopulation: number
  averagePopulationPerPrison: number
  mostCommonPriority: number
  mostCommonStatus: string
  visionaryPercentage: number
}

// Interface Prison étendue pour GraphQL
export interface Prison {
  id: string
  name: string
  codename: string
  core_law: string
  derived_rules: string[]
  hard_resources: string[]
  soft_resources: string[]
  local_currencies: Record<string, unknown>
  geography: string
  climate: string
  population_estimate: number
  priority_level: number
  development_status: string
  created_at: string
  updated_at: string

  // Champs optionnels (peuvent être calculés côté client)
  stats?: {
    faction_count: number
    character_count: number
    artifact_count?: number
    visionary_count: number
    visionary_percentage: number
    security_level?: number
  }

  factions?: {
    id: string
    name: string
    type?: string
    ideology?: string
    member_count?: number
    influence_level?: number
    resources?: string[]
    alliances?: string[]
    conflicts?: string[]
    leaders?: {
      id: string
      name: string
    }[]
  }[]

  characters?: {
    id: string
    name: string
    role: string
    origin: string
    skills: string[]
    faction_id?: string
    is_visionary: boolean
  }[]

  artifacts?: {
    id: string
    name: string
    type: string
    origin: string
    properties: Record<string, unknown>
    location: string
    discovered_by?: string
  }[]
}