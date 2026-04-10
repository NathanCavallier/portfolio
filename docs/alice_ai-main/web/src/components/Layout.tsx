"use client";

import Navbar from './Navbar';
import styles from '../styles/Layout.module.css'; // Créez ce fichier CSS
import { ReactNode } from 'react';


type LayoutProps = {
    children: ReactNode;
};

const Layout = ({ children }: LayoutProps) => {
    return (
        <>
            <Navbar />
            <main className={styles.mainContent}>
                {children}
            </main>
            {/* Vous pouvez ajouter un Footer ici si besoin */}
        </>
    );
};

export default Layout;