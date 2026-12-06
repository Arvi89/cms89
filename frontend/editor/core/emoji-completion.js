import { TextSelection } from '@tiptap/pm/state';
import { closeHistory } from '@tiptap/pm/history';
import { exactEmoji } from './emoji-catalog.js';
export { emojiCatalog, exactEmoji, searchEmojis } from './emoji-catalog.js';

// An opening shortcode belongs to this caret/text block only. Leaf boundaries
// remain one character so ProseMirror positions match the text we inspect.
export function findEmojiTrigger(state) {
    const selection = state.selection;
    if (!(selection instanceof TextSelection) || !selection.empty) return null;
    const { $from } = selection;
    if (!$from.parent.isTextblock || $from.parent.type.spec.code) return null;
    if (state.storedMarks?.some((mark) => mark.type.name === 'code' || mark.type.name === 'link')) return null;
    const leafText = (node) => (node.type.name === 'hardBreak' ? '\n' : '\ufffc');
    const text = $from.parent.textBetween(0, $from.parentOffset, '\n', leafText);
    const match = /(?:^|[\s([{“‘"'])(:([A-Za-z0-9_+-]{0,100})(:?)$)/.exec(text);
    if (!match || (match[3] && !match[2])) return null;
    // Colons followed by more of the same name are the middle of a shortcode,
    // not a request to replace only its prefix.
    const after = $from.parent.textBetween($from.parentOffset, $from.parent.content.size, '\n', leafText);
    if (/^[A-Za-z0-9_+\-:]/.test(after)) return null;
    const from = selection.from - match[1].length;
    let blocked = false;
    state.doc.nodesBetween(from, selection.to, (node) => {
        if (node.isText && node.marks.some((mark) => mark.type.name === 'code' || mark.type.name === 'link'))
            blocked = true;
    });
    if (blocked) return null;
    return { from, to: selection.to, query: match[2], complete: match[3] === ':' };
}

// Revalidate at dispatch time; stale clicks must never replace different text.
export function insertEmoji(trigger, id) {
    return ({ editor, state, tr, dispatch }) => {
        if (!editor.isEditable || !trigger) return false;
        const entry = exactEmoji(id);
        const current = findEmojiTrigger(state);
        if (!entry || !current || ['from', 'to', 'query', 'complete'].some((key) => current[key] !== trigger[key]))
            return false;
        if (dispatch) {
            const marks = state.storedMarks || state.selection.$from.marks();
            tr.replaceWith(current.from, current.to, state.schema.text(entry.emoji, marks));
            const end = current.from + entry.emoji.length;
            tr.setSelection(TextSelection.create(tr.doc, end)).ensureMarks(marks);
            dispatch(closeHistory(tr).scrollIntoView());
        }
        return true;
    };
}

// Called only from handleTextInput, never from document/selection updates.
// The typed closing colon commits first; a separate replacement history event
// makes Undo restore the complete literal shortcode, including that colon.
export function completeEmojiInput(editor, from, to, text) {
    if (text !== ':' || !editor.isEditable || editor.view.composing) return false;
    const state = editor.state;
    if (
        !(state.selection instanceof TextSelection) ||
        !state.selection.empty ||
        state.selection.from !== from ||
        state.selection.to !== to
    )
        return false;
    const typed = state.tr.insertText(text, from, to);
    const trigger = findEmojiTrigger({ doc: typed.doc, selection: typed.selection, storedMarks: typed.storedMarks });
    const entry = trigger?.complete ? exactEmoji(trigger.query) : null;
    if (!entry) return false;
    editor.view.dispatch(typed);
    editor.commands.command(insertEmoji(trigger, entry.id));
    return true;
}
