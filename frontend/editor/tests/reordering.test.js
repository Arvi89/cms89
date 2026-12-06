import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getSchema } from '@tiptap/core';
import { EditorState } from '@tiptap/pm/state';
import { history, undo, redo } from '@tiptap/pm/history';
import { contentExtensions } from '../core/extensions.js';
import { moveBlock } from '../core/block-actions.js';
import { dropBoundary } from '../core/block-drag.js';
import { convertBlock } from '../core/block-conversions.js';

const schema = getSchema(contentExtensions());
const p = (text) => schema.nodes.paragraph.create(null, schema.text(text, [schema.marks.bold.create()]));
const nested = schema.nodes.taskList.create(null, [
    schema.nodes.taskItem.create({ checked: true }, [
        p('Done'),
        schema.nodes.bulletList.create(null, schema.nodes.listItem.create(null, p('Nested'))),
    ]),
    schema.nodes.taskItem.create({ checked: false }, p('Next')),
]);
function session(nodes) {
    let state = EditorState.create({ schema, doc: schema.nodes.doc.create(null, nodes), plugins: [history()] });
    return {
        get state() {
            return state;
        },
        run: (command) =>
            command({
                state,
                tr: state.tr,
                dispatch: (tr) => {
                    state = state.apply(tr);
                },
            }),
        undo: () =>
            undo(state, (tr) => {
                state = state.apply(tr);
            }),
        redo: () =>
            redo(state, (tr) => {
                state = state.apply(tr);
            }),
    };
}

test('dropping a whole nested block at first, middle, and end boundaries is atomic and undoable', () => {
    const editor = session([p('First'), nested, p('Last')]);
    editor.run(({ tr, dispatch }) => {
        dispatch(tr.insertText('Edited ', 1));
        return true;
    });
    const edited = editor.state.doc.toJSON();
    assert.equal(editor.run(moveBlock(1, 3)), true);
    assert.deepEqual(editor.state.doc.lastChild.toJSON(), nested.toJSON());
    assert.equal(editor.state.selection.$from.index(0), 2);
    editor.undo();
    assert.deepEqual(editor.state.doc.toJSON(), edited);
    editor.redo();
    assert.equal(editor.run(moveBlock(2, 0)), true);
    assert.deepEqual(editor.state.doc.firstChild.toJSON(), nested.toJSON());
    assert.equal(editor.run(moveBlock(0, 2)), true);
    assert.deepEqual(editor.state.doc.child(1).toJSON(), nested.toJSON());
});

test('same-place and invalid drops leave the document and history untouched', () => {
    const editor = session([p('First'), nested, p('Last')]);
    const original = editor.state.doc;
    for (const [from, to] of [
        [1, 1],
        [1, 2],
        [-1, 0],
        [3, 0],
        [1, 4],
        [1, -1],
        [1, 1.5],
    ])
        assert.equal(editor.run(moveBlock(from, to)), false);
    assert.equal(editor.state.doc, original);
    assert.equal(editor.undo(), false);
    const rects = [
        { top: 100, bottom: 130 },
        { top: 150, bottom: 500 },
        { top: 520, bottom: 550 },
    ];
    assert.deepEqual(
        [0, 114, 116, 300, 400, 600].map((y) => dropBoundary(rects, y)),
        [0, 0, 1, 1, 2, 3],
    );
});

test('Turn into preserves inline formatting and undo restores the original block', () => {
    const editor = session([p('Bold text'), p('Other block')]);
    const original = editor.state.doc.toJSON();
    for (const type of ['heading2', 'heading3', 'bulletList', 'orderedList', 'taskList', 'blockquote', 'callout']) {
        assert.equal(editor.run(convertBlock(0, type)), true);
        editor.state.doc.check();
        assert.equal(editor.state.doc.firstChild.textContent, 'Bold text');
        assert.equal(editor.state.doc.lastChild.textContent, 'Other block');
        let bold = false;
        editor.state.doc.firstChild.descendants((node) => {
            if (node.isText) bold = node.marks[0]?.type.name === 'bold';
        });
        assert.equal(bold, true);
        editor.undo();
        assert.deepEqual(editor.state.doc.toJSON(), original);
    }
});

test('list conversions retain nested content and disable conversions that would flatten it', () => {
    const editor = session([nested]);
    assert.equal(editor.run(convertBlock(0, 'heading2')), false);
    assert.equal(editor.run(convertBlock(0, 'orderedList')), true);
    assert.equal(editor.state.doc.firstChild.firstChild.child(1).type.name, 'bulletList');
    assert.equal(editor.state.doc.textContent, nested.textContent);
    editor.undo();
    assert.equal(editor.state.doc.firstChild.firstChild.attrs.checked, true);
    assert.equal(editor.run(convertBlock(0, 'callout')), true);
    assert.deepEqual(editor.state.doc.firstChild.firstChild.toJSON(), nested.toJSON());
    assert.equal(editor.run(convertBlock(0, 'paragraph')), false);
});
