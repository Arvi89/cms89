import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SaveQueue } from './save-queue.js';
import { slugify } from './page-utils.js';
import { safeLink, matchingBlocks } from '../editor/core/blocks.js';

test('in-flight edits are serialized with the new server version', async () => {
    let content = 'initial';
    const sent = [];
    let release;
    const queue = new SaveQueue({
        read: () => ({ content }),
        version: 1,
        send: async (payload) => {
            sent.push(payload);
            if (sent.length === 1)
                await new Promise((resolve) => {
                    release = resolve;
                });
            return { version: payload.version + 1 };
        },
    });
    content = 'first';
    const first = queue.flush();
    content = 'second';
    assert.equal(queue.flush(), first);
    release();
    await first;
    assert.deepEqual(
        sent.map((row) => [row.content, row.version]),
        [
            ['first', 1],
            ['second', 2],
        ],
    );
    assert.equal(queue.dirty, false);
});

test('a prefilled new draft starts unsaved and saves once', async () => {
    const sent = [];
    const queue = new SaveQueue({
        read: () => ({ title: 'Event calendar' }),
        version: 0,
        unsaved: true,
        send: async (payload) => {
            sent.push(payload);
            return { version: payload.version + 1 };
        },
    });
    assert.equal(queue.dirty, true);
    await queue.flush();
    assert.deepEqual(sent, [{ title: 'Event calendar', version: 0 }]);
    assert.equal(queue.dirty, false);
});

test('failed saves keep the dirty draft and are retryable', async () => {
    let content = 'initial';
    let fail = true;
    const queue = new SaveQueue({
        read: () => ({ content }),
        version: 1,
        send: async () => {
            if (fail) throw new Error('Offline');
            return { version: 2 };
        },
    });
    content = 'unsaved';
    await assert.rejects(queue.flush(), /Offline/);
    assert.equal(queue.dirty, true);
    assert.equal(queue.version, 1);
    fail = false;
    await queue.flush();
    assert.equal(queue.dirty, false);
});

test('a stale version blocks further autosaves', async () => {
    let content = 'initial';
    let calls = 0;
    const queue = new SaveQueue({
        read: () => ({ content }),
        version: 1,
        send: async () => {
            calls++;
            throw Object.assign(new Error('Conflict'), { status: 409 });
        },
    });
    content = 'local';
    await assert.rejects(queue.flush(), /Conflict/);
    await assert.rejects(queue.flush(), /Resolve/);
    assert.equal(calls, 1);
    assert.equal(queue.dirty, true);
});

test('block discovery and safe URLs match the editor schema', () => {
    assert.equal(slugify('Écrire une belle page!'), 'ecrire-une-belle-page');
    assert.deepEqual(
        matchingBlocks('heading').map((block) => block.id),
        ['heading1', 'heading2', 'heading3'],
    );
    for (const link of ['https://example.com', 'http://example.com/a', '/about', '#intro', 'mailto:a@example.com'])
        assert.equal(safeLink(link), true);
    for (const link of ['javascript:alert(1)', '//example.com', 'data:text/html,x', 'https://x\\y', ' https://x'])
        assert.equal(safeLink(link), false);
});
