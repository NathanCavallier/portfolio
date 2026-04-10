// generate-secret.js
import { randomBytes } from 'crypto';

// Génère 32 octets aléatoires et les convertit en une chaîne hexadécimale (64 caractères)
// 32 octets = 256 bits, ce qui est une bonne longueur pour HMAC-SHA256 (utilisé par défaut par 'jsonwebtoken')
const secret = randomBytes(32).toString('hex');

console.log(secret);