import React from 'react';

export type ThemeName = 'light' | 'dark';

export type ThemeInfo = {
    id: ThemeName;
    label: string;
    dark: boolean;
    swatch: string[];
};

/** The six themes, in the order they appear in the switcher. */
export const THEMES: ThemeInfo[] = [
    { id: 'light', label: 'نهاري', dark: false, swatch: ['#D4FF5A', '#93B4FB', '#FBE78A'] },
    { id: 'dark', label: 'ليلي', dark: true, swatch: ['#B9A6FF', '#7EF0CF', '#FFD479'] },
];

const KEY = 'mudhakara.theme';
function systemPrefers(): ThemeName {
    try {
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } catch {
        return 'light';
    }
}

const DEFAULT: ThemeName = systemPrefers();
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
    /* Switching themes must not animate: the old palette would blend into the
       new one for a frame and read as washed-out text. One class, one frame. */
    const root = document.documentElement;
    root.classList.add('theme-switching');
    apply();
    listeners.forEach((fn) => fn());
    window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => root.classList.remove('theme-switching'));
    });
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
