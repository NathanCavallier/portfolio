"use client";

import { useState } from 'react';
import styles from '../styles/AuthForm.module.css'; // Créez ce fichier CSS
import { FormEvent } from 'react';
import React from 'react'; 
// Importer les icônes si nécessaire
import { FaEye, FaEyeSlash } from 'react-icons/fa'; // Pour l'icône de mot de passe

type AuthFormProps = {
    formType: 'login' | 'register';
    onSubmit: (data: { email: string; password: string; username?: string }) => void;
    isLoading: boolean;
    serverError?: string;
};

const AuthForm = ({
    formType, // 'login' ou 'register'
    onSubmit,
    isLoading,
    serverError
}: AuthFormProps) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [username, setUsername] = useState(''); // Seulement pour l'inscription
    const [showPassword, setShowPassword] = useState(false);
    // Types pour les données de formulaire

    interface RegisterFormData {
        username: string;
        email: string;
        password: string;
    }

    interface LoginFormData {
        email: string;
        password: string;
    }

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (formType === 'register') {
            onSubmit({ username, email, password } as RegisterFormData);
        } else {
            onSubmit({ email, password } as LoginFormData);
        }
    };

    return (
        <form onSubmit={handleSubmit} className={styles.authForm}>
            <h2>{formType === 'login' ? 'Connexion' : 'Inscription'}</h2>
            
            {serverError && <p className={styles.errorText}>{serverError}</p>}

            {formType === 'register' && (
                <div className={styles.formGroup}>
                    <label htmlFor="username">Nom d'utilisateur</label>
                    <input
                        type="text"
                        id="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                        disabled={isLoading}
                    />
                </div>
            )}
            <div className={styles.formGroup}>
                <label htmlFor="email">Email</label>
                <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    disabled={isLoading}
                />
            </div>
            <div className={styles.formGroup}>
                <label htmlFor="password">Mot de passe</label>
                <div style={{ position: 'relative' }}>
                    <input
                        type={showPassword ? "text" : "password"}
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        disabled={isLoading}
                        style={{ paddingRight: '2.5rem' }}
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        style={{
                            position: 'absolute',
                            right: '0.5rem',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            padding: 0
                        }}
                        tabIndex={-1}
                        aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                        disabled={isLoading}
                    >
                        {showPassword ? <FaEyeSlash style={{ color: 'gray' }} size={20} /> : <FaEye style={{ color: 'gray' }} size={20} />}
                    </button>
                </div>
            </div>
            <button type="submit" disabled={isLoading} className={styles.submitButton}>
                {isLoading ? 'Chargement...' : (formType === 'login' ? 'Se connecter' : "S'inscrire")}
            </button>
        </form>
    );
};

export default AuthForm;