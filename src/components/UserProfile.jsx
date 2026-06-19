/**
 * RUBRIC CONCEPT: Container-Presenter Architecture - Presenter
 */
export default function UserProfile({ user, solvedCount, totalChallenges, score }) {
  const completion = totalChallenges
    ? Math.round((solvedCount / totalChallenges) * 100)
    : 0;

  return (
    <div className="user-profile">
      <h2>{user?.name || 'Guest'}</h2>
      <p>{user?.email}</p>
      <div className="user-profile__stats">
        <div className="stat">
          <span className="stat__value">{totalChallenges}</span>
          <span className="stat__label">Total Challenges</span>
        </div>
        <div className="stat">
          <span className="stat__value">{solvedCount}</span>
          <span className="stat__label">Solved</span>
        </div>
        <div className="stat">
          <span className="stat__value">{completion}%</span>
          <span className="stat__label">Completion</span>
        </div>
        <div className="stat">
          <span className="stat__value">{score}</span>
          <span className="stat__label">Score</span>
        </div>
      </div>
    </div>
  );
}
