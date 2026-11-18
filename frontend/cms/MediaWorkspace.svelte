<script>
    import { untrack } from 'svelte';
    import MediaLibrary from './MediaLibrary.svelte';
    import GalleriesWorkspace from './GalleriesWorkspace.svelte';
    import './galleries.css';
    import { galleryDraftFromMedia } from './media-defaults.js';
    let {media,config}=$props();
    const initial=untrack(()=>{
        try {
            const url=new URL(window.location.href);
            const gallery=url.searchParams.get('gallery');
            return {view:url.searchParams.get('view')==='galleries' || /^[a-f0-9]{32}$/.test(gallery || '') ? 'galleries' : 'files',gallery:/^[a-f0-9]{32}$/.test(gallery || '') ? gallery : null};
        } catch {return {view:'files',gallery:null};}
    });
    let view=$state(initial.view);
    let initialGallery=$state(initial.gallery);
    let galleries=$state();
    let files=$state();
    let initialGalleryDraft=$state.raw(null);
    function change(next) {
        const apply=()=>{
            view=next;initialGallery=null;initialGalleryDraft=null;
            try {
                const url=new URL(window.location.href);
                url.searchParams.delete('gallery');
                if(next==='galleries')url.searchParams.set('view','galleries');
                else url.searchParams.delete('view');
                history.replaceState(history.state,'',url);
            } catch { /* Navigation still works without history access. */ }
        };
        if(view==='galleries' && galleries)galleries.requestClose(apply);
        else if(view==='files' && files)files.requestClose(apply);
        else apply();
    }
    function createGallery(images) {
        const draft=galleryDraftFromMedia(images);
        const apply=()=>{
            view='galleries';initialGallery=null;initialGalleryDraft=draft;
            try {
                const url=new URL(window.location.href);
                url.searchParams.delete('gallery');url.searchParams.set('view','galleries');
                history.replaceState(history.state,'',url);
            } catch { /* The gallery can still be created without history access. */ }
        };
        if(files)files.requestClose(apply);
        else apply();
    }
</script>
<div class="media-workspace">
    <nav class="media-workspace-tabs" aria-label="Media views"><button type="button" aria-pressed={view==='files'} onclick={()=>change('files')}>Files</button><button type="button" aria-pressed={view==='galleries'} onclick={()=>change('galleries')}>Galleries</button></nav>
    {#if view==='galleries'}<GalleriesWorkspace bind:this={galleries} {media} {config} initialGalleryId={initialGallery} {initialGalleryDraft} />{:else}<MediaLibrary bind:this={files} {media} {config} standalone onCreateGallery={createGallery} />{/if}
</div>
