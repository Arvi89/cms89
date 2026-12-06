<script>
    import { onMount, tick, untrack } from 'svelte';
    import SidebarRegionSelection from './SidebarRegionSelection.svelte';
    import {
        normalizeSidebar,
        sidebarForRegion,
        updateSidebarRegion,
        unavailableSidebarAreas,
    } from './sidebar-selection.js';
    let { value = [], options, locked = false, onchange } = $props();
    let section = $state();
    let liveOptions = $state.raw(untrack(() => options));
    const regions = $derived(liveOptions.regions?.length ? liveOptions.regions : [liveOptions]);
    const multiple = $derived(regions.length > 1);
    const unavailable = $derived(unavailableSidebarAreas(value, regions));
    const normalized = $derived(normalizeSidebar(value));
    const hasOverrides = $derived(!Array.isArray(normalized));
    const unmatchedLegacy = $derived(
        hasOverrides &&
            !normalized.areas &&
            !regions.some((region) => [region.area, ...(region.aliases || [])].includes(normalized.area)),
    );
    let loading = $state(false);
    let error = $state('');
    let alive = false,
        generation = 0,
        controller = null,
        timer;
    function choose(region, choice) {
        if (locked || loading) return false;
        try {
            // The first control represents a legacy single choice whose region is unavailable.
            const source = unmatchedLegacy && region === regions[0] ? [] : value;
            const next = updateSidebarRegion(source, region, choice, multiple);
            error = '';
            onchange(next);
            return true;
        } catch (failure) {
            error = failure.message || 'This sidebar exception could not be changed.';
            return false;
        }
    }
    async function focusFirstRegion() {
        await tick();
        section?.querySelector('summary, .sidebar-choice-actions a, .sidebar-choice-actions button')?.focus();
    }
    function resetAll() {
        if (locked || loading) return;
        error = '';
        onchange([]);
        focusFirstRegion();
    }
    function clearUnavailable() {
        if (locked || loading || !normalized.areas) return;
        const areas = Object.fromEntries(
            Object.entries(normalized.areas).filter(([area]) => !unavailable.includes(area)),
        );
        error = '';
        onchange(normalizeSidebar({ areas }));
        focusFirstRegion();
    }
    function validRegion(body) {
        return (
            body &&
            typeof body === 'object' &&
            !Array.isArray(body) &&
            typeof body.supported === 'boolean' &&
            typeof body.theme === 'string' &&
            (body.area === null || typeof body.area === 'string') &&
            (body.label === undefined || typeof body.label === 'string') &&
            (body.aliases === undefined ||
                (Array.isArray(body.aliases) && body.aliases.every((alias) => typeof alias === 'string'))) &&
            (body.contextLabel === undefined || typeof body.contextLabel === 'string') &&
            (body.inheritedLabel === undefined || typeof body.inheritedLabel === 'string') &&
            (body.inheritedMode === undefined || ['theme', 'none', 'area', 'variation'].includes(body.inheritedMode)) &&
            typeof body.allowNone === 'boolean' &&
            typeof body.allowVariations === 'boolean' &&
            Array.isArray(body.variations) &&
            body.variations.every(
                (item) =>
                    item &&
                    typeof item === 'object' &&
                    !Array.isArray(item) &&
                    typeof item.id === 'string' &&
                    /^[a-f0-9]{32}$/.test(item.id) &&
                    typeof item.name === 'string' &&
                    normalizeSidebar(item.choice).variationId === item.id &&
                    item.choice.theme === body.theme &&
                    [body.area, ...(body.aliases || [])].includes(item.choice.area),
            )
        );
    }
    function validOptions(body) {
        return (
            validRegion(body) &&
            (body.manageUrl === null || body.manageUrl === undefined || typeof body.manageUrl === 'string') &&
            typeof body.refreshUrl === 'string' &&
            (body.regions === undefined ||
                (Array.isArray(body.regions) &&
                    body.regions.length <= 8 &&
                    body.regions.every(
                        (region) =>
                            validRegion(region) &&
                            region.theme === body.theme &&
                            typeof region.area === 'string' &&
                            /^[a-z][a-zA-Z0-9]{0,39}$/.test(region.area),
                    ) &&
                    new Set(body.regions.map((region) => region.area)).size === body.regions.length))
        );
    }
    async function refresh() {
        if (!alive || locked || loading || !liveOptions.refreshUrl) return;
        const token = ++generation;
        controller = new AbortController();
        const request = controller;
        loading = true;
        error = '';
        timer = setTimeout(() => request.abort(), 10000);
        try {
            const url = new URL(liveOptions.refreshUrl, window.location.href);
            if (url.origin !== window.location.origin)
                throw new Error('Sidebar choices must be refreshed from this site.');
            const response = await fetch(liveOptions.refreshUrl, {
                credentials: 'same-origin',
                headers: { Accept: 'application/json' },
                signal: request.signal,
            });
            const body = await response.json().catch(() => null);
            if (!alive || token !== generation) return;
            if (!response.ok || response.redirected)
                throw new Error('Sidebar choices could not be refreshed. Check your session and try again.');
            if (!validOptions(body)) throw new Error('Sidebar choices could not be read. Try refreshing them again.');
            // Refresh only the available options. The page's unsaved choice stays local.
            liveOptions = body;
        } catch (failure) {
            if (alive && token === generation)
                error =
                    failure.name === 'AbortError'
                        ? 'Refreshing sidebar choices took too long. Try again.'
                        : failure.message || 'Sidebar choices could not be refreshed. Try again.';
        } finally {
            clearTimeout(timer);
            if (alive && token === generation) {
                loading = false;
                controller = null;
            }
        }
    }
    onMount(() => {
        alive = true;
        const focus = () => {
            refresh();
        };
        window.addEventListener('focus', focus);
        return () => {
            alive = false;
            ++generation;
            clearTimeout(timer);
            controller?.abort();
            window.removeEventListener('focus', focus);
        };
    });
