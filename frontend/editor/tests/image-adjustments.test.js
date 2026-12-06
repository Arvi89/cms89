import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Editor } from '@tiptap/core';
import { history, undoDepth } from '@tiptap/pm/history';
import { contentExtensions } from '../core/extensions.js';
import {
    imageAdjustment,
    normalizeImageAdjustments,
    imagePresentation,
    imageResizeWidth,
} from '../core/image-adjustments.js';

const src = '/media/images/' + 'a'.repeat(64) + '.png';
const p = (text) => ({ type: 'paragraph', content: [{ type: 'text', text }] });
const image = (attrs = {}) => ({
    type: 'image',
    attrs: {
        src,
        alt: 'Green hills',
        caption: 'A quiet landscape',
        size: 'medium',
        naturalWidth: 640,
        naturalHeight: 480,
        ...attrs,
    },
});
function session(t, nodes) {
    const editor = new Editor({
        element: null,
        extensions: contentExtensions(),
        content: { type: 'doc', content: nodes },
    });
    editor.registerPlugin(history());
    t.after(() => editor.destroy());
    return editor;
}
function run(editor, pos, action, payload = {}) {
    return editor.commands.command(imageAdjustment(pos, action, payload));
}

test('resizing changes one placement of a reused image and one undo restores it', (t) => {
    const editor = session(t, [image(), p('Between images'), image({ alt: 'Different context', size: 'small' })]);
    const original = editor.getJSON();
    assert.equal(run(editor, 0, 'resize', { width: 62 }), true);
    assert.equal(editor.state.doc.firstChild.attrs.width, 62);
    assert.equal(editor.state.doc.firstChild.attrs.src, src);
    assert.equal(editor.state.doc.firstChild.attrs.caption, 'A quiet landscape');
    assert.equal(editor.state.doc.firstChild.attrs.alt, 'Green hills');
    assert.deepEqual(editor.state.doc.child(2).toJSON(), original.content[2]);
    assert.equal(undoDepth(editor.state), 1);
    assert.equal(editor.commands.undo(), true);
    assert.deepEqual(editor.getJSON(), original);
});

test('quarter turns wrap through a full rotation without modifying the library reference', (t) => {
    const editor = session(t, [image(), p('After')]);
    for (const angle of [90, 180, 270, 0]) {
        assert.equal(run(editor, 0, 'rotateRight'), true);
        assert.equal(editor.state.doc.firstChild.attrs.rotation, angle);
        assert.equal(editor.state.doc.firstChild.attrs.src, src);
        assert.equal(editor.state.doc.firstChild.attrs.naturalWidth, 640);
        assert.equal(editor.state.doc.firstChild.attrs.naturalHeight, 480);
        assert.equal(editor.state.doc.firstChild.attrs.caption, 'A quiet landscape');
    }
    assert.equal(editor.commands.undo(), true);
    assert.equal(editor.state.doc.firstChild.attrs.rotation, 270);
    assert.equal(run(editor, 0, 'rotateLeft'), true);
    assert.equal(editor.state.doc.firstChild.attrs.rotation, 180);
});

test('flips and alignment are independent adjustments with separate undo steps', (t) => {
    const editor = session(t, [image({ rotation: 90 }), p('After')]);
    assert.equal(run(editor, 0, 'flipX'), true);
    assert.equal(editor.state.doc.firstChild.attrs.flipX, true);
    assert.equal(editor.state.doc.firstChild.attrs.flipY, false);
    assert.equal(editor.state.doc.firstChild.attrs.rotation, 90);
    assert.equal(run(editor, 0, 'flipY'), true);
    assert.equal(editor.state.doc.firstChild.attrs.flipY, true);
    assert.equal(run(editor, 0, 'align', { imageAlign: 'right' }), true);
    assert.equal(editor.state.doc.firstChild.attrs.imageAlign, 'right');
    assert.equal(editor.commands.undo(), true);
    assert.equal(editor.state.doc.firstChild.attrs.imageAlign, 'center');
    assert.equal(editor.state.doc.firstChild.attrs.flipX, true);
    assert.equal(editor.state.doc.firstChild.attrs.flipY, true);
    assert.equal(editor.commands.undo(), true);
    assert.equal(editor.state.doc.firstChild.attrs.flipY, false);
});

