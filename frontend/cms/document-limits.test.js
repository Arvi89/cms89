import { test } from 'node:test';
import assert from 'node:assert/strict';
import { withinDocumentLimits } from './document-limits.js';

const paragraph = (text) => ({ type: 'paragraph', ...(text ? { content: [{ type: 'text', text }] } : {}) });
const document = (content) => ({ version: 1, type: 'doc', content });

test('combined pattern text is rejected before it exceeds the Content byte boundary', () => {
    assert.equal(withinDocumentLimits(document([paragraph('a'.repeat(150000))])), true);
    assert.equal(withinDocumentLimits(document([paragraph('a'.repeat(150000)), paragraph('b'.repeat(150000))])), false);
    const overhead = JSON.stringify(document([paragraph('')])).length;
    // Build the same non-empty text node when computing the exact boundary.
    const textOverhead = JSON.stringify(document([paragraph('a')])).length - 1;
    assert.equal(withinDocumentLimits(document([paragraph('a'.repeat(250000 - textOverhead))])), true);
    assert.equal(withinDocumentLimits(document([paragraph('a'.repeat(250001 - textOverhead))])), false);
    assert.ok(overhead < textOverhead);
});

test('byte limits match PHP escaping of non-ASCII characters, emoji and slashes', () => {
    assert.equal(withinDocumentLimits(document([paragraph('é'.repeat(42000))])), false);
    assert.equal(withinDocumentLimits(document([paragraph('🚀'.repeat(21000))])), false);
    assert.equal(withinDocumentLimits(document([paragraph('/'.repeat(125000))])), false);
    assert.equal(withinDocumentLimits(document([paragraph('é🚀/'.repeat(1000))])), true);
});

test('complexity counts the root and text nodes with the same 3000-node boundary', () => {
    assert.equal(withinDocumentLimits(document(Array.from({ length: 2999 }, () => paragraph('')))), true);
    assert.equal(withinDocumentLimits(document(Array.from({ length: 3000 }, () => paragraph('')))), false);
    assert.equal(withinDocumentLimits(document(Array.from({ length: 1500 }, () => paragraph('Text')))), false);
});

test('nesting and live-block limits are checked on the complete candidate', () => {
    const nested = (depth) => {
        let node = paragraph('');
        for (let i = 0; i < depth; i++) node = { type: 'blockquote', content: [node] };
        return document([node]);
    };
    assert.equal(withinDocumentLimits(nested(11)), true);
    assert.equal(withinDocumentLimits(nested(12)), false);
    const dynamic = () => ({ type: 'dynamicBlock', attrs: { name: 'example.feed', settings: {} } });
    assert.equal(withinDocumentLimits(document(Array.from({ length: 10 }, dynamic))), true);
    assert.equal(withinDocumentLimits(document(Array.from({ length: 11 }, dynamic))), false);
});
