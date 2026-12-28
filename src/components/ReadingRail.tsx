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
