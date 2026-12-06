import { after, afterEach, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { compileModule, createTestDom } from './helpers/svelte.js';

const src = (letter) => '/media/images/' + letter.repeat(64) + '.png';
const snapshot = {
    images: [{ src: src('a'), alt: 'A garden', caption: 'First photo' }],
    layout: 'grid',
    columns: 3,
    lightbox: true,
};
const galleryId = '1'.repeat(32);
const gallery = () => ({
    id: galleryId,
    name: 'Summer stories',
    version: 2,
    ...snapshot,
    archived: false,
    usages: [],
    usageCount: 0,
    publishedUsageCount: 0,
});
const config = { galleryLibraryUrl: '/galleries', galleryItemUrl: '/galleries/{id}' };
const settle = () => new Promise((resolve) => setTimeout(resolve, 40));
let compiled, dom, api, window;
const handles = [];
function button(target, label) {
    const value = [...target.querySelectorAll('button')].find(
        (item) => item.getAttribute('aria-label') === label || item.textContent.trim() === label,
    );
    assert.ok(value, 'Button exists: ' + label);
    return value;
}
function client() {
    let current = gallery();
    return {
        galleries: async () => ({ items: [current], total: 1, offset: 0, limit: 24 }),
        gallery: async () => current,
        updateGallery: async (id, data) => (current = { ...current, ...data, version: current.version + 1 }),
        createGallery: async (data) => (current = { ...gallery(), ...data, version: 1 }),
        list: async () => ({ items: [], total: 0, offset: 0 }),
        folders: async () => [],
    };
}
function create(document = { version: 1, type: 'doc', content: [{ type: 'paragraph' }] }, media = client()) {
    const element = window.document.createElement('div'),
        target = window.document.createElement('div');
    window.document.body.append(element, target);
    const editor = api.createEditor({ element, document, resolveGallery: (id, options) => media.gallery(id, options) });
    const handle = { editor, element, target, dispose: null, closes: 0 };
    handles.push(handle);
    return { handle, editor, target, media };
}
function mount(handle, media, props = {}) {
    handle.dispose = api.mountDialog(handle.target, {
        editor: handle.editor,
        media,
        config,
        onclose: () => handle.closes++,
        ...props,
    });
}
before(async () => {
    compiled = await compileModule({
        source: [
            "import {mount,unmount,flushSync} from 'svelte';",
            "import GalleryDialog from '/frontend/cms/GalleryDialog.svelte';",
            "export {createEditor,serializeDocument} from '/frontend/editor/core/create-editor.js';",
            'export function mountDialog(target,props){const view=mount(GalleryDialog,{target,props});flushSync();return()=>unmount(view);}',
        ].join('\n'),
    });
    dom = createTestDom('https://cms.test/admin/editor/pages/' + 'a'.repeat(32));
    window = dom.window;
    api = await compiled.load();
});
afterEach(async () => {
    for (const handle of handles.splice(0)) {
        await handle.dispose?.();
        handle.editor.destroy();
        handle.element.remove();
        handle.target.remove();
    }
});
after(async () => {
    try {
        await dom?.cleanup();
    } finally {
        await compiled?.cleanup();
    }
});

test('the single gallery action inserts a saved linked gallery or an independent copy', async () => {
    for (const linked of [true, false]) {
        const { handle, editor, target, media } = create();
        mount(handle, media, { range: { from: 1, to: 1 } });
        await settle();
        assert.ok(target.querySelector('.gallery-picker-dialog'));
        button(target, 'Choose Summer stories').click();
        await settle();
        button(target, linked ? 'Use gallery' : 'Insert an independent copy').click();
        await settle();
        const node = api.serializeDocument(editor).content[0];
        assert.equal(node.type, 'gallery');
        assert.equal(node.attrs.galleryId, linked ? galleryId : undefined);
        assert.deepEqual(node.attrs.images, snapshot.images);
        assert.equal(handle.closes, 1);
    }
});

test('saving a shared gallery refreshes its view without dirtying or republishing the page', async () => {
    const media = client();
    const { handle, editor, target } = create(
        {
            version: 1,
            type: 'doc',
            content: [{ type: 'gallery', attrs: { ...snapshot, galleryId } }, { type: 'paragraph' }],
        },
        media,
    );
    await settle();
    const before = api.serializeDocument(editor);
    let changes = 0;
    editor.on('update', () => changes++);
    mount(handle, media, { index: 0 });
    await settle();
    const name = target.querySelector('.gallery-name input');
    assert.ok(name);
    name.value = 'Evening stories';
    name.dispatchEvent(new window.Event('input', { bubbles: true }));
    await settle();
    button(target, 'Save gallery').click();
    await settle();
    assert.deepEqual(api.serializeDocument(editor), before);
    assert.equal(changes, 0);
    assert.match(handle.element.querySelector('.editor-gallery-label').textContent, /Evening stories/);
    assert.equal(target.querySelector('.gallery-name input').value, 'Evening stories');
    button(target, 'Done').click();
    await settle();
    assert.equal(handle.closes, 1);
    assert.deepEqual(api.serializeDocument(editor), before);
    assert.equal(changes, 0);
});

test('detaching a linked gallery uses the latest images instead of the stored preview', async () => {
    const fresh = {
        ...gallery(),
        version: 7,
        images: [{ src: src('b'), alt: 'A new beach', caption: 'A later caption' }],
    };
    const media = { ...client(), gallery: async () => fresh };
    const { handle, editor, target } = create(
        {
            version: 1,
            type: 'doc',
            content: [{ type: 'gallery', attrs: { ...snapshot, galleryId } }, { type: 'paragraph' }],
        },
        media,
    );
    mount(handle, media, { index: 0 });
    await settle();
    button(target, 'Insert an independent copy').click();
    await settle();
    const node = api.serializeDocument(editor).content[0];
    assert.equal(node.attrs.galleryId, undefined);
    assert.deepEqual(node.attrs.images, fresh.images);
    assert.equal(handle.closes, 1);
});

test('existing local galleries can become named reusable galleries without reselecting their images', async () => {
    const { handle, editor, target, media } = create({
        version: 1,
        type: 'doc',
        content: [{ type: 'gallery', attrs: snapshot }, { type: 'paragraph' }],
    });
    mount(handle, media, { index: 0 });
    await settle();
    assert.ok(target.querySelector('.gallery-editor-dialog'));
    button(target, 'Save as reusable gallery').click();
    await settle();
    const name = target.querySelector('.gallery-name input');
    assert.ok(name);
    assert.equal(target.querySelectorAll('.gallery-image-order > li').length, 1);
    name.value = 'A reusable garden';
    name.dispatchEvent(new window.Event('input', { bubbles: true }));
    await settle();
    button(target, 'Create gallery').click();
    await settle();
    button(target, 'Use this gallery').click();
    await settle();
    assert.equal(api.serializeDocument(editor).content[0].attrs.galleryId, galleryId);
    assert.deepEqual(api.serializeDocument(editor).content[0].attrs.images, snapshot.images);
});
