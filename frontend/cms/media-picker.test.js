import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
    mediaListUrl,
    mediaItemUrl,
    assetIdFromSource,
    mergeMediaPage,
    formatImageSize,
    LatestMediaRequest,
    mediaKind,
    mediaKindLabel,
    uploadError,
} from './media-picker.js';

test('media views request the current page, a shared folder, unfiled, or all site images explicitly', () => {
    const page = new URL(
        mediaListUrl('/admin/editor/media', {
            filter: { kind: 'page' },
            pageId: 'page-123',
            search: ' summer hills ',
            offset: 24,
        }),
        'http://cms.test',
    );
    assert.equal(page.searchParams.get('contentType'), 'page');
    assert.equal(page.searchParams.get('contentId'), 'page-123');
    assert.equal(page.searchParams.get('search'), 'summer hills');
    assert.equal(page.searchParams.get('offset'), '24');
    assert.equal(page.searchParams.get('limit'), '24');
    const blog = new URL(
        mediaListUrl('/admin/editor/media', { filter: { kind: 'page' }, pageId: 'post-456', contentType: 'post' }),
        'http://cms.test',
    );
    assert.equal(blog.searchParams.get('contentType'), 'post');
    const folder = new URL(
        mediaListUrl('/admin/editor/media', { filter: { kind: 'folder', id: 'collection-a' } }),
        'http://cms.test',
    );
    assert.equal(folder.searchParams.get('folderId'), 'collection-a');
    const unfiled = new URL(mediaListUrl('/admin/editor/media', { filter: { kind: 'unfiled' } }), 'http://cms.test');
    assert.equal(unfiled.searchParams.get('folderId'), 'unfiled');
    const all = new URL(
        mediaListUrl('/admin/editor/media?folderId=old&search=old&contentType=page&contentId=old', {
            filter: { kind: 'all' },
        }),
        'http://cms.test',
    );
    for (const field of ['folderId', 'search', 'contentType', 'contentId'])
        assert.equal(all.searchParams.has(field), false);
});

test('asset URLs preserve known image IDs while rejecting arbitrary or external source paths', () => {
    const id = 'a'.repeat(64) + '.webp';
    assert.equal(assetIdFromSource('/media/images/' + id), id);
    assert.equal(assetIdFromSource('https://elsewhere.test/media/images/' + id), null);
    assert.equal(assetIdFromSource('/media/images/../../secret.png'), null);
    assert.equal(assetIdFromSource('/media/images/' + 'a'.repeat(64) + '.svg'), null);
    assert.equal(
        mediaItemUrl('/admin/editor/media/{id}', 'folder/../other'),
        '/admin/editor/media/folder%2F..%2Fother',
    );
});

test('pagination retains unique image choices and refreshes moved asset metadata without losing earlier choices', () => {
    const old = [
        { id: 'one', name: 'First', folderId: 'old' },
        { id: 'two', name: 'Second' },
    ];
    const merged = mergeMediaPage(old, [
        { id: 'one', name: 'First', folderId: 'new' },
        { id: 'three', name: 'Third' },
    ]);
    assert.deepEqual(
        merged.map((item) => item.id),
        ['one', 'two', 'three'],
    );
    assert.equal(merged[0].folderId, 'new');
    assert.equal(old[0].folderId, 'old');
    assert.equal(formatImageSize(120), '120 B');
    assert.equal(formatImageSize(2500), '2.5 KB');
    assert.equal(formatImageSize(1500000), '1.5 MB');
    assert.equal(formatImageSize(undefined), '');
});

test('changing folder or search aborts old requests and stale responses cannot replace the latest results', async () => {
    const requests = new LatestMediaRequest();
    let firstResolve, firstSignal;
    const first = requests.run((signal) => {
        firstSignal = signal;
        return new Promise((resolve) => {
            firstResolve = resolve;
        });
    });
    const second = await requests.run(async () => ({ items: [{ id: 'new-folder-image' }] }));
    assert.equal(firstSignal.aborted, true);
    firstResolve({ items: [{ id: 'old-folder-image' }] });
    assert.deepEqual(await first, { stale: true });
    assert.equal(second.stale, false);
    assert.equal(second.value.items[0].id, 'new-folder-image');
});

