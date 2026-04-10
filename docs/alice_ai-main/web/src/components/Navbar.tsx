"use client";

import Link from 'next/link';
import useAuth from '../hooks/useAuth';
import styles from '../styles/Navbar.module.css'; // Créez ce fichier CSS

function Navbar() {
    const { isLoggedIn, user, logout, isLoading } = useAuth();

    return (
        <nav className={styles.navbar}>
            <Link href="/dashboard" legacyBehavior><a className={styles.brand}>Alice</a></Link>
            <ul className={styles.navLinks}>
                {/* Afficher Connexion/Inscription si NON connecté et NON en chargement */}
                {!isLoading && !isLoggedIn && (
                    <>
                        <li><Link href="/login" legacyBehavior><a className={styles.navLink}>Connexion</a></Link></li>
                        <li><Link href="/register" legacyBehavior><a className={styles.navLink}>Inscription</a></Link></li>
                    </>
                )}
                {/* Afficher les liens utilisateur si connecté */}
                {isLoggedIn && user && (
                    <>
                        <li><Link href="/dashboard" className={styles.navLink}>Tableau de bord</Link></li>
                        <li><Link href="/chat" className={styles.navLink}>Chat</Link></li>
                        <li><Link href="/profile" className={styles.navLink}>Profil</Link></li>
                        <li><Link href="/about-alice" className={styles.navLink}>À Propos</Link></li>
                        <li><button onClick={logout} className={styles.navButton}>Déconnexion</button></li>
                    </>
                )}
            </ul>
        </nav>
    );
}

export default Navbar;