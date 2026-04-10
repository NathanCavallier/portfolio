"use client";

import dynamic from 'next/dynamic';
import { ReactNode } from 'react';
import styles from '../styles/Chat.module.css';

// Dynamically import AliceAvatar to disable SSR for the Live2D component
const AliceAvatar = dynamic(() => import('./AliceAvatar'), {
  ssr: false,
  loading: () => <p>Chargement de l'avatar d'Alice...</p>,
});

interface ChatLayoutProps {
  children: ReactNode;
  isAliceSpeaking: boolean;
  mouthShapeOverride?: { form: number; open: number } | null;
  emotion?: string | null;
}

const ChatLayout = ({ children, isAliceSpeaking, mouthShapeOverride = null, emotion = null }: ChatLayoutProps) => {
  return (
    <div className={styles.chatLayout}>
      <div className={styles.avatarContainer}>
        <AliceAvatar
          modelPath="/assets/live2d_models/kei_basic_free/kei_basic_free.model3.json"
          width={250}
          height={400}
          isSpeaking={isAliceSpeaking}
          mouthShapeOverride={mouthShapeOverride}
          emotion={emotion as any}
        />
      </div>
      <div className={styles.chatInterfaceContainer}>{children}</div>
    </div>
  );
};

export default ChatLayout;
