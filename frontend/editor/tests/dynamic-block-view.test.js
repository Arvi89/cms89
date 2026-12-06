import { test } from 'node:test';
import assert from 'node:assert/strict';
import { GlobalWindow } from 'happy-dom';
import { Editor } from '@tiptap/core';
import { contentExtensions } from '../core/extensions.js';
import { insertDynamicBlock, updateDynamicBlock, canInsertDynamicBlock } from '../core/dynamic-block.js';
import { createBlogPostsBlock } from '../../cms/blog-blocks.js';

function mountedEditor(t, definition, settings) {
    const window = new GlobalWindow({ url: 'https://cms.test/admin/editor' });
    const globals = new Map();
    const install = (name, value) => {
        globals.set(name, Object.getOwnPropertyDescriptor(globalThis, name));
        Object.defineProperty(globalThis, name, { configurable: true, writable: true, value });
    };
    install('window', window);
    for (const name of [
        'document',
        'navigator',
        'HTMLElement',
        'Element',
        'Node',
        'Text',
        'DocumentFragment',
        'MutationObserver',
        'ResizeObserver',
        'DOMParser',
        'Range',
        'Event',
        'KeyboardEvent',
    ])
        install(name, window[name]);
    for (const name of ['requestAnimationFrame', 'cancelAnimationFrame', 'getComputedStyle', 'getSelection'])
        install(name, window[name].bind(window));
    install('innerHeight', window.innerHeight);
    install('innerWidth', window.innerWidth);
    const target = window.document.createElement('div');
    window.document.body.append(target);
    const editor = new Editor({
        element: target,
        extensions: contentExtensions({ customBlocks: [definition] }),
        content: {
            type: 'doc',
            content: [{ type: 'dynamicBlock', attrs: { name: definition.name, settings } }, { type: 'paragraph' }],
        },
    });
    t.after(async () => {
        editor.destroy();
        await window.happyDOM.close();
        for (const [name, descriptor] of globals) {
            if (descriptor) Object.defineProperty(globalThis, name, descriptor);
            else delete globalThis[name];
        }
    });
    return { editor, target, window };
}
function choose(target, window, key, value) {
    const select = target.querySelector('select[data-setting="' + key + '"]');
    assert.ok(select, 'Mounted select exists: ' + key);
    select.value = value;
    select.dispatchEvent(new window.Event('change', { bubbles: true }));
    return select;
}

test('clearing mounted blog filters stores null values accepted by the server', (t) => {
    const category = 'a'.repeat(32),
        tag = 'b'.repeat(32);
    const definition = createBlogPostsBlock([
        { id: category, type: 'category', name: 'News' },
        { id: tag, type: 'tag', name: 'PHP' },
    ]);
    const { editor, target, window } = mountedEditor(t, definition, {
        ...definition.defaults,
        categoryId: category,
        tagId: tag,
    });
    assert.equal(target.querySelector('[data-setting="categoryId"]').value, category);
    assert.equal(target.querySelector('[data-setting="tagId"]').value, tag);
    choose(target, window, 'categoryId', '');
    choose(target, window, 'tagId', '');
    const settings = editor.getJSON().content[0].attrs.settings;
    assert.equal(settings.categoryId, null);
    assert.equal(settings.tagId, null);
    assert.equal(target.querySelector('[data-setting="categoryId"]').selectedOptions[0].textContent, 'All categories');
    assert.equal(target.querySelector('[data-setting="tagId"]').selectedOptions[0].textContent, 'All tags');
    choose(target, window, 'categoryId', category);
    assert.equal(editor.getJSON().content[0].attrs.settings.categoryId, category);
    assert.equal(editor.getJSON().content[0].attrs.settings.tagId, null);
});

