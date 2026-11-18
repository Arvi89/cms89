<script>
    import { onMount, tick, untrack } from 'svelte';
    import { flattenMenu, moveMenuItem, moveMenuSibling, removeMenuItem, updateMenuItem, parentChoices, newMenuItem, MAX_MENU_ITEMS } from './navigation-model.js';

    let {config} = $props();
    const initial=untrack(()=>config);
    const instanceId=$props.id();
    const homeId=instanceId+'-homepage';
    const targetId=instanceId+'-target';
    const linkId=instanceId+'-url';
    let items=$state.raw(initial.site.items);
    let homepageId=$state(initial.site.homepageId || '');
    let version=$state(initial.site.version);
    let baseline=$state(JSON.stringify({homepageId:initial.site.homepageId || null,items:initial.site.items}));
    let saving=$state(false);
    let conflict=$state(false);
    let error=$state('');
    let notice=$state('');
    let removed=$state.raw(null);
    let undoButton=$state(null);
    let selectedTarget=$state('');
    let pageSearch=$state('');
    let linkLabel=$state('');
    let linkUrl=$state('');
    let groupLabel=$state('');
    let draggedId=$state(null);
    let dropId=$state(null);
    let writer;
    const rows=$derived(flattenMenu(items));
    const dirty=$derived(JSON.stringify({homepageId:homepageId || null,items}) !== baseline);
    const atLimit=$derived(rows.length >= MAX_MENU_ITEMS);
    const publishedPages=$derived(initial.targets.filter(target=>target.type === 'page' && target.url));
    const homepage=$derived(initial.targets.find(target=>target.type === 'page' && target.id === homepageId));
    const choices=$derived(initial.targets.filter(target=>target.selectable !== false && (!pageSearch.trim() || (target.label+' '+target.type).toLowerCase().includes(pageSearch.trim().toLowerCase()))));

    function targetFor(item) {
        return initial.targets.find(target=>target.type === item.type && target.id === item.target);
    }
    function change(next) {
        if (saving || next === items) return;
        items=next; error=''; notice=''; removed=null;
    }
    function update(id,values) { change(updateMenuItem(items,id,values)); }
    async function remove(row) {
        if (saving) return;
        const previous=items;
        const next=removeMenuItem(items,row.id);
        if (next === previous) return;
        change(next);
        removed={items:previous,id:row.id};
        notice='Removed '+row.label+(row.children.length ? ' and its submenu.' : '.');
        await tick();
        undoButton?.focus();
    }
    async function restoreRemoved() {
        if (saving || !removed) return;
        const previous=removed;
        change(previous.items);
        notice='Menu item restored.';
        await tick();
        document.getElementById(instanceId+'-item-'+previous.id)?.querySelector('input')?.focus();
    }
    function addTarget() {
        const target=initial.targets.find(row=>row.type+':'+row.id === selectedTarget);
        if (!target || atLimit || saving) return;
        change([...items,newMenuItem(target.type,target.id,target.label)]);
    }
    function addLink() {
        if (!linkLabel.trim() || !linkUrl.trim() || atLimit || saving) return;
        change([...items,newMenuItem('url',linkUrl.trim(),linkLabel.trim())]);
        linkLabel=''; linkUrl='';
    }
    function addGroup() {
        if (!groupLabel.trim() || atLimit || saving) return;
        change([...items,newMenuItem('group',null,groupLabel.trim())]);
        groupLabel='';
    }
    function reparent(item,parent) {
        const next=moveMenuItem(items,item.id,parent || null);
        if (next === items) { error='That would make the menu deeper than three levels.'; return; }
        change(next);
    }
    function canMove(item,direction) {
        return moveMenuSibling(items,item.id,direction) !== items;
    }
    function startDrag(event,id) {
        if (saving) { event.preventDefault(); return; }
        draggedId=id;
        event.dataTransfer.effectAllowed='move';
        event.dataTransfer.setData('application/x-cms-menu-item',id);
    }
    function drop(event,row) {
        event.preventDefault();
        const id=event.dataTransfer.getData('application/x-cms-menu-item');
        if (id && draggedId === id && id !== row.id) {
            const next=moveMenuItem(items,id,row.parentId,row.id);
            if (next === items) error='This item cannot move there. Menus support three levels.';
            else change(next);
        }
        draggedId=null; dropId=null;
    }
    function download() {
        const url=URL.createObjectURL(new Blob([JSON.stringify({version,homepageId:homepageId || null,items},null,2)],{type:'application/json'}));
        const anchor=document.createElement('a');
        anchor.href=url; anchor.download='site-navigation.json'; anchor.click();
        setTimeout(()=>URL.revokeObjectURL(url),1000);
    }
    async function save() {
        if (saving || conflict || !dirty) return;
        saving=true; error=''; notice=''; removed=null;
        writer=new AbortController();
        const deadline=setTimeout(()=>writer.abort(),20000);
        try {
            const response=await fetch(initial.saveUrl,{
                method:'PUT',credentials:'same-origin',signal:writer.signal,
                headers:{Accept:'application/json','Content-Type':'application/json','X-CSRF-Token':initial.csrf},
                body:JSON.stringify({version,homepageId:homepageId || null,items}),
            });
            const result=await response.json().catch(()=>({}));
            if (response.redirected || response.status === 401 || response.status === 403) throw new Error('Your session expired. Keep this tab open and sign in again.');
            if (!response.ok) {
                if (response.status === 409) conflict=true;
                throw new Error(result.message || result.violations?.map(row=>row.title || row.message).join(' ') || result.detail || 'Navigation could not be saved.');
            }
            items=result.items; homepageId=result.homepageId || ''; version=result.version;
            baseline=JSON.stringify({homepageId:result.homepageId || null,items:result.items});
            notice='Saved. Your site now uses this homepage and navigation.';
        } catch (reason) {
            error=reason.name === 'AbortError' ? 'The request took too long. Your changes are still here. Check the saved version before retrying.' : reason.message;
        } finally {
            clearTimeout(deadline); writer=null; saving=false;
        }
    }

    onMount(()=>{
        const leave=event=>{ if (dirty) { event.preventDefault(); event.returnValue=''; } };
        window.addEventListener('beforeunload',leave);
        return ()=>{window.removeEventListener('beforeunload',leave);writer?.abort();};
    });
