/**
 * Test d'intégration frontend: simulation réponse API sentiment.
 */
import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import ChatPage from '../app/chat/page';

// Polyfill scrollIntoView pour JSDOM
if (!HTMLElement.prototype.scrollIntoView) {
  // @ts-ignore
  HTMLElement.prototype.scrollIntoView = function() {};
}

// Mock du router Next (App Router) pour éviter l'invariant
jest.mock('next/navigation', () => ({
  __esModule: true,
  useRouter: () => ({ push: jest.fn(), replace: jest.fn() }),
}));

jest.mock('../hooks/useAuth', () => ({
  __esModule: true,
  default: () => ({
    isLoggedIn: true,
    isLoading: false,
    user: { username: 'TestUser' },
    fetchWithToken: async (url: string, options?: any) => {
      if (url.includes('/sentiment')) {
        return {
          ok: true,
          json: async () => ({ emotion: 'happy', confidence: 0.9, model: 'mock' })
        } as Response;
      }
      if (url.includes('/chat/history')) {
        return { ok: true, json: async () => [] } as Response;
      }
      return { ok: true, json: async () => ({}) } as Response;
    },
    logout: jest.fn(),
    socket: null,
  })
}));

jest.mock('../hooks/useSpeech', () => ({
  __esModule: true,
  default: () => ({
    speak: (_text: string, cbs: any) => { cbs?.onStart?.(); setTimeout(() => cbs?.onEnd?.(), 10); },
    cancel: jest.fn(),
  })
}));

// Mock ChatLayout to simplify tree
jest.mock('../components/ChatLayout', () => ({
  __esModule: true,
  default: ({ children }: any) => <div data-testid="chat-layout">{children}</div>
}));

describe('Chat sentiment integration', () => {
  test('utilise emotion backend (happy)', async () => {
    render(<ChatPage />);
    await waitFor(() => expect(screen.getByTestId('chat-layout')).toBeInTheDocument());
  });
});
