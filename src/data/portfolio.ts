export interface CodeSnippet {
  label: string;
  language: string;
  code: string;
}

export const profile = {
  name: "Nathan Imogo",
  title: "Développeur full-stack junior",
  tagline:
    "Je développe des applications web et des API. J’analyse les anomalies, automatise des tâches et documente les solutions.",
  location: "Metz, France",
  email: "nathan.imogo@outlook.fr",
  phone: "+33 7 53 61 24 71",
  linkedin: "https://www.linkedin.com/in/nathan-imogo",
  github: "https://github.com/NathanCavallier",
  cv: "/Nathan_Imogo_CV_Developpeur_Junior_Support_Applicatif.pdf",
};

export const about = {
  text:
    "Ma formation en génie électrique et informatique industrielle m’a amené vers le développement logiciel. Je travaille avec TypeScript, Node.js, C#/.NET et SQL, et je m’appuie sur les tests automatisés pour vérifier les parcours utilisateurs. Au Luxembourg, j’ai conçu PADEM Lab, une plateforme WordPress qui rassemble le suivi des projets et les documents d’une ONG.",
};

export const skills = {
  programming: ["C#", "C", "Python", "JavaScript", "TypeScript", "PHP", "SQL", "HTML5", "CSS3"],
  frontend: ["React.js", "Vue.js", "JavaScript", "TypeScript", "HTML5", "CSS3", "Next.js", "Tailwind CSS"],
  backend: [".NET", "ASP.NET Core", "Node.js", "Symfony", "API REST", "Django (notions)"],
  mobileDesktop: ["React Native", "WPF", "Windows Forms (WinForms)", "C#/.NET", "Flutter/Dart"],
  databases: ["MySQL", "PostgreSQL", "MongoDB", "SQLite", "SQL", "Bases de données relationnelles et NoSQL"],
  cloud: ["Microsoft Azure", "Google Cloud", "Firebase", "Supabase"],
  devops: ["Docker", "Git", "GitHub", "GitLab", "CI/CD (en cours)"],
  dataBi: ["Python", "SQL", "Microsoft Power BI", "Bases de données"],
  ai: ["IA générative", "Machine Learning", "LLM", "RAG", "Intégration applicative de l’IA"],
  systems: ["Windows", "Windows Server", "Linux", "TCP/IP", "VMware", "VirtualBox"],
  cybersecurity: ["Sécurité applicative", "Authentification JWT", "Autorisation OAuth 2.0"],
  softwareEngineering: [
    "Algorithmique",
    "Conception logicielle",
    "Architecture applicative",
    "Analyse fonctionnelle",
    "Débogage",
    "Maintenance corrective",
    "Documentation technique",
  ],
  qa: [
    "Tests unitaires",
    "Tests d’intégration",
    "Tests E2E",
    "Tests fonctionnels",
    "Validation logicielle",
    "Postman",
    "Swagger",
    "Jest",
    "Playwright",
  ],
  itSupport: [
    "Analyse d’incidents applicatifs",
    "Troubleshooting",
    "Ticketing",
    "Résolution d’anomalies",
    "Documentation utilisateur",
  ],
  industrialIot: [
    "Génie électrique",
    "Électronique",
    "Automatisme",
    "Robotique",
    "Arduino",
    "Raspberry Pi",
    "Systèmes embarqués",
    "IoT",
    "MATLAB",
    "Simulink",
  ],
  erp: ["SAP", "SAP S/4HANA", "ABAP", "Processus métiers"],
  tools: ["Visual Studio", "Visual Studio Code", "Postman", "Swagger", "phpMyAdmin", "Canva", "Xcode", "Figma"],
  projectManagement: [
    "Jira",
    "Trello",
    "Kanban",
    "Analyse des besoins métiers",
    "Coordination de projets techniques",
    "Gestion de projet entrepreneurial",
  ],
  transferable: [
    "Anglais technique",
    "Autonomie",
    "Rigueur",
    "Esprit d’analyse",
    "Polyvalence",
    "Capacité d’apprentissage",
    "Travail en équipe",
  ],
  wordpress: ["WordPress", "PHP", "Thèmes enfants", "Intégration de plugins", "Rôles et permissions", "API REST WordPress"],
};

export const spokenLanguages = [
  { lang: "Français", level: "Natif" },
  { lang: "Anglais", level: "Technique et professionnel" },
];

