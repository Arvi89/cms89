import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Window } from 'happy-dom';

const source = readFileSync(new URL('../../packages/cms/public/admin-appearance.js', import.meta.url), 'utf8');
const key = 'cms89:admin:appearance';

function setup(t, { saved, dark = false, admin = true, blocked = false } = {}) {
    const window = new Window({ url: 'https://cms.test/admin' });
    t.after(() => window.close());
    const { document } = window;
    if (admin) document.documentElement.setAttribute('data-admin-shell', '');
    if (saved !== undefined) window.localStorage.setItem(key, saved);
    if (blocked)
        Object.defineProperty(window, 'localStorage', {
            configurable: true,
            get() {
                throw new Error('Storage disabled');
            },
        });
    const changes = new Set();
    const system = {
        matches: dark,
        addEventListener(name, listener) {
            if (name === 'change') changes.add(listener);
        },
        change(value) {
            this.matches = value;
            for (const listener of changes) listener({ matches: value });
        },
    };
    window.matchMedia = (query) => {
        assert.equal(query, '(prefers-color-scheme: dark)');
        return system;
    };
    Object.defineProperty(document, 'readyState', { configurable: true, get: () => 'loading' });
    new Function('window', 'document', source)(window, document);
    const ready = () => {
        document.body.innerHTML = '<button data-admin-appearance-toggle hidden aria-pressed="false">Dark mode</button>';
        document.dispatchEvent(new window.Event('DOMContentLoaded'));
        return document.querySelector('button');
    };
    return { window, document, system, ready, appearance: () => document.documentElement.dataset.adminAppearance };
}

test('the system appearance is applied in the head before the toggle exists', (t) => {
    const ui = setup(t, { dark: true });
    assert.equal(ui.document.querySelector('button'), null);
    assert.equal(ui.appearance(), 'dark');
    const toggle = ui.ready();
    assert.equal(toggle.hidden, false);
    assert.equal(toggle.getAttribute('aria-pressed'), 'true');
    assert.equal(toggle.title, 'Switch to light mode');
});

test('the accessible toggle remembers an explicit choice across admin pages', (t) => {
    const ui = setup(t);
    const toggle = ui.ready();
    assert.equal(toggle.getAttribute('aria-pressed'), 'false');
    toggle.click();
    assert.equal(ui.appearance(), 'dark');
    assert.equal(toggle.getAttribute('aria-pressed'), 'true');
    assert.equal(ui.window.localStorage.getItem(key), 'dark');
    const next = setup(t, { saved: ui.window.localStorage.getItem(key) });
    assert.equal(next.appearance(), 'dark');
    next.ready().click();
    assert.equal(next.appearance(), 'light');
    assert.equal(next.window.localStorage.getItem(key), 'light');
});

test('an explicit choice takes precedence over the operating system', (t) => {
    const ui = setup(t, { saved: 'light', dark: true });
    const toggle = ui.ready();
    assert.equal(ui.appearance(), 'light');
    assert.equal(toggle.getAttribute('aria-pressed'), 'false');
    ui.system.change(false);
    ui.system.change(true);
    assert.equal(ui.appearance(), 'light');
});

test('system changes are followed until the user makes an explicit choice', (t) => {
    const ui = setup(t);
    const toggle = ui.ready();
    ui.system.change(true);
    assert.equal(ui.appearance(), 'dark');
    assert.equal(toggle.getAttribute('aria-pressed'), 'true');
    toggle.click();
    ui.system.change(false);
    ui.system.change(true);
    assert.equal(ui.appearance(), 'light');
});

test('disabled storage keeps the switch usable for the current page', (t) => {
    const ui = setup(t, { blocked: true });
    const toggle = ui.ready();
    assert.doesNotThrow(() => toggle.click());
    assert.equal(ui.appearance(), 'dark');
    toggle.click();
    assert.equal(ui.appearance(), 'light');
});

test('invalid stored values fall back to the system and cross-tab updates synchronize', (t) => {
    const ui = setup(t, { saved: 'invalid', dark: true });
    const toggle = ui.ready();
    assert.equal(ui.appearance(), 'dark');
    ui.window.dispatchEvent(new ui.window.StorageEvent('storage', { key: 'other-setting', newValue: 'light' }));
    assert.equal(ui.appearance(), 'dark');
    ui.window.dispatchEvent(new ui.window.StorageEvent('storage', { key, newValue: 'light' }));
    assert.equal(ui.appearance(), 'light');
    assert.equal(toggle.getAttribute('aria-pressed'), 'false');
    ui.window.dispatchEvent(new ui.window.StorageEvent('storage', { key, newValue: null }));
    assert.equal(ui.appearance(), 'dark');
    ui.window.dispatchEvent(new ui.window.StorageEvent('storage', { key: null }));
    ui.system.change(false);
    assert.equal(ui.appearance(), 'light');
});

test('the appearance enhancement does not change public or login pages', (t) => {
    const ui = setup(t, { admin: false, dark: true, saved: 'dark' });
    assert.equal(ui.appearance(), undefined);
    const toggle = ui.ready();
    assert.equal(toggle.hidden, true);
    toggle.click();
    assert.equal(ui.appearance(), undefined);
});
