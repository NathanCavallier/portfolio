"use client";

import React, { useState, useEffect, useCallback } from 'react';
import useAuth from '../../hooks/useAuth';
import Link from 'next/link';
import WidgetCapsule from './WidgetCapsule';
import { FiMail, FiEdit, FiRefreshCw, FiAlertCircle, FiCheckCircle, FiLoader } from 'react-icons/fi';
import styles from '../../styles/MailSummaryWidget.module.css';

interface MailPreview {
  id: string;
  from: string;
  subject: string;
  timestamp: string;
  isUnread: boolean;
}

interface MailSummaryData {
  unreadCount: number;
  importantMails: MailPreview[];
  lastSyncStatus: 'ok' | 'error' | 'syncing' | 'disabled' | 'loading';
  lastSyncTime?: string;
}

const MailSummaryWidget: React.FC = () => {
  const [summary, setSummary] = useState<MailSummaryData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { fetchWithToken, isLoggedIn } = useAuth() || {};
  const backendApiUrl = process.env.NEXT_PUBLIC_BACKEND_API_URL;

  const fetchMailSummary = useCallback(async (isManualRefresh = false) => {
    if (!isLoggedIn || !fetchWithToken || !backendApiUrl) {
      setError("Configuration client incomplète.");
      setIsLoading(false);
      if(isManualRefresh && summary) setSummary(prev => prev ? {...prev, lastSyncStatus: 'error'} : null);
      return;
    }
    if (!isManualRefresh) setIsLoading(true);
    else if (summary) setSummary(prev => prev ? {...prev, lastSyncStatus: 'syncing'} : null);

    setError(null);
    try {
      const response = await fetchWithToken(`${backendApiUrl}/projects/mails/dashboard-summary`);
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `Erreur ${response.status}`);
      }
      const data: MailSummaryData = await response.json();
      setSummary({...data, lastSyncStatus: 'ok'});
    } catch (err: any) {
      console.error("Erreur MailSummaryWidget:", err);
      setError(err.message || "Impossible de charger le résumé des mails.");
      if (summary) setSummary(prev => prev ? {...prev, lastSyncStatus: 'error'} : null);
      else setSummary({ unreadCount: 0, importantMails: [], lastSyncStatus: 'error' });
    } finally {
      if (!isManualRefresh) setIsLoading(false);
    }
  }, [isLoggedIn, fetchWithToken, backendApiUrl, summary]);

  useEffect(() => {
    fetchMailSummary();
    const intervalId = setInterval(() => fetchMailSummary(true), 5 * 60 * 1000);
    return () => clearInterval(intervalId);
  }, [fetchMailSummary]);

  const getStatusIcon = (status: MailSummaryData['lastSyncStatus']) => {
    switch (status) {
      case 'ok':
        return <FiCheckCircle className={`${styles.statusIcon} ${styles.ok}`} />;
      case 'error':
        return <FiAlertCircle className={`${styles.statusIcon} ${styles.error}`} />;
      case 'syncing':
      case 'loading':
        return <FiLoader className={`${styles.statusIcon} ${styles.syncing}`} />;
      case 'disabled':
        return <FiAlertCircle className={`${styles.statusIcon} ${styles.disabled}`} />;
      default:
        return null;
    }
  };

  return (
    <WidgetCapsule
      title="Boîte de Réception"
      icon={<FiMail />}
      className="min-h-[250px]"
    >
      {isLoading && !summary ? (
        <p className={styles.noMails}>Chargement des mails...</p>
      ) : error && !summary ? (
        <div className="text-red-500 text-center py-4">
          <p>{error}</p>
          <button onClick={() => fetchMailSummary(true)} className="mt-2 text-sm text-blue-500 hover:underline">Réessayer</button>
        </div>
      ) : !summary || summary.lastSyncStatus === 'disabled' ? (
        <p className={styles.noMails}>Module Mail non configuré ou désactivé.</p>
      ) : (
        <>
          <div className={styles.header}>
            <span
              className={[
                styles.unreadCount,
                summary.unreadCount > 0 ? styles.hasUnread : styles.noUnread,
              ].join(' ')}
            >
              {summary.unreadCount} non lu{summary.unreadCount !== 1 ? 's' : ''}
            </span>
            <div className={styles.actions}>
              <button
                onClick={() => fetchMailSummary(true)}
                title="Rafraîchir"
                className={styles.actionButton}
                disabled={summary.lastSyncStatus === 'syncing' || summary.lastSyncStatus === 'loading'}
              >
                <FiRefreshCw size={16} className={summary.lastSyncStatus === 'syncing' ? 'animate-spin' : ''} />
              </button>
              <Link href="/dashboard/mails/compose" title="Rédiger un mail" className={styles.actionButton}>
                <FiEdit size={16} />
              </Link>
              <Link href="/dashboard/mails" title="Voir tous les mails" className={styles.actionButtonText}>
                Tout voir
              </Link>
            </div>
          </div>

          {summary.importantMails.length > 0 ? (
            <ul className={styles.mailList}>
              {summary.importantMails.map(mail => (
                <li
                  key={mail.id}
                  className={[
                    styles.mailItem,
                    mail.isUnread ? styles.unread : '',
                  ].join(' ')}
                >
                  <div className={styles.from}>{mail.from}</div>
                  <div className={styles.subject}>{mail.subject}</div>
                  {/* <div className={styles.timestamp}>{new Date(mail.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div> */}
                </li>
              ))}
            </ul>
          ) : (
            <p className={styles.noMails}>Boîte de réception à jour !</p>
          )}
          <div className={styles.footer}>
            {getStatusIcon(summary.lastSyncStatus)}
            <span>
              {summary.lastSyncStatus === 'ok' && summary.lastSyncTime
                ? `Synchro à ${new Date(summary.lastSyncTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}`
                : summary.lastSyncStatus === 'syncing'
                ? 'Synchronisation...'
                : summary.lastSyncStatus === 'loading'
                ? 'Chargement...'
                : summary.lastSyncStatus === 'error'
                ? `Erreur (${error || 'inconnue'})`
                : 'Hors ligne'}
            </span>
          </div>
        </>
      )}
    </WidgetCapsule>
  );
};

export default MailSummaryWidget;