test('an explicit null custom select value overrides a non-null default on refresh and reload', (t) => {
    const definition = {
        name: 'example.choice',
        label: 'Choice',
        defaults: { choice: 'chosen' },
        fields: [
            {
                key: 'choice',
                label: 'Choice',
                type: 'select',
                options: [
                    { value: null, label: 'None' },
                    { value: 'chosen', label: 'Chosen' },
                ],
            },
        ],
    };
    const { editor, target, window } = mountedEditor(t, definition, {});
    assert.equal(target.querySelector('select').value, 'chosen');
    choose(target, window, 'choice', '');
    assert.equal(editor.getJSON().content[0].attrs.settings.choice, null);
    assert.equal(target.querySelector('select').value, '');
    const saved = editor.getJSON();
    editor.commands.setContent(saved);
    assert.equal(target.querySelector('select').selectedOptions[0].textContent, 'None');
    assert.equal(editor.getJSON().content[0].attrs.settings.choice, null);
});

test('blog pagination defaults on for existing blocks and an explicit off setting survives reload', (t) => {
    const definition = createBlogPostsBlock();
    const { editor, target, window } = mountedEditor(t, definition, { pageSize: 3 });
    let pagination = target.querySelector('input[data-setting="showPagination"]');
    assert.ok(pagination);
    assert.equal(pagination.checked, true);
    assert.equal(pagination.closest('label').textContent, 'Show pagination');
    assert.equal(target.querySelector('input[data-setting="pageSize"]').closest('label').textContent, 'Posts to show');
    pagination.checked = false;
    pagination.dispatchEvent(new window.Event('change', { bubbles: true }));
    const saved = editor.getJSON();
    assert.equal(saved.content[0].attrs.settings.showPagination, false);
    assert.match(target.querySelector('.blog-feed-example-note').textContent, /latest 3 posts; pagination is off/);
    editor.commands.setContent(saved);
    pagination = target.querySelector('input[data-setting="showPagination"]');
    assert.equal(pagination.checked, false);
    assert.equal(editor.getJSON().content[0].attrs.settings.pageSize, 3);
    pagination.checked = true;
    pagination.dispatchEvent(new window.Event('change', { bubbles: true }));
    assert.equal(editor.getJSON().content[0].attrs.settings.showPagination, true);
    assert.doesNotMatch(target.querySelector('.blog-feed-example-note').textContent, /pagination is off/);
});

test('blog cards follow the theme by default and equal cards survive save and reload with a category filter', (t) => {
    const category = 'a'.repeat(32);
    const definition = createBlogPostsBlock([{ id: category, type: 'category', name: 'Tech' }]);
    const { editor, target, window } = mountedEditor(t, definition, { categoryId: category, pageSize: 3 });
    let layout = target.querySelector('select[data-setting="cardLayout"]');
    assert.ok(layout);
    assert.equal(layout.value, 'theme');
    assert.match(layout.closest('label').textContent, /^Card layout/);
    assert.deepEqual(
        [...layout.options].map((option) => option.textContent),
        ['Theme default', 'Equal cards'],
    );
    choose(target, window, 'cardLayout', 'equal');
    const saved = editor.getJSON();
    assert.equal(saved.content[0].attrs.settings.cardLayout, 'equal');
    assert.equal(saved.content[0].attrs.settings.categoryId, category);
    assert.match(
        target.querySelector('.blog-feed-example-note').textContent,
        /Equal cards; theme styling is shown in Preview/,
    );
    editor.commands.setContent(saved);
    layout = target.querySelector('select[data-setting="cardLayout"]');
    assert.equal(layout.value, 'equal');
    assert.equal(editor.getJSON().content[0].attrs.settings.pageSize, 3);
    choose(target, window, 'cardLayout', 'theme');
    assert.equal(editor.getJSON().content[0].attrs.settings.cardLayout, 'theme');
    assert.doesNotMatch(target.querySelector('.blog-feed-example-note').textContent, /Equal cards; theme styling/);
});

