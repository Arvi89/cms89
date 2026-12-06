// Match Media\Contracts\ExternalEmbed. No remote fetching and no pasted HTML.
const validCoordinates = (value, count) => {
    if (typeof value !== 'string') return false;
    const parts = value.split(',');
    if (parts.length !== count || parts.some((part) => !/^-?[0-9]+(?:\.[0-9]+)?$/.test(part))) return false;
    const n = parts.map(Number);
    return count === 2
        ? Math.abs(n[0]) <= 90 && Math.abs(n[1]) <= 180
        : Math.abs(n[0]) <= 180 &&
              Math.abs(n[2]) <= 180 &&
              Math.abs(n[1]) <= 90 &&
              Math.abs(n[3]) <= 90 &&
              n[0] < n[2] &&
              n[1] < n[3];
};
export function normalizeEmbedSource(value) {
    if (typeof value !== 'string') return null;
    const raw = value.trim();
    // eslint-disable-next-line no-control-regex -- matches control characters on purpose
    if (!raw || raw.length > 2000 || /[\x00-\x20\x7f\x22\x27\x3c\x3e\\]/.test(raw)) return null;
    // Check the input path before URL normalizes dot segments.
    const match = raw.match(/^https:\/\/([^/?#]+)([^?#]*)(\?[^#]*)?$/i);
    if (
        !match ||
        match[1].includes('@') ||
        match[1].includes(':') ||
        /%(?:2f|5c|00|0a|0d)|(?:^|\/)\.\.?(\/|$)/i.test(match[2])
    )
        return null;
    let url;
    try {
        url = new URL(raw);
    } catch {
        return null;
    }
    const host = url.hostname.toLowerCase(),
        path = url.pathname,
        query = url.search;
    const sourceUrl = 'https://' + host + path + query;
    if (host === 'calendar.google.com' && path === '/calendar/embed') {
        const sources = url.searchParams.getAll('src');
        // eslint-disable-next-line no-control-regex -- matches control characters on purpose
        const controlCharacters = /[\x00-\x1f\x7f]/;
        if (
            sources.length &&
            sources.length <= 10 &&
            sources.every((source) => source.trim() && source.length <= 300 && !controlCharacters.test(source))
        )
            return { sourceUrl, embedUrl: sourceUrl, provider: 'google-calendar' };
    }
    const campaign = path.match(
        /^(\/associations\/[a-z0-9][a-z0-9-]*\/(?:adhesions|evenements|formulaires|collectes|boutiques)\/[a-z0-9][a-z0-9-]*)(\/widget(?:-vignette|-bouton|-compteur)?)?\/?$/,
    );
    if (['helloasso.com', 'www.helloasso.com'].includes(host) && campaign) {
        const base = 'https://www.helloasso.com' + campaign[1];
        return {
            sourceUrl: base + (campaign[2] || '') + query,
            embedUrl: base + (campaign[2] || '/widget') + query,
            provider: 'helloasso',
        };
    }
    if (
        ['openstreetmap.org', 'www.openstreetmap.org'].includes(host) &&
        path === '/export/embed.html' &&
        validCoordinates(url.searchParams.get('bbox'), 4) &&
        (!url.searchParams.has('marker') || validCoordinates(url.searchParams.get('marker'), 2))
    )
        return { sourceUrl, embedUrl: sourceUrl, provider: 'openstreetmap' };
    if (
        (host === 'eepurl.com' && /^\/[a-zA-Z0-9_-]+\/?$/.test(path)) ||
        (/^[a-z0-9-]+(?:\.us[0-9]+)?\.list-manage\.com$/.test(host) &&
            path.replace(/\/$/, '') === '/subscribe' &&
            url.searchParams.has('u') &&
            url.searchParams.has('id')) ||
        (['mailchi.mp', 'www.mailchi.mp'].includes(host) && /^\/[a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_-]+)?\/?$/.test(path))
    )
        return { sourceUrl, embedUrl: null, provider: 'mailchimp' };
    return null;
}
