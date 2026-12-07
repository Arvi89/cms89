import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createMediaClient } from './media-client.js';

const config = {
    csrf: 'csrf-token',
    mediaLibraryUrl: '/prefix/admin/editor/media',
    mediaFoldersUrl: '/prefix/admin/editor/media/folders',
    mediaFolderUrl: '/prefix/admin/editor/media/folders/{id}',
    mediaMoveUrl: '/prefix/admin/editor/media/items/{id}',
    mediaDeleteUrl: '/prefix/admin/editor/media/items/{id}/delete',
    imageUploadUrl: '/prefix/admin/editor/images',
};
const response = (data, status = 200) => ({
    ok: status >= 200 && status < 300,
    status,
    redirected: false,
    json: async () => data,
});

test('media client lists all/page/folder views and normalizes item and folder responses', async () => {
    const requests = [];
    const replies = [
        { items: [{ id: 'one' }], offset: 24, total: 25 },
        { folders: [{ id: 'folder' }] },
        { item: { id: 'one' } },
        { id: 'two' },
    ];
    const media = createMediaClient(config, {
        fetch: async (url, options) => {
            requests.push({ url, options });
            return response(replies.shift());
        },
    });
    assert.deepEqual(await media.list({ filter: { kind: 'page' }, pageId: 'page-1', search: ' summer ', offset: 24 }), {
        items: [{ id: 'one' }],
        offset: 24,
        total: 25,
    });
    assert.deepEqual(await media.folders(), [{ id: 'folder' }]);
    assert.deepEqual(await media.item('one'), { id: 'one' });
    assert.deepEqual(await media.item('two'), { id: 'two' });
    const url = new URL(requests[0].url, 'https://cms.test');
    assert.equal(url.pathname, config.mediaLibraryUrl);
    assert.equal(url.searchParams.get('contentType'), 'page');
    assert.equal(url.searchParams.get('contentId'), 'page-1');
    assert.equal(url.searchParams.get('search'), 'summer');
    assert.equal(url.searchParams.get('offset'), '24');
    assert.equal(requests[1].url, config.mediaFoldersUrl);
    assert.equal(requests[2].url, '/prefix/admin/editor/media/items/one');
    for (const { options } of requests) {
        assert.equal(options.credentials, 'same-origin');
        assert.equal(options.headers.Accept, 'application/json');
        assert.equal(options.headers['X-CSRF-Token'], 'csrf-token');
        assert.equal(options.signal.aborted, false);
    }
});

test('folder and move requests encode route IDs and send only their JSON payload', async () => {
    const requests = [];
    const media = createMediaClient(config, {
        fetch: async (url, options) => {
            requests.push({ url, options });
            return response({ id: 'saved' });
        },
    });
    assert.deepEqual(await media.createFolder('Editorial'), { id: 'saved' });
    await media.renameFolder('folder/1', 'Brand');
    await media.move('asset/1', null);
    assert.deepEqual(
        requests.map(({ url, options }) => ({ url, method: options.method, data: JSON.parse(options.body) })),
        [
            { url: config.mediaFoldersUrl, method: 'POST', data: { name: 'Editorial' } },
            { url: '/prefix/admin/editor/media/folders/folder%2F1', method: 'PUT', data: { name: 'Brand' } },
            { url: '/prefix/admin/editor/media/items/asset%2F1', method: 'PATCH', data: { folderId: null } },
        ],
    );
    assert.ok(requests.every(({ options }) => options.headers['Content-Type'] === 'application/json'));
});

test('delete requests send the item version and leave the folder request without a body', async () => {
    const requests = [];
    const media = createMediaClient(config, {
        fetch: async (url, options) => {
            requests.push({ url, options });
            return response({ deleted: true });
        },
    });
    assert.deepEqual(await media.deleteItem('asset/1', 4), { deleted: true });
    assert.deepEqual(await media.deleteFolder('folder/1'), { deleted: true });
    assert.equal(requests[0].url, '/prefix/admin/editor/media/items/asset%2F1/delete');
    assert.equal(requests[0].options.method, 'POST');
    assert.deepEqual(JSON.parse(requests[0].options.body), { version: 4 });
    assert.equal(requests[1].url, '/prefix/admin/editor/media/folders/folder%2F1');
    assert.equal(requests[1].options.method, 'DELETE');
    assert.equal(requests[1].options.body, undefined);
    assert.ok(requests.every(({ options }) => options.headers['X-CSRF-Token'] === 'csrf-token'));
});

