import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Editor } from '@tiptap/core';
import { TextSelection, NodeSelection, Plugin } from '@tiptap/pm/state';
import { history, undoDepth } from '@tiptap/pm/history';
import { contentExtensions } from '../core/extensions.js';
import {
    emojiCatalog,
    exactEmoji,
    searchEmojis,
    findEmojiTrigger,
    insertEmoji,
    completeEmojiInput,
} from '../core/emoji-completion.js';

const p = (text) => ({ type: 'paragraph', ...(text ? { content: [{ type: 'text', text }] } : {}) });
function session(t, nodes = [p(':smi')]) {
    const editor = new Editor({
        element: null,
        extensions: contentExtensions(),
        content: { type: 'doc', content: nodes },
    });
    editor.registerPlugin(history());
    t.after(() => editor.destroy());
    return editor;
}
function caret(editor, pos = editor.state.doc.content.size - 1) {
    editor.view.dispatch(editor.state.tr.setSelection(TextSelection.create(editor.state.doc, pos)));
}
function choose(editor, id, trigger = findEmojiTrigger(editor.state)) {
    return editor.commands.command(insertEmoji(trigger, id));
}

test('the native catalog offers broad emoji coverage and familiar Slack aliases', () => {
    assert.ok(emojiCatalog.length > 1800);
    for (const [alias, value] of [
        ['smile', '😄'],
        ['joy', '😂'],
        ['heart', '❤️'],
        ['rocket', '🚀'],
        ['tada', '🎉'],
        ['thumbsup', '👍'],
        ['+1', '👍'],
        ['thumbs_down', '👎'],
        ['woman_technologist', '👩‍💻'],
    ])
        assert.equal(exactEmoji(alias)?.emoji, value, alias);
    assert.equal(exactEmoji('THUMBSUP')?.id, '+1');
    assert.equal(exactEmoji('not_real_emoji'), null);
    assert.equal(exactEmoji({}), null);
    assert.ok(emojiCatalog.every((entry) => entry.id && entry.name && entry.emoji && Array.isArray(entry.aliases)));
});

test('search ranks exact shortcodes first and supports aliases, words and empty-query suggestions', () => {
    assert.equal(searchEmojis('heart')[0].id, 'heart');
    assert.equal(searchEmojis('thumbsup')[0].id, '+1');
    assert.equal(searchEmojis('party_popper')[0].id, 'tada');
    assert.equal(searchEmojis('female_technologist')[0].id, 'female-technologist');
    assert.ok(
        searchEmojis('computer').some((entry) => entry.keywords.includes('computer') || entry.id.includes('computer')),
    );
    assert.equal(searchEmojis('').length, 8);
    assert.ok(searchEmojis('sm').length > 1);
    assert.deepEqual(searchEmojis('not_real_emoji_name'), []);
    assert.deepEqual(searchEmojis('smile', 0), []);
    assert.deepEqual(searchEmojis('a'.repeat(101)), []);
    assert.deepEqual(searchEmojis(null), []);
});

test('a fresh colon and shortcode after whitespace or opening punctuation have exact positions', (t) => {
    for (const [text, query, complete] of [
        [':', '', false],
        ['Hello :smi', 'smi', false],
        ['(:thumbsup', 'thumbsup', false],
        ['“:rocket:', 'rocket', true],
        ['[:joy', 'joy', false],
        ['{:heart', 'heart', false],
        ['‘:smile', 'smile', false],
        ['":smile', 'smile', false],
        ["':smile", 'smile', false],
        ['🪴 :rocket', 'rocket', false],
        ['Hello\n:heart', 'heart', false],
        [':+1', '+1', false],
    ]) {
        const editor = session(t, [p(text)]);
        caret(editor);
        const trigger = findEmojiTrigger(editor.state);
        assert.deepEqual(
            trigger,
            { from: 1 + text.lastIndexOf(':', text.length - (complete ? 2 : 1)), to: 1 + text.length, query, complete },
            text,
        );
    }
});

test('URLs, times, email-like tokens, escaped punctuation and closed unknown boundaries stay literal', (t) => {
    for (const text of [
        'https:',
        'http://example.test/:smile',
        '12:30',
        'user:smile',
        'a@example.test:heart',
        '\\:rocket',
        '::',
        'emoji::heart',
        ':name with spaces',
        ':name/part',
        ':name.part',
        ':' + 'a'.repeat(101),
    ]) {
        const editor = session(t, [p(text)]);
        caret(editor);
        assert.equal(findEmojiTrigger(editor.state), null, text);
    }
});

