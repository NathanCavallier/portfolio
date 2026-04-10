import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { AuthProvider } from '../../contexts/AuthContext';
import useAuth from '../useAuth';

// Mock next/navigation router
jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: jest.fn(), replace: jest.fn() })
}));

describe('useAuth', () => {
  const TestComponent = () => {
    const { isLoading, isLoggedIn, user } = useAuth();
    return (
      <div>
        <span data-testid="loading">{isLoading ? 'loading' : 'ready'}</span>
        <span data-testid="logged">{isLoggedIn ? 'yes' : 'no'}</span>
        <span data-testid="user">{user?.username || 'none'}</span>
      </div>
    );
  };

  it('termine le chargement et récupère utilisateur via fetch mock', async () => {
    localStorage.setItem('aliceToken', 'mock-jwt');
    const meResponse = { _id: 'u1', username: 'TestUser', email: 'user@test.com' };
    const originalFetch = global.fetch;
    const apiBase = process.env.NEXT_PUBLIC_BACKEND_API_URL || 'http://localhost:5002';
    // @ts-ignore
    global.fetch = (url, _opts) => {
      if (url === `${apiBase}/auth/me`) {
        return Promise.resolve({
          ok: true,
            status: 200,
            json: async () => meResponse
        });
      }
      return Promise.resolve({ ok: false, status: 404, json: async () => ({}) });
    };

    render(<AuthProvider><TestComponent /></AuthProvider>);

    expect(screen.getByTestId('loading').textContent).toBe('loading');
    await waitFor(() => expect(screen.getByTestId('loading').textContent).toBe('ready'));
    expect(screen.getByTestId('logged').textContent).toBe('yes');
    expect(screen.getByTestId('user').textContent).toBe('TestUser');
  global.fetch = originalFetch;
  });
});
