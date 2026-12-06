<script>
    import { untrack } from 'svelte';
    import LocalGalleryDialog from './LocalGalleryDialog.svelte';
    import GalleryPicker from './GalleryPicker.svelte';
    import {
        insertGallery,
        updateGallery,
        updateGalleryAt,
        normalizeGallery,
        refreshGalleryPreviews,
    } from '../editor/core/gallery.js';
    import { withinDocumentLimits } from './document-limits.js';

    let {
        editor,
        media,
        config,
        index = null,
        position = null,
        range = null,
        onclose,
        validateDocument = withinDocumentLimits,
    } = $props();
    const targetNode = untrack(() =>
        position !== null
            ? editor.state.doc.nodeAt(position)
            : index !== null
              ? editor.state.doc.maybeChild(index)
              : null,
    );
    const editing = untrack(() => position !== null || index !== null);
    const linkedId = untrack(() => (targetNode?.type.name === 'gallery' ? targetNode.attrs.galleryId : null));
    const hasLibrary = untrack(() => !!config.galleryLibraryUrl);
    let mode = $state((editing && !linkedId) || !hasLibrary ? 'local' : 'library');
    let localDraft = $state.raw(null);
    let libraryDraft = $state.raw(null);

    function useGallery(gallery, { linked = true } = {}) {
        if (
            editing &&
            (position !== null ? editor.state.doc.nodeAt(position) : editor.state.doc.maybeChild(index)) !== targetNode
        ) {
            throw new Error('This gallery placement changed. Close the gallery library and reopen it.');
        }
        const attrs = {
            images: gallery.images.map(({ src, alt = '', caption = '' }) => ({ src, alt, caption })),
            layout: gallery.layout,
            columns: gallery.columns,
            lightbox: gallery.lightbox,
            galleryId: linked ? gallery.id : null,
        };
        if (editing && JSON.stringify(normalizeGallery(targetNode.attrs)) === JSON.stringify(normalizeGallery(attrs))) {
            onclose();
            return;
        }
        const command = !editing
            ? insertGallery(attrs, range, validateDocument)
            : position !== null
              ? updateGalleryAt(position, attrs, validateDocument)
              : updateGallery(index, attrs, validateDocument);
        if (!editor.chain().focus().command(command).run()) {
            throw new Error(
                'The gallery could not be placed here. Keep the document within its size limit, or choose fewer images.',
            );
        }
        onclose();
    }
    function saveToLibrary(attrs) {
        localDraft = attrs;
        libraryDraft = { ...attrs, name: '' };
        mode = 'library';
    }
</script>

{#if mode === 'library'}
    <GalleryPicker
        {media}
        {config}
        onselect={useGallery}
        {onclose}
        initialGalleryId={linkedId || null}
        initialGalleryDraft={libraryDraft}
        onchanged={(gallery) => refreshGalleryPreviews(editor, gallery.id)}
        onlocal={!linkedId
            ? () => {
                  mode = 'local';
              }
            : null}
    />
{:else}
    <LocalGalleryDialog
        {editor}
        {media}
        {config}
        {index}
        {position}
        {range}
        {onclose}
        {validateDocument}
        initialDraft={localDraft}
        onSaveToLibrary={hasLibrary ? saveToLibrary : null}
    />
{/if}
