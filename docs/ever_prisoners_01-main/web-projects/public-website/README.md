# 🌟 Ever Prisoners - Site Public Principal

## Vue d'ensemble

Site web vitrine officiel de l'univers Ever Prisoners, destiné à présenter l'univers des 48 prisons au grand public.

## Technologies

- **Next.js 15** (App Router)
- **React 19** 
- **Tailwind CSS**
- **Framer Motion** (animations)
- **TypeScript**

## Installation

```bash
# Installation des dépendances
npm install

# Développement local
npm run dev

# Build de production
npm run build
```

## Structure

```
src/
├── app/
│   ├── (home)/           # Page d'accueil
│   ├── prisons/          # Exploration des prisons
│   ├── characters/       # Galerie personnages
│   ├── media/           # Hub des médias
│   └── news/            # Blog actualités
├── components/
│   ├── layout/          # Navigation, footer
│   ├── interactive/     # Cartes interactives
│   └── ui/              # Composants UI
└── lib/
    ├── api-client.ts    # Client API Ever Prisoners
    └── types.ts         # Types TypeScript
```

## Intégration API

Ce site consomme l'API GraphQL centrale d'Ever Prisoners :

```typescript
const GRAPHQL_ENDPOINT = 'https://api.ever-prisoners.com/graphql'

// Récupération des données des prisons
const prisonsData = await fetchPrisons()
```

## Développement

1. Connecté à l'API Ever Prisoners centrale
2. Design system cohérent avec Codex Vault
3. Performance optimisée (Core Web Vitals)
4. SEO avancé pour chaque prison/personnage

## Déploiement

- **Vercel** (recommandé)
- Auto-deploy depuis `main` branch
- Preview deployments pour PRs
- CDN global intégré