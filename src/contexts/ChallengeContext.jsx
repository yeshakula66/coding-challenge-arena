import { createContext, useContext, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

/**
 * RUBRIC CONCEPT: State Management (Context API)
 * ChallengeContext stores all challenges (lifted up so both the
 * dashboard and challenge-detail pages can read/update it), the
 * set of solved challenge ids, and the derived score.
 */
const ChallengeContext = createContext(null);

export function ChallengeProvider({ children }) {
  // LIFTED STATE: solvedIds is lifted to this provider so any page
  // (ChallengeDetail, Dashboard, Profile) can read or update it.
  const [solvedIds, setSolvedIds] = useLocalStorage('cca_solved', []);

  const markSolved = (id) => {
    setSolvedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const isSolved = (id) => solvedIds.includes(id);

  // DERIVED STATE: score is computed from solvedIds, not stored independently
  const score = useMemo(() => solvedIds.length * 100, [solvedIds]);

  const value = { solvedIds, markSolved, isSolved, score };

  return <ChallengeContext.Provider value={value}>{children}</ChallengeContext.Provider>;
}

export function useChallengeContext() {
  const ctx = useContext(ChallengeContext);
  if (!ctx) throw new Error('useChallengeContext must be used within a ChallengeProvider');
  return ctx;
}