test('additional feeds default to fixed selections and only one can paginate', (t) => {
    const { editor } = mountedEditor(t, createBlogPostsBlock(), { pageSize: 2 });
    assert.equal(canInsertDynamicBlock(editor, 'blog.posts'), true);
    editor.commands.setTextSelection(editor.state.doc.content.size - 1);
    assert.equal(editor.commands.command(insertDynamicBlock('blog.posts', { categoryId: 'a'.repeat(32) })), true);
    let feeds = [];
    editor.state.doc.descendants((node, pos) => {
        if (node.type.name === 'dynamicBlock') feeds.push({ node, pos });
    });
    assert.equal(feeds.length, 2);
    assert.equal(feeds[1].node.attrs.settings.showPagination, false);
    assert.equal(feeds[1].node.attrs.settings.categoryId, 'a'.repeat(32));
    assert.equal(editor.commands.command(updateDynamicBlock(feeds[1].pos, { showPagination: true })), false);
    assert.equal(editor.state.doc.nodeAt(feeds[1].pos).attrs.settings.showPagination, false);
    assert.equal(editor.commands.command(updateDynamicBlock(feeds[0].pos, { showPagination: false })), true);
    assert.equal(editor.commands.command(updateDynamicBlock(feeds[1].pos, { showPagination: true })), true);
    assert.equal(editor.state.doc.nodeAt(feeds[1].pos).attrs.settings.showPagination, true);
});

test('a nested feed inserts in its column and cannot bypass the document pagination budget', (t) => {
    const { editor } = mountedEditor(t, createBlogPostsBlock(), { showPagination: false });
    editor.commands.setContent({
        type: 'doc',
        content: [
            {
                type: 'section',
                content: [
                    {
                        type: 'columns',
                        content: [
                            {
                                type: 'column',
                                content: [
                                    {
                                        type: 'dynamicBlock',
                                        attrs: { name: 'blog.posts', settings: { showPagination: true } },
                                    },
                                    { type: 'paragraph' },
                                ],
                            },
                            { type: 'column', content: [{ type: 'paragraph' }] },
                        ],
                    },
                ],
            },
        ],
    });
    let lastParagraph = 0;
    editor.state.doc.descendants((node, pos, parent) => {
        if (node.type.name === 'paragraph' && parent.type.name === 'column') lastParagraph = pos + 1;
    });
    editor.commands.setTextSelection(lastParagraph);
    assert.equal(editor.commands.command(insertDynamicBlock('blog.posts')), true);
    const feeds = [];
    editor.state.doc.descendants((node, pos) => {
        if (node.type.name === 'dynamicBlock') feeds.push({ node, pos });
    });
    assert.equal(feeds.length, 2);
    assert.equal(editor.state.doc.resolve(feeds[1].pos).parent.type.name, 'column');
    assert.equal(feeds[1].node.attrs.settings.showPagination, false);
    const before = editor.getJSON();
    assert.equal(editor.commands.command(updateDynamicBlock(feeds[1].pos, { showPagination: true })), false);
    assert.deepEqual(editor.getJSON(), before);
});

test('text and textarea settings use bounded native controls and persist their exact content', (t) => {
    const definition = {
        name: 'example.message',
        label: 'Message',
        defaults: { title: 'Hello', message: '' },
        fields: [
            { key: 'title', label: 'Title', type: 'text', maxLength: 12 },
            { key: 'message', label: 'Message', type: 'textarea', maxLength: 60 },
        ],
    };
    const { editor, target, window } = mountedEditor(t, definition, {});
    const title = target.querySelector('input[data-setting="title"]');
    const message = target.querySelector('textarea[data-setting="message"]');
    assert.equal(title.maxLength, 12);
    assert.equal(message.maxLength, 60);
    title.value = 'Contact';
    title.dispatchEvent(new window.Event('change', { bubbles: true }));
    message.value = 'One line\nAnother <example>';
    message.dispatchEvent(new window.Event('change', { bubbles: true }));
    let saved = editor.getJSON();
    assert.deepEqual(saved.content[0].attrs.settings, { title: 'Contact', message: 'One line\nAnother <example>' });
    title.value = 'This is beyond twelve characters';
    title.dispatchEvent(new window.Event('change', { bubbles: true }));
    assert.equal(title.value, 'Contact');
    assert.deepEqual(editor.getJSON(), saved);
    editor.commands.setContent(saved);
    assert.equal(target.querySelector('textarea').value, 'One line\nAnother <example>');
    editor.setEditable(false);
    assert.equal(target.querySelector('textarea').disabled, true);
    assert.equal(target.querySelector('input[data-setting="title"]').disabled, true);
});
