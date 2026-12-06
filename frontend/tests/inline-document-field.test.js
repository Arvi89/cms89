import { after, afterEach, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { compileComponent, createTestDom } from './helpers/svelte.js';
import { insertBlock } from './helpers/editor.js';

const mounted = new Set();
const settle = () => new Promise((resolve) => setTimeout(resolve, 25));
const documentWith = (text) => ({
    version: 1,
    type: 'doc',
    content: [{ type: 'paragraph', content: [{ type: 'text', text }] }],
});
let window, mountField, compiled, dom;
function response(body) {
    return { ok: true, redirected: false, json: async () => body };
}
function create(value = JSON.stringify(documentWith('Existing content')), config = {}) {
    const form = window.document.createElement('form');
    const field = window.document.createElement('input');
    field.type = 'hidden';
    field.name = 'sidebar[document]';
    field.value = value;
    const target = window.document.createElement('div');
    form.append(field, target);
    window.document.body.append(form);
    const dispose = mountField(target, {
        field,
        config: { patternsUrl: '/patterns', patternsAdminUrl: '/admin/patterns', csrf: 'sidebar-csrf', ...config },
    });
    const handle = { form, field, target, dispose };
    mounted.add(handle);
    return handle;
}
function editor(handle) {
    const editor = handle.target.querySelector('.tiptap')?.editor;
    assert.ok(editor, 'A real editor is mounted in the form');
    return editor;
}
function submit(handle) {
    const event = new window.Event('submit', { bubbles: true, cancelable: true });
    handle.form.dispatchEvent(event);
    return event;
}
async function destroy(handle) {
    await handle.dispose();
    mounted.delete(handle);
}
async function patterns(handle, pattern) {
    globalThis.fetch = async (url) =>
        String(url).includes('?')
            ? response({ items: [{ id: 'a'.repeat(32), name: 'Reusable introduction', blocks: 1 }], total: 1 })
            : response({ document: pattern });
    await insertBlock(handle.target, 'Patterns', settle);
    await settle();
    handle.target.querySelector('.pattern-choice').click();
    await settle();
}

before(async () => {
    compiled = await compileComponent('frontend/cms/InlineDocumentField.svelte');
    dom = createTestDom('https://cms.test/admin/themes/evergreen/areas/sidebar');
    window = dom.window;
    const { mountComponent } = await compiled.load();
    mountField = mountComponent;
});
afterEach(async () => {
    for (const handle of [...mounted]) await destroy(handle);
    window.document.body.replaceChildren();
});
after(async () => {
    try {
        await dom?.cleanup();
    } finally {
        await compiled?.cleanup();
    }
});

test('editing keeps the named hidden form field current and submits substantial valid documents', async () => {
    const handle = create();
    const instance = editor(handle);
    let changes = 0;
    handle.form.addEventListener('change', () => changes++);
    assert.equal(instance.getText(), 'Existing content');
    instance.commands.setContent(documentWith('Updated sidebar content'));
    await settle();
    const submitted = JSON.parse(new window.FormData(handle.form).get('sidebar[document]'));
    assert.equal(submitted.version, 1);
    assert.equal(submitted.content[0].content[0].text, 'Updated sidebar content');
    assert.equal(changes, 1);
    assert.equal(submit(handle).defaultPrevented, false);
    instance.commands.setContent(documentWith('x'.repeat(18000)));
    await settle();
    assert.ok(handle.field.value.length > 18000);
    assert.equal(
        JSON.parse(new window.FormData(handle.form).get('sidebar[document]')).content[0].content[0].text.length,
        18000,
    );
    assert.equal(submit(handle).defaultPrevented, false);
    assert.equal(handle.target.querySelector('[role=alert]'), null);
});

test('oversized documents are retained locally and form submission is blocked until corrected', async () => {
    const handle = create();
    const instance = editor(handle);
    instance.commands.setContent(documentWith('x'.repeat(26000)));
    await settle();
    assert.equal(submit(handle).defaultPrevented, true);
    assert.equal(JSON.parse(handle.field.value).content[0].content[0].text.length, 26000);
    assert.match(handle.target.querySelector('[role=alert]').textContent, /below 25 KB/);
    instance.commands.setContent(documentWith('Short and useful'));
    await settle();
    assert.equal(submit(handle).defaultPrevented, false);
    assert.equal(handle.target.querySelector('[role=alert]'), null);
});

test('inserting a library pattern updates the form with an independent copy', async () => {
    const handle = create();
    const pattern = documentWith('Saved pattern text');
    const original = JSON.stringify(pattern);
    await patterns(handle, pattern);
    assert.equal(handle.target.querySelector('dialog'), null);
    assert.match(editor(handle).getText(), /Saved pattern text/);
    assert.match(handle.field.value, /Saved pattern text/);
    editor(handle).commands.setContent(documentWith('My independent changes'));
    await settle();
    assert.equal(JSON.stringify(pattern), original);
    assert.doesNotMatch(handle.field.value, /Saved pattern text/);
    assert.equal(submit(handle).defaultPrevented, false);
});

test('sidebar pattern insertion uses the sidebar limit before changing the document', async () => {
    const handle = create();
    const previous = handle.field.value;
    await patterns(handle, documentWith('x'.repeat(26000)));
    assert.match(handle.target.querySelector('dialog [role=alert]').textContent, /too large or complex/);
    assert.equal(handle.field.value, previous);
    assert.equal(editor(handle).getText(), 'Existing content');
    assert.equal(handle.target.querySelector('dialog').open, true);
});

test('invalid initial JSON and non-document roots stay intact until a deliberate editor change', async () => {
    for (const raw of ['{broken', 'null', '[]', '123', '{"version":1,"type":"doc","content":null}']) {
        const handle = create(raw);
        await settle();
        assert.equal(handle.field.value, raw, 'Mount does not clear invalid submitted data');
        assert.equal(editor(handle).getText(), '');
        assert.match(handle.target.querySelector('[role=alert]').textContent, /could not be read/);
        assert.equal(submit(handle).defaultPrevented, true);
        editor(handle).commands.insertContent('Replacement content');
        await settle();
        assert.equal(JSON.parse(handle.field.value).content[0].content[0].text, 'Replacement content');
        assert.equal(submit(handle).defaultPrevented, false);
        assert.equal(handle.target.querySelector('[role=alert]'), null);
        await destroy(handle);
        handle.form.remove();
    }
});

test('malformed field changes cannot submit and unmount removes the guard and destroys the editor', async () => {
    const handle = create();
    const instance = editor(handle);
    handle.field.value = 'not JSON';
    assert.equal(submit(handle).defaultPrevented, true);
    await settle();
    assert.match(handle.target.querySelector('[role=alert]').textContent, /could not be read/);
    await destroy(handle);
    assert.equal(instance.isDestroyed, true);
    assert.equal(submit(handle).defaultPrevented, false, 'Unmount removes the form listener');
});

test('a media-enabled inline field inserts a reusable PDF and updates the submitted hidden document', async () => {
    const asset = {
        id: 'a'.repeat(64) + '.pdf',
        kind: 'document',
        name: 'Guide.pdf',
        src: '/media/files/' + 'a'.repeat(64) + '.pdf',
        bytes: 4000,
        width: 0,
        height: 0,
        mimeType: 'application/pdf',
        folderId: null,
        usages: [],
    };
    globalThis.fetch = async (url) =>
        response(url === '/folders' ? { folders: [] } : { items: [asset], total: 1, offset: 0, limit: 24 });
    const handle = create(undefined, {
        mediaLibraryUrl: '/media',
        mediaFoldersUrl: '/folders',
        mediaMoveUrl: '/items/{id}',
        mediaUploadUrl: '/uploads',
        mediaVideoUrl: '/videos',
    });
    await insertBlock(handle.target, 'File', settle);
    await settle();
    handle.target.querySelector('button[aria-label="Choose Guide.pdf"]').click();
    await settle();
    [...handle.target.querySelectorAll('button')].find((button) => button.textContent.trim() === 'Insert PDF').click();
    await settle();
    const document = JSON.parse(handle.field.value);
    assert.deepEqual(document.content.find((node) => node.type === 'file').attrs, {
        src: asset.src,
        name: 'Guide.pdf',
        title: 'Guide.pdf',
        size: 4000,
    });
    assert.equal(submit(handle).defaultPrevented, false);
    assert.equal(handle.target.querySelector('.media-library-dialog'), null);
});
