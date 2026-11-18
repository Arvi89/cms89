<script>
    import { onMount, untrack } from 'svelte';
    import { insertPattern, selectedBlocks } from '../editor/core/patterns.js';
    import { withinDocumentLimits } from './document-limits.js';
    let { config, editor, request, onclose, validateDocument = withinDocumentLimits } = $props();
    let dialog;
    const initial = untrack(()=>request);
    let mode = $state(initial.mode || 'insert');
    let name = $state('');
    let query = $state('');
    let offset = $state(0);
    let total = $state(0);
    let items = $state.raw([]);
    let loading = $state(false);
    let working = $state(false);
    let error = $state('');
    const document = untrack(()=>initial.document || selectedBlocks(editor.state));
    const limit = 20;
    let generation = 0;
    let timer;
    let alive = false;
    const controllers = new Set();

    function stop() {
        alive = false; ++generation; clearTimeout(timer);
        for (const controller of controllers) controller.abort();
        controllers.clear();
    }
    function close() { stop(); dialog.close(); }
    function closed() { stop(); onclose(); }
    async function api(url, options = {}) {
        const controller = new AbortController();
        controllers.add(controller);
        try {
            const response = await fetch(url,{credentials:'same-origin',...options,signal:controller.signal,headers:{Accept:'application/json',...options.headers}});
            const body = await response.json().catch(()=>({}));
            if (!response.ok || response.redirected) throw new Error(body.message || body.detail || 'Could not load patterns. Check your session and try again.');
            return body;
        } finally { controllers.delete(controller); }
    }
    async function load(nextOffset = 0) {
        if (!alive) return;
        const token = ++generation;
        offset = nextOffset; loading = true; error = '';
        try {
            const url = new URL(config.patternsUrl,window.location.origin);
            url.searchParams.set('search',query);
            url.searchParams.set('offset',String(nextOffset));
            url.searchParams.set('limit',String(limit));
            const result = await api(url);
            if (!alive || token !== generation) return;
            items = result.items; total = result.total;
        } catch (failure) { if (alive && token === generation) error = failure.message; }
        finally { if (alive && token === generation) loading = false; }
    }
    function search(value) {
        query = value; clearTimeout(timer); ++generation;
        timer = setTimeout(()=>load(),250);
    }
    async function insert(id) {
        if (!alive || working) return;
        working = true; error = '';
        try {
            const pattern = await api(config.patternsUrl+'/'+id);
            if (!alive) return;
            let limitsExceeded = false;
            const inserted = insertPattern(editor,pattern.document,initial.context,candidate=>{
                limitsExceeded = !validateDocument(candidate);
                return !limitsExceeded;
            });
            if (!inserted) throw new Error(limitsExceeded
                ? 'This pattern would make the document too large or complex to save. Try a smaller pattern or remove some existing blocks.'
                : 'This pattern cannot be inserted here. Check the document block limits and try another position.');
            close();
        } catch (failure) { if (alive) error = failure.message; }
        finally { if (alive) working = false; }
    }
    async function save(event) {
        event.preventDefault();
        if (!alive || working) return;
        working = true; error = '';
        try {
            await api(config.patternsUrl,{method:'POST',headers:{'Content-Type':'application/json','X-CSRF-Token':config.csrf},body:JSON.stringify({name,version:0,document})});
            if (alive) close();
        } catch (failure) { if (alive) error = failure.message; }
        finally { if (alive) working = false; }
    }
    onMount(()=>{
        alive = true;
        dialog.showModal();
        if (mode === 'insert') load();
        return stop;
    });
</script>
<dialog bind:this={dialog} class="pattern-dialog" aria-label={mode === 'save' ? 'Save pattern' : 'Pattern library'} onclose={closed} oncancel={event=>{event.preventDefault();close();}}>
    <div class="dialog-heading"><div><p class="eyebrow">Reusable blocks</p><h2>{mode === 'save' ? 'Save a pattern' : 'Your pattern library'}</h2></div><button class="icon-button" type="button" aria-label="Close patterns" onclick={close}>×</button></div>
    {#if error}<p class="form-alert" role="alert">{error}</p>{/if}
    {#if mode === 'save'}
        <form onsubmit={save} class="pattern-save-form">
            <p>Save {document.content.length} {document.content.length === 1 ? 'block' : 'blocks'} for everyone editing this site. Inserting a pattern makes an independent copy.</p>
            <label for="pattern-name">Pattern name</label><input id="pattern-name" maxlength="120" required bind:value={name} placeholder="For example, Newsletter invitation" disabled={working}>
            <div class="dialog-actions"><button class="button" type="submit" disabled={working || !name.trim()}>{working ? 'Saving…' : 'Save pattern'}</button><button class="button button-secondary" type="button" onclick={close}>Cancel</button></div>
        </form>
    {:else}
        <div class="pattern-library-tools"><label class="sr-only" for="pattern-search">Search patterns</label><input id="pattern-search" type="search" maxlength="100" value={query} placeholder="Find a pattern…" disabled={working} oninput={event=>search(event.currentTarget.value)}><button class="button button-secondary button-small" disabled={working} type="button" onclick={()=>{mode='save';}}>Save selected blocks</button></div>
        <p class="microcopy">Patterns insert a copy of saved blocks. Later edits stay local to this document.</p>
        <div class="pattern-results" aria-busy={loading || working}>
            {#if loading}<p role="status">Loading patterns…</p>
            {:else}{#each items as pattern}<button class="pattern-choice" type="button" disabled={working} onclick={()=>insert(pattern.id)}><span class="pattern-glyph" aria-hidden="true">▣</span><span><strong>{pattern.name}</strong><small>{pattern.blocks} {pattern.blocks === 1 ? 'block' : 'blocks'}</small></span><span aria-hidden="true">＋</span></button>
            {:else}<p class="empty-state">{query ? 'No patterns match your search.' : 'Save your first pattern from a block’s ⋮ menu, or select blocks and save them here.'}</p>{/each}{/if}
        </div>
        <div class="pattern-library-footer"><a href={config.patternsAdminUrl} target="_blank" rel="noopener noreferrer">Manage patterns ↗</a><div><button type="button" disabled={loading || working || offset === 0} onclick={()=>load(Math.max(0,offset-limit))}>Previous</button><span>{total ? offset+1 : 0}–{Math.min(offset+limit,total)} of {total}</span><button type="button" disabled={loading || working || offset+limit >= total} onclick={()=>load(offset+limit)}>Next</button></div></div>
    {/if}
</dialog>
