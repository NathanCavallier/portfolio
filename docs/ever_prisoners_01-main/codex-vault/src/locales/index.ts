import { fr } from './fr';
import { en } from './en';

// Types basés sur la structure française (référence)
export type Translation = typeof fr;

// Dictionnaire de toutes les langues
export const translations = {
    fr,
    en,
    // es, de, ja... à ajouter plus tard
};

// Types pour les locales supportées
export type Locale = keyof typeof translations;

// Hook pour récupérer les traductions
export function getTranslations(locale: Locale): Translation {
    return translations[locale] || translations.fr;
}

// Utilitaire pour obtenir une clé de traduction
export function t(
    translations: Translation,
    key: string
): string {
    const keys = key.split('.');
    let value: any = translations;

    for (const k of keys) {
        if (value && typeof value === 'object' && k in value) {
            value = value[k];
        } else {
            return key; // Retourne la clé si traduction non trouvée
        }
    }

    return typeof value === 'string' ? value : key;
}

// Types pour les données multilingues
export interface MultilingualContent {
    fr: string;
    en: string;
    es?: string;
    de?: string;
    ja?: string;
}

// Utilitaire pour créer du contenu multilingue
export function createMultilingualContent(
    fr: string,
    en: string,
    others?: Partial<Omit<MultilingualContent, 'fr' | 'en'>>
): MultilingualContent {
    return {
        fr,
        en,
        ...others
    };
}