import { Fragment } from '@tiptap/pm/model';
import { TextSelection } from '@tiptap/pm/state';
import { closeHistory } from '@tiptap/pm/history';

export const conversions = [
    ['paragraph', 'Text'],
    ['heading2', 'Heading'],
    ['heading3', 'Subheading'],
    ['bulletList', 'Bullet list'],
    ['orderedList', 'Numbered list'],
    ['taskList', 'Checklist'],
    ['blockquote', 'Quote'],
    ['callout', 'Callout'],
];
const lists = ['bulletList', 'orderedList', 'taskList'];
const inline = (node) => ['paragraph', 'heading'].includes(node.type.name);
const children = (node) => Array.from({ length: node.childCount }, (_, i) => node.child(i));

// Preserve inline marks and nested items. Unsupported conversions are unavailable,
// rather than silently flattening a table, code block, or complex quote.
function converted(node, target, schema) {
    const source = node.type.name;
    if (!['paragraph', 'heading', 'blockquote', 'callout', ...lists].includes(source)) return null;
    let parts = lists.includes(source)
        ? children(node).flatMap(children)
        : ['blockquote', 'callout'].includes(source)
          ? children(node)
          : [node];
    let result;
    if (target === 'paragraph' || target.startsWith('heading')) {
        if (!parts.every(inline)) return null;
        result = parts.map((part) =>
            target === 'paragraph'
                ? schema.nodes.paragraph.create({ textAlign: part.attrs.textAlign ?? null }, part.content)
                : schema.nodes.heading.create(
                      { level: Number(target.slice(-1)), textAlign: part.attrs.textAlign ?? null },
                      part.content,
                  ),
        );
    } else if (lists.includes(target)) {
        const itemType = target === 'taskList' ? 'taskItem' : 'listItem';
        let items;
        if (lists.includes(source)) {
            items = children(node).map((item) =>
                schema.nodes[itemType].create(
                    target === 'taskList' ? { checked: item.attrs.checked === true } : null,
                    item.content,
                ),
            );
        } else {
            if (!parts.every(inline)) return null;
            items = parts.map((part) =>
                schema.nodes[itemType].create(
                    target === 'taskList' ? { checked: false } : null,
                    schema.nodes.paragraph.create({ textAlign: part.attrs.textAlign ?? null }, part.content),
                ),
            );
        }
        result = [schema.nodes[target].create(null, items)];
    } else if (target === 'blockquote' || target === 'callout') {
        // Keep a list as a list when placing it inside a quote or callout.
        if (lists.includes(source)) parts = [node];
        const content = Fragment.from(parts);
        if (!schema.nodes[target].validContent(content)) return null;
        result = [
            schema.nodes[target].create(target === 'callout' ? { tone: node.attrs.tone || 'info' } : null, content),
        ];
    } else return null;
    if (result.length === 1 && result[0].eq(node)) return null;
    return result;
}

export function convertBlock(index, target) {
    return ({ state, tr, dispatch }) => {
        if (index < 0 || index >= state.doc.childCount) return false;
        const node = state.doc.child(index);
        const result = converted(node, target, state.schema);
        if (!result) return false;
        if (dispatch) {
            let pos = 0;
            for (let i = 0; i < index; i++) pos += state.doc.child(i).nodeSize;
            tr.replaceWith(pos, pos + node.nodeSize, result);
            tr.setSelection(TextSelection.near(tr.doc.resolve(pos + 1))).scrollIntoView();
            dispatch(closeHistory(tr));
        }
        return true;
    };
}
