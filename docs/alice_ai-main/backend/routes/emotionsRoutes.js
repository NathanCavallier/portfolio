// backend/routes/emotionsRoutes.js
import { Router } from 'express';
import { getEmotionMapping, listEmotions } from '../../shared/getEmotionMapping.js';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Emotions
 *   description: Métadonnées des émotions supportées
 */

/**
 * @swagger
 * /emotions:
 *   get:
 *     summary: Liste des émotions supportées et leur mapping
 *     tags: [Emotions]
 *     responses:
 *       200:
 *         description: Mapping des émotions
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 emotions:
 *                   type: array
 *                   items: { type: string }
 *                 mapping:
 *                   type: object
 *                   additionalProperties: { type: object }
 */
router.get('/', (req, res) => {
  const mapping = getEmotionMapping();
  res.json({ emotions: listEmotions(), mapping });
});

export default router;
