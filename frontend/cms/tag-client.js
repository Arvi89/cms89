// The CMS adapter owns HTTP/session/CSRF; the input only receives callbacks.
export function createTagClient(config) {
    if (!config.tagsUrl) return null;
    function term(value) {
        return (
            value &&
            /^[a-f0-9]{32}$/.test(value.id) &&
            value.type === 'tag' &&
            typeof value.name === 'string' &&
            typeof value.slug === 'string'
        );
    }
    async function request(url, options) {
        const response = await fetch(url, {
            credentials: 'same-origin',
            ...options,
            headers: { Accept: 'application/json', ...options?.headers },
        }).catch((error) => {
            if (error.name === 'AbortError') throw error;
            throw new Error('Could not reach the tag library. Check your connection and try again.');
        });
        const json = await response.json().catch(() => ({}));
        if (!response.ok || response.redirected) {
            if (response.redirected || [401, 403].includes(response.status))
                throw new Error('Your session may have expired. Sign in again before creating tags.');
            throw new Error(json.message || json.detail || 'Could not update tags. Try again.');
        }
        return json;
    }
    return {
        async search(query, { signal } = {}) {
            const url = new URL(config.tagsUrl, window.location.origin);
            url.searchParams.set('search', query);
            url.searchParams.set('limit', '10');
            const result = await request(url, { signal });
            if (!Array.isArray(result.items) || !result.items.every(term))
                throw new Error('The tag library returned an invalid response. Try again.');
            return result.items;
        },
        async create(name, { signal } = {}) {
            const result = await request(config.tagsUrl, {
                method: 'POST',
                signal,
                headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': config.csrf },
                body: JSON.stringify({ name }),
            });
            if (!term(result)) throw new Error('The tag library returned an invalid response. Try again.');
            return result;
        },
    };
}
