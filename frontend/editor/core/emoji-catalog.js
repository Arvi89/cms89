import { emojiData } from './emoji-data.js';

function normalized(value) {
    return typeof value === 'string' ? value.toLowerCase().replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim() : '';
}
export const emojiCatalog = Object.freeze(
    emojiData.map(([id, name, emoji, aliases, keywords]) =>
        Object.freeze({
            id,
            name,
            emoji,
            aliases: Object.freeze(aliases),
            keywords: Object.freeze(keywords),
        }),
    ),
);
const byShortcode = new Map();
for (const entry of emojiCatalog) {
    for (const shortcode of [entry.id, ...entry.aliases]) {
        byShortcode.set(shortcode.toLowerCase(), entry);
        byShortcode.set(shortcode.toLowerCase().replaceAll('-', '_'), entry);
    }
}
const popularIds = [
    'smile',
    'joy',
    'heart',
    '+1',
    'tada',
    'rocket',
    'sparkles',
    'wave',
    'fire',
    'thinking_face',
    'eyes',
    'white_check_mark',
];
const popular = popularIds.map((id) => byShortcode.get(id)).filter(Boolean);
const indexed = emojiCatalog.map((entry, index) => ({
    entry,
    index,
    codes: [entry.id, ...entry.aliases].map(normalized),
    name: normalized(entry.name),
    keywords: entry.keywords.map(normalized),
}));

export function exactEmoji(query) {
    if (typeof query !== 'string') return null;
    return byShortcode.get(query.toLowerCase()) || null;
}

export function searchEmojis(query = '', limit = 8) {
    const count = Number.isInteger(limit) ? Math.max(0, Math.min(50, limit)) : 8;
    if (!count || typeof query !== 'string' || query.length > 100) return [];
    const term = normalized(query);
    if (!term) return popular.slice(0, count);
    const terms = term.split(' ');
    const ranked = [];
    for (const row of indexed) {
        let rank;
        if (row.codes.includes(term)) rank = 0;
        else if (row.codes.some((code) => code.startsWith(term))) rank = 1;
        else if (row.name.startsWith(term)) rank = 2;
        else if (terms.every((part) => [...row.codes, row.name, ...row.keywords].some((word) => word.startsWith(part))))
            rank = 3;
        else if (terms.every((part) => [...row.codes, row.name, ...row.keywords].some((word) => word.includes(part))))
            rank = 4;
        else continue;
        ranked.push({ ...row, rank });
    }
    ranked.sort((left, right) => left.rank - right.rank || left.index - right.index);
    return ranked.slice(0, count).map((row) => row.entry);
}
