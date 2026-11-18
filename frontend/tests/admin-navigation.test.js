import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Window } from 'happy-dom';

const source = readFileSync(new URL('../../public/cms.js', import.meta.url), 'utf8');

function setup(t, enhance = true) {
    const window = new Window({ url: 'https://cms.test/admin', width: 390, height: 844 });
    t.after(() => window.close());
    const { document } = window;
    document.body.innerHTML = [
        '<aside class="sidebar"><a class="brand" href="/admin">CMS89</a>',
        '<button type="button" class="sidebar-toggle js-only" data-sidebar-toggle hidden aria-expanded="false" aria-controls="workspace-navigation extension-navigation workspace-account">Menu</button>',
        '<nav id="workspace-navigation" aria-label="Workspace"><a class="sidebar-link" href="/admin/pages">Pages</a></nav>',
        '<nav id="extension-navigation" aria-label="Extensions"><a class="sidebar-link" href="/admin/plugins">Plugins</a></nav>',
        '<div class="sidebar-bottom" id="workspace-account"><a class="sidebar-link" href="/account">My account</a></div></aside>',
    ].join('');
    if (enhance) {
        new Function('window', 'document', source)(window, document);
        // Initialize Happy DOM's media-query change tracking for the starting viewport.
        window.dispatchEvent(new window.Event('resize'));
    }
    return { window, document, sidebar: document.querySelector('.sidebar'), toggle: document.querySelector('[data-sidebar-toggle]') };
}

test('server navigation remains available when JavaScript is unavailable', t => {
    const ui = setup(t, false);
    assert.equal(ui.toggle.hidden, true);
    assert.equal(ui.sidebar.classList.contains('is-collapsible'), false);
    assert.equal(ui.sidebar.querySelectorAll(':scope > nav').length, 2);
    for (const id of ui.toggle.getAttribute('aria-controls').split(' ')) {
        assert.equal(ui.document.getElementById(id).hidden, false);
    }
});

test('mobile menu opens and closes with accessible expanded state', t => {
    const ui = setup(t);
    assert.equal(ui.sidebar.classList.contains('is-collapsible'), true);
    assert.equal(ui.toggle.hidden, false);
    assert.equal(ui.toggle.getAttribute('aria-expanded'), 'false');
    ui.toggle.click();
    assert.equal(ui.toggle.getAttribute('aria-expanded'), 'true');
    assert.equal(ui.sidebar.classList.contains('is-expanded'), true);
    ui.toggle.click();
    assert.equal(ui.toggle.getAttribute('aria-expanded'), 'false');
    assert.equal(ui.sidebar.classList.contains('is-expanded'), false);
});

test('Escape closes the mobile menu and returns focus to its toggle', t => {
    const ui = setup(t);
    ui.toggle.click();
    const link = ui.document.querySelector('#workspace-navigation a');
    link.focus();
    const escape = new ui.window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true });
    link.dispatchEvent(escape);
    assert.equal(escape.defaultPrevented, true);
    assert.equal(ui.toggle.getAttribute('aria-expanded'), 'false');
    assert.equal(ui.document.activeElement, ui.toggle);
    link.focus();
    link.dispatchEvent(new ui.window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    assert.equal(ui.document.activeElement, link);
});

test('changing between desktop and mobile resets the expanded menu', t => {
    const ui = setup(t);
    ui.toggle.click();
    ui.window.happyDOM.setViewport({ width: 1200, height: 844 });
    assert.equal(ui.toggle.getAttribute('aria-expanded'), 'false');
    assert.equal(ui.sidebar.classList.contains('is-expanded'), false);
});
