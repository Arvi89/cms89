import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createEditorRequests } from './editor-requests.js';
import { recoverableCopy } from './draft-recovery.js';

const id = 'a'.repeat(32);
const reply = (body, status = 200, redirected = false) => ({
    ok: status >= 200 && status < 300,
    status,
    redirected,
    json: async () => body,
});
const saved = {
    id,
    version: 2,
    title: 'About',
    slug: 'about',
    status: 'draft',
    hasUnpublishedChanges: false,
    publishedSlug: null,
};

function client(...replies) {
    const calls = [];
    const requests = createEditorRequests({
        csrf: 'token',
        contentLabel: 'page',
        pageId: () => id,
        fetch: async (url, options) => {
            calls.push({ url, options });
            const next = replies.shift();
            if (next instanceof Error) throw next;
            return next;
        },
    });
    return { requests, calls };
}

test('draft requests send the CSRF header and JSON body and return the saved draft', async () => {
    const { requests, calls } = client(reply(saved));
    assert.deepEqual(await requests.draft('/save', 'PUT', { title: 'About' }), saved);
    assert.equal(calls[0].options.method, 'PUT');
    assert.equal(calls[0].options.headers['X-CSRF-Token'], 'token');
    assert.equal(calls[0].options.credentials, 'same-origin');
    assert.equal(calls[0].options.body, '{"title":"About"}');
});

test('draft responses for another page or with missing fields are rejected', async () => {
    const { requests } = client(reply({ ...saved, id: 'b'.repeat(32) }), reply({ ...saved, version: 0 }));
    await assert.rejects(requests.draft('/save', 'GET'), /unreadable page response/);
    await assert.rejects(requests.draft('/save', 'GET'), /unreadable page response/);
});

test('server messages, conflicts and expired sessions become editor errors', async () => {
    const { requests } = client(
        reply({ message: 'Choose a publication time in the future.' }, 422),
        reply({ code: 'schedule_conflict', message: 'Queued.', schedule: { version: 3 } }, 409),
        reply(null, 403),
        reply('<html>', 200, true),
        new TypeError('offline'),
    );
    await assert.rejects(requests.json('/a', 'POST', {}), {
        message: 'Choose a publication time in the future.',
        status: 422,
    });
    await assert.rejects(requests.json('/a', 'POST', {}), { scheduleConflict: true, schedule: { version: 3 } });
    await assert.rejects(requests.json('/a', 'POST', {}), /session may have expired/);
    await assert.rejects(requests.json('/a', 'POST', {}), /session may have expired/);
    await assert.rejects(requests.json('/a', 'POST', {}), /Could not reach the server/);
});

test('metadata requests require an object', async () => {
    const { requests } = client(reply([]), reply({ ok: true }));
    await assert.rejects(requests.metadata('/m', 'GET'), /unreadable settings/);
    assert.deepEqual(await requests.metadata('/m', 'GET'), { ok: true });
});

test('browser copies are validated and completed before they are offered', () => {
    const page = { seo: null, sidebar: [], taxonomyIds: [], reading: null };
    const copy = (draft, extra = {}) => ({
        id,
        key: 'k',
        draft: { title: 'T', slug: 't', document: { version: 1, type: 'doc', content: [] }, ...draft },
        ...extra,
    });
    const context = { pageId: id, savedVersion: 1, isPost: false, page };

    const restored = recoverableCopy(copy({}), context);
    assert.equal(restored.draft.showTitle, true);
    assert.equal(restored.draft.showDate, true);
    assert.deepEqual(restored.draft.sidebar, []);
    assert.equal(recoverableCopy(copy({}, { id: 'b'.repeat(32) }), context), null, 'another saved page');
    assert.equal(recoverableCopy(copy({ document: { version: 2 } }), context), null, 'unknown document format');
    assert.equal(recoverableCopy(copy({ showDate: 'yes' }), context), null, 'invalid flag');
    assert.equal(
        recoverableCopy(copy({ featuredImage: { src: 'https://elsewhere.test/x.png', alt: '' } }), {
            ...context,
            isPost: true,
        }),
        null,
        'images outside the media library',
    );
    const post = recoverableCopy(copy({}), { ...context, isPost: true });
    assert.equal(post.draft.excerpt, '');
    assert.deepEqual(post.draft.reading, { seriesId: null, showToc: false });
});
