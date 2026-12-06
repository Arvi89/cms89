import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getSchema } from '@tiptap/core';
import { NodeSelection, TextSelection } from '@tiptap/pm/state';
import { contentExtensions } from '../editor/core/extensions.js';
import { findReviewPassage } from './review-passage.js';

const schema = getSchema(contentExtensions());
const paragraph = (...content) =>
    schema.nodes.paragraph.create(
        null,
        content.map((value) => (typeof value === 'string' ? schema.text(value) : value)),
    );
const document = (...blocks) => schema.nodes.doc.create(null, blocks);

test('finds the exact range across marks, a hard break, and nested textblocks', () => {
    const p = paragraph('We open ', schema.text('on Friday.', [schema.marks.bold.create()]));
    const blockquote = schema.nodes.blockquote.create(null, [
        paragraph('Reservations', schema.nodes.hardBreak.create(), 'are required.'),
        paragraph('Arrive early. Doors open at ten.'),
    ]);
    const doc = document(p, blockquote);
    const quote = 'on Friday.\nReservations\nare required.\nArrive early.';
    const result = findReviewPassage(doc, quote, 'Library news', 'New hours');

    assert.equal(result.status, 'found');
    assert.equal(result.passage.field, 'body');
    const selection = TextSelection.create(doc, result.passage.from, result.passage.to);
    assert.equal(selection.$from.parent.type.name, 'paragraph');
    assert.equal(selection.$to.parent.type.name, 'paragraph');
    assert.equal(doc.textBetween(selection.from, selection.to, '\n', '\n'), quote);
});

test('locates saved image, gallery, file, video, button, link and embed quotes as whole nodes', () => {
    const cases = [
        ['image', { caption: 'The reading room opens next week.', alt: 'The reading room' }, 'opens next week'],
        ['image', { caption: '0', alt: 'Caption falls back to this alternative' }, 'this alternative'],
        ['gallery', { images: [{ caption: 'Opening night' }, { alt: 'Garden party' }] }, 'Opening night\nGarden party'],
        ['file', { title: '0', name: 'Visitor guide.pdf' }, 'Visitor guide.pdf'],
        ['video', { caption: 'Evening interview', title: 'Video title' }, 'Evening interview'],
        ['button', { label: 'Reserve a place' }, 'Reserve a place'],
        [
            'linkCard',
            { title: 'Useful link ', description: ' Read the visitor guide' },
            'Useful link\nRead the visitor guide',
        ],
        ['embed', { title: 'Library plan', url: 'https://example.test/map' }, 'Library plan'],
    ];
    const first = paragraph('The monthly bulletin');
    for (const [type, attrs, quote] of cases) {
        const doc = document(first, schema.nodes[type].create(attrs));
        const result = findReviewPassage(doc, quote);
        const selection = NodeSelection.create(doc, first.nodeSize);
        assert.equal(selection.node.type.name, type);
        assert.deepEqual(result, {
            status: 'found',
            passage: { field: 'node', from: selection.from, to: selection.to },
        });
    }
    const emptyEmbed = document(schema.nodes.embed.create({ title: 'A guide without a URL' }));
    assert.deepEqual(findReviewPassage(emptyEmbed, 'A guide without a URL'), { status: 'missing' });
});

test('a legacy line ending still locates its equivalent editor passage', () => {
    const doc = document(paragraph('Opening soon.'), paragraph('Check back Friday.'));
    const result = findReviewPassage(doc, 'soon.\r\nCheck back');
    assert.equal(result.status, 'found');
    assert.equal(doc.textBetween(result.passage.from, result.passage.to, '\n'), 'soon.\nCheck back');
});

test('quotes across field boundaries choose the longest editable segment and preserve independent fields', () => {
    const text = 'Our library will open in June.';
    const doc = document(paragraph(text));
    assert.deepEqual(findReviewPassage(doc, 'preview', 'News today', 'Short preview'), {
        status: 'found',
        passage: { field: 'excerpt', from: 6, to: 13 },
    });
    assert.deepEqual(findReviewPassage(doc, 'News today\n\nShort', 'News today', 'Short preview'), {
        status: 'found',
        passage: { field: 'title', from: 0, to: 10 },
    });
    assert.deepEqual(findReviewPassage(doc, 'preview\n\n' + text, 'News today', 'Short preview'), {
        status: 'found',
        passage: { field: 'body', from: 1, to: 1 + text.length },
    });
});

test('a quote crossing an atomic block chooses a valid body or node selection', () => {
    const left = paragraph('Open at nine every morning.');
    const image = schema.nodes.image.create({ caption: 'New sign' });
    const right = paragraph('Please use the east entrance.');
    const doc = document(left, image, right);
    const body = findReviewPassage(doc, 'New sign\nPlease use the east entrance.');
    const textSelection = TextSelection.create(doc, body.passage.from, body.passage.to);
    assert.equal(body.passage.field, 'body');
    assert.equal(doc.textBetween(textSelection.from, textSelection.to), 'Please use the east entrance.');

    const node = findReviewPassage(doc, 'ning.\nNew sign\nP');
    assert.deepEqual(node, {
        status: 'found',
        passage: { field: 'node', from: left.nodeSize, to: left.nodeSize + image.nodeSize },
    });
});

test('overlapping and cross-field matches stay ambiguous, with a bounded valid Unicode quote', () => {
    const doc = document(paragraph('banana'), schema.nodes.image.create({ caption: 'Shared wording' }));
    assert.deepEqual(findReviewPassage(doc, 'ana'), { status: 'multiple' });
    assert.deepEqual(findReviewPassage(doc, 'Shared wording', '', 'A note with Shared wording'), {
        status: 'multiple',
    });
    assert.deepEqual(findReviewPassage(doc, 'BANANA'), { status: 'missing' });
    assert.deepEqual(findReviewPassage(doc, '\n\n'), { status: 'missing' });

    const permitted = '🦉'.repeat(600);
    const longer = document(paragraph(permitted));
    assert.deepEqual(findReviewPassage(longer, permitted), {
        status: 'found',
        passage: { field: 'body', from: 1, to: 1201 },
    });
    assert.deepEqual(findReviewPassage(longer, permitted + '🦉'), { status: 'missing' });
});
