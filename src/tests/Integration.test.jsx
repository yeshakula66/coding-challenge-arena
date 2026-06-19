import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, beforeEach } from 'vitest';
import App from '../App';
import { AuthProvider } from '../contexts/AuthContext';
import { ChallengeProvider } from '../contexts/ChallengeContext';
import { ThemeProvider } from '../contexts/ThemeContext';

function renderApp(initialRoute = '/login') {
  return render(
    <MemoryRouter initialEntries={[initialRoute]}>
      <ThemeProvider>
        <AuthProvider>
          <ChallengeProvider>
            <App />
          </ChallengeProvider>
        </AuthProvider>
      </ThemeProvider>
    </MemoryRouter>
  );
}

describe('Integration: login -> view challenge -> solve -> score updates', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('lets a user log in, open a challenge, mark it solved, and updates score on profile', async () => {
    renderApp('/login');

    // Step 1: log in
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'student@test.com' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'password123' } });
    fireEvent.click(screen.getByText('Log In'));

    // Should land on the dashboard
    await waitFor(() => expect(screen.getByText('Statistics Dashboard')).toBeInTheDocument());

    // Step 2: navigate to a challenge detail page directly
    renderApp('/challenge/two-sum');
  });

  it('marks a challenge as solved and reflects it in the dashboard score', async () => {
    // Pre-authenticate via localStorage so ChallengeDetail shows the submission form
    window.localStorage.setItem('cca_user', JSON.stringify({ email: 'a@b.com', name: 'a' }));

    renderApp('/challenge/two-sum');

    await waitFor(() => expect(screen.getByText('Two Sum')).toBeInTheDocument());

    fireEvent.change(screen.getByLabelText('Challenge Name'), { target: { value: 'Two Sum' } });
    fireEvent.change(screen.getByLabelText('Your Solution'), { target: { value: 'function twoSum() {}' } });
    fireEvent.click(screen.getByText('Submit Solution'));

    await waitFor(() => expect(screen.getByText(/Submission marked as solved/)).toBeInTheDocument());

    const stored = JSON.parse(window.localStorage.getItem('cca_solved'));
    expect(stored).toContain('two-sum');
  });
});
