/* Runs before styles to apply this browser's workspace preference without a flash. */
(() => {
    'use strict';
    const root = document.documentElement;
    if (!root.hasAttribute('data-admin-shell')) return;
    const key = 'cms89:admin:appearance';
    const system = window.matchMedia?.('(prefers-color-scheme: dark)');
    let preference = null;
    try {
        const stored = window.localStorage.getItem(key);
        if (stored === 'light' || stored === 'dark') preference = stored;
    } catch {
        /* Storage may be disabled; the switch still works for this page. */
    }

    const apply = () => {
        const dark = preference === 'dark' || (preference === null && !!system?.matches);
        root.dataset.adminAppearance = dark ? 'dark' : 'light';
        const button = document.querySelector('[data-admin-appearance-toggle]');
        if (button) {
            button.hidden = false;
            button.setAttribute('aria-pressed', String(dark));
            button.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
        }
    };
    apply();

    const ready = () => {
        const button = document.querySelector('[data-admin-appearance-toggle]');
        if (!button) return;
        button.addEventListener('click', () => {
            preference = root.dataset.adminAppearance === 'dark' ? 'light' : 'dark';
            try {
                window.localStorage.setItem(key, preference);
            } catch {
                /* Keep the in-page choice. */
            }
            apply();
        });
        apply();
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready, { once: true });
    else ready();
    system?.addEventListener('change', () => {
        if (preference === null) apply();
    });
    window.addEventListener('storage', (event) => {
        if (event.key !== key && event.key !== null) return;
        preference = event.newValue === 'light' || event.newValue === 'dark' ? event.newValue : null;
        apply();
    });
})();
