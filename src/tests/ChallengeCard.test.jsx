import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import ChallengeCard from '../components/ChallengeCard';

const mockChallenge = {
  id: 'two-sum',
  title: 'Two Sum',
  category: 'Arrays',
  difficulty: 'Easy',
  description: 'Find two numbers that add up to target.',
};

describe('ChallengeCard', () => {
  it('renders the title, category and difficulty', () => {
    render(
      <MemoryRouter>
        <ChallengeCard challenge={mockChallenge} solved={false} />
      </MemoryRouter>
    );

    expect(screen.getByText('Two Sum')).toBeInTheDocument();
    expect(screen.getByText('Arrays')).toBeInTheDocument();
    expect(screen.getByText('Easy')).toBeInTheDocument();
    expect(screen.queryByText('✓ Solved')).not.toBeInTheDocument();
  });

  it('shows the solved tag when solved is true', () => {
    render(
      <MemoryRouter>
        <ChallengeCard challenge={mockChallenge} solved={true} />
      </MemoryRouter>
    );
    expect(screen.getByText('✓ Solved')).toBeInTheDocument();
  });
});
