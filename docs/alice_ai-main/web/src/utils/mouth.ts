export interface MouthShape { form: number; open: number }

/**
 * Convertit une énergie (0..255) en forme de bouche.
 * form: -1 (arrondi O) / 0 neutre / 1 lèvres étirées
 * open: 0..1 ouverture
 */
export function energyToMouth(energy: number): MouthShape {
    if (!Number.isFinite(energy) || energy < 0) return { form: 0, open: 0 };
    const clamped = Math.min(255, energy);
    const open = Math.min(1, clamped / 180); // seuil de saturation ~180
    const form = open < 0.2 ? 0 : (open < 0.5 ? 1 : -1);
    return { form, open };
}