test('uploads use multipart form data and leave content type boundaries to fetch', async () => {
    let sent;
    const media = createMediaClient(config, {
        fetch: async (url, options) => {
            sent = { url, options };
            return response({ item: { id: 'asset', folderId: 'brand' } }, 201);
        },
    });
    const file = new Blob(['image'], { type: 'image/png' });
    assert.deepEqual(await media.upload(file, 'brand'), { id: 'asset', folderId: 'brand' });
    assert.equal(sent.url, config.imageUploadUrl);
    assert.equal(sent.options.method, 'POST');
    assert.ok(sent.options.body instanceof FormData);
    assert.equal(sent.options.body.get('image').type, 'image/png');
    assert.equal(await sent.options.body.get('image').text(), 'image');
    assert.equal(sent.options.body.get('folderId'), 'brand');
    assert.equal(sent.options.headers['Content-Type'], undefined);
});

test('media errors retain validation/status messages and session expiry takes precedence', async () => {
    for (const [reply, message, status] of [
        [response({ message: 'Folder no longer exists.' }, 422), 'Folder no longer exists.', 422],
        [
            response({ violations: [{ title: 'Name is required.' }, { message: 'Try again.' }] }, 422),
            'Name is required. Try again.',
            422,
        ],
        [response({ detail: 'Image is missing.' }, 404), 'Image is missing.', 404],
        [response({}, 500), 'The media library could not complete this request.', 500],
        [{ ...response({}, 200), redirected: true }, 'Your session expired.', 401],
        [response({}, 401), 'Your session expired.', 401],
        [response({}, 403), 'Your session expired.', 403],
    ]) {
        const media = createMediaClient(config, { fetch: async () => reply });
        await assert.rejects(media.folders(), (error) => {
            assert.ok(error.message.startsWith(message));
            assert.equal(error.status, status);
            return true;
        });
    }
});

test('unreadable or non-object API responses fail with a retryable explanation', async () => {
    for (const reply of [
        {
            ok: true,
            status: 200,
            json: async () => {
                throw new SyntaxError('Unexpected token');
            },
        },
        response(null),
        response('not JSON object'),
        response([]),
    ]) {
        const media = createMediaClient(config, { fetch: async () => reply });
        await assert.rejects(media.folders(), /unreadable response/);
    }
});

function abortingFetch(signals) {
    return async (_url, { signal }) => {
        signals.push(signal);
        if (signal.aborted) throw new DOMException('Aborted', 'AbortError');
        return new Promise((_resolve, reject) => {
            signal.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError')), { once: true });
        });
    };
}

test('caller cancellation aborts the actual request and preserves AbortError', async () => {
    const signals = [];
    const media = createMediaClient(config, { fetch: abortingFetch(signals) });
    const controller = new AbortController();
    const pending = media.list({}, { signal: controller.signal });
    controller.abort();
    await assert.rejects(pending, { name: 'AbortError' });
    assert.equal(signals[0].aborted, true);
    await assert.rejects(media.folders({ signal: controller.signal }), { name: 'AbortError' });
});

test('request deadlines distinguish safe read retries from ambiguous writes', async () => {
    const signals = [];
    const media = createMediaClient(config, { fetch: abortingFetch(signals), timeoutMs: 5, uploadTimeoutMs: 5 });
    await assert.rejects(media.folders(), /library took too long to respond/);
    await assert.rejects(media.createFolder('Brand'), /Check the library before retrying/);
    await assert.rejects(media.upload(new Blob(['image'])), /Check the library before retrying/);
    assert.ok(signals.every((signal) => signal.aborted));
});

