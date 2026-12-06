import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getSchema } from '@tiptap/core';
import { contentExtensions } from '../editor/core/extensions.js';
import { findMatches } from '../editor/core/search.js';
import { findReviewPassage } from '../cms/review-passage.js';

const schema = getSchema(contentExtensions());
const paragraph = (...nodes) => schema.nodes.paragraph.create(null, nodes);
const documentWith = (...nodes) => schema.nodes.doc.create(null, nodes);

test('locates an exact passage across inline marks in the document', () => {
    const doc = documentWith(
        paragraph(schema.text('The '), schema.text('river', [schema.marks.bold.create()]), schema.text(' trail.')),
    );
    const { status, passage } = findReviewPassage(doc, 'river trail', 'Hikes', '');
    assert.equal(status, 'found');
    assert.equal(passage.field, 'body');
    assert.equal(doc.textBetween(passage.from, passage.to), 'river trail');
});

test('recognizes title and excerpt ranges and handles missing or ambiguous quotes', () => {
    const doc = documentWith(paragraph(schema.text('Go down the river trail today.')));
    assert.deepEqual(findReviewPassage(doc, 'Nearby hikes', 'Nearby hikes', 'Spring is here.'), {
        status: 'found',
        passage: { field: 'title', from: 0, to: 12 },
    });
    assert.deepEqual(findReviewPassage(doc, 'is here', 'Nearby hikes', 'Spring is here.'), {
        status: 'found',
        passage: { field: 'excerpt', from: 7, to: 14 },
    });
    assert.equal(findReviewPassage(doc, 'river trail', 'About the river trail', '').status, 'multiple');
    assert.equal(findReviewPassage(doc, 'Spring', 'Nearby hikes', 'Spring and now Spring').status, 'multiple');
    assert.equal(findReviewPassage(doc, 'River Trail', 'Nearby hikes', '').status, 'missing');
});

test('supports the length of a review quote without changing the normal search limit', () => {
    const quote = '🦉'.repeat(300);
    const doc = documentWith(paragraph(schema.text(quote)));
    assert.deepEqual(findMatches(doc, quote).matches, []);
    const { status, passage } = findReviewPassage(doc, quote, 'Nearby hikes', '');
    assert.equal(status, 'found');
    assert.equal(doc.textBetween(passage.from, passage.to), quote);
});
