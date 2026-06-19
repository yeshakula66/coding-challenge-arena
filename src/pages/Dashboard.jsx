import { NavLink, Outlet } from 'react-router-dom';

/**
 * RUBRIC CONCEPT: SPA Routing - Nested Routes
 * Dashboard renders an <Outlet /> for /dashboard/challenges,
 * /dashboard/leaderboard, and /dashboard/profile.
 */
export default function Dashboard() {
  return (
    <div className="page page--dashboard">
      <aside className="dashboard__sidebar">
        <NavLink to="/dashboard/challenges">Challenges</NavLink>
        <NavLink to="/dashboard/leaderboard">Leaderboard</NavLink>
        <NavLink to="/dashboard/profile">Profile</NavLink>
      </aside>
      <section className="dashboard__content">
        <Outlet />
      </section>
    </div>
  );
}
