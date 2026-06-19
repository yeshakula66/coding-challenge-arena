import { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

/**
 * RUBRIC CONCEPT: State Colocation
 * Theme is only needed for styling toggles, so it gets its own
 * small, focused context rather than being crammed into AuthContext.
 */
const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useLocalStorage('cca_theme', 'light');

  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className={`app-theme app-theme--${theme}`}>{children}</div>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within a ThemeProvider');
  return ctx;
}
