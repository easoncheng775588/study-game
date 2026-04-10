import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type ThemeType = 'sunny' | 'forest' | 'space';

interface ThemeState {
  currentTheme: ThemeType;
  setTheme: (theme: ThemeType) => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      currentTheme: 'sunny',
      setTheme: (theme) => {
        set({ currentTheme: theme });
        document.documentElement.setAttribute('data-theme', theme);
      },
    }),
    {
      name: 'math-game-theme',
    }
  )
);

// 初始化主题
if (typeof window !== 'undefined') {
  const savedTheme = localStorage.getItem('math-game-theme');
  if (savedTheme) {
    try {
      const parsed = JSON.parse(savedTheme);
      const theme = parsed.state?.currentTheme || 'sunny';
      document.documentElement.setAttribute('data-theme', theme);
    } catch {
      document.documentElement.setAttribute('data-theme', 'sunny');
    }
  }
}
