export interface CodeSnippet {
  label: string;
  language: string;
  code: string;
}

export const profile = {
  name: "Nathan Imogo",
  title: "Développeur Full-Stack",
  tagline:
    "Je conçois des applications web, mobiles et IA — de l'idée au déploiement.",
  location: "Metz, France",
  email: "nathan.imogo@outlook.fr",
  phone: "+33 7 53 61 24 71",
  linkedin: "https://www.linkedin.com/in/nathan-imogo",
  github: "https://github.com/NathanCavallier",
  seeking: [
    "Stage : Janvier/Février 2027 (3 à 6 mois)",
    "Alternance : Septembre/Octobre 2026 (4 jours en entreprise / 1 jour en formation)",
  ],
};

export const about = {
  text:
    "Passionné par la tech depuis toujours, je code parce que j'aime transformer des idées en produits concrets que les gens utilisent vraiment. Ce qui me différencie ? Je pense produit avant de penser code — l'utilisateur d'abord, la stack ensuite. Je suis autant à l'aise à prototyper une interface qu'à architecturer un backend. Et quand je ne code pas, je dessine des univers narratifs ou j'explore les dernières avancées en IA.",
};

export const skills = {
  frontend: [
    "React.js",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Vue.js",
    "HTML / CSS",
    "Tailwind CSS",
  ],
  backend: [
    "Node.js",
    ".NET Framework",
    "PHP",
    "Symfony (notions)",
    "Django (notions)",
    "REST API",
  ],
  mobile: ["React Native", "Flutter/Dart"],
  data: [
    "Firebase",
    "MySQL",
    "SQLite",
    "MongoDB",
    "Docker (en cours)",
    "Git",
    "CI/CD (en cours)",
  ],
  tools: ["Visual Studio", "VS Code", "Xcode", "GitHub", "Figma"],
  languages: [{ lang: "Français", level: "Natif" }, {
    lang: "Anglais",
    level: "Conversationnel & Technique",
  }],
};

