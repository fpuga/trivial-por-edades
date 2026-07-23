import React from 'react';
import { Moon, Sun, LayoutGrid } from 'lucide-react';
import { useGame } from '../hooks/useGame';
import type { VisualTheme } from '../types/game';

export const ThemeSelector: React.FC = () => {
  const { settings, setTheme } = useGame();

  const themes: { id: VisualTheme; label: string; icon: React.ReactNode }[] = [
    {
      id: 'dark',
      label: 'Neón Oscuro',
      icon: <Moon className="h-4 w-4 text-indigo-400" />,
    },
    {
      id: 'light',
      label: 'Claro Educativo',
      icon: <Sun className="h-4 w-4 text-amber-500" />,
    },
    {
      id: 'board',
      label: 'Tablero Retro',
      icon: <LayoutGrid className="h-4 w-4 text-amber-700" />,
    },
  ];

  return (
    <div className="flex items-center gap-1.5 rounded-full border border-slate-700/60 bg-slate-800/60 p-1.5 backdrop-blur-md">
      {themes.map((t) => {
        const isActive = settings.theme === t.id;
        return (
          <button
            key={t.id}
            onClick={() => setTheme(t.id)}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition duration-200 ${
              isActive
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-300 hover:bg-slate-700/50 hover:text-white'
            }`}
            title={`Cambiar tema visual a ${t.label}`}
          >
            {t.icon}
            <span className="hidden sm:inline">{t.label}</span>
          </button>
        );
      })}
    </div>
  );
};
