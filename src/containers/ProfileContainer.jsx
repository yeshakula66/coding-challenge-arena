import { useEffect, useState } from 'react';
import { fetchChallenges } from '../services/challengeService';
import { useAuth } from '../contexts/AuthContext';
import { useChallengeContext } from '../contexts/ChallengeContext';
import UserProfile from '../components/UserProfile';

/**
 * RUBRIC CONCEPT: Container-Presenter Architecture - Container
 */
export default function ProfileContainer() {
  const { user } = useAuth();
  const { solvedIds, score } = useChallengeContext();
  const [totalChallenges, setTotalChallenges] = useState(0);

  useEffect(() => {
    fetchChallenges().then((data) => setTotalChallenges(data.length));
  }, []);

  return (
    <div className="profile-container">
      <UserProfile
        user={user}
        solvedCount={solvedIds.length}
        totalChallenges={totalChallenges}
        score={score}
      />
    </div>
  );
}
