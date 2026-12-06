<script>
    let { version, changed, prepare, request, locate, onunavailable, busy = $bindable(false) } = $props();
    let review = $state.raw(null);
    let error = $state('');
    let open = $state(false);
    let requested = $state(false);
    let versionConflict = $state(false);
    let passageNotice = $state(null);
    let hasSavedDraft = $derived(version > 0);
    let outdated = $derived(review && (review.version !== version || changed || versionConflict));

    function readReview(response, expectedVersion = null) {
        const value = response?.review;
        if (value === null && expectedVersion === null) return null;
        if (
            !Number.isSafeInteger(value?.version) ||
            value.version < 1 ||
            (expectedVersion !== null && value.version !== expectedVersion) ||
            !Array.isArray(value.findings) ||
            !value.findings.every(
                (finding) =>
                    finding && ['quote', 'reason', 'suggestion'].every((key) => typeof finding[key] === 'string'),
            )
        ) {
            throw new Error('The review service returned unreadable feedback. Please retry.');
        }
        return value;
    }

    $effect(() => {
        if (!hasSavedDraft || requested) return;
        let active = true;
        request('GET')
            .then((response) => {
                if (active && !requested) review = readReview(response);
            })
            .catch((reason) => {
                if (active && !requested) reportError(reason);
            });
        return () => {
            active = false;
        };
    });

    function reportError(reason) {
        if (reason.status === 404) {
            onunavailable();
            return;
        }
        error = reason.message;
        if (reason.draftChanged) versionConflict = true;
    }

    async function findPassage(finding, index) {
        passageNotice = null;
        const status = await locate(finding.quote, review.version);
        if (status === 'missing') {
            passageNotice = { index, text: 'This quote could not be matched to a passage in the editor.' };
        } else if (status === 'multiple') {
            passageNotice = { index, text: 'This quote appears in more than one place in the draft.' };
        }
    }

    export async function run() {
        if (busy) return;
        busy = true;
        requested = true;
        error = '';
        passageNotice = null;
        open = true;
        try {
            const savedVersion = await prepare();
            review = readReview(await request('POST', { version: savedVersion }), savedVersion);
            versionConflict = false;
        } catch (reason) {
            reportError(reason);
        } finally {
            busy = false;
        }
    }
</script>

{#if review || busy || error}
    <details class="draft-review" bind:open>
        <summary>
            Editorial review
            {#if review}<small>Version {review.version}{outdated ? ' · Out of date' : ''}</small>{/if}
            {#if error}<small>Review unavailable</small>{/if}
        </summary>
        {#if busy}<p role="status">Reviewing your saved draft…</p>{/if}
        {#if error}<p class="form-alert" role="alert">{error}</p>{/if}
        {#if review}
            {#if outdated}<p
                    >The draft has changed since this review. Choose <strong>Review draft</strong> for updated feedback.</p
                >{/if}
            {#if review.findings.length}
                <ol>
                    {#each review.findings as finding, index}
                        <li>
                            <blockquote>{finding.quote}</blockquote>
                            <p>{finding.reason}</p>
                            <p><strong>Suggestion</strong> {finding.suggestion}</p>
                            {#if !outdated && !busy && locate}
                                <button type="button" class="text-link" onclick={() => findPassage(finding, index)}
                                    >Find passage</button
                                >
                                {#if passageNotice?.index === index}<p class="settings-note" role="status"
                                        >{passageNotice.text}</p
                                    >{/if}
                            {/if}
                        </li>
                    {/each}
                </ol>
            {:else}
                <p>No suggestions for version {review.version}.</p>
            {/if}
        {/if}
    </details>
{/if}

<style>
    .draft-review {
        margin: 0 0 16px;
        padding: 12px 16px;
        border: 1px solid var(--line);
        border-radius: 8px;
        background: var(--paper);
        overflow-wrap: anywhere;
    }
    summary {
        cursor: pointer;
        font-weight: 600;
    }
    summary small {
        margin-inline-start: 0.5rem;
        color: var(--muted);
        font-weight: 400;
    }
    ol {
        padding-inline-start: 1.5rem;
    }
    li + li {
        margin-top: 1rem;
    }
    blockquote {
        margin: 0.5rem 0;
        padding-inline-start: 0.75rem;
        border-inline-start: 3px solid var(--line);
        white-space: pre-line;
    }
    p,
    button {
        margin: 0.5rem 0 0;
    }
</style>
