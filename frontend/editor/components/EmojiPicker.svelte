<script>
    import { tick } from 'svelte';

    const instanceId = $props.id();
    let { id = instanceId, picker, options, index, onindex, onchoose, onclose } = $props();
    let list = $state(null);
    $effect(() => {
        index;
        picker.query;
        tick().then(() => {
            const row = list?.querySelector('[data-emoji-index="' + index + '"]');
            if (!row || !list) return;
            if (row.offsetTop < list.scrollTop) list.scrollTop = row.offsetTop;
            else if (row.offsetTop + row.offsetHeight > list.scrollTop + list.clientHeight)
                list.scrollTop = row.offsetTop + row.offsetHeight - list.clientHeight;
        });
    });
</script>

<div class="emoji-picker" style:left="{picker.x}px" style:top="{picker.y}px">
    <div class="emoji-picker-heading">
        <strong>Emoji <span>:{picker.query}{picker.complete ? ':' : ''}</span></strong>
        <button
            type="button"
            aria-label="Close emoji suggestions"
            title="Close · Escape"
            onpointerdown={(event) => event.preventDefault()}
            onclick={onclose}>×</button
        >
    </div>
    <div id={id + '-list'} class="emoji-picker-list" bind:this={list} role="listbox" aria-label="Emoji suggestions">
        {#each options as option, i (option.id)}
            <button
                id={id + '-option-' + i}
                type="button"
                role="option"
                aria-selected={i === index}
                aria-label={option.name + ', :' + option.id + ':'}
                tabindex="-1"
                data-emoji-index={i}
                class:chosen={i === index}
                onpointerdown={(event) => event.preventDefault()}
                onpointermove={() => onindex(i)}
                onclick={() => onchoose(option.id)}
            >
                <span class="emoji-picker-glyph" aria-hidden="true">{option.emoji}</span>
                <span><strong>{option.name}</strong><small>:{option.id}:</small></span>
            </button>
        {/each}
    </div>
    {#if !options.length}<p class="emoji-picker-empty" role="status">No matching emoji. Keep typing or press Esc.</p
        >{/if}
    <div class="emoji-picker-footer" aria-hidden="true">↑ ↓ to choose · Enter or Tab to insert · Esc to close</div>
</div>

<style>
    .emoji-picker {
        position: fixed;
        z-index: 80;
        width: 340px;
        max-width: calc(100vw - 16px);
        max-height: calc(100dvh - 16px);
        display: flex;
        flex-direction: column;
        border: 1px solid #dce4d4;
        border-radius: 9px;
        background: #fff;
        color: #34563b;
        box-shadow: 0 8px 32px #172c2224;
        font:
            13px/1.5 'Segoe UI',
            system-ui,
            -apple-system,
            sans-serif;
        overflow: hidden;
    }
    .emoji-picker-heading {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 10px 12px 9px 14px;
        border-bottom: 1px solid #edf0e7;
    }
    .emoji-picker-heading strong {
        flex: 1;
        font-weight: 600;
    }
    .emoji-picker-heading span {
        color: #8a987e;
        font-weight: 400;
        margin-left: 7px;
        overflow-wrap: anywhere;
    }
    .emoji-picker-heading button {
        border: 0;
        background: transparent;
        color: #839275;
        width: 26px;
        min-height: 26px;
        padding: 0;
        border-radius: 4px;
        font:
            20px/1 'Segoe UI',
            system-ui,
            -apple-system,
            sans-serif;
    }
    .emoji-picker-heading button:hover {
        background: #f1f5ec;
    }
    .emoji-picker-list {
        position: relative;
        min-height: 0;
        overflow-y: auto;
        max-height: 280px;
        overscroll-behavior: contain;
        padding: 5px;
    }
    .emoji-picker-list button {
        display: flex;
        align-items: center;
        gap: 11px;
        width: 100%;
        min-height: 48px;
        padding: 6px 9px;
        border: 0;
        border-radius: 5px;
        background: transparent;
        color: inherit;
        text-align: left;
    }
    .emoji-picker-list button.chosen {
        background: #edf3e6;
    }
    .emoji-picker-glyph {
        flex: 0 0 30px;
        text-align: center;
        font:
            25px/1.25 'Apple Color Emoji',
            'Segoe UI Emoji',
            'Noto Color Emoji',
            sans-serif;
    }
    .emoji-picker-list button > span:last-child {
        min-width: 0;
    }
    .emoji-picker-list strong {
        display: block;
        font:
            500 12px/1.4 'Segoe UI',
            system-ui,
            -apple-system,
            sans-serif;
        overflow-wrap: anywhere;
    }
    .emoji-picker-list small {
        display: block;
        font:
            11px/1.4 'Segoe UI',
            system-ui,
            -apple-system,
            sans-serif;
        color: #8c9b7d;
        overflow-wrap: anywhere;
    }
    .emoji-picker-empty {
        padding: 12px 15px 16px;
        margin: 0;
        color: #7c8d6b;
        font-size: 12px;
    }
    .emoji-picker-footer {
        padding: 8px 12px;
        border-top: 1px solid #edf0e7;
        font-size: 10px;
        color: #8a987e;
    }
    .emoji-picker button:focus-visible {
        outline: 2px solid #6e9fbf;
        outline-offset: -2px;
    }
</style>
