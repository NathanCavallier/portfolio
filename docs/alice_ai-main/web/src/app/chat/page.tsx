"use client";

import { useState, useEffect, useRef, useCallback, JSX } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import useAuth from '../../hooks/useAuth'; // Assurez-vous que le chemin est correct
import styles from '../../styles/Chat.module.css';
import ChatLayout from '../../components/ChatLayout';
import useSpeech from '../../hooks/useSpeech';
import { useRef as useReactRef } from 'react';
import { energyToMouth } from '../../utils/mouth';
import { inferEmotionFromText, Emotion, persistEmotion, loadPersistentEmotion } from '../../utils/emotion';

// Mapping approximatif caractère voyelle -> label bouche
const CHAR_TO_MOUTH: Record<string, { form: number; open: number }> = {
  'a': { form: 1, open: 1 },
  'e': { form: 1, open: 0.7 },
  'i': { form: 1, open: 0.4 },
  'o': { form: -1, open: 1 },
  'u': { form: -1, open: 0.4 },
  'y': { form: 1, open: 0.4 },
  'é': { form: 1, open: 0.8 }, 'è': { form: 1, open: 0.8 }, 'ê': { form: 1, open: 0.8 }, 'à': { form: 1, open: 1 }, 'â': { form: 1, open: 1 },
  'ô': { form: -1, open: 1 }, 'î': { form: 1, open: 0.4 }, 'ï': { form: 1, open: 0.4 }, 'ù': { form: -1, open: 0.4 }, 'û': { form: -1, open: 0.4 }, 'ü': { form: -1, open: 0.5 }
};

// Interface unifiée pour les messages affichés dans le frontend
interface DisplayMessage {
  id: string; // ID unique (temporaire client ou _id du backend)
  sender: 'user' | 'alice';
  text: string;
  timestamp: Date; // Toujours un objet Date pour un tri/affichage cohérent
  isSending?: boolean; // Optionnel: pour indiquer qu'un message utilisateur est en cours d'envoi
  error?: boolean; // Optionnel: pour indiquer une erreur d'envoi
}

// Interface pour les messages venant du backend (historique)
interface BackendHistoryMessage {
  _id: string; // L'ID de MongoDB
  sender: 'user' | 'alice';
  content: string;
  timestamp: string; // Le backend envoie souvent les dates comme string ISO
}

// Interface pour la réponse du backend lors de l'envoi d'un nouveau message
interface BackendChatResponse {
  reply: string; // Réponse d'Alice
  userMessage: { // Le message utilisateur tel que traité/sauvegardé par le backend
    _id: string;
    content: string;
    sender: 'user';
    timestamp: string;
  };
}

interface SocketMessageData { // Ce que le backend envoie via socket.io.to().emit('new_message', DATA)
  _id: string;
  sender: 'user' | 'alice';
  content: string;
  timestamp: string; // ou Date si vous le convertissez côté serveur avant d'émettre
  // user?: string; // Si vous l'envoyez
}


