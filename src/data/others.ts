import { CodeSnippet } from "./portfolio";

export const others = [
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
        id: "ever-prisoners",
        title: "Ever Prisoners",
        subtitle: "Univers narratif transmédia",
        description:
            "Univers narratif de 48 Prisons-Royaumes organisées autour de 7 Piliers de la Captivité, décliné en jeu vidéo, roman et jeu de plateau.",
        longDescription:
            "Ever Prisoners est un univers narratif transmédia composé de 48 Prisons-Royaumes interconnectées, organisées selon 7 Piliers de la Captivité (Chronos, Polis, Logos, Soma, Ananké, Maya, Topos). Le projet comprend une bible d'univers détaillée, un world-building multi-couches (cosmique, social, factions), des puzzles intégrés à la narration et un système de dialogues ramifiés. Chaque support (jeu vidéo, roman, jeu de plateau) offre une perspective unique sur le même univers.",
        stack: ["Game Design", "World-building", "Node.js", "TypeScript"],
        status: "En cours",
        type: "personnel" as const,
        link: null,
        github: "https://github.com/Ever-Prisoners/ever_prisoners_01",
        featured: false,
        color: "#ec4899",
        challenges: [
            "Cohérence narrative à travers 48 Prisons-Royaumes interconnectées",
            "Conception de puzzles qui s'intègrent naturellement à l'histoire",
            "Équilibrage entre liberté exploratoire et progression guidée",
        ],
        features: [
            "Bible d'univers avec 7 Piliers et 48 Prisons-Royaumes",
            "Système de puzzles contextuels par zone",
            "Dialogues ramifiés avec conséquences",
            "Adaptation transmédia (jeu, roman, plateau)",
        ],
        year: "2024-2026",
        codeSnippets: [] as CodeSnippet[],
    },
];
