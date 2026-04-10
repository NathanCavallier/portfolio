import fs from 'fs';
import path from 'path';

let _cache = null;
let _mtime = 0;

/**
 * Charge et met en cache le mapping des émotions.
 * Re-charge le fichier si sa date de modification change (hot-reload basique en dev).
 */
export function getEmotionMapping() {
  try {
    // Liste de chemins candidats (root monorepo, backend/, fichier sibling, etc.)
    const candidates = [
      path.join(process.cwd(), 'shared', 'emotions.json'),
      path.join(process.cwd(), '..', 'shared', 'emotions.json'),
      path.join(__dirname || process.cwd(), 'emotions.json'),
      path.join(__dirname || process.cwd(), '..', 'shared', 'emotions.json')
    ];
    let filePath = null;
    for (const p of candidates) {
      if (fs.existsSync(p)) { filePath = p; break; }
    }
    if (!filePath) throw new Error('emotions.json introuvable');
    const stat = fs.statSync(filePath);
    if (!_cache || stat.mtimeMs !== _mtime) {
      const raw = fs.readFileSync(filePath, 'utf-8');
      _cache = JSON.parse(raw);
      _mtime = stat.mtimeMs;
    }
    return _cache;
  } catch (e) {
    return _cache || {}; // retourne dernier cache connu ou objet vide
  }
}

/**
 * Valide qu'une émotion est définie dans la table.
 */
export function isValidEmotion(emotion) {
  const map = getEmotionMapping();
  return Object.prototype.hasOwnProperty.call(map, emotion);
}

/**
 * Liste des émotions supportées.
 */
export function listEmotions() {
  return Object.keys(getEmotionMapping());
}
