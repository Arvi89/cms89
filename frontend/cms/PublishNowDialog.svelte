<script>
    // Confirms publishing immediately when a scheduled version is already queued.
    let { dialog = $bindable(), idPrefix, contentLabel, proposal, timezone, locked, onconfirm } = $props();
</script>

<dialog bind:this={dialog} class="publish-now-dialog" aria-labelledby={idPrefix + '-publish-now-title'}>
    {#if proposal}
        <h2 id={idPrefix + '-publish-now-title'}>Publish this {contentLabel} now?</h2>
        {#if proposal.message}<p role="status">{proposal.message}</p>{/if}
        <p>Publishing now saves your latest draft, makes it live, and cancels the queued version.</p>
        <p>
            {#if proposal.schedule.title}<strong>{proposal.schedule.title}</strong> ·
            {/if}
            Saved version {proposal.schedule.version} ·
            <time datetime={proposal.schedule.at}
                >{new Intl.DateTimeFormat(undefined, {
                    timeZone: timezone,
                    dateStyle: 'medium',
                    timeStyle: 'short',
                }).format(new Date(proposal.schedule.at))}</time
            >
            · {timezone}
        </p>
        <div class="publish-now-actions">
            <button type="button" class="button button-secondary button-small" onclick={() => dialog.close()}
                >Keep schedule</button
            >
            <button type="button" class="button button-small" disabled={locked} onclick={onconfirm}
                >Publish now and cancel schedule</button
            >
        </div>
    {/if}
</dialog>

<style>
    .publish-now-dialog {
        width: min(520px, calc(100vw - 32px));
        padding: 24px;
        color: var(--ink);
        background: var(--white);
        border: 1px solid var(--line);
        border-radius: 12px;
        overflow-wrap: anywhere;
    }
    .publish-now-dialog::backdrop {
        background: #102a2599;
    }
    .publish-now-dialog h2 {
        margin: 0 0 10px;
        font-size: 1.3rem;
    }
    .publish-now-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
        margin-top: 20px;
    }
</style>
