import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Window } from 'happy-dom';
const source = readFileSync(new URL('../../packages/cms/public/theme-areas.js', import.meta.url), 'utf8');

function setup(t, ok = true) {
    const window = new Window({ url: 'https://cms.test/admin/appearance/editorial/areas' });
    t.after(() => window.close());
    const document = window.document;
    document.body.innerHTML =
        '<section data-theme-area="sidebar"><ol data-theme-area-list data-reorder-url="/reorder" data-version="3" data-csrf="token">' +
        ['a', 'b', 'c']
            .map(
                (id) =>
                    '<li data-area-block="' +
                    id +
                    '"><button data-area-drag draggable="true">Drag</button><a href="/edit">Edit</a></li>',
            )
            .join('') +
        '</ol><p data-area-error hidden></p></section>';
    const list = document.querySelector('ol');
    let request = null,
        reloaded = false;
    const fetch = async (url, options) => {
        request = { url, options };
        return { ok, status: ok ? 200 : 409, json: async () => ({ message: 'This design changed. Reload it.' }) };
    };
    new Function('window', 'document', 'fetch', source)(
        {
            location: {
                reload: () => {
                    reloaded = true;
                },
            },
        },
        document,
        fetch,
    );
    function drag(id, type, y = 1, target = null) {
        const node = document.querySelector('[data-area-block="' + id + '"]');
        const event = new window.MouseEvent(type, { bubbles: true, cancelable: true, clientY: y });
        (target || node.querySelector('button')).dispatchEvent(event);
        return event;
    }
    return {
        document,
        list,
        drag,
        request: () => request,
        reloaded: () => reloaded,
        order: () => [...list.children].map((row) => row.dataset.areaBlock).join(''),
    };
}
const tick = () => new Promise((resolve) => setImmediate(resolve));
test('dragging a handle persists the new order with its version and CSRF token', async (t) => {
    const ui = setup(t);
    ui.drag('a', 'dragstart');
    ui.drag('c', 'drop');
    await tick();
    assert.equal(ui.order(), 'bca');
    assert.deepEqual(JSON.parse(ui.request().options.body), { version: 3, order: ['b', 'c', 'a'] });
    assert.equal(ui.request().options.headers['X-CSRF-Token'], 'token');
    assert.equal(ui.reloaded(), true);
});
test('a stale save restores the original order and gives a readable error', async (t) => {
    const ui = setup(t, false);
    ui.drag('a', 'dragstart');
    ui.drag('c', 'drop');
    await tick();
    assert.equal(ui.order(), 'abc');
    assert.equal(ui.document.querySelector('[data-area-error]').hidden, false);
    assert.match(ui.document.querySelector('[data-area-error]').textContent, /changed/);
    assert.equal(ui.list.hasAttribute('aria-busy'), false);
});
test('links cannot start a reorder and dropping on the same row sends nothing', async (t) => {
    const ui = setup(t);
    const link = ui.document.querySelector('a');
    assert.equal(ui.drag('a', 'dragstart', 1, link).defaultPrevented, true);
    ui.drag('a', 'dragstart');
    ui.drag('a', 'drop');
    await tick();
    assert.equal(ui.request(), null);
    assert.equal(ui.order(), 'abc');
});
