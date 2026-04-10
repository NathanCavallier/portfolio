// backend/services/weatherApiService.js
import axios from 'axios';
import dotenv from 'dotenv';
dotenv.config();

/**
 * Service pour interagir avec l'API Météo.
 * @module weatherApiService
 * @requires axios
 * @description Ce service permet de récupérer les données météo en utilisant l'API WeatherAPI.
 * Il utilise axios pour effectuer les requêtes HTTP et gère les erreurs de manière appropriée.
 * @example
 * import weatherApiService from './weatherApiService';
 *
 */


async function getWeatherData(endpoint, locationQuery) {
    const apiKey = process.env.WEATHER_API_KEY;
    const baseUrl = process.env.WEATHER_API_BASE_URL;

    if (!apiKey) {
        throw new Error("Clé API Météo non configurée.");
    }
    if (!baseUrl) {
        throw new Error("URL de base de l'API Météo non configurée.");
    }

    const url = `${baseUrl}/${endpoint}?key=${apiKey}&q=${encodeURIComponent(locationQuery)}&aqi=no`; // aqi=no pour ne pas avoir les données de qualité de l'air ici

    try {
        console.log(`Appel à WeatherAPI: ${url}`);
        const response = await axios.get(url);
        return response.data;
    } catch (error) {
        console.error(`Erreur lors de l'appel à WeatherAPI (${url}):`, error.response ? error.response.data : error.message);
        if (error.response && error.response.data && error.response.data.error) {
            throw new Error(`Erreur WeatherAPI: ${error.response.data.error.message}`);
        }
        throw new Error("Impossible de récupérer les données météo.");
    }
}

export default getWeatherData;