// src/components/dashboard/QuickNoteWidget.tsx
"use client";

import React, { useState, useEffect, useCallback } from 'react';
import useAuth from '../../hooks/useAuth';
import styles from '../../styles/Dashboard.module.css'; // Ou un CSS spécifique

interface Note {
    _id?: string; // L'ID de MongoDB
    id?: string; // Si vous utilisez un ID client temporaire
    content: string;
    createdAt: string | Date; // Peut être string de l'API, puis converti en Date
    isQuickNote?: boolean;
}

const QuickNoteWidget: React.FC = () => {
    const { fetchWithToken, user } = useAuth() || {};
    const [newNoteContent, setNewNoteContent] = useState('');
    const [recentNotes, setRecentNotes] = useState<Note[]>([]);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const backendApiUrl = process.env.NEXT_PUBLIC_BACKEND_API_URL;

    const fetchRecentNotes = useCallback(async () => {
        if (!fetchWithToken || !backendApiUrl) return;
        try {
            const response = await fetchWithToken(`${backendApiUrl}/notes/dashboard-recent?limit=3`);
            if (response.ok) {
                const payload = await response.json();
                // Nouveau format { data, meta } ou ancien tableau direct
                const notes = Array.isArray(payload) ? payload : (payload?.data || []);
                setRecentNotes(notes.map((note: Note) => ({ ...note, createdAt: new Date(note.createdAt) })));
            } else {
                console.error("Erreur lors de la récupération des notes récentes");
            }
        } catch (err) {
            console.error("Erreur fetchRecentNotes:", err);
        }
    }, [fetchWithToken, backendApiUrl]);

    useEffect(() => {
        fetchRecentNotes();
    }, [fetchRecentNotes]);

    const handleSubmitNote = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!newNoteContent.trim() || !fetchWithToken || !backendApiUrl) return;

        setIsSubmitting(true);
        setError(null);
        try {
            const response = await fetchWithToken(`${backendApiUrl}/notes/quick`, {
                method: 'POST',
                body: JSON.stringify({ content: newNoteContent }),
            });
            if (!response.ok) {
                const errData = await response.json().catch(() => ({message: "Erreur d'ajout"}));
                throw new Error(errData.message || "Impossible d'ajouter la note.");
            }
            // const savedNote = await response.json(); // La nouvelle note
            setNewNoteContent(''); // Vider le champ
            fetchRecentNotes(); // Recharger les notes récentes pour inclure la nouvelle
        } catch (err: any) {
            setError(err.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className={styles.widget}>
            <h3>Note Rapide</h3>
            <form onSubmit={handleSubmitNote}>
                <textarea
                    value={newNoteContent}
                    onChange={(e) => setNewNoteContent(e.target.value)}
                    placeholder="Votre pensée du moment..."
                    rows={3}
                    className={styles.quickNoteTextarea}
                    disabled={isSubmitting}
                />
                <button type="submit" disabled={isSubmitting || !newNoteContent.trim()} className={styles.quickNoteButton}>
                    {isSubmitting ? "Ajout..." : "Ajouter Note"}
                </button>
                {error && <p className={styles.widgetError}>{error}</p>}
            </form>
            <div className={styles.recentNotes}>
                <h4>Notes Récentes :</h4>
                {recentNotes.length > 0 ? (
                    <ul>
                        {recentNotes.map(note => (
                            <li key={note._id || note.id}>
                                {note.content.substring(0, 50)}{note.content.length > 50 ? "..." : ""}
                                {/* <small> - {new Date(note.createdAt).toLocaleDateString()}</small> */}
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p>Aucune note récente.</p>
                )}
            </div>
        </div>
    );
};

export default QuickNoteWidget;