import { useEffect, useState } from 'react';

export type Theme = 'light' | 'dark';

/** The site theme. The inline script in index.html applies the saved theme before React starts. */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.classList.contains('dark') ? 'dark' : 'light'
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem('konnect-theme', theme);
    } catch {
      // Storage may be unavailable in restricted contexts
    }
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return { theme, toggleTheme };
}
