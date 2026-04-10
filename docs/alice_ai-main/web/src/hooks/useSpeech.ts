import { useCallback, useRef } from 'react';

interface SpeakOptions {
  onStart?: () => void;
  onEnd?: () => void;
  onBoundary?: (char: string) => void; // Callback sur chaque boundary pour synchro labiale
  lang?: string;
}

export default function useSpeech() {
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const speak = useCallback((text: string, options: SpeakOptions = {}) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      options.onEnd?.();
      return;
    }

    if (utteranceRef.current) {
      window.speechSynthesis.cancel();
      utteranceRef.current = null;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    if (options.lang) {
      utterance.lang = options.lang;
    }
    utterance.onstart = () => options.onStart?.();
    utterance.onend = () => {
      options.onEnd?.();
      utteranceRef.current = null;
    };
    utterance.onerror = () => {
      options.onEnd?.();
      utteranceRef.current = null;
    };
    // Utiliser l'événement boundary pour approximer les phonèmes (lettres voyelles)
    utterance.onboundary = (ev: SpeechSynthesisEvent) => {
      if (!options.onBoundary) return;
      try {
        const idx = ev.charIndex;
        const char = text[idx]?.toLowerCase();
        if (char && /[a-zàâäéèêëîïôöùûüç]/i.test(char)) {
          options.onBoundary(char);
        }
      } catch (_) {
        // ignorer silencieusement
      }
    };

    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  }, []);

  const cancel = useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    utteranceRef.current = null;
  }, []);

  return { speak, cancel };
}
