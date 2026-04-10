"use client";

import React, { ReactNode } from 'react';
import Link from 'next/link';
import styles from '../../styles/widgets/Widget.module.css';

interface WidgetCapsuleProps {
  title: string;
  children: ReactNode;
  className?: string;
  seeMoreLink?: string;
  isLoading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  icon?: React.ReactNode;
}

const WidgetCapsule: React.FC<WidgetCapsuleProps> = ({
  title,
  children,
  className = '',
  seeMoreLink,
  isLoading,
  error,
  onRetry,
  icon
}) => {
  return (
    <div className={`${styles.widgetBase} ${className}`}>
      <div className={styles.widgetHeader}>
        <div className={styles.widgetTitleContainer}>
          {icon && <span className={styles.widgetIcon}>{icon}</span>}
          <h3 className={styles.widgetTitle}>{title}</h3>
        </div>
        {seeMoreLink && (
          <Link href={seeMoreLink} className={styles.seeMoreLink}>
            Voir plus
          </Link>
        )}
      </div>
      <div className={styles.widgetContent}>
        {isLoading ? (
          <div className={styles.loadingState}>
            <div className={styles.spinner}></div>
          </div>
        ) : error ? (
          <div className={styles.errorState}>
            <p>{error}</p>
            {onRetry && (
              <button onClick={onRetry}>
                Réessayer
              </button>
            )}
          </div>
        ) : (
          children
        )}
      </div>
    </div>
  );
};

export default WidgetCapsule;