test('cancelled lookups do not surface stale errors, while active failures remain retryable', async () => {
    const requests = new LatestMediaRequest();
    let rejectOld;
    const old = requests.run(
        () =>
            new Promise((_resolve, reject) => {
                rejectOld = reject;
            }),
    );
    requests.cancel();
    rejectOld(new Error('Old request failed'));
    assert.deepEqual(await old, { stale: true });
    await assert.rejects(
        requests.run(async () => {
            throw new Error('Network unavailable');
        }),
        /Network unavailable/,
    );
    assert.deepEqual(await requests.run(async () => ({ items: [] })), { stale: false, value: { items: [] } });
});

test('kind filters replace stale query kinds and PDF source IDs stay within canonical media paths', () => {
    const url = new URL(mediaListUrl('/admin/editor/media?kind=video', { kind: 'document' }), 'https://cms.test');
    assert.equal(url.searchParams.get('kind'), 'document');
    assert.equal(
        new URL(mediaListUrl('/admin/editor/media?kind=image', {}), 'https://cms.test').searchParams.has('kind'),
        false,
    );
    const id = 'd'.repeat(64) + '.pdf';
    assert.equal(assetIdFromSource('/media/files/' + id), id);
    assert.equal(assetIdFromSource('/media/images/' + id), null);
    assert.equal(assetIdFromSource('/media/files/' + 'd'.repeat(64) + '.png'), null);
    assert.equal(mediaKind({ mimeType: 'image/png' }), 'image');
    assert.equal(mediaKind({ mimeType: 'application/pdf' }), 'document');
    assert.equal(mediaKindLabel({ kind: 'video', provider: 'vimeo' }), 'Vimeo');
});

test('upload validation follows each picker capability and provides useful per-type limits', () => {
    const image = { name: 'image.png', type: 'image/png', size: 500 };
    const pdf = { name: 'Guide.pdf', type: 'application/pdf', size: 500 };
    assert.equal(uploadError(image, 'image'), '');
    assert.equal(uploadError(pdf, 'document'), '');
    assert.match(uploadError(pdf, 'image'), /image here/);
    assert.match(uploadError(image, 'document'), /PDF document here/);
    assert.match(uploadError(image, 'video'), /YouTube or Vimeo/);
    assert.match(uploadError({ ...pdf, size: 10000001 }), /10 MB/);
    assert.match(uploadError({ ...image, size: 2000001 }), /2 MB/);
    assert.match(uploadError({ name: 'script.svg', type: 'image/svg+xml', size: 100 }), /JPEG, PNG, WebP, or PDF/);
});

test('media search sort, usage and archive filters are global query parameters without stale defaults', () => {
    const chosen = new URL(
        mediaListUrl('/prefix/media', { sort: 'size', usage: 'unused', status: 'archived' }),
        'https://cms.test',
    );
    assert.equal(chosen.pathname, '/prefix/media');
    assert.equal(chosen.searchParams.get('sort'), 'size');
    assert.equal(chosen.searchParams.get('usage'), 'unused');
    assert.equal(chosen.searchParams.get('status'), 'archived');
    const reset = new URL(mediaListUrl('/media?sort=name&usage=live&status=archived', {}), 'https://cms.test');
    for (const field of ['sort', 'usage', 'status']) assert.equal(reset.searchParams.has(field), false);
});

test('missing browser MIME may use known extensions while an explicit unsupported type is rejected', () => {
    for (const name of ['photo.jpg', 'photo.JPEG', 'photo.PNG', 'photo.webp']) {
        assert.equal(uploadError({ name, type: '', size: 100 }, 'image'), '');
        assert.match(uploadError({ name, type: '', size: 2000001 }, 'image'), /2 MB/);
    }
    assert.equal(uploadError({ name: 'guide.PDF', type: '', size: 100 }, 'document'), '');
    assert.match(uploadError({ name: 'guide.pdf', type: '', size: 10000001 }, 'document'), /10 MB/);
    assert.match(uploadError({ name: 'guide.pdf', type: '', size: 100 }, 'image'), /image here/);
    for (const item of [
        { name: 'photo.png', type: 'image/svg+xml' },
        { name: 'guide.pdf', type: 'application/javascript' },
        { name: 'photo.png.exe', type: '' },
        { name: 'photo', type: '' },
    ]) {
        assert.match(uploadError({ ...item, size: 100 }), /JPEG, PNG, WebP, or PDF/);
    }
});
