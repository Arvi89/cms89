<script>
    import { onMount } from 'svelte';
    import GalleriesWorkspace from './GalleriesWorkspace.svelte';
    import './galleries.css';
    let {
        media,
        config,
        onselect,
        onclose,
        initialGalleryId = null,
        initialGalleryDraft = null,
        onlocal = null,
        onchanged = () => {},
    } = $props();
    let dialog = $state(),
        workspace = $state();
    function close() {
        workspace?.requestClose(onclose);
    }
    onMount(() => {
        dialog.showModal();
    });
</script>

<dialog
    class="gallery-picker-dialog"
    bind:this={dialog}
    aria-label="Choose a saved gallery"
    oncancel={(event) => {
        event.preventDefault();
        close();
    }}
>
    <div class="gallery-picker-close"
        ><button type="button" class="icon-button" aria-label="Close gallery library" onclick={close}>×</button></div
    >
    <GalleriesWorkspace
        bind:this={workspace}
        {media}
        {config}
        {initialGalleryId}
        {initialGalleryDraft}
        selecting
        {onselect}
        {onclose}
        {onchanged}
    />
    {#if onlocal && !initialGalleryId}<div class="gallery-picker-local"
            ><button type="button" class="gallery-text-button" onclick={() => workspace?.requestClose(onlocal)}
                >Create a page-only gallery</button
            ><span class="gallery-note">For images you only want to arrange here.</span></div
        >{/if}
</dialog>
