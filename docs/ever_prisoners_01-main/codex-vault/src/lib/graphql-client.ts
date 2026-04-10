import { GraphQLClient } from 'graphql-request'

const endpoint = process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT || 'http://localhost:4001/graphql'

export const graphqlClient = new GraphQLClient(endpoint, {
  headers: {
    'Content-Type': 'application/json',
  },
})

// Query helpers
export const queryWithErrorHandling = async <T>(
  query: string,
  variables?: Record<string, unknown>
): Promise<T> => {
  try {
    return await graphqlClient.request<T>(query, variables)
  } catch (error: unknown) {
    console.error('GraphQL Error:', error)
    const err = error as { response?: { errors?: { message: string }[] } }
    throw new Error(err.response?.errors?.[0]?.message || 'Une erreur est survenue')
  }
}

// GraphQL Queries
export const GET_PRISONS = `
  query GetPrisons {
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

// Nouvelle requête avec pagination et filtres pour la liste des prisons
export const GET_PRISONS_WITH_FILTERS = `
  query GetPrisonsWithFilters(
    $page: Int = 1,
    $limit: Int = 12,
    $orderBy: String = "name_ASC",
    $search: String,
    $pillarCategories: [String!],
    $priorityLevels: [Int!],
    $developmentStatus: [String!],
    $populationRange: PopulationRangeInput,
    $securityLevelRange: SecurityLevelRangeInput,
    $hasVisionaries: Boolean,
    $minFactionCount: Int,
    $geography: [String!],
    $climate: [String!]
  ) {
    prisonsWithFilters(
      page: $page,
      limit: $limit,
      orderBy: $orderBy,
      search: $search,
      filters: {
        pillarCategories: $pillarCategories,
        priorityLevels: $priorityLevels,
        developmentStatus: $developmentStatus,
        populationRange: $populationRange,
        securityLevelRange: $securityLevelRange,
        hasVisionaries: $hasVisionaries,
        minFactionCount: $minFactionCount,
        geography: $geography,
        climate: $climate
      }
    ) {
      prisons {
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
          member_count
          influence_level
        }
      }
      pagination {
        current_page
        total_pages
        per_page
        total_count
        has_next_page
        has_previous_page
      }
      stats {
        total
        filtered
        filterCount
      }
    }
  }
`

// Input types pour les filtres de range
export const POPULATION_RANGE_INPUT = `
  input PopulationRangeInput {
    min: Int
    max: Int
  }
`

export const SECURITY_LEVEL_RANGE_INPUT = `
  input SecurityLevelRangeInput {
    min: Int
    max: Int
  }
`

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
        visionary_count
        visionary_percentage
        artifacts_count
      }
      factions {
        faction_id
        influence_level
        faction {
          id
          name
          category
          symbol
          description
        }
      }
      characters {
        id
        name
        status
        special_abilities
        faction_id
      }
      artifacts {
        id
        name
        category
        power_cost
        description
      }
    }
  }
`

export const GET_FACTIONS = `
  query GetFactions {
    factions {
      id
      name
      category
      symbol
      description
      creation_style
      influence_methods
      created_at
    }
  }
`

export const GET_CHARACTERS = `
  query GetCharacters {
    characters {
      id
      name
      status
      visionary_level
      special_abilities
      faction_id
      prison_id
      backstory
      created_at
    }
  }
`

export const GET_ARTIFACTS = `
  query GetArtifacts {
    artifacts {
      id
      name
      category
      power_cost
      description
      prison_id
      created_at
    }
  }
`

// Nouvelles requêtes pour l'implémentation dynamique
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

export const GET_PRISONS_WITH_PAGINATION = `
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