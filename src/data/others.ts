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
        id: "ateliers360",
        title: "Ateliers 360",
        subtitle: "Sciences, numérique et innovation pour tous",
        description:
            "Structure éducative proposant des ateliers, formations et projets en sciences, programmation, robotique, électronique, intelligence artificielle et culture numérique pour les établissements scolaires, associations, collectivités et particuliers.",
        longDescription:
            "Ateliers 360 est un projet éducatif et technologique ayant pour mission de rendre les sciences et le numérique accessibles à tous grâce à une pédagogie active basée sur l'expérimentation, la création et la manipulation. Fondé par Nathan Imogo, diplômé en Génie Électrique et Informatique Industrielle (GEII) et passionné par la transmission des connaissances, le projet propose des ateliers adaptés aux écoles, collèges, lycées, structures jeunesse, associations et collectivités. Les participants découvrent la programmation, la robotique, l'électronique, l'intelligence artificielle, la chimie, la physique et la fabrication numérique à travers des projets concrets favorisant la curiosité, la créativité, l'esprit critique et le travail collaboratif.",
        stack: [
            "Next.js",
            "React",
            "TypeScript",
            "Firebase",
            "Arduino",
            "Python",
            "Node.js",
        ],
        status: "En cours",
        type: "entrepreneurial" as const,
        link: "https://ateliers360.fr",
        github: null,
        featured: true,
        color: "#f59e0b", // orange
        challenges: [
            "Rendre accessibles des concepts scientifiques et technologiques parfois complexes à des publics variés",
            "Concevoir des ateliers pratiques adaptés à différents âges et niveaux scolaires",
            "Développer une offre pédagogique évolutive tout en maintenant une forte qualité d'accompagnement",
            "Construire des partenariats durables avec les établissements scolaires, associations et collectivités",
        ],
        features: [
            "Ateliers de programmation (Scratch, Python, développement web)",
            "Initiation à la robotique et à l'électronique avec Arduino et capteurs",
            "Découverte de l'intelligence artificielle et des objets connectés",
            "Expériences scientifiques en chimie et physique",
            "Projets interdisciplinaires et escape games pédagogiques",
            "Suivi pédagogique et ressources adaptées aux participants",
            "Interventions mobiles dans les établissements et structures partenaires",
            "Formations, conférences et actions de sensibilisation au numérique",
        ],
        year: "2025-2026",
        codeSnippets: [] as CodeSnippet[],
        images: [
            "/projects/ateliers360/logo_ateliers360_transparent.png",
        ],
    },
    {
        id: "cards-game",
        title: "Jeu de Cartes Multi-Games",
        subtitle: "Bataille, Belote, Tarot avec IA",
        description:
            "Application web de jeu de cartes intégrant plusieurs jeux classiques français avec un joueur IA, interface moderne et système de paramètres.",
        longDescription:
            "Projet personnel de développement d'une plateforme de jeu de cartes en ligne. L'application supporte trois jeux : la Bataille, la Belote et le Tarot, chacun avec ses règles spécifiques. Un joueur IA intelligent permet de jouer seul, et l'interface utilisateur est conçue pour une expérience fluide. Le backend est développé en TypeScript avec Deno, et le frontend utilise JavaScript vanilla avec une architecture modulaire.",
        stack: ["TypeScript", "Deno", "JavaScript", "HTML", "CSS"],
        status: "En pause",
        type: "scolaire" as const,
        link: null,
        github: null,
        featured: true,
        color: "#3b82f6",
        challenges: [
            "Implémentation des règles complexes de chaque jeu (Belote, Tarot)",
            "Développement d'un joueur IA performant pour tous les jeux",
            "Architecture modulaire pour supporter plusieurs jeux",
        ],
        features: [
            "Trois jeux intégrés : Bataille, Belote, Tarot",
            "Joueur IA avec différents niveaux de difficulté",
            "Interface utilisateur responsive et moderne",
            "Système de paramètres et sauvegarde des parties",
            "Architecture backend/frontend séparée",
        ],
        year: "2025",
        codeSnippets: [
            {
                label: "Règles de la Belote | calcul des points",
                language: "typescript",
                code: `export class BeloteRules implements GameRules {

  calculateScore(hand: Card[], trumpSuit: Suit): number {

    let score = 0;

    for (const card of hand) {

      if (card.suit === trumpSuit) {

        score += this.trumpValues[card.rank];

      } else {

        score += this.normalValues[card.rank];

      }

    }

    return score;

  }

  // Atouts: 7=0, 8=0, 9=14, 10=10, V=20, D=3, R=4, As=11

  private trumpValues = { '7': 0, '8': 0, '9': 14, '10': 10, 'V': 20, 'D': 3, 'R': 4, 'A': 11 };

  private normalValues = { '7': 0, '8': 0, '9': 0, '10': 10, 'V': 2, 'D': 3, 'R': 4, 'A': 11 };

}`,
            },
            {
                label: "Joueur IA | logique de jeu",
                language: "typescript",
                code: `export class IAPlayer extends Player {

  playCard(possibleCards: Card[], gameState: GameState): Card {

    // Logique simple : jouer la carte la plus forte possible

    const sorted = possibleCards.sort((a, b) => this.cardValue(b) - this.cardValue(a));

    return sorted[0];

  }

  private cardValue(card: Card): number {

    const rankOrder = ['7', '8', '9', '10', 'V', 'D', 'R', 'A'];

    return rankOrder.indexOf(card.rank);

  }

}`,
            },
            {
                label: "Gestion des parties | sauvegarde",
                language: "typescript",
                code: `export class GameSession {

  constructor(private storage: StorageService) {}

  async saveSession(session: SessionData): Promise<void> {

    await this.storage.save('game_session.json', session);

  }

  async loadSession(): Promise<SessionData | null> {

    return await this.storage.load('game_session.json');

  }

}`,
            },
        ] as CodeSnippet[],
        images: [
            "/projects/cards-game/home_page.png",
            "/projects/cards-game/settings_page.png",
            "/projects/cards-game/config_page.png",
            "/projects/cards-game/diagramme_classes_1.png",
            "/projects/cards-game/diagramme_classes_2.png",
        ],
    },
    {
        id: "site-histoires-enfants",
        title: "Histoires pour Enfants",
        subtitle: "Site interactif d'histoires personnalisées",
        description:
            "Plateforme web pour enfants permettant de découvrir, créer et gérer des histoires personnalisées avec favoris, historique et berceuses.",
        longDescription:
            "Site web conçu pour les enfants, offrant une expérience immersive de lecture et création d'histoires. Le site comprend plusieurs sections : accueil, historique des lectures, favoris, création de nouvelles histoires, lecture, berceuses et corbeille. Développé avec un design moderne utilisant Figma pour la conception, le site est actuellement en développement avec une architecture simple en HTML, CSS et JavaScript.",
        stack: ["HTML", "CSS", "JavaScript", "Figma"],
        status: "En pause",
        type: "personnel" as const,
        link: null,
        github: null,
        featured: true,
        color: "#f59e0b",
        challenges: [
            "Conception d'une interface adaptée aux enfants",
            "Gestion de l'état des histoires (favoris, historique)",
            "Intégration de fonctionnalités interactives simples",
        ],
        features: [
            "Section accueil avec navigation intuitive",
            "Gestion des favoris et historique des lectures",
            "Création de nouvelles histoires personnalisées",
            "Lecteur d'histoires avec berceuses intégrées",
            "Corbeille pour gérer les histoires supprimées",
        ],
        year: "2025-2026",
        codeSnippets: [
            {
                label: "Navigation entre pages",
                language: "javascript",
                code: `function navigateTo(page) {

  const pages = ['home', 'history', 'favorites', 'new-story', 'reading', 'lullaby', 'trash'];

  pages.forEach(p => {

    document.getElementById(\`\${p}-page\`).style.display = 'none';

  });

  document.getElementById(\`\${page}-page\`).style.display = 'block';

  updateNavigation(page);

}`,
            },
        ] as CodeSnippet[],
        images: [
            "/projects/site-histoires-enfants/home_page.png",
            "/projects/site-histoires-enfants/history_page.png",
            "/projects/site-histoires-enfants/favorites_page.png",
            "/projects/site-histoires-enfants/new_story_page.png",
            "/projects/site-histoires-enfants/reading_page.png",
            "/projects/site-histoires-enfants/lullaby_page.png",
            "/projects/site-histoires-enfants/trash_page.png",
        ],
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
