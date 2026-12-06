import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Editor } from '@tiptap/core';
import { history, undoDepth } from '@tiptap/pm/history';
import { CellSelection, TableMap } from '@tiptap/pm/tables';
import { contentExtensions } from '../core/extensions.js';
import { createActionContext } from '../core/actions.js';
import { insertPattern, selectedBlocks } from '../core/patterns.js';

const p = (text) => ({ type: 'paragraph', ...(text ? { content: [{ type: 'text', text }] } : {}) });
const doc = (content) => ({ version: 1, type: 'doc', content });
const feed = () => ({ type: 'dynamicBlock', attrs: { name: 'example.feed', settings: { layout: 'grid' } } });
const definition = { name: 'example.feed', label: 'Example feed', defaults: { layout: 'grid' }, maxInstances: 1 };
function session(t, nodes, customBlocks = []) {
    const editor = new Editor({ element: null, extensions: contentExtensions({ customBlocks }), content: doc(nodes) });
    editor.registerPlugin(history());
    // Tiptap defers extension plugins until mounting; activate document guards in this headless harness.
    const extension = editor.extensionManager.extensions.find((value) => value.name === 'dynamicBlock');
    for (const plugin of extension.config.addProseMirrorPlugins.call({ storage: editor.storage.dynamicBlock }))
        editor.registerPlugin(plugin);
    t.after(() => editor.destroy());
    return editor;
}

test('copying a partial selection includes whole root blocks and preserves marks', (t) => {
    const list = { type: 'bulletList', content: [{ type: 'listItem', content: [p('Whole list item')] }] };
    const marked = { type: 'paragraph', content: [{ type: 'text', text: 'Marked text', marks: [{ type: 'bold' }] }] };
    const editor = session(t, [p('First'), list, marked, p('Last')]);
    const start = editor.state.doc.firstChild.nodeSize;
    editor.commands.setTextSelection(start + 4);
    assert.deepEqual(selectedBlocks(editor.state), doc([editor.state.doc.child(1).toJSON()]));
    editor.commands.setTextSelection({
        from: start + 4,
        to: start + list.content[0].content[0].content[0].text.length + 9,
    });
    const copied = selectedBlocks(editor.state);
    assert.equal(copied.content.length, 2);
    assert.equal(copied.content[0].type, 'bulletList');
    assert.equal(copied.content[0].content[0].content[0].content[0].text, 'Whole list item');
    assert.equal(copied.content[1].content[0].marks[0].type, 'bold');
    copied.content[0].content[0].content[0].content[0].text = 'Independent copy';
    assert.equal(editor.state.doc.child(1).textContent, 'Whole list item');
});

test('copying a selected table cell keeps the complete table', (t) => {
    const table = {
        type: 'table',
        content: Array.from({ length: 2 }, (_, row) => ({
            type: 'tableRow',
            content: Array.from({ length: 2 }, (_, col) => ({ type: 'tableCell', content: [p(row + ':' + col)] })),
        })),
    };
    const editor = session(t, [table, p('After')]);
    const map = TableMap.get(editor.state.doc.firstChild);
    editor.view.dispatch(editor.state.tr.setSelection(CellSelection.create(editor.state.doc, 1 + map.map[0])));
    assert.deepEqual(selectedBlocks(editor.state), doc([editor.state.doc.firstChild.toJSON()]));
});

test('pattern selection is read-only until committed and slash insertion undoes in one step', (t) => {
    const editor = session(t, [p('/patterns'), p('After')]);
    editor.commands.setTextSelection(10);
    const context = createActionContext(editor.state, { from: 1, to: 10 });
    const before = editor.getJSON();
    // Opening and cancelling a host picker only reads the selection.
    selectedBlocks(editor.state);
    assert.deepEqual(editor.getJSON(), before);
    assert.equal(undoDepth(editor.state), 0);
    assert.equal(insertPattern(editor, doc([p('Inserted one'), p('Inserted two')]), context), true);
    assert.equal(editor.state.doc.childCount, 3);
    assert.equal(editor.state.doc.child(0).textContent, 'Inserted one');
    assert.equal(editor.state.doc.child(1).textContent, 'Inserted two');
    assert.equal(editor.state.doc.child(2).textContent, 'After');
    assert.equal(undoDepth(editor.state), 1);
    editor.commands.undo();
    assert.deepEqual(editor.getJSON(), before);
});

test('patterns insert after a complete nested block and preserve selected formatting', (t) => {
    const list = {
        type: 'bulletList',
        content: [
            {
                type: 'listItem',
                content: [
                    { type: 'paragraph', content: [{ type: 'text', text: 'Keep me', marks: [{ type: 'italic' }] }] },
                ],
            },
        ],
    };
    const editor = session(t, [list, p('After')]);
    editor.commands.setTextSelection({ from: 3, to: 7 });
    const original = editor.state.doc.firstChild.toJSON();
    assert.equal(insertPattern(editor, doc([p('New block')])), true);
    assert.deepEqual(editor.state.doc.child(0).toJSON(), original);
    assert.equal(editor.state.doc.child(1).textContent, 'New block');
    assert.equal(editor.state.doc.child(2).textContent, 'After');
});

test('invalid, locked, and over-limit pattern insertions preserve slash text and undo history', (t) => {
    const editor = session(t, [feed(), p('/patterns')], [definition]);
    editor.commands.setTextSelection(editor.state.doc.content.size - 1);
    const from = editor.state.doc.firstChild.nodeSize + 1;
    const context = createActionContext(editor.state, { from, to: from + 9 });
    const before = editor.getJSON();
    for (const pattern of [
        doc([feed()]),
        doc([]),
        { version: 1, type: 'paragraph', content: [p('No')] },
        { version: 2, content: [p('No')] },
        doc([{ type: 'unsupportedNode' }]),
    ]) {
        assert.equal(insertPattern(editor, pattern, context), false, JSON.stringify(pattern));
        assert.deepEqual(editor.getJSON(), before);
        assert.equal(undoDepth(editor.state), 0);
    }
    editor.setEditable(false, false);
    assert.equal(insertPattern(editor, doc([p('No')]), context), false);
    assert.deepEqual(editor.getJSON(), before);
});

test('host validation sees the complete candidate and rejection leaves slash text and undo untouched', (t) => {
    const editor = session(t, [p('/patterns'), p('Existing content')]);
    editor.commands.setTextSelection(10);
    const context = createActionContext(editor.state, { from: 1, to: 10 });
    const before = editor.getJSON();
    let candidate;
    assert.equal(
        insertPattern(editor, doc([p('Requested content')]), context, (value) => {
            candidate = value;
            return false;
        }),
        false,
    );
    assert.equal(candidate.version, 1);
    assert.equal(candidate.content[0].content[0].text, 'Requested content');
    assert.equal(candidate.content[1].content[0].text, 'Existing content');
    assert.deepEqual(editor.getJSON(), before);
    assert.equal(undoDepth(editor.state), 0);
    assert.equal(
        insertPattern(editor, doc([p('Requested content')]), context, () => true),
        true,
    );
    assert.equal(undoDepth(editor.state), 1);
});

test('a failing host validator does not consume the slash command or add undo history', (t) => {
    const editor = session(t, [p('/patterns')]);
    editor.commands.setTextSelection(10);
    const context = createActionContext(editor.state, { from: 1, to: 10 });
    const before = editor.getJSON();
    assert.equal(
        insertPattern(editor, doc([p('Candidate')]), context, () => {
            throw new Error('Host validation unavailable');
        }),
        false,
    );
    assert.deepEqual(editor.getJSON(), before);
    assert.equal(undoDepth(editor.state), 0);
});
