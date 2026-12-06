import { test } from 'node:test';
import assert from 'node:assert/strict';
import { menuPosition } from '../core/menu-position.js';

test('menus open below a trigger when there is enough room', () => {
    assert.deepEqual(
        menuPosition({ left: 100, top: 70, bottom: 102 }, { width: 216, height: 190 }, { width: 800, height: 600 }),
        { x: 100, y: 108 },
    );
});
test('menus near the bottom open above the trigger instead of hiding actions', () => {
    assert.deepEqual(
        menuPosition({ left: 100, top: 540, bottom: 572 }, { width: 216, height: 190 }, { width: 800, height: 600 }),
        { x: 100, y: 344 },
    );
});
test('menus stay inside the viewport at either horizontal edge', () => {
    assert.equal(
        menuPosition({ left: 790, top: 70, bottom: 102 }, { width: 216, height: 190 }, { width: 800, height: 600 }).x,
        576,
    );
    assert.equal(
        menuPosition({ left: -40, top: 70, bottom: 102 }, { width: 216, height: 190 }, { width: 800, height: 600 }).x,
        8,
    );
});
test('a constrained viewport keeps the menu at its scrollable padded bounds', () => {
    assert.deepEqual(
        menuPosition({ left: 250, top: 80, bottom: 112 }, { width: 360, height: 420 }, { width: 320, height: 240 }),
        { x: 8, y: 8 },
    );
});
