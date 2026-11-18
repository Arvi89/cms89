<script>
    import { onMount } from 'svelte';
    import { actionsForSurface, canRunAction, actionReason } from '../core/actions.js';
    let {editor,transaction,locked,picker,index,onquery,onindex,onchoose,onclose,imageEnabled = true,mediaEnabled = false,patternsEnabled = false} = $props();
    const instanceId = $props.id();
    const queryId = instanceId + '-action-query';
    let input = $state(null);
    let list;
    const options = $derived(actionsForSurface(picker.surface || 'slash',picker.query,editor).filter(action => (imageEnabled || !['image','imageDetails'].includes(action.external)) && (mediaEnabled || !['file','fileDetails','video','videoDetails','gallery','galleryDetails'].includes(action.external)) && (patternsEnabled || action.external !== 'patterns')));
    const rows = $derived.by(()=>{
        transaction;
        return options.map(action=>({action,enabled:!locked && canRunAction(editor,action.id,picker.context),reason:actionReason(editor,action.id,picker.context)}));
    });
    function move(direction) {
        let next = index;
        for (let i = 0; i < rows.length; i++) {
            next = (next + direction + rows.length) % rows.length;
            if (rows[next].enabled) break;
        }
        onindex(next);
    }
    function key(event) {
        if (event.isComposing || event.keyCode === 229) return;
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {event.preventDefault();move(event.key === 'ArrowDown' ? 1 : -1);}
        if (event.key === 'Enter') {event.preventDefault();if(rows[index]?.enabled)onchoose(rows[index].action.id);}
        if (event.key === 'Escape') {event.preventDefault();event.stopPropagation();onclose();}
    }
    onMount(()=>{if(picker.manual)input?.focus();});
    $effect(()=>{
        index; picker.query;
        const frame = requestAnimationFrame(()=>{
            const row = list?.querySelector('[data-choice-index="'+index+'"]');
            if (!row || !list) return;
            if (row.offsetTop < list.scrollTop) list.scrollTop=row.offsetTop;
            else if (row.offsetTop + row.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop=row.offsetTop + row.offsetHeight - list.clientHeight;
        });
        return () => cancelAnimationFrame(frame);
    });
</script>
<div class="action-picker" role="dialog" aria-label={picker.surface === 'symbols' ? 'Special characters' : 'Block types'} tabindex="-1" style:left="{picker.x}px" style:top="{picker.y}px" onkeydown={key}>
    <div class="action-picker-heading">
        {#if picker.manual}<label class="sr-only" for={queryId}>{picker.surface === 'symbols' ? 'Search special characters' : 'Search block types'}</label><input id={queryId} bind:this={input} type="search" value={picker.query} oninput={event=>onquery(event.currentTarget.value)} placeholder={picker.surface === 'symbols' ? 'Search symbols and emoji…' : 'Search block types…'} autocomplete="off">
        {:else}<strong>Block types <span>/{picker.query}</span></strong>{/if}
    </div>
    <div class="action-picker-list" bind:this={list} role="menu" aria-label={picker.surface === 'symbols' ? 'Available special characters' : 'Available blocks'}>
        {#each rows as row, i}
            {#if i === 0 || rows[i-1].action.group !== row.action.group}<span class="action-picker-group">{row.action.group}</span>{/if}
            <button type="button" role="menuitem" data-choice-index={i} tabindex={i === index ? 0 : -1} onfocus={()=>onindex(i)} class:chosen={i === index} class:danger-action={row.action.danger} disabled={!row.enabled} title={row.enabled ? row.action.hint : row.reason} onpointerdown={event=>event.preventDefault()} onclick={()=>onchoose(row.action.id)}>
                <span class="action-glyph" style:--action-color={row.action.color || 'transparent'}>{row.action.glyph}</span><span><strong>{row.action.label}</strong><small>{row.enabled ? row.action.hint : row.reason}</small></span>
            </button>
        {:else}<p class="microcopy">No matches. Try a different search.</p>{/each}
    </div>
    <div class="action-picker-footer">↑ ↓ to choose · Enter to apply · Esc to close</div>
</div>
