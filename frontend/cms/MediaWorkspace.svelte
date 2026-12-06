<script>
    import { untrack } from 'svelte';
    import MediaLibrary from './MediaLibrary.svelte';
    import GalleriesWorkspace from './GalleriesWorkspace.svelte';
    import './galleries.css';
    import { galleryDraftFromMedia } from './media-defaults.js';
    import { readMediaLocation, writeMediaLocation } from './media-workspace-location.js';
    let { media, config } = $props();
    const initial = untrack(() => readMediaLocation(new URL(window.location.href)));
    let fileLocation = $state.raw(initial.galleries ? null : initial);
    let view = $state(initial.galleries ? 'galleries' : 'files');
    let galleryLocation = $state.raw(
        initial.galleries ? { gallery: initial.gallery, search: initial.search, status: initial.status } : {},
    );
    let galleries = $state();
    let files = $state();
    let inspectorBusy = $state(false);
    let initialGalleryDraft = $state.raw(null);
    function updateFiles(location) {
        fileLocation = location;
        if (view === 'files') writeMediaLocation(location);
    }
    function updateGalleries(location) {
        galleryLocation = location;
        if (view === 'galleries') writeMediaLocation({ tab: 'galleries', ...location });
    }
    function change(next) {
        if (next === view) return;
        const apply = () => {
            view = next;
            initialGalleryDraft = null;
            writeMediaLocation(
                next === 'galleries' ? { tab: 'galleries', ...galleryLocation } : fileLocation || { tab: 'library' },
            );
        };
        if (view === 'galleries' && galleries) galleries.requestClose(apply);
        else if (view === 'files' && files) files.requestClose(apply);
        else apply();
    }
    function createGallery(images) {
        const draft = galleryDraftFromMedia(images);
        const apply = () => {
            view = 'galleries';
            initialGalleryDraft = draft;
            updateGalleries({ ...galleryLocation, gallery: null });
        };
        if (files) files.requestClose(apply);
        else apply();
    }
</script>

<div class="media-workspace">
    <nav class="media-workspace-tabs" aria-label="Media views"
        ><button type="button" disabled={inspectorBusy} aria-pressed={view === 'files'} onclick={() => change('files')}
            >Files</button
        ><button
            type="button"
            disabled={inspectorBusy}
            aria-pressed={view === 'galleries'}
            onclick={() => change('galleries')}>Galleries</button
        ></nav
    >
    {#if view === 'galleries'}<GalleriesWorkspace
            bind:this={galleries}
            {media}
            {config}
            initialGalleryId={galleryLocation.gallery}
            initialSearch={galleryLocation.search}
            initialStatus={galleryLocation.status}
            {initialGalleryDraft}
            onlocationchange={updateGalleries}
        />{:else}<MediaLibrary
            bind:this={files}
            {media}
            {config}
            standalone
            initialLocation={fileLocation}
            onlocationchange={updateFiles}
            oninspectorbusychange={(value) => {
                inspectorBusy = value;
            }}
            onCreateGallery={createGallery}
        />{/if}
</div>
