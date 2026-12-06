import { normalizeSeo, normalizeTaxonomyIds } from './document-metadata.js';
import { isCmsImageSource } from './image-policy.js';
import { normalizeSidebar } from './sidebar-selection.js';

// Keys identify immutable snapshots. Cleaning up a snapshot cannot erase a newer
// write by its owner, even across tabs. Each editor retains one live checkpoint.
const copyPrefix = (scope) => scope + ':copy:';

export function createDraftRecovery() {
    let checkpoint = null;

    const has = (copy) => !!copy?.key && localStorage.getItem(copy.key) === copy.raw;

    function discard(copy) {
        if (has(copy)) {
            localStorage.removeItem(copy.key);
        }
        if (copy === checkpoint) checkpoint = null;
    }

    return {
        list(scope, newScope) {
            const keys = Array.from({ length: localStorage.length }, (_, index) => localStorage.key(index));
            const copies = [];
            for (const key of keys) {
                if (!key || ![scope, newScope].some((value) => key === value || key.startsWith(copyPrefix(value))))
                    continue;
                const raw = localStorage.getItem(key);
                if (!raw) continue;
                try {
                    const snapshot = JSON.parse(raw);
                    if (snapshot && typeof snapshot === 'object') copies.push({ ...snapshot, key, raw });
                } catch {
                    // One invalid legacy cache does not hide other usable drafts.
                }
            }
            return copies.sort((left, right) => (Date.parse(right.time) || 0) - (Date.parse(left.time) || 0));
        },

        save(scope, snapshot) {
            const serialized = JSON.stringify(snapshot);
            if (checkpoint?.scope === scope && checkpoint.serialized === serialized && has(checkpoint)) return;
            const token = Array.from(crypto.getRandomValues(new Uint32Array(4)), (value) =>
                value.toString(16).padStart(8, '0'),
            ).join('');
            const copy = {
                scope,
                serialized,
                key: copyPrefix(scope) + token,
                raw: JSON.stringify({ ...snapshot, time: new Date().toISOString() }),
            };
            const { key } = copy;
            localStorage.setItem(key, copy.raw);
            const previous = checkpoint;
            checkpoint = copy;
            discard(previous);
        },

        clear() {
            discard(checkpoint);
        },
        discard,
        has,
        release() {
            const copy = checkpoint;
            checkpoint = null;
            if (copy) return { ...JSON.parse(copy.raw), key: copy.key, raw: copy.raw };
            return null;
        },
    };
}

/**
 * Validates a stored browser copy before it is offered for restore and fills in fields that
 * older copies did not record. Returns null for copies of another saved document or that
 * fail validation.
 *
 * @param {{ pageId: string, savedVersion: number, isPost: boolean, page: Record<string, any> }} context
 */
export function recoverableCopy(copy, { pageId, savedVersion, isPost, page }) {
    const { draft } = copy;
    if (
        typeof copy.id !== 'string' ||
        !/^[a-f0-9]{32}$/.test(copy.id) ||
        (savedVersion > 0 && copy.id !== pageId) ||
        draft?.document?.version !== 1 ||
        typeof draft.title !== 'string' ||
        typeof draft.slug !== 'string' ||
        (draft.showTitle !== undefined && typeof draft.showTitle !== 'boolean') ||
        (draft.showDate !== undefined && typeof draft.showDate !== 'boolean') ||
        (isPost && draft.excerpt !== undefined && typeof draft.excerpt !== 'string') ||
        (isPost &&
            draft.featuredImage != null &&
            (typeof draft.featuredImage !== 'object' ||
                Array.isArray(draft.featuredImage) ||
                !isCmsImageSource(draft.featuredImage.src) ||
                typeof draft.featuredImage.alt !== 'string'))
    ) {
        return null;
    }
    const normalized = {
        title: draft.title,
        slug: draft.slug,
        document: draft.document,
        showTitle: draft.showTitle ?? true,
        showDate: draft.showDate ?? true,
        seo: normalizeSeo(draft.seo ?? page.seo),
        ...(isPost
            ? {
                  excerpt: draft.excerpt ?? '',
                  featuredImage: draft.featuredImage ?? null,
                  taxonomyIds: normalizeTaxonomyIds(draft.taxonomyIds ?? page.taxonomyIds),
                  reading: draft.reading ?? page.reading ?? { seriesId: null, showToc: false },
              }
            : { sidebar: normalizeSidebar(draft.sidebar ?? page.sidebar) }),
    };
    return { ...copy, draft: normalized };
}
