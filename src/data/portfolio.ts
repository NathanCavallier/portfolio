// Imports des icones pour remplacer les émojis dans hobbies et autres sections
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaGithub, FaCode, FaBook, FaMusic, FaCoffee, FaBinoculars, FaGamepad, FaRobot } from 'react-icons/fa'



export const profile = {
  name: 'Nathan Imogo',
  title: 'Développeur Full-Stack',
  tagline: 'Je conçois des applications web, mobiles et IA — de l\'idée au déploiement.',
  location: 'Metz, France',
  email: 'nathan.imogo@outlook.fr',
  phone: '+33 7 53 61 24 71',
  linkedin: 'https://www.linkedin.com/in/nathan-imogo',
  github: 'https://github.com/nathan-imogo',
  seeking: ['Stage — du 15 Juin au 7 Août 2026 (10 semaines)', 'Alternance — Septembre 2026 (2 semaines/1 semaine ou 4j/1j)'],
}

export const about = {
  text: 'Passionné par la tech depuis toujours, je code parce que j\'aime transformer des idées en produits concrets que les gens utilisent vraiment. Ce qui me différencie ? Je pense produit avant de penser code — l\'utilisateur d\'abord, la stack ensuite. Je suis autant à l\'aise à prototyper une interface qu\'à architecturer un backend. Et quand je ne code pas, je dessine des univers narratifs ou j\'explore les dernières avancées en IA.',
}

export const hobbies = [
  { icon: FaBook, label: 'Manga & Anime', description: 'Naruto, One Piece, Attack on Titan : l\'art du storytelling japonais m\'inspire dans mes projets créatifs.', image: '/about/anime-manga.png' },
  { icon: FaMusic, label: 'Musique classique', description: 'Handel, Mozart, Bach, Beethoven : la musique classique m\'accompagne pendant mes sessions de code.', image: '/about/musique-classique.png' },
  { icon: FaCoffee, label: 'Cafés à Metz', description: 'Explorer les cafés messins, laptop en main, à la recherche du meilleur espresso pour coder.', image: '/about/cafe.png' },
  { icon: FaBinoculars, label: 'Astronomie', description: 'Fasciné par l\'infiniment grand : observer les étoiles remet le code en perspective.', image: '/about/astronomie.png' },
  { icon: FaGamepad, label: 'Game Design', description: 'Créateur d\'univers narratifs transmédia, Ever Prisoners combine jeu, roman et jeu de plateau.', image: '/about/game-design.png' },
  { icon: FaRobot, label: 'Intelligence Artificielle', description: 'Explorer les frontières de l\'IA, des modèles de GPT aux modèles embarqués, l\'avenir se construit maintenant.', image: '/about/intelligence-artificielle.png' },
]