test('generic media endpoints use file uploads, typed views, video JSON and a dedicated item route', async () => {
    const requests = [];
    const media = createMediaClient(
        { ...config, mediaUploadUrl: '/media-upload', mediaVideoUrl: '/videos', mediaItemUrl: '/items/{id}' },
        {
            fetch: async (url, options) => {
                requests.push({ url, options });
                return response({ item: { id: 'saved', kind: 'document' } }, 201);
            },
        },
    );
    await media.upload(new Blob(['%PDF-1.7'], { type: 'application/pdf' }), null);
    assert.equal(requests[0].url, '/media-upload');
    assert.equal(requests[0].options.body.get('file').type, 'application/pdf');
    assert.equal(requests[0].options.body.has('image'), false);
    assert.equal(requests[0].options.body.has('folderId'), false);
    await media.addVideo('https://youtu.be/dQw4w9WgXcQ', 'An introduction', null);
    assert.equal(requests[1].url, '/videos');
    assert.equal(requests[1].options.method, 'POST');
    assert.deepEqual(JSON.parse(requests[1].options.body), {
        url: 'https://youtu.be/dQw4w9WgXcQ',
        name: 'An introduction',
        folderId: null,
    });
    await media.item('asset.pdf');
    assert.equal(requests[2].url, '/items/asset.pdf');
    await media.list({ kind: 'document' });
    assert.equal(new URL(requests[3].url, 'https://cms.test').searchParams.get('kind'), 'document');
});

test('gallery requests preserve route prefixes, search filters and versioned writes', async () => {
    const requests = [];
    const gallery = { id: 'a'.repeat(32), name: 'A shared gallery', version: 2, images: [] };
    const media = createMediaClient(
        {
            ...config,
            galleryLibraryUrl: '/prefix/admin/editor/galleries',
            galleryItemUrl: '/prefix/admin/editor/galleries/{id}',
            galleryArchiveUrl: '/prefix/admin/editor/galleries/{id}/archive',
            galleryRestoreUrl: '/prefix/admin/editor/galleries/{id}/restore',
        },
        {
            fetch: async (url, options) => {
                requests.push({ url, options });
                return response(
                    options.method ? { gallery } : { gallery, items: [gallery], total: 1, offset: 24, limit: 24 },
                );
            },
        },
    );
    const list = await media.galleries({ search: ' summer trip ', offset: 24, status: 'archived' });
    assert.equal(list.total, 1);
    const query = new URL(requests[0].url, 'https://cms.test');
    assert.equal(query.pathname, '/prefix/admin/editor/galleries');
    assert.equal(query.searchParams.get('search'), 'summer trip');
    assert.equal(query.searchParams.get('offset'), '24');
    assert.equal(query.searchParams.get('status'), 'archived');
    assert.deepEqual(await media.gallery('gallery/id'), gallery);
    assert.equal(requests[1].url, '/prefix/admin/editor/galleries/gallery%2Fid');
    const payload = {
        name: gallery.name,
        version: 2,
        images: [{ src: '/media/images/' + 'a'.repeat(64) + '.png', alt: 'A landscape', caption: '' }],
        layout: 'grid',
        columns: 3,
        lightbox: true,
    };
    assert.deepEqual(await media.createGallery(payload), gallery);
    await media.updateGallery(gallery.id, payload);
    await media.archiveGallery(gallery.id, 2);
    await media.restoreGallery(gallery.id, 3);
    assert.deepEqual(
        requests.slice(2).map(({ url, options }) => ({ url, method: options.method, data: JSON.parse(options.body) })),
        [
            { url: '/prefix/admin/editor/galleries', method: 'POST', data: payload },
            { url: '/prefix/admin/editor/galleries/' + gallery.id, method: 'PUT', data: payload },
            { url: '/prefix/admin/editor/galleries/' + gallery.id + '/archive', method: 'POST', data: { version: 2 } },
            { url: '/prefix/admin/editor/galleries/' + gallery.id + '/restore', method: 'POST', data: { version: 3 } },
        ],
    );
    assert.ok(requests.every(({ options }) => options.headers['X-CSRF-Token'] === config.csrf));
});

test('gallery conflicts preserve the server explanation and cancellation aborts reads', async () => {
    const configured = { ...config, galleryItemUrl: '/galleries/{id}' };
    const media = createMediaClient(configured, {
        fetch: async () => response({ message: 'Another editor updated this gallery.' }, 409),
    });
    await assert.rejects(
        media.updateGallery('a'.repeat(32), { version: 1 }),
        (error) => error.status === 409 && /Another editor/.test(error.message),
    );
    const signals = [];
    const cancellable = createMediaClient(configured, { fetch: abortingFetch(signals) });
    const controller = new AbortController();
    const pending = cancellable.gallery('a'.repeat(32), { signal: controller.signal });
    controller.abort();
    await assert.rejects(pending, { name: 'AbortError' });
    assert.equal(signals[0].aborted, true);
});