test('reset restores layout and orientation while preserving content and intrinsic dimensions', (t) => {
    const editor = session(t, [
        image({ width: 42, rotation: 270, flipX: true, flipY: true, imageAlign: 'left' }),
        p('After'),
    ]);
    const original = editor.getJSON();
    assert.equal(run(editor, 0, 'reset'), true);
    const attrs = editor.state.doc.firstChild.attrs;
    assert.equal(attrs.width, null);
    assert.equal(attrs.size, 'full');
    assert.equal(attrs.rotation, 0);
    assert.equal(attrs.flipX, false);
    assert.equal(attrs.flipY, false);
    assert.equal(attrs.imageAlign, 'center');
    assert.equal(attrs.naturalWidth, 640);
    assert.equal(attrs.naturalHeight, 480);
    assert.equal(attrs.src, src);
    assert.equal(attrs.alt, 'Green hills');
    assert.equal(attrs.caption, 'A quiet landscape');
    assert.equal(editor.commands.undo(), true);
    assert.deepEqual(editor.getJSON(), original);
});

test('legacy images record loaded dimensions only when a quarter turn commits', (t) => {
    const editor = session(t, [image({ naturalWidth: null, naturalHeight: null }), p('After')]);
    const original = editor.getJSON();
    assert.equal(run(editor, 0, 'rotateRight'), false);
    assert.deepEqual(editor.getJSON(), original);
    assert.equal(undoDepth(editor.state), 0);
    assert.equal(run(editor, 0, 'rotateRight', { naturalWidth: 1200, naturalHeight: 800 }), true);
    assert.equal(editor.state.doc.firstChild.attrs.rotation, 90);
    assert.equal(editor.state.doc.firstChild.attrs.naturalWidth, 1200);
    assert.equal(editor.state.doc.firstChild.attrs.naturalHeight, 800);
    assert.equal(editor.commands.undo(), true);
    assert.deepEqual(editor.getJSON(), original);
});

test('invalid dimensions, actions, widths, alignments and targets never change image content or history', (t) => {
    const editor = session(t, [image({ naturalWidth: null, naturalHeight: null }), p('After')]);
    const original = editor.getJSON();
    for (const [pos, action, payload] of [
        [0, 'resize', { width: 9 }],
        [0, 'resize', { width: 101 }],
        [0, 'resize', { width: 50.5 }],
        [0, 'resize', { width: '50' }],
        [0, 'resize', { width: NaN }],
        [0, 'align', { imageAlign: 'justify' }],
        [0, 'align', { imageAlign: 'left; position:fixed' }],
        [0, 'rotateRight', { naturalWidth: 20000000, naturalHeight: 2 }],
        [0, 'rotateRight', { naturalWidth: 0, naturalHeight: 480 }],
        [0, 'rotateRight', { naturalWidth: 640, naturalHeight: null }],
        [0, 'rotateRight', { naturalWidth: 640.5, naturalHeight: 480 }],
        [0, 'unknown', {}],
        [1, 'flipX', {}],
        [-1, 'flipY', {}],
        [1000000, 'resize', { width: 50 }],
    ]) {
        assert.equal(run(editor, pos, action, payload), false, JSON.stringify({ pos, action, payload }));
        assert.deepEqual(editor.getJSON(), original);
        assert.equal(undoDepth(editor.state), 0);
    }
});

test('image resize geometry respects the visible handle and alignment and clamps to responsive limits', () => {
    assert.equal(imageResizeWidth(50, 100, 1000, 'right', 'center'), 70);
    assert.equal(imageResizeWidth(50, 100, 1000, 'right', 'left'), 60);
    assert.equal(imageResizeWidth(50, -100, 1000, 'left', 'right'), 60);
    assert.equal(imageResizeWidth(50, 100, 1000, 'left', 'center'), 30);
    assert.equal(imageResizeWidth(50, -1000, 1000, 'right', 'center'), 10);
    assert.equal(imageResizeWidth(50, 1000, 1000, 'right', 'center'), 100);
    assert.equal(imageResizeWidth(50, 0, 400, 'right', 'center'), 50);
});

