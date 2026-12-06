import { after, afterEach, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { compileComponent, createTestDom } from './helpers/svelte.js';

const firstId = 'a'.repeat(32);
const secondId = 'b'.repeat(32);
const draftId = 'c'.repeat(32);
const mounted = new Set();
let window, mountNavigation, compiled, dom;
const settle = () => new Promise((resolve) => setTimeout(resolve, 15));
function configuration(site = {}) {
    return {
        site: { version: 2, homepageId: firstId, items: [], ...site },
        targets: [
            {
                type: 'page',
                id: firstId,
                label: 'Welcome',
                url: '/welcome',
                editUrl: '/admin/editor/pages/' + firstId,
                status: 'published',
            },
            {
                type: 'page',
                id: secondId,
                label: 'Documentation',
                url: '/docs',
                editUrl: '/admin/editor/pages/' + secondId,
                status: 'published',
            },
            {
                type: 'page',
                id: draftId,
                label: 'Private plan',
                url: null,
                editUrl: '/admin/editor/pages/' + draftId,
                status: 'draft',
            },
        ],
        csrf: 'navigation-csrf',
        saveUrl: '/admin/site/navigation',
        createPageUrl: '/admin/editor/new',
        siteUrl: '/',
    };
}
function button(target, label) {
    const value = [...target.querySelectorAll('button')].find((item) => item.textContent.trim() === label);
    assert.ok(value, 'Button exists: ' + label);
    return value;
}
async function input(element, value, event = 'input') {
    assert.ok(element, 'Input exists');
    element.value = value;
    element.dispatchEvent(new window.Event(event, { bubbles: true }));
    await settle();
}
function menuRow(target, label) {
    const row = [...target.querySelectorAll('.navigation-item')].find(
        (item) => item.querySelector('.navigation-item-fields input').value === label,
    );
    assert.ok(row, 'Menu row exists: ' + label);
    return row;
}
async function parent(target, label, parentLabel) {
    const select = menuRow(target, label).querySelector('.navigation-item-fields select');
    const option = [...select.options].find((item) => item.textContent.trim() === parentLabel);
    assert.ok(option, 'Parent choice exists: ' + parentLabel);
    await input(select, option.value, 'change');
}
function create(
    config = configuration(),
    response = async (_url, options) => {
        const payload = JSON.parse(options.body);
        return {
            ok: true,
            status: 200,
            redirected: false,
            json: async () => ({ ...payload, version: payload.version + 1 }),
        };
    },
) {
    const target = window.document.createElement('div');
    window.document.body.append(target);
    const requests = [];
    globalThis.fetch = async (url, options) => {
        requests.push({ url, options, payload: JSON.parse(options.body) });
        return response(url, options);
    };
    const dispose = mountNavigation(target, config);
    const handle = { target, requests, dispose };
    mounted.add(handle);
    return handle;
}

before(async () => {
    compiled = await compileComponent('frontend/cms/SiteNavigation.svelte');
    dom = createTestDom('https://cms.test/admin/site/navigation');
    window = dom.window;
    // Happy DOM does not yet match selected options for :checked as native browsers do.
    const selectQuery = window.HTMLSelectElement.prototype.querySelector;
    window.HTMLSelectElement.prototype.querySelector = function (selector) {
        return selector === ':checked'
            ? Array.from(this.options).find((option) => option.selected) || null
            : selectQuery.call(this, selector);
    };
    const { mountComponent } = await compiled.load();
    mountNavigation = (target, config) => mountComponent(target, { config });
});

afterEach(async () => {
    for (const handle of mounted) {
        await handle.dispose();
        handle.target.remove();
    }
    mounted.clear();
});
after(async () => {
    try {
        await dom?.cleanup();
    } finally {
        await compiled?.cleanup();
    }
});

test('homepage selection uses published pages while destination picker also exposes drafts', async () => {
    const { target, requests } = create();
    await settle();
    const homepage = target.querySelector('.navigation-home-choice select');
    assert.equal(homepage.value, firstId);
    assert.ok([...homepage.options].some((option) => option.value === secondId));
    assert.ok(![...homepage.options].some((option) => option.value === draftId));
    assert.equal(
        target.querySelector('.navigation-home-links a').getAttribute('href'),
        '/admin/editor/pages/' + firstId,
    );
    const destination = target.querySelector('.navigation-add-section select');
    assert.ok([...destination.options].some((option) => option.value === 'page:' + draftId));
    assert.equal(button(target, 'Save navigation').disabled, true);
    assert.equal(requests.length, 0);
    await input(destination, 'page:' + firstId, 'change');
    await input(target.querySelector('input[type=search]'), 'Documentation');
    assert.equal(destination.value, '');
    assert.equal(button(target, 'Add destination').disabled, true);
});

test('a homepage suggestion is preselected and takes effect only after Save navigation', async () => {
    const config = configuration({ homepageId: null });
    config.homepageCandidate = secondId;
    window.history.replaceState({}, '', '/admin/site/navigation?homepageCandidate=' + secondId + '#homepage');
    try {
        const { target, requests } = create(config);
        await settle();
        const homepage = target.querySelector('#homepage select');
        assert.equal(homepage.value, secondId);
        assert.equal(window.document.activeElement, homepage);
        assert.match(
            target.querySelector('#homepage').textContent,
            /Save navigation to make Documentation your homepage/,
        );
        assert.deepEqual(requests, []);
        button(target, 'Save navigation').click();
        await settle();
        assert.deepEqual(
            requests.map((request) => request.payload),
            [{ version: 2, homepageId: secondId, items: [] }],
        );
        assert.equal(button(target, 'Save navigation').disabled, true);
        assert.doesNotMatch(target.querySelector('#homepage').textContent, /Save navigation to make/);
    } finally {
        window.history.replaceState({}, '', '/admin/site/navigation');
    }
});

test('adding, nesting and reordering through mounted controls saves one versioned tree with CSRF', async () => {
    const { target, requests } = create();
    const destination = target.querySelector('.navigation-add-section select');
    for (const id of [firstId, secondId]) {
        await input(destination, 'page:' + id, 'change');
        button(target, 'Add destination').click();
        await settle();
    }
    await input(target.querySelector('input[placeholder="For example, Resources"]'), 'Resources');
    button(target, 'Add heading').click();
    await settle();
    await parent(target, 'Documentation', 'Resources');
    menuRow(target, 'Resources').querySelector('button[aria-label="Move Resources up"]').click();
    await settle();
    await parent(target, 'Welcome', 'Documentation');
    await input(target.querySelector('.navigation-home-choice select'), secondId, 'change');
    assert.equal(target.querySelectorAll('.navigation-item').length, 3);
    button(target, 'Save navigation').click();
    await settle();
    assert.equal(requests.length, 1);
    const request = requests[0];
    assert.equal(request.url, '/admin/site/navigation');
    assert.equal(request.options.method, 'PUT');
    assert.equal(request.options.headers['X-CSRF-Token'], 'navigation-csrf');
    assert.equal(request.payload.version, 2);
    assert.equal(request.payload.homepageId, secondId);
    assert.equal(request.payload.items.length, 1);
    assert.equal(request.payload.items[0].type, 'group');
    assert.equal(request.payload.items[0].label, 'Resources');
    assert.equal(request.payload.items[0].children[0].target, secondId);
    assert.equal(request.payload.items[0].children[0].children[0].target, firstId);
    assert.match(request.payload.items[0].id, /^[a-f0-9]{32}$/);
    assert.equal(button(target, 'Save navigation').disabled, true);
    assert.match(target.querySelector('.notice').textContent, /Saved/);
});

test('a conflict preserves menu edits, blocks blind retry and exposes a downloadable local copy', async () => {
    const id = 'd'.repeat(32);
    const config = configuration({ items: [{ id, type: 'page', target: firstId, label: 'Original', children: [] }] });
    const { target, requests } = create(config, async () => ({
        ok: false,
        status: 409,
        redirected: false,
        json: async () => ({ message: 'Another administrator saved first.' }),
    }));
    await input(menuRow(target, 'Original').querySelector('.navigation-item-fields input'), 'Our changes');
    button(target, 'Save navigation').click();
    await settle();
    assert.equal(requests.length, 1);
    assert.ok(menuRow(target, 'Our changes'));
    assert.match(target.querySelector('[role=alert]').textContent, /Another administrator saved first/);
    assert.equal(button(target, 'Save navigation').disabled, true);
    button(target, 'Save navigation').click();
    await settle();
    assert.equal(requests.length, 1);
    assert.ok(button(target, 'Reload saved navigation'));
    const originalCreate = URL.createObjectURL;
    const originalRevoke = URL.revokeObjectURL;
    const originalClick = window.HTMLAnchorElement.prototype.click;
    let blob, download;
    URL.createObjectURL = (value) => {
        blob = value;
        return 'blob:navigation-local-copy';
    };
    URL.revokeObjectURL = () => {};
    window.HTMLAnchorElement.prototype.click = function () {
        download = this.download;
    };
    try {
        button(target, 'Download your changes').click();
        const local = JSON.parse(await blob.text());
        assert.equal(local.version, 2);
        assert.equal(local.items[0].label, 'Our changes');
        assert.equal(local.items[0].target, firstId);
        assert.equal(download, 'site-navigation.json');
    } finally {
        URL.createObjectURL = originalCreate;
        URL.revokeObjectURL = originalRevoke;
        window.HTMLAnchorElement.prototype.click = originalClick;
    }
});

test('legacy feature menu references remain editable while only the real Blog page is offered as a new destination', async () => {
    const legacyId = 'f'.repeat(32);
    const config = configuration({
        items: [{ id: legacyId, type: 'blog', target: 'index', label: 'Journal', children: [] }],
    });
    config.targets.push({
        type: 'blog',
        id: 'index',
        label: 'Blog',
        url: '/blog',
        editUrl: '/admin/editor/pages/' + firstId,
        status: 'published',
        selectable: false,
    });
    const { target, requests } = create(config);
    await settle();
    const destination = target.querySelector('.navigation-add-section select');
    assert.ok(![...destination.options].some((option) => option.value === 'blog:index'));
    const row = menuRow(target, 'Journal');
    assert.ok(row.querySelector('a[href="/admin/editor/pages/' + firstId + '"]'));
    assert.doesNotMatch(row.textContent, /Destination no longer available/);
    await input(row.querySelector('.navigation-item-fields input'), 'Our journal');
    button(target, 'Save navigation').click();
    await settle();
    assert.equal(requests[0].payload.items[0].type, 'blog');
    assert.equal(requests[0].payload.items[0].target, 'index');
    assert.equal(requests[0].payload.items[0].label, 'Our journal');
});

function removableMenu() {
    return [
        {
            id: 'd'.repeat(32),
            type: 'group',
            target: null,
            label: 'Resources',
            children: [{ id: 'e'.repeat(32), type: 'url', target: '/guides', label: 'Guides', children: [] }],
        },
        { id: 'f'.repeat(32), type: 'url', target: '/contact', label: 'Contact', children: [] },
    ];
}
test('removing a submenu offers keyboard-focused undo and restores its complete tree', async () => {
    const { target } = create(configuration({ items: removableMenu() }));
    target.querySelector('[aria-label="Remove Resources and its submenu"]').click();
    await settle();
    assert.equal(target.querySelectorAll('.navigation-item').length, 1);
    assert.match(target.querySelector('.navigation-notice').textContent, /Removed Resources and its submenu/);
    const undo = button(target, 'Undo removal');
    assert.equal(window.document.activeElement, undo);
    undo.click();
    await settle();
    assert.equal(target.querySelectorAll('.navigation-item').length, 3);
    assert.deepEqual(
        [...target.querySelectorAll('.navigation-item-fields input')].map((input) => input.value),
        ['Resources', 'Guides', 'Contact'],
    );
    assert.equal(window.document.activeElement.value, 'Resources');
    assert.equal(button(target, 'Save navigation').disabled, true);
});
test('later edits dismiss stale removal undo so existing work cannot be overwritten', async () => {
    const { target } = create(configuration({ items: removableMenu() }));
    target.querySelector('[aria-label="Remove Resources and its submenu"]').click();
    await settle();
    await input(target.querySelector('.navigation-item-fields input'), 'Get in touch');
    assert.equal(
        [...target.querySelectorAll('button')].some((button) => button.textContent === 'Undo removal'),
        false,
    );
    assert.equal(target.querySelector('.navigation-item-fields input').value, 'Get in touch');
    assert.equal(target.querySelectorAll('.navigation-item').length, 1);
});
test('saving removed menu items submits the remaining tree and ends local undo', async () => {
    const { target, requests } = create(configuration({ items: removableMenu() }));
    target.querySelector('[aria-label="Remove Resources and its submenu"]').click();
    await settle();
    button(target, 'Save navigation').click();
    await settle();
    assert.equal(requests.length, 1);
    assert.equal(requests[0].payload.version, 2);
    assert.deepEqual(
        requests[0].payload.items.map((item) => item.label),
        ['Contact'],
    );
    assert.equal(
        [...target.querySelectorAll('button')].some((button) => button.textContent === 'Undo removal'),
        false,
    );
    assert.match(target.querySelector('.navigation-notice').textContent, /Saved/);
});

test('a proposed menu entry uses a valid editable label and is staged until navigation is saved', async () => {
    const config = configuration();
    const longTitle = 'Workshop ' + '🔧'.repeat(100);
    config.targets[1].label = longTitle;
    config.menuCandidate = secondId;
    config.menuCandidateEditUrl = '/admin/editor/pages/' + secondId + '?back%5Bstatus%5D=published';
    const { target, requests } = create(config);
    await settle();
    const destination = target.querySelector('#add-to-menu select');
    assert.equal(destination.value, 'page:' + secondId);
    assert.equal(button(target, 'Save navigation').disabled, true);
    button(target, 'Add destination').click();
    await settle();
    assert.equal(requests.length, 0);
    const label = target.querySelector('.navigation-item-fields input').value;
    assert.equal(Array.from(label).length, 100);
    assert.ok(longTitle.startsWith(label));
    assert.equal(destination.value, '');
    button(target, 'Save navigation').click();
    await settle();
    assert.equal(requests[0].payload.items[0].label, label);
    assert.match(target.querySelector('#add-to-menu .navigation-candidate a').textContent, /Find Workshop/);
});

test('an unconfirmed successful response leaves the edited menu and focuses the save error', async () => {
    let attempts = 0;
    const { target, requests } = create(configuration({ items: removableMenu() }), async () => ({
        ok: true,
        status: 200,
        redirected: false,
        json: async () => {
            if (++attempts === 1) throw new SyntaxError('Unexpected HTML');
            return { version: 3, homepageId: null, items: [{ ...removableMenu()[0], children: [null] }] };
        },
    }));
    await settle();
    await input(target.querySelector('.navigation-item-fields input'), 'Reading room');
    for (const attempt of [1, 2]) {
        button(target, 'Save navigation').click();
        await settle();
        assert.equal(requests.length, attempt);
        assert.equal(target.querySelector('.navigation-item-fields input').value, 'Reading room');
        const alert = target.querySelector('.navigation-alert');
        assert.match(alert.textContent, /could not confirm the save/);
        assert.equal(window.document.activeElement, alert);
        assert.equal(button(target, 'Save navigation').disabled, false);
    }
});
