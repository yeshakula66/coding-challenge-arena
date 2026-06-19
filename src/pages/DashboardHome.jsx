import { useEffect, useState } from 'react';
import { fetchChallenges } from '../services/challengeService';
import { useChallengeContext } from '../contexts/ChallengeContext';

/**
 * RUBRIC CONCEPT: Statistics Dashboard
 */
export default function DashboardHome() {
  const [total, setTotal] = useState(0);
  const { solvedIds, score } = useChallengeContext();

  useEffect(() => {
    fetchChallenges().then((data) => setTotal(data.length));
  }, []);

  const completion = total ? Math.round((solvedIds.length / total) * 100) : 0;

  return (
    <div className="dashboard-home">
      <h1>Statistics Dashboard</h1>
      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-card__value">{total}</span>
          <span className="stat-card__label">Total Challenges</span>
        </div>
        <div className="stat-card">
          <span className="stat-card__value">{solvedIds.length}</span>
          <span className="stat-card__label">Solved Challenges</span>
        </div>
        <div className="stat-card">
          <span className="stat-card__value">{completion}%</span>
          <span className="stat-card__label">Completion</span>
        </div>
        <div className="stat-card">
          <span className="stat-card__value">{score}</span>
          <span className="stat-card__label">Score</span>
        </div>
      </div>
    </div>
  );
}
