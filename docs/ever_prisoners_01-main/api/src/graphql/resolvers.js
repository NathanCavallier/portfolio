import { 
  PrisonModel, 
  FactionModel, 
  ArtifactModel, 
  CharacterModel 
} from '../models/index.js'

// Import des résolveurs avancés
import { advancedResolvers } from './advanced-resolvers.js'

// Resolvers pour les queries
export const prisons = async (args) => {
  return await PrisonModel.findAll(args.filters)
}

export const prison = async (args) => {
  return await PrisonModel.findById(args.id)
}

export const prisonByCodename = async (args) => {
  return await PrisonModel.findByCodename(args.codename)
}

export const prisonStats = async (args) => {
  return await PrisonModel.getStats(args.id)
}

export const factions = async (args) => {
  return await FactionModel.findAll(args.filters)
}

export const faction = async (args) => {
  return await FactionModel.findById(args.id)
}

export const factionsByPrison = async (args) => {
  return await FactionModel.findByPrison(args.prisonId)
}

export const factionsByCategory = async (args) => {
  return await FactionModel.findByCategory(args.category)
}

export const artifacts = async (args) => {
  return await ArtifactModel.findAll(args.filters)
}

export const artifact = async (args) => {
  return await ArtifactModel.findById(args.id)
}

export const artifactsByPrison = async (args) => {
  return await ArtifactModel.findByPrison(args.prisonId)
}

export const artifactsByType = async (args) => {
  return await ArtifactModel.findByType(args.type)
}

export const centralArtifacts = async () => {
  return await ArtifactModel.findCentral()
}

export const searchArtifactsByPowers = async (args) => {
  return await ArtifactModel.searchByPowers(args.keywords)
}

export const characters = async (args) => {
  return await CharacterModel.findAll(args.filters)
}

export const character = async (args) => {
  return await CharacterModel.findById(args.id)
}

export const charactersByPrison = async (args) => {
  return await CharacterModel.findByPrison(args.prisonId)
}

export const charactersByFaction = async (args) => {
  return await CharacterModel.findByFaction(args.factionId)
}

export const visionaries = async (args) => {
  return await CharacterModel.findVisionaries({ prisonId: args.prisonId })
}

export const searchCharactersBySkills = async (args) => {
  return await CharacterModel.searchBySkills(args.keywords)
}

// Resolvers pour les mutations
export const createPrison = async (args) => {
  return await PrisonModel.create(args.input)
}

export const updatePrison = async (args) => {
  return await PrisonModel.update(args.id, args.input)
}

export const createFaction = async (args) => {
  return await FactionModel.create(args.input)
}

export const updateFaction = async (args) => {
  return await FactionModel.update(args.id, args.input)
}

export const addFactionToPrison = async (args) => {
  return await FactionModel.addToPrison(args.factionId, args.prisonId, {
    influence_level: args.influenceLevel,
    local_adaptations: args.localAdaptations
  })
}

export const removeFactionFromPrison = async (args) => {
  const result = await FactionModel.removeFromPrison(args.factionId, args.prisonId)
  return !!result
}

export const createArtifact = async (args) => {
  return await ArtifactModel.create(args.input)
}

export const updateArtifact = async (args) => {
  return await ArtifactModel.update(args.id, args.input)
}

export const associateArtifactWithCharacter = async (args) => {
  return await ArtifactModel.associateWithCharacter(args.artifactId, args.characterId, {
    discovery_method: args.discoveryMethod,
    mastery_level: args.masteryLevel
  })
}

export const removeArtifactFromCharacter = async (args) => {
  const result = await ArtifactModel.removeFromCharacter(args.artifactId, args.characterId)
  return !!result
}

export const createCharacter = async (args) => {
  return await CharacterModel.create(args.input)
}

export const updateCharacter = async (args) => {
  return await CharacterModel.update(args.id, args.input)
}

export const moveCharacterToPrison = async (args) => {
  return await CharacterModel.moveToPrison(args.characterId, args.prisonId)
}

export const createCharacterRelationship = async (args) => {
  return await CharacterModel.createRelationship(args.characterId, args.relatedCharacterId, {
    relationship_type: args.relationshipType,
    strength: args.strength,
    is_known: args.isKnown,
    notes: args.notes
  })
}

// Ajout des nouveaux résolveurs avancés
export const { prisonsConnection, searchPrisons, globalStats } = advancedResolvers