import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Editor } from '@tiptap/core';
import { NodeSelection } from '@tiptap/pm/state';
import { history } from '@tiptap/pm/history';
import { contentExtensions } from '../core/extensions.js';
import { actionsForSurface, getAction, canRunAction, runAction, createActionContext } from '../core/actions.js';
import { moveBlock } from '../core/block-actions.js';
import { updateDynamicBlock } from '../core/dynamic-block.js';

const p = (text) => ({ type: 'paragraph', ...(text ? { content: [{ type: 'text', text }] } : {}) });
const definition = {
    name: 'example.feed',
    label: 'Example feed',
    defaults: { layout: 'grid', columns: 3 },
    maxInstances: 1,
};
const dynamic = () => ({
    type: 'dynamicBlock',
    attrs: { name: 'example.feed', settings: { layout: 'grid', columns: 3 } },
});
function session(t, nodes, customBlocks = [definition]) {
    const editor = new Editor({
        element: null,
        extensions: contentExtensions({ customBlocks }),
        content: { type: 'doc', content: nodes },
    });
    editor.registerPlugin(history());
    t.after(() => editor.destroy());
    return editor;
}
const run = (editor, id, context = null) => runAction(editor, id, context, {}, { focus: false });

test('custom action lookup is scoped per editor and surfaces only offer insertion in block menus', (t) => {
    const first = session(t, [p()]);
    const other = session(t, [p()], []);
    assert.ok(getAction('dynamic:example.feed', first));
    assert.equal(getAction('dynamic:example.feed', other), undefined);
    assert.equal(getAction('dynamic:example.feed'), undefined);
    for (const surface of ['slash', 'toolbar'])
        assert.ok(actionsForSurface(surface, 'feed', first).some((action) => action.id === 'dynamic:example.feed'));
    assert.ok(!actionsForSurface('selection', '', first).some((action) => action.id.startsWith('dynamic:')));
    assert.equal(run(first, 'dynamic:example.feed'), true);
    assert.equal(first.state.doc.firstChild.type.name, 'dynamicBlock');
    assert.equal(canRunAction(first, 'dynamic:example.feed'), false);
    assert.equal(run(other, 'dynamic:example.feed'), false);
});

test('nested insertions promote dynamic blocks after the complete root list and keep undo atomic', (t) => {
    const list = { type: 'bulletList', content: [{ type: 'listItem', content: [p('First')] }] };
    const editor = session(t, [list, p('After')]);
    const before = editor.getJSON();
    editor.commands.setTextSelection(4);
    assert.equal(run(editor, 'dynamic:example.feed'), true);
    assert.equal(editor.state.doc.child(0).type.name, 'bulletList');
    assert.equal(editor.state.doc.child(1).type.name, 'dynamicBlock');
    assert.equal(editor.state.doc.child(2).type.name, 'paragraph');
    assert.equal(editor.state.doc.child(3).textContent, 'After');
    editor.commands.undo();
    assert.deepEqual(editor.getJSON(), before);
});

test('custom blocks move as a whole and duplicate checks honor feature-specific instance caps', (t) => {
    const editor = session(t, [dynamic(), p('After')]);
    const context = createActionContext({ ...editor.state, selection: NodeSelection.create(editor.state.doc, 0) });
    assert.equal(canRunAction(editor, 'blockDuplicate', context), false);
    assert.equal(run(editor, 'blockDuplicate', context), false);
    editor.commands.command(moveBlock(0, 2));
    assert.equal(editor.state.doc.lastChild.type.name, 'dynamicBlock');
    assert.deepEqual(editor.state.doc.lastChild.attrs.settings, { layout: 'grid', columns: 3 });
    editor.commands.undo();
    assert.equal(editor.state.doc.firstChild.type.name, 'dynamicBlock');
});

test('the tenth live block can be inserted and edited while an eleventh is rejected', (t) => {
    const editor = session(
        t,
        [...Array.from({ length: 9 }, dynamic), p('After')],
        [{ ...definition, maxInstances: 10 }],
    );
    editor.commands.setTextSelection(editor.state.doc.content.size - 1);
    assert.equal(canRunAction(editor, 'dynamic:example.feed'), true);
    assert.equal(run(editor, 'dynamic:example.feed'), true);
    const count = () => {
        let total = 0;
        editor.state.doc.descendants((node) => {
            if (node.type.name === 'dynamicBlock') total++;
        });
        return total;
    };
    assert.equal(count(), 10);
    assert.equal(canRunAction(editor, 'dynamic:example.feed'), false);
    assert.equal(run(editor, 'dynamic:example.feed'), false);
    assert.equal(editor.commands.command(updateDynamicBlock(0, { layout: 'list' })), true);
    assert.equal(editor.state.doc.firstChild.attrs.settings.layout, 'list');
    assert.equal(count(), 10);
    editor.commands.undo();
    assert.equal(editor.state.doc.firstChild.attrs.settings.layout, 'grid');
    editor.commands.undo();
    assert.equal(count(), 9);
});
