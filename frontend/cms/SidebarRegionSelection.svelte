<script>
    import { tick } from 'svelte';
    import { normalizeSidebar, sidebarSelectionKey } from './sidebar-selection.js';
    let { value = [], options, locked = false, loading = false, multiple = false, onchange } = $props();
    const instanceId = $props.id();
    const id = instanceId + '-sidebar';
    const selected = $derived(sidebarSelectionKey(value, options));
    const inheritedLabel = $derived(options.inheritedLabel || 'Theme layout');
    const contextLabel = $derived(options.contextLabel || 'Pages');
    // Follows the saved choice and can be opened or closed locally until that choice changes.
    let overrideOpen = $derived(selected !== 'default');
    let overrideSummary = $state();
    function choose(event) {
        if (locked || loading) return;
        const key = event.currentTarget.value;
        if (key === 'default') {
            reset();
            return;
        }
        if (!options.supported) return;
        let choice;
        if (key === 'none' && options.allowNone) choice = { mode: 'none', theme: options.theme, area: options.area };
        else {
            const variation = (options.variations || []).find((item) => item.id === key);
            if (options.allowVariations && variation) choice = normalizeSidebar(variation.choice);
        }
        if (!choice || onchange(choice) === false) event.currentTarget.value = selected;
    }
    async function reset() {
        if (locked || loading) return;
        onchange([]);
        overrideOpen = false;
        await tick();
        overrideSummary?.focus();
    }
</script>

<div class="sidebar-region" data-sidebar-region={options.area || 'default'}>
    {#if multiple}<h3>{options.label || 'Sidebar'}</h3>{/if}
    <div class="sidebar-inheritance">
        <span class="sidebar-inheritance-label"
            >{selected === 'default' ? (multiple ? 'Site default' : 'Sidebar') : 'Site default sidebar'}</span
        >
        <strong>{inheritedLabel}</strong>
        <p class="microcopy"
            >{#if selected === 'default'}Follows the {contextLabel.toLowerCase()} default in Appearance. Published sidebar
                changes apply automatically.{:else if selected === 'unavailable'}The saved page override is unavailable,
                so this page follows the site default.{:else}The default for {contextLabel.toLowerCase()} is managed in Appearance.
                This page uses an override below.{/if}</p
        >
    </div>
    {#if options.supported || selected !== 'default'}
        <details class="sidebar-override" bind:open={overrideOpen}>
            <summary bind:this={overrideSummary}
                >{multiple ? 'Override this sidebar' : 'Override for this page'}{#if selected !== 'default'}<span
                        class="sidebar-override-badge">{selected === 'unavailable' ? 'Unavailable' : 'Custom'}</span
                    >{/if}</summary
            >
            <div class="sidebar-override-fields">
                <label for={id}>{multiple ? options.label : "This page's sidebar"}</label>
                <select {id} value={selected} disabled={locked || loading} onchange={choose}>
                    <option value="default">Follow site default</option>
                    {#if selected === 'unavailable'}<option value="unavailable" disabled
                            >Saved choice unavailable</option
                        >{/if}
                    {#if options.supported && options.allowNone}<option value="none">No sidebar</option>{/if}
                    {#if options.supported && options.allowVariations}{#each options.variations || [] as variation}<option
                                value={variation.id}>{variation.name}</option
                            >{/each}{/if}
                </select>
                {#if selected === 'unavailable'}<p class="sidebar-choice-warning" role="status"
                        >The saved sidebar choice is unavailable in this theme. The website follows the site default.
                        Choose another option or reset this page.</p
                    >{/if}
                <p class="microcopy"
                    >An exception changes this page when published. Shared sidebars are still edited in Appearance.</p
                >
                {#if selected !== 'default'}<button
                        class="text-link sidebar-choice-reset"
                        type="button"
                        disabled={locked || loading}
                        onclick={reset}>{multiple ? 'Reset this sidebar' : 'Reset to site default'}</button
                    >{/if}
                {#if options.supported && options.allowVariations && !(options.variations || []).length}<p
                        class="microcopy"
                        >No reusable sidebars have been published for this {multiple ? 'region' : 'theme'} yet.</p
                    >{/if}
            </div>
        </details>
    {:else}
        <p class="microcopy">This theme uses its own layout and does not offer page sidebar overrides.</p>
    {/if}
</div>

<style>
    .sidebar-region h3 {
        font-size: 0.82rem;
        margin: 0 0 8px;
    }
    .sidebar-region select {
        width: 100%;
        max-width: 100%;
        font-size: 0.8rem;
        min-height: 36px;
    }
    .sidebar-inheritance {
        margin-bottom: 10px;
    }
    .sidebar-inheritance-label {
        display: block;
        font-size: 0.75rem;
        color: #69756e;
        margin-bottom: 2px;
    }
    .sidebar-inheritance strong {
        display: block;
        font-size: 0.9rem;
        overflow-wrap: anywhere;
    }
    .sidebar-inheritance .microcopy {
        margin: 6px 0 0;
    }
    .sidebar-override {
        border-top: 1px solid #e1e6df;
        border-bottom: 1px solid #e1e6df;
        margin: 10px 0;
    }
    .sidebar-override summary {
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: 36px;
        font-size: 0.77rem;
        font-weight: 600;
        cursor: pointer;
        list-style: none;
    }
    .sidebar-override summary::-webkit-details-marker {
        display: none;
    }
    .sidebar-override summary::after {
        content: '';
        width: 6px;
        height: 6px;
        border-right: 1.5px solid currentColor;
        border-bottom: 1.5px solid currentColor;
        transform: rotate(45deg);
        margin-left: auto;
        margin-right: 4px;
    }
    .sidebar-override[open] summary::after {
        transform: rotate(225deg);
    }
    .sidebar-override-fields {
        padding: 2px 0 10px;
    }
    .sidebar-override-badge {
        font-size: 0.62rem;
        font-weight: 500;
        padding: 1px 6px;
        border-radius: 4px;
        background: #edf2e8;
        color: #3f614b;
    }
    .sidebar-choice-warning {
        font-size: 0.75rem;
        line-height: 1.5;
        padding: 10px;
        border: 1px solid #d7c695;
        border-radius: 6px;
        background: #fff9e8;
        color: #6c531e;
    }
    .sidebar-choice-reset {
        padding: 0;
        border: 0;
        background: none;
        font-size: 0.75rem;
    }
    .sidebar-choice-reset:disabled {
        opacity: 0.55;
        cursor: default;
    }
    @media (hover: none), (pointer: coarse) {
        .sidebar-region select,
        .sidebar-override summary,
        .sidebar-choice-reset {
            min-height: 44px;
        }
    }
</style>
