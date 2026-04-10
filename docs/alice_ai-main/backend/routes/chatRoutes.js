import { Router } from 'express';
import { handleChatMessage, getChatHistory } from '../controllers/chatController.js';
import { protect } from '../middlewares/authMiddleware.js';
import { authorizeRoles } from '../middlewares/roleMiddleware.js';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Chat
 *   description: Interaction temps réel avec Alice
 */

/**
 * @swagger
 * /chat:
 *   post:
 *     summary: Envoyer un message utilisateur et recevoir la réponse d'Alice
 *     tags: [Chat]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [message]
 *             properties:
 *               message:
 *                 type: string
 *     responses:
 *       201:
 *         description: Messages traités
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message: { type: string }
 *                 userMessage: { $ref: '#/components/schemas/ChatMessage' }
 *                 aliceReply: { $ref: '#/components/schemas/ChatMessage' }
 *       400:
 *         description: Requête invalide
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       500:
 *         description: Erreur serveur
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */

/**
 * @swagger
 * /chat/history:
 *   get:
 *     summary: Récupérer l'historique des messages de l'utilisateur
 *     tags: [Chat]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Historique des messages
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/ChatMessage'
 *       500:
 *         description: Erreur serveur
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */

// Exemple : seules les personnes avec le rôle "user" ou "admin" peuvent envoyer un message
router.post('/', protect, authorizeRoles('user', 'admin'), handleChatMessage);

// Exemple : seules les personnes avec le rôle "admin" peuvent voir tout l'historique
router.get('/history', protect, getChatHistory);

export default router;