import { useState, useEffect } from 'react';
import { getTheme, applyThemeCSSVars, type Theme } from './theme';

// Apply CSS vars IMMEDIATELY when this module loads (before any React render)
// This ensures theme works for ALL users, not just admin
applyThemeCSSVars(getTheme());
document.documentElement.style.setProperty('--theme-ready', '1');

export function useTheme(): Theme {
  const [theme, setTheme] = useState<Theme>(getTheme);
  useEffect(() => {
    const handler = () => {
      const t = getTheme();
      applyThemeCSSVars(t);
      setTheme(t);
    };
    window.addEventListener('jomi-theme-change', handler);
    return () => window.removeEventListener('jomi-theme-change', handler);
  }, []);
  return theme;
}
