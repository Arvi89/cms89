const textParents = new Set(['paragraph', 'heading', 'codeBlock']);

function trimSavedText(value) {
    return value.replace(/^[ \t\n\r\0\v]+|[ \t\n\r\0\v]+$/g, '');
}

function firstLabel(...values) {
    // Match the saved document's PHP fallback, where both '' and '0' are false.
    return values.find((value) => typeof value === 'string' && value !== '' && value !== '0') ?? '';
}

function mediaText(type, attrs) {
    switch (type) {
        case 'image':
            return firstLabel(attrs.caption, attrs.alt, '[Image]');
        case 'gallery':
            return (attrs.images ?? []).map((image) => firstLabel(image.caption, image.alt, '[Image]')).join('\n');
        case 'file':
            return firstLabel(attrs.title, attrs.name, '[PDF document]');
        case 'video':
            return firstLabel(attrs.caption, attrs.title, '[Video]');
        case 'button':
            return trimSavedText(attrs.label);
        case 'linkCard':
            return trimSavedText(trimSavedText(attrs.title) + '\n' + trimSavedText(attrs.description));
        case 'embed':
            return trimSavedText(attrs.url) === '' ? '' : trimSavedText(attrs.title);
        default:
            return null;
    }
}

function savedTextMap(doc, title, excerpt) {
    const parts = [];
    const spans = [];
    let offset = 0;

    function append(value, field = null, from = 0, to = from + value.length) {
        if (value === '') return;
        parts.push(value);
        const end = offset + value.length;
        if (field) spans.push({ start: offset, end, field, from, to });
        offset = end;
    }

    // Mirror ReviewDraft's field boundaries and Document::toPlainText's body separators.
    for (const [field, value] of [
        ['title', title],
        ['excerpt', excerpt],
    ]) {
        if (value === '') continue;
        if (offset) append('\n\n');
        append(value, field);
    }
    const hasEarlierField = offset > 0;
    if (hasEarlierField) append('\n\n');
    const bodyStart = offset;

    function visit(node, pos) {
        const type = node.type.name;
        if (node.isText || type === 'hardBreak') {
            append(node.isText ? node.text : '\n', 'body', pos);
            return;
        }
        const label = mediaText(type, node.attrs);
        if (label !== null) {
            append(label, 'node', pos, pos + node.nodeSize);
            return;
        }
        node.forEach((child, childOffset, index) => {
            if (index && !textParents.has(type)) append('\n');
            visit(child, pos + 1 + childOffset);
        });
    }
    visit(doc, -1);
    if (hasEarlierField && offset === bodyStart) parts.pop();

    return { text: parts.join(''), spans };
}

function passageForRange(spans, start, end) {
    let best = null;
    let candidate = null;
    for (const span of spans) {
        if (span.end <= start) continue;
        if (span.start >= end) break;
        const left = Math.max(span.start, start);
        const right = Math.min(span.end, end);
        const from = span.field === 'node' ? span.from : span.from + left - span.start;
        const to = span.field === 'node' ? span.to : span.from + right - span.start;
        if (candidate?.field === span.field && span.field !== 'node') {
            candidate.to = to;
            candidate.length += right - left;
        } else {
            candidate = { field: span.field, from, to, length: right - left };
        }
        if (!best || candidate.length > best.length) best = candidate;
    }
    // A selection cannot continue from a form field into the body, or into a media label.
    return best && { field: best.field, from: best.from, to: best.to };
}

export function findReviewPassage(doc, quote, title = '', excerpt = '') {
    // Review quotes allow 600 Unicode characters, which can take 1,200 UTF-16 code units.
    if (quote.length > 1200 || !trimSavedText(quote)) return { status: 'missing' };

    const { text, spans } = savedTextMap(doc, title, excerpt);
    let start = text.indexOf(quote);
    // Pages with legacy plain text can be split into editor paragraphs from CRLF.
    if (start === -1 && quote.includes('\r')) {
        quote = quote.replace(/\r\n?/g, '\n');
        start = text.indexOf(quote);
    }
    if (start === -1) return { status: 'missing' };
    if (text.indexOf(quote, start + 1) !== -1) return { status: 'multiple' };

    const passage = passageForRange(spans, start, start + quote.length);
    return passage ? { status: 'found', passage } : { status: 'missing' };
}
