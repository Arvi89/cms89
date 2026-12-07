import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Window } from 'happy-dom';

const source = readFileSync(new URL('../../packages/cms/public/theme-areas.js', import.meta.url), 'utf8');
function setup(t, response = () => ({ ok: true, redirected: false, json: async () => ({ version: 8 }) })) {
    const window = new Window({ url: 'https://cms.test/admin/appearance/editorial/areas' });
    t.after(() => window.close());
    const { document } = window;
    document.body.innerHTML = `
<section class="sidebar-publishbar"><div class="sidebar-publish-status"><span class="sidebar-state-dot"></span><div><strong>Sidebars are up to date</strong><p>Changes are saved as drafts.</p></div></div></section>
<form class="sidebar-assignment-form"><select name="sidebar_assignments[page]"><option value="theme" selected>Theme layout</option><option value="area">Default blocks</option></select><input type="hidden" name="sidebar_assignments[version]" value="7"><button type="submit">Save assignments</button></form>
<section data-theme-area="mainSidebar"><ol data-theme-area-list data-reorder-url="/reorder" data-version="7" data-csrf="csrf">
<li data-area-block="a"><button data-area-drag draggable="true">Drag A</button><form><input type="hidden" name="action_a[version]" value="7"><button title="Move up" disabled>Up</button><button title="Move down">Down</button></form></li>
<li data-area-block="b"><button data-area-drag draggable="true">Drag B</button><form><input type="hidden" name="action_b[version]" value="7"><button title="Move up">Up</button><button title="Move down" disabled>Down</button></form></li>
</ol><p data-area-error hidden role="alert"></p></section>
`;
    const requests = [];
    new Function('window', 'document', 'fetch', source)(window, document, async (url, options) => {
        requests.push({ url, options, payload: JSON.parse(options.body) });
        return response();
    });
    return {
        window,
        document,
        requests,
        form: document.querySelector('form'),
        select: document.querySelector('select'),
        list: document.querySelector('ol'),
    };
}
function choose(ui, value) {
    ui.select.value = value;
    ui.select.dispatchEvent(new ui.window.Event('change', { bubbles: true }));
}
function unload(ui) {
    const event = new ui.window.Event('beforeunload', { cancelable: true });
    ui.window.dispatchEvent(event);
    return event.defaultPrevented;
}
async function reorder(ui) {
    const first = ui.list.querySelector('[data-area-block="a"]');
    const second = ui.list.querySelector('[data-area-block="b"]');
    first
        .querySelector('[data-area-drag]')
        .dispatchEvent(new ui.window.Event('dragstart', { bubbles: true, cancelable: true }));
    Object.defineProperty(second, 'getBoundingClientRect', { value: () => ({ top: 0, height: 40 }) });
    const drop = new ui.window.Event('drop', { bubbles: true, cancelable: true });
    Object.defineProperty(drop, 'clientY', { value: 50 });
    second.dispatchEvent(drop);
    await new Promise((resolve) => setTimeout(resolve, 0));
}
test('local assignments have truthful status and leaving warns until saved or reverted', (t) => {
    const ui = setup(t);
    assert.equal(unload(ui), false);
    choose(ui, 'area');
    assert.equal(ui.document.querySelector('.sidebar-publish-status strong').textContent, 'Unsaved assignment changes');
    assert.equal(unload(ui), true);
    choose(ui, 'theme');
    assert.equal(unload(ui), false);
    assert.equal(ui.document.querySelector('.sidebar-publish-status strong').textContent, 'Sidebars are up to date');
    choose(ui, 'area');
    ui.form.dispatchEvent(new ui.window.Event('submit', { bubbles: true, cancelable: true }));
    assert.equal(unload(ui), false);
});
test('reordering saves in place and preserves local assignments while updating every action version', async (t) => {
    const ui = setup(t);
    choose(ui, 'area');
    await reorder(ui);
    assert.deepEqual(ui.requests[0].payload, { version: 7, order: ['b', 'a'] });
    assert.equal(ui.select.value, 'area');
    assert.equal(ui.list.dataset.version, '8');
    assert.deepEqual(
        [...ui.document.querySelectorAll('input[type=hidden]')].map((field) => field.value),
        ['8', '8', '8'],
    );
    assert.deepEqual(
        [...ui.list.children].map((row) => row.dataset.areaBlock),
        ['b', 'a'],
    );
    assert.equal(ui.list.firstElementChild.querySelector('[title="Move up"]').disabled, true);
    assert.equal(ui.list.firstElementChild.querySelector('[title="Move down"]').disabled, false);
    assert.equal(ui.list.lastElementChild.querySelector('[title="Move up"]').disabled, false);
    assert.equal(ui.list.lastElementChild.querySelector('[title="Move down"]').disabled, true);
    assert.equal(ui.document.querySelector('[data-area-saved]').textContent, 'Block order saved as a draft.');
    assert.equal(ui.list.hasAttribute('aria-busy'), false);
    assert.equal(unload(ui), true);
    choose(ui, 'theme');
    assert.equal(ui.document.querySelector('.sidebar-publish-status strong').textContent, 'Draft changes ready');
    assert.equal(unload(ui), false);
});
test('a failed reorder restores the list and keeps current assignments available for retry', async (t) => {
    const ui = setup(t, () => ({
        ok: false,
        redirected: false,
        json: async () => ({ message: 'Reload before trying again.' }),
    }));
    choose(ui, 'area');
    await reorder(ui);
    assert.deepEqual(
        [...ui.list.children].map((row) => row.dataset.areaBlock),
        ['a', 'b'],
    );
    assert.equal(ui.select.value, 'area');
    assert.equal(ui.list.dataset.version, '7');
    assert.equal(ui.document.querySelector('[data-area-error]').hidden, false);
    assert.equal(ui.document.querySelector('[data-area-error]').textContent, 'Reload before trying again.');
    assert.equal(ui.list.hasAttribute('aria-busy'), false);
    assert.equal(unload(ui), true);
});
test('an unconfirmed save gives a readable reload instruction rather than a raw response error', async (t) => {
    const ui = setup(t, () => ({ ok: true, redirected: false, json: async () => null }));
    await reorder(ui);
    assert.equal(
        ui.document.querySelector('[data-area-error]').textContent,
        'The saved order could not be confirmed. Reload the page before publishing.',
    );
    assert.equal(ui.list.dataset.version, '7');
});
