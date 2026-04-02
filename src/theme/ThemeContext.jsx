import { createContext, useContext, useState, useMemo, useEffect, useRef } from 'react';
import { createAppTheme } from './theme';

const ThemeContext = createContext();

export function ThemeModeProvider({ children }) {
  const [mode, setMode] = useState(() => {
    const saved = localStorage.getItem('themeMode');
    return saved || 'light';
  });
  const scrollPosRef = useRef(0);

  useEffect(() => {
    localStorage.setItem('themeMode', mode);
  }, [mode]);

  const toggleTheme = () => {
    scrollPosRef.current = window.scrollY;
    setMode((prev) => (prev === 'light' ? 'dark' : 'light'));
    setTimeout(() => {
      window.scrollTo(0, scrollPosRef.current);
    }, 0);
  };

  const theme = useMemo(() => createAppTheme(mode), [mode]);

  const value = useMemo(() => ({
    mode,
    toggleTheme,
    isDark: mode === 'dark',
  }), [mode]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useThemeMode() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useThemeMode must be used within a ThemeModeProvider');
  }
  return context;
}
