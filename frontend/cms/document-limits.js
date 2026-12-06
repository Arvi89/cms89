// Match the Content document boundary before inserting an entire saved pattern.
export function withinDocumentLimits(document, maxBytes = 250000) {
    try {
        // PHP's default JSON encoding escapes slashes and non-ASCII UTF-16 units.
        const json = JSON.stringify(document).replace(/[/\u0080-\uffff]/g, (character) =>
            character === '/' ? '\\/' : '\\u' + character.charCodeAt(0).toString(16).padStart(4, '0'),
        );
        if (new TextEncoder().encode(json).length > maxBytes) return false;
        let count = 0,
            dynamic = 0;
        function visit(node, depth) {
            if (depth > 12 || ++count > 3000 || (node.type === 'dynamicBlock' && ++dynamic > 10)) return false;
            return (node.content || []).every((child) => visit(child, depth + 1));
        }
        return visit(document, 0);
    } catch {
        return false;
    }
}

// Sidebar custom content remains a small, static document.
export function withinSidebarDocumentLimits(document) {
    function hasLive(node) {
        return node.type === 'dynamicBlock' || (node.content || []).some(hasLive);
    }
    return withinDocumentLimits(document, 25000) && !hasLive(document);
}
