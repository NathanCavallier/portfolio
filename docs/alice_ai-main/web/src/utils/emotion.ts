export type Emotion = 'neutral' | 'happy' | 'sad' | 'surprised' | 'angry' | 'thinking';

export interface EmotionMapping {
    expression?: string; // nom d'expression Live2D
    motion?: { group: string; name?: string; priority?: number };
    mouthBias?: { form?: number; open?: number }; // ajustement labial léger
}

// Table de mapping de base (personnalisable selon le modèle)
// Chargement statique du JSON partagé (webpack/next gère l'import JSON)
// @ts-ignore - autoriser import JSON sans déclaration supplémentaire
import sharedEmotions from '../../../shared/emotions.json';
export const EMOTION_TABLE: Record<Emotion, EmotionMapping> = sharedEmotions as any;

/**
 * Heuristique très simple de détection d'émotion depuis un texte.
 * Peut être remplacée plus tard par une requête backend NLP.
 */
export function inferEmotionFromText(text: string): Emotion {
    const t = text.toLowerCase();
    if (/\b(bravo|super|génial|merci|cool|haha|lol)\b/.test(t)) return 'happy';
    if (/(triste|désolé|mal|pleure|snif)/.test(t)) return 'sad';
    if (/(quoi\?|comment\?|incroyable|wow|étonnant)/.test(t)) return 'surprised';
    if (/(colère|fâché|rage|grrr)/.test(t)) return 'angry';
    if (/(pense|réfléchissons|hmm|réfléchi)/.test(t)) return 'thinking';
    return 'neutral';
}

export function persistEmotion(emotion: Emotion, ttlMs = 5000) {
    if (typeof window === 'undefined') return;
    try { localStorage.setItem('alice_last_emotion', JSON.stringify({ emotion, t: Date.now(), ttl: ttlMs })); } catch { }
}

export function loadPersistentEmotion(): Emotion | null {
    if (typeof window === 'undefined') return null;
    try {
        const raw = localStorage.getItem('alice_last_emotion');
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (Date.now() - parsed.t <= (parsed.ttl || 5000)) return parsed.emotion as Emotion;
    } catch { }
    return null;
}
