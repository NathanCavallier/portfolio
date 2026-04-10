// backend/controllers/sentimentController.js
// Implémentation maison d'un mini analyseur de polarité français pour éviter dépendance non résolue.
// Stratégie: liste de mots positifs / négatifs pondérés, normalisation basique, somme des scores.
const DEBUG = process.env.DEBUG_LOGS === 'true';
// Chargement table d'émotions partagée (cohérence front/back). Non utilisée directement ici mais disponible si besoin de filtrer.
import { isValidEmotion, getEmotionMapping } from '../../shared/getEmotionMapping.js';

const POSITIVE_LEXICON = {
  'bravo': 2, 'super': 2, 'génial': 3, 'genial': 3, 'merci': 1, 'cool': 1, 'haha': 1, 'lol': 1, 'parfait': 3,
  'excellent': 3, 'formidable': 3, 'magnifique': 3, 'incroyable': 2, 'bien': 1, 'top': 2, 'réussi': 2, 'satisfait': 2
};
const NEGATIVE_LEXICON = {
  'triste': -2, 'désolé': -1, 'desole': -1, 'mal': -1, 'pleure': -2, 'snif': -1, 'colère': -3, 'colere': -3,
  'fâché': -3, 'fache': -3, 'rage': -2, 'grrr': -1, 'horrible': -3, 'mauvais': -2, 'nul': -2, 'terrible': -2,
  'déteste': -3, 'deteste': -3, 'trahison': -2
};

function tokenize(text) {
  return (text || '')
    .toLowerCase()
    .normalize('NFD').replace(/[^\p{L}\s]/gu, '') // remove diacritics & punctuation
    .split(/\s+/)
    .filter(Boolean);
}

function polarityScore(text) {
  const tokens = tokenize(text);
  let score = 0;
  for (const tok of tokens) {
    if (POSITIVE_LEXICON[tok]) score += POSITIVE_LEXICON[tok];
    if (NEGATIVE_LEXICON[tok]) score += NEGATIVE_LEXICON[tok];
  }
  return { score, tokensCount: tokens.length };
}

export function inferEmotionFromTextServer(text) {
  const t = (text || '').toLowerCase();
  if (DEBUG) console.log('Heuristic analyse texte:', t);
  if (/\b(bravo|super|génial|genial|merci|cool|haha|lol)\b/.test(t)) return 'happy';
  if (/(triste|désolé|mal|pleure|snif)/.test(t)) return 'sad';
  if (/(quoi\?|comment\?|incroyable|wow|étonnant)/.test(t)) return 'surprised';
  if (/(colère|fâché|rage|grrr)/.test(t)) return 'angry';
  if (/(pense|réfléchissons|hmm|réfléchi)/.test(t)) return 'thinking';
  return 'neutral';
}

export async function analyzeSentiment(req, res) {
  try {
    const { text } = req.body || {};
    if (typeof text !== 'string' || !text.trim()) {
      return res.status(400).json({ message: 'Champ text requis.' });
    }
  let emotion = inferEmotionFromTextServer(text);
  let confidence = 0.6;
  let model = 'heuristic+lexicon-v1';
  // Ajuster via polarité lexicon
  const { score } = polarityScore(text);
  if (DEBUG) console.log('Polarity score:', score);
  if (score > 1) { emotion = 'happy'; confidence = Math.min(1, 0.6 + score / 10); }
  else if (score < -1) { emotion = 'sad'; confidence = Math.min(1, 0.6 + Math.abs(score) / 10); }
  if (!isValidEmotion(emotion)) {
    if (DEBUG) console.warn('Émotion invalide calculée, fallback neutral:', emotion);
    emotion = 'neutral';
  }
  return res.status(200).json({ emotion, confidence, model, rawScore: score, supported: Object.keys(getEmotionMapping()) });
  } catch (e) {
    if (DEBUG) console.error('Erreur analyse sentiment:', e);
    return res.status(500).json({ message: 'Erreur interne analyse sentiment.' });
  }
}

export default { analyzeSentiment };
