// src/components/dashboard/DashboardSidebar.tsx
"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  FiGrid, FiMessageSquare, FiCheckSquare, FiEdit3, FiMusic,
  FiSun, FiSettings, FiLogOut, FiBookOpen, FiMail
} from 'react-icons/fi';
import useAuth from '../../hooks/useAuth';
import styles from '../../styles/DashboardSidebar.module.css';

const SidebarLink = ({
  href,
  icon,
  label,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
}) => {
  const pathname = usePathname();
  const isActive =
    pathname === href || (href !== "/dashboard" && pathname.startsWith(href));

  return (
    <Link
      href={href}
      className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
    >
      <span className={styles.navLinkIcon}>{icon}</span>
      {label}
    </Link>
  );
};

const DashboardSidebar: React.FC = () => {
  const { user, logout } = useAuth() || {};

  return (
    <div className={styles.sidebar}>
      <div className={styles.header}>
        <Link href="/dashboard" className={styles.brandLink}>
          Alice
        </Link>
        {user && (
          <p className={styles.userInfo}>
            Bienvenue, {user.username}
          </p>
        )}
      </div>

      <nav className={styles.nav}>
        <SidebarLink href="/dashboard" icon={<FiGrid />} label="Dashboard" />
        <SidebarLink href="/chat-alice" icon={<FiMessageSquare />} label="Chat avec Alice" />

        <p className={styles.navSectionTitle}>Modules</p>
        <SidebarLink href="/dashboard/tasks" icon={<FiCheckSquare />} label="Tâches" />
        <SidebarLink href="/dashboard/notes" icon={<FiEdit3 />} label="Notes" />
        <SidebarLink href="/dashboard/mails" icon={<FiMail />} label="Mails" />
        <SidebarLink href="/dashboard/classic" icon={<FiMusic />} label="Arts Classiques" />
        <SidebarLink href="/dashboard/spiritual" icon={<FiSun />} label="Spirituel" />
        <SidebarLink href="/dashboard/projects" icon={<FiBookOpen />} label="Projets" />
      </nav>

      <div className={styles.footerNav}>
        <SidebarLink href="/dashboard/settings" icon={<FiSettings />} label="Paramètres" />
        {logout && (
          <button
            onClick={logout}
            className={styles.logoutButton}
          >
            <FiLogOut className={styles.navLinkIcon} />
            Déconnexion
          </button>
        )}
      </div>
    </div>
  );
};

export default DashboardSidebar;