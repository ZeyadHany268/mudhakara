import React from 'react';

/** Hash router: works on GitHub Pages project sites with no server rewrites. */
function currentPath(): string {
    const raw = window.location.hash.replace(/^#/, '');
    if (!raw) return '/';
    return raw.startsWith('/') ? raw : `/${raw}`;
}

export function usePath(): string {
    const [path, setPath] = React.useState<string>(() => currentPath());
    React.useEffect(() => {
        const onChange = () => setPath(currentPath());
        window.addEventListener('hashchange', onChange);
        return () => window.removeEventListener('hashchange', onChange);
    }, []);
    return path;
}

export function navigate(to: string) {
    if (currentPath() === to) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
    }
    window.location.hash = to;
}

let pendingAnchor: string | null = null;

/** Navigate, then scroll to an element id on the page that just rendered. */
export function navigateTo(to: string, anchor?: string | null) {
    if (currentPath() === to) {
        if (anchor) scrollToId(anchor);
        else window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
    }
    pendingAnchor = anchor ?? null;
    window.location.hash = to;
}

export function takePendingAnchor(): string | null {
    const anchor = pendingAnchor;
    pendingAnchor = null;
    return anchor;
}

export function Link({
    to,
    children,
    className,
    onClick,
    ...rest
}: {
    to: string;
    children: React.ReactNode;
    className?: string;
    onClick?: () => void;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'onClick'>) {
    return (
        <a
            href={`#${to}`}
            className={className}
            onClick={() => {
                onClick?.();
            }}
            {...rest}
        >
            {children}
        </a>
    );
}

export function isActive(path: string, to: string, exact = false): boolean {
    if (exact) return path === to;
    return path === to || path.startsWith(`${to}/`);
}

export function contentPane(): HTMLElement | null {
    return document.querySelector('.main');
}

export function scrollToId(id: string) {
    const el = document.getElementById(id);
    const pane = contentPane();
    if (!el) return;
    if (!pane) {
        window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 76, behavior: 'smooth' });
        return;
    }
    const top = el.getBoundingClientRect().top - pane.getBoundingClientRect().top + pane.scrollTop - 20;
    pane.scrollTo({ top, behavior: 'smooth' });
}

export function scrollPaneTop() {
    const pane = contentPane();
    if (pane) pane.scrollTo({ top: 0, behavior: 'auto' });
    window.scrollTo({ top: 0, behavior: 'auto' });
}
