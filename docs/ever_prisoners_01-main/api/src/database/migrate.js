import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { query } from './connection.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export async function runMigrations() {
  console.log('🔄 Démarrage des migrations...')
  
  try {
    // Lire le fichier de schéma
    const schemaPath = path.join(__dirname, '../../../database/schema.sql')
    const schema = fs.readFileSync(schemaPath, 'utf8')
    
    // Exécuter le schéma (création des tables)
    await query(schema)
    console.log('✅ Schéma de base de données créé avec succès')
    
    return true
  } catch (error) {
    console.error('❌ Erreur lors des migrations:', error.message)
    throw error
  }
}

export async function seedDatabase() {
  console.log('🌱 Insertion des données initiales...')
  
  try {
    // Lire le fichier de données initiales
    const seedPath = path.join(__dirname, '../../../database/seed_data.sql')
    const seedData = fs.readFileSync(seedPath, 'utf8')
    
    // Diviser en requêtes individuelles et les exécuter
    const statements = seedData
      .split(';')
      .filter(statement => statement.trim().length > 0)
    
    for (const statement of statements) {
      if (statement.trim()) {
        await query(statement.trim())
      }
    }
    
    console.log('✅ Données initiales insérées avec succès')
    return true
  } catch (error) {
    console.error('❌ Erreur lors de l\'insertion des données:', error.message)
    throw error
  }
}

export async function checkDatabaseExists() {
  try {
    const result = await query('SELECT NOW() as current_time')
    console.log('✅ Base de données accessible:', result.rows[0].current_time)
    return true
  } catch (error) {
    console.error('❌ Base de données inaccessible:', error.message)
    return false
  }
}

// Fonction de setup complète
export async function setupDatabase() {
  console.log('🚀 Setup complet de la base de données...')
  
  try {
    // Vérifier la connexion
    const isAccessible = await checkDatabaseExists()
    if (!isAccessible) {
      throw new Error('Impossible de se connecter à la base de données')
    }
    
    // Exécuter les migrations
    await runMigrations()
    
    // Insérer les données initiales
    await seedDatabase()
    
    console.log('🎉 Base de données Ever Prisoners configurée avec succès!')
    return true
  } catch (error) {
    console.error('💥 Échec du setup de la base de données:', error.message)
    throw error
  }
}

// Alias pour initializeDatabase
export async function initializeDatabase() {
  return await setupDatabase()
}