test('code blocks, inline code, links, selected text and node selections never trigger completion', (t) => {
    for (const node of [
        { type: 'codeBlock', content: [{ type: 'text', text: ':rocket' }] },
        { type: 'paragraph', content: [{ type: 'text', text: ':rocket', marks: [{ type: 'code' }] }] },
        {
            type: 'paragraph',
            content: [
                { type: 'text', text: ':rocket', marks: [{ type: 'link', attrs: { href: 'https://example.test' } }] },
            ],
        },
    ]) {
        const editor = session(t, [node]);
        caret(editor);
        assert.equal(findEmojiTrigger(editor.state), null);
    }
    const editor = session(t);
    editor.view.dispatch(editor.state.tr.setSelection(TextSelection.create(editor.state.doc, 1, 5)));
    assert.equal(findEmojiTrigger(editor.state), null);
    editor.view.dispatch(editor.state.tr.setSelection(NodeSelection.create(editor.state.doc, 0)));
    assert.equal(findEmojiTrigger(editor.state), null);
    caret(editor);
    editor.commands.setMark('code');
    assert.equal(findEmojiTrigger(editor.state), null);
});

test('a caret in the middle of a shortcode cannot replace only its prefix', (t) => {
    const editor = session(t, [p(':smile')]);
    caret(editor, 4);
    assert.equal(findEmojiTrigger(editor.state), null);
    caret(editor, 7);
    assert.equal(findEmojiTrigger(editor.state).query, 'smile');
});

test('choosing a result replaces only its trigger, keeps typing marks and can be undone independently', (t) => {
    const editor = session(t, [
        {
            type: 'paragraph',
            content: [
                { type: 'text', text: 'Launch ' },
                {
                    type: 'text',
                    text: ':rock',
                    marks: [{ type: 'bold' }, { type: 'textColor', attrs: { color: 'green' } }],
                },
            ],
        },
        p('Unchanged'),
    ]);
    caret(editor, 13);
    const original = editor.getJSON();
    assert.equal(choose(editor, 'rocket'), true);
    assert.equal(editor.state.doc.firstChild.textContent, 'Launch 🚀');
    const emoji = editor.state.doc.firstChild.lastChild;
    assert.deepEqual(
        emoji.marks.map((mark) => mark.type.name),
        ['bold', 'textColor'],
    );
    assert.equal(editor.state.selection.from, 10);
    assert.equal(undoDepth(editor.state), 1);
    assert.equal(editor.commands.undo(), true);
    assert.deepEqual(editor.getJSON(), original);
});

test('trigger detection crosses harmless mark splits but rejects any code or link within the token', (t) => {
    const editor = session(t, [
        {
            type: 'paragraph',
            content: [
                { type: 'text', text: ':ro', marks: [{ type: 'bold' }] },
                { type: 'text', text: 'cket' },
            ],
        },
    ]);
    caret(editor);
    assert.equal(findEmojiTrigger(editor.state).query, 'rocket');
    assert.equal(choose(editor, 'rocket'), true);
    assert.equal(editor.state.doc.textContent, '🚀');
    for (const type of ['code', 'link']) {
        const marked = session(t, [
            {
                type: 'paragraph',
                content: [
                    {
                        type: 'text',
                        text: ':ro',
                        marks: [{ type, ...(type === 'link' ? { attrs: { href: 'https://example.test' } } : {}) }],
                    },
                    { type: 'text', text: 'cket' },
                ],
            },
        ]);
        caret(marked);
        assert.equal(findEmojiTrigger(marked.state), null);
    }
});

test('completion works in table cells, nested list items, headings and callouts', (t) => {
    const leaf = { type: 'paragraph', content: [{ type: 'text', text: ':tada' }] };
    for (const node of [
        { type: 'heading', attrs: { level: 2 }, content: leaf.content },
        { type: 'bulletList', content: [{ type: 'listItem', content: [leaf] }] },
        { type: 'table', content: [{ type: 'tableRow', content: [{ type: 'tableCell', content: [leaf] }] }] },
        { type: 'callout', attrs: { tone: 'tip' }, content: [leaf] },
    ]) {
        const editor = session(t, [node]);
        let pos;
        editor.state.doc.descendants((child, start) => {
            if (child.isText) pos = start + child.text.length;
        });
        caret(editor, pos);
        assert.equal(choose(editor, 'tada'), true);
        assert.equal(editor.state.doc.textContent, '🎉');
        assert.equal(editor.state.doc.firstChild.type.name, node.type);
    }
});

test('stale triggers, changed selections, locked editors and invalid emoji IDs never alter content or history', (t) => {
    const editor = session(t);
    caret(editor);
    const trigger = findEmojiTrigger(editor.state);
    assert.equal(choose(editor, 'invalid_emoji', trigger), false);
    assert.equal(undoDepth(editor.state), 0);
    editor.setEditable(false, false);
    assert.equal(choose(editor, 'smile', trigger), false);
    editor.setEditable(true, false);
    caret(editor, 1);
    assert.equal(choose(editor, 'smile', trigger), false);
    assert.equal(undoDepth(editor.state), 0);
    caret(editor);
    editor.commands.command(({ tr }) => {
        tr.insertText('x');
        return true;
    });
    const changed = editor.getJSON();
    const depth = undoDepth(editor.state);
    assert.equal(choose(editor, 'smile', trigger), false);
    assert.deepEqual(editor.getJSON(), changed);
    assert.equal(undoDepth(editor.state), depth);
});

