<script>
    import { onMount, tick } from 'svelte';
    let {
        terms = [],
        selectedIds = [],
        disabled = false,
        onadd,
        onremove,
        onsearch = null,
        oncreate = null,
    } = $props();
    const instanceId = $props.id();
    const inputId = instanceId + '-tags';
    const listId = instanceId + '-choices';
    const helpId = instanceId + '-help';
    const errorId = instanceId + '-error';
    let root;
    let input;
    let query = $state('');
    let open = $state(false);
    let active = $state(0);
    let results = $state.raw([]);
    let loading = $state(false);
    let busy = $state(false);
    let error = $state('');
    let alive = false;
    let generation = 0;
    let creation = 0;
    let timer;
    let searchController;
    let createController;
    const name = (value) => value.trim().replace(/\s+/gu, ' ');
    const key = (value) => name(value).toLowerCase();
    const atCap = $derived(selectedIds.length >= 50);
    const blocked = $derived(disabled || atCap);
    const known = $derived([
        ...new Map(
            [...terms, ...results]
                .filter((term) => term?.type === 'tag' && typeof term.id === 'string' && typeof term.name === 'string')
                .map((term) => [term.id, term]),
        ).values(),
    ]);
    const selected = $derived(selectedIds.map((id) => known.find((term) => term.id === id)).filter(Boolean));
    const exact = $derived(known.find((term) => key(term.name) === key(query)));
    const matches = $derived(
        known
            .filter((term) => !selectedIds.includes(term.id) && key(term.name).includes(key(query)))
            .sort((a, b) =>
                key(a.name) === key(query) ? -1 : key(b.name) === key(query) ? 1 : a.name.localeCompare(b.name),
            )
            .slice(0, 10),
    );
    const canCreate = $derived(!!oncreate && !!name(query) && [...name(query)].length <= 100 && !exact && !loading);
    const choices = $derived([...matches.map((term) => ({ term })), ...(canCreate ? [{ create: true }] : [])]);
    const expanded = $derived(open && !blocked && !busy && choices.length > 0);
    const activeId = $derived(expanded && choices[active] ? listId + '-' + active : undefined);

    function cancelSearch() {
        clearTimeout(timer);
        ++generation;
        searchController?.abort();
        searchController = null;
        loading = false;
    }
    function close() {
        open = false;
        active = 0;
        cancelSearch();
    }
    function search() {
        cancelSearch();
        if (!onsearch || blocked || busy || !alive) return;
        const token = generation;
        const value = name(query);
        const controller = new AbortController();
        searchController = controller;
        loading = true;
        timer = setTimeout(async () => {
            try {
                const found = await onsearch(value, { signal: controller.signal });
                if (!alive || token !== generation || disabled || atCap || controller.signal.aborted) return;
                results = Array.isArray(found) ? found : [];
                active = 0;
            } catch (failure) {
                if (alive && token === generation && !controller.signal.aborted)
                    error = failure.message || 'Could not find tags. Try again.';
            } finally {
                if (alive && token === generation) loading = false;
            }
        }, 200);
    }
    function edit(value) {
        query = value;
        open = true;
        active = 0;
        error = '';
        results = [];
        search();
    }
    function focus() {
        if (blocked || busy) return;
        open = true;
        active = 0;
        search();
    }
    async function add(term) {
        if (!alive || blocked || busy || selectedIds.includes(term.id)) return;
        onadd(term);
        query = '';
        error = '';
        close();
        await tick();
        if (alive && !disabled && !atCap && root?.contains(document.activeElement)) input?.focus();
    }
    async function create() {
        if (!alive || blocked || busy || !canCreate) return;
        const value = name(query);
        const token = ++creation;
        const controller = new AbortController();
        createController = controller;
        busy = true;
        error = '';
        close();
        try {
            const term = await oncreate(value, { signal: controller.signal });
            if (!alive || token !== creation || disabled || atCap || controller.signal.aborted) return;
            if (!term || term.type !== 'tag' || typeof term.id !== 'string' || typeof term.name !== 'string')
                throw new Error('The server returned an invalid tag. Try again.');
            if (!selectedIds.includes(term.id)) onadd(term);
            query = '';
        } catch (failure) {
            if (alive && token === creation && !controller.signal.aborted) {
                error = failure.message || 'Could not create this tag. Try again.';
                open = !!root?.contains(document.activeElement);
            }
        } finally {
            if (alive && token === creation) {
                busy = false;
                createController = null;
                await tick();
                if (!disabled && !atCap && root?.contains(document.activeElement)) input?.focus();
            }
        }
    }
    async function remove(id) {
        if (disabled) return;
        onremove(id);
        await tick();
        if (!alive || disabled) return;
        if (!atCap) input?.focus();
        else root?.querySelector('.tag-input-chip button:not(:disabled)')?.focus();
    }
    function choose(index) {
        const choice = choices[index];
        if (choice?.term) add(choice.term);
        else if (choice?.create) create();
    }
    function keydown(event) {
        if (
            event.isComposing ||
            event.keyCode === 229 ||
            event.ctrlKey ||
            event.metaKey ||
            event.altKey ||
            event.shiftKey ||
            blocked ||
            busy
        )
            return;
        if (event.key === 'Escape') {
            if (open) {
                event.preventDefault();
                event.stopPropagation();
                close();
            }
            return;
        }
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            if (!choices.length) return;
            event.preventDefault();
            if (!open) {
                open = true;
                active = event.key === 'ArrowDown' ? 0 : choices.length - 1;
            } else active = (active + (event.key === 'ArrowDown' ? 1 : -1) + choices.length) % choices.length;
        } else if (event.key === 'Enter' && open && choices.length) {
            event.preventDefault();
            choose(Math.min(active, choices.length - 1));
        }
    }
    function leave(event) {
        if (!root?.contains(event.relatedTarget)) close();
    }
    $effect(() => {
        if (blocked) {
            close();
            ++creation;
            createController?.abort();
            createController = null;
            busy = false;
        }
    });
    onMount(() => {
        alive = true;
        return () => {
            alive = false;
            cancelSearch();
            ++creation;
            createController?.abort();
        };
    });
