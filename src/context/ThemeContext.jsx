import React, { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext();

// Fournit le thème (clair/sombre) à toute l'application et le
// synchronise avec l'attribut data-theme sur <html> + le localStorage.
export function ThemeProvider({ children }) {
  const getInitialTheme = () => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved;
    // Sinon, on respecte la préférence système de l'utilisateur
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };

  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Hook pratique pour consommer le thème dans n'importe quel composant
export const useTheme = () => useContext(ThemeContext);
