'use client';

import { create } from 'zustand';

export type PortfolioTheme = 'light' | 'dark';

interface PortfolioThemeState {
  theme: PortfolioTheme;
  hydrated: boolean;
  setTheme: (t: PortfolioTheme) => void;
  toggle: () => void;
  hydrate: () => void;
}

const STORAGE_KEY = 'pf-theme';
const ATTR = 'data-portfolio-theme';

function applyAttr(t: PortfolioTheme) {
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute(ATTR, t);
  }
}

export const usePortfolioTheme = create<PortfolioThemeState>((set, get) => ({
  theme: 'dark',
  hydrated: false,
  setTheme: (theme) => {
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(STORAGE_KEY, theme);
      } catch {
        /* ignore */
      }
    }
    applyAttr(theme);
    set({ theme });
  },
  toggle: () => {
    const next: PortfolioTheme = get().theme === 'light' ? 'dark' : 'light';
    get().setTheme(next);
  },
  hydrate: () => {
    if (get().hydrated) return;
    let t: PortfolioTheme = 'dark';
    if (typeof document !== 'undefined') {
      const attr = document.documentElement.getAttribute(ATTR);
      if (attr === 'dark' || attr === 'light') t = attr;
    }
    if (typeof window !== 'undefined') {
      try {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        if (stored === 'light' || stored === 'dark') t = stored;
      } catch {
        /* ignore */
      }
    }
    applyAttr(t);
    set({ theme: t, hydrated: true });
  },
}));

/**
 * Inline script string — runs before paint to apply the stored theme,
 * preventing a flash of the wrong theme on first render.
 */
export const portfolioThemeInitScript = `
(function(){
  try {
    var t = localStorage.getItem('${STORAGE_KEY}');
    if (t !== 'dark' && t !== 'light') t = 'dark';
    document.documentElement.setAttribute('data-portfolio-theme', t);
  } catch (e) {}
})();
`;