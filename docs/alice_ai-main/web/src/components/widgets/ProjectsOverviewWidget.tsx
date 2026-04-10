"use client";

import React, { useState, useEffect, useCallback } from 'react';
import useAuth from '../../hooks/useAuth';
import styles from '../../styles/widgets/Widget.module.css';

interface Project {
    _id: string;
    name: string;
    status: string;
    openTasksCount?: number;
}

const ProjectsOverviewWidget: React.FC = () => {
    const [projects, setProjects] = useState<Project[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const { fetchWithToken, isLoggedIn } = useAuth() || {};
    const backendApiUrl = process.env.NEXT_PUBLIC_BACKEND_API_URL;

    const fetchProjects = useCallback(async () => {
        if (!isLoggedIn || !fetchWithToken || !backendApiUrl) return;
        setIsLoading(true);
        try {
            const response = await fetchWithToken(`${backendApiUrl}/projects/dashboard`);
            if (response.ok) {
                const payload = await response.json();
                const items = Array.isArray(payload) ? payload : (payload?.data || []);
                setProjects(items);
            } else {
                console.error("Erreur chargement projets dashboard");
            }
        } catch (error) {
            console.error("Erreur fetchProjects:", error);
        } finally {
            setIsLoading(false);
        }
    }, [isLoggedIn, fetchWithToken, backendApiUrl]);

    useEffect(() => {
        fetchProjects();
    }, [fetchProjects]);

    return (
        <div className={styles.widget}>
            <h3>Projets en Cours</h3>
            {isLoading ? <p>Chargement des projets...</p> : (
                projects.length > 0 ? (
                    <ul>
                        {projects.map(project => (
                            <li key={project._id}>
                                <span className={styles.projectTitle}>{project.name}</span>
                                {typeof project.openTasksCount === 'number' && 
                                 <span className={styles.taskCount}> ({project.openTasksCount} tâches ouvertes)</span>}
                            </li>
                        ))}
                    </ul>
                ) : <p>Aucun projet actif.</p>
            )}
            {/* <button>Voir tous les projets</button> */}
        </div>
    );
};
export default ProjectsOverviewWidget;