export const skills = {
  frontend: ['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'Vue.js', 'HTML / CSS', 'Tailwind CSS'],
  backend: ['Node.js', '.NET Framework', 'PHP', 'Symfony', 'Django', 'REST API'],
  mobile: ['React Native', 'Flutter/Dart'],
  data: ['Firebase', 'MySQL', 'SQLite', 'Docker', 'Git', 'CI/CD'],
  tools: ['Visual Studio', 'VS Code', 'Xcode', 'GitHub', 'Figma'],
  languages: [{ lang: 'Français', level: 'Natif' }, { lang: 'Anglais', level: 'Conversationnel & Technique' }],
}

export const projects = [
  {
    id: 'imuchat',
    title: 'ImuChat',
    subtitle: 'Super-application sociale',
    description:
      'Application web, mobile et desktop inspirée des mangas, pensée comme alternative à WhatsApp avec intégration AR/VR. Accompagnée par le Pôle Entrepreneuriat Étudiant de Lorraine (PeeL).',
    stack: ['React Native', 'Next.js', 'Node.js', 'Firebase', 'TypeScript'],
    status: 'En cours',
    link: 'https://imuchat.app',
    featured: true,
    color: '#6ee7f7',
  },
  {
    id: 'alice',
    title: 'Alice 3100',
    subtitle: 'Assistant IA personnel',
    description:
      'Assistante IA avec animation Live2D, modules de créativité et développement, gestion de réunions, communication et scheduling sur réseaux sociaux.',
    stack: ['Next.js', 'TypeScript', 'Python', 'IA / LLM', 'Live2D'],
    status: 'En cours',
    link: null,
    featured: true,
    color: '#a78bfa',
  },
  {
    id: 'ticket-manager',
    title: 'Gestionnaire de Tickets',
    subtitle: 'Application Symfony',
    description:
      'Plateforme de gestion de tickets d\'erreurs avec workflow de validation, tests fonctionnels et gestion des flux utilisateurs.',
    stack: ['Symfony', 'PHP', 'MySQL', 'HTML/CSS'],
    status: 'Terminé',
    link: null,
    featured: false,
    color: '#f5c842',
  },
  {
    id: 'ecommerce',
    title: 'E-commerce Full-Stack',
    subtitle: 'Web & Mobile',
    description:
      'Site et application e-commerce complète avec vérification des parcours utilisateurs, tests fonctionnels front/back et optimisation de la stabilité.',
    stack: ['Django', 'React', 'React Native', 'MySQL'],
    status: 'Terminé',
    link: null,
    featured: false,
    color: '#34d399',
  },
  {
    id: 'docshare',
    title: 'Plateforme Documentaire',
    subtitle: 'Partage & comptes utilisateurs',
    description:
      'Système de partage de documents avec gestion complète des comptes utilisateurs via WordPress et l\'API REST.',
    stack: ['WordPress', 'PHP', 'JavaScript', 'REST API'],
    status: 'Terminé',
    link: null,
    featured: false,
    color: '#f97316',
  },
  {
    id: 'ever-prisoners',
    title: 'Ever Prisoners',
    subtitle: 'Univers narratif',
    description:
      'Univers narratif transmédia (jeu, roman, jeu de plateau) avec world-building détaillé, puzzles et dialogues par zone.',
    stack: ['Game Design', 'Écriture', 'Unity'],
    status: 'En cours',
    link: null,
    featured: false,
    color: '#ec4899',
  },
]

export const experiences = [
  {
    role: 'Développement Application Web/Mobile',
    org: 'Pôle Entrepreneuriat Étudiant de Lorraine (PeeL)',
    period: 'Sept. 2025 — Août 2026',
    location: 'Metz',
    description: 'Développement de ImuChat (imuchat.app) — super-application sociale web, mobile et desktop.',
    type: 'projet',
    missions: [
      'Conception et développement de l\'architecture fullstack (Next.js + Node.js + Firebase)',
      'Développement de l\'application mobile cross-platform avec React Native',
      'Mise en place du système de messagerie temps réel et notifications push',
      'Intégration AR/VR et animations manga-inspired',
    ],
    stack: ['React Native', 'Next.js', 'Node.js', 'Firebase', 'TypeScript'],
    result: 'Application en cours de développement avec accompagnement entrepreneurial PeeL.',
  },
  {
    role: 'Coordonnateur Robotique & IA',
    org: 'Fusion Jeunesse (ONG)',
    period: 'Fév. — Juin 2025',
    location: 'Saint-Avold',
    description: 'Coordination de projets en robotique et intelligence artificielle pour un public jeune.',
    type: 'pro',
    missions: [
      'Coordination d\'ateliers robotique et IA pour collégiens et lycéens',
      'Conception de supports pédagogiques interactifs',
      'Encadrement de projets de groupe de A à Z',
    ],
    stack: ['Python', 'Arduino', 'IA / ML'],
    result: 'Plusieurs projets menés à terme avec succès par les élèves.',
  },
  {
    role: 'Stage Développeur Web',
    org: 'Padem (ONG)',
    period: 'Oct. 2023 — Mai 2024',
    location: 'Luxembourg',
    description: 'Développement web full-stack dans un environnement international francophone.',
    type: 'stage',
    missions: [
      'Développement de fonctionnalités front-end et back-end',
      'Refonte de l\'interface utilisateur pour améliorer l\'UX',
      'Intégration d\'APIs tierces et optimisation des performances',
    ],
    stack: ['PHP', 'WordPress', 'JavaScript', 'MySQL', 'REST API'],
    result: 'Amélioration significative de l\'expérience utilisateur et des performances du site.',
  },
  {
    role: 'Alternant Communication Digitale',
    org: 'Vr-Time (Centre de loisirs)',
    period: 'Sept. 2021 — Mars 2022',
    location: 'Augny',
    description: 'Gestion de la communication digitale et création de contenus pour un centre de réalité virtuelle.',
    type: 'alternance',
    missions: [
      'Création de contenus visuels et rédactionnels pour les réseaux sociaux',
      'Gestion des campagnes marketing et community management',
      'Mise à jour et maintenance du site web',
    ],
    stack: ['Réseaux sociaux', 'Canva', 'WordPress'],
    result: 'Croissance de la visibilité en ligne et augmentation de la fréquentation.',
  },
  {
    role: 'Stagiaire Développeur Informatique',
    org: 'Vistesco Technologies',
    period: 'Juil. — Août 2020',
    location: 'Faulquemont',
    description: 'Première immersion professionnelle en développement informatique industriel.',
    type: 'stage',
    missions: [
      'Découverte de l\'environnement de développement industriel',
      'Participation au développement d\'outils internes',
      'Tests et documentation technique',
    ],
    stack: ['C#', '.NET', 'Outils internes'],
    result: 'Première expérience formatrice en environnement industriel.',
  },
]

export const education = [
  {
    degree: 'BUT Développement Web, Mobile & Desktop',
    school: 'IUT de Metz — Campus Saulcy',
    period: '2025 — 2026',
    level: 'Bac +2',
  },
  {
    degree: 'Bachelor Développeur Full Stack',
    school: 'Mewo Campus Métiers',
    period: '2026 — 2027',
    level: 'Bac +3',
  },
  {
    degree: 'DUT Génie Électrique & Informatique Industrielle',
    school: 'IUT de Saint-Dié',
    period: '2018 — 2020',
    level: 'Bac +2',
  },
]
