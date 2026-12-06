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
