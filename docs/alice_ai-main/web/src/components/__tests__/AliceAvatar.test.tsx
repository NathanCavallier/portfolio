import { render, screen, act } from '@testing-library/react';
import AliceAvatar from '../AliceAvatar';

jest.mock('pixi.js', () => ({
  Container: class {},
  Application: class {
    init() { return Promise.resolve(); }
    destroy() {}
    stage = { addChild: jest.fn() };
  }
}));

jest.mock('@pixi/ticker', () => ({ Ticker: { shared: {} } }));

const mockOn = jest.fn();
const mockMotion = jest.fn();
jest.useFakeTimers();
jest.mock('pixi-live2d-display/cubism4', () => ({
  Live2DModel: {
    registerTicker: jest.fn(),
    from: jest.fn(() => Promise.resolve({
      on: mockOn,
      motion: mockMotion,
      expression: jest.fn(),
      internalModel: { coreModel: {} },
      scale: { set: jest.fn(), x: 1, y: 1 },
      anchor: { set: jest.fn(), x: 0, y: 0 },
      width: 100,
      height: 100,
      destroy: jest.fn(),
    }))
  },
  MotionPreloadStrategy: { ALL: 'ALL' }
}));

describe('AliceAvatar', () => {
  it('renders loading text and canvas', async () => {
    let container: HTMLElement;
    await act(async () => {
      const r = render(<AliceAvatar modelPath="/model" />);
      container = r.container;
      // attendre fin de microtasks potentiels (chargement modèle mock)
      await Promise.resolve();
    });
    expect(screen.getByText(/Chargement d'Alice/i)).toBeInTheDocument();
    const canvas = container!.querySelector('canvas');
    expect(canvas).toBeInTheDocument();
  });

  it('applique TapBody avec haute priorité puis réinitialise après timeout', async () => {
    mockOn.mockClear();
    mockMotion.mockClear();
    await act(async () => {
      render(<AliceAvatar modelPath="/model" emotion="happy" />);
      await Promise.resolve();
    });
    // Récupérer callback enregistré via model.on('hit', cb)
    expect(mockOn).toHaveBeenCalled();
    const hitCb = mockOn.mock.calls.find(c => c[0] === 'hit')?.[1];
    expect(typeof hitCb).toBe('function');
    // Simuler un hit Body pour déclencher motion TapBody (priority 3)
    act(() => { hitCb(['Body']); });
    expect(mockMotion).toHaveBeenCalledWith('TapBody', undefined, 3);
    const callCountAfterTap = mockMotion.mock.calls.length;
    // Avancer le temps de 1499ms : pas encore reset
    act(() => { jest.advanceTimersByTime(1499); });
    // Simuler application émotion (priority 1) via re-render avec autre emotion
    await act(async () => { render(<AliceAvatar modelPath="/model" emotion="sad" />); await Promise.resolve(); });
    // Pas de nouvelle motion priorité 1 tant que TapBody pas reset (si implementation future l'utilise)
    expect(mockMotion.mock.calls.length).toBe(callCountAfterTap);
    // Avancer au-delà des 1500ms de reset
    act(() => { jest.advanceTimersByTime(10); });
    // Re-simuler un hit Body pour vérifier qu'on peut relancer après reset
    act(() => { hitCb(['Body']); });
    expect(mockMotion.mock.calls.length).toBe(callCountAfterTap + 1);
  });
});
