import React from 'react';

/* Makes the site installable: registers the service worker and keeps it fresh. */

let reloading = false;

export function registerServiceWorker() {
    if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;

    window.addEventListener('load', () => {
        navigator.serviceWorker
            .register('sw.js', { scope: './' })
            .then((registration) => {
                const check = () => {
                    if (document.visibilityState === 'visible') registration.update().catch(() => {});
                };
                document.addEventListener('visibilitychange', check);
                window.addEventListener('focus', check);
                /* A link that only changes the hash does not reload the page, so check for a new
                   build then too: an old bundle does not know routes added by a newer deploy. */
                window.addEventListener('hashchange', check);
            })
            .catch(() => {
                /* no service worker: the site still works, just not offline */
            });
    });

    const hadController = Boolean(navigator.serviceWorker.controller);
    navigator.serviceWorker.addEventListener('controllerchange', () => {
        /* A new build took over. Reload once so the page is not running old code. */
        if (!hadController || reloading) return;
        reloading = true;
        window.location.reload();
    });
}

type InstallPrompt = Event & {
    prompt: () => Promise<void>;
    userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
};

export function useInstallPrompt() {
    const [prompt, setPrompt] = React.useState<InstallPrompt | null>(null);
    const [installed, setInstalled] = React.useState(false);

    React.useEffect(() => {
        const standalone =
            window.matchMedia('(display-mode: standalone)').matches ||
            (window.navigator as unknown as { standalone?: boolean }).standalone === true;
        if (standalone) setInstalled(true);

        const onPrompt = (event: Event) => {
            event.preventDefault();
            setPrompt(event as InstallPrompt);
        };
        const onInstalled = () => {
            setInstalled(true);
            setPrompt(null);
        };

        window.addEventListener('beforeinstallprompt', onPrompt);
        window.addEventListener('appinstalled', onInstalled);
        return () => {
            window.removeEventListener('beforeinstallprompt', onPrompt);
            window.removeEventListener('appinstalled', onInstalled);
        };
    }, []);

    const install = React.useCallback(async () => {
        if (!prompt) return;
        await prompt.prompt();
        const choice = await prompt.userChoice;
        if (choice.outcome === 'accepted') {
            setInstalled(true);
            setPrompt(null);
        }
    }, [prompt]);

    return { canInstall: Boolean(prompt) && !installed, install };
}
