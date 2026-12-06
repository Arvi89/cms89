import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MediaUploadQueue } from './upload-queue.js';
import { createMediaClient } from './media-client.js';
const file = (name, type = 'image/png', size = 100) => ({ name, type, size });
const keys = () => {
    let i = 0;
    return () => String(++i).padStart(32, '0');
};

test('a partial upload retries only failed files and reuses their request key', async () => {
    const attempts = [],
        saved = [],
        states = [];
    let fail = true;
    const queue = new MediaUploadQueue({
        makeKey: keys(),
        onItem: (item) => saved.push(item.id),
        onState: (state) => states.push(state),
        upload: async (file, _folder, options) => {
            attempts.push({ name: file.name, key: options.uploadKey });
            if (file.name === 'two.png' && fail) throw new Error('Response was lost');
            return { id: file.name };
        },
    });
    const first = await queue.start([file('one.png'), file('two.png'), file('three.png')], { folderId: 'folder' });
    assert.equal(first.saved, 2);
    assert.equal(first.failed, 1);
    assert.deepEqual(saved, ['one.png', 'three.png']);
    fail = false;
    const retry = await queue.retry();
    assert.equal(retry.saved, 3);
    assert.equal(retry.failed, 0);
    assert.deepEqual(
        attempts.map((item) => item.name),
        ['one.png', 'two.png', 'three.png', 'two.png'],
    );
    assert.equal(attempts[1].key, attempts[3].key);
    assert.equal(new Set(attempts.slice(0, 3).map((item) => item.key)).size, 3);
    assert.ok(states.some((state) => state.running && state.items.some((item) => item.status === 'uploading')));
});

test('stopping keeps completed files and resumes the interrupted and waiting files', async () => {
    const attempts = [],
        saved = [];
    let interrupt;
    const queue = new MediaUploadQueue({
        makeKey: keys(),
        onItem: (item) => saved.push(item.id),
        upload: async (file, _folder, { signal, uploadKey }) => {
            attempts.push({ name: file.name, key: uploadKey });
            if (file.name === 'two.png' && attempts.length === 2)
                return new Promise((_resolve, reject) => {
                    interrupt = () => queue.stop();
                    signal.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError')), {
                        once: true,
                    });
                });
            return { id: file.name };
        },
    });
    const pending = queue.start([file('one.png'), file('two.png'), file('three.png')]);
    while (!interrupt) await new Promise((resolve) => setTimeout(resolve, 0));
    interrupt();
    const stopped = await pending;
    assert.deepEqual(
        stopped.items.map((item) => item.status),
        ['saved', 'stopped', 'queued'],
    );
    assert.deepEqual(saved, ['one.png']);
    await queue.retry();
    assert.deepEqual(saved, ['one.png', 'two.png', 'three.png']);
    assert.equal(attempts[1].key, attempts[2].key);
});

test('invalid files fail individually without blocking compatible files or offering pointless retries', async () => {
    const attempts = [];
    const queue = new MediaUploadQueue({
        makeKey: keys(),
        upload: async (file) => {
            attempts.push(file.name);
            return { id: file.name };
        },
    });
    const result = await queue.start(
        [file('large.png', 'image/png', 3000000), file('document.pdf', 'application/pdf'), file('fine.png')],
        { kind: 'image' },
    );
    assert.equal(result.failed, 2);
    assert.equal(result.saved, 1);
    assert.deepEqual(attempts, ['fine.png']);
    assert.ok(result.items.filter((item) => item.status === 'failed').every((item) => item.retryable === false));
    assert.equal(await queue.retry(), null);
});

test('session errors stop the remaining requests and disposal aborts without updating a removed view', async () => {
    const requests = [];
    const queue = new MediaUploadQueue({
        makeKey: keys(),
        upload: async (file) => {
            requests.push(file.name);
            throw Object.assign(new Error('Sign in again'), { status: 403 });
        },
    });
    const result = await queue.start([file('one.png'), file('two.png')]);
    assert.deepEqual(requests, ['one.png']);
    assert.deepEqual(
        result.items.map((item) => item.status),
        ['failed', 'queued'],
    );
    let signal,
        updates = 0;
    const removed = new MediaUploadQueue({
        makeKey: keys(),
        onState: () => updates++,
        upload: (_file, _folder, options) => {
            signal = options.signal;
            return new Promise((_resolve, reject) =>
                signal.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError')), {
                    once: true,
                }),
            );
        },
    });
    const pending = removed.start([file('one.png')]);
    const before = updates;
    removed.dispose();
    await pending;
    assert.equal(signal.aborted, true);
    assert.equal(updates, before);
});