export const projects = [
  {
    id: "alice",
    title: "Alice 3100",
    subtitle: "Assistant IA personnel",
    description:
      "Assistante IA avec animation Live2D, modules de créativité et développement, gestion de réunions, communication et scheduling sur réseaux sociaux.",
    longDescription:
      "Alice 3100 est une assistante IA personnelle combinant un avatar Live2D interactif avec des modules spécialisés : créativité (génération de contenu), développement (aide au code), gestion de réunions et scheduling réseaux sociaux. Elle utilise des modèles de langage avancés pour comprendre le contexte et fournir des réponses pertinentes.",
    stack: ["Next.js", "TypeScript", "Python", "IA / LLM", "Live2D"],
    status: "En cours",
    type: "personnel" as const,
    link: null,
    github: "https://github.com/NathanCavallier/alice_ai",
    featured: false,
    color: "#a78bfa",
    challenges: [
      "Intégration fluide du rendu Live2D avec React",
      "Orchestration de multiples agents IA spécialisés",
      "Latence minimale pour une interaction naturelle",
    ],
    features: [
      "Avatar Live2D avec lip-sync et expressions",
      "Modules créativité, dev et planning",
      "Mémoire contextuelle entre sessions",
      "Interface conversationnelle naturelle",
    ],
    year: "2025-2026",
    codeSnippets: [
      {
        label: "Lip-sync & Emotion engine",
        language: "typescript",
        code: `// Mapping voyelle → forme de bouche pour lip-sync Live2D
const CHAR_TO_MOUTH: Record<string, { form: number; open: number }> = {
  'a': { form: 1, open: 1 },
  'e': { form: 1, open: 0.7 },
  'i': { form: 1, open: 0.4 },
  'o': { form: -1, open: 1 },
  'u': { form: -1, open: 0.4 },
};

interface DisplayMessage {
  id: string;
  sender: 'user' | 'alice';
  text: string;
  timestamp: Date;
  isSending?: boolean;
  error?: boolean;
}`,
      },
    ] as CodeSnippet[],
  },
  {
    id: "ticket-manager",
    title: "Gestionnaire de Tickets",
    subtitle: "Application Symfony",
    description:
      "Plateforme de gestion de tickets d'erreurs avec workflow de validation, tests fonctionnels et gestion des flux utilisateurs.",
    longDescription:
      "Application web de gestion de tickets développée avec Symfony dans le cadre d'un projet scolaire. Elle permet le suivi complet du cycle de vie des bugs : création, assignation à un technicien, résolution et validation. Le système inclut des workflows de validation multi-étapes, des entités Doctrine avec lifecycle callbacks, et une suite de tests fonctionnels assurant la stabilité.",
    stack: ["Symfony", "PHP", "MySQL", "Doctrine", "Twig"],
    status: "Terminé",
    type: "scolaire" as const,
    link: null,
    github: null,
    featured: false,
    color: "#f5c842",
    challenges: [
      "Conception d'un workflow de validation multi-étapes robuste",
      "Gestion des permissions et rôles utilisateurs (RBAC)",
      "Écriture de tests fonctionnels couvrant tous les scénarios critiques",
    ],
    features: [
      "Dashboard avec métriques et filtres avancés",
      "Workflow de validation configurable",
      "Notifications email automatiques",
      "Export des rapports en CSV",
    ],
    year: "2024",
    codeSnippets: [
      {
        label: "Entité Ticket — Doctrine ORM",
        language: "php",
        code: `#[HasLifecycleCallbacks]
#[ORM\\Entity(repositoryClass: TicketRepository::class)]
#[Broadcast]
class Ticket
{
    #[ORM\\Id]
    #[ORM\\GeneratedValue]
    #[ORM\\Column]
    private ?int $id = null;

    #[ORM\\Column(length: 255)]
    private ?string $etat = "En attente";

    #[ORM\\ManyToOne(inversedBy: 'tickets')]
    #[ORM\\JoinColumn(nullable: false)]
    private Client $client;

    #[ORM\\ManyToOne(inversedBy: 'tickets')]
    #[ORM\\JoinColumn(nullable: true, onDelete: 'SET NULL')]
    private ?Technicien $technicien;

    #[PrePersist]
    public function prePersistCall() {
        $this->createdAt = new \\DateTime('now');
    }
}`,
      },
    ] as CodeSnippet[],
  },
  {
    id: "ecommerce",
    title: "Airneis E-commerce",
    subtitle: "Web & Mobile",
    description:
      "Site et application e-commerce complète avec panier, checkout sécurisé, panel admin et application mobile React Native.",
    longDescription:
      "Plateforme e-commerce complète développée dans le cadre d'un projet scolaire avec Django pour le backend et React/React Native pour le frontend. L'application offre une expérience d'achat fluide sur web et mobile avec catalogue produits, panier persistant, système de paiement, et un panel d'administration complet pour la gestion des commandes.",
    stack: ["Django", "React", "React Native", "MySQL"],
    status: "Terminé",
    type: "scolaire" as const,
    link: null,
    github: "https://github.com/NNA-ali/airneis-ecommerce-site",
    featured: false,
    color: "#34d399",
    challenges: [
      "Unification de l'expérience utilisateur entre web et mobile",
      "Optimisation des performances du panier et du checkout",
      "Tests de charge et gestion de la concurrence sur le stock",
    ],
    features: [
      "Catalogue produits avec recherche et filtres",
      "Panier persistant et checkout sécurisé",
      "Panel admin pour gestion des commandes",
      "Application mobile native avec React Native",
    ],
    year: "2024",
    codeSnippets: [
      {
        label: "Ajout au panier — API call",
        language: "javascript",
        code: `export const addToCart = async (
  product_id, user_id, qty, price,
  shipping_amount, current_address, color, size, cart_id
) => {
  const formData = new FormData();
  formData.append('product', product_id);
  formData.append('user', user_id);
  formData.append('qty', qty);
  formData.append('price', price);
  formData.append('shipping_amount', shipping_amount);
  formData.append('country', current_address);
  formData.append('size', size);
  formData.append('color', color);
  formData.append('cart_id', cart_id);

  const response = await apiInstance.post('cart-view/', formData);
  Toast.fire({ icon: 'success', title: 'Added To Cart' });
};`,
      },
    ] as CodeSnippet[],
  },
  {
    id: "docshare",
    title: "Plateforme Documentaire",
    subtitle: "Partage & comptes utilisateurs",
    description:
      "Système de gestion de projets et partage de documents avec gestion des rôles utilisateurs via WordPress et l'API REST.",
    longDescription:
      "Plateforme de gestion de projets et de documents construite sur WordPress avec une couche personnalisée utilisant l'API REST, développée lors d'un stage chez Padem (ONG, Luxembourg). Le système inclut la gestion multi-rôles (administrateur, coordinateur, chef de projet, partenaire, comptable, consultant), l'upload et le partage de documents avec permissions fines, et des modules de visioconférence et réunions.",
    stack: ["WordPress", "PHP", "JavaScript", "REST API"],
    status: "Terminé",
    type: "pro" as const,
    link: null,
    github: "https://github.com/NathanCavallier/pademLabCode",
    featured: false,
    color: "#f97316",
    challenges: [
      "Extension de WordPress au-delà de son usage classique blog/CMS",
      "Sécurisation de l'upload et du partage de fichiers",
      "Gestion multi-rôles avec permissions hiérarchiques",
    ],
    features: [
      "Upload et prévisualisation de documents",
      "Gestion multi-rôles (admin, coordinateur, chef de projet, etc.)",
      "Modules visioconférence et réunions intégrés",
      "Historique des accès et téléchargements",
    ],
    year: "2023-2024",
    codeSnippets: [
      {
        label: "Vérification des rôles utilisateurs",
        language: "javascript",
        code: `function checkIfUserIsAdmin() {
  fetch(users_list.urls.Administrateur, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' }
  })
  .then(response => response.json())
  .then(data => {
    const emails = data.map(item => item.chief_email);
    if (emails.includes(userEmail)) {
      userRole = 'Administrateur';
      document.getElementById('userRoleToDispaly')
        .style.backgroundColor =
          users_list.bacground_colors.Administrateur;
    } else {
      checkIfUserIsCoordinator(); // chaîne de vérification
    }
  });
}`,
      },
    ] as CodeSnippet[],
  },
  {
    id: "robot-dashboard",
    title: "Robot Mobile Dashboard",
    subtitle: "IoT & IA embarquée",
    description:
      "Dashboard temps réel pour robot mobile avec pince et caméras, incluant un module IA de tri des déchets basé sur MobileNetV2.",
    longDescription:
      "Projet scolaire de dashboard pour robot mobile équipé d'une pince et de caméras. L'application comprend un frontend Next.js avec visualisation temps réel via WebSocket, un backend Node.js/Express, un module IA Python (MobileNetV2 fine-tuné) pour la classification des déchets, et le code ESP32/Arduino pour le contrôle du robot. Le tout communique en temps réel via WebSocket.",
    stack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Python",
      "TensorFlow",
      "Arduino",
    ],
    status: "Terminé",
    type: "scolaire" as const,
    link: null,
    github: "https://github.com/NathanCavallier/robot_mobile_dashboard.git",
    featured: true,
    color: "#14b8a6",
    challenges: [
      "Communication WebSocket temps réel entre dashboard et robot ESP32",
      "Fine-tuning de MobileNetV2 pour la classification des déchets",
      "Gestion du state robot (capteurs, caméras, pince) côté frontend",
    ],
    features: [
      "Dashboard temps réel avec état du robot et logs",
      "Module IA de classification des déchets (MobileNetV2)",
      "Contrôle à distance via commandes WebSocket",
      "Architecture frontend/backend/robot/IA modulaire",
    ],
    year: "2025",
    codeSnippets: [
      {
        label: "Prédiction IA — tri des déchets",
        language: "python",
        code:
          `def predict_trash(image_path: str, model, class_names: list, img_size: int):
    """Prédit la classe de déchet sur une image donnée."""
    img = Image.open(image_path).convert('RGB')
    img = img.resize((img_size, img_size))
    arr = preprocess_input(np.array(img))
    tensor = np.expand_dims(arr, axis=0)

    preds = model.predict(tensor)
    idx = int(np.argmax(preds, axis=1)[0])
    return class_names[idx], float(preds[0][idx])

# Classes: papier, plastique, verre, metal, autres
label, confidence = predict_trash("photo.jpg", model,
    ['papier', 'plastique', 'verre', 'metal', 'autres'], 224)`,
      },
      {
        label: "Context React — état du robot",
        language: "typescript",
        code: `interface RobotContextType {
  robotState: RobotState | null;
  robotConfig: RobotConfiguration | null;
  isLoadingState: boolean;
  sendCommand: (command: CommandPayload) => Promise<void>;
  fetchRobotState: () => Promise<void>;
  logs: RobotLog[];
  fetchLogs: (page?: number, limit?: number) => Promise<void>;
  addLogManually: (log: RobotLog) => void;
}

export const RobotContext =
  createContext<RobotContextType | undefined>(undefined);`,
      },
    ] as CodeSnippet[],
    images: [
      "/projects/robot-dashboard/dashboard.png",
      "/projects/robot-dashboard/historique_tris.png",
      "/projects/robot-dashboard/image_durant_projet.png",
      "/projects/robot-dashboard/image_robot.png",
      "/projects/robot-dashboard/labo_ia.png",
      "/projects/robot-dashboard/logo_tribotik.png",
      "/projects/robot-dashboard/organigramme_generale.png",
      "/projects/robot-dashboard/systeme_et_log.png",
    ],
  },
];

