import { useEffect, useState } from 'react';
import { fetchLeaderboard } from '../services/challengeService';
import { useAuth } from '../contexts/AuthContext';
import { useChallengeContext } from '../contexts/ChallengeContext';
import LeaderboardTable from '../components/LeaderboardTable';

/**
 * RUBRIC CONCEPT: Container-Presenter Architecture - Container
 */
export default function LeaderboardContainer() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const { score } = useChallengeContext();

  useEffect(() => {
    let mounted = true;
    fetchLeaderboard().then((data) => {
      if (!mounted) return;
      // Inject the current logged-in user with their live score
      const withCurrentUser = user
        ? [...data, { id: 'me', name: `${user.name} (You)`, score }]
        : data;
      setUsers(withCurrentUser);
      setLoading(false);
    });
    return () => {
      mounted = false;
    };
  }, [user, score]);

  if (loading) return <p>Loading leaderboard...</p>;

  return (
    <div className="leaderboard-container">
      <h1>Leaderboard</h1>
      <LeaderboardTable users={users} />
    </div>
  );
}
