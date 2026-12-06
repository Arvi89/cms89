<script>
    import { onMount } from 'svelte';
    import { searchKey, configureSearch, replaceMatches } from '../core/search.js';
    let { editor, locked, onclose } = $props();
    let query = $state('');
    let replacement = $state('');
    let caseSensitive = $state(false);
    let wholeWord = $state(false);
    let result = $state.raw({ matches: [], index: 0, limited: false });
    let field;
    function search() {
        editor.commands.command(configureSearch({ query, caseSensitive, wholeWord, index: 0 }, true));
    }
    function next(direction) {
        editor.commands.command(configureSearch({ index: result.index + direction }, true));
    }
    function replace(all) {
        if (!locked) editor.commands.command(replaceMatches(replacement, all));
    }
    onMount(() => {
        const selection = editor.state.selection;
        const selected = editor.state.doc.textBetween(selection.from, selection.to, ' ');
        if (selected.length <= 200) query = selected;
        const update = () => {
            result = searchKey.getState(editor.state);
        };
        editor.on('transaction', update);
        search();
        field.focus();
        return () => {
            editor.off('transaction', update);
            if (!editor.isDestroyed) editor.commands.command(configureSearch({ query: '' }));
        };
    });
</script>

<section class="search-panel" aria-label="Find and replace">
    <div class="search-panel-heading"
        ><strong>Find in page content</strong><button
            type="button"
            aria-label="Close find and replace"
            onclick={onclose}>×</button
        ></div
    >
    <div class="search-fields">
        <label
            >Find<input
                bind:this={field}
                type="search"
                maxlength="200"
                bind:value={query}
                oninput={(event) => {
                    query = event.currentTarget.value;
                    search();
                }}
                onkeydown={(event) => {
                    if (event.key === 'Enter') {
                        event.preventDefault();
                        next(event.shiftKey ? -1 : 1);
                    }
                    if (event.key === 'Escape') onclose();
                }}
                placeholder="Search this page"
            /></label
        >
        <div class="search-navigation"
            ><span role="status"
                >{result.matches.length
                    ? result.index + 1 + ' of ' + result.matches.length
                    : query
                      ? 'No matches'
                      : 'Start typing'}</span
            ><button
                type="button"
                aria-label="Previous match"
                disabled={!result.matches.length}
                onclick={() => next(-1)}>↑</button
            ><button type="button" aria-label="Next match" disabled={!result.matches.length} onclick={() => next(1)}
                >↓</button
            ></div
        >
        <label
            >Replace with<input
                maxlength="1000"
                bind:value={replacement}
                placeholder="Replacement text"
                disabled={locked}
            /></label
        >
        <div class="search-replace-actions"
            ><button
                type="button"
                disabled={locked || !result.matches.length || result.limited}
                onclick={() => replace(false)}>Replace</button
            ><button
                type="button"
                disabled={locked || !result.matches.length || result.limited}
                onclick={() => replace(true)}>Replace all</button
            ></div
        >
    </div>
    <div class="search-options"
        ><label
            ><input
                type="checkbox"
                bind:checked={caseSensitive}
                onchange={(event) => {
                    caseSensitive = event.currentTarget.checked;
                    search();
                }}
            /> Match case</label
        ><label
            ><input
                type="checkbox"
                bind:checked={wholeWord}
                onchange={(event) => {
                    wholeWord = event.currentTarget.checked;
                    search();
                }}
            /> Whole words</label
        ><small>Enter: next · Shift+Enter: previous · Esc: close</small></div
    >
    {#if result.limited}<p role="status">More than 5,000 matches. Use a longer search before replacing.</p>{/if}
</section>
