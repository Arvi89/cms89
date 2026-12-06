import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createTagClient } from './tag-client.js';

const tag = { id: 'a'.repeat(32), type: 'tag', name: 'Symfony', slug: 'symfony', version: 1 };
function setup(t, reply) {
    const previous = { fetch: globalThis.fetch, window: globalThis.window };
    const requests = [];
    globalThis.window = { location: { origin: 'https://cms.test' } };
    globalThis.fetch = async (url, options) => {
        requests.push({ url: String(url), options });
        return reply(url, options);
    };
    t.after(() => {
        globalThis.fetch = previous.fetch;
        globalThis.window = previous.window;
    });
    return { client: createTagClient({ tagsUrl: '/cms/admin/editor/tags', csrf: 'page-token' }), requests };
}
const response = (body, options = {}) => ({
    ok: true,
    redirected: false,
    status: 200,
    json: async () => body,
    ...options,
});

test('tag adapter searches with bounded query parameters and creates with session/CSRF', async (t) => {
    const { client, requests } = setup(t, (_url, options) =>
        response(options.method === 'POST' ? tag : { items: [tag] }),
    );
    const signal = new AbortController().signal;
    assert.deepEqual(await client.search('Symfony & PHP', { signal }), [tag]);
    assert.equal(new URL(requests[0].url).pathname, '/cms/admin/editor/tags');
    assert.equal(new URL(requests[0].url).searchParams.get('search'), 'Symfony & PHP');
    assert.equal(new URL(requests[0].url).searchParams.get('limit'), '10');
    assert.equal(requests[0].options.signal, signal);
    assert.deepEqual(await client.create('Symfony', { signal }), tag);
    const request = requests[1].options;
    assert.equal(request.credentials, 'same-origin');
    assert.equal(request.headers['X-CSRF-Token'], 'page-token');
    assert.deepEqual(JSON.parse(request.body), { name: 'Symfony' });
});
test('expired sessions and invalid responses never become selected terms', async (t) => {
    let next = response({}, { redirected: true });
    const { client } = setup(t, () => next);
    await assert.rejects(client.create('Symfony'), /session may have expired/);
    next = response({ items: [{ ...tag, type: 'category' }] });
    await assert.rejects(client.search('Symfony'), /invalid response/);
    next = response({ id: 'invalid' });
    await assert.rejects(client.create('Symfony'), /invalid response/);
    next = response({ message: 'Choose a name.' }, { ok: false, status: 422 });
    await assert.rejects(client.create(''), /Choose a name/);
});
test('aborted requests remain cancellable while connection failures have readable feedback', async (t) => {
    const abort = Object.assign(new Error('aborted'), { name: 'AbortError' });
    const { client } = setup(t, () => {
        throw abort;
    });
    await assert.rejects(client.create('Symfony'), (error) => error === abort);
    globalThis.fetch = async () => {
        throw new TypeError('network');
    };
    await assert.rejects(client.create('Symfony'), /Check your connection/);
    assert.equal(createTagClient({}), null);
});