export type ProjectType = typeof projects[number]["type"];

export const experiences = [
  {
    role: "Fondateur & Développeur Full-Stack",
    org: "Ateliers 360",
    period: "2025 — Présent",
    location: "Metz, France",
    description:
      "Création d'Ateliers 360, une plateforme et structure éducative dédiée à la vulgarisation scientifique, à la robotique, à l'intelligence artificielle et au numérique à travers des ateliers pratiques et des projets interdisciplinaires.",
    type: "entrepreneurial",
    missions: [
      "Développement de l'écosystème numérique Ateliers 360 (site web, gestion des ateliers et ressources pédagogiques)",
      "Conception d'une architecture évolutive pour le suivi des participants et des groupes",
      "Création de contenus pédagogiques et de parcours d'apprentissage",
      "Organisation et animation d'ateliers scientifiques et technologiques",
      "Gestion de la communication, des partenariats et du développement de l'activité",
      "Conception d'outils numériques facilitant la préparation et le suivi des interventions",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Firebase",
      "Tailwind CSS",
      "Arduino",
      "Python",
    ],
    result:
      "Développement d'une offre éducative complète combinant pédagogie, innovation technologique et accompagnement des publics scolaires et associatifs.",
  },
  {
    role: "Coordonnateur Robotique & IA",
    org: "Fusion Jeunesse (ONG)",
    period: "Fév. — Juin 2025",
    location: "Saint-Avold",
    description:
      "Coordination de projets en robotique et intelligence artificielle pour un public jeune.",
    type: "pro",
    missions: [
      "Coordination d'ateliers robotique et IA pour collégiens et lycéens",
      "Conception de supports pédagogiques interactifs",
      "Encadrement de projets de groupe de A à Z",
    ],
    stack: ["Python", "Arduino", "IA / ML"],
    result: "Plusieurs projets menés à terme avec succès par les élèves.",
  },
  {
    role: "Stage Développeur Web",
    org: "Padem (ONG)",
    period: "Oct. 2023 — Mai 2024",
    location: "Luxembourg",
    description:
      "Développement web full-stack dans un environnement international francophone.",
    type: "stage",
    missions: [
      "Développement de la plateforme documentaire avec gestion multi-rôles",
      "Intégration de modules visioconférence et réunions via l'API REST WordPress",
      "Refonte de l'interface utilisateur pour améliorer l'UX",
      "Mise en place de la vérification des rôles et permissions utilisateurs",
    ],
    stack: ["PHP", "WordPress", "JavaScript", "MySQL", "REST API"],
    result:
      "Plateforme de gestion de projets livrée et utilisée par l'équipe internationale.",
  },
  {
    role: "Alternant Communication Digitale",
    org: "Vr-Time (Centre de loisirs)",
    period: "Sept. 2021 — Mars 2022",
    location: "Augny",
    description:
      "Gestion de la communication digitale et création de contenus pour un centre de réalité virtuelle.",
    type: "alternance",
    missions: [
      "Création de contenus visuels et rédactionnels pour les réseaux sociaux",
      "Gestion des campagnes marketing et community management",
      "Mise à jour et maintenance du site web",
    ],
    stack: ["Réseaux sociaux", "Canva", "WordPress"],
    result:
      "Croissance de la visibilité en ligne et augmentation de la fréquentation.",
  },
  {
    role: "Stagiaire Développeur Informatique",
    org: "Vitesco Technologies",
    period: "Juil. — Août 2020",
    location: "Faulquemont",
    description:
      "Première immersion professionnelle en développement informatique industriel.",
    type: "stage",
    missions: [
      "Découverte de l'environnement de développement industriel",
      "Participation au développement d'outils internes",
      "Tests et documentation technique",
    ],
    stack: ["C#", ".NET", "Outils internes"],
    result: "Première expérience formatrice en environnement industriel.",
  },
];

export const education = [
  {
    degree: "Bachelor Concepteur Développeur d'Applications",
    school: "Mewo Campus Métiers | Metz",
    period: "2026 — 2027",
    level: "Bac +3",
  },
  {
    degree: "BUT Développement Web, Mobile & Desktop",
    school: "IUT de Metz | Campus Saulcy",
    period: "2025 - 2026",
    level: "Bac +2",
  },
  {
    degree: "DUT Génie Électrique & Informatique Industrielle",
    school: "IUT de Saint-Dié",
    period: "2018 — 2020",
    level: "Bac +2",
  },
];
