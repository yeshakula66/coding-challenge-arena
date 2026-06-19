import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchChallengeById } from '../services/challengeService';
import { useChallengeContext } from '../contexts/ChallengeContext';
import { useAuth } from '../contexts/AuthContext';
import ChallengeSubmissionForm from '../components/ChallengeSubmissionForm';

/**
 * RUBRIC CONCEPT: SPA Routing - Dynamic Route (/challenge/:id)
 */
export default function ChallengeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [challenge, setChallenge] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showSolution, setShowSolution] = useState(false);
  const { markSolved, isSolved } = useChallengeContext();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    setLoading(true);
    fetchChallengeById(id).then((data) => {
      setChallenge(data);
      setLoading(false);
    });
  }, [id]);

  if (loading) return <p>Loading challenge...</p>;
  if (!challenge) return <p>Challenge not found.</p>;

  function handleSubmit() {
    markSolved(challenge.id);
  }

  return (
    <div className="page page--challenge-detail">
      <button onClick={() => navigate(-1)}>&larr; Back</button>
      <h1>{challenge.title}</h1>
      <p className="meta">
        {challenge.category} • {challenge.difficulty}
        {isSolved(challenge.id) && <span className="solved-tag"> • ✓ Solved</span>}
      </p>

      <h3>Description</h3>
      <p>{challenge.description}</p>

      <h3>Sample Input</h3>
      <pre>{challenge.sampleInput}</pre>

      <h3>Sample Output</h3>
      <pre>{challenge.sampleOutput}</pre>

      <h3>Explanation</h3>
      <p>{challenge.explanation}</p>

      <h3>Complexity</h3>
      <p>Time: {challenge.timeComplexity} | Space: {challenge.spaceComplexity}</p>

      <button onClick={() => setShowSolution((s) => !s)}>
        {showSolution ? 'Hide Solution' : 'Reveal Solution'}
      </button>
      {showSolution && <pre className="solution-code">{challenge.solution}</pre>}

      {isAuthenticated ? (
        <>
          <h3>Submit Your Answer</h3>
          <ChallengeSubmissionForm
            defaultChallengeName={challenge.title}
            onSubmit={handleSubmit}
          />
        </>
      ) : (
        <p>Log in to submit your solution and track progress.</p>
      )}
    </div>
  );
}
