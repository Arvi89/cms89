import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Window } from 'happy-dom';

const source = readFileSync(new URL('../../packages/cms/public/workspace-search.js', import.meta.url), 'utf8');

function setup(t) {
    const window = new Window({ url: 'https://cms.test/tenant/admin/editor/new' });
    const { document } = window;
    t.after(() => window.close());
    document.body.innerHTML = [
        '<input id="editor-title">',
        '<button data-workspace-search-open hidden><kbd data-workspace-search-shortcut></kbd></button>',
        '<dialog data-workspace-search data-url="/tenant/admin/workspace/search">',
        '<input type="search" data-workspace-search-query>',
        '<section data-workspace-search-content hidden><ul data-workspace-search-items></ul></section>',
        '<p data-workspace-search-status role="status"></p>',
        '<section data-workspace-search-actions><ul><li data-workspace-search-action="create page new">',
        '<a class="workspace-search-result" href="/tenant/admin/editor/new">Create page</a>',
        '</li></ul></section></dialog>',
    ].join('');
    const timers = new Map();
    let id = 0;
    window.setTimeout = (callback) => {
        timers.set(++id, callback);
        return id;
    };
    window.clearTimeout = (timer) => timers.delete(timer);
    new Function('window', 'document', source)(window, document);
    const input = document.querySelector('[data-workspace-search-query]');
    const trigger = document.querySelector('[data-workspace-search-open]');
    const dialog = document.querySelector('[data-workspace-search]');
    return {
        window,
        document,
        input,
        trigger,
        dialog,
        title: document.querySelector('#editor-title'),
        key(target, key, options = {}) {
            const event = new window.KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...options });
            target.dispatchEvent(event);
            return event;
        },
        type(value) {
            input.value = value;
            input.dispatchEvent(new window.Event('input', { bubbles: true }));
        },
        async runSearch() {
            const callbacks = [...timers.values()];
            timers.clear();
            await Promise.all(callbacks.map((callback) => callback()));
        },
    };
}

test('workspace shortcut honors handled editor events and returns focus when closed', (t) => {
    const ui = setup(t);
    assert.equal(ui.trigger.hidden, false);
    ui.title.focus();
    ui.title.addEventListener('keydown', (event) => event.preventDefault(), { once: true });
    ui.key(ui.title, 'k', { ctrlKey: true });
    assert.equal(ui.dialog.open, false);

    const preview = ui.document.createElement('dialog');
    ui.document.body.append(preview);
    preview.showModal();
    ui.key(ui.title, 'k', { metaKey: true });
    assert.equal(ui.dialog.open, false);
    assert.equal(ui.key(preview, 'Escape').defaultPrevented, false);
    preview.close();

    assert.equal(ui.key(ui.title, 'k', { metaKey: true }).defaultPrevented, true);
    assert.equal(ui.dialog.open, true);
    assert.equal(ui.document.activeElement, ui.input);
    ui.key(ui.input, 'ArrowDown');
    assert.equal(ui.document.activeElement.textContent, 'Create page');
    ui.key(ui.document.activeElement, 'ArrowUp');
    assert.equal(ui.document.activeElement, ui.input);
    ui.type('a nonempty search');
    assert.equal(ui.key(ui.input, 'Escape', { isComposing: true }).defaultPrevented, false);
    assert.equal(ui.dialog.open, true);
    assert.equal(ui.key(ui.input, 'Escape').defaultPrevented, true);
    assert.equal(ui.dialog.open, false);
    assert.equal(ui.document.activeElement, ui.title);
});

test('search cancels stale responses and keeps literal titles and regular destination links', async (t) => {
    const ui = setup(t);
    const pending = [];
    ui.window.fetch = (url, options) => new Promise((resolve) => pending.push({ url, options, resolve }));
    ui.trigger.click();
    ui.type('old');
    const old = ui.runSearch();
    ui.type('new & fresh');
    const current = ui.runSearch();
    assert.equal(pending[0].options.signal.aborted, true);
    assert.equal(pending[1].url.pathname, '/tenant/admin/workspace/search');
    assert.equal(pending[1].url.searchParams.get('q'), 'new & fresh');
    assert.equal(pending[1].options.credentials, 'same-origin');

    pending[1].resolve({
        ok: true,
        json: async () => ({
            items: [
                { url: '/tenant/admin/editor/pages/01', label: '<img onerror=alert(1)>', detail: 'Page · Draft' },
                { url: 'https://not-cms.test/anything', label: 'Outside the workspace', detail: 'Page · Draft' },
            ],
            more: [],
        }),
    });
    await current;
    pending[0].resolve({
        ok: true,
        json: async () => ({
            items: [{ url: '/tenant/admin/editor/pages/02', label: 'Stale result', detail: 'Page · Draft' }],
            more: [],
        }),
    });
    await old;
    const results = ui.dialog.querySelectorAll('[data-workspace-search-items] a');
    assert.equal(results.length, 1);
    assert.equal(results[0].querySelector('span').textContent, '<img onerror=alert(1)>');
    assert.equal(results[0].querySelector('img'), null);
    assert.equal(results[0].pathname, '/tenant/admin/editor/pages/01');

    let followed = false;
    results[0].addEventListener('click', (event) => {
        followed = true;
        event.preventDefault();
    });
    ui.key(ui.input, 'Enter');
    assert.equal(followed, true);
    assert.equal(ui.dialog.open, true, 'The dialog stays open if ordinary link navigation is canceled.');
});

test('shortcuts remain usable when content search fails', async (t) => {
    const ui = setup(t);
    ui.window.fetch = async () => ({ ok: false });
    ui.trigger.click();
    ui.type('new page');
    await ui.runSearch();
    assert.match(ui.dialog.querySelector('[role=status]').textContent, /search is unavailable/i);
    ui.key(ui.input, 'ArrowDown');
    assert.equal(ui.document.activeElement.textContent, 'Create page');
});

test('a shortcut to a section on the current page dismisses search and focuses the section', (t) => {
    const ui = setup(t);
    ui.document.body.insertAdjacentHTML('beforeend', '<h2 id="backup" tabindex="-1">Content archive</h2>');
    const shortcut = ui.dialog.querySelector('.workspace-search-result');
    shortcut.href = '#backup';
    ui.trigger.click();
    ui.key(ui.input, 'Enter');
    assert.equal(ui.dialog.open, false);
    assert.equal(ui.document.activeElement.id, 'backup');
    assert.equal(ui.window.location.hash, '#backup');
});
