<script>
    import { onMount, untrack } from 'svelte';
    import RichTextEditor from '../editor/components/RichTextEditor.svelte';
    import { emptyDocument } from '../editor/core/create-editor.js';
    import MediaLibrary from './MediaLibrary.svelte';
    import GalleryDialog from './GalleryDialog.svelte';
    import { createMediaClient } from './media-client.js';
    import PatternDialog from './PatternDialog.svelte';
    import { isCmsImageSource, isCmsFileSource } from './image-policy.js';
    import { withinSidebarDocumentLimits } from './document-limits.js';

    let { field, config } = $props();
    const media = untrack(() => createMediaClient(config));
    const resolveGallery = untrack(() => (config.galleryItemUrl ? (id, options) => media.gallery(id, options) : null));
    let mediaRequest = $state.raw(null);
    const unreadable = 'This content could not be read. Edit the content to replace it, or reload the saved version.';
    function readDocument(value) {
        const document = JSON.parse(value);
        if (
            !document ||
            Array.isArray(document) ||
            document.version !== 1 ||
            document.type !== 'doc' ||
            !Array.isArray(document.content)
        )
            throw new Error(unreadable);
        return document;
    }
    const initialValue = untrack(() => field.value);
    const initial = untrack(() => {
        try {
            return { document: readDocument(initialValue), error: '' };
        } catch {
            return { document: emptyDocument(), error: unreadable };
        }
    });
    let root;
    let editor = $state.raw(null);
    let request = $state.raw(null);
    let error = $state(initial.error);
    let initialized = false;
    let savedDocument;
    function changed(document) {
        const value = JSON.stringify(document);
        if (!initialized) {
            initialized = true;
            if (initial.error) return;
            savedDocument = value;
        }
        const next = value === savedDocument ? initialValue : value;
        if (field.value !== next) {
            field.value = next;
            field.dispatchEvent(new Event('change', { bubbles: true }));
        }
        error = withinSidebarDocumentLimits(document) ? '' : 'Keep sidebar content below 25 KB and use static blocks.';
    }
    onMount(() => {
        const form = root.closest('form');
        const submit = (event) => {
            try {
                if (withinSidebarDocumentLimits(readDocument(field.value))) return;
                error = 'Keep sidebar content below 25 KB and use static blocks.';
            } catch {
                error = unreadable;
            }
            event.preventDefault();
            root.querySelector('[role="textbox"]')?.focus();
        };
        form?.addEventListener('submit', submit);
        return () => form?.removeEventListener('submit', submit);
    });
</script>

<div class="inline-document-editor" bind:this={root}>
    <RichTextEditor
        {resolveGallery}
        initialDocument={initial.document}
        ariaLabel="Custom sidebar content"
        isImageSource={isCmsImageSource}
        isFileSource={isCmsFileSource}
        onRequestImage={config.mediaLibraryUrl
            ? (value) => {
                  mediaRequest = { ...value, kind: 'image' };
              }
            : null}
        onRequestMedia={config.mediaLibraryUrl
            ? (value) => {
                  mediaRequest = value;
              }
            : null}
        onReady={(instance) => {
            editor = instance;
        }}
        onChange={changed}
        onRequestPatterns={(value) => {
            request = { ...value, mode: 'insert' };
        }}
    />
    {#if error}<p class="form-alert" role="alert">{error}</p>{/if}
    <p class="microcopy">Use / for blocks or insert a saved pattern. Keep this area short and useful.</p>
    {#if mediaRequest && editor && mediaRequest.kind === 'gallery'}<GalleryDialog
            {editor}
            {media}
            config={{ ...config, mediaContentLabel: 'content area' }}
            index={mediaRequest.index}
            position={mediaRequest.position ?? null}
            range={mediaRequest.range}
            validateDocument={withinSidebarDocumentLimits}
            onclose={() => {
                mediaRequest = null;
            }}
        />{:else if mediaRequest && editor}<MediaLibrary
            {editor}
            {media}
            config={{ ...config, mediaContentLabel: 'content area' }}
            index={mediaRequest.index}
            position={mediaRequest.position ?? null}
            range={mediaRequest.range}
            kind={mediaRequest.kind || 'image'}
            initialSource={mediaRequest.sourceUrl || mediaRequest.source || ''}
            onclose={() => {
                mediaRequest = null;
            }}
        />{/if}
    {#if request && editor}<PatternDialog
            {config}
            {editor}
            {request}
            validateDocument={withinSidebarDocumentLimits}
            onclose={() => {
                request = null;
            }}
        />{/if}
</div>
