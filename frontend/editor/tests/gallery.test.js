import { afterEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { createEditor, serializeDocument } from '../core/create-editor.js';
import { normalizeGallery, insertGallery, updateGallery, refreshGalleryPreviews } from '../core/gallery.js';
import { undoDepth, history } from '@tiptap/pm/history';
import { Window } from 'happy-dom';

const window = new Window();
Object.assign(globalThis, {
    window,
    document: window.document,
    HTMLElement: window.HTMLElement,
    Element: window.Element,
    Node: window.Node,
    getComputedStyle: window.getComputedStyle.bind(window),
});
// Node 21+ defines navigator as a getter-only global, which Object.assign cannot overwrite.
Object.defineProperty(globalThis, 'navigator', { configurable: true, writable: true, value: window.navigator });
const editors = [];
const source = (letter) => '/media/images/' + letter.repeat(64) + '.png';
const attrs = (extra = {}) => ({
    images: [
        { src: source('a'), alt: 'A garden', caption: 'First picture' },
        { src: source('b'), alt: 'A beach', caption: '' },
    ],
    layout: 'grid',
    columns: 3,
    lightbox: true,
    ...extra,
});
function editor(document = { version: 1, type: 'doc', content: [{ type: 'paragraph' }] }) {
    const value = createEditor({ element: null, document });
    value.registerPlugin(history());
    editors.push(value);
    return value;
}
afterEach(() => {
    for (const value of editors.splice(0)) value.destroy();
});

test('gallery normalization is bounded and honors the host image policy', () => {
    assert.deepEqual(normalizeGallery(attrs()), attrs());
    assert.equal(normalizeGallery(attrs({ images: [] })), null);
    assert.equal(normalizeGallery(attrs({ images: Array(21).fill(attrs().images[0]) })), null);
    assert.equal(normalizeGallery(attrs({ layout: 'autoplay' })), null);
    assert.equal(normalizeGallery(attrs({ columns: 5 })), null);
    assert.equal(normalizeGallery(attrs({ lightbox: 'yes' })), null);
    assert.equal(
        normalizeGallery(attrs(), () => false),
        null,
    );
});
test('gallery insertion, reordering and layout changes are distinct undoable document edits', () => {
    const value = editor();
    assert.equal(value.commands.command(insertGallery(attrs(), { from: 1, to: 1 })), true);
    assert.equal(value.state.doc.firstChild.type.name, 'gallery');
    assert.equal(value.state.doc.lastChild.type.name, 'paragraph');
    const changed = attrs({ images: [...attrs().images].reverse(), layout: 'slideshow' });
    assert.equal(value.commands.command(updateGallery(0, changed)), true);
    assert.equal(value.state.doc.firstChild.attrs.images[0].src, source('b'));
    value.commands.undo();
    assert.deepEqual(value.state.doc.firstChild.attrs.images, attrs().images);
    value.commands.undo();
    assert.equal(value.state.doc.firstChild.type.name, 'paragraph');
});
test('host rejection leaves content and undo history unchanged even in a Tiptap chain', () => {
    const value = editor(),
        before = serializeDocument(value),
        depth = undoDepth(value.state);
    assert.equal(
        value
            .chain()
            .command(insertGallery(attrs(), { from: 1, to: 1 }, () => false))
            .run(),
        false,
    );
    assert.deepEqual(serializeDocument(value), before);
    assert.equal(undoDepth(value.state), depth);
    value.commands.command(insertGallery(attrs(), { from: 1, to: 1 }));
    const saved = serializeDocument(value),
        savedDepth = undoDepth(value.state);
    assert.equal(
        value
            .chain()
            .command(updateGallery(0, { layout: 'slideshow' }, () => false))
            .run(),
        false,
    );
    assert.deepEqual(serializeDocument(value), saved);
    assert.equal(undoDepth(value.state), savedDepth);
});
test('generated clipboard galleries round-trip without lightbox links and reject untrusted image sources', () => {
    const value = editor({
        version: 1,
        type: 'doc',
        content: [{ type: 'gallery', attrs: attrs({ lightbox: false }) }],
    });
    const html = value.getHTML();
    assert.match(html, /data-gallery-source/);
    const copy = editor();
    copy.commands.setContent(html);
    assert.deepEqual(JSON.parse(JSON.stringify(copy.state.doc.firstChild.attrs)), attrs({ lightbox: false }));
    copy.commands.setContent(
        '<figure class="content-gallery"><div class="gallery-items"><figure class="gallery-item"><img src="javascript:alert(1)" alt=""></figure></div></figure>',
    );
    assert.ok(!copy.state.doc.content.toJSON().some((node) => node.type === 'gallery'));
});

test('shared gallery identities round-trip while local gallery shapes stay unchanged', () => {
    const id = 'a'.repeat(32);
    assert.deepEqual(normalizeGallery(attrs({ galleryId: id })), attrs({ galleryId: id }));
    assert.deepEqual(normalizeGallery(attrs({ galleryId: null })), attrs());
    for (const galleryId of ['', 12, '../gallery', 'z'.repeat(32)])
        assert.equal(normalizeGallery(attrs({ galleryId })), null);
    const value = editor({ version: 1, type: 'doc', content: [{ type: 'gallery', attrs: attrs({ galleryId: id }) }] });
    assert.match(value.getHTML(), /data-gallery-id="a{32}"/);
    const copy = editor();
    copy.commands.setContent(value.getHTML());
    assert.equal(copy.state.doc.firstChild.attrs.galleryId, id);
});

const settle = () => new Promise((resolve) => setTimeout(resolve, 0));
function liveEditor(
    t,
    resolveGallery,
    document = {
        version: 1,
        type: 'doc',
        content: [{ type: 'gallery', attrs: attrs({ galleryId: 'a'.repeat(32) }) }, { type: 'paragraph' }],
    },
) {
    const element = window.document.createElement('div');
    window.document.body.append(element);
    const value = createEditor({
        element,
        document,
        resolveGallery,
        isImageSource: (src) => /^\/media\/images\/[a-f0-9]{64}\.(png|jpg|webp)$/.test(src),
    });
    editors.push(value);
    t.after(() => element.remove());
    return { value, element };
}
test('the live shared preview refreshes without changing the document or undo history', async (t) => {
    const calls = [];
    let finish;
    const { value, element } = liveEditor(t, (id, options) => {
        calls.push({ id, options });
        return new Promise((resolve) => {
            finish = resolve;
        });
    });
    const before = serializeDocument(value);
    let changes = 0;
    value.on('update', () => changes++);
    await settle();
    assert.equal(calls.length, 1);
    finish({
        ...attrs({ images: [{ src: source('c'), alt: 'New image', caption: '' }], layout: 'slideshow' }),
        name: 'A shared collection',
    });
    await settle();
    assert.equal(element.querySelector('.editor-gallery img').getAttribute('src'), source('c'));
    assert.match(element.querySelector('.editor-gallery-label').textContent, /A shared collection · Shared gallery/);
    assert.deepEqual(serializeDocument(value), before);
    assert.equal(changes, 0);
    value.commands.setTextSelection(2);
    await settle();
    assert.equal(calls.length, 1, 'selection transactions do not refetch a gallery');
    assert.equal(refreshGalleryPreviews(value, 'b'.repeat(32)), 0);
    assert.equal(refreshGalleryPreviews(value, 'a'.repeat(32)), 1);
    await settle();
    assert.equal(calls.length, 2);
    finish({
        ...attrs({ images: [{ src: source('d'), alt: 'Changed globally', caption: '' }] }),
        name: 'Updated shared collection',
    });
    await settle();
    assert.equal(element.querySelector('.editor-gallery img').getAttribute('src'), source('d'));
    assert.deepEqual(serializeDocument(value), before);
    assert.equal(changes, 0);
    value.destroy();
    assert.equal(refreshGalleryPreviews(value, 'a'.repeat(32)), 0);
});
test('a later shared identity wins over stale reads and destroy cancels pending reads', async (t) => {
    const requests = [];
    const { value, element } = liveEditor(
        t,
        (id, options) => new Promise((resolve) => requests.push({ id, options, resolve })),
    );
    await settle();
    value.commands.command(updateGallery(0, { galleryId: 'b'.repeat(32) }));
    await settle();
    assert.equal(requests.length, 2);
    assert.equal(requests[0].options.signal.aborted, true);
    requests[1].resolve({
        ...attrs({ images: [{ src: source('d'), alt: 'Current', caption: '' }] }),
        name: 'Current gallery',
    });
    await settle();
    requests[0].resolve({
        ...attrs({ images: [{ src: source('c'), alt: 'Stale', caption: '' }] }),
        name: 'Old gallery',
    });
    await settle();
    assert.equal(element.querySelector('.editor-gallery img').getAttribute('src'), source('d'));
    assert.equal(value.state.doc.firstChild.attrs.galleryId, 'b'.repeat(32));

    const pending = [];
    const another = liveEditor(t, (id, options) => new Promise((resolve) => pending.push({ id, options, resolve })));
    await settle();
    const gallery = another.element.querySelector('.editor-gallery');
    another.value.destroy();
    assert.equal(pending[0].options.signal.aborted, true);
    pending[0].resolve({ ...attrs({ images: [{ src: source('e'), alt: 'Too late', caption: '' }] }) });
    await settle();
    assert.equal(gallery.querySelector('img').getAttribute('src'), source('a'));
});
test('failed or unsafe shared reads retain the saved preview and never inject remote images', async (t) => {
    for (const resolveGallery of [
        () => Promise.reject(new Error('Offline')),
        () => Promise.resolve({ ...attrs(), images: [{ src: 'https://unsafe.test/image.png' }] }),
    ]) {
        const { value, element } = liveEditor(t, resolveGallery);
        const before = serializeDocument(value);
        await settle();
        assert.equal(element.querySelector('.editor-gallery img').getAttribute('src'), source('a'));
        assert.match(element.querySelector('.editor-gallery-label').textContent, /Saved preview/);
        assert.deepEqual(serializeDocument(value), before);
    }
});
