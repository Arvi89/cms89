import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { normalizeEmbedSource } from '../core/embed-policy.js';
const fixtures = JSON.parse(readFileSync(new URL('./fixtures/embed-urls.json', import.meta.url), 'utf8'));
for (const { url, provider } of fixtures.valid)
    test('provider URL: ' + url, () => {
        const result = normalizeEmbedSource(url);
        assert.equal(result?.provider, provider);
        assert.deepEqual(normalizeEmbedSource(result.sourceUrl), result);
        assert.equal(result.embedUrl === null, provider === 'mailchimp');
        if (url.includes('widget-vignette')) assert.match(result.embedUrl, /\/widget-vignette$/);
    });
for (const url of fixtures.invalid)
    test('reject embed URL: ' + url, () => assert.equal(normalizeEmbedSource(url), null));
