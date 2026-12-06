import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getSchema } from '@tiptap/core';
import { EditorState, TextSelection } from '@tiptap/pm/state';
import { deleteRow, CellSelection, TableMap, mergeCells, splitCell } from '@tiptap/pm/tables';
import { history, undo, closeHistory } from '@tiptap/pm/history';
import { contentExtensions } from '../core/extensions.js';
import { changeBlock } from '../core/block-actions.js';
import {
    growTable,
    tableAxisSelection,
    canGrowTable,
    tableCellSelection,
    mergeAdjacentCell,
} from '../core/table-actions.js';

const schema = getSchema(contentExtensions());
const p = (text) => schema.nodes.paragraph.create(null, text ? schema.text(text) : null);
const table = (rows, cols) =>
    schema.nodes.table.create(
        null,
        Array.from({ length: rows }, (_, r) =>
            schema.nodes.tableRow.create(
                null,
                Array.from({ length: cols }, (_, c) => schema.nodes.tableCell.create(null, p(r + ':' + c))),
            ),
        ),
    );

test('hover block actions target the hovered block rather than the text cursor', () => {
    let state = EditorState.create({
        schema,
        doc: schema.nodes.doc.create(null, [p('Cursor here'), p('Hovered block')]),
    });
    state = state.apply(state.tr.setSelection(TextSelection.create(state.doc, 1)));
    changeBlock(
        'duplicate',
        1,
    )({
        state,
        tr: state.tr,
        dispatch: (tr) => {
            state = state.apply(tr);
        },
    });
    assert.deepEqual(
        state.doc.content.content.map((node) => node.textContent),
        ['Cursor here', 'Hovered block', 'Hovered block'],
    );
});

test('table edge controls grow only their own table at its bottom or right edge', () => {
    const first = table(2, 2);
    const secondPos = p('Text cursor').nodeSize + first.nodeSize;
    let state = EditorState.create({
        schema,
        doc: schema.nodes.doc.create(null, [p('Text cursor'), first, table(3, 3)]),
    });
    const dispatch = (tr) => {
        state = state.apply(tr);
    };
    assert.equal(growTable(secondPos, 'row')({ state, tr: state.tr, dispatch }), true);
    assert.equal(state.doc.child(1).childCount, 2);
    assert.equal(state.doc.child(2).childCount, 4);
    assert.equal(state.doc.child(2).child(2).firstChild.textContent, '2:0');
    assert.equal(state.doc.child(2).lastChild.textContent, '');
    assert.equal(state.selection.$from.index(1), 3);
    assert.equal(growTable(secondPos, 'column')({ state, tr: state.tr, dispatch }), true);
    assert.equal(state.doc.child(2).firstChild.childCount, 4);
    assert.equal(state.doc.child(1).firstChild.childCount, 2);
    assert.equal(state.selection.$from.index(2), 3);
});

test('row and column handles select an entire axis and row deletion is local', () => {
    let state = EditorState.create({ schema, doc: schema.nodes.doc.create(null, [table(3, 3)]) });
    const row = tableAxisSelection(state, 0, 'row', 1);
    assert.equal(row.isRowSelection(), true);
    let cells = 0;
    row.forEachCell(() => cells++);
    assert.equal(cells, 3);
    const column = tableAxisSelection(state, 0, 'column', 2);
    assert.equal(column.isColSelection(), true);
    state = state.apply(state.tr.setSelection(row));
    deleteRow(state, (tr) => {
        state = state.apply(tr);
    });
    assert.equal(state.doc.firstChild.childCount, 2);
    assert.equal(state.doc.textContent.includes('1:0'), false);
    assert.equal(state.doc.textContent.includes('2:0'), true);
});

