<script>
    import { onMount, untrack, tick } from 'svelte';
    import PublicationPanel from './PublicationPanel.svelte';
    import PostReadingSettings from './PostReadingSettings.svelte';
    import RichTextEditor from '../editor/components/RichTextEditor.svelte';
    import { serializeDocument } from '../editor/core/create-editor.js';
    import { slugify } from './page-utils.js';
    import { isCmsImageSource, isCmsFileSource } from './image-policy.js';
    import { createMediaClient } from './media-client.js';
    import PatternDialog from './PatternDialog.svelte';
    import DocumentMetadata from './DocumentMetadata.svelte';
    import SidebarSelection from './SidebarSelection.svelte';
    import { normalizeSidebar } from './sidebar-selection.js';
    import { createTagClient } from './tag-client.js';
    import { normalizeSeo, normalizeTaxonomyIds } from './document-metadata.js';
    import MediaLibrary from './MediaLibrary.svelte';
    import GalleryDialog from './GalleryDialog.svelte';
    import { createCustomBlocks } from './custom-blocks.js';
    import { SaveQueue } from './save-queue.js';
    import { readEditorSettings, rememberEditorSettings } from './editor-preferences.js';
    let { config } = $props();
    const initial = untrack(() => config);
    const isPost = initial.contentType === 'post';
    const fixedRoute = !!initial.page.routeKey;
    const contentLabel = isPost ? 'post' : 'page';
    const contentTitle = isPost ? 'Post' : 'Page';
    const media = createMediaClient(initial);
    const resolveGallery = initial.galleryItemUrl ? (id,options) => media.gallery(id,options) : null;
    const tags = createTagClient(initial);
    let taxonomyTerms = $state.raw(initial.taxonomyTerms || []);
    let pendingMetadataCreates = $state(0);
    const customBlocks = createCustomBlocks(initial);
    let root;
    const instanceId = $props.id();
    const titleId = instanceId + '-title';
    const slugId = instanceId + '-slug';
    const excerptId = instanceId + '-excerpt';
    let title = $state(initial.page.title);
    let slug = $state(initial.page.slug);
    let excerpt = $state(initial.page.excerpt ?? '');
    let featuredImage = $state.raw(initial.page.featuredImage ?? null);
    let featuredPickerOpen = $state(false);
    let socialPickerOpen = $state(false);
    let seo = $state.raw(normalizeSeo(initial.page.seo));
    let sidebar = $state.raw(normalizeSidebar(initial.page.sidebar));
    let taxonomyIds = $state.raw(normalizeTaxonomyIds(initial.page.taxonomyIds));
    let reading = $state.raw(initial.page.reading || {seriesId:null,showToc:false});
    let showTitle = $state(initial.page.showTitle ?? true);
    let showDate = $state(initial.page.showDate ?? true);
    let document = $state.raw(initial.page.document);
    let publication = $state(initial.page.status);
    let publicationState = $state.raw({schedule:null,preview:null});
    let publicationRefresh = $state(0);
    let publicSlug = $state(initial.page.publishedSlug);
    let pending = $state(initial.page.hasUnpublishedChanges);
    let savedVersion = $state(initial.page.version);
    let saveMessage = $state('All changes saved');
    let dirty = $state(false);
    let saving = $state(false);
    let publishing = $state(false);
    let conflict = $state(false);
    let errorMessage = $state('');
    let recovery = $state.raw(null);
    let recoveryReview = $state.raw(null);
    let restoring = $state(false);
    let recoveryAvailable = $state(true);
    let focusMode = $state(false);
    let settingsOpen = $state(readEditorSettings());
    let outline = $state.raw([]);
    let words = $state(0);
    let imageRequest = $state.raw(null);
    let patternRequest = $state.raw(null);
    let previewOpen = $state(false);
    let previewHtml = $state('');
    let previewWidth = $state('desktop');
    let previewLoading = $state(false);
    let editor = $state.raw(null);
    let titleField;
    let previewDialog;
    let queue;
    let debounce;
    let pageId = $state(initial.page.id);
    let recoveryKey = initial.recoveryKey;
    let suggestSlug = initial.page.version === 0;
    let destroyed = false;
    const payload = () => ({ title, slug, document, showTitle, showDate, seo, ...(isPost ? {excerpt,featuredImage,taxonomyIds,reading} : {sidebar}) });
    const endpoint = (suffix = '') => initial.saveUrl.replace(initial.page.id, pageId) + suffix;
    const editUrl = () => initial.editUrl.replace(initial.page.id, pageId);
    const locked = $derived(publishing || !!recovery);

    function resizeTitle() {
        if (!titleField) return;
        titleField.style.height = 'auto';
        titleField.style.height = titleField.scrollHeight + 'px';
    }

    $effect(() => { title; requestAnimationFrame(resizeTitle); });
    async function requestJson(url, method, data) {
        const response = await fetch(url, {
            method, credentials: 'same-origin',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json', 'X-CSRF-Token': initial.csrf },
            body: data === undefined ? undefined : JSON.stringify(data),
        }).catch(() => { throw new Error('Could not reach the server. Your writing is still in this tab. Check your connection and retry.'); });
        const json = await response.json().catch(() => null);
        if (!response.ok || response.redirected) {
            const message = response.redirected || response.status === 401 || response.status === 403
                ? 'Your session may have expired. Keep this tab open, download a copy, and sign in again.'
                : json?.message || json?.detail || 'Could not save. Check your connection and try again.';
            throw Object.assign(new Error(message), {status: response.status});
        }
        return json;
    }

    async function requestMetadata(url,method,data) {
        const json = await requestJson(url,method,data);
        if (!json || typeof json !== 'object' || Array.isArray(json)) {
            throw new Error('The server returned unreadable settings. Please retry.');
        }
        return json;
    }

    async function request(url, method, data) {
        const json = await requestJson(url,method,data);
        if (!json || Array.isArray(json) || json.id !== pageId
            || !Number.isSafeInteger(json.version) || json.version < 1
            || typeof json.title !== 'string' || typeof json.slug !== 'string'
            || !['draft','published'].includes(json.status)
            || typeof json.hasUnpublishedChanges !== 'boolean'
            || (json.publishedSlug !== null && typeof json.publishedSlug !== 'string')) {
            throw new Error('The server returned an unreadable '+contentLabel+' response. Your writing is still in this tab. Please retry.');
        }
        return json;
    }

    function keepLocal() {
        try {
            localStorage.setItem(recoveryKey, JSON.stringify({ id: pageId, version: recoveryReview?.version ?? queue?.version ?? savedVersion, draft: payload(), time: new Date().toISOString() }));
        } catch { recoveryAvailable = false; }
    }

    function removeLocal() {
        try { localStorage.removeItem(recoveryKey); } catch { recoveryAvailable = false; }
    }

    function syncSavedLocation() {
        if (savedVersion === 0) return;
        history.replaceState({}, '', editUrl());
        window.document.title = 'Edit ' + contentLabel + ' · CMS89';
        if (recoveryKey.endsWith(':new')) {
            removeLocal();
            recoveryKey = recoveryKey.slice(0,-3) + pageId;
        }
    }

    function changed() {
        if (!queue || recovery) return;
        dirty = queue.dirty;
        if (dirty) {
            keepLocal();
            saveMessage = recoveryReview ? 'Reviewing local draft · autosave paused' : 'Unsaved changes';
            clearTimeout(debounce);
            if (!conflict && !recoveryReview) debounce = setTimeout(() => save().catch(() => {}), 1100);
        } else {
            recoveryReview = null;
            removeLocal();
            saveMessage = 'All changes saved';
        }
    }

    async function save() {
        clearTimeout(debounce);
        if (!queue || recovery) return;
        return queue.flush();
    }

    async function createTag(name,options) {
        pendingMetadataCreates++;
        try { return await tags.create(name,options); }
        finally { pendingMetadataCreates--; }
    }

    async function publish(action = 'publish') {
        if (publishing || recovery || recoveryReview || conflict || pendingMetadataCreates) return;
        publishing = true;
        editor?.setEditable(false, false);
        errorMessage = '';
        try {
            await save();
            if (queue.version === 0) throw new Error('Write a title or some content and save the draft first.');
            const result = await request(endpoint('/' + action), 'POST', {version:queue.version});
            queue.version = savedVersion = result.version;
            publication = result.status;
            pending = result.hasUnpublishedChanges;
            publicSlug = result.publishedSlug;
            if (action === 'publish') suggestSlug = false;
            publicationRefresh++;
            saveMessage = action === 'publish' ? 'Published. Your website is up to date.' : 'Unpublished. Your draft is kept.';
        } catch (error) {
            errorMessage = error.message;
            if (error.status === 409) { conflict = true; queue.blocked = true; }
        } finally {
            publishing = false;
            editor?.setEditable(!recovery, false);
        }
    }

    function publicationBusy(value) {
        publishing=value;
        editor?.setEditable(!value && !recovery, false);
    }
    async function preparePublication() {
        await save();
        if(!queue?.version)throw new Error('Save a title and some content before scheduling or sharing.');
        return queue.version;
    }
    async function openPublication() {
        settingsOpen=true;focusMode=false;rememberEditorSettings(true);
        await tick();
        const details=root?.querySelector('.publication-panel details');
        if(details)details.open=true;
        root?.querySelector('.publication-panel')?.focus();
        root?.querySelector('.publication-panel')?.scrollIntoView({block:'nearest',behavior:'smooth'});
    }

    async function preview() {
        previewOpen = true;
        previewLoading = true;
        previewHtml = '';
        previewDialog.showModal();
        try {
            const response = await fetch(initial.previewUrl, {
                method:'POST', credentials:'same-origin',
                headers:{'Content-Type':'application/json','X-CSRF-Token':initial.csrf},
                body:JSON.stringify({title,document,showTitle,showDate,seo,...(!isPost && savedVersion > 0 ? {pageId} : {}),...(isPost ? {excerpt,featuredImage,taxonomyIds,reading,...(savedVersion>0?{postId:pageId}:{})} : {sidebar})}),
            });
            if (!response.ok || response.redirected) throw new Error('Preview could not be loaded. Your draft is still here.');
            previewHtml = await response.text();
        } catch (error) { errorMessage = error.message; previewDialog.close(); previewOpen = false; }
        finally { previewLoading = false; }
    }

    function applyDraft(draft) {
        title = draft.title;
        slug = draft.slug;
        if (isPost) {
            excerpt = draft.excerpt ?? '';
            featuredImage = draft.featuredImage ?? null;
            taxonomyIds = normalizeTaxonomyIds(draft.taxonomyIds);
            reading = draft.reading ?? {seriesId:null,showToc:false};
        } else {
            sidebar = normalizeSidebar(draft.sidebar);
        }
        seo = normalizeSeo(draft.seo);
        showTitle = draft.showTitle ?? true;
        showDate = draft.showDate ?? true;
        editor.commands.setContent(draft.document);
        document = serializeDocument(editor);
    }

    async function loadRecoveredPage(id) {
        if (id === pageId || savedVersion > 0) return;
        pageId = id;
        try {
            const result = await request(endpoint(), 'GET');
            applyDraft(result);
            queue.acceptCurrent();
            queue.version = savedVersion = result.version;
            publication = result.status;
            publicSlug = result.publishedSlug;
            pending = result.hasUnpublishedChanges;
            suggestSlug = false;
        } catch (error) {
            if (error.status !== 404) {
                pageId = initial.page.id;
                throw error;
            }
        }
    }

    async function restore() {
        if (!recovery || restoring) return;
        const recovered = recovery;
        restoring = true;
        try {
            await loadRecoveredPage(recovered.id);
            recoveryReview = {version:recovered.version ?? 0};
            applyDraft(recovered.draft);
            recovery = null;
            editor.setEditable(true, false);
            changed();
            if (!dirty) syncSavedLocation();
        } catch (error) { errorMessage = error.message; }
        finally { restoring = false; }
    }

    function reviewSavedVersion() {
        recovery = {id:pageId, version:recoveryReview.version, draft:structuredClone(payload())};
        recoveryReview = null;
        applyDraft(JSON.parse(queue.saved));
        editor.setEditable(false, false);
        dirty = false;
        saveMessage = 'Viewing saved version';
    }

    async function discardRecovery() {
        if (!recovery || restoring) return;
        restoring = true;
        try {
            await loadRecoveredPage(recovery.id);
            if (savedVersion === 0) pageId = initial.page.id;
            recovery = null;
            removeLocal();
            syncSavedLocation();
            editor?.setEditable(true, false);
            saveMessage = 'All changes saved';
            errorMessage = '';
        } catch (error) { errorMessage = error.message; }
        finally { restoring = false; }
    }

    function download() {
        const blob = new Blob([JSON.stringify(payload(), null, 2)], {type:'application/json'});
        const url = URL.createObjectURL(blob);
        const link = window.document.createElement('a');
        link.href = url;
        link.download = (slug || contentLabel + '-draft') + '.json';
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    function ready(instance) {
        editor = instance;
        document = serializeDocument(instance);
        queue = new SaveQueue({
            read:payload, version:savedVersion,
            send:data => request(endpoint(),'PUT',data),
            onSaving:() => { saving = true; saveMessage = 'Saving draft…'; errorMessage = ''; },
            onSaved:(result,sent) => {
                if (destroyed) return;
                saving = false;
                recoveryReview = null;
                savedVersion = result.version;
                publication = result.status;
                pending = result.hasUnpublishedChanges;
                publicSlug = result.publishedSlug;
                if (JSON.stringify(payload()) === JSON.stringify(sent)) {
                    title = result.title;
                    slug = result.slug;
                    if (isPost) {
                        excerpt = result.excerpt ?? excerpt;
                        featuredImage = result.featuredImage ?? null;
                        taxonomyIds = normalizeTaxonomyIds(result.taxonomyIds ?? taxonomyIds);
                    }
                    seo = normalizeSeo(result.seo ?? seo);
                    if (!isPost) sidebar = normalizeSidebar(result.sidebar ?? sidebar);
                    showTitle = result.showTitle ?? showTitle;
                    showDate = result.showDate ?? showDate;
                    queue.acceptCurrent();
                    removeLocal();
                }
                dirty = queue.dirty;
                saveMessage = dirty ? 'Saving latest changes…' : 'All changes saved';
                syncSavedLocation();
                if (dirty) keepLocal();
            },
            onError:error => {
                if (destroyed) return;
                saving = false;
                dirty = queue.dirty;
                conflict = queue.blocked;
                errorMessage = error.message;
                saveMessage = conflict ? 'Conflict — draft kept locally' : 'Not saved — retry when connected';
                keepLocal();
            },
        });
        try {
            const cached = JSON.parse(localStorage.getItem(recoveryKey) || 'null');
            const draft = cached?.draft;
            if (cached && /^[a-f0-9]{32}$/.test(cached.id) && (savedVersion === 0 || cached.id === pageId) && draft?.document?.version === 1
                && typeof draft.title === 'string' && typeof draft.slug === 'string'
                && (draft.showTitle === undefined || typeof draft.showTitle === 'boolean')
                && (draft.showDate === undefined || typeof draft.showDate === 'boolean')
                && (!isPost || draft.excerpt === undefined || typeof draft.excerpt === 'string')
                && (!isPost || draft.featuredImage === undefined || draft.featuredImage === null
                    || (typeof draft.featuredImage === 'object' && !Array.isArray(draft.featuredImage)
                        && isCmsImageSource(draft.featuredImage.src) && typeof draft.featuredImage.alt === 'string'))) {
                const normalized = {
                    title:draft.title, slug:draft.slug, document:draft.document,
                    showTitle:draft.showTitle ?? true, showDate:draft.showDate ?? true, seo:normalizeSeo(draft.seo ?? initial.page.seo),
                    ...(isPost ? {excerpt:draft.excerpt ?? '',featuredImage:draft.featuredImage ?? null,taxonomyIds:normalizeTaxonomyIds(draft.taxonomyIds ?? initial.page.taxonomyIds),reading:draft.reading ?? initial.page.reading ?? {seriesId:null,showToc:false}} : {sidebar:normalizeSidebar(draft.sidebar ?? initial.page.sidebar)}),
                };
                if (JSON.stringify(normalized) !== JSON.stringify(payload())) {
                    recovery = {...cached,draft:normalized};
                    editor.setEditable(false, false);
                } else removeLocal();
            } else removeLocal();
        } catch { recoveryAvailable = false; }
    }

    function documentChanged(value, stats) {
        document = value;
        words = stats.words;
        outline = stats.outline;
        changed();
    }

    onMount(() => {
        const beforeUnload = event => {
            if (queue?.dirty) { event.preventDefault(); event.returnValue = ''; }
        };
        const reconnect = () => { if (!conflict && !recoveryReview) save().catch(() => {}); };

        const saveKey = event => {
            if (event.isComposing || event.keyCode === 229 || event.defaultPrevented) return;
            if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') {
                event.preventDefault();
                save().catch(() => {});
            }
        };
        window.addEventListener('beforeunload',beforeUnload);
        window.addEventListener('online',reconnect);
        root.addEventListener('keydown',saveKey);
        return () => {
            destroyed = true;
            clearTimeout(debounce);
            window.removeEventListener('beforeunload',beforeUnload);
            window.removeEventListener('online',reconnect);
            root.removeEventListener('keydown',saveKey);
        };
    });
