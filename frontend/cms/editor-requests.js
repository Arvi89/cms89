// JSON requests made by the page and post editor. Errors carry a message written for the
// editor plus the fields the editor branches on (status, draft and schedule conflicts).

const unreachable = 'Could not reach the server. Your writing is still in this tab. Check your connection and retry.';
const expiredSession = 'Your session may have expired. Keep this tab open and sign in again in another tab.';

/**
 * @param {{ csrf: string, contentLabel: string, pageId: () => string, fetch?: typeof fetch }} options
 */
export function createEditorRequests({ csrf, contentLabel, pageId, fetch: send = (...args) => fetch(...args) }) {
    async function json(url, method, data, fallback = 'Could not save. Check your connection and try again.') {
        const response = await send(url, {
            method,
            credentials: 'same-origin',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'X-CSRF-Token': csrf },
            body: data === undefined ? undefined : JSON.stringify(data),
        }).catch(() => {
            throw new Error(unreachable);
        });
        const body = await response.json().catch(() => null);
        if (!response.ok || response.redirected) {
            const message =
                response.redirected || response.status === 401 || response.status === 403
                    ? expiredSession
                    : body?.message || body?.detail || fallback;
            throw Object.assign(new Error(message), {
                status: response.status,
                draftChanged: body?.draftChanged === true,
                scheduleConflict: body?.code === 'schedule_conflict',
                schedule: body?.schedule ?? null,
            });
        }
        return body;
    }

    /** Settings endpoints answer with a plain object. */
    async function metadata(url, method, data) {
        const body = await json(url, method, data);
        if (!body || typeof body !== 'object' || Array.isArray(body)) {
            throw new Error('The server returned unreadable settings. Please retry.');
        }
        return body;
    }

    /** Draft endpoints answer with the saved page or post. */
    async function draft(url, method, data) {
        const body = await json(url, method, data);
        if (!isDraftResponse(body, pageId())) {
            throw new Error(
                'The server returned an unreadable ' +
                    contentLabel +
                    ' response. Your writing is still in this tab. Please retry.',
            );
        }
        return body;
    }

    return { json, metadata, draft };
}

export function isDraftResponse(body, id) {
    return (
        !!body &&
        !Array.isArray(body) &&
        body.id === id &&
        Number.isSafeInteger(body.version) &&
        body.version >= 1 &&
        typeof body.title === 'string' &&
        typeof body.slug === 'string' &&
        ['draft', 'published'].includes(body.status) &&
        typeof body.hasUnpublishedChanges === 'boolean' &&
        (body.publishedSlug === null || typeof body.publishedSlug === 'string')
    );
}
