# Portfolio — Améliorations à apporter

`portfolio.imogo.org` · Nathan Imogo

---

## 🔴 Prioritaire — à faire avant le lancement

- [ ] **Photo de profil réelle** — Remplacer les initiales "NI" dans la Hero par ta vraie photo. Fond neutre, tenue soignée, sourire naturel. Placer dans `/public/photo.jpg` et utiliser `<Image>` dans `Hero.tsx`.

- [ ] **Boutons de téléchargement des deux CVs** — CV Stage (juin–août 2026) et CV Alternance (sept. 2026) téléchargeables depuis la Hero et la section Contact. Placer les PDFs dans `/public/`.

- [ ] **Banner "Disponible" animée** — Bandeau ou pastille bien visible indiquant la disponibilité. À retirer une fois le poste trouvé.

- [ ] **Déploiement Vercel + domaine** — Connecter le repo GitHub à Vercel, configurer les variables Firebase dans les settings Vercel, puis pointer le DNS `portfolio.imogo.org` avec un CNAME vers `cname.vercel-dns.com`.

- [ ] **Animations Framer Motion au scroll** — Faire apparaître les sections en `fade-up` progressif avec `useInView`. Installer : `npm install framer-motion`.

- [ ] **Pages individuelles par projet** — Route `/projets/[id]` avec mise en page immersive : problème résolu, stack détaillée, captures d'écran, défis techniques, lien live + GitHub.

- [ ] **Captures d'écran et démos des projets** — Ajouter de vraies images ou GIFs dans les cards. Mockups sur écran si le projet n'est pas encore en ligne (Figma ou mockup.io).

- [ ] **Section "Recherche active" bien visible** — Bloc dédié avec les deux offres (stage + alternance), les dates, le rythme, et un CTA direct vers le formulaire ou le CV.

---

## 🟡 Utile — renforce le portfolio

- [ ] **Section "À propos" avec ta vraie voix** — Texte personnel de 3–4 phrases qui te ressemble : ta vision, pourquoi tu codes, ce qui te différencie. Pas un résumé de CV.

- [ ] **Curseur personnalisé** — Point coloré + ring discret pour renforcer l'identité visuelle. Implémentable en CSS pur.

- [ ] **Mode clair / sombre toggle** — Proposer les deux modes. Beaucoup de recruteurs utilisent le mode clair en entreprise. Stocker la préférence en `localStorage`.

- [ ] **Timeline interactive dans la section Parcours** — Cliquer sur une expérience affiche le détail (missions, stack, résultat) en accordéon ou panneau latéral.

- [ ] **Section hobbies / personnalité** — Manga, musique classique, café à Metz, astronomie — éléments de différenciation humaine très efficaces pour créer une connexion recruteur.

- [ ] **Dashboard admin Firebase** — Interface privée (Firebase Auth) pour gérer les projets dynamiquement et lire les messages de contact sans toucher au code.

- [ ] **Métadonnées Open Graph + Twitter Card** — Configurer dans `layout.tsx` avec `next/og` pour avoir une belle preview quand le lien est partagé sur LinkedIn ou X.

- [ ] **Loader / splash screen** — Écran de chargement de 1–2 secondes avec le logo ou les initiales. Renforce l'impression de produit soigné dès la première seconde.

- [ ] **sitemap.xml et robots.txt** — Générer un sitemap automatique avec `next-sitemap` pour que Google indexe le portfolio rapidement. Installer : `npm install next-sitemap`.

- [ ] **Compteurs de stats animés** — Chiffres qui s'incrémentent au scroll : "6+ projets", "4+ ans de dev", "10+ technologies". Effet fort et rapide à implémenter.

---

## 🟢 Bonus — pour se démarquer encore plus

- [ ] **Section témoignages** — Demander un témoignage court au maître de stage Padem, à un responsable Fusion Jeunesse, ou à un prof de l'IUT. 2–3 phrases suffisent.

- [ ] **Effet parallaxe sur la Hero** — Léger décalage de l'arrière-plan au scroll. Subtil mais efficace pour la profondeur visuelle. Gérable avec Framer Motion `useScroll`.

- [ ] **Analytics Firebase + dashboard de visites** — Suivre les visiteurs, les projets les plus consultés et les sources de trafic. Activer Firebase Analytics dans la console.

- [ ] **Section blog / notes techniques** — 3–4 articles courts sur des sujets maîtrisés (React Native vs Flutter, Firebase en prod…). Excellent pour le SEO et crédibilise l'expertise.

- [ ] **Internationalisation FR / EN** — Proposer le portfolio en anglais pour les entreprises luxembourgeoises et internationales. Librairie recommandée : `next-intl`.

- [ ] **Easter egg discret** — Détail caché (Konami code, clic sur le logo) révélant un message fun ou une info bonus. Mémorable et montre le côté créatif.

- [ ] **Intégration Alice comme chatbot portfolio** — Version allégée d'Alice 3100 répondant aux questions sur le profil, les projets et la disponibilité, directement sur le portfolio.

---

## Notes techniques

```bash
# Dépendances à installer selon les features
npm install framer-motion          # animations
npm install next-sitemap           # SEO sitemap
npm install next-intl              # i18n FR/EN
npm install react-intersection-observer  # scroll triggers
```

```
public/
├── photo.jpg                          # photo de profil
├── Nathan_CV_Stage_Developpeur.pdf    # CV stage
├── Nathan_CV_Alternance_Developpeur.pdf  # CV alternance
└── projects/
    ├── imuchat.png
    ├── alice.png
    ├── ticket-manager.png
    └── ecommerce.png
```

---

*portfolio.imogo.org — Nathan Imogo · Metz, France*
