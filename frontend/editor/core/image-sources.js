// Applications can supply a stricter policy without changing image editing.
export function safeImageSource(source) {
    // eslint-disable-next-line no-control-regex -- matches control characters on purpose
    if (typeof source !== 'string' || !source || source.length > 2000 || /[\x00-\x20\x7f\\]/.test(source)) return false;
    if (source.startsWith('/')) return !source.startsWith('//');
    if (!/^https?:\/\//i.test(source)) return false;
    try {
        const url = new URL(source);
        return !!url.hostname && !url.username && !url.password;
    } catch {
        return false;
    }
}
