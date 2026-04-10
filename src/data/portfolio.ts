export const profile = {
  name: 'Nathan Imogo',
  title: 'Développeur Full-Stack',
  tagline: 'Je conçois des applications web, mobiles et IA — de l\'idée au déploiement.',
  location: 'Metz, France',
  email: 'nathan.imogo@outlook.fr',
  phone: '+33 7 53 61 24 71',
  linkedin: 'https://www.linkedin.com/in/nathan-imogo',
  github: 'https://github.com/nathan-imogo',
  seeking: ['Stage — Juin à Août 2026 (10 semaines)', 'Alternance — Septembre 2026 (4j/1j)'],
}

export const skills = {
  frontend: ['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'Vue.js', 'HTML / CSS', 'Tailwind CSS'],
  backend: ['Node.js', '.NET Framework', 'PHP', 'Symfony', 'Django', 'REST API'],
  mobile: ['React Native', 'Swift / SwiftUI'],
  data: ['Firebase', 'MySQL', 'SQLite', 'Docker', 'Kubernetes'],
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
  },
  {
    role: 'Coordonnateur Robotique & IA',
    org: 'Fusion Jeunesse (ONG)',
    period: 'Fév. — Juin 2025',
    location: 'Saint-Avold',
    description: 'Coordination de projets en robotique et intelligence artificielle pour un public jeune.',
    type: 'pro',
  },
  {
    role: 'Stage Développeur Web',
    org: 'Padem (ONG)',
    period: 'Oct. 2023 — Mai 2024',
    location: 'Luxembourg',
    description: 'Développement web full-stack dans un environnement international francophone.',
    type: 'stage',
  },
  {
    role: 'Alternant Communication Digitale',
    org: 'Vr-Time (Centre de loisirs)',
    period: 'Sept. 2021 — Mars 2022',
    location: 'Augny',
    description: 'Gestion de la communication digitale et création de contenus pour un centre de réalité virtuelle.',
    type: 'alternance',
  },
  {
    role: 'Stagiaire Développeur Informatique',
    org: 'Vistesco Technologies',
    period: 'Juil. — Août 2020',
    location: 'Faulquemont',
    description: 'Première immersion professionnelle en développement informatique industriel.',
    type: 'stage',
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
