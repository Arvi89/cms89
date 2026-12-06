import { safeImageSource } from './image-sources.js';

// Defaults stay useful outside the CMS; hosts may enforce their own asset paths.
export const safeFileSource = safeImageSource;

export function normalizeVideoSource(value) {
    if (typeof value !== 'string') return null;
    value = value.trim();
    // eslint-disable-next-line no-control-regex -- matches control characters on purpose
    if (!value || value.length > 2048 || /[\x00-\x20\x7f\\]/.test(value)) return null;
    if (!/^[a-z][a-z0-9+.-]*:/i.test(value)) value = 'https://' + value;
    let url;
    try {
        url = new URL(value);
    } catch {
        return null;
    }
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.port) return null;
    const host = url.hostname.toLowerCase();
    if (/:[0-9]+$/.test(/^[a-z][a-z0-9+.-]*:\/\/([^/?#]*)/i.exec(value)?.[1] || '')) return null;
    const path = url.pathname.replace(/\/$/, '');
    let id;
    if (['youtu.be', 'www.youtu.be'].includes(host)) id = path.slice(1);
    else if (
        [
            'youtube.com',
            'www.youtube.com',
            'm.youtube.com',
            'youtube-nocookie.com',
            'www.youtube-nocookie.com',
        ].includes(host)
    ) {
        id = path === '/watch' ? url.searchParams.get('v') : /^\/(?:embed|shorts|live)\/([^/]+)$/.exec(path)?.[1];
    }
    if (id !== undefined && /^[a-zA-Z0-9_-]{11}$/.test(id || '')) {
        return {
            provider: 'youtube',
            sourceUrl: 'https://www.youtube.com/watch?v=' + id,
            embedUrl: 'https://www.youtube-nocookie.com/embed/' + id,
        };
    }
    if (!['vimeo.com', 'www.vimeo.com', 'player.vimeo.com'].includes(host)) return null;
    const match = /^\/(?:video\/)?([1-9][0-9]{0,11})(?:\/([a-fA-F0-9]{6,32}))?$/.exec(path);
    if (!match) return null;
    const hash = (match[2] || url.searchParams.get('h') || '').toLowerCase();
    if (hash && !/^[a-f0-9]{6,32}$/.test(hash)) return null;
    return {
        provider: 'vimeo',
        sourceUrl: 'https://vimeo.com/' + match[1] + (hash ? '/' + hash : ''),
        embedUrl: 'https://player.vimeo.com/video/' + match[1] + (hash ? '?h=' + hash : ''),
    };
}

export function mediaFileSize(bytes) {
    if (!Number.isSafeInteger(bytes) || bytes < 1) return 'PDF';
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return Math.ceil(bytes / 1024) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}
