# 🚀 portfolio.imogo.org — Nathan Imogo

Portfolio professionnel full-stack — Next.js 14 · TypeScript · Tailwind CSS · Firebase

---

## ⚡ Démarrage rapide

```bash
# 1. Installer les dépendances
npm install

# 2. Configurer Firebase (voir section ci-dessous)
cp .env.example .env.local
# → Remplir les variables dans .env.local

# 3. Lancer en développement
npm run dev
# → http://localhost:3000
```

---

## 🔥 Configuration Firebase

### 1. Créer le projet Firebase

1. Aller sur [console.firebase.google.com](https://console.firebase.google.com)
2. Créer un nouveau projet : `portfolio-imogo`
3. Activer **Firestore Database** (mode production)
4. Activer **Storage** (pour les images de projets)
5. Ajouter une application **Web**
6. Copier la config dans `.env.local`

### 2. Déployer les règles Firestore

```bash
npm install -g firebase-tools
firebase login
firebase init firestore
firebase deploy --only firestore:rules
```

### 3. Collections Firestore créées automatiquement

- `messages` — formulaire de contact
- `projects` — projets dynamiques (optionnel, statique par défaut)

---

## 📁 Structure du projet

```
src/
├── app/
│   ├── layout.tsx          # Layout racine + métadonnées SEO
│   ├── page.tsx            # Page principale (assemblage sections)
│   └── globals.css         # Styles globaux + polices
├── components/
│   ├── Navbar.tsx          # Navigation fixe avec scroll effect
│   ├── Footer.tsx          # Pied de page
│   └── sections/
│       ├── Hero.tsx        # Section d'accueil + stats + CTA
│       ├── Projects.tsx    # Grille projets avec toggle "voir plus"
│       ├── Skills.tsx      # Compétences par catégories
│       ├── Parcours.tsx    # Timeline expériences + formations
│       └── Contact.tsx     # Formulaire → Firebase Firestore
├── data/
│   └── portfolio.ts        # ✏️ TOUTES les données à personnaliser ici
└── lib/
    ├── firebase.ts         # Initialisation Firebase
    └── contact.ts          # Envoi messages vers Firestore
```

---

## ✏️ Personnalisation

**Tout le contenu est centralisé dans `src/data/portfolio.ts` :**

```ts
// Modifier le profil
export const profile = { name, tagline, email, ... }

// Ajouter un projet
export const projects = [
  { id, title, subtitle, description, stack, status, link, featured, color }
]

// Mettre à jour les compétences
export const skills = { frontend, backend, mobile, data, tools }
```

**Ajouter la photo de profil :**

- Placer `photo.jpg` dans `/public/`
- Dans `Hero.tsx`, remplacer le bloc initiales par `<Image src="/photo.jpg" .../>`

**Ajouter les CVs :**

- Placer les PDFs dans `/public/`
  - `Nathan_CV_Stage_Developpeur.pdf`
  - `Nathan_CV_Alternance_Developpeur.pdf`

---

## 🚀 Déploiement sur Vercel

```bash
# Option 1 — CLI
npm install -g vercel
vercel

# Option 2 — Dashboard
# 1. Pousser sur GitHub
# 2. Importer le repo sur vercel.com
# 3. Ajouter les variables d'environnement Firebase
# 4. Deploy !
```

**Domaine personnalisé :**
Dans Vercel > Settings > Domains → Ajouter `portfolio.imogo.org`
Puis dans votre registrar DNS → CNAME `portfolio` → `cname.vercel-dns.com`

---

## 🗺️ Roadmap

### Phase 1 — MVP ✅

- [x] Design système (dark, typographie Syne + DM Sans)
- [x] Sections : Hero, Projets, Compétences, Parcours, Contact
- [x] Formulaire de contact → Firebase Firestore
- [x] Responsive mobile
- [x] SEO basique

### Phase 2

- [ ] Photo de profil réelle
- [ ] Animations Framer Motion (fade-up au scroll)
- [ ] Page projet individuelle `/projets/[id]`
- [ ] Mode admin pour gérer projets dynamiquement

### Phase 3

- [ ] Blog / articles techniques
- [ ] Analytics Firebase
- [ ] Internationalisation FR/EN
- [ ] Alice intégrée (chatbot portfolio)

---

## 🛠️ Stack

| Technologie | Usage |
|---|---|
| Next.js 14 | Framework React (App Router) |
| TypeScript | Typage statique |
| Tailwind CSS | Styles utilitaires |
| Firebase Firestore | Base de données (messages) |
| Firebase Storage | Images des projets |
| Vercel | Déploiement & hosting |

---

Fait avec ❤️ · Nathan Imogo · Metz, France
# portfolio
# portfolio
# portfolio