export const projects = [
  {
    id: "docshare",
    title: "PADEM Lab",
    subtitle: "Plateforme collaborative WordPress",
    description:
      "Conçue pour une ONG internationale, PADEM Lab centralise le suivi des projets, les documents et les échanges entre les équipes et leurs partenaires.",
    longDescription:
      "Les équipes de PADEM suivaient leurs projets avec plusieurs outils, et les documents et échanges se dispersaient entre les dossiers et les e-mails. Lors de mon stage au Luxembourg, j’ai analysé les besoins avec l’équipe, conçu les parcours et les maquettes, puis développé PADEM Lab pour réunir ces usages dans un espace WordPress commun.",
    stack: ["WordPress", "PHP", "JavaScript", "MySQL", "API REST", "Canva"],
    status: "Terminé",
    type: "pro" as const,
    link: null,
    github: "https://github.com/NathanCavallier/pademLabCode",
    featured: true,
    color: "#29a6a7",
    challenges: [
      "Adapter le thème Lativ avec des thèmes enfants et des vues dynamiques selon le rôle.",
      "Relier l’interface JavaScript à des API REST en PHP pour créer, consulter, modifier et supprimer les projets, ainsi que pour gérer les rôles et les fichiers.",
      "Configurer WP User Manager, FileBird, Shared Files, Popup Maker, GTranslate et miniOrange, puis résoudre les conflits entre extensions.",
    ],
    features: [
      "Tableau de bord et espaces dédiés aux projets, discussions, membres et ressources.",
      "Accès et affichage adaptés à cinq rôles. Administrateur, chef de projet, consultant, comptable et partenaire.",
      "Partage de documents et classement des ressources dans des dossiers.",
      "Parcours de connexion, d’inscription et de réinitialisation du mot de passe.",
    ],
    delivery:
      "J’ai suivi les priorités sur un tableau Kanban et ajusté les fonctionnalités avec ma tutrice lors des points réguliers. J’ai contribué au cahier des charges et rédigé des guides de prise en main, dont un guide pour l’onglet Projets. Les responsables de PADEM m’ont proposé de poursuivre le développement après le stage.",
    year: "2023-2024",
    images: [
      "/projects/padem/projects.png",
      "/projects/padem/login.png",
      "/projects/padem/signup.png",
    ],
  },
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
        label: "Entité Ticket | Doctrine ORM",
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
        label: "Ajout au panier | API call",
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
        label: "Prédiction IA | tri des déchets",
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
        label: "Context React | état du robot",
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

interface Experience {
  id: string;
  role: string;
  org: string;
  period: string;
  location?: string;
  description: string;
  type: "projet" | "pro" | "stage" | "alternance" | "entrepreneurial";
  projectId?: string;
  missions: string[];
  stack?: string[];
  result?: string;
}

export const experiences: Experience[] = [
  {
    id: "ateliers360",
    role: "Fondateur & Développeur Full-Stack",
    org: "Ateliers 360",
    period: "2025 | Présent",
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
    id: "fusion-jeunesse",
    role: "Coordonnateur Robotique & IA",
    org: "Fusion Jeunesse (ONG)",
    period: "Fév. | Juin 2025",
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
    id: "padem",
    role: "Stagiaire en développement web WordPress",
    org: "PADEM (ONG)",
    period: "Oct. 2023 | Mai 2024",
    location: "Luxembourg",
    description:
      "Conception et développement de PADEM Lab, une plateforme de suivi de projets pour les équipes de l’ONG et leurs partenaires.",
    type: "stage",
    projectId: "docshare",
    missions: [
      "Analyser les besoins avec l’équipe, préparer le cahier des charges et réaliser les maquettes sur Canva.",
      "Développer des thèmes enfants de Lativ et adapter l’affichage et les accès à cinq rôles utilisateurs.",
      "Configurer les extensions et développer des API REST en PHP utilisées par l’interface JavaScript.",
      "Suivre les priorités en Kanban, corriger les anomalies et rédiger les guides de prise en main.",
    ],
    stack: ["WordPress", "PHP", "JavaScript", "MySQL", "API REST"],
    result:
      "Les responsables de PADEM m’ont proposé de poursuivre le développement après le stage.",
  },
  {
    id: "vr-time",
    role: "Alternant Communication Digitale",
    org: "Vr-Time (Centre de loisirs)",
    period: "Sept. 2021 | Mars 2022",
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
    id: "vitesco",
    role: "Stagiaire Développeur Informatique",
    org: "Vitesco Technologies",
    period: "Juil. | Août 2020",
    location: "Faulquemont",
    description:
      "Développement et maintenance d’une application C# en environnement industriel.",
    type: "stage",
    missions: [
      "Développer et maintenir des outils internes en C#.",
      "Tester l’application et analyser les anomalies.",
      "Rédiger le manuel d’utilisation.",
    ],
    stack: ["C#", ".NET", "Outils internes"],
    result: "Une application testée et documentée pour ses utilisateurs.",
  },
  {
    id: "leclerc",
    role: "Employé commercial – vendeur",
    org: "E. Leclerc",
    period: "Juil. | Août 2019",
    location: "Saint-Dié-des-Vosges",
    description: "Vente et relation client en grande distribution.",
    type: "pro",
    missions: ["Vente et service aux clients."],
  },
  {
    id: "robot-dashboard",
    role: "Robot mobile et tableau de bord temps réel",
    org: "Projet académique",
    period: "2025",
    description: "Développement d’un tableau de bord pour superviser un robot mobile équipé de capteurs, de caméras et d’une pince.",
    type: "projet",
    projectId: "robot-dashboard",
    missions: [
      "Développer l’interface Next.js et le serveur Express.",
      "Relier le tableau de bord et le robot par WebSocket.",
      "Intégrer un module de classification d’images en Python.",
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "WebSocket", "ESP32", "Python", "TensorFlow", "Arduino"],
  },
  {
    id: "ticket-manager",
    role: "Gestionnaire de tickets",
    org: "Projet académique",
    period: "2024",
    description: "Application Symfony pour suivre les incidents, du signalement à la résolution et à la validation.",
    type: "projet",
    projectId: "ticket-manager",
    missions: [
      "Concevoir les parcours utilisateurs et les états des tickets.",
      "Vérifier les flux et les cas d’erreur avec des tests fonctionnels.",
    ],
    stack: ["Symfony", "PHP", "Doctrine", "MySQL"],
  },
  {
    id: "ecommerce",
    role: "Airneis – E-commerce web et mobile",
    org: "Projet académique",
    period: "2024",
    description: "Développement et validation d’une plateforme e-commerce avec des parcours d’achat sur le web et sur mobile.",
    type: "projet",
    projectId: "ecommerce",
    missions: [
      "Vérifier les parcours d’achat et le fonctionnement du frontend et du backend.",
      "Analyser les anomalies et contribuer à la stabilité de l’application.",
    ],
    stack: ["Django", "React", "React Native", "MySQL"],
  },
  {
    id: "portfolio",
    role: "Portfolio professionnel",
    org: "Projet personnel",
    period: "En ligne",
    description: "Site bilingue qui présente mes expériences, les études de cas et mes coordonnées.",
    type: "projet",
    missions: [
      "Structurer les données et générer des pages de projet avec Next.js.",
      "Mettre en place une navigation responsive et les traductions françaises et anglaises.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Firebase"],
  },
  {
    id: "alice",
    role: "Alice 3100 – Assistante IA",
    org: "Projet personnel",
    period: "En développement",
    description: "Application personnelle qui explore les interactions avec des modèles d’IA et un avatar animé.",
    type: "projet",
    projectId: "alice",
    missions: [
      "Développer l’interface Next.js et intégrer un avatar Live2D.",
      "Explorer les interactions avec les modèles d’IA à travers une API et une interface conversationnelle.",
    ],
    stack: ["Next.js", "TypeScript", "Express", "MongoDB", "Live2D"],
  },
  {
    id: "imutask",
    role: "ImuTask – Application web",
    org: "Projet entrepreneurial",
    period: "En développement",
    description: "Application web en cours de développement avec des API et des interactions en temps réel.",
    type: "entrepreneurial",
    missions: [
      "Développer l’application en Next.js et TypeScript.",
      "Vérifier les parcours et les intégrations avec Jest et Playwright.",
    ],
    stack: ["Next.js", "TypeScript", "API REST", "Jest", "Playwright"],
  },
];

export const education = [
  {
    degree: "Licence (BUT) : Développement Web, Mobile et Desktop",
    school: "IUT de Metz - Campus Saulcy",
    period: "2025 - 2026",
    location: "Metz, France",
  },
  {
    degree: "Bachelor Développeur Full Stack (en stage)",
    school: "Mewo Campus Métiers",
    period: "2023 - 2024",
    location: "Metz, France",
  },
  {
    degree: "Licence (DUT) : Génie Électrique et Informatique Industrielle",
    school: "IUT de Saint-Dié",
    period: "2018 - 2020",
    location: "Saint-Dié-des-Vosges, France",
  },
];
