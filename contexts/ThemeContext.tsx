'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Theme = 'light' | 'dark' | 'romantic' | 'elegant' | 'fresh';

export interface ThemeColors {
  background: string;
  foreground: string;
  primary: string;
  primaryLight: string;
  primaryDark: string;
  secondary: string;
  secondaryLight: string;
  accent: string;
  accentLight: string;
  textDark: string;
  textLight: string;
  border: string;
}

export const themes: Record<Theme, ThemeColors> = {
  light: {
    // 改进版浅色主题 - 更清新现代
    background: '#fffafc',
    foreground: '#4a4a4a',
    primary: '#f8e1e7',
    primaryLight: '#fef5f7',
    primaryDark: '#f0b6c6',
    secondary: '#e8f5e9',
    secondaryLight: '#f1f8e9',
    accent: '#f3e5f5',
    accentLight: '#f9f0fc',
    textDark: '#333333',
    textLight: '#666666',
    border: '#e8d9dd',
  },
  dark: {
    // 深色主题 - 优雅夜间模式
    background: '#1a1a1a',
    foreground: '#f0f0f0',
    primary: '#5c3d47',
    primaryLight: '#7a4f5e',
    primaryDark: '#3e2a31',
    secondary: '#2d3e2d',
    secondaryLight: '#3a4e3a',
    accent: '#4a3d5c',
    accentLight: '#5a4a70',
    textDark: '#e0e0e0',
    textLight: '#b0b0b0',
    border: '#444444',
  },
  romantic: {
    // 浪漫粉红主题 - 柔美粉色调
    background: '#fff8fb',
    foreground: '#5a3a45',
    primary: '#ffd6e8',
    primaryLight: '#fff0f7',
    primaryDark: '#ffb6d3',
    secondary: '#ffe8f0',
    secondaryLight: '#fff5f9',
    accent: '#ffc2d6',
    accentLight: '#ffe6ef',
    textDark: '#4a2d35',
    textLight: '#8c5c6c',
    border: '#f0d0db',
  },
  elegant: {
    // 典雅紫色主题 - 高贵紫色调
    background: '#faf7ff',
    foreground: '#4a3a5a',
    primary: '#e9e1ff',
    primaryLight: '#f5f0ff',
    primaryDark: '#d4c6f5',
    secondary: '#f0eaff',
    secondaryLight: '#f8f5ff',
    accent: '#dcd0ff',
    accentLight: '#eee9ff',
    textDark: '#3a2d4a',
    textLight: '#6c5c8c',
    border: '#e0d6f0',
  },
  fresh: {
    // 清新绿色主题 - 自然绿植感
    background: '#f8fff7',
    foreground: '#3a5a3a',
    primary: '#e1ffd6',
    primaryLight: '#f0ffe8',
    primaryDark: '#b6f5a6',
    secondary: '#e8ffd6',
    secondaryLight: '#f5ffe8',
    accent: '#d6ffc2',
    accentLight: '#e6ffdc',
    textDark: '#2d4a2d',
    textLight: '#5c8c5c',
    border: '#d0f0c6',
  },
};

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  themeColors: ThemeColors;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEME_STORAGE_KEY = 'flower-shop-theme';

interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setThemeState] = useState<Theme>(() => {
    // 从 localStorage 初始化主题
    if (typeof window !== 'undefined') {
      try {
        const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
        if (savedTheme && savedTheme in themes) {
          return savedTheme as Theme;
        }
      } catch (error) {
        console.error('Failed to load theme from localStorage:', error);
      }
      
      // 如果没有保存的主题，检查系统偏好
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    }
    return 'light'; // 默认主题
  });

  const themeColors = themes[theme];

  // 应用主题到 CSS 变量
  useEffect(() => {
    const root = document.documentElement;
    
    // 设置 CSS 变量
    root.style.setProperty('--background', themeColors.background);
    root.style.setProperty('--foreground', themeColors.foreground);
    root.style.setProperty('--primary', themeColors.primary);
    root.style.setProperty('--primary-light', themeColors.primaryLight);
    root.style.setProperty('--primary-dark', themeColors.primaryDark);
    root.style.setProperty('--secondary', themeColors.secondary);
    root.style.setProperty('--secondary-light', themeColors.secondaryLight);
    root.style.setProperty('--accent', themeColors.accent);
    root.style.setProperty('--accent-light', themeColors.accentLight);
    root.style.setProperty('--text-dark', themeColors.textDark);
    root.style.setProperty('--text-light', themeColors.textLight);
    root.style.setProperty('--border', themeColors.border);
    
    // 设置 data-theme 属性用于 CSS 选择器
    root.setAttribute('data-theme', theme);
    
    // 保存主题到 localStorage
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (error) {
      console.error('Failed to save theme to localStorage:', error);
    }
  }, [theme, themeColors]);

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        themeColors,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}