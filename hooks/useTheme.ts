import { useState, useEffect, useCallback } from 'react';
import { Theme } from '../types';

export const useTheme = () => {
  // Default to 'light' to ensure a safe first render.
  const [theme, setTheme] = useState<Theme>('light');

  // Effect to load and apply the theme after initial render.
  useEffect(() => {
    let initialTheme: Theme = 'light';
    try {
      const storedTheme = localStorage.getItem('matoolox-theme');
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      
      if (storedTheme === 'dark' || storedTheme === 'light') {
        initialTheme = storedTheme;
      } else if (prefersDark) {
        initialTheme = 'dark';
      }
    } catch (e) {
      console.error('Failed to access theme from storage/system.', e);
      // Fallback to 'light' is already the default.
    }
    
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(initialTheme);
    setTheme(initialTheme);
  }, []); // Run only once on mount

  const toggleTheme = useCallback(() => {
    setTheme(prevTheme => {
      const newTheme = prevTheme === 'light' ? 'dark' : 'light';
      const root = window.document.documentElement;
      
      root.classList.remove('light', 'dark');
      root.classList.add(newTheme);

      try {
        localStorage.setItem('matoolox-theme', newTheme);
      } catch (e) {
        console.error('Failed to save theme to localStorage.', e);
      }
      return newTheme;
    });
  }, []);

  return { theme, toggleTheme };
};
