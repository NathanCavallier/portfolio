# 🌐 Ever Prisoners - Web Projects

## 📋 Vue d'ensemble

Ce dossier contient tous les projets web destinés au grand public pour l'univers Ever Prisoners. Ces sites web servent à présenter l'univers, engager la communauté et promouvoir les différents médias.

## 🏗️ Structure des Projets Web

### 🌟 `public-website/` - Site Principal Grand Public
**Objectif** : Site vitrine officiel de l'univers Ever Prisoners  
**Technologies recommandées** : Next.js 15, Tailwind CSS, Framer Motion  
**Audience** : Grand public, fans, nouveaux visiteurs

#### Fonctionnalités prévues :
- **🏛️ Page d'accueil** : Immersion dans l'univers des 48 prisons
- **📖 Exploration des prisons** : Interface interactive pour découvrir l'univers
- **👥 Galerie des personnages** : Présentation des factions et personnages clés
- **🎮 Hub gaming** : News et liens vers les jeux
- **📚 Section comics** : Aperçus des BD/manga
- **🎬 Contenu audiovisuel** : Trailers, podcasts, documentaires
- **📰 Blog/News** : Actualités de l'univers
- **🌍 Communauté** : Forums, réseaux sociaux, events

#### Structure technique :
```
public-website/
├── src/
│   ├── app/                    # Next.js 15 App Router
│   │   ├── (home)/            # Page d'accueil
│   │   ├── prisons/           # Exploration des prisons
│   │   ├── characters/        # Galerie personnages
│   │   ├── media/             # Hub des différents médias
│   │   ├── news/              # Blog et actualités
│   │   └── community/         # Section communauté
│   ├── components/
│   │   ├── layout/            # Navigation, footer
│   │   ├── interactive/       # Cartes interactives, explorateurs
│   │   ├── media/             # Players vidéo/audio
│   │   └── ui/                # Composants réutilisables
│   ├── lib/
│   │   ├── api-client.ts      # Client pour l'API Ever Prisoners
│   │   ├── cms-integration.ts # Intégration CMS (optionnel)
│   │   └── analytics.ts       # Google Analytics, etc.
│   └── styles/                # CSS/Tailwind personnalisés
├── public/
│   ├── images/                # Assets visuels
│   ├── videos/                # Trailers, teasers
│   └── audio/                 # Samples musicaux
├── docs/
│   ├── DESIGN_SYSTEM.md       # Guidelines visuelles
│   ├── CONTENT_STRATEGY.md    # Stratégie contenu
│   └── SEO_GUIDELINES.md      # Optimisation référencement
└── package.json
```

### 📈 `marketing-site/` - Site Marketing/Landing Pages
**Objectif** : Campagnes marketing ciblées et landing pages  
**Technologies recommandées** : Next.js 15, Tailwind CSS, Analytics avancés  
**Audience** : Prospects, investisseurs, partenaires, presse

#### Fonctionnalités prévues :
- **🚀 Landing pages** : Campagnes par média (jeu, BD, série)
- **📊 Analytics avancés** : Tracking conversions, engagement
- **💰 Pages investisseurs** : Pitch deck, roadmap, metrics
- **📰 Kit presse** : Assets, communiqués, contacts
- **🤝 Partenariats** : Pages dédiées aux collaborations
- **🎯 A/B Testing** : Optimisation des conversions

## 🔗 Intégrations Système

### API Ever Prisoners
```typescript
// Connexion à l'API GraphQL centrale
const client = new GraphQLClient('https://api.ever-prisoners.com/graphql')

// Récupération du contenu depuis le Codex Vault
const prisonData = await client.query({
  prisons: {
    id: true,
    name: { fr: true, en: true },
    description: { fr: true, en: true },
    visualAssets: true,
    narrativeChapters: {
      title: true,
      summary: true
    }
  }
})
```

