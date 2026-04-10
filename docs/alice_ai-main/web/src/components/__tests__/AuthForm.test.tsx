import { render, screen, fireEvent } from '@testing-library/react';
import AuthForm from '../AuthForm';

describe('AuthForm', () => {
  it('soumet les identifiants en mode login', () => {
    const handleSubmit = jest.fn();
    render(<AuthForm formType="login" onSubmit={handleSubmit} isLoading={false} />);

    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'user@test.com' } });
  const passwordInput = screen.getByLabelText('Mot de passe');
  fireEvent.change(passwordInput, { target: { value: 'secret' } });
    fireEvent.click(screen.getByRole('button', { name: /se connecter/i }));

    expect(handleSubmit).toHaveBeenCalledWith({ email: 'user@test.com', password: 'secret' });
  });

  it('affiche le champ username en mode register', () => {
    const handleSubmit = jest.fn();
    render(<AuthForm formType="register" onSubmit={handleSubmit} isLoading={false} />);
    expect(screen.getByLabelText(/nom d'utilisateur/i)).toBeInTheDocument();
  });
});
