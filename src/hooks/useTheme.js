import { useState, useEffect } from 'react';
import { useSettings } from './useConfig';

/**
 * Custom hook to manage theme (dark/light mode)
 * @returns {{theme: string, toggleTheme: Function, isDark: boolean}}
 */
export function useTheme() {
  const settings = useSettings();
  const [theme, setTheme] = useState(() => {
    // Check localStorage first
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) return savedTheme;

    // Check settings.yml configuration
    if (settings?.theme?.mode) {
      if (settings.theme.mode === 'auto') {
        // Check system preference
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      }
      return settings.theme.mode;
    }

    // Default to light
    return 'light';
  });

  useEffect(() => {
    const root = window.document.documentElement;

    // Remove both classes first
    root.classList.remove('light', 'dark');

    // Add current theme class
    root.classList.add(theme);

    // Apply custom colors from settings
    if (settings?.theme?.colors) {
      const colors = settings.theme.colors;

      // Apply CSS variables for dynamic theming
      if (theme === 'dark' && colors.background?.dark) {
        root.style.setProperty('--bg-primary', colors.background.dark);
      } else if (theme === 'light' && colors.background?.light) {
        root.style.setProperty('--bg-primary', colors.background.light);
      }

      if (theme === 'dark' && colors.text?.dark) {
        root.style.setProperty('--text-primary', colors.text.dark);
      } else if (theme === 'light' && colors.text?.light) {
        root.style.setProperty('--text-primary', colors.text.light);
      }

      if (colors.primary) {
        root.style.setProperty('--color-primary', colors.primary);
      }
      if (colors.secondary) {
        root.style.setProperty('--color-secondary', colors.secondary);
      }
      if (colors.accent) {
        root.style.setProperty('--color-accent', colors.accent);
      }
    }

    // Save to localStorage
    localStorage.setItem('theme', theme);
  }, [theme, settings]);

  // Listen to system theme changes if mode is 'auto'
  useEffect(() => {
    if (settings?.theme?.mode === 'auto') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

      const handleChange = (e) => {
        if (!localStorage.getItem('theme')) {
          setTheme(e.matches ? 'dark' : 'light');
        }
      };

      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }
  }, [settings]);

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'dark' ? 'light' : 'dark');
  };

  return {
    theme,
    toggleTheme,
    isDark: theme === 'dark'
  };
}
