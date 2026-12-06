// The persisted tree is the source of truth. Flat rows are a view, never a
// second store of ordering or parent relationships.
const MAX_MENU_DEPTH = 3;
export const MAX_MENU_ITEMS = 100;

export function isMenuTree(tree) {
    const seen = new Set();
    function validBranch(items, depth) {
        if (!Array.isArray(items) || (items.length > 0 && depth > MAX_MENU_DEPTH)) return false;
        return items.every((item) => {
            if (
                !item ||
                typeof item.id !== 'string' ||
                typeof item.label !== 'string' ||
                typeof item.type !== 'string' ||
                (item.breadcrumbOnly !== undefined && typeof item.breadcrumbOnly !== 'boolean') ||
                (item.target !== null && typeof item.target !== 'string') ||
                seen.has(item.id) ||
                seen.size >= MAX_MENU_ITEMS
            )
                return false;
            seen.add(item.id);
            return validBranch(item.children, depth + 1);
        });
    }
    return validBranch(tree, 1);
}

export function flattenMenu(items, parentId = null, depth = 0) {
    return items.flatMap((item) => [
        { ...item, parentId, depth },
        ...flattenMenu(item.children || [], item.id, depth + 1),
    ]);
}

function menuDepth(items) {
    return items.length ? 1 + Math.max(...items.map((item) => menuDepth(item.children || []))) : 0;
}

export function updateMenuItem(items, id, values) {
    return items.map((item) =>
        item.id === id
            ? { ...item, ...values }
            : { ...item, children: updateMenuItem(item.children || [], id, values) },
    );
}

export function removeMenuItem(items, id) {
    return items
        .filter((item) => item.id !== id)
        .map((item) => ({ ...item, children: removeMenuItem(item.children || [], id) }));
}

export function moveMenuItem(items, id, parentId = null, beforeId = null) {
    const rows = flattenMenu(items);
    const moving = rows.find((item) => item.id === id);
    if (!moving) return items;
    if (parentId === id || flattenMenu(moving.children || []).some((item) => item.id === parentId)) return items;
    if (parentId !== null && !rows.some((item) => item.id === parentId)) return items;
    const branch = { ...moving };
    delete branch.parentId;
    delete branch.depth;
    const remaining = removeMenuItem(items, id);
    function insert(list) {
        const position = beforeId === null ? list.length : list.findIndex((item) => item.id === beforeId);
        if (position < 0) return null;
        return [...list.slice(0, position), branch, ...list.slice(position)];
    }
    let changed;
    if (parentId === null) changed = insert(remaining);
    else {
        let inserted = false;
        changed = remaining.map(function visit(item) {
            if (item.id === parentId) {
                const children = insert(item.children || []);
                if (!children) return item;
                inserted = true;
                return { ...item, children };
            }
            return { ...item, children: (item.children || []).map(visit) };
        });
        if (!inserted) return items;
    }
    return changed && menuDepth(changed) <= MAX_MENU_DEPTH ? changed : items;
}

export function moveMenuSibling(items, id, direction) {
    const rows = flattenMenu(items);
    const moving = rows.find((item) => item.id === id);
    if (!moving || ![-1, 1].includes(direction)) return items;
    const siblings = rows.filter((item) => item.parentId === moving.parentId);
    const index = siblings.findIndex((item) => item.id === id);
    const destination = index + direction;
    if (destination < 0 || destination >= siblings.length) return items;
    const before = direction === -1 ? siblings[destination].id : siblings[destination + 1]?.id || null;
    return moveMenuItem(items, id, moving.parentId, before);
}

export function parentChoices(items, id) {
    const rows = flattenMenu(items);
    const moving = rows.find((item) => item.id === id);
    if (!moving) return [];
    const descendants = new Set(flattenMenu(moving.children || []).map((item) => item.id));
    const branchDepth = 1 + menuDepth(moving.children || []);
    return [
        { id: '', label: 'Top level' },
        ...rows
            .filter(
                (candidate) =>
                    candidate.id !== id &&
                    !descendants.has(candidate.id) &&
                    candidate.depth + 1 + branchDepth <= MAX_MENU_DEPTH,
            )
            .map((candidate) => ({ id: candidate.id, label: '  '.repeat(candidate.depth) + candidate.label })),
    ];
}

export function newMenuItem(type, target, label) {
    const values = new Uint8Array(16);
    globalThis.crypto.getRandomValues(values);
    return {
        id: Array.from(values, (value) => value.toString(16).padStart(2, '0')).join(''),
        type,
        target,
        label,
        children: [],
    };
}
