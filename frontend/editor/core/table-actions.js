import { createChainableState } from '@tiptap/core';
import { CellSelection, TableMap, addRowAfter, addColumnAfter, mergeCells, selectedRect } from '@tiptap/pm/tables';
import { closeHistory } from '@tiptap/pm/history';
import { TextSelection } from '@tiptap/pm/state';

export function tableCellSelection(state, cellPos) {
    if (!Number.isInteger(cellPos) || cellPos < 0 || cellPos >= state.doc.content.size) return null;
    if (!['tableCell', 'tableHeader'].includes(state.doc.nodeAt(cellPos)?.type.name)) return null;
    const current = state.selection;
    if (current instanceof CellSelection) {
        let included = false;
        current.forEachCell((_node, pos) => {
            if (pos === cellPos) included = true;
        });
        if (included) return current;
    }
    return CellSelection.create(state.doc, cellPos);
}

export function mergeTableCells(state, dispatch) {
    if (!mergeCells(state)) return false;
    if (!dispatch) return true;
    const rect = selectedRect(state);
    // Native merging pads new spans with zero widths. Retain the actual grid
    // widths, even when merging the only row that held those widths.
    const widths = [];
    for (let col = rect.left; col < rect.right; col++) {
        let width = 0;
        for (let row = 0; row < rect.map.height && !width; row++) {
            const offset = rect.map.map[row * rect.map.width + col];
            const cell = rect.table.nodeAt(offset);
            width = cell.attrs.colwidth?.[col - rect.map.findCell(offset).left] || 0;
        }
        widths.push(width);
    }
    return mergeCells(state, (tr) => {
        const pos = tr.selection.$anchorCell.pos;
        const cell = tr.doc.nodeAt(pos);
        tr.setNodeMarkup(pos, null, { ...cell.attrs, colwidth: widths.some(Boolean) ? widths : null });
        dispatch(tr);
    });
}

// Simple adjacent merges complement rectangular selection, including on touch.
export function mergeAdjacentCell(tablePos, cellPos, direction) {
    return ({ editor, state, tr, dispatch }) => {
        if (
            editor?.isEditable === false ||
            !Number.isInteger(tablePos) ||
            tablePos < 0 ||
            tablePos >= tr.doc.content.size ||
            !Number.isInteger(cellPos)
        )
            return false;
        const table = tr.doc.nodeAt(tablePos);
        if (table?.type.name !== 'table' || !['right', 'below'].includes(direction)) return false;
        const map = TableMap.get(table);
        const offset = cellPos - tablePos - 1;
        if (!map.map.includes(offset)) return false;
        const rect = map.findCell(offset);
        const row = direction === 'below' ? rect.bottom : rect.top;
        const col = direction === 'right' ? rect.right : rect.left;
        if (row >= map.height || col >= map.width) return false;
        tr.setSelection(CellSelection.create(tr.doc, cellPos, tablePos + 1 + map.map[row * map.width + col]));
        const selected = createChainableState({ state, transaction: tr });
        return mergeTableCells(selected, dispatch ? (transaction) => dispatch(closeHistory(transaction)) : undefined);
    };
}

export function tableAxisSelection(state, tablePos, axis, index) {
    if (
        !Number.isInteger(tablePos) ||
        tablePos < 0 ||
        tablePos >= state.doc.content.size ||
        !['row', 'column'].includes(axis) ||
        !Number.isInteger(index)
    )
        return null;
    const table = state.doc.nodeAt(tablePos);
    if (table?.type.name !== 'table') return null;
    const map = TableMap.get(table);
    if (index < 0 || index >= (axis === 'row' ? map.height : map.width)) return null;
    const offset = map.map[axis === 'row' ? index * map.width : index];
    const cell = state.doc.resolve(tablePos + 1 + offset);
    return axis === 'row' ? CellSelection.rowSelection(cell) : CellSelection.colSelection(cell);
}

export function canGrowTable(table, axis) {
    if (table?.type.name !== 'table' || !['row', 'column'].includes(axis)) return false;
    const map = TableMap.get(table);
    return axis === 'row'
        ? map.height < 100 && map.width * (map.height + 1) <= 1000
        : map.width < 20 && (map.width + 1) * map.height <= 1000;
}

// Edge controls target this table, independently of where the text cursor is.
export function growTable(tablePos, axis) {
    return ({ editor, state, tr, dispatch }) => {
        if (
            editor?.isEditable === false ||
            !Number.isInteger(tablePos) ||
            tablePos < 0 ||
            tablePos >= tr.doc.content.size
        )
            return false;
        const table = tr.doc.nodeAt(tablePos);
        if (!canGrowTable(table, axis)) return false;
        const map = TableMap.get(table);
        const selection = tableAxisSelection(
            { doc: tr.doc },
            tablePos,
            axis,
            (axis === 'row' ? map.height : map.width) - 1,
        );
        tr.setSelection(selection);
        const selected = createChainableState({ state, transaction: tr });
        const command = axis === 'row' ? addRowAfter : addColumnAfter;
        // Native commands edit the same transaction; dispatch once after placing
        // the caret so chained edits and the entire operation stay one undo step.
        const result = command(selected, dispatch ? () => {} : undefined);
        if (result && dispatch) {
            const grid = TableMap.get(tr.doc.nodeAt(tablePos));
            const offset = grid.map[axis === 'row' ? (grid.height - 1) * grid.width : grid.width - 1];
            tr.setSelection(TextSelection.near(tr.doc.resolve(tablePos + 2 + offset)));
            dispatch(closeHistory(tr));
        }
        return result;
    };
}