test('upload results expose saved media without losing it when another file is retried', async () => {
    const attempts = [],
        states = [];
    let fail = true;
    const asset = {
        id: 'one',
        src: '/media/images/one.png',
        thumbnailSrc: '/media/images/one.png/sizes/320',
        kind: 'image',
        name: 'One',
    };
    const queue = new MediaUploadQueue({
        makeKey: keys(),
        onState: (state) => states.push(state),
        upload: async (file) => {
            attempts.push(file.name);
            if (file.name === 'two.png' && fail) throw new Error('Network unavailable');
            return file.name === 'one.png' ? asset : { ...asset, id: 'two', name: 'Two' };
        },
    });
    const first = await queue.start([file('one.png'), file('two.png')]);
    assert.deepEqual(first.items[0].media, asset);
    assert.equal(first.items[1].media, null);
    assert.ok(states.some((state) => state.running && state.items.every((item) => item.media === null)));
    fail = false;
    const retry = await queue.retry();
    assert.deepEqual(
        retry.items.map((item) => item.media.id),
        ['one', 'two'],
    );
    assert.deepEqual(attempts, ['one.png', 'two.png', 'two.png']);
    assert.equal(retry.items[0].media, first.items[0].media);
});

test('a followed login redirect stops the upload queue before its next file', async () => {
    const requests = [];
    const media = createMediaClient(
        { mediaUploadUrl: '/uploads', csrf: 'csrf' },
        {
            fetch: async (url, options) => {
                requests.push({ url, options });
                return {
                    ok: true,
                    status: 200,
                    redirected: true,
                    json: async () => {
                        throw new Error('Login HTML is not JSON');
                    },
                };
            },
        },
    );
    const queue = new MediaUploadQueue({
        makeKey: keys(),
        upload: (file, folder, options) => media.upload(new Blob([file.name], { type: file.type }), folder, options),
    });
    const result = await queue.start([file('one.png'), file('two.png')]);
    assert.equal(requests.length, 1);
    assert.equal(result.stopped, true);
    assert.equal(result.failed, 1);
    assert.equal(result.items[1].status, 'queued');
    assert.match(result.items[0].message, /session expired/);
    assert.equal(result.items[0].media, null);
});

test('explicit renewal resumes the original upload keys only for the same signed-in account', async () => {
    const requests = [];
    let signedIn = false;
    const config = {
        mediaUploadUrl: '/uploads',
        mediaSessionUrl: '/session',
        mediaAccountId: 'original',
        csrf: 'old-csrf',
    };
    const media = createMediaClient(config, {
        fetch: async (url, options) => {
            requests.push({ url, key: options.body?.get('uploadKey'), csrf: options.headers['X-CSRF-Token'] });
            if (url === '/session')
                return { ok: true, status: 200, json: async () => ({ accountId: 'original', csrf: 'new-csrf' }) };
            if (!signedIn) return { ok: false, status: 401, json: async () => ({}) };
            return { ok: true, status: 201, json: async () => ({ item: { id: options.body.get('uploadKey') } }) };
        },
    });
    const queue = new MediaUploadQueue({
        makeKey: keys(),
        upload: (file, folder, options) => media.upload(new Blob([file.name], { type: file.type }), folder, options),
    });
    const paused = await queue.start([file('one.png'), file('two.png')]);
    assert.equal(paused.stopped, true);
    assert.equal(paused.saved, 0);
    signedIn = true;
    await media.refreshSession();
    const result = await queue.retry();
    assert.equal(result.saved, 2);
    assert.deepEqual(
        requests.map((item) => item.url),
        ['/uploads', '/session', '/uploads', '/uploads'],
    );
    assert.equal(requests[0].key, requests[2].key);
    assert.equal(requests[2].csrf, 'new-csrf');
    assert.equal(requests[3].csrf, 'new-csrf');
});
