// backend/routes/sentimentRoutes.js
import { Router } from 'express';
import { analyzeSentiment } from '../controllers/sentimentController.js';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Sentiment
 *   description: Analyse simple d'émotion / sentiment de texte.
 */
/**
 * @swagger
 * /sentiment:
 *   post:
 *     summary: Analyser le texte et retourner une émotion heuristique
 *     tags: [Sentiment]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [text]
 *             properties:
 *               text:
 *                 type: string
 *     responses:
 *       200:
 *         description: Résultat de l'analyse
 *       400:
 *         description: Requête invalide
 *       500:
 *         description: Erreur serveur
 */
router.post('/', analyzeSentiment);

export default router;
