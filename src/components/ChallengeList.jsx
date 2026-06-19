import ChallengeCard from './ChallengeCard';

/**
 * RUBRIC CONCEPT: Container-Presenter Architecture - Presenter
 * Receives the already-filtered list of challenges and just renders it.
 */
export default function ChallengeList({ challenges, solvedIds }) {
  if (!challenges.length) {
    return <p className="empty-state">No challenges match your filters.</p>;
  }
  return (
    <div className="challenge-list">
      {challenges.map((c) => (
        <ChallengeCard key={c.id} challenge={c} solved={solvedIds.includes(c.id)} />
      ))}
    </div>
  );
}
