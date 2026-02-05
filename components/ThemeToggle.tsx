'use client';

import { Sun, Moon, Heart, Sparkles, Leaf, Palette, ChevronDown } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { useTheme, Theme } from '@/contexts/ThemeContext';

const themeIcons: Record<Theme, React.ReactNode> = {
  light: <Sun className="w-4 h-4" />,
  dark: <Moon className="w-4 h-4" />,
  romantic: <Heart className="w-4 h-4" />,
  elegant: <Sparkles className="w-4 h-4" />,
  fresh: <Leaf className="w-4 h-4" />,
};

const themeLabels: Record<Theme, string> = {
  light: '明亮',
  dark: '深色',
  romantic: '浪漫',
  elegant: '典雅',
  fresh: '清新',
};

const themeColors: Record<Theme, string> = {
  light: 'bg-gradient-to-r from-pink-100 to-yellow-100',
  dark: 'bg-gradient-to-r from-gray-800 to-purple-900',
  romantic: 'bg-gradient-to-r from-pink-200 to-rose-200',
  elegant: 'bg-gradient-to-r from-purple-100 to-indigo-100',
  fresh: 'bg-gradient-to-r from-green-100 to-emerald-100',
};

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // 点击外部关闭下拉菜单
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleThemeChange = (newTheme: Theme) => {
    setTheme(newTheme);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-3 py-2 rounded-full bg-primary-light hover:bg-primary transition-colors border border-border shadow-sm hover:shadow-md"
        aria-label="切换主题"
        title="切换主题"
      >
        <div className="flex items-center space-x-2">
          <Palette className="w-5 h-5 text-text-dark" />
          <div className={`w-6 h-6 rounded-full ${themeColors[theme]}`} />
          <ChevronDown className={`w-4 h-4 text-text-light transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </div>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-border z-50 overflow-hidden">
          <div className="p-3 bg-primary-light/50 border-b border-border">
            <h3 className="text-sm font-semibold text-text-dark">选择主题</h3>
            <p className="text-xs text-text-light mt-1">切换网站视觉风格</p>
          </div>
          
          <div className="py-2">
            {(Object.entries(themeIcons) as [Theme, React.ReactNode][]).map(([themeKey, icon]) => (
              <button
                key={themeKey}
                onClick={() => handleThemeChange(themeKey)}
                className={`w-full flex items-center justify-between px-4 py-3 hover:bg-primary-light transition-colors ${
                  theme === themeKey ? 'bg-primary/30' : ''
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg ${themeColors[themeKey]} border border-border`}>
                    {icon}
                  </div>
                  <div className="text-left">
                    <div className="font-medium text-text-dark">{themeLabels[themeKey]}</div>
                    <div className="text-xs text-text-light capitalize">{themeKey}</div>
                  </div>
                </div>
                {theme === themeKey && (
                  <div className="w-2 h-2 rounded-full bg-primary-dark" />
                )}
              </button>
            ))}
          </div>

          <div className="p-3 border-t border-border bg-primary-light/30">
            <div className="flex items-center text-xs text-text-light">
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 rounded-full bg-primary-dark" />
                <span>当前选中</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}