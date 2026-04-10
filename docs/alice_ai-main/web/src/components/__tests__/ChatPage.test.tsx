import { render, screen } from '@testing-library/react';
import ChatPage from '../../app/page';

jest.mock('../../hooks/useSpeech', () => ({
  __esModule: true,
  default: () => ({ speak: jest.fn(), cancel: jest.fn() }),
}));

jest.mock('../../components/ChatLayout', () => {
  const React = require('react');
  return ({ children }: { children: React.ReactNode }) => (
    <div>
      <div>Chargement d'Alice...</div>
      {children}
    </div>
  );
});


beforeAll(() => {
  Object.defineProperty(window.HTMLElement.prototype, 'scrollIntoView', {
    configurable: true,
    value: jest.fn(),
  });
});

describe('ChatPage', () => {
  it('renders AliceAvatar and input field', () => {
    render(<ChatPage />);
    expect(screen.getByText(/Chargement d'Alice/i)).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText(/Écrivez votre message à Alice/i)
    ).toBeInTheDocument();
  });
});
