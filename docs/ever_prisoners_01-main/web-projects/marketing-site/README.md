# 📈 Ever Prisoners - Site Marketing

## Vue d'ensemble

Site marketing et landing pages pour les campagnes promotionnelles de l'univers Ever Prisoners.

## Objectifs

- **Campagnes marketing** ciblées par média (jeux, BD, audiovisuel)
- **Landing pages** optimisées pour conversions
- **Analytics avancés** et A/B testing
- **Kit presse** et ressources partenaires

## Technologies

- **Next.js 15** (App Router)
- **Tailwind CSS**
- **Analytics** : Google Analytics 4, Mixpanel
- **A/B Testing** : Vercel Edge Functions
- **Forms** : React Hook Form + validation

## Structure

```bash
src/
├── app/
│   ├── campaigns/       # Landing pages campagnes
│   ├── press/          # Kit presse
│   ├── investors/      # Pages investisseurs
│   └── partnerships/   # Collaborations
├── components/
│   ├── forms/          # Formulaires contact/newsletter
│   ├── cta/            # Call-to-actions
│   └── analytics/      # Tracking components
└── lib/
    ├── analytics.ts    # Setup tracking
    ├── ab-testing.ts   # A/B test utilities
    └── conversions.ts  # Conversion tracking
```

## Fonctionnalités

### Landing Pages
- Pages par média (gaming, comics, audiovisuel)
- Optimisation SEO avancée
- Forms de capture leads
- Intégration réseaux sociaux

### Analytics
- Tracking événements custom
- Heatmaps utilisateurs
- Conversion funnels
- ROI par campagne

### Kit Presse
- Assets téléchargeables
- Communiqués de presse
- Contacts média
- Timeline et milestones

## Intégration

- **API Ever Prisoners** : Données canonical
- **CRM** : HubSpot ou Salesforce
- **Email Marketing** : Mailchimp/ConvertKit
- **Social Media** : APIs Facebook, Twitter, LinkedIn

## Déploiement

- **Vercel** avec Edge Functions
- **CDN** optimisé pour campagnes globales
- **Monitoring** : Sentry + New Relic
- **Backups** automatiques