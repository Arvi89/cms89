import { Extension } from '@tiptap/core';
import { closeHistory } from '@tiptap/pm/history';

export const textAlignments = ['left', 'center', 'right', 'justify'];

export const TextAlignment = Extension.create({
    name: 'textAlignment',
    addGlobalAttributes() {
        return [
            {
                types: ['paragraph', 'heading'],
                attributes: {
                    textAlign: {
                        default: null,
                        parseHTML: (element) => {
                            const value = element.getAttribute('data-text-align') || element.style.textAlign;
                            return textAlignments.includes(value) && value !== 'left' ? value : null;
                        },
                        renderHTML: (attrs) =>
                            textAlignments.includes(attrs.textAlign) && attrs.textAlign !== 'left'
                                ? { 'data-text-align': attrs.textAlign }
                                : {},
                    },
                },
            },
        ];
    },
});

// Align each selected paragraph/heading without rewriting its inline content.
// Root blocks, lists, callouts and table cells all use the same command.
export function alignText(value) {
    return ({ state, tr, dispatch }) => {
        if (!textAlignments.includes(value)) return false;
        const positions = new Set();
        for (const range of state.selection.ranges) {
            const from = range.$from.pos;
            const to = range.$to.pos;
            if (from === to) {
                for (let depth = range.$from.depth; depth > 0; depth--) {
                    const node = range.$from.node(depth);
                    if (['paragraph', 'heading'].includes(node.type.name)) {
                        positions.add(range.$from.before(depth));
                        break;
                    }
                }
            } else {
                state.doc.nodesBetween(from, to, (node, pos) => {
                    if (['paragraph', 'heading'].includes(node.type.name) && to !== pos + 1) positions.add(pos);
                });
            }
        }
        if (!positions.size) return false;
        if (dispatch) {
            const textAlign = value === 'left' ? null : value;
            for (const pos of positions) {
                const node = tr.doc.nodeAt(pos);
                if (node.attrs.textAlign !== textAlign) tr.setNodeMarkup(pos, null, { ...node.attrs, textAlign });
            }
            if (tr.docChanged) dispatch(closeHistory(tr));
        }
        return true;
    };
}