</script>

<div class="tag-input" bind:this={root} onfocusout={leave}>
    <label for={inputId}>Tags</label>
    {#if selected.length}
        <ul class="tag-input-selected" aria-label="Selected tags">
            {#each selected as term (term.id)}
                <li class="tag-input-chip"
                    ><span>{term.name}</span><button
                        type="button"
                        {disabled}
                        aria-label={'Remove tag ' + term.name}
                        onclick={() => remove(term.id)}>×</button
                    ></li
                >
            {/each}
        </ul>
    {/if}
    <div class="tag-input-control">
        <input
            bind:this={input}
            id={inputId}
            type="text"
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={expanded}
            aria-controls={listId}
            aria-activedescendant={activeId}
            aria-describedby={helpId + (error ? ' ' + errorId : '')}
            autocomplete="off"
            spellcheck="false"
            maxlength="100"
            placeholder="Find or create a tag…"
            value={query}
            disabled={blocked}
            readonly={busy}
            aria-busy={busy || loading}
            onfocus={focus}
            oninput={(event) => edit(event.currentTarget.value)}
            onkeydown={keydown}
        />
        {#if expanded}
            <ul id={listId} class="tag-input-options" role="listbox" aria-label="Available tags">
                {#each choices as choice, index}
                    <li
                        role="option"
                        aria-selected={index === active}
                        id={listId + '-' + index}
                        class:chosen={index === active}
                    >
                        <button
                            class:tag-input-create={choice.create}
                            type="button"
                            tabindex="-1"
                            onpointerdown={(event) => event.preventDefault()}
                            onclick={() => choose(index)}
                        >
                            {#if choice.create}<span>Create tag “{name(query)}”</span><small>New tag</small>{:else}<span
                                    >{choice.term.name}</span
                                >{/if}
                        </button>
                    </li>
                {/each}
            </ul>
        {/if}
    </div>
    <p id={helpId} class="microcopy"
        >{atCap
            ? 'Remove a topic to add another. Up to 50 topics per post.'
            : 'Choose a tag or type a new name. Press Enter to add it.'}</p
    >
    {#if busy}<p class="microcopy" role="status">Creating tag…</p>
    {:else if loading}<p class="microcopy" role="status">Finding tags…</p>
    {:else if open && !choices.length && name(query)}<p class="microcopy" role="status"
            >{exact && selectedIds.includes(exact.id) ? 'This tag is already selected.' : 'No matching tags.'}</p
        >{/if}
    {#if error}<p id={errorId} class="tag-input-error" role="alert">{error}</p>{/if}
</div>
