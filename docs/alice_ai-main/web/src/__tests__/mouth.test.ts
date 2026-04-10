import { energyToMouth } from '../utils/mouth';

describe('energyToMouth', () => {
    it('clamp négatif', () => {
        expect(energyToMouth(-10)).toEqual({ form: 0, open: 0 });
    });
    it('ouverture faible -> form neutre', () => {
        const r = energyToMouth(10); // très bas
        expect(r.form).toBe(0);
        expect(r.open).toBeGreaterThanOrEqual(0);
    });
    it('ouverture moyenne -> form = 1', () => {
        const r = energyToMouth(80); // ~0.44 open
        expect(r.form).toBe(1);
        expect(r.open).toBeGreaterThan(0.2);
    });
    it('ouverture forte -> form = -1', () => {
        const r = energyToMouth(220);
        expect(r.form).toBe(-1);
        expect(r.open).toBeCloseTo(1, 1);
    });
    it('cap à 255', () => {
        const r = energyToMouth(1000);
        expect(r.open).toBeLessThanOrEqual(1);
    });
});
