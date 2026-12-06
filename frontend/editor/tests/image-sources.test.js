import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Editor } from '@tiptap/core';
import { contentExtensions } from '../core/extensions.js';
import { safeImageSource } from '../core/image-sources.js';
import { imagePresentation } from '../core/image-adjustments.js';

function imageExtension(t, policy) {
    const editor = new Editor({
        element: null,
        content: { type: 'doc', content: [{ type: 'paragraph' }] },
        extensions: contentExtensions(policy ? { isImageSource: policy } : {}),
    });
    t.after(() => editor.destroy());
    return {
        schema: editor.schema,
        extension: editor.extensionManager.extensions.find((extension) => extension.name === 'image'),
    };
}

function figure(source) {
    return {
        dataset: { size: 'full' },
        querySelector: (selector) =>
            selector === 'img' ? { getAttribute: (attribute) => (attribute === 'src' ? source : '') } : null,
    };
}

test('standalone images accept HTTP, HTTPS and root-relative assets with a safe default policy', (t) => {
    const { extension } = imageExtension(t);
    const parse = extension.config.parseHTML.call({ options: extension.options })[0].getAttrs;
    for (const source of [
        '/images/hero.webp',
        'https://images.example.test/hero.jpg',
        'http://localhost:8080/picture.png',
    ]) {
        assert.equal(safeImageSource(source), true, source);
        assert.equal(parse(figure(source)).src, source);
        assert.equal(imagePresentation({ src: source }).imageAttrs.src, source);
    }
});

test('the default image policy rejects executable, embedded, ambiguous and malformed sources', (t) => {
    const { extension } = imageExtension(t);
    const parse = extension.config.parseHTML.call({ options: extension.options })[0].getAttrs;
    for (const source of [
        '',
        null,
        42,
        {},
        'javascript:alert(1)',
        'data:image/svg+xml,<svg/>',
        'blob:https://example.test/1',
        '//other.example.test/picture.png',
        '/\\other.example.test/picture.png',
        ' https://example.test/picture.png',
        'https://example.test/a b.png',
        'https://',
        'https://name:secret@example.test/picture.png',
        'https://example.test/\nfile.png',
        'file:///home/picture.png',
        'https://example.test/' + 'a'.repeat(2000),
    ]) {
        assert.equal(safeImageSource(source), false, String(source));
        assert.equal(parse(figure(source)), false, String(source));
        assert.equal(imagePresentation({ src: source }).imageAttrs.src, null, String(source));
    }
});

test('an application can restrict image sources consistently during parsing, serialization and presentation', (t) => {
    const allowed = '/media/images/' + 'a'.repeat(64) + '.png';
    const policy = (source) =>
        typeof source === 'string' && /^\/media\/images\/[a-f0-9]{64}\.(?:jpg|png|webp)$/.test(source);
    const { extension, schema } = imageExtension(t, policy);
    const context = { options: extension.options };
    const parse = extension.config.parseHTML.call(context)[0].getAttrs;
    for (const [source, valid] of [
        [allowed, true],
        ['/images/hero.webp', false],
        ['https://images.example.test/hero.jpg', false],
    ]) {
        assert.equal(!!parse(figure(source)), valid);
        const node = schema.nodes.image.create({ src: source });
        const serialized = extension.config.renderHTML.call(context, { node });
        assert.equal(serialized[2][2][1].src, valid ? source : null);
        assert.equal(imagePresentation(node.attrs, policy).imageAttrs.src, valid ? source : null);
    }
});
