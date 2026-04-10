# Roadmap — Portfolio Nathan Imogo

`portfolio.imogo.org` · Suivi d'implémentation

---

## Phase 1 — Infrastructure (terminée)

- [x] Initialisation Next.js + Tailwind CSS + Framer Motion
- [x] Configuration Firebase Hosting + domaine personnalisé
- [x] Déploiement initial sur `portfolio.imogo.org`
- [x] Loader / splash screen avec barre de progression
- [x] Structure de base des sections (Hero, About, Projects, Skills, Parcours, Hobbies, Contact)

## Phase 2 — Fonctionnalités core (terminée)

- [x] Toggle dark/light mode via `next-themes` (persisté localStorage)
- [x] Internationalisation FR/EN avec `i18next` (sans hydration mismatch)
- [x] Animations Framer Motion au scroll (FadeUp, AnimatedCounter)
- [x] Compteurs de stats animés dans la Hero
- [x] Photo de profil réelle
- [x] Boutons téléchargement CVs (Stage + Alternance)
- [x] Banner "Disponible" animée
- [x] Section "Recherche active" (stage + alternance)
- [x] Métadonnées Open Graph + Twitter Card
- [x] sitemap.xml et robots.txt
- [x] Dashboard admin Firebase (route `/admin`)
- [x] Formulaire de contact avec Firebase Firestore
- [x] Curseur personnalisé

## Phase 3 — Données & contenu (terminée)

- [x] Mise à jour complète des projets avec données précises
- [x] Ajout du projet Robot Mobile Dashboard (IoT + IA)
- [x] Badges de type de projet (scolaire, pro, entrepreneurial, personnel)
- [x] Traduction complète FR/EN de tous les nouveaux contenus
- [x] Intégration d'extraits de code formatés par projet
- [x] Mise à jour des descriptions Ever Prisoners (48 Prisons-Royaumes, 7 Piliers)
- [x] Mise à jour des descriptions Plateforme Documentaire (gestion multi-rôles)
- [x] Correction des descriptions expériences (Padem, Vitesco)
- [x] Ajout de MongoDB aux compétences Data & DevOps

## Phase 4 — Pages projets (en cours)

- [x] Route `/projets/[id]` avec mise en page immersive
- [x] Affichage des badges de type dans la page détail
- [x] Section code snippets dans la page détail
- [ ] Captures d'écran et démos des projets
- [ ] Mockups pour les projets non déployés

## Phase 5 — Améliorations futures

- [ ] Section témoignages (Padem, Fusion Jeunesse, IUT)
- [ ] Effet parallaxe sur la Hero
- [ ] Analytics Firebase + dashboard de visites
- [ ] Section blog / notes techniques
- [ ] Easter egg discret (Konami code)
- [ ] Intégration Alice comme chatbot portfolio

---

## Stack technique

| Catégorie | Technologies |
|-----------|-------------|
| **Frontend** | Next.js, React, TypeScript, Tailwind CSS |
| **Animations** | Framer Motion |
| **I18n** | react-i18next (FR/EN) |
| **Thème** | next-themes (dark/light) |
| **Backend** | Firebase (Firestore, Hosting, Auth) |
| **SEO** | next-sitemap, OpenGraph, Twitter Cards |
| **Déploiement** | Firebase Hosting, domaine portfolio.imogo.org |

---

## Projets dans le portfolio

| Projet | Type | Statut | Code snippets |
|--------|------|--------|---------------|
| ImuChat | Entrepreneurial | En cours | - |
| Alice 3100 | Personnel | En cours | 1 snippet |
| Robot Mobile Dashboard | Scolaire | Terminé | 2 snippets |
| Gestionnaire de Tickets | Scolaire | Terminé | 1 snippet |
| Airneis E-commerce | Scolaire | Terminé | 1 snippet |
| Plateforme Documentaire | Professionnel | Terminé | 1 snippet |
| Ever Prisoners | Personnel | En cours | - |

---

*Dernière mise à jour : 11 avril 2026*
