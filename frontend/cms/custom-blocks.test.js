import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Editor } from '@tiptap/core';
import { contentExtensions } from '../editor/core/extensions.js';
import { createCustomBlocks } from './custom-blocks.js';
import { insertDynamicBlock, canInsertDynamicBlock } from '../editor/core/dynamic-block.js';

const contact = {
    name: 'contact.form',
    plugin: 'contact-form',
    label: 'Contact form',
    description: 'Send a message',
    defaults: {},
    fields: [],
    maxInstances: 1,
};
function session(t, config, nodes = [{ type: 'paragraph' }]) {
    const editor = new Editor({
        element: null,
        extensions: contentExtensions({ customBlocks: createCustomBlocks(config) }),
        content: { type: 'doc', content: nodes },
    });
    t.after(() => editor.destroy());
    return editor;
}

test('the server catalog controls availability, including an explicitly empty catalog', (t) => {
    const enabled = session(t, { customBlocks: [contact] });
    assert.equal(canInsertDynamicBlock(enabled, 'contact.form'), true);
    assert.equal(enabled.commands.command(insertDynamicBlock('contact.form')), true);
    assert.equal(canInsertDynamicBlock(enabled, 'contact.form'), false);
    assert.deepEqual({ ...enabled.getJSON().content[0].attrs }, { name: 'contact.form', settings: {} });
    const disabled = session(t, { customBlocks: [] });
    assert.equal(canInsertDynamicBlock(disabled, 'contact.form'), false);
    assert.equal(canInsertDynamicBlock(disabled, 'blog.posts'), false);
    assert.equal(disabled.commands.command(insertDynamicBlock('contact.form')), false);
});

test('posts accept installed plugin blocks but not the ones that belong only on pages', (t) => {
    const calendar = {
        name: 'events.calendar',
        plugin: 'events',
        label: 'Calendar',
        defaults: {},
        fields: [],
        maxInstances: 1,
    };
    const contactOnPages = { ...contact, pagesOnly: true };
    const definitions = createCustomBlocks({
        contentType: 'post',
        customBlocks: [{ name: 'blog.posts', label: 'Posts', pagesOnly: true }, contactOnPages, calendar],
    });
    assert.deepEqual(
        definitions.map((block) => block.name),
        ['events.calendar'],
    );
    assert.deepEqual(createCustomBlocks({ contentType: 'post' }), []);
    const editor = session(t, { contentType: 'post', customBlocks: [contactOnPages, calendar] });
    assert.equal(canInsertDynamicBlock(editor, 'contact.form'), false);
    assert.equal(editor.commands.command(insertDynamicBlock('events.calendar')), true);
    const page = session(t, { customBlocks: [contactOnPages] });
    assert.equal(page.commands.command(insertDynamicBlock('contact.form')), true);
});

test('registered blog metadata retains taxonomy selectors and pagination behavior', (t) => {
    const category = 'a'.repeat(32);
    const config = {
        taxonomyTerms: [{ id: category, type: 'category', name: 'Tech' }],
        customBlocks: [
            {
                name: 'blog.posts',
                label: 'Latest writing',
                maxInstances: 10,
                defaults: { pageSize: 3 },
                fields: [{ key: 'pageSize', label: 'Count', type: 'number', min: 1, max: 24 }],
            },
        ],
    };
    const [definition] = createCustomBlocks(config);
    assert.equal(definition.label, 'Latest writing');
    assert.equal(definition.fields.find((field) => field.key === 'pageSize').label, 'Count');
    assert.deepEqual(definition.fields.find((field) => field.key === 'categoryId').options, [
        { value: null, label: 'All categories' },
        { value: category, label: 'Tech' },
    ]);
    assert.equal(typeof definition.renderPreview, 'function');
    const editor = session(t, config);
    assert.equal(editor.commands.command(insertDynamicBlock('blog.posts')), true);
    editor.commands.setTextSelection(editor.state.doc.content.size - 1);
    assert.equal(editor.commands.command(insertDynamicBlock('blog.posts')), true);
    assert.deepEqual(
        editor
            .getJSON()
            .content.filter((node) => node.type === 'dynamicBlock')
            .map((node) => node.attrs.settings.showPagination),
        [true, false],
    );
});

test('older CMS configurations keep the existing blog block registration', () => {
    assert.deepEqual(
        createCustomBlocks().map((block) => block.name),
        ['blog.posts'],
    );
});
