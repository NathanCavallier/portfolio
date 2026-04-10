"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import AuthForm from '../../components/AuthForm';
import useAuth from '../../hooks/useAuth';
import styles from '../../styles/AuthPage.module.css'; // Réutiliser le même style

export default function RegisterPage() {
    const { register, isLoggedIn, isLoading: authLoading } = useAuth();
    const router = useRouter();
    const [serverError, setServerError] = useState('');

    useEffect(() => {
        if (isLoggedIn && !authLoading) {
            router.push('/dashboard'); // Redirige si déjà connecté
        }
    }, [isLoggedIn, authLoading, router]);

    interface RegisterResult {
        success: boolean;
        message?: string;
    }

    const handleRegister = async (data: { email: string; password: string; username?: string }): Promise<void> => {
        setServerError('');
        const username = data.username ?? '';
        const result: RegisterResult = await register(username, data.email, data.password);
        if (!result.success) {
            setServerError(result.message || "Échec de l'inscription. Veuillez réessayer.");
        }
    };

    if (authLoading && !isLoggedIn) return <p>Chargement...</p>;

    return (
        <div className={styles.authPageContainer}>
            <AuthForm
                formType="register"
                onSubmit={handleRegister}
                isLoading={authLoading}
                serverError={serverError}
            />
        </div>
    );
}