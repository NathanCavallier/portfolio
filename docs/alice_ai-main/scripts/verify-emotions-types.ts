#!/usr/bin/env ts-node
/**
 * Vérifie que le type Emotion (frontend) correspond exactement aux clés du JSON partagé emotions.json.
 * 1. Lit shared/emotions.json
 * 2. Extrait les clés triées
 * 3. Lit web/src/utils/emotion.ts et retrouve la déclaration export type Emotion = 'a' | 'b' ...
 * 4. Compare (ensemble + ordre optionnel trié)
 * 5. Sort code 0 si ok, 1 si mismatch et affiche diff.
 */
import fs from 'fs';
import path from 'path';

function loadJSONKeys(): string[] {
  const jsonPath = path.resolve(process.cwd(), 'shared', 'emotions.json');
  const raw = fs.readFileSync(jsonPath, 'utf-8');
  const data = JSON.parse(raw);
  return Object.keys(data).sort();
}

function extractEmotionTypeLiterals(fileContent: string): string[] | null {
  const regex = /export\s+type\s+Emotion\s*=\s*([^;]+);/m; // capture union
  const m = fileContent.match(regex);
  if (!m) return null;
  const union = m[1];
  const literals = union.split('|')
    .map(s => s.trim())
    .map(s => s.replace(/^'([^']+)'$/, '$1'))
    .filter(Boolean)
    .sort();
  return literals;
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
  if (missingInTs.length === 0 && extraInTs.length === 0) {
    console.log('OK: Type Emotion synchronisé avec emotions.json');
    process.exit(0);
  }
  console.error('Mismatch entre emotions.json et type Emotion:');
  if (missingInTs.length) console.error('  Manquants dans type Emotion:', missingInTs.join(', '));
  if (extraInTs.length) console.error('  Présents en trop dans type Emotion:', extraInTs.join(', '));
  console.error('Clés JSON  :', jsonKeys.join(', '));
  console.error('Type union :', literals.join(', '));
  process.exit(1);
}

// Détection exécution directe en ESM: comparer chemin script avec argv[1]
const invokedPath = path.resolve(process.argv[1] || '');
const scriptPath = path.resolve(new URL(import.meta.url).pathname);
if (invokedPath === scriptPath) main();
