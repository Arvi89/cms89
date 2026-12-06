<script>
    import { getAction, canRunAction } from '../core/actions.js';
    import { menuPosition } from '../core/menu-position.js';
    import { navigateMenu } from '../core/menu-keyboard.js';
    let { editor, transaction, locked, onaction } = $props();
    let popup;
    let opened = $state(false);
    let x = $state(0);
    let y = $state(0);
    const values = ['left', 'center', 'right', 'justify'];
    const isActive = (value) => !!editor?.isActive({ textAlign: value === 'left' ? null : value });
    const current = $derived.by(() => {
        transaction;
        return values.find((value) => value !== 'left' && isActive(value)) || 'left';
    });
    function open(event) {
        const rect = event.currentTarget.getBoundingClientRect();
        popup.showPopover();
        ({ x, y } = menuPosition(rect, popup.getBoundingClientRect(), {
            width: window.innerWidth,
            height: window.innerHeight,
        }));
        popup.querySelector('button[aria-checked="true"], button:not(:disabled)')?.focus();
    }
    function choose(id) {
        popup.hidePopover();
        onaction(id);
    }
</script>

{#snippet icon(value)}<span class="alignment-icon align-{value}" aria-hidden="true"><i></i><i></i><i></i><i></i></span
    >{/snippet}

<button
    type="button"
    class="alignment-menu-trigger"
    aria-label="Text alignment: {getAction('align:' + current).label}"
    title="Text alignment"
    aria-haspopup="menu"
    aria-expanded={opened}
    disabled={locked || !editor}
    onpointerdown={(event) => event.preventDefault()}
    onclick={open}>{@render icon(current)}<span class="menu-caret" aria-hidden="true">▾</span></button
>
<div
    class="block-context-menu alignment-menu"
    popover="auto"
    role="menu"
    aria-label="Text alignment"
    tabindex="-1"
    bind:this={popup}
    style:left="{x}px"
    style:top="{y}px"
    onkeydown={(event) => navigateMenu(event, popup)}
    ontoggle={(event) => {
        opened = event.newState === 'open';
    }}
>
    {#each values as value}
        {@const action = getAction('align:' + value)}
        <button
            type="button"
            role="menuitemradio"
            aria-checked={current === value}
            disabled={locked || (transaction >= 0 && !canRunAction(editor, action.id))}
            onclick={() => choose(action.id)}>{action.label}{@render icon(value)}</button
        >
    {/each}
</div>
