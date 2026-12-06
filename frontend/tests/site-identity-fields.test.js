import { after, afterEach, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { compileComponent, createTestDom } from './helpers/svelte.js';

const mounted = new Set();
const settle = () => new Promise((resolve) => setTimeout(resolve, 25));
let window, imageBundle, linksBundle, mountImage, mountLinks, dom;
function response(body) {
    return { ok: true, redirected: false, json: async () => body };
}
function create(kind, value, config = {}) {
    const form = window.document.createElement('form');
    const field = window.document.createElement('input');
    field.type = 'hidden';
    field.name = 'site_identity[' + kind + ']';
    field.value = JSON.stringify(value);
    const target = window.document.createElement('div');
    form.append(field, target);
    window.document.body.append(form);
    const props = kind === 'socialLinks' ? { field } : { field, config, label: 'Site logo' };
    const dispose = (kind === 'socialLinks' ? mountLinks : mountImage)(target, props);
    const handle = { form, field, target, dispose };
    mounted.add(handle);
    return handle;
}
function input(field, value) {
    field.value = value;
    field.dispatchEvent(new window.Event('input', { bubbles: true }));
}
before(async () => {
    imageBundle = await compileComponent('frontend/cms/SiteImageField.svelte');
    linksBundle = await compileComponent('frontend/cms/SiteLinksField.svelte');
    dom = createTestDom('https://cms.test/admin/site/settings');
    window = dom.window;
    mountImage = (await imageBundle.load()).mountComponent;
    mountLinks = (await linksBundle.load()).mountComponent;
});
afterEach(async () => {
    for (const handle of mounted) {
        await handle.dispose();
        handle.form.remove();
    }
    mounted.clear();
    await settle();
});
after(async () => {
    try {
        await dom?.cleanup();
    } finally {
        await imageBundle?.cleanup();
        await linksBundle?.cleanup();
    }
});

test('site logo selection reuses the image-only media library and submits only portable identity data', async () => {
    const asset = {
        id: 'a'.repeat(64) + '.png',
        kind: 'image',
        name: 'Brand.png',
        src: '/media/images/' + 'a'.repeat(64) + '.png',
        mimeType: 'image/png',
        width: 800,
        height: 400,
        bytes: 2000,
        folderId: null,
        usages: [],
    };
    const calls = [];
    globalThis.fetch = async (url) => {
        calls.push(String(url));
        return response(
            String(url) === '/folders' ? { folders: [] } : { items: [asset], total: 1, offset: 0, limit: 24 },
        );
    };
    const handle = create('logo', null, {
        mediaLibraryUrl: '/media',
        mediaFoldersUrl: '/folders',
        mediaMoveUrl: '/items/{id}',
        csrf: 'token',
    });
    handle.target.querySelector('button').click();
    await settle();
    assert.ok(calls.some((url) => url.includes('kind=image')));
    assert.equal(handle.target.querySelector('button[role=tab][data-media-tab=video]'), null);
    handle.target.querySelector('button[aria-label="Choose Brand.png"]').click();
    await settle();
    const apply = [...handle.target.querySelectorAll('button')].find((button) => button.textContent === 'Use image');
    assert.ok(apply, 'Identity pickers use a neutral action label');
    apply.click();
    await settle();
    assert.equal(handle.target.querySelector('dialog'), null);
    assert.deepEqual(JSON.parse(handle.field.value), { src: asset.src, alt: '' });
    const alt = handle.target.querySelector('input[type=text]');
    input(alt, 'Our journal');
    await settle();
    assert.deepEqual(JSON.parse(handle.field.value), { src: asset.src, alt: 'Our journal' });
    assert.equal(handle.target.querySelector('img').alt, 'Our journal');
    [...handle.target.querySelectorAll('button')].find((button) => button.textContent === 'Remove').click();
    await settle();
    assert.equal(JSON.parse(handle.field.value), null);
});

test('cancelling image selection keeps the current hidden value and the saved logo', async () => {
    globalThis.fetch = async (url) =>
        response(String(url) === '/folders' ? { folders: [] } : { items: [], total: 0, offset: 0, limit: 24 });
    const original = { src: '/media/images/' + 'b'.repeat(64) + '.png', alt: 'Existing logo' };
    const handle = create('logo', original, {
        mediaLibraryUrl: '/media',
        mediaFoldersUrl: '/folders',
        mediaMoveUrl: '/items/{id}',
        csrf: 'token',
    });
    handle.target.querySelector('button').click();
    await settle();
    handle.target.querySelector('button[aria-label="Close media dialog"]').click();
    await settle();
    assert.deepEqual(JSON.parse(handle.field.value), original);
    assert.equal(handle.target.querySelector('img').getAttribute('src'), original.src);
});

test('social links serialize the final typed character, preserve order and remove explicitly', async () => {
    const handle = create('socialLinks', []);
    handle.target.querySelector('button').click();
    await settle();
    let inputs = handle.target.querySelectorAll('input');
    input(inputs[0], 'Community');
    input(inputs[1], 'https://example.test/community');
    await settle();
    assert.deepEqual(JSON.parse(handle.field.value), [{ label: 'Community', url: 'https://example.test/community' }]);
    [...handle.target.querySelectorAll('button')].find((button) => button.textContent === 'Add link').click();
    await settle();
    inputs = handle.target.querySelectorAll('input');
    input(inputs[2], 'Video');
    input(inputs[3], 'https://example.test/video');
    await settle();
    handle.target.querySelector('button[aria-label="Move Video up"]').click();
    await settle();
    assert.deepEqual(
        JSON.parse(handle.field.value).map((link) => link.label),
        ['Video', 'Community'],
    );
    [...handle.target.querySelectorAll('button')].find((button) => button.textContent === 'Remove').click();
    await settle();
    assert.deepEqual(JSON.parse(handle.field.value), [{ label: 'Community', url: 'https://example.test/community' }]);
});

test('eight social links remain editable and cannot accidentally add a ninth', async () => {
    const links = Array.from({ length: 8 }, (_, index) => ({
        label: 'Profile ' + index,
        url: 'https://example.test/' + index,
    }));
    const handle = create('socialLinks', links);
    const add = [...handle.target.querySelectorAll('button')].find((button) => button.textContent === 'Add link');
    assert.equal(add.disabled, true);
    input(handle.target.querySelector('input'), 'Updated profile');
    await settle();
    assert.equal(JSON.parse(handle.field.value).length, 8);
    assert.equal(JSON.parse(handle.field.value)[0].label, 'Updated profile');
});
