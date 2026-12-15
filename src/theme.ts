import React from 'react';

export type ThemeMode = 'dark' | 'light' | 'system';

const KEY = 'mudhakara.theme';
const listeners = new Set<() => void>();

function read(): ThemeMode {
    try {
        const raw = localStorage.getItem(KEY);
        if (raw === 'dark' || raw === 'light' || raw === 'system') return raw;
    } catch {
        /* ignore */
    }
    return 'dark';
}

let mode: ThemeMode = read();

function resolved(m: ThemeMode): 'dark' | 'light' {
    if (m !== 'system') return m;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function apply() {
    document.documentElement.setAttribute('data-theme', resolved(mode));
}

function subscribe(fn: () => void) {
    listeners.add(fn);
    return () => listeners.delete(fn);
}

export function setTheme(next: ThemeMode) {
    mode = next;
    try {
        localStorage.setItem(KEY, next);
    } catch {
        /* ignore */
    }
    apply();
    listeners.forEach((fn) => fn());
}

export function useTheme() {
    const current = React.useSyncExternalStore(subscribe, () => mode, () => mode);
    React.useEffect(() => {
        apply();
        const mq = window.matchMedia('(prefers-color-scheme: light)');
        const onChange = () => {
            if (mode === 'system') apply();
        };
        mq.addEventListener('change', onChange);
        return () => mq.removeEventListener('change', onChange);
    }, []);
    return {
        mode: current,
        resolved: resolved(current),
        toggle: () => setTheme(resolved(current) === 'dark' ? 'light' : 'dark'),
    };
}
