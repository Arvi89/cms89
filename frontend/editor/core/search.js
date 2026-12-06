import { Extension } from '@tiptap/core';
import { Plugin, PluginKey, TextSelection } from '@tiptap/pm/state';
import { Decoration, DecorationSet } from '@tiptap/pm/view';
import { closeHistory } from '@tiptap/pm/history';

export const searchKey = new PluginKey('documentSearch');

export function findMatches(doc, query, caseSensitive = false, wholeWord = false) {
    const matches = [];
    let limited = false;
    if (!query || query.length > 200) return { matches, limited };
    const escaped = query.replace(/[.*+?^$(){}|[\]\\]/g, '\\$&');
    const pattern = new RegExp(escaped, caseSensitive ? 'gu' : 'giu');
    doc.descendants((node, pos) => {
        if (limited) return false;
        if (!node.isTextblock) return;
        const text = node.textBetween(0, node.content.size, '', '\ufffc');
        for (const match of text.matchAll(pattern)) {
            const start = match.index;
            const end = start + match[0].length;
            if (
                wholeWord &&
                (/[\p{L}\p{M}\p{N}_]$/u.test(text.slice(Math.max(0, start - 2), start)) ||
                    /^[\p{L}\p{M}\p{N}_]/u.test(text.slice(end, end + 2)))
            )
                continue;
            if (matches.length === 5000) {
                limited = true;
                break;
            }
            matches.push({ from: pos + 1 + start, to: pos + 1 + end });
        }
        return false;
    });
    return { matches, limited };
}
export const DocumentSearch = Extension.create({
    name: 'documentSearch',
    addProseMirrorPlugins() {
        return [
            new Plugin({
                key: searchKey,
                state: {
                    init: () => ({
                        query: '',
                        caseSensitive: false,
                        wholeWord: false,
                        index: 0,
                        matches: [],
                        limited: false,
                    }),
                    apply(tr, previous) {
                        const meta = tr.getMeta(searchKey);
                        if (!tr.docChanged && !meta) return previous;
                        const next = { ...previous, ...meta };
                        if (
                            tr.docChanged ||
                            meta?.query !== undefined ||
                            meta?.caseSensitive !== undefined ||
                            meta?.wholeWord !== undefined
                        ) {
                            Object.assign(next, findMatches(tr.doc, next.query, next.caseSensitive, next.wholeWord));
                        }
                        next.index = next.matches.length
                            ? ((next.index % next.matches.length) + next.matches.length) % next.matches.length
                            : 0;
                        return next;
                    },
                },
                props: {
                    decorations(state) {
                        const search = searchKey.getState(state);
                        return DecorationSet.create(
                            state.doc,
                            search.matches.map((match, index) =>
                                Decoration.inline(match.from, match.to, {
                                    class: 'search-match' + (index === search.index ? ' search-current' : ''),
                                }),
                            ),
                        );
                    },
                },
            }),
        ];
    },
});
export function configureSearch(options, reveal = false) {
    return ({ state, tr, dispatch }) => {
        if (!searchKey.getState(state)) return false;
        tr.setMeta(searchKey, options).setMeta('addToHistory', false);
        if (reveal) {
            const next = { ...searchKey.getState(state), ...options };
            const { matches } = findMatches(state.doc, next.query, next.caseSensitive, next.wholeWord);
            const index = matches.length ? ((next.index % matches.length) + matches.length) % matches.length : 0;
            const match = matches[index];
            if (match) tr.setSelection(TextSelection.create(tr.doc, match.from, match.to)).scrollIntoView();
        }
        if (dispatch) dispatch(tr);
        return true;
    };
}
export function replaceMatches(replacement, all = false) {
    return ({ state, tr, dispatch }) => {
        const search = searchKey.getState(state);
        if (!search?.matches.length || search.limited || replacement.length > 1000) return false;
        const matches = all ? search.matches : [search.matches[search.index]];
        if (dispatch) {
            for (const match of [...matches].reverse()) {
                const marks = state.doc.resolve(match.from).nodeAfter?.marks || [];
                tr.replaceWith(match.from, match.to, replacement ? state.schema.text(replacement, marks) : []);
            }
            tr.setSelection(
                TextSelection.near(tr.doc.resolve(Math.min(matches[0].from + replacement.length, tr.doc.content.size))),
            ).scrollIntoView();
            dispatch(closeHistory(tr));
        }
        return true;
    };
}