</script>

<div class:focus-mode={focusMode} class="block-editor-shell" bind:this={root}>
    <div class="editor-topbar">
        <a class="back-link" href={initial.listUrl}>← {isPost ? 'Posts' : 'Pages'}</a>
        <span class="editor-save-status" class:needs-attention={dirty || conflict} role="status" aria-live="polite"><span class="status-dot"></span>{saveMessage}</span>
        <div class="editor-top-actions">
            {#if savedVersion > 0 && initial.historyUrl}<a class="editor-icon-action" href={initial.historyUrl.replace(initial.page.id,pageId)}>History</a>{/if}
            <button type="button" class="editor-icon-action"  disabled={locked} aria-pressed={focusMode} onclick={() => focusMode = !focusMode}>Focus</button>
            <button type="button" class="button button-secondary button-small" disabled={locked || !editor} onclick={() => preview()}>Preview</button>
            {#if initial.publicationUrl}<button type="button" class="button button-secondary button-small" disabled={locked || !editor} onclick={openPublication}>Publication</button>{/if}
            <button type="button" class="button button-small" disabled={locked || recoveryReview || !editor || conflict || saving || pendingMetadataCreates > 0 || (publication === 'published' && !pending && !dirty)} onclick={() => publish()}>
                {publishing ? 'Publishing…' : publication === 'published' ? 'Update live ' + contentLabel : 'Publish'}
            </button>
        </div>
    </div>

    {#if recovery}
        <section class="recovery-banner" aria-label="Local draft recovery">
            <strong>There is an unsaved draft on this browser.</strong>
            <p>{#if savedVersion}The editor shows the saved {contentLabel}. {/if}Restore the browser copy to review your local changes.</p>
            {#if recovery.version !== savedVersion}<p>The saved {contentLabel} has a different version.</p>{/if}
            <div><button class="button button-small" type="button" disabled={restoring} onclick={restore}>Restore local draft</button><button class="button button-secondary button-small" type="button" disabled={restoring} onclick={discardRecovery}>Use saved version</button></div>
        </section>
    {:else if recoveryReview}
        <section class="recovery-banner" aria-label="Review recovered draft">
            <strong>Reviewing your browser copy</strong>
            <p>Autosave resumes when you save this draft.{#if savedVersion && recoveryReview.version !== savedVersion} Saving replaces server version {savedVersion} with the contents shown here.{/if}</p>
            <div><button class="button button-small" type="button" disabled={saving || conflict} onclick={() => save().catch(() => {})}>Save recovered draft</button><button class="button button-secondary button-small" type="button" disabled={saving || conflict} onclick={reviewSavedVersion}>Review saved version</button></div>
        </section>
    {/if}
    {#if errorMessage}
        <div class="editor-error" role="alert"><strong>{conflict ? 'Your work is still here.' : 'Something needs your attention.'}</strong><p>{errorMessage}</p>
            <div>{#if !conflict}<button type="button" class="button button-secondary button-small" onclick={() => save().catch(() => {})}>Retry save</button>{/if}<button type="button" class="button button-secondary button-small" onclick={download}>Download local copy</button>{#if conflict}<a href={editUrl()}>Reload latest version</a>{/if}</div>
        </div>
    {/if}
    {#if !recoveryAvailable}<p class="editor-error">Browser recovery is unavailable. Keep this tab open until the draft is saved.</p>{/if}

    <div class="writing-layout" class:settings-hidden={!settingsOpen || focusMode}>
        <RichTextEditor {customBlocks} {resolveGallery} initialDocument={initial.page.document} editable={!locked} ariaLabel={contentTitle + " content"} isImageSource={isCmsImageSource} isFileSource={isCmsFileSource}
            onRequestPatterns={initial.patternsUrl ? request => {patternRequest = {...request,mode:'insert'};} : null} onSavePattern={initial.patternsUrl ? request => {patternRequest = {...request,mode:'save'};} : null}
            onReady={ready} onChange={documentChanged} onRequestImage={request => { imageRequest = {...request,kind:'image'}; }} onRequestMedia={request => { imageRequest = request; }}>
            {#snippet header()}
                <div class="document-kicker"><span class="status-dot"></span>{publication === 'published' ? (pending || dirty ? 'Published · draft changes' : 'Published ' + contentLabel) : 'Private draft'}</div>
                <label class="sr-only" for={titleId}>{contentTitle} title</label>
                <textarea id={titleId} class="document-title" rows="1" placeholder={"Untitled " + contentLabel} maxlength="200" bind:this={titleField} bind:value={title} disabled={locked} onkeydown={event => { if (event.key === 'Enter') { event.preventDefault(); editor?.commands.focus(); } }} oninput={event => { title = event.currentTarget.value.replace(/[\r\n]+/g, ' '); event.currentTarget.value = title; if (suggestSlug) slug = slugify(title); changed(); }}></textarea>
            {/snippet}
            {#snippet footer()}
                <div class="writing-footer"><span>{words} {words === 1 ? 'word' : 'words'} <span>·</span> {Math.max(1, Math.ceil(words / 220))} min read</span><button class="text-link" type="button" disabled={!dirty || saving || locked || conflict} onclick={() => save().catch(() => {})}>{saving ? 'Saving…' : 'Save draft'}</button></div>
            {/snippet}
            {#snippet toolbarActions()}
                <button type="button" aria-label={contentTitle + " settings"} title={contentTitle + " settings"} aria-pressed={settingsOpen} disabled={locked} onclick={() => { settingsOpen = !settingsOpen; rememberEditorSettings(settingsOpen); }}>☷</button>
            {/snippet}
        </RichTextEditor>

        {#if settingsOpen && !focusMode}
            <aside class="writing-settings" aria-label={contentTitle + " settings"}>
                <section class="settings-section"><p class="eyebrow">Document</p><h2>Your {contentLabel}, at a glance.</h2>
                    <span class="badge badge-{publication}"><span class="status-dot"></span>{publicationState.schedule?.status === 'scheduled' ? (publication === 'published' ? 'Published · update scheduled' : 'Scheduled') : (publication === 'published' ? 'Published' : 'Draft')}</span>
                    {#if pending}<p class="settings-note">There are unpublished changes.</p>{/if}
                    <label for={slugId}>{contentTitle} URL</label><div class="document-slug"><span>{initial.publicBase || '/'}</span><input id={slugId} placeholder={"your-" + contentLabel + "-title"} maxlength="160" bind:value={slug} disabled={locked || fixedRoute} oninput={() => { suggestSlug = false; changed(); }}></div>
                    {#if fixedRoute}<p class="microcopy">This page has a fixed address. You can choose it as your homepage in Navigation.</p>{:else}<p class="microcopy">Publishing a new URL keeps old links working.</p>{/if}
                    <p class="microcopy">Saving keeps changes in your draft. Publishing updates the website.</p>
                    {#if publicSlug}<a class="text-link" href={initial.publicBase + publicSlug} target="_blank" rel="noopener noreferrer">View live {contentLabel} ↗</a>{/if}
                </section>
                {#if initial.publicationUrl}
                    {#key pageId}
                        <PublicationPanel load={()=>requestMetadata(initial.publicationUrl.replace(initial.page.id,pageId),'GET')} submit={data=>requestMetadata(initial.publicationUrl.replace(initial.page.id,pageId),'POST',data)} prepare={preparePublication} timezone={initial.publishingTimezone || 'UTC'} version={savedVersion} disabled={locked} draftBlocked={!!recoveryReview || conflict || pendingMetadataCreates > 0} refresh={publicationRefresh} onbusy={publicationBusy} onstate={value=>{publicationState=value;}} />
                    {/key}
                {/if}
                {#if isPost}
                    <section class="settings-section featured-image-settings">
                        <p class="eyebrow">Featured image</p>
                        {#if featuredImage}
                            <img class="featured-image-preview" src={featuredImage.src} alt={featuredImage.alt || ''}>
                            <label for={instanceId+'-featured-alt'}>Alternative text</label>
                            <input id={instanceId+'-featured-alt'} class="featured-image-alt" maxlength="500" value={featuredImage.alt || ''} disabled={locked} placeholder="Describe the image, or leave empty for decoration" oninput={event=>{featuredImage={...featuredImage,alt:event.currentTarget.value};changed();}}>
                        {/if}
                        <div class="featured-image-actions"><button class="button button-secondary button-small" type="button" disabled={locked} onclick={()=>{featuredPickerOpen=true;}}>{featuredImage ? 'Change featured image' : 'Choose featured image'}</button>{#if featuredImage}<button class="text-link danger-text" type="button" disabled={locked} onclick={()=>{featuredImage=null;changed();}}>Remove featured image</button>{/if}</div>
                        <p class="microcopy">Used as the post header and its thumbnail in blog cards. Choose an existing library image or upload one to reuse.</p>
                    </section>
                    <section class="settings-section">
                        <label for={excerptId}>Excerpt</label>
                        <textarea id={excerptId} class="post-excerpt" rows="4" maxlength="500" value={excerpt} disabled={locked} placeholder="A short introduction to your post" oninput={event => { excerpt = event.currentTarget.value; changed(); }}></textarea>
                        <p class="microcopy">Shown in the blog listing. Leave it empty to use a short summary of your content.</p>
                    </section>
                {/if}
                {#if isPost && initial.seriesUrl}<PostReadingSettings value={reading} options={initial.seriesOptions || []} request={(method,data)=>requestMetadata(initial.seriesUrl,method,data)} manageUrl={initial.manageSeriesUrl} disabled={locked || conflict} onchange={value=>{reading=value;changed();}} onbusy={value=>{pendingMetadataCreates+=value?1:-1;}} />{/if}
                <DocumentMetadata {seo} {taxonomyIds} terms={taxonomyTerms} onTagSearch={tags?.search || null} onTagCreate={tags ? createTag : null} onterms={items=>{taxonomyTerms=[...taxonomyTerms.filter(term=>!items.some(item=>item.id === term.id)),...items];}} {isPost} {title} {excerpt} {locked} onchange={values=>{if(values.seo)seo=values.seo;if(values.taxonomyIds)taxonomyIds=values.taxonomyIds;changed();}} onimage={()=>{socialPickerOpen=true;}} />
                <section class="settings-section"><p class="eyebrow">Display</p>
                    <label class="page-display-option"><input type="checkbox" checked={showTitle} disabled={locked} onchange={event => { showTitle = event.currentTarget.checked; changed(); }}><span>Show {contentLabel} title</span></label>
                    <label class="page-display-option"><input type="checkbox" checked={showDate} disabled={locked} onchange={event => { showDate = event.currentTarget.checked; changed(); }}><span>Show publication date</span></label>
                    <p class="microcopy">Keep a title to find this {contentLabel} in the admin, menus and browser tabs. You can hide it on the website and add your own heading in the content.</p>
                </section>
                {#if !isPost && initial.sidebarOptions}<SidebarSelection value={sidebar} options={initial.sidebarOptions} {locked} onchange={value=>{sidebar=value;changed();}} />{/if}
                <section class="settings-section"><p class="eyebrow">On this {contentLabel}</p>
                    {#if outline.length}<nav aria-label="Document outline">{#each outline as heading}<button type="button" class="outline-item" class:subheading={heading.level > 2} onclick={() => editor.chain().focus(heading.pos + 1).scrollIntoView().run()}>{heading.title}</button>{/each}</nav>
                    {:else}<p class="microcopy">Headings will appear here as your page takes shape.</p>{/if}
                </section>
                <section class="settings-section writing-shortcuts"><p class="eyebrow">A little help</p><p><kbd>/</kbd> Insert a block</p><p><kbd>:</kbd> Add an emoji</p><p><kbd>Ctrl / ⌘ B</kbd> Make it bold</p><p><kbd>Ctrl / ⌘ Z</kbd> Undo a change</p><p><kbd>Ctrl / ⌘ S</kbd> Save draft</p></section>
                {#if publication === 'published'}<button class="text-link danger-text unpublish-button" type="button" disabled={locked || recoveryReview || conflict || pendingMetadataCreates > 0} onclick={() => publish('unpublish')}>Unpublish {contentLabel}</button>{/if}
            </aside>
        {/if}
    </div>

{#if socialPickerOpen}<MediaLibrary {media} config={{...initial,page:{...initial.page,id:pageId,version:savedVersion}}} initialImage={seo.socialImage} onSelectImage={image=>{seo={...seo,socialImage:image};changed();}} onclose={()=>{socialPickerOpen=false;}} />{/if}
{#if featuredPickerOpen}<MediaLibrary {media} config={{...initial,page:{...initial.page,id:pageId,version:savedVersion}}} initialImage={featuredImage} onSelectImage={image=>{featuredImage=image;changed();}} onclose={()=>{featuredPickerOpen=false;}} />{/if}
{#if patternRequest && editor}<PatternDialog config={initial} {editor} request={patternRequest} onclose={()=>{patternRequest=null;}} />{/if}
{#if imageRequest && editor && imageRequest.kind === 'gallery'}<GalleryDialog {editor} {media} config={{...initial,page:{...initial.page,id:pageId,version:savedVersion}}} index={imageRequest.index} position={imageRequest.position ?? null} range={imageRequest.range} onclose={()=>{imageRequest=null;}} />{:else if imageRequest && editor}<MediaLibrary {editor} {media} config={{...initial,page:{...initial.page,id:pageId,version:savedVersion}}} index={imageRequest.index} position={imageRequest.position ?? null} range={imageRequest.range} kind={imageRequest.kind || 'image'} initialSource={imageRequest.sourceUrl || imageRequest.source || ''} onclose={() => { imageRequest = null; }} />{/if}
<dialog bind:this={previewDialog} class="rich-preview-dialog" aria-label={contentTitle + " preview"} onclose={() => { previewOpen = false; }}>
    <div class="rich-preview-toolbar"><div><strong>{contentTitle} preview</strong><small>Draft content · only visible to you</small></div><div class="preview-size-controls"><button type="button" aria-pressed={previewWidth === 'desktop'} onclick={() => { previewWidth = 'desktop'; }}>Desktop</button><button type="button" aria-pressed={previewWidth === 'mobile'} onclick={() => { previewWidth = 'mobile'; }}>Mobile</button></div><button type="button" class="icon-button" aria-label="Close preview" onclick={() => { previewDialog.close(); }}>×</button></div>
    {#if previewOpen}<div class="preview-frame-wrap">{#if previewLoading}<p>Preparing your preview…</p>{:else}<iframe title={"Private " + contentLabel + " preview"} srcdoc={previewHtml} sandbox="allow-same-origin" class:mobile={previewWidth === 'mobile'}></iframe>{/if}</div>{/if}
</dialog>

</div>