test('file management sends versioned metadata, archive and atomic batch actions', async () => {
    const requests = [],
        saved = { id: 'a'.repeat(64) + '.png', name: 'Mountain', version: 4 };
    const media = createMediaClient(
        {
            ...config,
            mediaMetadataUrl: '/prefix/media/{id}/metadata',
            mediaArchiveUrl: '/prefix/media/{id}/archive',
            mediaRestoreUrl: '/prefix/media/{id}/restore',
            mediaBatchUrl: '/prefix/media/batch',
        },
        {
            fetch: async (url, options) => {
                requests.push({ url, options });
                return response({ item: saved, items: [saved] });
            },
        },
    );
    const data = { version: 3, name: 'Mountain', alt: 'Snow over the valley', caption: 'A winter walk' };
    assert.deepEqual(await media.updateItem(saved.id, data), saved);
    await media.archiveItem(saved.id, 4);
    await media.restoreItem(saved.id, 5);
    assert.deepEqual(await media.batch({ items: [{ id: saved.id, version: 6 }], action: 'move', folderId: null }), [
        saved,
    ]);
    await media.move(saved.id, null, 7);
    assert.deepEqual(
        requests.map(({ url, options }) => ({ url, method: options.method, data: JSON.parse(options.body) })),
        [
            { url: '/prefix/media/' + saved.id + '/metadata', method: 'PUT', data },
            { url: '/prefix/media/' + saved.id + '/archive', method: 'POST', data: { version: 4 } },
            { url: '/prefix/media/' + saved.id + '/restore', method: 'POST', data: { version: 5 } },
            {
                url: '/prefix/media/batch',
                method: 'POST',
                data: { items: [{ id: saved.id, version: 6 }], action: 'move', folderId: null },
            },
            {
                url: '/prefix/admin/editor/media/items/' + saved.id,
                method: 'PATCH',
                data: { folderId: null, version: 7 },
            },
        ],
    );
});

test('upload recovery keys go in multipart data while retaining normal upload cancellation', async () => {
    const key = '1'.repeat(32);
    let sent;
    const media = createMediaClient(config, {
        fetch: async (url, options) => {
            sent = { url, options };
            return response({ id: 'saved' });
        },
    });
    await media.upload(new Blob(['photo'], { type: 'image/png' }), null, { uploadKey: key });
    assert.equal(sent.options.body.get('uploadKey'), key);
    assert.equal(sent.options.uploadKey, undefined);
    assert.ok(sent.options.signal);
});

test('hosting upload limits retain a useful error when the web server returns HTML', async () => {
    let parsed = false;
    const media = createMediaClient(config, {
        fetch: async () => ({
            ok: false,
            status: 413,
            redirected: false,
            json: async () => {
                parsed = true;
                throw new SyntaxError('HTML error page');
            },
        }),
    });
    await assert.rejects(media.upload(new Blob(['image'], { type: 'image/png' })), (error) => {
        assert.equal(error.status, 413);
        assert.match(error.message, /2 MB/);
        assert.match(error.message, /10 MB/);
        assert.match(error.message, /hosting upload limit/);
        return true;
    });
    assert.equal(parsed, false);
});

test('idempotent upload timeouts direct users to retry only unfinished files safely', async () => {
    const signals = [];
    const media = createMediaClient(config, { fetch: abortingFetch(signals), uploadTimeoutMs: 5 });
    await assert.rejects(
        media.upload(new Blob(['image']), null, { uploadKey: 'a'.repeat(32) }),
        /Retry unfinished files to continue safely/,
    );
    assert.equal(signals[0].aborted, true);
});

test('the default upload deadline allows slow transfers without changing normal request deadlines', async () => {
    const deadlines = [],
        original = globalThis.setTimeout;
    globalThis.setTimeout = (callback, delay, ...args) => {
        deadlines.push(delay);
        return original(callback, delay, ...args);
    };
    try {
        const media = createMediaClient(config, {
            fetch: async (url) =>
                response(url === config.mediaFoldersUrl ? { folders: [] } : { item: { id: 'saved' } }),
        });
        await media.upload(new Blob(['image']));
        await media.folders();
    } finally {
        globalThis.setTimeout = original;
    }
    assert.deepEqual(deadlines, [120000, 20000]);
});