export default function ChatPage() {
    const { isLoggedIn, isLoading: authIsLoading, user, fetchWithToken, logout, socket } = useAuth() || {};
    const router = useRouter();
    const backendApiUrl = process.env.NEXT_PUBLIC_BACKEND_API_URL;

    const [userInput, setUserInput] = useState('');
    const [chatHistory, setChatHistory] = useState<DisplayMessage[]>([]);
    const [isSubmitting, setIsSubmitting] = useState(false); // Pour l'état du bouton d'envoi
    const [isAliceSpeaking, setIsAliceSpeaking] = useState(false);
  const [currentEmotion, setCurrentEmotion] = useState<Emotion>(loadPersistentEmotion() || 'neutral');
    const [micEnabled, setMicEnabled] = useState(true);
    const [micPermission, setMicPermission] = useState<'granted' | 'denied' | 'prompt' | 'unsupported' | 'error'>('prompt');
    const localStorageKey = 'alice_mic_enabled';
    const { speak, cancel } = useSpeech();
    const speakingTimeoutRef = useReactRef<NodeJS.Timeout | null>(null);
    const analyserRef = useReactRef<AnalyserNode | null>(null);
    const audioCtxRef = useReactRef<AudioContext | null>(null);
    const energyRAFRef = useReactRef<number | null>(null);
    const mouthOverrideRef = useReactRef<{ form: number; open: number } | null>(null);
    const [mouthOverrideState, setMouthOverrideState] = useState<{ form: number; open: number } | null>(null);

    // Référence pour le défilement automatique vers le bas
    const chatEndRef = useRef<HTMLDivElement | null>(null);
    const tempIdCounter = useRef(0); // Pour générer des ID temporaires plus robustes
    // Référence pour suivre les messages envoyés en attente de confirmation
    const pendingMessagesRef = useRef<{ tempId: string; text: string; sender: 'user' | 'alice' }[]>([]);

    // Redirection si non connecté
    useEffect(() => {
        if (!authIsLoading && !isLoggedIn && router) { // router peut être null initialement
            router.push('/login');
        }
    }, [isLoggedIn, authIsLoading, router]);

    // Charger l'historique du chat
    const loadChatHistory = useCallback(async () => {
        if (isLoggedIn && backendApiUrl && fetchWithToken) {
            try {
                const response = await fetchWithToken(`${backendApiUrl}/chat/history`);
                if (response.ok) {
                    const historyFromBackend = await response.json() as BackendHistoryMessage[];
                    const formattedHistory: DisplayMessage[] = historyFromBackend.map(msg => ({
                        id: msg._id,
                        sender: msg.sender,
                        text: msg.content,
                        timestamp: new Date(msg.timestamp) // Convertir en objet Date
                    }));
                    setChatHistory(formattedHistory);
                } else {
                    console.error("Impossible de charger l'historique du chat. Statut:", response.status);
                    if (response.status === 401 && logout) logout();
                }
            } catch (error: any) {
                console.error("Erreur lors du chargement de l'historique:", error.message);
                if (error.message === 'Non autorisé' && logout) logout();
            }
        }
    }, [isLoggedIn, backendApiUrl, fetchWithToken, logout]); // Dépendances de useCallback

    useEffect(() => {
        loadChatHistory();
    }, [loadChatHistory]); // Appeler la fonction memoized

    // Jouer la réponse d'Alice en TTS lorsqu'un nouveau message est reçu
    useEffect(() => {
        if (chatHistory.length === 0) return;
        const lastMessage = chatHistory[chatHistory.length - 1];
        if (lastMessage.sender === 'alice') {
            // Déterminer émotion via API backend si possible sinon heuristique locale
            (async () => {
              try {
                if (backendApiUrl && fetchWithToken) {
                  const resp = await fetchWithToken(`${backendApiUrl}/sentiment`, {
                    method: 'POST',
                    body: JSON.stringify({ text: lastMessage.text })
                  });
                  if (resp.ok) {
                    const data = await resp.json();
                    if (data?.emotion) {
                      setCurrentEmotion(data.emotion as Emotion);
                      persistEmotion(data.emotion as Emotion, 5000);
                      return;
                    }
                  }
                }
              } catch {}
              const local = inferEmotionFromText(lastMessage.text);
              setCurrentEmotion(local);
              persistEmotion(local, 5000);
            })();
             speak(lastMessage.text, {
                onStart: () => {
                  setIsAliceSpeaking(true);
                  initAudioAnalyser();
                },
                onEnd: () => {
                  setIsAliceSpeaking(false);
                  stopEnergyLoop();
                },
                onBoundary: () => {
                  // Maintenir speaking si boundary détecté
                  if (speakingTimeoutRef.current) clearTimeout(speakingTimeoutRef.current);
                  speakingTimeoutRef.current = setTimeout(() => setIsAliceSpeaking(false), 250);
                }
            });
        } else {
             setIsAliceSpeaking(false);
             stopEnergyLoop();
        }

        return () => {
            cancel();
        };
    }, [chatHistory, speak, cancel]);

    // Écouter les nouveaux messages via Socket.IO
    useEffect(() => {
        if (socket) {
            const handleNewMessage = (messageData: SocketMessageData) => {
                console.log("Socket.IO: Nouveau message reçu du serveur:", messageData);
                const newMessage: DisplayMessage = {
                    id: messageData._id, // Utiliser l'ID du backend
                    sender: messageData.sender,
                    text: messageData.content,
                    timestamp: new Date(messageData.timestamp), // Convertir en Date
                };

                setChatHistory(prev => {
                    const updatedHistory = [...prev];

                    // Vérifier si ce message correspond à un message optimiste en attente
                    const pendingIndex = pendingMessagesRef.current.findIndex(
                        (p) => p.text === newMessage.text && p.sender === newMessage.sender
                    );

                    if (pendingIndex !== -1) {
                        const { tempId } = pendingMessagesRef.current[pendingIndex];
                        const histIndex = updatedHistory.findIndex((m) => m.id === tempId);
                        if (histIndex !== -1) {
                            updatedHistory[histIndex] = newMessage;
                        } else {
                            updatedHistory.push(newMessage);
                        }
                        pendingMessagesRef.current.splice(pendingIndex, 1);
                        return updatedHistory;
                    }

                    // Vérifier si le message existe déjà (par _id) pour éviter les doublons
                    const existingMessageIndex = updatedHistory.findIndex((msg) => msg.id === newMessage.id);
                    if (existingMessageIndex !== -1) {
                        updatedHistory[existingMessageIndex] = newMessage;
                        return updatedHistory;
                    }

                    return [...updatedHistory, newMessage];
                });
            };

            socket.on('new_message', handleNewMessage);

            // Nettoyage : supprimer l'écouteur
            return () => {
                socket.off('new_message', handleNewMessage);
            };
        }
    }, [socket]); // Se ré-abonne si l'objet socket change
    // Note: Si vous avez besoin de gérer les erreurs de socket, vous pouvez ajouter un autre écouteur pour 'error' ou 'connect_error'.


    // Scroll vers le bas quand l'historique change
    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [chatHistory]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
        setUserInput(e.target.value);
    };

    // La fonction handleSubmit peut être simplifiée car le backend émettra les messages
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
        e.preventDefault();
        if (!userInput.trim() || isSubmitting || !isLoggedIn || !fetchWithToken) return;

        setIsSubmitting(true);
        const messageTextToSend = userInput;
        let tempUserMessageId = '';

        // Option 1: Toujours envoyer via HTTP POST, et laisser Socket.IO gérer la réception
        // (C'est ce que nous avons configuré dans le backend pour l'instant)
        try {
            if (!backendApiUrl) throw new Error("URL backend non configurée.");
            // L'appel HTTP POST va déclencher les émissions Socket.IO depuis le backend
            await fetchWithToken(`${backendApiUrl}/chat`, {
                method: 'POST',
                body: JSON.stringify({ message: messageTextToSend }),
            });
            setUserInput(''); // Vider le champ de saisie après l'envoi (ou après la réponse socket)
            // Plus besoin de mettre à jour chatHistory ici manuellement pour la réponse,
            // car elle arrivera via l'événement 'new_message' de Socket.IO.
            // L'UI optimiste pour le message utilisateur est toujours une bonne idée.
            tempIdCounter.current += 1;
            tempUserMessageId = `temp-user-${tempIdCounter.current}`;
            const optimisticUserMessage: DisplayMessage = {
                id: tempUserMessageId,
                sender: 'user',
                text: messageTextToSend,
                timestamp: new Date(),
                isSending: true, // Vous pouvez garder cet indicateur
            };
            setChatHistory(prev => [...prev, optimisticUserMessage]);
            // Mémoriser ce message optimiste pour le dédoublonnage lors de la réponse socket
            pendingMessagesRef.current.push({ tempId: tempUserMessageId, text: messageTextToSend, sender: 'user' });
            // Le backend enverra le message utilisateur confirmé et la réponse d'Alice via socket.
            // Le listener socket 'new_message' mettra à jour l'état.
            // Il faudra une logique pour remplacer le message optimiste par celui du socket.
            // (voir la logique dans handleNewMessage pour la mise à jour)

        } catch (error: any) {
            console.error("Erreur d'envoi du message (HTTP):", error.message);
            // Gérer l'erreur, peut-être afficher un message à l'utilisateur
            // Annuler l'UI optimiste ou marquer le message comme échoué
            setChatHistory(prev =>
                prev.map(msg =>
                    msg.id === tempUserMessageId
                        ? { ...msg, isSending: false, error: true, text: `${msg.text} (Échec)` }
                        : msg
                )
            );
            // Retirer ce message de la liste des messages en attente
            pendingMessagesRef.current = pendingMessagesRef.current.filter(p => p.tempId !== tempUserMessageId);
            if (error.message === 'Non autorisé' && logout) logout();
        } finally {
            setIsSubmitting(false);
        }

        // Option 2: Envoyer le message directement via Socket.IO
        // if (socket) {
        //     socket.emit('send_chat_message', { message: messageTextToSend });
        //     setUserInput('');
        // } else {
        //     console.error("Socket non connecté, impossible d'envoyer le message.");
        //     // Gérer l'erreur (fallback HTTP ou message à l'utilisateur)
        // }
        // setIsSubmitting(false); // Se ferait dans le 'finally' ou après l'ack de l'émission
    };

    // --- Audio / énergie (définir les fonctions avant usage) ---
    const stopEnergyLoop = useCallback(() => {
      if (energyRAFRef.current) cancelAnimationFrame(energyRAFRef.current);
      energyRAFRef.current = null;
      analyserRef.current = null;
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
      mouthOverrideRef.current = null;
      setMouthOverrideState(null);
    }, []);

    const startEnergyLoop = useCallback(() => {
      try {
        if (!analyserRef.current) return;
        const analyser = analyserRef.current;
        const data = new Uint8Array(analyser.fftSize);
        let smooth = 0; // smoothing state
        let dynamicMax = 0.35; // baseline dynamic max (normalized 0..1)
         const loop = () => {
           analyser.getByteTimeDomainData(data);
           let sum = 0;
           for (let i = 0; i < data.length; i++) {
             const v = (data[i] - 128) / 128;
             sum += Math.abs(v);
           }
            const raw = (sum / data.length); // 0..~0.6 typical
            // Exponential smoothing
            smooth = smooth * 0.65 + raw * 0.35;
            // Auto calibration: track slow max
            dynamicMax = Math.max(dynamicMax * 0.995, smooth); // decay + capture peaks
            const normalized = Math.min(1, smooth / (dynamicMax || 0.001));
            const energy = normalized * 255;
            const shape = energyToMouth(energy);
             mouthOverrideRef.current = shape;
             setMouthOverrideState(shape);
             energyRAFRef.current = requestAnimationFrame(loop);
         };
         loop();
       } catch {}
    }, [energyToMouth]);

    const initAudioAnalyser = useCallback(async () => {
      try {
        if (typeof window === 'undefined') return;
        if (!micEnabled) return; // respect toggle
        if (micPermission === 'denied') return;
         if (!audioCtxRef.current) audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
         const ctx = audioCtxRef.current;
         const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
         const source = ctx.createMediaStreamSource(stream);
         // Chaîne: source -> highPass -> analyser
         const highPass = ctx.createBiquadFilter();
         highPass.type = 'highpass';
         highPass.frequency.value = 120; // Couper rumbles / ventilateurs
         const analyser = ctx.createAnalyser();
         analyser.fftSize = 1024;
         source.connect(highPass);
         highPass.connect(analyser);
         analyserRef.current = analyser;
         startEnergyLoop();
       } catch (e) {
         console.warn("Impossible d'initialiser l'analyse audio pour la synchro labiale:", e);
       }
    }, [startEnergyLoop, micEnabled, micPermission]);

    // Charger préférence micro depuis localStorage
    useEffect(() => {
      if (typeof window === 'undefined') return;
      try {
        const stored = window.localStorage.getItem(localStorageKey);
        if (stored !== null) setMicEnabled(stored === 'true');
      } catch {}
    }, []);

    // Persister préférence micro
    useEffect(() => {
      if (typeof window === 'undefined') return;
      try { window.localStorage.setItem(localStorageKey, String(micEnabled)); } catch {}
    }, [micEnabled]);

    // Détection permission micro
    useEffect(() => {
      let cancelled = false;
      if (typeof navigator === 'undefined' || !('permissions' in navigator)) {
        setMicPermission('unsupported');
        return;
      }
      // @ts-ignore - types Permissions API
      navigator.permissions.query({ name: 'microphone' as PermissionName }).then((status: any) => {
        if (cancelled) return;
        const state = status.state as 'granted' | 'denied' | 'prompt';
        setMicPermission(state);
        status.onchange = () => {
          const newState = status.state as 'granted' | 'denied' | 'prompt';
          setMicPermission(newState);
          if (newState !== 'granted') {
            stopEnergyLoop();
          }
        };
      }).catch(() => { if (!cancelled) setMicPermission('error'); });
      return () => { cancelled = true; };
    }, [stopEnergyLoop]);

    // Logique de rendu conditionnel pour le chargement et l'authentification
    if (authIsLoading) {
        return <p className={styles.loading}>Chargement de la session...</p>;
    }

    if (!isLoggedIn) {
        return (
            <div className={styles.container}>
                <p className={styles.centeredMessage}>
                    Veuillez vous <Link href="/login" className={styles.link}>connecter</Link> pour utiliser Alice.
                </p>
            </div>
        );
    }

    // Rendu principal de la page de chat
    return (
  <ChatLayout isAliceSpeaking={isAliceSpeaking} mouthShapeOverride={mouthOverrideState} emotion={currentEmotion}>
            <div className={styles.lipSyncBar}>
              <label className={styles.lipSyncToggleLabel}>
                <input
                  type="checkbox"
                  checked={micEnabled}
                  onChange={(e) => { setMicEnabled(e.target.checked); if (!e.target.checked) stopEnergyLoop(); }}
                  disabled={micPermission === 'denied'}
                />
                Synchro labiale micro
              </label>
              { micPermission === 'denied' && <span className={styles.lipSyncNote}>Permission micro refusée (réactivez dans le navigateur)</span> }
              { micPermission === 'prompt' && micEnabled && <span className={styles.lipSyncNote}>Ouverture micro au prochain message...</span> }
              { !micEnabled && <span className={styles.lipSyncNote}>Fallback animation</span> }
            </div>
             <div className={styles.chatWindow}>
                    {chatHistory.map((msg, index) => (
                        <div
                            key={msg.id + '-' + index}
                            className={`${styles.message} ${
                                msg.sender === 'user' ? styles.userMessage : styles.aliceMessage
                            } ${msg.isSending ? styles.sendingMessage : ''} ${
                                msg.error ? styles.errorMessageBubble : ''
                            }`}
                        >
                            <strong>
                                {msg.sender === 'user' ? (user?.username || 'Vous') : 'Alice'}:
                            </strong>
                            {msg.text}
                            {/* Optionnel: afficher le statut d'envoi/erreur pour les messages utilisateur */}
                            {msg.sender === 'user' && msg.isSending && (
                                <span className={styles.statusIndicator}> (Envoi...)</span>
                            )}
                            {msg.sender === 'user' && msg.error && (
                                <span className={styles.statusIndicatorError}> (Erreur)</span>
                            )}
                            {/* Optionnel: afficher le timestamp (à formater joliment) */}
                            {/* <span className={styles.timestamp}>{msg.timestamp.toLocaleTimeString()}</span> */}
                        </div>
                    ))}
                    <div ref={chatEndRef} />
                </div>

                <form onSubmit={handleSubmit} className={styles.inputForm}>
                    <input
                        type="text"
                        value={userInput}
                        onChange={handleInputChange}
                        placeholder="Écrivez votre message à Alice..."
                        disabled={isSubmitting}
                        className={styles.inputField}
                    />
                    <button
                        type="submit"
                        disabled={isSubmitting || !userInput.trim()}
                        className={styles.sendButton}
                    >
                        {isSubmitting ? 'Envoi...' : 'Envoyer'}
                    </button>
                </form>
        </ChatLayout>
    );
}
