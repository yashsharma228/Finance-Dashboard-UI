import { create } from 'zustand';

const KEY = 'finance_theme';

function getInitial() {
  if (typeof window === 'undefined') return 'light';
  try {
    const s = localStorage.getItem(KEY);
    if (s === 'dark' || s === 'light') return s;
  } catch {}
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(theme) {
  if (typeof document === 'undefined') return;
  document.documentElement.classList.toggle('dark', theme === 'dark');
  document.documentElement.style.colorScheme = theme === 'dark' ? 'dark' : 'light';
  try {
    localStorage.setItem(KEY, theme);
  } catch {}
}

const initialTheme = typeof window !== 'undefined' ? getInitial() : 'light';
if (typeof window !== 'undefined') {
  applyTheme(initialTheme);
}

export const useThemeStore = create((set) => ({
  theme: initialTheme,
  toggle: () =>
    set((s) => {
      const next = s.theme === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      return { theme: next };
    }),
  setTheme: (theme) => {
    if (theme !== 'dark' && theme !== 'light') return;
    applyTheme(theme);
    set({ theme });
  },
}));
