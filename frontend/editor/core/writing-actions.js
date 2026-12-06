import { TextSelection } from '@tiptap/pm/state';
import { closeHistory } from '@tiptap/pm/history';

// Transform each marked run using offsets into the whole text block. This keeps
// title-case words intact when a word crosses bold/italic/color boundaries.
export function changeTextCase(mode) {
    return ({ state, tr, dispatch }) => {
        if (!['upper', 'lower', 'title'].includes(mode)) return false;
        const selection = state.selection;
        const ranges = [];
        if (selection.empty && selection.$from.parent.isTextblock) {
            ranges.push({ from: selection.$from.start(), to: selection.$from.end() });
        } else for (const range of selection.ranges) ranges.push({ from: range.$from.pos, to: range.$to.pos });
        const edits = [];
        for (const range of ranges) {
            state.doc.nodesBetween(range.from, range.to, (block, pos) => {
                if (!block.isTextblock) return;
                const from = Math.max(range.from, pos + 1);
                const to = Math.min(range.to, pos + 1 + block.content.size);
                if (from >= to) return false;
                const text = state.doc.textBetween(from, to, '', '\ufffc');
                const lowered = text.toLowerCase();
                const uppered = text.toUpperCase();
                const wordStarts = new Set(
                    mode === 'title'
                        ? [...new Intl.Segmenter('en', { granularity: 'word' }).segment(text)]
                              .filter((part) => part.isWordLike)
                              .map((part) => part.index)
                        : [],
                );
                const output = new Map();
                let inputOffset = 0,
                    lowerOffset = 0,
                    upperOffset = 0;
                for (const char of text) {
                    const lowerLength = char.toLowerCase().length;
                    const upperLength = char.toUpperCase().length;
                    output.set(
                        inputOffset,
                        mode === 'upper'
                            ? uppered.slice(upperOffset, upperOffset + upperLength)
                            : mode === 'title' && wordStarts.has(inputOffset)
                              ? char.toUpperCase()
                              : lowered.slice(lowerOffset, lowerOffset + lowerLength),
                    );
                    inputOffset += char.length;
                    lowerOffset += lowerLength;
                    upperOffset += upperLength;
                }
                state.doc.nodesBetween(from, to, (node, nodePos) => {
                    if (!node.isText) return;
                    const start = Math.max(from, nodePos),
                        end = Math.min(to, nodePos + node.nodeSize);
                    const original = node.text.slice(start - nodePos, end - nodePos);
                    let result = '',
                        offset = start - from;
                    for (const char of original) {
                        result += output.get(offset) ?? char;
                        offset += char.length;
                    }
                    if (result !== original) edits.push({ from: start, to: end, text: result, marks: node.marks });
                });
                return false;
            });
        }
        if (!edits.length) return false;
        if (dispatch) {
            for (const edit of edits.reverse())
                tr.replaceWith(edit.from, edit.to, state.schema.text(edit.text, edit.marks));
            const range = ranges[0];
            tr.setSelection(
                TextSelection.create(tr.doc, tr.mapping.map(range.from, -1), tr.mapping.map(ranges.at(-1).to, 1)),
            );
            dispatch(closeHistory(tr));
        }
        return true;
    };
}

export const symbols = [
    ['em-dash', 'Em dash', '—', 'dash punctuation'],
    ['en-dash', 'En dash', '–', 'range dash punctuation'],
    ['ellipsis', 'Ellipsis', '…', 'dots punctuation'],
    ['copyright', 'Copyright', '©', 'copyright legal'],
    ['trademark', 'Trademark', '™', 'brand legal'],
    ['degree', 'Degree sign', '°', 'temperature angle'],
    ['arrow', 'Right arrow', '→', 'arrow direction'],
    ['check', 'Check mark', '✓', 'tick done'],
    ['sparkles', 'Sparkles', '✨', 'emoji sparkle'],
    ['lightbulb', 'Light bulb', '💡', 'emoji idea'],
    ['warning', 'Warning sign', '⚠', 'emoji warning'],
    ['heart', 'Heart', '♥', 'emoji love'],
];
