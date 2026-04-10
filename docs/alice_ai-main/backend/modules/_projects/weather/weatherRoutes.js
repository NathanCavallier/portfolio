// backend/modules/projects/weather/weatherRoutes.js
import { Router } from 'express';
import { getDashboardWeather, getForecastWeather } from './weatherController.js';
import { protect } from '../../../middlewares/authMiddleware.js'; // Protéger si l'info est liée à l'utilisateur

const router = Router();

// Endpoint pour le widget météo du dashboard
// Peut être protégé si la localisation est basée sur les préférences utilisateur
router.get('/dashboard', protect, getDashboardWeather);

// Optionnel: Route pour les prévisions
router.get('/forecast', protect, getForecastWeather);

export default router;