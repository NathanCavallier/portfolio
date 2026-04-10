"use client";

import { useState, useRef, useEffect } from 'react';
import ChatLayout from '../components/ChatLayout';
import useSpeech from '../hooks/useSpeech';
import styles from '../styles/Chat.module.css';

interface DisplayMessage {
  id: string;
  sender: 'user' | 'alice';
  text: string;
  timestamp: Date;
}

export default function HomePage() {
  const [userInput, setUserInput] = useState('');
  const [chatHistory, setChatHistory] = useState<DisplayMessage[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isAliceSpeaking, setIsAliceSpeaking] = useState(false);
  const { speak, cancel } = useSpeech();
  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const backendApiUrl = process.env.NEXT_PUBLIC_BACKEND_API_URL;

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!userInput.trim() || isSubmitting) return;

    const userMessage: DisplayMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: userInput,
      timestamp: new Date(),
    };
    setChatHistory(prev => [...prev, userMessage]);
    const textToSend = userInput;
    setUserInput('');
    setIsSubmitting(true);

    try {
      if (!backendApiUrl) throw new Error('Backend URL non configurée');
      const res = await fetch(`${backendApiUrl}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: textToSend }),
      });
      const data = await res.json();
      const reply = data.reply || data.message || '...';
      const aliceMessage: DisplayMessage = {
        id: Date.now().toString() + '-a',
        sender: 'alice',
        text: reply,
        timestamp: new Date(),
      };
      setChatHistory(prev => [...prev, aliceMessage]);
      speak(reply, { onStart: () => setIsAliceSpeaking(true), onEnd: () => setIsAliceSpeaking(false) });
    } catch (err) {
      console.error('Erreur lors de lenvoi du message', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ChatLayout isAliceSpeaking={isAliceSpeaking}>
      <div className={styles.chatWindow}>
        {chatHistory.map((msg, index) => (
          <div
            key={msg.id + '-' + index}
            className={`${styles.message} ${msg.sender === 'user' ? styles.userMessage : styles.aliceMessage}`}
          >
            <strong>{msg.sender === 'user' ? 'Vous' : 'Alice'}:</strong>
            {msg.text}
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>
      <form onSubmit={handleSubmit} className={styles.inputForm}>
        <input
          type="text"
          value={userInput}
          onChange={e => setUserInput(e.target.value)}
          placeholder="Écrivez votre message à Alice..."
          disabled={isSubmitting}
          className={styles.inputField}
        />
        <button type="submit" disabled={isSubmitting || !userInput.trim()} className={styles.sendButton}>
          {isSubmitting ? 'Envoi...' : 'Envoyer'}
        </button>
      </form>
    </ChatLayout>
  );
}
