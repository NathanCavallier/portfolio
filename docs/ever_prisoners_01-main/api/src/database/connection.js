import pg from 'pg'
import { config } from 'dotenv'

config()

const { Pool } = pg

// Configuration de la base de données
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME || 'ever_prisoners',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || '',
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
  max: 20, // Nombre max de connexions
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
}

// Pool de connexions PostgreSQL
export const pool = new Pool(dbConfig)

// Test de connexion au démarrage
pool.on('connect', () => {
  console.log('🗄️  Connexion PostgreSQL établie')
})

pool.on('error', (err) => {
  console.error('❌ Erreur PostgreSQL:', err.message)
})

// Fonction utilitaire pour exécuter des requêtes
export const query = async (text, params) => {
  const start = Date.now()
  try {
    const result = await pool.query(text, params)
    const duration = Date.now() - start
    console.log('📊 Requête executée', { text: text.substring(0, 50), duration, rows: result.rowCount })
    return result
  } catch (error) {
    console.error('❌ Erreur requête SQL:', error.message)
    throw error
  }
}

// Fermeture propre des connexions
export const closePool = async () => {
  await pool.end()
  console.log('🔒 Pool PostgreSQL fermé')
}

// Fonction de test de connexion
export const testConnection = async () => {
  try {
    const result = await query('SELECT NOW() as current_time, version() as pg_version')
    console.log('✅ Test de connexion réussi')
    console.log(`   Temps actuel: ${result.rows[0].current_time}`)
    console.log(`   Version PostgreSQL: ${result.rows[0].pg_version.split(' ')[0]} ${result.rows[0].pg_version.split(' ')[1]}`)
    return true
  } catch (error) {
    console.error('❌ Test de connexion échoué:', error.message)
    throw error
  }
}

export default pool