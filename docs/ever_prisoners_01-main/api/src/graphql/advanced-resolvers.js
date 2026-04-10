// Résolveurs avancés pour les nouvelles fonctionnalités GraphQL
import { 
  PrisonModel, 
  FactionModel, 
  ArtifactModel, 
  CharacterModel 
} from '../models/index.js'

// Résolveur pour prisonsConnection avec pagination native
export const prisonsConnection = async (args) => {
  try {
    const { filters = {}, sortBy = 'NAME_ASC', page = 1, limit = 12 } = args
    
    console.log('🔍 Requête prisonsConnection:', { filters, sortBy, page, limit })
    
    // Calcul de l'offset
    const offset = (page - 1) * limit
    
    // Construction des filtres pour la base de données
    const dbFilters = {
      ...filters,
      limit: limit,
      offset: offset
    }
    
    // Récupération des prisons avec pagination
    const [prisons, totalCount] = await Promise.all([
      PrisonModel.findAll(dbFilters),
      PrisonModel.count(filters) // Count sans limit/offset
    ])
    
    // Application du tri côté serveur
    const sortedPrisons = sortPrisons(prisons, sortBy)
    
    // Calcul des statistiques
    const stats = await calculateConnectionStats(prisons, totalCount, filters)
    
    // Calcul des informations de pagination
    const totalPages = Math.ceil(totalCount / limit)
    const hasNextPage = page < totalPages
    const hasPreviousPage = page > 1
    
    console.log('📊 Résultat prisonsConnection:', {
      prisonsCount: sortedPrisons.length,
      totalCount,
      totalPages,
      currentPage: page
    })
    
    return {
      prisons: sortedPrisons,
      pageInfo: {
        hasNextPage,
        hasPreviousPage,
        totalCount,
        currentPage: page,
        totalPages
      },
      stats
    }
  } catch (error) {
    console.error('❌ Erreur dans prisonsConnection:', error)
    throw new Error(`Erreur lors de la récupération des prisons: ${error.message}`)
  }
}

// Fonction de tri des prisons
function sortPrisons(prisons, sortBy) {
  const sortedPrisons = [...prisons]
  
  switch (sortBy) {
    case 'NAME_ASC':
      return sortedPrisons.sort((a, b) => a.name.localeCompare(b.name))
    case 'NAME_DESC':
      return sortedPrisons.sort((a, b) => b.name.localeCompare(a.name))
    case 'PRIORITY_ASC':
      return sortedPrisons.sort((a, b) => a.priority_level - b.priority_level)
    case 'PRIORITY_DESC':
      return sortedPrisons.sort((a, b) => b.priority_level - a.priority_level)
    case 'POPULATION_ASC':
      return sortedPrisons.sort((a, b) => (a.population_estimate || 0) - (b.population_estimate || 0))
    case 'POPULATION_DESC':
      return sortedPrisons.sort((a, b) => (b.population_estimate || 0) - (a.population_estimate || 0))
    case 'CREATED_AT_ASC':
      return sortedPrisons.sort((a, b) => new Date(a.created_at) - new Date(b.created_at))
    case 'CREATED_AT_DESC':
      return sortedPrisons.sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    default:
      return sortedPrisons.sort((a, b) => a.name.localeCompare(b.name))
  }
}

// Calcul des statistiques de connexion
async function calculateConnectionStats(prisons, totalCount, filters) {
  try {
    // Calcul de la population moyenne
    const totalPopulation = prisons.reduce((sum, prison) => sum + (prison.population_estimate || 0), 0)
    const averagePopulation = prisons.length > 0 ? totalPopulation / prisons.length : 0
    
    // Comptage des filtres actifs
    let activeFiltersCount = 0
    if (filters.search) activeFiltersCount++
    if (filters.pillarCategories?.length) activeFiltersCount++
    if (filters.priorityLevels?.length) activeFiltersCount++
    if (filters.developmentStatuses?.length) activeFiltersCount++
    if (filters.geography?.length) activeFiltersCount++
    if (filters.climate?.length) activeFiltersCount++
    if (filters.populationMin !== undefined) activeFiltersCount++
    if (filters.populationMax !== undefined) activeFiltersCount++
    if (filters.hasVisionaries !== undefined) activeFiltersCount++
    if (filters.minFactionCount !== undefined) activeFiltersCount++
    if (filters.maxFactionCount !== undefined) activeFiltersCount++
    
    return {
      totalCount,
      filteredCount: prisons.length,
      activeFiltersCount,
      averagePopulation: Math.round(averagePopulation)
    }
  } catch (error) {
    console.error('❌ Erreur calcul statistiques:', error)
    return {
      totalCount: 0,
      filteredCount: 0,
      activeFiltersCount: 0,
      averagePopulation: 0
    }
  }
}