### CMS Headless (Optionnel)
- **Strapi** ou **Sanity** pour le contenu éditorial
- **Intégration** avec l'API Ever Prisoners pour les données canon
- **Workflow** : Contenu marketing dans CMS, lore dans Codex Vault

### CDN et Performance
```bash
# Structure CDN recommandée
https://cdn.ever-prisoners.com/
├── images/
│   ├── prisons/           # Visuals des prisons
│   ├── characters/        # Portraits personnages  
│   └── ui/               # Assets interface
├── videos/
│   ├── trailers/         # Bandes annonces
│   └── gameplay/         # Gameplay footage
└── audio/
    ├── ambiences/        # Ambiances sonores
    └── music/            # Extraits musicaux
```

## 🚀 Technologies Recommandées

### Stack Principal
- **Framework** : Next.js 15 (App Router, Server Components)
- **Styling** : Tailwind CSS + Custom CSS
- **Animations** : Framer Motion
- **Database** : Connection à l'API Ever Prisoners + cache local
- **Déploiement** : Vercel ou Netlify
- **CDN** : Cloudflare ou AWS CloudFront

### Outils de Développement
- **TypeScript** : Type safety avec API GraphQL
- **ESLint/Prettier** : Code quality
- **Husky** : Git hooks
- **Jest/Playwright** : Tests automatisés
- **Storybook** : Documentation composants

## 📊 Stratégie SEO & Analytics

### SEO Technique
- **Meta tags dynamiques** par prison/personnage
- **Schema markup** pour les entités (Person, CreativeWork)
- **Sitemap** généré automatiquement
- **Core Web Vitals** optimisés

### Analytics & Tracking
```typescript
// Google Analytics 4 + événements custom
gtag('event', 'prison_explored', {
  prison_name: 'Prison du Temps',
  time_spent: 120,
  page_depth: 3
})

// Hotjar pour heatmaps
// Mixpanel pour événements utilisateurs avancés
```

## 🎯 Roadmap de Développement

### Phase 1 - MVP (Q4 2025)
- ✅ Site public-website basique
- ✅ 5-10 prisons présentées
- ✅ Navigation principale
- ✅ Intégration API Ever Prisoners

### Phase 2 - Enrichissement (Q1 2026)
- 📱 Version mobile optimisée
- 🎮 Section gaming avec news
- 📚 Aperçus comics/manga
- 🌍 Système multilingue (FR/EN)

### Phase 3 - Communauté (Q2 2026)
- 👥 Forums communautaires
- 📰 Blog éditorial
- 🎬 Intégration contenu audiovisuel
- 📊 Dashboard analytics avancé

### Phase 4 - Advanced (Q3+ 2026)
- 🤖 IA pour recommandations personnalisées  
- 🎯 Marketing automation
- 🔍 Recherche sémantique dans l'univers
- 📱 Progressive Web App

## 🔄 Migration Future

### Dépôt GitHub Séparé
```bash
# Quand le site aura >5k lignes de code
./scripts/migrate-project.sh public-website web-projects/public-website --dry-run

# Futur dépôt : ever-prisoners-website
# Technologies : Next.js, Vercel, Cloudflare
```

### Intégration Continue
- **Déploiement automatique** depuis GitHub
- **Preview deployments** pour PRs
- **Tests E2E** avant mise en production
- **Monitoring** uptime et performance

## 💡 Notes Importantes

### Cohérence Visuelle
- **Design System** unifié avec le Codex Vault
- **Palette de couleurs** commune à tous les projets
- **Typography** cohérente avec l'identité Ever Prisoners

### Sécurité & Performance
- **Rate limiting** sur l'API publique
- **Caching** intelligent des données statiques
- **Compression** images et assets
- **Security headers** appropriés

### Évolutivité
- **Architecture modulaire** pour ajout facile de nouvelles sections
- **API-first** approach pour intégrations futures
- **Headless** capable pour mobile app future

---

*Ce dossier web-projects/ établit la présence digitale grand public de l'univers Ever Prisoners, créant un pont entre le contenu créatif interne et l'audience externe.*