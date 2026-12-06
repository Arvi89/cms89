import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getSchema } from '@tiptap/core';
import { EditorState, TextSelection } from '@tiptap/pm/state';
import { history, undo } from '@tiptap/pm/history';
import { CellSelection, TableMap } from '@tiptap/pm/tables';
import { contentExtensions } from '../core/extensions.js';
import { TextAlignment, alignText } from '../core/alignment.js';

const extensions = contentExtensions();
if (!extensions.some((extension) => extension.name === 'textAlignment')) extensions.push(TextAlignment);
const schema = getSchema(extensions);
const p = (text) => schema.nodes.paragraph.create(null, text ? schema.text(text, [schema.marks.bold.create()]) : null);
function session(nodes, selection) {
    const doc = schema.nodes.doc.create(null, nodes);
    let state = EditorState.create({ schema, doc, plugins: [history()] });
    if (selection) state = state.apply(state.tr.setSelection(selection(state.doc)));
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
    };
}

test('alignment applies to all selected paragraphs/headings and undo preserves text, marks and heading level', () => {
    const heading = schema.nodes.heading.create({ level: 3 }, schema.text('Heading'));
    const editor = session([p('Paragraph'), heading, p('Outside')], (doc) =>
        TextSelection.create(doc, 2, p('Paragraph').nodeSize + 3),
    );
    const original = editor.state.doc.toJSON();
    assert.equal(editor.run(alignText('center')), true);
    assert.equal(editor.state.doc.child(0).attrs.textAlign, 'center');
    assert.equal(editor.state.doc.child(1).attrs.textAlign, 'center');
    assert.equal(editor.state.doc.child(2).attrs.textAlign, null);
    assert.equal(editor.state.doc.child(0).firstChild.marks[0].type.name, 'bold');
    assert.equal(editor.state.doc.child(1).attrs.level, 3);
    editor.undo();
    assert.deepEqual(editor.state.doc.toJSON(), original);
});

test('a caret aligns its nested paragraph without changing its surrounding callout or list', () => {
    const callout = schema.nodes.callout.create({ tone: 'tip' }, [p('First'), p('Second')]);
    const editor = session([callout], (doc) => TextSelection.create(doc, 3));
    assert.equal(editor.run(alignText('right')), true);
    assert.equal(editor.state.doc.firstChild.attrs.tone, 'tip');
    assert.equal(editor.state.doc.firstChild.firstChild.attrs.textAlign, 'right');
    assert.equal(editor.state.doc.firstChild.lastChild.attrs.textAlign, null);
    assert.equal(editor.run(alignText('left')), true);
    assert.equal(editor.state.doc.firstChild.firstChild.attrs.textAlign, null);
});

test('cell selection aligns selected cell paragraphs and leaves other rows untouched', () => {
    const cell = (text) => schema.nodes.tableCell.create(null, p(text));
    const table = schema.nodes.table.create(null, [
        schema.nodes.tableRow.create(null, [cell('A'), cell('B')]),
        schema.nodes.tableRow.create(null, [cell('C'), cell('D')]),
    ]);
    const editor = session([table], (doc) => {
        const map = TableMap.get(doc.firstChild);
        return CellSelection.create(doc, 1 + map.map[0], 1 + map.map[1]);
    });
    assert.equal(editor.run(alignText('justify')), true);
    assert.equal(editor.state.doc.firstChild.firstChild.firstChild.firstChild.attrs.textAlign, 'justify');
    assert.equal(editor.state.doc.firstChild.firstChild.lastChild.firstChild.attrs.textAlign, 'justify');
    assert.equal(editor.state.doc.firstChild.lastChild.firstChild.firstChild.attrs.textAlign, null);
});

test('invalid alignment or an unsupported block cannot mutate the document; default-left is a no-op', () => {
    const editor = session([p('Text')], (doc) => TextSelection.create(doc, 2));
    const original = editor.state.doc;
    assert.equal(editor.run(alignText('left')), true);
    assert.equal(editor.state.doc, original);
    assert.equal(editor.undo(), false);
    assert.equal(editor.run(alignText('center; background:url(javascript:bad)')), false);
    assert.equal(editor.state.doc, original);
    const code = session([schema.nodes.codeBlock.create(null, schema.text('code'))], (doc) =>
        TextSelection.create(doc, 2),
    );
    assert.equal(code.run(alignText('center')), false);
    assert.equal(code.undo(), false);
});
