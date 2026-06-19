import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ErrorBoundary from './components/ErrorBoundary';
import ProtectedRoute from './routes/ProtectedRoute';

import Home from './pages/Home';
import About from './pages/About';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import DashboardHome from './pages/DashboardHome';
import ChallengeDetail from './pages/ChallengeDetail';

import ChallengesContainer from './containers/ChallengesContainer';
import LeaderboardContainer from './containers/LeaderboardContainer';
import ProfileContainer from './containers/ProfileContainer';

/**
 * RUBRIC CONCEPT: SPA Routing
 * Public routes (/, /about, /login), a dynamic route (/challenge/:id),
 * and protected nested routes under /dashboard.
 */
export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="app__content">
        <ErrorBoundary>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/login" element={<Login />} />
            <Route path="/challenge/:id" element={<ChallengeDetail />} />

            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            >
              <Route index element={<DashboardHome />} />
              <Route path="challenges" element={<ChallengesContainer />} />
              <Route path="leaderboard" element={<LeaderboardContainer />} />
              <Route path="profile" element={<ProfileContainer />} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </ErrorBoundary>
      </main>
    </div>
  );
}

function NotFound() {
  return (
    <div className="page">
      <h1>404 — Page Not Found</h1>
    </div>
  );
}
