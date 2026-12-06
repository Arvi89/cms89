<script>
    import { untrack } from 'svelte';
    import { createMediaClient } from './media-client.js';
    import { isCmsImageSource } from './image-policy.js';
    let { field, config, label = 'Site image' } = $props();
    const id = $props.id();
    let value = $state.raw(
        untrack(() => {
            try {
                const parsed = JSON.parse(field.value);
                return isCmsImageSource(parsed?.src) ? parsed : null;
            } catch {
                return null;
            }
        }),
    );
    const media = untrack(() => createMediaClient(config));
    let open = $state(false);
    function update(next) {
        value = next && isCmsImageSource(next.src) ? { src: next.src, alt: next.alt || '' } : null;
        field.value = JSON.stringify(value);
        field.dispatchEvent(new Event('change', { bubbles: true }));
    }
</script>

<div class="site-image-field" role="group" aria-label={label}>
    {#if value}<div class="site-image-preview"><img src={value.src} alt={value.alt} loading="lazy" /></div>{:else}<div
            class="site-image-empty">No image selected</div
        >{/if}
    <div class="site-image-actions"
        ><button
            type="button"
            class="button button-secondary button-small"
            onclick={() => {
                open = true;
            }}>{value ? 'Change image' : 'Choose image'}</button
        >{#if value}<button type="button" class="text-link" onclick={() => update(null)}>Remove</button>{/if}</div
    >
    {#if value}<label for={id + '-alt'}
            >Alternative text<input
                id={id + '-alt'}
                type="text"
                maxlength="255"
                value={value.alt}
                oninput={(event) => update({ ...value, alt: event.currentTarget.value })}
            /></label
        >{/if}
    {#if open}
        {#await import('./MediaLibrary.svelte')}
            <p role="status">Opening media library…</p>
        {:then library}
            <library.default
                {config}
                {media}
                initialImage={value}
                selectionLabel="Use image"
                onSelectImage={update}
                onclose={() => {
                    open = false;
                }}
            />
        {:catch}
            <p role="alert">The media library could not load. Reload the page to try again.</p>
        {/await}
    {/if}
</div>

<style>
    .site-image-preview {
        display: flex;
        align-items: center;
        justify-content: center;
        min-height: 120px;
        padding: 16px;
        border: 1px solid #e1e6df;
        border-radius: 9px;
        background: #f5f7f2;
        margin-bottom: 12px;
    }
    .site-image-preview img {
        display: block;
        max-width: 100%;
        max-height: 145px;
        object-fit: contain;
    }
    .site-image-empty {
        padding: 34px 16px;
        text-align: center;
        border: 1px dashed #d6ded2;
        border-radius: 9px;
        color: #69756e;
        margin-bottom: 12px;
    }
    .site-image-actions {
        display: flex;
        align-items: center;
        gap: 14px;
        flex-wrap: wrap;
        margin: 12px 0;
    }
    label {
        display: block;
        font-size: 0.8rem;
        font-weight: 500;
        margin-top: 14px;
    }
    input {
        width: 100%;
        margin-top: 6px;
    }
</style>
