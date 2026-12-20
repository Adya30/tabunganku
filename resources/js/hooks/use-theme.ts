import { useCallback, useEffect, useState } from 'react';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'tabunganku:theme';

function currentTheme(): Theme {
    if (typeof document === 'undefined') {
        return 'light';
    }

    return document.documentElement.classList.contains('dark')
        ? 'dark'
        : 'light';
}

function applyTheme(theme: Theme) {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.style.colorScheme = theme;

    try {
        localStorage.setItem(STORAGE_KEY, theme);
    } catch {
        return;
    }
}

export function useTheme() {
    const [theme, setTheme] = useState<Theme>(currentTheme);

    useEffect(() => {
        applyTheme(theme);
    }, [theme]);

    const toggleTheme = useCallback(() => {
        setTheme((value) => (value === 'dark' ? 'light' : 'dark'));
    }, []);

    return { theme, toggleTheme };
}
