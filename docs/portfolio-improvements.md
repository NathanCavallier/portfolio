# Portfolio — Améliorations à apporter

`portfolio.imogo.org` · Nathan Imogo

---

## 🔴 Prioritaire — à faire avant le lancement

- [x] **Photo de profil réelle** — Remplacer les initiales "NI" dans la Hero par ta vraie photo. Fond neutre, tenue soignée, sourire naturel. Placer dans `/public/photo.jpg` et utiliser `<Image>` dans `Hero.tsx`.

- [x] **Boutons de téléchargement des deux CVs** — CV Stage (juin–août 2026) et CV Alternance (sept. 2026) téléchargeables depuis la Hero et la section Contact. Placer les PDFs dans `/public/`.

- [x] **Banner "Disponible" animée** — Bandeau ou pastille bien visible indiquant la disponibilité. À retirer une fois le poste trouvé.

- [x] **Déploiement Firebase Hosting + domaine** — Projet déployé sur Firebase Hosting avec domaine `portfolio.imogo.org` connecté.

- [x] **Animations Framer Motion au scroll** — Faire apparaître les sections en `fade-up` progressif avec `useInView`. Installer : `npm install framer-motion`.

- [ ] **Pages individuelles par projet** — Route `/projets/[id]` avec mise en page immersive : problème résolu, stack détaillée, captures d'écran, défis techniques, lien live + GitHub.

- [ ] **Captures d'écran et démos des projets** — Ajouter de vraies images ou GIFs dans les cards. Mockups sur écran si le projet n'est pas encore en ligne (Figma ou mockup.io).

- [x] **Section "Recherche active" bien visible** — Bloc dédié avec les deux offres (stage + alternance), les dates, le rythme, et un CTA direct vers le formulaire ou le CV.

---

## 🟡 Utile — renforce le portfolio

- [x] **Section "À propos" avec ta vraie voix** — Texte personnel de 3–4 phrases qui te ressemble : ta vision, pourquoi tu codes, ce qui te différencie. Pas un résumé de CV.

- [x] **Curseur personnalisé** — Point coloré + ring discret pour renforcer l'identité visuelle. Implémentable en CSS pur.

- [x] **Mode clair / sombre toggle** — Proposer les deux modes. Beaucoup de recruteurs utilisent le mode clair en entreprise. Stocker la préférence en `localStorage`.

- [x] **Timeline interactive dans la section Parcours** — Cliquer sur une expérience affiche le détail (missions, stack, résultat) en accordéon ou panneau latéral.

- [x] **Section hobbies / personnalité** — Manga, musique classique, café à Metz, astronomie — avec images d'arrière-plan stylisées par hobby.

- [x] **Dashboard admin Firebase** — Interface privée (Firebase Auth) pour lire/supprimer les messages de contact. Route `/admin`.

- [x] **Métadonnées Open Graph + Twitter Card** — Configuré dans `layout.tsx` avec metadataBase, OG images et Twitter card `summary_large_image`.

- [x] **Loader / splash screen** — Écran de chargement avec les initiales "NI" et barre de progression. 1.2s d'affichage + fade out.

- [x] **sitemap.xml et robots.txt** — `next-sitemap` installé avec script `postbuild`. Exclut `/admin`.

- [x] **Compteurs de stats animés** — Chiffres qui s'incrémentent au scroll dans la Hero : 6+ projets, 4+ ans, 10+ technologies. AnimatedCounter avec IntersectionObserver.

---

## 🟢 Bonus — pour se démarquer encore plus

- [ ] **Section témoignages** — Demander un témoignage court au maître de stage Padem, à un responsable Fusion Jeunesse, ou à un prof de l'IUT. 2–3 phrases suffisent.

- [ ] **Effet parallaxe sur la Hero** — Léger décalage de l'arrière-plan au scroll. Subtil mais efficace pour la profondeur visuelle. Gérable avec Framer Motion `useScroll`.

- [ ] **Analytics Firebase + dashboard de visites** — Suivre les visiteurs, les projets les plus consultés et les sources de trafic. Activer Firebase Analytics dans la console.

- [ ] **Section blog / notes techniques** — 3–4 articles courts sur des sujets maîtrisés (React Native vs Flutter, Firebase en prod…). Excellent pour le SEO et crédibilise l'expertise.

- [x] **Internationalisation FR / EN** — Implémenté avec `react-i18next`. LanguageSwitcher dans la Navbar. Fichiers de traduction `fr.json` / `en.json`.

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
