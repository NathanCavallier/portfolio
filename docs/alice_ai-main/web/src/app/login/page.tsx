"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import AuthForm from '../../components/AuthForm';
import useAuth from '../../hooks/useAuth';
import styles from '@/styles/AuthPage.module.css'; // Créez ce fichier CSS

export default function LoginPage() {
    const { login, isLoggedIn, isLoading: authLoading } = useAuth();
    const router = useRouter();
    const [serverError, setServerError] = useState('');

    useEffect(() => {
        if (isLoggedIn && !authLoading) {
            router.push('/dashboard'); // Redirige si déjà connecté
        }
    }, [isLoggedIn, authLoading, router]);

    interface LoginCredentials {
        email: string;
        password: string;
    }

    interface LoginResult {
        success: boolean;
        message?: string;
    }

    const handleLogin = async (credentials: LoginCredentials): Promise<void> => {
        setServerError('');
        // If login returns void, just call it and handle errors via context or side effects
        try {
            await login(credentials.email, credentials.password);
        } catch (error: any) {
            setServerError(error?.message || 'Échec de la connexion. Vérifiez vos identifiants.');
        }
    };
    
    if (authLoading && !isLoggedIn) return <p>Chargement...</p>; // Ou un spinner

    return (
        <div className={styles.authPageContainer}>
            <AuthForm
                formType="login"
                onSubmit={handleLogin}
                isLoading={authLoading}
                serverError={serverError}
            />
        </div>
    );
}