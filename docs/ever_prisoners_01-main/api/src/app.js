import express from 'express'
import cors from 'cors'
import { createHandler } from 'graphql-http/lib/use/express'
import { buildSchema } from 'graphql'
import { readFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

// Import des modèles et utilitaires
import { initializeDatabase } from './database/migrate.js'
import * as resolvers from './graphql/resolvers.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

// Configuration
const PORT = process.env.PORT || 4000
const NODE_ENV = process.env.NODE_ENV || 'development'

// Création de l'application Express
const app = express()

// Middlewares
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}))

app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true }))

// Logger pour le développement
if (NODE_ENV === 'development') {
  app.use((req, res, next) => {
    const timestamp = new Date().toISOString()
    console.log(`📡 [${timestamp}] ${req.method} ${req.url}`)
    next()
  })
}

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    environment: NODE_ENV,
    version: '1.0.0'
  })
})

// Chargement du schéma GraphQL
const schemaPath = join(__dirname, 'graphql', 'schema.graphql')
let typeDefs
try {
  typeDefs = readFileSync(schemaPath, 'utf8')
} catch (error) {
  console.error('❌ Erreur lors du chargement du schéma GraphQL:', error.message)
  process.exit(1)
}

// Construction du schéma GraphQL
const schema = buildSchema(typeDefs)

// Configuration du handler GraphQL
app.all('/graphql', createHandler({
  schema,
  rootValue: resolvers,
  graphiql: NODE_ENV === 'development',
  context: (req) => ({
    req,
    user: req.user, // Pour l'authentification future
  })
}))

// Route d'information sur l'API
app.get('/api/info', (req, res) => {
  res.json({
    name: 'Ever Prisoners API',
    description: 'API GraphQL pour l\'univers transmédia Ever Prisoners',
    version: '1.0.0',
    endpoints: {
      graphql: '/graphql',
      graphiql: NODE_ENV === 'development' ? '/graphql' : null,
      health: '/health'
    },
    database: {
      status: 'connected',
      type: 'PostgreSQL'
    }
  })
})

// Middleware de gestion des erreurs
app.use((error, req, res, next) => {
  console.error('💥 Erreur serveur:', error)
  
  const isDev = NODE_ENV === 'development'
  
  res.status(error.status || 500).json({
    error: {
      message: error.message || 'Erreur interne du serveur',
      ...(isDev && { 
        stack: error.stack,
        details: error 
      })
    }
  })
})

// Middleware pour les routes non trouvées
app.use('*', (req, res) => {
  res.status(404).json({
    error: {
      message: 'Route non trouvée',
      path: req.originalUrl,
      availableEndpoints: ['/graphql', '/health', '/api/info']
    }
  })
})

// Fonction de démarrage du serveur
async function startServer() {
  try {
    console.log('🚀 Démarrage du serveur Ever Prisoners API...')
    
    // Initialisation de la base de données
    console.log('📊 Test de connexion à la base de données...')
    const { testConnection } = await import('./database/connection.js')
    await testConnection()
    console.log('✅ Connexion base de données OK')
    
    // Démarrage du serveur
    const server = app.listen(PORT, () => {
      console.log(`🌟 Serveur démarré avec succès !`)
      console.log(`📡 GraphQL endpoint: http://localhost:${PORT}/graphql`)
      if (NODE_ENV === 'development') {
        console.log(`🔍 GraphiQL interface: http://localhost:${PORT}/graphql`)
      }
      console.log(`❤️  Health check: http://localhost:${PORT}/health`)
      console.log(`ℹ️  API info: http://localhost:${PORT}/api/info`)
      console.log(`🌍 Environnement: ${NODE_ENV}`)
    })
    
    // Gestion gracieuse de l'arrêt
    process.on('SIGTERM', () => {
      console.log('🛑 Signal SIGTERM reçu, arrêt du serveur...')
      server.close(() => {
        console.log('✅ Serveur arrêté proprement')
        process.exit(0)
      })
    })
    
    process.on('SIGINT', () => {
      console.log('🛑 Signal SIGINT reçu, arrêt du serveur...')
      server.close(() => {
        console.log('✅ Serveur arrêté proprement')
        process.exit(0)
      })
    })
    
  } catch (error) {
    console.error('💥 Erreur lors du démarrage du serveur:', error)
    process.exit(1)
  }
}

// Démarrage si ce fichier est exécuté directement
if (import.meta.url === `file://${process.argv[1]}`) {
  startServer()
}

export default app
export { startServer }