</script>

<div class="site-navigation-admin">
    <div class="page-heading">
        <div><p class="eyebrow">Site structure</p><h1>Site navigation<span class="heading-dot">.</span></h1><p class="muted">Choose the front door. Give every destination its place.</p></div>
        <div class="site-navigation-save"><span class:unsaved={dirty} role="status">{saving ? 'Saving…' : dirty ? 'Unsaved changes' : 'All changes saved'}</span><button class="button" type="button" disabled={saving || conflict || !dirty} onclick={save}>{saving ? 'Saving…' : 'Save navigation'}</button></div>
    </div>
    {#if error}<div class="form-alert navigation-alert" role="alert"><p>{error}</p>{#if conflict}<p>Another administrator saved first. Download your changes before reloading the latest version.</p><button type="button" class="button button-secondary button-small" onclick={download}>Download your changes</button><button type="button" class="button button-secondary button-small" onclick={()=>window.location.reload()}>Reload saved navigation</button>{/if}</div>{/if}
    {#if notice}<div class="notice navigation-notice" role="status"><span>{notice}</span>{#if removed}<button type="button" class="button button-secondary button-small" bind:this={undoButton} disabled={saving} onclick={restoreRemoved}>Undo removal</button>{/if}</div>{/if}
    <section class="navigation-home-panel" aria-labelledby={homeId+'-heading'}>
        <div><p class="eyebrow">Homepage</p><h2 id={homeId+'-heading'}>A real page at your front door.</h2><p>Use the page editor for your homepage’s content. Only its published version appears to visitors.</p></div>
        <div class="navigation-home-choice">
            <label for={homeId}>Page shown at /</label>
            <select id={homeId} bind:value={homepageId} disabled={saving} onchange={()=>{notice='';error='';removed=null;}}>
                <option value="">No homepage selected</option>
                {#if homepageId && !publishedPages.some(page=>page.id === homepageId)}<option value={homepageId}>{homepage?.label || 'Unavailable page'} — not currently published</option>{/if}
                {#each publishedPages as page}<option value={page.id}>{page.label}</option>{/each}
            </select>
            {#if homepageId && !homepage?.url}<p class="navigation-warning">This page is unpublished or unavailable. Visitors see a holding page until a published homepage is selected.</p>{:else if !homepageId}<p class="microcopy">Visitors see a holding page until you select a published page.</p>{/if}
            <div class="navigation-home-links">{#if homepage?.editUrl}<a class="text-link" href={homepage.editUrl}>Edit homepage ↗</a>{/if}<a class="text-link" href={initial.createPageUrl}>Create a page ↗</a><a class="text-link" href={initial.siteUrl} target="_blank" rel="noopener noreferrer">View site ↗</a></div>
        </div>
    </section>

    <div class="navigation-workspace">
        <aside class="navigation-add-panel" aria-label="Add menu items">
            <p class="eyebrow">Add to menu</p><h2>Build your paths.</h2>
            <div class="navigation-add-section">
                <label for={targetId}>Pages and destinations</label>
                <input type="search" aria-label="Search destinations" placeholder="Search destinations…" bind:value={pageSearch} disabled={saving} oninput={()=>{selectedTarget='';}}>
                <select id={targetId} bind:value={selectedTarget} disabled={saving || atLimit}><option value="">Choose a destination</option>{#each choices as target}<option value={target.type+':'+target.id}>{target.label} · {target.type}{target.url ? '' : ' · not published'}</option>{/each}</select>
                <button type="button" class="button button-secondary button-small" disabled={saving || atLimit || !selectedTarget} onclick={addTarget}>Add destination</button>
                <p class="microcopy">Page links follow URL changes automatically. Unpublished destinations stay hidden.</p>
            </div>
            <div class="navigation-add-section">
                <label for={linkId+'-label'}>Custom link</label>
                <input id={linkId+'-label'} maxlength="100" placeholder="Menu label" bind:value={linkLabel} disabled={saving || atLimit}>
                <label class="sr-only" for={linkId}>Link address</label><input id={linkId} type="text" maxlength="2000" placeholder="/contact or https://…" bind:value={linkUrl} disabled={saving || atLimit}>
                <button type="button" class="button button-secondary button-small" disabled={saving || atLimit || !linkLabel.trim() || !linkUrl.trim()} onclick={addLink}>Add custom link</button>
            </div>
            <div class="navigation-add-section">
                <label for={linkId+'-group'}>Submenu heading</label><input id={linkId+'-group'} maxlength="100" placeholder="For example, Resources" bind:value={groupLabel} disabled={saving || atLimit}>
                <button type="button" class="button button-secondary button-small" disabled={saving || atLimit || !groupLabel.trim()} onclick={addGroup}>Add heading</button>
                <p class="microcopy">A heading opens a submenu without linking to a page.</p>
            </div>
            {#if atLimit}<p class="navigation-warning" role="status">This menu has reached its limit of {MAX_MENU_ITEMS} items.</p>{/if}
        </aside>
        <section class="navigation-tree-panel" aria-labelledby={instanceId+'-menu-heading'}>
            <div class="navigation-tree-heading"><div><p class="eyebrow">Primary menu</p><h2 id={instanceId+'-menu-heading'}>Your menu, in order.</h2></div><span>{rows.length} {rows.length === 1 ? 'item' : 'items'}</span></div>
            <p class="navigation-tree-help">Drag a grip to reorder, or use the arrows. Choose a parent to create a submenu. Up to three levels.</p>
            {#if !rows.length}<div class="navigation-empty"><span aria-hidden="true">☷</span><h3>Make the first connection.</h3><p>Add a page, a link, or a heading from the panel to build your site’s navigation.</p></div>{/if}
            <ol class="navigation-tree" aria-label="Menu structure">
                {#each rows as row (row.id)}
                    {@const target=targetFor(row)}
                    <li id={instanceId+'-item-'+row.id} class="navigation-item" class:drop-target={dropId === row.id} class:being-dragged={draggedId === row.id} style:--menu-depth={row.depth}
                        ondragover={event=>{if(draggedId && draggedId !== row.id){event.preventDefault();dropId=row.id;}}} ondragleave={()=>{if(dropId === row.id)dropId=null;}} ondrop={event=>drop(event,row)}>
                        <div class="navigation-item-top">
                            <button class="navigation-grip" type="button" draggable={!saving} disabled={saving} aria-label={'Drag '+row.label+' to reorder'} title="Drag to reorder" ondragstart={event=>startDrag(event,row.id)} ondragend={()=>{draggedId=null;dropId=null;}}>⠿</button>
                            <span class="navigation-item-type">{row.type === 'url' ? 'Custom link' : row.type === 'group' ? 'Heading' : row.type}</span>
                            {#if !['url','group'].includes(row.type) && !target?.url}<span class="navigation-hidden-badge">Hidden until published</span>{/if}
                            <div class="navigation-item-actions">
                                <button type="button" title="Move up" aria-label={'Move '+row.label+' up'} disabled={saving || !canMove(row,-1)} onclick={()=>change(moveMenuSibling(items,row.id,-1))}>↑</button>
                                <button type="button" title="Move down" aria-label={'Move '+row.label+' down'} disabled={saving || !canMove(row,1)} onclick={()=>change(moveMenuSibling(items,row.id,1))}>↓</button>
                                <button type="button" class="navigation-remove" title={row.children.length ? 'Remove item and its submenu' : 'Remove item'} aria-label={'Remove '+row.label+(row.children.length ? ' and its submenu' : '')} disabled={saving} onclick={()=>remove(row)}>×</button>
                            </div>
                        </div>
                        <div class="navigation-item-fields">
                            <label>Menu label<input type="text" maxlength="100" value={row.label} disabled={saving} oninput={event=>update(row.id,{label:event.currentTarget.value})}></label>
                            <label>Parent<select value={row.parentId || ''} disabled={saving} onchange={event=>reparent(row,event.currentTarget.value)}>{#each parentChoices(items,row.id) as parent}<option value={parent.id}>{parent.label}</option>{/each}</select></label>
                        </div>
                        {#if row.type === 'url'}<label class="navigation-item-url">Link address<input type="text" maxlength="2000" value={row.target} disabled={saving} oninput={event=>update(row.id,{target:event.currentTarget.value})}></label>
                        {:else if row.type !== 'group'}<p class="navigation-item-destination">{target?.label || 'Destination no longer available'}{#if target?.editUrl}<a href={target.editUrl}>Edit ↗</a>{/if}</p>{/if}
                        {#if !['url','group'].includes(row.type) && !target?.url && row.children.length}<p class="navigation-warning">This item and its submenu are hidden while this destination is unavailable.</p>{/if}
                        {#if row.type === 'group' && !row.children.length}<p class="microcopy">Choose this heading as another item’s parent to create a submenu. Empty headings stay hidden.</p>{/if}
                    </li>
                {/each}
            </ol>
            <div class="navigation-publish-note"><strong>Save when you’re ready.</strong><p>Saved navigation is visible on your site immediately. Page drafts must be published separately.</p></div>
        </section>
    </div>
</div>
