// backend/modules/projects/weather/weatherController.js
import getWeatherData from './weatherApiService.js'; // Ajustez le chemin si nécessaire


// Optionnel: endpoint pour les prévisions si vous voulez un widget plus complet
export async function getForecastWeather(req, res) {
    const location = req.query.location || 'Paris';
    const days = req.query.days || 3; // Nombre de jours de prévision

    try {
        // 'forecast.json' inclut aussi la météo actuelle
        const forecastData = await getWeatherData(`forecast.json&days=${days}`, location);
        // Vous pouvez formater forecastData.forecast.forecastday ici
        res.json(forecastData); // Pour l'instant, renvoyer tout
    } catch (error) {
        console.error("Erreur dans getForecastWeather controller:", error.message);
        res.status(500).json({ message: error.message || "Erreur lors de la récupération des prévisions météo." });
    }
}


export async function getDashboardWeather (req, res) {
    // Pour l'instant, utilisons une ville par défaut ou celle de l'utilisateur si stockée
    // Plus tard, vous pourrez récupérer la localisation de req.user.preferences.location par exemple
    const location = req.query.location || 'Paris'; // Prend la localisation de la query ou Paris par défaut

    try {
        const currentWeatherData = await getWeatherData('current.json', location);

        // Formater les données pour le widget du dashboard
        const dashboardData = {
            locationName: currentWeatherData.location.name,
            region: currentWeatherData.location.region,
            country: currentWeatherData.location.country,
            localtime: currentWeatherData.location.localtime,
            temp_c: currentWeatherData.current.temp_c,
            temp_f: currentWeatherData.current.temp_f,
            condition: {
                text: currentWeatherData.current.condition.text,
                icon: currentWeatherData.current.condition.icon, // URL de l'icône (ex: //cdn.weatherapi.com/weather/64x64/day/113.png)
                code: currentWeatherData.current.condition.code,
            },
            wind_kph: currentWeatherData.current.wind_kph,
            humidity: currentWeatherData.current.humidity,
            feelslike_c: currentWeatherData.current.feelslike_c,
        };

        res.json(dashboardData);
    } catch (error) {
        console.error("Erreur dans getDashboardWeather controller:", error.message);
        res.status(500).json({ message: error.message || "Erreur lors de la récupération des données météo pour le dashboard." });
    }
}
