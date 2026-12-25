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
    { id: 'b', label: 'Warm Paper', dark: false, swatch: ['#b4531f', '#4a6440', '#fbe9a9'] },
    { id: 'e', label: 'Spectrum Indigo', dark: true, swatch: ['#8b93ff', '#3ad2e0', '#f2c94c'] },
    { id: 'a', label: 'Midnight Violet', dark: true, swatch: ['#9b83ff', '#3ad2ee', '#f2c94c'] },
    { id: 'c', label: 'Aurora Mint', dark: true, swatch: ['#35dfbe', '#ff74ae', '#f2c94c'] },
    { id: 'd', label: 'Study Deck', dark: false, swatch: ['#4e9c1f', '#2a7fb8', '#fbe9a9'] },
    { id: 'f', label: 'Studio Plum', dark: false, swatch: ['#8b3a62', '#12796f', '#fbe9a9'] },
];

const KEY = 'mudhakara.theme';
const DEFAULT: ThemeName = 'b';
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