// Recherche full-text pour les prisons
export const searchPrisons = async (args) => {
  try {
    const { query, limit = 10 } = args
    
    console.log('🔍 Recherche full-text prisons:', query)
    
    // Recherche dans plusieurs champs
    const searchResults = await PrisonModel.fullTextSearch(query, limit)
    
    console.log('📊 Résultats recherche:', searchResults.length)
    
    return searchResults
  } catch (error) {
    console.error('❌ Erreur recherche:', error)
    throw new Error(`Erreur lors de la recherche: ${error.message}`)
  }
}

// Statistiques globales
export const globalStats = async () => {
  try {
    console.log('📊 Calcul des statistiques globales')
    
    // Récupération des données nécessaires
    const [
      allPrisons,
      allFactions,
      allCharacters,
      allArtifacts
    ] = await Promise.all([
      PrisonModel.findAll({}),
      FactionModel.findAll({}),
      CharacterModel.findAll({}),
      ArtifactModel.findAll({})
    ])
    
    // Calculs statistiques
    const totalPopulation = allPrisons.reduce((sum, prison) => sum + (prison.population_estimate || 0), 0)
    const averagePopulationPerPrison = allPrisons.length > 0 ? totalPopulation / allPrisons.length : 0
    
    // Priorité la plus commune
    const priorityCount = {}
    allPrisons.forEach(prison => {
      const priority = prison.priority_level || 0
      priorityCount[priority] = (priorityCount[priority] || 0) + 1
    })
    const mostCommonPriority = Object.keys(priorityCount).reduce((a, b) => 
      priorityCount[a] > priorityCount[b] ? a : b, '1')
    
    // Statut le plus commun
    const statusCount = {}
    allPrisons.forEach(prison => {
      const status = prison.development_status || 'unknown'
      statusCount[status] = (statusCount[status] || 0) + 1
    })
    const mostCommonStatus = Object.keys(statusCount).reduce((a, b) => 
      statusCount[a] > statusCount[b] ? a : b, 'development')
    
    // Pourcentage de visionnaires
    const visionariesCount = allCharacters.filter(char => char.is_visionary).length
    const visionaryPercentage = allCharacters.length > 0 ? (visionariesCount / allCharacters.length) * 100 : 0
    
    const stats = {
      totalPrisons: allPrisons.length,
      totalFactions: allFactions.length,
      totalCharacters: allCharacters.length,
      totalArtifacts: allArtifacts.length,
      totalPopulation: totalPopulation,
      averagePopulationPerPrison: Math.round(averagePopulationPerPrison),
      mostCommonPriority: parseInt(mostCommonPriority),
      mostCommonStatus: mostCommonStatus,
      visionaryPercentage: Math.round(visionaryPercentage * 100) / 100
    }
    
    console.log('✅ Statistiques globales calculées:', stats)
    
    return stats
  } catch (error) {
    console.error('❌ Erreur calcul stats globales:', error)
    return {
      totalPrisons: 0,
      totalFactions: 0,
      totalCharacters: 0,
      totalArtifacts: 0,
      totalPopulation: 0,
      averagePopulationPerPrison: 0,
      mostCommonPriority: 1,
      mostCommonStatus: 'development',
      visionaryPercentage: 0.0
    }
  }
}

// Export de tous les nouveaux résolveurs
export const advancedResolvers = {
  prisonsConnection,
  searchPrisons,
  globalStats
}