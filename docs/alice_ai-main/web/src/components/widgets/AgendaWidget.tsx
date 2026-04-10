"use client";
import React from 'react';
import styles from '../../styles/widgets/Widget.module.css';

const AgendaWidget: React.FC = () => {
    // Simulation - Dans une vraie app, fetcher depuis une API de calendrier
    const prochainsEvenements = [
        { id: 1, title: "Réunion équipe projet Alice", time: "10:00" },
        { id: 2, title: "Appel avec Client X", time: "14:30" },
        { id: 3, title: "Cours de Yoga", time: "18:00" },
    ];

    return (
        <div className={styles.widget}>
            <h3>Prochains Événements</h3>
            {prochainsEvenements.length > 0 ? (
                <ul>
                    {prochainsEvenements.map(event => (
                        <li key={event.id}>
                            <span className={styles.eventTime}>{event.time}</span> - <span className={styles.eventTitle}>{event.title}</span>
                        </li>
                    ))}
                </ul>
            ) : (
                <p>Aucun événement prévu pour aujourd'hui.</p>
            )}
            {/* <button>Voir l'agenda complet</button> */}
        </div>
    );
};
export default AgendaWidget;