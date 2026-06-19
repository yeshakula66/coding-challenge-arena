import challenges from '../data/challenges.json';
import leaderboard from '../data/leaderboard.json';

/**
 * Simulated async "API" layer. In a real app these would be
 * fetch() calls to a backend. Container components call these.
 */
export function fetchChallenges() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(challenges), 300);
  });
}

export function fetchChallengeById(id) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(challenges.find((c) => c.id === id) || null), 200);
  });
}

export function fetchLeaderboard() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(leaderboard), 300);
  });
}
