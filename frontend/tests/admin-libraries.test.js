import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Window } from 'happy-dom';

const source = readFileSync(new URL('../../public/cms.js', import.meta.url), 'utf8');
function userDirectory(t, search = '') {
    const window = new Window({ url: 'https://cms.test/admin/users' });
    t.after(() => window.close());
    const { document } = window;
    document.body.innerHTML = `<section data-library data-library-singular="user" data-library-plural="users">
        <div class="js-only" hidden><input type="search" data-library-search value="${search}">
            <button type="button" data-library-filter="all">All users</button>
            <button type="button" data-library-filter="active">Active</button>
            <button type="button" data-library-filter="inactive">Inactive</button>
        </div>
        <div class="table-wrap"><table><tbody>
            <tr data-library-row data-library-status="active" data-library-search-text="alice alice@example.test Alice Administrator"><td>Alice</td></tr>
            <tr data-library-row data-library-status="inactive" data-library-search-text="bob bob@example.test Bob Editor"><td>Bob</td></tr>
        </tbody></table></div>
        <div data-no-results hidden><button data-clear-filters>Clear filters</button></div>
        <span data-result-count role="status"></span>
    </section>`;
    new Function('window', 'document', source)(window, document);
    const rows = Array.from(document.querySelectorAll('[data-library-row]'));
    return { window, document, rows, search: document.querySelector('[data-library-search]') };
}

test('users combine role search and account status with an accessible result count', t => {
    const ui = userDirectory(t);
    assert.equal(ui.document.querySelector('.js-only').hidden, false);
    assert.equal(ui.document.querySelector('[role="status"]').textContent, '2 users');
    ui.search.value = 'EDITOR';
    ui.search.dispatchEvent(new ui.window.Event('input'));
    assert.deepEqual(ui.rows.map(row => row.hidden), [true, false]);
    assert.equal(ui.document.querySelector('[role="status"]').textContent, '1 of 2 users');
    const active = ui.document.querySelector('[data-library-filter="active"]');
    active.click();
    assert.deepEqual(ui.rows.map(row => row.hidden), [true, true]);
    assert.equal(ui.document.querySelector('[data-no-results]').hidden, false);
    assert.equal(ui.document.querySelector('.table-wrap').hidden, true);
    assert.equal(active.getAttribute('aria-pressed'), 'true');
    ui.document.querySelector('[data-clear-filters]').click();
    assert.equal(ui.search.value, '');
    assert.equal(ui.document.activeElement, ui.search);
    assert.deepEqual(ui.rows.map(row => row.hidden), [false, false]);
    assert.equal(ui.document.querySelector('[data-no-results]').hidden, true);
    assert.equal(ui.document.querySelector('.table-wrap').hidden, false);
    assert.equal(ui.document.querySelector('[data-library-filter="all"]').getAttribute('aria-pressed'), 'true');
});

test('a restored search filters the user directory when it opens', t => {
    const ui = userDirectory(t, 'alice@example.test');
    assert.deepEqual(ui.rows.map(row => row.hidden), [false, true]);
});

test('live server searches keep focus and ignore an older response', async t => {
    const window = new Window({url: 'https://cms.test/admin/posts?status=draft&page=2'});
    t.after(() => window.close());
    const {document} = window;
    function markup(label) {
        return '<section data-server-library><nav data-library-status-links></nav>'
            + '<form method="get" action="https://cms.test/admin/posts" data-library-query><input type="hidden" name="status" value="draft"><input name="q" type="search" data-library-search></form>'
            + '<div data-library-results><span data-result-count>' + label + '</span></div></section>';
    }
    document.body.innerHTML = markup('original');
    let scheduled;
    const requests = [];
    const fetch = (url, options) => new Promise(resolve => requests.push({url, options, resolve}));
    const history = { state: null, replaceState(_state, _title, url) { this.url = String(url); } };
    new Function('window', 'document', 'fetch', 'FormData', 'DOMParser', 'history', 'setTimeout', 'clearTimeout', source)(
        window, document, fetch, window.FormData, window.DOMParser, history,
        callback => { scheduled = callback; }, () => {},
    );
    const search = document.querySelector('[data-library-search]');
    search.focus();
    const type = value => {
        search.value = value;
        search.dispatchEvent(new window.Event('input'));
        return scheduled();
    };
    const first = type('old');
    const second = type('new');
    assert.equal(requests[0].options.signal.aborted, true);
    assert.equal(requests[1].options.headers['X-Requested-With'], 'XMLHttpRequest');
    assert.equal(requests[1].url.searchParams.get('status'), 'draft');
    assert.equal(requests[1].url.searchParams.has('page'), false);
    requests[1].resolve({ok: true, text: async () => markup('new matches')});
    await second;
    requests[0].resolve({ok: true, text: async () => markup('old matches')});
    await first;
    assert.equal(document.activeElement, search);
    assert.equal(document.querySelector('[data-result-count]').textContent, 'new matches');
    assert.equal(new URL(history.url).searchParams.get('q'), 'new');
});
