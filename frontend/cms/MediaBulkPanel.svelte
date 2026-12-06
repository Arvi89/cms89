<script>
    // Actions for the files selected in the standalone media library.
    let {
        panel = $bindable(),
        folder = $bindable(),
        id,
        selected,
        visibleCount,
        limit,
        folders,
        busy,
        conflict,
        error,
        archived,
        galleryAvailable,
        canCreateGallery,
        onback,
        onselectvisible,
        onclear,
        onbatch,
        oncreategallery,
        onreload,
    } = $props();
</script>

<aside class="media-placement media-bulk-panel" {id} bind:this={panel} tabindex="-1" aria-label="Selected files">
    <button type="button" class="media-text-button media-back-to-library" onclick={onback}>← Back to files</button>
    <h3>{selected.length} {selected.length === 1 ? 'file' : 'files'} selected</h3>
    <div class="media-bulk-selection"
        ><button type="button" class="media-text-button" disabled={busy || !visibleCount} onclick={onselectvisible}
            >Select visible{visibleCount > limit ? ' (up to ' + limit + ')' : ''}</button
        ><button type="button" class="media-text-button" disabled={busy || !selected.length} onclick={onclear}
            >Clear selection</button
        ></div
    >
    <p class="media-bulk-note">Choose files in the results. Load more to include additional visible files.</p>
    {#if selected.length}
        <ul class="media-bulk-names"
            >{#each selected.slice(0, 5) as item}<li>{item.name}</li>{/each}{#if selected.length > 5}<li
                    >+{selected.length - 5} more</li
                >{/if}</ul
        >
        <label
            >Collection<select aria-label="Collection for selected files" bind:value={folder} disabled={busy}
                ><option value="__choose__" disabled>Choose collection</option><option value="">No collection</option
                >{#each folders as folder}<option value={folder.id}>{folder.name}</option>{/each}</select
            ></label
        >
        <button
            type="button"
            class="media-outline-button"
            disabled={busy || conflict || folder === '__choose__'}
            onclick={() => onbatch('move')}>Move selected</button
        >
        {#if archived}<button
                type="button"
                class="media-outline-button"
                disabled={busy || conflict}
                onclick={() => onbatch('restore')}>Restore selected</button
            >
        {:else}<button
                type="button"
                class="media-outline-button"
                disabled={busy || conflict}
                onclick={() => onbatch('archive')}>Archive selected</button
            ><p class="media-bulk-note">Archiving hides files from new selections. Existing content keeps working.</p
            >{/if}
        {#if galleryAvailable}<button
                type="button"
                class="button button-small"
                disabled={busy || !canCreateGallery}
                onclick={oncreategallery}>Create gallery</button
            >{#if !canCreateGallery}<p class="media-bulk-note">Select 1–20 active images to create a gallery.</p
                >{/if}{/if}
    {/if}
    {#if error}<div class="media-metadata-error" role="alert"
            ><p>{error}</p>{#if conflict}<button type="button" class="media-outline-button" onclick={onreload}
                    >Reload library</button
                >{/if}</div
        >{/if}
</aside>
