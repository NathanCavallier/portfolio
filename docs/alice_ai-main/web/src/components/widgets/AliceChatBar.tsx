"use client";

import React, { useState, FormEvent } from 'react';
import { FiSend, FiMic } from 'react-icons/fi';
import useAuth from '../../hooks/useAuth';
import styles from '../../styles/AliceChatBar.module.css';

const AliceChatBar: React.FC = () => {
  const [userInput, setUserInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const { fetchWithToken, socket } = useAuth() || {};
  const backendApiUrl = process.env.NEXT_PUBLIC_BACKEND_API_URL;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!userInput.trim() || !fetchWithToken || !backendApiUrl) return;

    setIsSending(true);
    const messageText = userInput;
    setUserInput('');

    try {
      const response = await fetchWithToken(`${backendApiUrl}/chat`, {
        method: 'POST',
        body: JSON.stringify({ message: messageText }),
      });
      if (!response.ok) {
        setUserInput(messageText);
      }
    } catch (error) {
      setUserInput(messageText);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={styles.chatBarForm}
    >
      <button
        type="button"
        className={styles.voiceButton}
        aria-label="Activer la saisie vocale"
      >
        <FiMic size={22} />
      </button>
      <input
        type="text"
        value={userInput}
        onChange={(e) => setUserInput(e.target.value)}
        placeholder="Parlez à Alice..."
        className={styles.inputField}
        disabled={isSending}
      />
      <button
        type="submit"
        disabled={isSending || !userInput.trim()}
        className={styles.sendButton}
        aria-label="Envoyer le message"
      >
        {isSending ? (
          <div className={styles.spinner}></div>
        ) : (
          <FiSend size={20} />
        )}
      </button>
    </form>
  );
};

export default AliceChatBar;
