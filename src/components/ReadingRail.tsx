import React from 'react';

/**
 * The contents panel: one remembered control for showing or hiding it, and the
 * reading progress that makes it worth keeping open. The choice is stored per
 * device, the same way the sidebar and the reading size are.
 */

const KEY = 'mudhakara.rail';

export function useRailOpen(): { open: boolean; toggle: () => void } {
    const [open, setOpen] = React.useState<boolean>(() => {
        try {
            return localStorage.getItem(KEY) !== 'hidden';
        } catch {
            return true;
        }
    });

    const toggle = React.useCallback(() => {
        setOpen((value) => {
            const next = !value;
            try {
                localStorage.setItem(KEY, next ? 'shown' : 'hidden');
            } catch {
                /* ignore */
            }
            return next;
        });
    }, []);

    return { open, toggle };
}

function pane(): HTMLElement | null {
    return document.querySelector<HTMLElement>('.main');
}

/** How far through the article the reader is, 0-100, measured on the reading column. */
export function useReadingProgress(ref: React.RefObject<HTMLElement | null>): number {
    const [pct, setPct] = React.useState(0);

    React.useEffect(() => {
        const scroller = pane();
        const measure = () => {
            const el = ref.current;
            if (!el) return;
            const rect = el.getBoundingClientRect();
            const view = window.innerHeight;
            const span = Math.max(rect.height - view * 0.5, 1);
            const read = Math.min(Math.max(-rect.top + view * 0.3, 0), span);
            setPct(Math.round((read / span) * 100));
        };
        const target: HTMLElement | Window = scroller ?? window;
        target.addEventListener('scroll', measure, { passive: true });
        window.addEventListener('resize', measure);
        measure();
        return () => {
            target.removeEventListener('scroll', measure);
            window.removeEventListener('resize', measure);
        };
    }, [ref]);

    return Math.min(100, Math.max(0, pct));
}

export function ReadingProgress({ pct }: { pct: number }) {
    return (
        <div className="rail-progress">
            <div className="rail-bar" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
                <span style={{ width: `${Math.max(pct, 3)}%` }} />
            </div>
            <div className="rail-lab">
                <span>قرأت من المحاضرة</span>
                <b>{`${pct}%`}</b>
            </div>
        </div>
    );
}

export function RailToggle({ open, onToggle }: { open: boolean; onToggle: () => void }) {
    return (
        <button type="button" className="rail-toggle" onClick={onToggle} aria-pressed={!open}>
            {open ? 'إخفاء الفهرس' : 'إظهار الفهرس'}
        </button>
    );
}

/** The way back when the panel is folded away. */
export function RailShow({ onToggle }: { onToggle: () => void }) {
    return (
        <button type="button" className="rail-show" onClick={onToggle} aria-label="إظهار فهرس المحاضرة">
            الفهرس
        </button>
    );
}

const LEGEND: [string, string][] = [
    ['var(--mint)', 'تعريف'],
    ['var(--periwinkle)', 'خطوات'],
    ['var(--butter)', 'شدّد عليه الدكتور'],
    ['var(--coral)', 'تحذير'],
    ['var(--lavender)', 'مثال محلول'],
    ['var(--ink)', 'كود'],
];

/** Says what the colours mean once, at the top of the lecture. */
export function BlockLegend() {
    return (
        <div className="d1-legend">
            {LEGEND.map(([colour, label]) => (
                <span className="d1-k" key={label}>
                    <i style={{ ['--c' as string]: colour }} />
                    {label}
                </span>
            ))}
        </div>
    );
}

/**
 * Focus mode: the explanation on its own, the way F11 would leave it. The page
 * cannot press F11, so the button asks the browser for fullscreen on the
 * lecture itself, from its own click. Escape and every other way out reset it
 * because the state is read back from the document, never assumed.
 */
export function useFocusMode(ref: React.RefObject<HTMLElement | null>) {
    const [native, setNative] = React.useState(false);
    const [fallback, setFallback] = React.useState(false);

    React.useEffect(() => {
        const sync = () => setNative(Boolean(document.fullscreenElement));
        document.addEventListener('fullscreenchange', sync);
        sync();
        return () => document.removeEventListener('fullscreenchange', sync);
    }, []);

    React.useEffect(() => {
        if (!fallback) return;
        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setFallback(false);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [fallback]);

    const toggle = React.useCallback(() => {
        const el = ref.current;
        if (!el) return;
        if (document.fullscreenElement) {
            void document.exitFullscreen().catch(() => undefined);
            return;
        }
        if (fallback) {
            setFallback(false);
            return;
        }
        const request = el.requestFullscreen?.bind(el);
        if (!request) {
            setFallback(true);
            return;
        }
        request().catch(() => setFallback(true));
    }, [fallback, ref]);

    return { on: native || fallback, fallback, toggle };
}

export function FocusButton({ on, onToggle }: { on: boolean; onToggle: () => void }) {
    return (
        <button
            type="button"
            className="focus-btn"
            onClick={onToggle}
            aria-pressed={on}
            title={on ? 'خروج من ملء الشاشة' : 'الشرح على الشاشة كلها'}
        >
            <span aria-hidden="true">{on ? '⤡' : '⛶'}</span>
            {on ? 'خروج من ملء الشاشة' : 'ملء الشاشة'}
        </button>
    );
}
