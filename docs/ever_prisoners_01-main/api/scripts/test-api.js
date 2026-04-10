#!/usr/bin/env node

import { testConnection } from '../src/database/connection.js'
import { initializeDatabase } from '../src/database/migrate.js'
import { PrisonModel, FactionModel, ArtifactModel, CharacterModel } from '../src/models/index.js'

console.log('🧪 Tests de l\'API Ever Prisoners\n')

async function runTests() {
  try {
    // Test 1: Connexion à la base de données
    console.log('1️⃣ Test de connexion à la base de données...')
    await testConnection()
    console.log('✅ Connexion OK\n')

    // Test 2: Initialisation de la base de données
    console.log('2️⃣ Test d\'initialisation de la base de données...')
    await initializeDatabase()
    console.log('✅ Initialisation OK\n')

    // Test 3: Récupération des prisons
    console.log('3️⃣ Test de récupération des prisons...')
    const prisons = await PrisonModel.findAll({ limit: 5 })
    console.log(`✅ ${prisons.length} prisons trouvées`)
    if (prisons.length > 0) {
      console.log(`   Premier prison: ${prisons[0].name} (${prisons[0].codename})`)
    }
    console.log()

    // Test 4: Récupération des factions
    console.log('4️⃣ Test de récupération des factions...')
    const factions = await FactionModel.findAll()
    console.log(`✅ ${factions.length} factions trouvées`)
    if (factions.length > 0) {
      console.log(`   Première faction: ${factions[0].name} (${factions[0].category})`)
    }
    console.log()

    // Test 5: Récupération des artefacts
    console.log('5️⃣ Test de récupération des artefacts...')
    const artifacts = await ArtifactModel.findAll()
    console.log(`✅ ${artifacts.length} artefacts trouvés`)
    if (artifacts.length > 0) {
      console.log(`   Premier artefact: ${artifacts[0].name} (${artifacts[0].type})`)
    }
    console.log()

    // Test 6: Récupération des personnages
    console.log('6️⃣ Test de récupération des personnages...')
    const characters = await CharacterModel.findAll({ limit: 5 })
    console.log(`✅ ${characters.length} personnages trouvés`)
    if (characters.length > 0) {
      console.log(`   Premier personnage: ${characters[0].name} (Visionnaire: ${characters[0].is_visionary})`)
    }
    console.log()

    // Test 7: Test de prison spécifique avec relations
    console.log('7️⃣ Test de récupération d\'une prison avec relations...')
    if (prisons.length > 0) {
      const prisonWithDetails = await PrisonModel.findById(prisons[0].id)
      if (prisonWithDetails) {
        console.log(`✅ Prison "${prisonWithDetails.name}" récupérée avec détails`)
        console.log(`   Factions: ${prisonWithDetails.factions?.length || 0}`)
        console.log(`   Artefacts: ${prisonWithDetails.artifacts?.length || 0}`)
      }
    }
    console.log()

    // Test 8: Statistiques d'une prison
    console.log('8️⃣ Test de récupération des statistiques...')
    if (prisons.length > 0) {
      const stats = await PrisonModel.getStats(prisons[0].id)
      if (stats) {
        console.log(`✅ Statistiques pour "${stats.name}":`)
        console.log(`   Population estimée: ${stats.population_estimate || 'Non définie'}`)
        console.log(`   Personnages dans la DB: ${stats.total_characters || 0}`)
        console.log(`   Visionnaires: ${stats.visionary_count || 0}`)
        console.log(`   Factions actives: ${stats.active_factions || 0}`)
        console.log(`   Artefacts: ${stats.artifacts_count || 0}`)
      }
    }
    console.log()

    console.log('🎉 Tous les tests sont passés avec succès !')
    console.log('🚀 L\'API est prête à être utilisée.')

  } catch (error) {
    console.error('💥 Erreur lors des tests:', error.message)
    console.error('Stack:', error.stack)
    process.exit(1)
  }
}

// Exécution des tests
runTests()