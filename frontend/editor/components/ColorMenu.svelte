<script>
    import { menuPosition } from '../core/menu-position.js';
    import { navigateMenu } from '../core/menu-keyboard.js';
    import { textColors, highlightColors } from '../core/text-formatting.js';
    import { getAction } from '../core/actions.js';
    let { editor, transaction, locked, onaction, highlight = false } = $props();
    let popup;
    let opened = $state(false);
    let x = $state(0);
    let y = $state(0);
    const name = $derived(highlight ? 'highlight' : 'textColor');
    const title = $derived(highlight ? 'Highlight' : 'Text color');
    const palette = $derived(highlight ? highlightColors : textColors);
    const tone = $derived(transaction >= 0 ? editor?.getAttributes(name).tone : null);
    const swatch = $derived(palette.find(([id]) => id === tone)?.[2] || (highlight ? '#fff2ad' : '#53664e'));
    function open(event) {
        const rect = event.currentTarget.getBoundingClientRect();
        popup.showPopover();
        ({ x, y } = menuPosition(rect, popup.getBoundingClientRect(), {
            width: window.innerWidth,
            height: window.innerHeight,
        }));
        popup.querySelector('button')?.focus();
    }
    function choose(value) {
        popup.hidePopover();
        if (!locked) {
            onaction(value ? name + ':' + value : highlight ? 'removeHighlight' : 'defaultTextColor');
        }
    }
</script>

<button
    type="button"
    class="color-menu-trigger"
    aria-label={title}
    {title}
    disabled={locked}
    aria-haspopup="dialog"
    aria-expanded={opened}
    onpointerdown={(event) => event.preventDefault()}
    onclick={open}
    ><span class:highlight-swatch={highlight} style:--swatch={swatch}>{highlight ? '▰' : 'A'}</span></button
>
<div
    class="color-palette"
    popover="auto"
    bind:this={popup}
    role="dialog"
    aria-label={title + ' palette'}
    tabindex="-1"
    onkeydown={(event) => navigateMenu(event, popup, 4)}
    ontoggle={(event) => {
        opened = event.newState === 'open';
    }}
    style:left="{x}px"
    style:top="{y}px"
>
    <span class="context-menu-label">{title}</span>
    <div class="palette-grid"
        >{#each palette as [value, label, color]}<button
                type="button"
                aria-label={getAction(name + ':' + value).label}
                title={label}
                aria-pressed={tone === value}
                disabled={locked}
                onclick={() => choose(value)}><span style:background={color}></span></button
            >{/each}</div
    >
    <button type="button" class="palette-reset" disabled={locked} onclick={() => choose(null)}
        >{highlight ? 'Remove highlight' : 'Default text color'}</button
    >
</div>
