import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="page page--home">
      <h1>Welcome to Coding Challenge Arena</h1>
      <p>
        Practice 15+ hand-picked coding challenges across Arrays, Strings,
        Searching, Sorting, and Dynamic Programming. Track your progress,
        climb the leaderboard, and sharpen your problem-solving skills.
      </p>
      <Link to="/login" className="cta-button">Get Started</Link>
    </div>
  );
}
