import React from 'react';

export type ThemeName = 'a' | 'b' | 'c' | 'd' | 'e' | 'f';

export type ThemeInfo = {
    id: ThemeName;
    label: string;
    dark: boolean;
    swatch: string[];
};

/** The six themes, in the order they appear in the switcher. */
export const THEMES: ThemeInfo[] = [
    { id: 'e', label: 'Spectrum Slate', dark: true, swatch: ['#7c5cff', '#22d3ee', '#a3e635', '#fbbf24'] },
    { id: 'a', label: 'Midnight Glass', dark: true, swatch: ['#7c5cff', '#22d3ee', '#fbbf24', '#fb7185'] },
    { id: 'c', label: 'Aurora Slate', dark: true, swatch: ['#14e0b0', '#ff4d9d', '#ffd479', '#5ee7c4'] },
    { id: 'f', label: 'Studio Notebook', dark: false, swatch: ['#4f46e5', '#0d9488', '#d97706', '#e11d48'] },
    { id: 'd', label: 'Study Deck', dark: false, swatch: ['#58cc02', '#1cb0f6', '#ce82ff', '#ffc800'] },
    { id: 'b', label: 'Warm Paper', dark: false, swatch: ['#b4531f', '#4d6b3c', '#a16207', '#8c3f14'] },
];

const KEY = 'mudhakara.theme';
const DEFAULT: ThemeName = 'e';
const listeners = new Set<() => void>();

function isName(value: string | null): value is ThemeName {
    return !!value && THEMES.some((theme) => theme.id === value);
}

function read(): ThemeName {
    // ?theme=f lets a page be opened in a specific theme without saving it.
    try {
        const fromUrl = new URLSearchParams(window.location.search).get('theme');
        if (isName(fromUrl)) return fromUrl;
    } catch {
        /* ignore */
    }
    try {
        const raw = localStorage.getItem(KEY);
        if (isName(raw)) return raw;
    } catch {
        /* ignore */
    }
    return DEFAULT;
}

let current: ThemeName = read();

function apply() {
    document.documentElement.setAttribute('data-theme', current);
}

function subscribe(fn: () => void) {
    listeners.add(fn);
    return () => listeners.delete(fn);
}

export function setTheme(next: ThemeName) {
    current = next;
    try {
        localStorage.setItem(KEY, next);
    } catch {
        /* ignore */
    }
    apply();
    listeners.forEach((fn) => fn());
}

export function useTheme() {
    const theme = React.useSyncExternalStore(subscribe, () => current, () => current);
    React.useEffect(() => {
        apply();
    }, []);
    return {
        theme,
        setTheme,
        dark: THEMES.find((item) => item.id === theme)?.dark ?? true,
    };
}
