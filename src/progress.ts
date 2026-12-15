import React from 'react';

export type LastVisit = { path: string; title: string; sub: string; at: number };
export type ProgressState = { marks: Record<string, boolean>; last?: LastVisit };

const KEY = 'mudhakara.progress.v1';
const EMPTY: ProgressState = { marks: {} };

function read(): ProgressState {
    try {
        const raw = localStorage.getItem(KEY);
        if (!raw) return EMPTY;
        const parsed = JSON.parse(raw) as ProgressState;
        return { marks: parsed.marks ?? {}, last: parsed.last };
    } catch {
        return EMPTY;
    }
}

let state: ProgressState = read();
const listeners = new Set<() => void>();

function emit() {
    try {
        localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
        /* ignore */
    }
    listeners.forEach((fn) => fn());
}

function subscribe(fn: () => void) {
    listeners.add(fn);
    return () => listeners.delete(fn);
}

export function toggleMark(key: string) {
    const next = { ...state.marks };
    if (next[key]) delete next[key];
    else next[key] = true;
    state = { ...state, marks: next };
    emit();
}

export function setLast(last: LastVisit) {
    if (state.last?.path === last.path) return;
    state = { ...state, last };
    emit();
}

export function lectureKey(subjectId: string, slug: string) {
    return `lec:${subjectId}/${slug}`;
}
export function sectionKey(subjectId: string, slug: string, sectionId: string) {
    return `sec:${subjectId}/${slug}/${sectionId}`;
}
export function deckKey(subjectId: string, itemId: string) {
    return `deck:${subjectId}/${itemId}`;
}

export function useProgress() {
    const current = React.useSyncExternalStore(subscribe, () => state, () => state);
    const marks = current.marks;
    const done = React.useCallback((key: string) => Boolean(marks[key]), [marks]);
    return { marks, last: current.last, done, toggle: toggleMark, setLast };
}

export function countDone(marks: Record<string, boolean>, keys: string[]): number {
    return keys.filter((key) => marks[key]).length;
}
