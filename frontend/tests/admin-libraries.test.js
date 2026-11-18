import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Window } from 'happy-dom';

const source = readFileSync(new URL('../../public/cms.js', import.meta.url), 'utf8');
function setup(t, singular = 'page', plural = 'pages', search = '', empty = false) {
    const window = new Window({ url: 'https://cms.test/admin/' + plural });
    t.after(() => window.close());
    const { document } = window;
    document.body.innerHTML = `<section data-library data-library-singular="${singular}" data-library-plural="${plural}">
        <div class="js-only" hidden><input type="search" data-library-search value="${search}">
            <button type="button" data-library-filter="all">All</button>
            <button type="button" data-library-filter="published">Published</button>
            <button type="button" data-library-filter="draft">Drafts</button>
        </div>
        <div class="table-wrap"><table><tbody>${empty ? '' : `
            <tr data-library-row data-library-status="published" data-library-search-text="Welcome home"><td>Welcome</td></tr>
            <tr data-library-row data-library-status="draft" data-library-search-text="About us team"><td>About</td></tr>`}
        </tbody></table></div>
        <div data-no-results hidden><button data-clear-filters>Clear filters</button></div>
        <span data-result-count role="status"></span>
    </section>`;
    new Function('window', 'document', source)(window, document);
    const rows = Array.from(document.querySelectorAll('[data-library-row]'));
    return { window, document, rows, search: document.querySelector('[data-library-search]') };
}

for (const [singular, plural] of [['page', 'pages'], ['post', 'posts'], ['user', 'users']]) {
    test(plural + ' combine search and status with an accessible result count', t => {
        const ui = setup(t, singular, plural);
        assert.equal(ui.document.querySelector('.js-only').hidden, false);
        assert.equal(ui.document.querySelector('[data-result-count]').textContent, '2 ' + plural);
        ui.search.value = 'TEAM';
        ui.search.dispatchEvent(new ui.window.Event('input'));
        assert.deepEqual(ui.rows.map(row => row.hidden), [true, false]);
        assert.equal(ui.document.querySelector('[data-result-count]').textContent, '1 of 2 ' + plural);
        ui.document.querySelector('[data-library-filter="published"]').click();
        assert.deepEqual(ui.rows.map(row => row.hidden), [true, true]);
        assert.equal(ui.document.querySelector('[data-no-results]').hidden, false);
        assert.equal(ui.document.querySelector('.table-wrap').hidden, true);
        assert.equal(ui.document.querySelector('[data-library-filter="published"]').getAttribute('aria-pressed'), 'true');
        ui.document.querySelector('[data-clear-filters]').click();
        assert.equal(ui.search.value, '');
        assert.equal(ui.document.activeElement, ui.search);
        assert.deepEqual(ui.rows.map(row => row.hidden), [false, false]);
        assert.equal(ui.document.querySelector('[data-no-results]').hidden, true);
        assert.equal(ui.document.querySelector('.table-wrap').hidden, false);
        assert.equal(ui.document.querySelector('[data-library-filter="all"]').getAttribute('aria-pressed'), 'true');
    });
}

test('restored search values filter immediately and no-data libraries keep their server empty state', t => {
    const restored = setup(t, 'post', 'posts', 'welcome');
    assert.deepEqual(restored.rows.map(row => row.hidden), [false, true]);
    const empty = setup(t, 'user', 'users', '', true);
    assert.equal(empty.document.querySelector('[data-no-results]').hidden, true);
    assert.equal(empty.document.querySelector('[data-result-count]').textContent, '0 users');
});

test('multiple libraries enhance independently without installing a page editor', t => {
    const ui = setup(t);
    const first = ui.document.querySelector('[data-library]');
    const second = first.cloneNode(true);
    second.dataset.librarySingular = 'post';
    second.dataset.libraryPlural = 'posts';
    first.remove();
    ui.document.body.append(first, second);
    new Function('window', 'document', source)(ui.window, ui.document);
    second.querySelector('[data-library-search]').value = 'absent';
    second.querySelector('[data-library-search]').dispatchEvent(new ui.window.Event('input'));
    assert.equal(second.querySelector('[data-no-results]').hidden, false);
    assert.equal(first.querySelector('[data-no-results]').hidden, true);
});

test('live server searches keep focus and ignore an older response', async t => {
    const window = new Window({url: 'https://cms.test/admin/posts?status=draft&page=2'});
    t.after(() => window.close());
    const {document} = window;
    function markup(label) {
        return '<section data-library data-server-library><nav data-library-status-links></nav>'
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
