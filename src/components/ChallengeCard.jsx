import { Link } from 'react-router-dom';

/**
 * RUBRIC CONCEPT: Container-Presenter Architecture - Presenter
 * Pure, "dumb" component: receives data via props, no fetching,
 * no business logic. Only renders UI.
 */
export default function ChallengeCard({ challenge, solved }) {
  return (
    <div className={`challenge-card ${solved ? 'challenge-card--solved' : ''}`}>
      <div className="challenge-card__header">
        <h3>{challenge.title}</h3>
        <span className={`badge badge--${challenge.difficulty.toLowerCase()}`}>
          {challenge.difficulty}
        </span>
      </div>
      <p className="challenge-card__category">{challenge.category}</p>
      <p className="challenge-card__desc">{challenge.description}</p>
      <div className="challenge-card__footer">
        {solved && <span className="solved-tag">✓ Solved</span>}
        <Link to={`/challenge/${challenge.id}`}>View Challenge</Link>
      </div>
    </div>
  );
}