test('table edge controls enforce document grid limits', () => {
    assert.equal(canGrowTable(table(2, 20), 'column'), false);
    assert.equal(canGrowTable(table(100, 2), 'row'), false);
    assert.equal(canGrowTable(table(50, 20), 'row'), false);
    assert.equal(canGrowTable(table(49, 20), 'row'), true);
    assert.equal(
        tableAxisSelection(
            EditorState.create({ schema, doc: schema.nodes.doc.create(null, [p('Text')]) }),
            0,
            'row',
            0,
        ),
        null,
    );
});

test('local cell merges preserve text, grid dimensions, and widths through undo and split', () => {
    const json = table(2, 2).toJSON();
    for (const row of json.content)
        row.content.forEach((cell, i) => {
            cell.attrs = { ...cell.attrs, colwidth: [i ? 160 : 240] };
        });
    let state = EditorState.create({
        schema,
        doc: schema.nodes.doc.create(null, [p('Outside'), schema.nodeFromJSON(json)]),
        plugins: [history()],
    });
    const original = state.doc.toJSON();
    const pos = state.doc.firstChild.nodeSize;
    const cellPos = pos + 1 + TableMap.get(state.doc.lastChild).map[0];
    const dispatch = (tr) => {
        state = state.apply(tr);
    };
    assert.equal(mergeAdjacentCell(pos, cellPos, 'right')({ state, tr: state.tr, dispatch }), true);
    assert.equal(state.doc.lastChild.firstChild.childCount, 1);
    assert.equal(state.doc.lastChild.firstChild.firstChild.attrs.colspan, 2);
    assert.deepEqual(state.doc.lastChild.firstChild.firstChild.attrs.colwidth, [240, 160]);
    assert.equal(state.doc.lastChild.firstChild.textContent, '0:00:1');
    const merged = state.doc.toJSON();
    assert.equal(
        splitCell(state, (tr) => dispatch(closeHistory(tr))),
        true,
    );
    assert.equal(state.doc.lastChild.firstChild.childCount, 2);
    assert.deepEqual(state.doc.lastChild.firstChild.firstChild.attrs.colwidth, [240]);
    assert.equal(TableMap.get(state.doc.lastChild).problems, null);
    undo(state, dispatch);
    assert.deepEqual(state.doc.toJSON(), merged);
    undo(state, dispatch);
    assert.deepEqual(state.doc.toJSON(), original);
    assert.equal(mergeAdjacentCell(pos, cellPos, 'below')({ state, tr: state.tr, dispatch }), true);
    assert.equal(state.doc.lastChild.firstChild.firstChild.attrs.rowspan, 2);
    assert.equal(state.doc.lastChild.lastChild.childCount, 1);
    assert.equal(TableMap.get(state.doc.lastChild).problems, null);
});

test('cell menus retain a rectangular selection and reject merges past the table edge', () => {
    let state = EditorState.create({ schema, doc: schema.nodes.doc.create(null, [table(2, 2)]) });
    const map = TableMap.get(state.doc.firstChild);
    const selection = CellSelection.create(state.doc, 1 + map.map[0], 1 + map.map[3]);
    state = state.apply(state.tr.setSelection(selection));
    assert.equal(tableCellSelection(state, 1 + map.map[1]), selection);
    assert.equal(tableCellSelection(state, 0), null);
    assert.equal(tableCellSelection(state, state.doc.content.size + 10), null);
    assert.equal(mergeAdjacentCell(0, 1 + map.map[3], 'right')({ state, tr: state.tr }), false);
    assert.equal(mergeAdjacentCell(0, 1 + map.map[3], 'below')({ state, tr: state.tr }), false);
    mergeCells(state, (tr) => {
        state = state.apply(tr);
    });
    assert.equal(state.doc.firstChild.firstChild.firstChild.attrs.colspan, 2);
    assert.equal(state.doc.firstChild.firstChild.firstChild.attrs.rowspan, 2);
    assert.equal(state.doc.firstChild.lastChild.childCount, 0);
    assert.equal(TableMap.get(state.doc.firstChild).problems, null);
    splitCell(state, (tr) => {
        state = state.apply(tr);
    });
    assert.equal(state.doc.firstChild.lastChild.childCount, 2);
});
