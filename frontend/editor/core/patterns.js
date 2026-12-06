import { closeHistory } from '@tiptap/pm/history';
import { insertBlocksAtSelection } from './block-insertion.js';

// Copy whole root blocks, never a partial list item/table cell.
export function selectedBlocks(state) {
    const { from, to, $from } = state.selection;
    const content = [];
    state.doc.forEach((node, pos, index) => {
        if (from === to ? index === $from.index(0) : pos < to && pos + node.nodeSize > from)
            content.push(node.toJSON());
    });
    return { version: 1, type: 'doc', content };
}

// Consume the slash prompt and insert as one undoable transaction. Schema and
// document plugins validate the complete result, including custom-block limits.
// Hosts may reject a candidate document before it changes the editor.
export function insertPattern(editor, document, context = null, validateDocument = () => true) {
    if (
        !editor?.isEditable ||
        document?.version !== 1 ||
        document.type !== 'doc' ||
        !Array.isArray(document.content) ||
        !document.content.length
    )
        return false;
    try {
        const nodes = document.content.map((value) => editor.schema.nodeFromJSON(value));
        const tr = editor.state.tr;
        if (context) {
            tr.setSelection(context.bookmark.resolve(tr.doc));
            if (context.range?.to > context.range?.from) tr.delete(context.range.from, context.range.to);
        }
        const containers = nodes.some((node) => node.type.name === 'section')
            ? ['doc']
            : nodes.some((node) => node.type.name === 'columns')
              ? ['doc', 'section']
              : ['doc', 'section', 'column'];
        if (!insertBlocksAtSelection(tr, nodes, { containers, selectInside: true })) return false;
        if (!validateDocument({ ...tr.doc.toJSON(), version: 1 })) return false;
        closeHistory(tr);
        const before = editor.state.doc;
        editor.view.dispatch(tr.scrollIntoView());
        const inserted = !editor.state.doc.eq(before);
        if (inserted) editor.commands.focus();
        return inserted;
    } catch {
        return false;
    }
}
