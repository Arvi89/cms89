import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalizeSeo, normalizeTaxonomyIds } from './document-metadata.js';

const id = 'a'.repeat(32);
test('metadata normalization keeps explicit false and only supported text values', () => {
    const expectedDefaults = {
        title: '',
        description: '',
        socialTitle: '',
        socialDescription: '',
        socialImage: null,
        noIndex: false,
    };
    assert.deepEqual(normalizeSeo(null), expectedDefaults);
    assert.deepEqual(normalizeSeo([]), expectedDefaults);
    assert.deepEqual(
        normalizeSeo({
            title: 'Search title',
            description: 3,
            socialTitle: 'Sharing title',
            noIndex: 'true',
            extra: 'ignored',
        }),
        {
            ...expectedDefaults,
            title: 'Search title',
            socialTitle: 'Sharing title',
        },
    );
    assert.equal(normalizeSeo({ noIndex: true }).noIndex, true);
});
test('sharing images use the library source policy and copy recovery objects', () => {
    for (const socialImage of [
        { src: 'https://tracking.test/pixel.png', alt: '' },
        { src: 'javascript:alert(1)', alt: '' },
        [],
        { src: '/media/images/' + id + '.png', alt: '' },
    ]) {
        assert.equal(normalizeSeo({ socialImage }).socialImage, null);
    }
    const image = {
        src: '/media/images/' + 'b'.repeat(64) + '.webp',
        alt: 'Cover',
        naturalWidth: 1600,
        naturalHeight: 900,
    };
    const normalized = normalizeSeo({ socialImage: image });
    assert.deepEqual(normalized.socialImage, image);
    assert.notEqual(normalized.socialImage, image);
});
test('taxonomy recovery removes invalid and duplicate ids without discarding overflow selections', () => {
    assert.deepEqual(normalizeTaxonomyIds([id, id, 'B'.repeat(32), null, 9]), [id]);
    assert.deepEqual(normalizeTaxonomyIds(null), []);
    const ids = Array.from({ length: 55 }, (_, i) => i.toString(16).padStart(32, '0'));
    assert.deepEqual(normalizeTaxonomyIds(ids), ids);
});
