import { MultilingualContent } from '@/locales';

// Types de base avec support multilingue
export interface MultilingualPrison {
    id: string;
    name: MultilingualContent;
    description: MultilingualContent;
    pillar: string; // Pilier (international)
    priority: 'Alpha' | 'Beta' | 'Gamma';
    status: 'Actif' | 'Dormant' | 'Scellé';
    guardian: MultilingualContent;
    escapeCondition: MultilingualContent;
    theme: MultilingualContent;
    lore: MultilingualContent;
    mechanics?: {
        timeDistortion?: number;
        difficultyRating?: number;
        uniqueRules?: MultilingualContent[];
    };
    // Métadonnées pour l'évolutivité
    createdAt: string;
    updatedAt: string;
    version: string;
    author?: string;
    tags?: string[];
}

export interface MultilingualFaction {
    id: string;
    name: MultilingualContent;
    description: MultilingualContent;
    type: 'Politique' | 'Mystique' | 'Temporelle' | 'Rebelle' | 'Gardienne';
    influence: 'Locale' | 'Régionale' | 'Universelle';
    goals: MultilingualContent[];
    methods: MultilingualContent[];
    lore: MultilingualContent;
    relationships: {
        [factionId: string]: {
            type: 'Alliance' | 'Rivalité' | 'Neutralité' | 'Conflit';
            description: MultilingualContent;
            strength: number; // 1-5
        };
    };
    // Métadonnées
    createdAt: string;
    updatedAt: string;
    version: string;
    author?: string;
    associatedPrisons?: string[];
}

export interface MultilingualArtifact {
    id: string;
    name: MultilingualContent;
    description: MultilingualContent;
    type: 'Arme' | 'Outil' | 'Amulette' | 'Clé' | 'Livre' | 'Autre';
    rarity: 'Commun' | 'Rare' | 'Épique' | 'Légendaire' | 'Mythique';
    power: number; // 1-5 étoiles
    status: 'Actif' | 'Dormant' | 'Perdu' | 'Scellé';
    originPrison: string;
    requirements: MultilingualContent[];
    warnings: MultilingualContent[];
    lore: MultilingualContent;
    effects?: {
        primary: MultilingualContent;
        secondary?: MultilingualContent[];
        sideEffects?: MultilingualContent[];
    };
    // Métadonnées
    createdAt: string;
    updatedAt: string;
    version: string;
    author?: string;
    relatedArtifacts?: string[];
}

// Types pour l'API GraphQL multilingue
export interface GraphQLMultilingualQuery {
    locale: string;
    fallbackLocale?: string;
}

// Types pour l'expansion du contenu
export interface ContentTemplate<T> {
    id: string;
    templateName: string;
    templateVersion: string;
    defaultData: T;
    requiredFields: (keyof T)[];
    optionalFields: (keyof T)[];
    validationRules?: {
        field: keyof T;
        rule: 'required' | 'minLength' | 'maxLength' | 'enum';
        value?: any;
    }[];
}

// Système de révisions pour le contenu collaboratif
export interface ContentRevision<T> {
    id: string;
    contentId: string;
    contentType: 'prison' | 'faction' | 'artifact';
    data: T;
    changeType: 'create' | 'update' | 'delete';
    author: string;
    timestamp: string;
    approved: boolean;
    approvedBy?: string;
    approvedAt?: string;
    comments?: string;
}

// Système de modération
export interface ContentModerationStatus {
    contentId: string;
    status: 'pending' | 'approved' | 'rejected' | 'needsRevision';
    moderatorId?: string;
    moderationNotes?: string;
    moderatedAt?: string;
}