</script>

<section
    bind:this={section}
    class="settings-section sidebar-selection"
    aria-label={multiple ? 'Page sidebars' : 'Page sidebar'}
    aria-busy={loading}
>
    <p class="eyebrow">Site layout</p>
    {#each regions as region, index (region.area || 'default')}
        <SidebarRegionSelection
            value={sidebarForRegion(value, region, index === 0 && unmatchedLegacy)}
            options={region}
            {locked}
            {loading}
            {multiple}
            onchange={(choice) => choose(region, choice)}
        />
    {/each}
    {#if unavailable.length}
        <div class="sidebar-choice-warning" role="status"
            ><p
                >This page also has saved overrides for regions no longer offered by this theme. They are kept until you
                remove them.</p
            ><button class="text-link" type="button" disabled={locked || loading} onclick={clearUnavailable}
                >Remove unavailable overrides</button
            ></div
        >
    {/if}
    <div class="sidebar-choice-actions">
        {#if (multiple || unavailable.length) && hasOverrides}<button
                class="text-link sidebar-choice-reset-all"
                type="button"
                disabled={locked || loading}
                onclick={resetAll}>Reset all sidebars to site defaults</button
            >{/if}
        {#if liveOptions.supported && liveOptions.manageUrl}<a
                class="text-link"
                href={liveOptions.manageUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-disabled={locked || loading}
                onclick={(event) => {
                    if (locked || loading) event.preventDefault();
                }}>Manage site sidebars <span aria-hidden="true">&#8599;</span></a
            >{/if}
        {#if liveOptions.refreshUrl}<button
                class="text-link"
                type="button"
                disabled={locked || loading}
                onclick={refresh}>{loading ? 'Refreshing\u2026' : 'Refresh choices'}</button
            >{/if}
    </div>
    {#if error}<p class="sidebar-choice-warning" role="alert">{error}</p>{/if}
</section>

<style>
    .sidebar-selection :global(.sidebar-region + .sidebar-region) {
        margin-top: 14px;
        padding-top: 14px;
        border-top: 1px solid #e1e6df;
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
    .sidebar-choice-warning p {
        margin: 0 0 8px;
    }
    .sidebar-choice-warning button {
        padding: 0;
        border: 0;
        background: none;
        font-size: inherit;
    }
    .sidebar-choice-actions {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-wrap: wrap;
    }
    .sidebar-choice-actions button {
        padding: 0;
        border: 0;
        background: none;
        font-size: 0.75rem;
    }
    .sidebar-choice-actions button:disabled,
    .sidebar-choice-actions a[aria-disabled='true'] {
        opacity: 0.55;
        cursor: default;
    }
</style>
