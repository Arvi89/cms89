<script>
    import { untrack } from 'svelte';
    let { field } = $props();
    const id = $props.id();
    let count = 0;
    let rows = $state(
        untrack(() => {
            try {
                const parsed = JSON.parse(field.value);
                return Array.isArray(parsed) ? parsed.map((link) => ({ ...link, key: ++count })) : [];
            } catch {
                return [];
            }
        }),
    );
    function sync() {
        field.value = JSON.stringify(rows.map(({ label, url }) => ({ label, url })));
        field.dispatchEvent(new Event('change', { bubbles: true }));
    }
    function add() {
        if (rows.length >= 8) return;
        rows = [...rows, { key: ++count, label: '', url: '' }];
        sync();
    }
    function remove(index) {
        rows = rows.filter((_, i) => i !== index);
        sync();
    }
    function move(index, offset) {
        const next = index + offset;
        if (next < 0 || next >= rows.length) return;
        const reordered = [...rows];
        [reordered[index], reordered[next]] = [reordered[next], reordered[index]];
        rows = reordered;
        sync();
    }
</script>

<div class="site-links-field">
    {#if !rows.length}<p class="microcopy">Add the contact or social links your visitors should see.</p>{/if}
    {#each rows as row, index (row.key)}
        <div class="site-link-row">
            <div
                ><label for={id + '-label-' + row.key}
                    >Label<input
                        id={id + '-label-' + row.key}
                        maxlength="60"
                        placeholder="For example, Instagram"
                        value={row.label}
                        oninput={(event) => {
                            row.label = event.currentTarget.value;
                            sync();
                        }}
                    /></label
                ></div
            >
            <div
                ><label for={id + '-url-' + row.key}
                    >Web address<input
                        id={id + '-url-' + row.key}
                        type="url"
                        maxlength="2048"
                        placeholder="https://example.com/profile"
                        value={row.url}
                        oninput={(event) => {
                            row.url = event.currentTarget.value;
                            sync();
                        }}
                    /></label
                ></div
            >
            <div class="site-link-actions"
                ><button
                    type="button"
                    class="icon-button"
                    aria-label={'Move ' + (row.label || 'link') + ' up'}
                    disabled={index === 0}
                    onclick={() => move(index, -1)}>↑</button
                ><button
                    type="button"
                    class="icon-button"
                    aria-label={'Move ' + (row.label || 'link') + ' down'}
                    disabled={index === rows.length - 1}
                    onclick={() => move(index, 1)}>↓</button
                ><button type="button" class="text-link" onclick={() => remove(index)}>Remove</button></div
            >
        </div>
    {/each}
    <button type="button" class="button button-secondary button-small" disabled={rows.length >= 8} onclick={add}
        >Add link</button
    >
    <p class="microcopy">Up to eight links, in the order shown. Themes choose their placement.</p>
</div>

<style>
    .site-link-row {
        display: grid;
        grid-template-columns: minmax(140px, 1fr) minmax(200px, 2fr) auto;
        gap: 14px;
        align-items: end;
        padding: 15px 0;
        border-bottom: 1px solid #e1e6df;
        margin-bottom: 15px;
    }
    label {
        display: block;
        font-size: 0.8rem;
        font-weight: 500;
    }
    input {
        display: block;
        width: 100%;
        margin-top: 6px;
    }
    .site-link-actions {
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: 44px;
    }
    .icon-button:disabled {
        opacity: 0.35;
        cursor: default;
    }
    @media (max-width: 800px) {
        .site-link-row {
            grid-template-columns: minmax(0, 1fr);
        }
        .site-link-actions {
            justify-content: flex-end;
        }
    }
</style>
