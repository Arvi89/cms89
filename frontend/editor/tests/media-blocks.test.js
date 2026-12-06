import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getSchema, Editor } from '@tiptap/core';
import { EditorState, TextSelection } from '@tiptap/pm/state';
import { history, undo } from '@tiptap/pm/history';
import { contentExtensions } from '../core/extensions.js';
import { insertMedia, updateMedia } from '../core/media-block.js';
import { normalizeVideoSource } from '../core/media-sources.js';
import { actionsForSurface } from '../core/actions.js';

const schema = getSchema(contentExtensions());
const file = { src: '/media/files/' + 'a'.repeat(64) + '.pdf', name: 'guide.pdf', title: 'A guide', size: 4200 };
const video = {
    src: 'https://youtu.be/dQw4w9WgXcQ?t=2',
    mediaId: 'b'.repeat(64) + '.vid',
    title: 'A film',
    caption: 'A caption',
};
function session(text = '') {
    let state = EditorState.create({
        schema,
        doc: schema.nodes.doc.create(null, schema.nodes.paragraph.create(null, text ? schema.text(text) : null)),
        plugins: [history()],
    });
    state = state.apply(state.tr.setSelection(TextSelection.create(state.doc, 1)));
    return {
        get state() {
            return state;
        },
        run(command) {
            return command({
                state,
                tr: state.tr,
                dispatch: (tr) => {
                    state = state.apply(tr);
                },
            });
        },
        undo() {
            return undo(state, (tr) => {
                state = state.apply(tr);
            });
        },
    };
}

test('file and saved video blocks insert, update and undo through one generic command', () => {
    for (const [kind, attrs] of [
        ['file', file],
        ['video', video],
    ]) {
        const editor = session('/' + kind),
            before = editor.state.doc.toJSON();
        assert.equal(editor.run(insertMedia(kind, attrs, { from: 1, to: 1 + kind.length + 1 })), true);
        assert.equal(editor.state.doc.firstChild.type.name, kind);
        assert.equal(editor.state.doc.lastChild.type.name, 'paragraph');
        assert.equal(editor.state.selection.$from.index(0), 1);
        assert.equal(editor.run(updateMedia(kind, 0, { title: 'Updated' })), true);
        assert.equal(editor.state.doc.firstChild.attrs.title, 'Updated');
        assert.equal(editor.undo(), true);
        assert.equal(editor.state.doc.firstChild.attrs.title, attrs.title);
        assert.equal(editor.undo(), true);
        assert.deepEqual(editor.state.doc.toJSON(), before);
    }
});
test('media insertion rejects unsafe sources and malformed targets without changing the document', () => {
    const editor = session('Keep me'),
        before = editor.state.doc.toJSON();
    for (const command of [
        insertMedia('video', { ...video, src: 'https://evil.test/embed/123' }, { from: 1, to: 1 }),
        insertMedia('video', { ...video, mediaId: 'wrong' }, { from: 1, to: 1 }),
        insertMedia('file', { ...file, src: 'javascript:alert(1)' }, { from: 1, to: 1 }),
        insertMedia('file', { ...file, size: -1 }, { from: 1, to: 1 }),
        insertMedia('file', file, { from: 0, to: 999 }),
        updateMedia('video', 0, video),
    ])
        assert.equal(editor.run(command), false);
    assert.deepEqual(editor.state.doc.toJSON(), before);
});
test('video normalization accepts supported provider links and retains unlisted Vimeo access', () => {
    const youtube = normalizeVideoSource('youtube.com/shorts/dQw4w9WgXcQ?si=tracking');
    assert.deepEqual(youtube, {
        provider: 'youtube',
        sourceUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        embedUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
    });
    assert.deepEqual(normalizeVideoSource('https://player.vimeo.com/video/123456789?h=ABCDEF1234'), {
        provider: 'vimeo',
        sourceUrl: 'https://vimeo.com/123456789/abcdef1234',
        embedUrl: 'https://player.vimeo.com/video/123456789?h=abcdef1234',
    });
    for (const value of [
        'https://youtube.com.evil.test/watch?v=dQw4w9WgXcQ',
        'https://user:pass@vimeo.com/123456',
        'https://youtube.com:443/watch?v=dQw4w9WgXcQ',
        'https://vimeo.com/0',
        'javascript:alert(1)',
        '<iframe src="https://vimeo.com/123456">',
        'https://vimeo.com/123456/not-a-hash',
    ])
        assert.equal(normalizeVideoSource(value), null, value);
});
test('media actions belong to insertion surfaces while text selection stays focused on text', () => {
    for (const surface of ['toolbar', 'slash'])
        for (const kind of ['file', 'video'])
            assert.ok(actionsForSurface(surface).some((action) => action.id === kind));
    for (const surface of ['selection', 'slash'])
        assert.ok(actionsForSurface(surface).every((action) => !['fileDetails', 'videoDetails'].includes(action.id)));
    assert.ok(actionsForSurface('selection').every((action) => !['file', 'video'].includes(action.id)));
});
test('file HTML parsing and rendering obey the embedding application source policy', (t) => {
    const editor = new Editor({
        element: null,
        content: { type: 'doc', content: [{ type: 'paragraph' }] },
        extensions: contentExtensions({ isFileSource: (src) => src === file.src }),
    });
    t.after(() => editor.destroy());
    const extension = editor.extensionManager.extensions.find((item) => item.name === 'file');
    const context = { options: extension.options };
    const parse = extension.config.parseHTML.call(context)[0].getAttrs;
    const element = (src) => ({
        dataset: { name: 'guide.pdf', title: 'Guide', size: '4200' },
        querySelector: () => ({ getAttribute: () => src }),
    });
    assert.equal(parse(element(file.src)).src, file.src);
    assert.equal(parse(element('https://elsewhere.test/guide.pdf')), false);
    const html = extension.config.renderHTML.call(context, {
        node: editor.schema.nodes.file.create({ ...file, src: 'https://elsewhere.test/guide.pdf' }),
    });
    assert.equal(html[2][1].href, null);
});
