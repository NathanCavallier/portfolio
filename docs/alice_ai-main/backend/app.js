// backend/app.js
import dotenv from 'dotenv' // S'assurer que les variables d'env sont chargées
dotenv.config(); 
import express, { json, urlencoded } from 'express';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import swaggerJsdoc from 'swagger-jsdoc';
import { registerComponentsSchemas } from './docs/swaggerSchemas.js';

import authRoutes from './routes/authRoutes.js';
import chatRoutes from './routes/chatRoutes.js';
import weatherRoutes from './modules/_projects/weather/weatherRoutes.js'; // Importez le routeur météo
import noteRoutes from './modules/notes/noteRoutes.js'; // Importez le routeur des notes
import taskRoutes from './modules/tasks/taskRoutes.js';
import projectRoutes from './modules/project/projectRoutes.js';
import sentimentRoutes from './routes/sentimentRoutes.js';
import emotionsRoutes from './routes/emotionsRoutes.js';

const app = express();

// Swagger/OpenAPI configuration
const swaggerOptions = {
    definition: registerComponentsSchemas({
        openapi: '3.0.3',
        info: {
            title: 'Alice API',
            version: '1.0.0',
            description: 'Documentation de l\'API Alice (auth, chat, notes, tâches, projets, météo)'
        },
        servers: [
            { url: process.env.API_BASE_URL || 'http://localhost:5002/api', description: 'Local' }
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT'
                }
            }
        },
        security: [{ bearerAuth: [] }]
    }),
    apis: [
        './routes/*.js',
        './modules/**/**Routes.js',
        './modules/**/*.js',
        './controllers/*.js'
    ]
};
const swaggerSpec = swaggerJsdoc(swaggerOptions);

// Middlewares
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000', // Utilisez une variable d'env pour l'URL du frontend
    credentials: true,
}));
app.use(json()); // Pour parser les corps de requête JSON
app.use(urlencoded({ extended: false })); // Pour parser les formulaires URL-encoded

// Routes
app.get('/', (req, res) => { // Route de test
    res.send('API Alice est en cours d\'exécution... (Configurée dans app.js)');
});

/**
 * @swagger
 * /health:
 *   get:
 *     summary: Vérification de santé de l'API
 *     tags: [System]
 *     responses:
 *       200:
 *         description: Statut de santé
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: ok
 *                 uptime:
 *                   type: number
 *                   description: Uptime en secondes
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 */
app.get('/health', (req, res) => {
    res.json({ status: 'ok', uptime: process.uptime(), timestamp: new Date().toISOString() });
});
app.use('/api/auth', authRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/projects/weather', weatherRoutes); // Utilisez le routeur météo
app.use('/api/notes', noteRoutes); // Utilisez le routeur des notes
app.use('/api/tasks', taskRoutes); // Utilisez le routeur des tâches
app.use('/api/projects', projectRoutes); // Utilisez le routeur des projets
app.use('/api/sentiment', sentimentRoutes); // Analyse d'émotion
app.use('/api/emotions', emotionsRoutes); // Métadonnées émotions
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Gestionnaire de route non trouvée (404) - doit être après toutes les routes
app.use((req, res, next) => {
    const error = new Error(`Non trouvé - ${req.originalUrl}`);
    res.status(404);
    next(error);
});

// Gestionnaire d'erreurs global (doit être le dernier middleware)
app.use((err, req, res, next) => {
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    res.status(statusCode);
    console.error("Error stack:", err.stack); // Log plus détaillé pour le débogage
    res.json({
        message: err.message,
        // En mode développement, on peut vouloir afficher la stack trace
        stack: process.env.NODE_ENV === 'production' ? '🥞' : err.stack,
    });
});

export default app;