test('presentation carries only bounded placement values and leaves caption and source untransformed', () => {
    const attrs = { ...image().attrs, width: 55, rotation: 90, flipX: true, flipY: false, imageAlign: 'left' };
    const view = imagePresentation(attrs);
    assert.equal(String(view.figureAttrs['data-rotation']), '90');
    assert.equal(view.figureAttrs['data-image-align'], 'left');
    assert.equal(view.figureAttrs['data-flip-x'], 'true');
    assert.match(view.figureAttrs.style, /--image-width:\s*55%/);
    assert.match(view.frameAttrs.class, /has-dimensions/);
    assert.match(view.frameAttrs.style, /--image-aspect:\s*640\s*\/\s*480/);
    assert.match(view.frameAttrs.style, /--image-ratio:\s*1\.333/);
    assert.equal(view.imageAttrs.src, src);
    assert.equal(view.imageAttrs.alt, 'Green hills');
    assert.equal(view.imageAttrs.style, undefined);
    assert.equal(attrs.caption, 'A quiet landscape');
    const defaults = normalizeImageAdjustments({});
    assert.equal(defaults.width, null);
    assert.equal(defaults.rotation, 0);
    assert.equal(defaults.flipX, false);
    assert.equal(defaults.flipY, false);
    assert.equal(defaults.imageAlign, 'center');
    assert.equal(defaults.naturalWidth, null);
    assert.equal(defaults.naturalHeight, null);
});

test('malformed pasted quarter turns cannot reach presentation without valid intrinsic dimensions', () => {
    for (const rotation of [90, 270]) {
        for (const dimensions of [
            { naturalWidth: null, naturalHeight: null },
            { naturalWidth: 640, naturalHeight: null },
            { naturalWidth: 20000000, naturalHeight: 2 },
        ]) {
            const attrs = { ...image().attrs, ...dimensions, rotation };
            const normalized = normalizeImageAdjustments(attrs);
            assert.equal(normalized.rotation, 0);
            const presentation = imagePresentation(attrs);
            assert.equal(presentation.figureAttrs['data-rotation'], undefined);
            assert.equal(presentation.frameAttrs.class, 'image-frame');
        }
    }
});

test('captions edit only their placement, retain geometry, and have one undo step', (t) => {
    const editor = session(t, [
        image({ width: 48, imageAlign: 'right', rotation: 90, flipX: true }),
        p('Between'),
        image(),
    ]);
    const original = editor.getJSON();
    const caption = 'A clearer caption\\nWith context <b>as text</b>';
    assert.equal(run(editor, 0, 'caption', { caption }), true);
    const attrs = editor.state.doc.firstChild.attrs;
    assert.equal(attrs.caption, caption);
    assert.equal(attrs.width, 48);
    assert.equal(attrs.imageAlign, 'right');
    assert.equal(attrs.rotation, 90);
    assert.equal(attrs.flipX, true);
    assert.deepEqual(editor.state.doc.child(2).toJSON(), original.content[2]);
    assert.equal(undoDepth(editor.state), 1);
    assert.equal(editor.commands.undo(), true);
    assert.deepEqual(editor.getJSON(), original);
    assert.equal(run(editor, 0, 'caption', { caption: '' }), true);
    assert.equal(editor.state.doc.firstChild.attrs.caption, '');
});

test('captions accept the document limit and reject invalid data without history', (t) => {
    const editor = session(t, [image()]);
    const original = editor.getJSON();
    for (const caption of [null, 42, {}, 'x'.repeat(1001)]) {
        assert.equal(run(editor, 0, 'caption', { caption }), false);
        assert.deepEqual(editor.getJSON(), original);
        assert.equal(undoDepth(editor.state), 0);
    }
    assert.equal(run(editor, 0, 'caption', { caption: 'A quiet landscape' }), false);
    assert.equal(undoDepth(editor.state), 0);
    assert.equal(run(editor, 0, 'caption', { caption: 'x'.repeat(1000) }), true);
    assert.equal(editor.state.doc.firstChild.attrs.caption.length, 1000);
    assert.equal(editor.commands.undo(), true);
    assert.equal(run(editor, 0, 'caption', { caption: '🌿'.repeat(1000) }), true);
});
