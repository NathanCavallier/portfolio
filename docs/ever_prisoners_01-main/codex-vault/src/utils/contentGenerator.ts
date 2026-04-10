import { MultilingualContent, createMultilingualContent } from '@/locales';
import { MultilingualPrison, MultilingualFaction, MultilingualArtifact } from '@/types/multilingual';

// Générateur d'ID unique
export function generateId(prefix: string): string {
    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substr(2, 9);
    return `${prefix}_${timestamp}_${random}`;
}

// Templates pour créer rapidement du contenu
export class ContentGenerator {

    // Template de prison
    static createPrisonTemplate(
        nameFr: string,
        nameEn: string,
        pillar: string,
        priority: 'Alpha' | 'Beta' | 'Gamma' = 'Beta'
    ): Partial<MultilingualPrison> {
        return {
            id: generateId('prison'),
            name: createMultilingualContent(nameFr, nameEn),
            description: createMultilingualContent(
                `[Description française de ${nameFr}]`,
                `[English description of ${nameEn}]`
            ),
            pillar,
            priority,
            status: 'Actif',
            guardian: createMultilingualContent(
                '[Nom du Gardien]',
                '[Guardian Name]'
            ),
            escapeCondition: createMultilingualContent(
                '[Condition d\'évasion]',
                '[Escape condition]'
            ),
            theme: createMultilingualContent(
                '[Thème de la prison]',
                '[Prison theme]'
            ),
            lore: createMultilingualContent(
                '[Histoire et légendes de cette prison]',
                '[Lore and legends of this prison]'
            ),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            version: '1.0.0',
            tags: [pillar.toLowerCase(), priority.toLowerCase()]
        };
    }

    // Template de faction
    static createFactionTemplate(
        nameFr: string,
        nameEn: string,
        type: 'Politique' | 'Mystique' | 'Temporelle' | 'Rebelle' | 'Gardienne' = 'Politique'
    ): Partial<MultilingualFaction> {
        return {
            id: generateId('faction'),
            name: createMultilingualContent(nameFr, nameEn),
            description: createMultilingualContent(
                `[Description française des ${nameFr}]`,
                `[English description of ${nameEn}]`
            ),
            type,
            influence: 'Régionale',
            goals: [
                createMultilingualContent('[Objectif principal]', '[Primary goal]'),
                createMultilingualContent('[Objectif secondaire]', '[Secondary goal]')
            ],
            methods: [
                createMultilingualContent('[Méthode principale]', '[Primary method]'),
                createMultilingualContent('[Méthode secondaire]', '[Secondary method]')
            ],
            lore: createMultilingualContent(
                '[Histoire et philosophie de cette faction]',
                '[History and philosophy of this faction]'
            ),
            relationships: {},
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            version: '1.0.0'
        };
    }

    // Template d'artefact
    static createArtifactTemplate(
        nameFr: string,
        nameEn: string,
        type: 'Arme' | 'Outil' | 'Amulette' | 'Clé' | 'Livre' | 'Autre' = 'Outil',
        originPrison: string = 'unknown'
    ): Partial<MultilingualArtifact> {
        return {
            id: generateId('artifact'),
            name: createMultilingualContent(nameFr, nameEn),
            description: createMultilingualContent(
                `[Description française de ${nameFr}]`,
                `[English description of ${nameEn}]`
            ),
            type,
            rarity: 'Rare',
            power: 3,
            status: 'Actif',
            originPrison,
            requirements: [
                createMultilingualContent('[Prérequis 1]', '[Requirement 1]')
            ],
            warnings: [
                createMultilingualContent('[Avertissement 1]', '[Warning 1]')
            ],
            lore: createMultilingualContent(
                '[Légendes et origines de cet artefact]',
                '[Legends and origins of this artifact]'
            ),
            effects: {
                primary: createMultilingualContent(
                    '[Effet principal]',
                    '[Primary effect]'
                )
            },
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            version: '1.0.0'
        };
    }
}

// Validation du contenu multilingue
export class ContentValidator {

    static validateMultilingualContent(content: MultilingualContent): boolean {
        return !!(content.fr && content.en &&
            content.fr.trim() !== '' &&
            content.en.trim() !== '');
    }

    static validatePrison(prison: MultilingualPrison): string[] {
        const errors: string[] = [];

        if (!this.validateMultilingualContent(prison.name)) {
            errors.push('Le nom de la prison doit être défini en français et anglais');
        }

        if (!this.validateMultilingualContent(prison.description)) {
            errors.push('La description de la prison doit être définie en français et anglais');
        }

        if (!prison.pillar || prison.pillar.trim() === '') {
            errors.push('Le pilier de la prison doit être spécifié');
        }

        return errors;
    }

    static validateFaction(faction: MultilingualFaction): string[] {
        const errors: string[] = [];

        if (!this.validateMultilingualContent(faction.name)) {
            errors.push('Le nom de la faction doit être défini en français et anglais');
        }

        if (!faction.goals || faction.goals.length === 0) {
            errors.push('La faction doit avoir au moins un objectif');
        }

        return errors;
    }

    static validateArtifact(artifact: MultilingualArtifact): string[] {
        const errors: string[] = [];

        if (!this.validateMultilingualContent(artifact.name)) {
            errors.push('Le nom de l\'artefact doit être défini en français et anglais');
        }

        if (artifact.power < 1 || artifact.power > 5) {
            errors.push('La puissance doit être entre 1 et 5');
        }

        return errors;
    }
}

// Utilitaires pour l'exportation/importation
export class ContentImportExport {

    static exportToJSON<T>(data: T[], type: string): string {
        const exportData = {
            type,
            version: '1.0.0',
            exportedAt: new Date().toISOString(),
            count: data.length,
            data
        };
        return JSON.stringify(exportData, null, 2);
    }

    static importFromJSON<T>(jsonString: string): T[] {
        try {
            const importData = JSON.parse(jsonString);
            return importData.data || [];
        } catch (error) {
            console.error('Erreur lors de l\'importation:', error);
            return [];
        }
    }

    // Export vers format Markdown (pour documentation)
    static exportPrisonsToMarkdown(prisons: MultilingualPrison[], locale: 'fr' | 'en' = 'fr'): string {
        const title = locale === 'fr' ? '# Registre des Prisons-Royaumes' : '# Prison-Kingdoms Registry';
        const lines = [title, ''];

        prisons.forEach(prison => {
            lines.push(`## ${prison.name[locale]}`);
            lines.push(prison.description[locale]);
            lines.push(`**Pilier:** ${prison.pillar}`);
            lines.push(`**Priorité:** ${prison.priority}`);
            lines.push(`**Gardien:** ${prison.guardian[locale]}`);
            lines.push('');
        });

        return lines.join('\n');
    }
}