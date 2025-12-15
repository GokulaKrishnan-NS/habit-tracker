import React from 'react';
import { useTheme } from '../../context/ThemeContext';

const ThemeToggle = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors duration-200"
            aria-label="Toggle Theme"
        >
            {theme === 'dark' ? (
                <span className="text-xl">🌙</span> // Moon icon for dark mode
            ) : (
                <span className="text-xl">☀️</span> // Sun icon for light mode
            )}
        </button>
    );
};

export default ThemeToggle;
