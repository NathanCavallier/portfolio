// src/components/dashboard/WeatherWidget.tsx
"use client";

import React, { useState, useEffect, useCallback } from 'react';
import useAuth from '../../hooks/useAuth'; // Ajustez le chemin
import styles from '../../styles/Dashboard.module.css'; // Ou un CSS spécifique au widget

interface WeatherData {
    locationName: string;
    region: string;
    country: string;
    localtime: string;
    temp_c: number;
    condition: {
        text: string;
        icon: string; // URL de l'icône
        code: number;
    };
    wind_kph: number;
    humidity: number;
    feelslike_c: number;
}

const WeatherWidget: React.FC = () => {
    const { fetchWithToken, user } = useAuth() || {}; // S'assurer que useAuth retourne quelque chose ou gérer le cas undefined
    const [weather, setWeather] = useState<WeatherData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const backendApiUrl = process.env.NEXT_PUBLIC_BACKEND_API_URL;

    const fetchWeatherData = useCallback(async () => {
        if (!fetchWithToken || !backendApiUrl) {
            setError("Configuration client incorrecte pour la météo.");
            setIsLoading(false);
            return;
        }
        // Plus tard, vous pourrez utiliser user.preferences.location
        const locationParam = "Paris"; // Pour l'instant, ou essayez de le rendre dynamique

        try {
            setIsLoading(true);
            setError(null);
            const response = await fetchWithToken(`${backendApiUrl}/projects/weather/dashboard?location=${locationParam}`);
            if (!response.ok) {
                const errData = await response.json().catch(() => ({ message: `Erreur HTTP ${response.status}`}));
                throw new Error(errData.message || `Erreur lors de la récupération de la météo: ${response.statusText}`);
            }
            const data: WeatherData = await response.json();
            setWeather(data);
        } catch (err: any) {
            console.error("Erreur WeatherWidget:", err);
            setError(err.message || "Impossible de charger les données météo.");
        } finally {
            setIsLoading(false);
        }
    }, [fetchWithToken, backendApiUrl]); // user peut être ajouté si la localisation en dépend

    useEffect(() => {
        fetchWeatherData();
    }, [fetchWeatherData]);

    if (isLoading) {
        return <div className={styles.widget}><h3>Météo</h3><p>Chargement...</p></div>;
    }

    if (error) {
        return <div className={styles.widget}><h3>Météo</h3><p style={{ color: 'red' }}>Erreur: {error}</p><button onClick={fetchWeatherData}>Réessayer</button></div>;
    }

    if (!weather) {
        return <div className={styles.widget}><h3>Météo</h3><p>Aucune donnée météo disponible.</p></div>;
    }

    return (
        <div className={styles.widget}>
            <h3>Météo à {weather.locationName}</h3>
            <div className={styles.weatherInfo}>
                <img src={weather.condition.icon.startsWith('//') ? `https:${weather.condition.icon}`: weather.condition.icon} alt={weather.condition.text} className={styles.weatherIcon} />
                <div className={styles.weatherTemp}>{weather.temp_c}°C</div>
                <div className={styles.weatherCondition}>{weather.condition.text}</div>
            </div>
            <p>Ressenti: {weather.feelslike_c}°C</p>
            <p>Humidité: {weather.humidity}%</p>
            <p>Vent: {weather.wind_kph} km/h</p>
            {/* <p><small>Dernière mise à jour: {new Date(weather.localtime).toLocaleTimeString()}</small></p> */}
        </div>
    );
};

export default WeatherWidget;