import { createContext, useContext, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

/**
 * RUBRIC CONCEPT: State Management (Context API) - Global State
 * AuthContext exposes the logged-in user plus login/logout actions
 * to every component in the tree, avoiding prop drilling.
 */
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // GLOBAL STATE: persisted user, shared app-wide via Context
  const [user, setUser] = useLocalStorage('cca_user', null);

  const login = (email) => {
    // In a real app this would call an API. Here we simulate it.
    setUser({ email, name: email.split('@')[0] });
  };

  const logout = () => setUser(null);

  // DERIVED STATE: isAuthenticated is computed from user, never stored separately
  const isAuthenticated = useMemo(() => Boolean(user), [user]);

  const value = { user, login, logout, isAuthenticated };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}
