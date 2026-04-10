#!/usr/bin/env node
/**
 * Vérifie que le type Emotion (frontend) correspond aux clés de shared/emotions.json.
 * Implémenté en JS ESM pour éviter dépendances supplémentaires.
 */
import fs from 'fs';
import path from 'path';
import url from 'url';

function loadJSONKeys() {
  const jsonPath = path.resolve(process.cwd(), 'shared', 'emotions.json');
  const raw = fs.readFileSync(jsonPath, 'utf-8');
  const data = JSON.parse(raw);
  return Object.keys(data).sort();
}

function extractEmotionTypeLiterals(fileContent) {
  const regex = /export\s+type\s+Emotion\s*=\s*([^;]+);/m;
  const m = fileContent.match(regex);
  if (!m) return null;
  const union = m[1];
  return union.split('|')
    .map(s => s.trim())
    .map(s => s.replace(/^'([^']+)'$/, '$1'))
    .filter(Boolean)
    .sort();
}

function main() {
  const jsonKeys = loadJSONKeys();
  const emotionTsPath = path.resolve(process.cwd(), 'web', 'src', 'utils', 'emotion.ts');
  const tsContent = fs.readFileSync(emotionTsPath, 'utf-8');
  const literals = extractEmotionTypeLiterals(tsContent);
  if (!literals) {
    console.error('Impossible de trouver la déclaration du type Emotion dans emotion.ts');
    process.exit(1);
  }
  const jsonSet = new Set(jsonKeys);
  const tsSet = new Set(literals);
  const missingInTs = jsonKeys.filter(k => !tsSet.has(k));
  const extraInTs = literals.filter(k => !jsonSet.has(k));
  if (!missingInTs.length && !extraInTs.length) {
    console.log('OK: Type Emotion synchronisé avec emotions.json');
    return;
  }
  console.error('Mismatch entre emotions.json et type Emotion:');
  if (missingInTs.length) console.error('  Manquants dans type Emotion:', missingInTs.join(', '));
  if (extraInTs.length) console.error('  Présents en trop dans type Emotion:', extraInTs.join(', '));
  console.error('Clés JSON  :', jsonKeys.join(', '));
  console.error('Type union :', literals.join(', '));
  process.exit(1);
}

const scriptPath = url.fileURLToPath(import.meta.url);
if (process.argv[1] && path.resolve(process.argv[1]) === scriptPath) {
  main();
}
