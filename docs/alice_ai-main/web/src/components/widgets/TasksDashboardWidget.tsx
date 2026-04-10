"use client";

import React, { useState, useEffect, useCallback } from 'react';
import useAuth from '../../hooks/useAuth';
import WidgetCapsule from './WidgetCapsule';
import { FiCheckSquare } from 'react-icons/fi';
import styles from '../../styles/widgets/Widget.module.css'; // Un CSS commun pour les widgets
import { useRouter } from 'next/navigation'; // Pour la navigation, si besoin d'ajouter une tâche

interface Task {
    _id: string;
    title: string;
    isCompleted: boolean;
    dueDate?: string;
    priority?: string;
}

const TasksDashboardWidget: React.FC = () => {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const { fetchWithToken, isLoggedIn } = useAuth() || {};
    const backendApiUrl = process.env.NEXT_PUBLIC_BACKEND_API_URL;

    const router = useRouter(); // Pour la navigation, par exemple pour ajouter une tâche

    const fetchTasks = useCallback(async () => {
        if (!isLoggedIn || !fetchWithToken || !backendApiUrl) return;
        setIsLoading(true);
        try {
            const response = await fetchWithToken(`${backendApiUrl}/tasks/dashboard`);
            if (response.ok) {
                const payload = await response.json();
                const items = Array.isArray(payload) ? payload : (payload?.data || []);
                setTasks(items);
            } else {
                console.error("Erreur de chargement des tâches du dashboard");
                setTasks([]); // Vider en cas d'erreur pour éviter d'afficher d'anciennes données
            }
        } catch (error) {
            console.error("Erreur fetchTasks:", error);
            setTasks([]);
        } finally {
            setIsLoading(false);
        }
    }, [isLoggedIn, fetchWithToken, backendApiUrl]);

    useEffect(() => {
        fetchTasks();
    }, [fetchTasks]);

    const handleToggleComplete = async (taskId: string, currentStatus: boolean) => {
        if (!fetchWithToken || !backendApiUrl) return;
        try {
            await fetchWithToken(`${backendApiUrl}/tasks/${taskId}`, {
                method: 'PUT',
                body: JSON.stringify({ isCompleted: !currentStatus }),
            });
            // Re-fetch pour mettre à jour la liste, ou mettre à jour l'état localement
            fetchTasks(); // Simple re-fetch pour cet exemple
        } catch (error) {
            console.error("Erreur de mise à jour de la tâche:", error);
        }
    };

    return (
        <div className={styles.widget}>
            <h3>Tâches du Jour / Urgentes</h3>
            <WidgetCapsule
                title="Tâches du Jour / Urgentes"
                isLoading={isLoading}
                error={isLoading ? null : "Erreur de chargement des tâches"}
                onRetry={fetchTasks}
                icon={<FiCheckSquare />}
            >
                {tasks.length === 0 ? (
                    <p className="text-gray-500">Aucune tâche à afficher pour le moment.</p>
                ) : (
                    <ul className="space-y-2">
                        {tasks.map((task) => (
                            <li key={task._id} className={`flex items-center justify-between p-2 rounded-lg ${task.isCompleted ? 'bg-green-100' : 'bg-white'} shadow-sm`}>
                                <div className="flex items-center">
                                    <input
                                        type="checkbox"
                                        checked={task.isCompleted}
                                        onChange={() => handleToggleComplete(task._id, task.isCompleted)}
                                        className="mr-2"
                                        aria-label={`Marquer la tâche "${task.title}" comme ${task.isCompleted ? 'incomplète' : 'complète'}`}
                                    />
                                    <span className={`${task.isCompleted ? 'line-through text-gray-500' : ''}`}>
                                        {task.title} {task.dueDate && `- Due: ${new Date(task.dueDate).toLocaleDateString()}`}
                                    </span>
                                </div>
                                {task.priority && <span className={`text-xs font-semibold ${task.priority === 'high' ? 'text-red-600' : task.priority === 'medium' ? 'text-yellow-600' : 'text-green-600'}`}>{task.priority}</span>}
                            </li>
                        ))}
                    </ul>
                )}
            </WidgetCapsule>
            {/* Optionnel : un bouton pour ajouter une tâche */}
            <button onClick={() => router.push('/tasks/new')}>Ajouter une tâche</button>
        </div>
    );
};

export default TasksDashboardWidget;