test('typing a closing colon converts a known shortcode and undo restores its complete literal form', (t) => {
    const editor = session(t, [p('Launch :rocket')]);
    caret(editor);
    const pos = editor.state.selection.from;
    assert.equal(completeEmojiInput(editor, pos, pos, ':'), true);
    assert.equal(editor.state.doc.textContent, 'Launch 🚀');
    assert.equal(editor.commands.undo(), true);
    assert.equal(editor.state.doc.textContent, 'Launch :rocket:');
    assert.equal(editor.commands.redo(), true);
    assert.equal(editor.state.doc.textContent, 'Launch 🚀');
});

test('typed closing-colon completion preserves marks and recognizes shortcode aliases', (t) => {
    const editor = session(t, [
        { type: 'paragraph', content: [{ type: 'text', text: ':thumbsup', marks: [{ type: 'italic' }] }] },
    ]);
    caret(editor);
    const pos = editor.state.selection.from;
    assert.equal(completeEmojiInput(editor, pos, pos, ':'), true);
    assert.equal(editor.state.doc.textContent, '👍');
    assert.deepEqual(
        editor.state.doc.firstChild.firstChild.marks.map((mark) => mark.type.name),
        ['italic'],
    );
    assert.equal(editor.commands.undo(), true);
    assert.equal(editor.state.doc.textContent, ':thumbsup:');
});

test('loading, moving over, or pasting a shortcode never converts it automatically', (t) => {
    const editor = session(t, [p(':rocket:')]);
    caret(editor);
    assert.equal(editor.state.doc.textContent, ':rocket:');
    assert.equal(findEmojiTrigger(editor.state).complete, true);
    caret(editor, 1);
    caret(editor);
    assert.equal(editor.state.doc.textContent, ':rocket:');
    const before = editor.getJSON();
    const pos = editor.state.selection.from;
    assert.equal(completeEmojiInput(editor, pos, pos, ':smile:'), false);
    assert.deepEqual(editor.getJSON(), before);
    assert.equal(undoDepth(editor.state), 0);
});

test('unknown closing-colon text, readonly input and stale IME selection are left to normal typing', (t) => {
    const editor = session(t, [p(':not_an_emoji')]);
    caret(editor);
    const pos = editor.state.selection.from;
    const original = editor.getJSON();
    assert.equal(completeEmojiInput(editor, pos, pos, ':'), false);
    assert.deepEqual(editor.getJSON(), original);
    assert.equal(undoDepth(editor.state), 0);
    const known = session(t, [p(':smile')]);
    caret(known);
    known.setEditable(false, false);
    const at = known.state.selection.from;
    assert.equal(completeEmojiInput(known, at, at, ':'), false);
    known.setEditable(true, false);
    assert.equal(completeEmojiInput(known, at - 1, at, ':'), false);
    assert.equal(known.state.doc.textContent, ':smile');
});

test('real hard breaks create a trigger boundary while inline leaf content cannot be crossed', (t) => {
    const editor = session(t, [
        {
            type: 'paragraph',
            content: [{ type: 'text', text: 'Before' }, { type: 'hardBreak' }, { type: 'text', text: ':rocket' }],
        },
    ]);
    caret(editor);
    assert.deepEqual(findEmojiTrigger(editor.state), { from: 8, to: 15, query: 'rocket', complete: false });
    assert.equal(choose(editor, 'rocket'), true);
    assert.equal(editor.state.doc.firstChild.child(1).type.name, 'hardBreak');
    assert.equal(editor.state.doc.firstChild.lastChild.text, '🚀');
    const split = session(t, [
        {
            type: 'paragraph',
            content: [{ type: 'text', text: ':ro' }, { type: 'hardBreak' }, { type: 'text', text: 'cket' }],
        },
    ]);
    caret(split);
    assert.equal(findEmojiTrigger(split.state), null);
});

test('a typed closing colon stays handled when another plugin changes the trigger after dispatch', (t) => {
    const editor = session(t, [p(':rocket')]);
    caret(editor);
    editor.registerPlugin(
        new Plugin({
            appendTransaction(transactions, oldState, newState) {
                if (transactions.some((tr) => tr.docChanged) && newState.doc.textContent === ':rocket:') {
                    return newState.tr.insertText('x', newState.selection.from);
                }
            },
        }),
    );
    const pos = editor.state.selection.from;
    assert.equal(completeEmojiInput(editor, pos, pos, ':'), true);
    assert.equal(editor.state.doc.textContent, ':rocket:x');
});
