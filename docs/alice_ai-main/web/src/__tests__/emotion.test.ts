import { inferEmotionFromText } from '../utils/emotion';

describe('inferEmotionFromText', () => {
    it('détecte happy', () => {
        expect(inferEmotionFromText('Super merci beaucoup')).toBe('happy');
    });
    it('détecte sad', () => {
        expect(inferEmotionFromText("Je suis très triste aujourd'hui")).toBe('sad');
    });
    it('détecte surprised', () => {
        expect(inferEmotionFromText('Incroyable ! wow !')).toBe('surprised');
    });
    it('détecte angry', () => {
        expect(inferEmotionFromText('Je suis en colère grrr')).toBe('angry');
    });
    it('retourne neutral par défaut', () => {
        expect(inferEmotionFromText('Bonjour simplement.')).toBe('neutral');
    });
});
