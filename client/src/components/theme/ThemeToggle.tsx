import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export const ThemeToggle: React.FC = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            onClick={toggleTheme}
            className="p-2 rounded-xl border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-[#0d121f] text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#141b2d] transition-all duration-200 cursor-pointer shadow-sm flex items-center justify-center shrink-0"
            aria-label="Toggle structural theme"
        >
            {theme === 'dark' ? (
                <Sun size={18} className="text-amber-400" />
            ) : (
                <Moon size={18} className="text-indigo-600" />
            )}
        </button>
    );
};