test('non-JSON server errors preserve retry classification without displaying HTML', async () => {
    for (const status of [415, 422, 503]) {
        const media = createMediaClient(config, {
            fetch: async () => ({
                ok: false,
                status,
                redirected: false,
                json: async () => {
                    throw new SyntaxError('<html>private server details</html>');
                },
            }),
        });
        await assert.rejects(media.upload(new Blob(['image'])), (error) => {
            assert.equal(error.status, status);
            assert.doesNotMatch(error.message, /private server details|<html>/);
            if (status === 415) assert.match(error.message, /file type is not supported/);
            return true;
        });
    }
});

test('session renewal is explicit and updates shared CSRF only after the original account is confirmed', async () => {
    const liveConfig = {
        ...config,
        mediaSessionUrl: '/prefix/admin/editor/session',
        mediaAccountId: 'original-account',
    };
    const requests = [];
    let expired = true;
    const media = createMediaClient(liveConfig, {
        fetch: async (url, options) => {
            requests.push({ url, options });
            if (url === liveConfig.mediaSessionUrl)
                return response({ accountId: 'original-account', csrf: 'renewed-csrf' });
            if (expired) {
                expired = false;
                return { ...response({}, 200), redirected: true };
            }
            return response({ id: 'saved' });
        },
    });
    await media.refreshSession();
    assert.equal(requests.length, 0, 'ordinary retries do not need a session read');
    await assert.rejects(media.createFolder('One'), (error) => error.status === 401);
    assert.equal(requests.length, 1, 'authentication failures do not replay writes');
    assert.equal(liveConfig.csrf, 'csrf-token');
    await media.refreshSession();
    assert.equal(requests[1].url, liveConfig.mediaSessionUrl);
    assert.equal(requests[1].options.method, undefined, 'renewal is a read-only GET');
    assert.equal(liveConfig.csrf, 'renewed-csrf');
    await media.createFolder('One');
    assert.equal(requests[2].options.headers['X-CSRF-Token'], 'renewed-csrf');
    await media.refreshSession();
    assert.equal(requests.length, 3, 'the renewed session is reused');
});

test('switching accounts or receiving an incomplete session response cannot replace the original token', async () => {
    for (const session of [
        { accountId: 'another-account', csrf: 'other-csrf' },
        { accountId: 'original-account' },
        null,
    ]) {
        const liveConfig = { ...config, mediaSessionUrl: '/session', mediaAccountId: 'original-account' };
        let calls = 0;
        const media = createMediaClient(liveConfig, {
            fetch: async () => {
                calls++;
                return calls === 1 ? response({}, 403) : response(session);
            },
        });
        await assert.rejects(media.createFolder('One'), (error) => error.status === 403);
        await assert.rejects(
            media.refreshSession(),
            session?.accountId === 'another-account' ? /different account/ : /renewed|unreadable response/,
        );
        assert.equal(liveConfig.csrf, 'csrf-token');
        assert.equal(calls, 2, 'no write is replayed after renewal failure');
    }
});

test('legacy media configuration fails session recovery clearly without fetching an undefined route', async () => {
    for (const fields of [{}, { mediaSessionUrl: '/session' }, { mediaAccountId: 'original-account' }]) {
        const requests = [];
        const media = createMediaClient(
            { ...config, ...fields },
            {
                fetch: async (url) => {
                    requests.push(url);
                    return response({}, 403);
                },
            },
        );
        await assert.rejects(media.createFolder('One'), (error) => error.status === 403);
        await assert.rejects(media.refreshSession(), /Sign in again, then reload/);
        assert.deepEqual(requests, [config.mediaFoldersUrl]);
    }
});

test('cancelling a session check aborts its request and cannot apply a late renewed token', async () => {
    const liveConfig = { ...config, mediaSessionUrl: '/session', mediaAccountId: 'original-account' };
    let resolveSession,
        requestSignal,
        calls = 0;
    const media = createMediaClient(liveConfig, {
        fetch: async (_url, options) => {
            calls++;
            if (calls === 1) return response({}, 403);
            requestSignal = options.signal;
            // Deliberately ignore abort to exercise the stale-response guard as well.
            return new Promise((resolve) => {
                resolveSession = resolve;
            });
        },
    });
    await assert.rejects(media.createFolder('One'), (error) => error.status === 403);
    const controller = new AbortController();
    const checking = media.refreshSession({ signal: controller.signal });
    controller.abort();
    resolveSession(response({ accountId: 'original-account', csrf: 'late-csrf' }));
    await assert.rejects(checking, { name: 'AbortError' });
    assert.equal(requestSignal.aborted, true);
    assert.equal(liveConfig.csrf, 'csrf-token');
});
