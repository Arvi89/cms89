<script>
    import { onMount } from 'svelte';
    import { actionsForSurface, canRunAction, actionReason } from '../core/actions.js';
    let {
        editor,
        transaction,
        locked,
        picker,
        index,
        onquery,
        onindex,
        onchoose,
        onclose,
        imageEnabled = true,
        mediaEnabled = false,
        patternsEnabled = false,
    } = $props();
    const instanceId = $props.id();
    const queryId = instanceId + '-action-query';
    const listId = instanceId + '-action-options';
    let input = $state(null);
    let announcement = $state('');
    let list;
    const heading = $derived(
        picker.surface === 'symbols'
            ? 'Special characters'
            : picker.surface === 'toolbar'
              ? 'Editor tools'
              : 'Block types',
    );
    const searchPrompt = $derived(
        'Search ' + (picker.surface === 'symbols' ? 'symbols and emoji' : heading.toLowerCase()),
    );
    const options = $derived.by(() => {
        const actions = actionsForSurface(picker.surface || 'slash', picker.query, editor).filter(
            (action) =>
                (picker.surface !== 'toolbar' || action.group !== 'Blocks') &&
                (imageEnabled || !['image', 'imageDetails'].includes(action.external)) &&
                (mediaEnabled ||
                    !['file', 'fileDetails', 'video', 'videoDetails', 'gallery', 'galleryDetails'].includes(
                        action.external,
                    )) &&
                (patternsEnabled || action.external !== 'patterns'),
        );
        if (picker.surface !== 'toolbar') return actions;
        const priority = { History: 0, Editor: 1 };
        return actions.sort((a, b) => (priority[a.group] ?? 2) - (priority[b.group] ?? 2));
    });
    const rows = $derived.by(() => {
        transaction;
        return options.map((action) => ({
            action,
            enabled: !locked && canRunAction(editor, action.id, picker.context),
            reason: actionReason(editor, action.id, picker.context),
        }));
    });
    const activeIndex = $derived(rows[index]?.enabled ? index : rows.findIndex((row) => row.enabled));

    function move(direction, source) {
        if (activeIndex === -1) return;
        for (let offset = 1; offset <= rows.length; offset++) {
            const next = (activeIndex + direction * offset + rows.length) % rows.length;
            if (!rows[next].enabled) continue;

            onindex(next);
            if (source === input) announcement = rows[next].action.label;
            else if (list.contains(source)) list.querySelector('[data-choice-index="' + next + '"]')?.focus();
            return;
        }
    }

    function key(event) {
        if (event.isComposing || event.keyCode === 229) return;
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            move(event.key === 'ArrowDown' ? 1 : -1, event.target);
        }
        if (event.key === 'Enter' && event.target === input) {
            event.preventDefault();
            if (activeIndex !== -1) onchoose(rows[activeIndex].action.id);
        }
        if (event.key === 'Escape') {
            event.preventDefault();
            event.stopPropagation();
            onclose();
        }
    }
    onMount(() => {
        if (picker.manual) input?.focus();
    });
    $effect(() => {
        const target = activeIndex;
        picker.query;
        const frame = requestAnimationFrame(() => {
            const row = list?.querySelector('[data-choice-index="' + target + '"]');
            if (!row || !list) return;
            if (row.offsetTop < list.scrollTop) list.scrollTop = row.offsetTop;
            else if (row.offsetTop + row.offsetHeight > list.scrollTop + list.clientHeight)
                list.scrollTop = row.offsetTop + row.offsetHeight - list.clientHeight;
        });
        return () => cancelAnimationFrame(frame);
    });
</script>

<div
    class="action-picker"
    role="dialog"
    aria-label={heading}
    tabindex="-1"
    style:left="{picker.x}px"
    style:top="{picker.y}px"
    onkeydown={key}
>
    <div class="action-picker-heading">
        {#if picker.manual}
            <label class="sr-only" for={queryId}>{searchPrompt}</label>
            <input
                id={queryId}
                bind:this={input}
                type="search"
                value={picker.query}
                aria-controls={listId}
                oninput={(event) => {
                    announcement = '';
                    onquery(event.currentTarget.value);
                }}
                placeholder={searchPrompt + '…'}
                autocomplete="off"
            />
            <span class="sr-only" role="status">{announcement}</span>
        {:else}<strong>Block types <span>/{picker.query}</span></strong>{/if}
    </div>
    <div
        id={listId}
        class="action-picker-list"
        bind:this={list}
        role="menu"
        aria-label={picker.surface === 'slash' ? 'Available blocks' : heading}
    >
        {#each rows as row, i}
            {#if i === 0 || rows[i - 1].action.group !== row.action.group}<span class="action-picker-group"
                    >{row.action.group}</span
                >{/if}
            <button
                type="button"
                role="menuitem"
                data-choice-index={i}
                tabindex={i === activeIndex ? 0 : -1}
                onfocus={() => onindex(i)}
                class:chosen={i === activeIndex}
                class:danger-action={row.action.danger}
                disabled={!row.enabled}
                title={row.enabled ? row.action.hint : row.reason}
                onpointerdown={(event) => event.preventDefault()}
                onclick={() => onchoose(row.action.id)}
            >
                <span class="action-glyph" style:--action-color={row.action.color || 'transparent'}
                    >{row.action.glyph}</span
                ><span
                    ><strong>{row.action.label}</strong><small>{row.enabled ? row.action.hint : row.reason}</small
                    ></span
                >
            </button>
        {:else}<p class="microcopy">No matches. Try a different search.</p>{/each}
    </div>
    <div class="action-picker-footer">↑ ↓ to choose · Enter to apply · Esc to close</div>
</div>
