'use client';

import { createContext, useContext, useState, useEffect } from 'react';

export type Themes = 'light' | 'dark' | 'solarized';

interface ThemeContextType {
  theme: Themes;
  setTheme: (theme: Themes) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState<Themes>('light');
  const [mounted, setMounted] = useState(false);

  // ✅ Read saved/system theme on first load
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as Themes | null;

    if (savedTheme) {
      setTheme(savedTheme);
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setTheme(prefersDark ? 'dark' : 'light');
    }

    setMounted(true);
  }, []);

  // ✅ Apply theme & persist
  useEffect(() => {
    if (!mounted) return;

    localStorage.setItem('theme', theme);

    document.documentElement.classList.remove('light', 'dark', 'solarized');
    document.documentElement.classList.add(theme);
  }, [theme, mounted]);

  // ✅ Prevent hydration flicker
  if (!mounted) return null;

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
};

// components/ThemeToggle.tsx

import { Button } from "@/components/ui/button"
import { SunMoon } from "lucide-react"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  return (
    <Button
      variant="ghost"
      onClick={() => {
        setTheme(theme === "light" ? "dark" : "light")
    }}
    >
      <SunMoon />
    </Button>
  )
}
