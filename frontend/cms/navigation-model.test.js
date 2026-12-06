import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
    flattenMenu,
    moveMenuItem,
    moveMenuSibling,
    removeMenuItem,
    updateMenuItem,
    parentChoices,
} from './navigation-model.js';

const item = (id, children = []) => ({ id, label: id, type: 'group', target: null, children });

test('reordering moves a whole branch and leaves the original tree untouched', () => {
    const original = [item('a', [item('b')]), item('c'), item('d')];
    const changed = moveMenuSibling(original, 'a', 1);
    assert.deepEqual(
        changed.map((row) => row.id),
        ['c', 'a', 'd'],
    );
    assert.equal(changed[1].children[0].id, 'b');
    assert.deepEqual(
        original.map((row) => row.id),
        ['a', 'c', 'd'],
    );
    assert.equal(moveMenuSibling(original, 'a', -1), original);
});

test('moving an item between parents preserves descendants and depth', () => {
    const original = [item('a', [item('b')]), item('c')];
    const changed = moveMenuItem(original, 'a', 'c');
    assert.deepEqual(
        flattenMenu(changed).map((row) => [row.id, row.depth, row.parentId]),
        [
            ['c', 0, null],
            ['a', 1, 'c'],
            ['b', 2, 'a'],
        ],
    );
});

test('cycles, missing targets, invalid insertion points and excessive depth cannot change a menu', () => {
    const original = [item('a', [item('b', [item('c')])]), item('d')];
    for (const [id, parent, before] of [
        ['a', 'c'],
        ['b', 'b'],
        ['a', 'missing'],
        ['d', 'c'],
        ['a', null, 'missing'],
        ['missing', null],
    ]) {
        assert.equal(moveMenuItem(original, id, parent, before), original);
    }
    assert.ok(!parentChoices(original, 'a').some((row) => ['a', 'b', 'c', 'd'].includes(row.id)));
});

test('updating a label keeps stable destinations, and removing a group removes its subtree', () => {
    const original = [
        item('a', [{ id: 'b', type: 'page', target: 'stable-page-id', label: 'Old title', children: [] }]),
        item('c'),
    ];
    const changed = updateMenuItem(original, 'b', { label: 'Navigation label' });
    assert.equal(changed[0].children[0].target, 'stable-page-id');
    assert.equal(changed[0].children[0].label, 'Navigation label');
    assert.equal(original[0].children[0].label, 'Old title');
    assert.deepEqual(
        removeMenuItem(changed, 'a').map((row) => row.id),
        ['c'],
    );
});
