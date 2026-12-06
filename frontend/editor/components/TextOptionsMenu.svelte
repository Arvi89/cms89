<script>
    import { getAction, canRunAction } from '../core/actions.js';
    import { menuPosition } from '../core/menu-position.js';
    import { navigateMenu } from '../core/menu-keyboard.js';
    let { editor, transaction, locked, onaction } = $props();
    let popup;
    let opened = $state(false);
    let x = $state(0);
    let y = $state(0);
    const groups = [
        ['Text formatting', ['strike', 'code', 'superscript', 'subscript', 'unlink', 'clearFormatting']],
        ['Change case', ['upperCase', 'lowerCase', 'titleCase']],
    ];
    function open(event) {
        const rect = event.currentTarget.getBoundingClientRect();
        popup.showPopover();
        ({ x, y } = menuPosition(rect, popup.getBoundingClientRect(), {
            width: window.innerWidth,
            height: window.innerHeight,
        }));
        popup.querySelector('button:not(:disabled)')?.focus();
    }
    function choose(id) {
        popup.hidePopover();
        onaction(id);
    }
</script>

<button
    type="button"
    aria-label="More text formatting"
    title="More text formatting"
    aria-haspopup="menu"
    aria-expanded={opened}
    disabled={locked || !editor}
    onpointerdown={(event) => event.preventDefault()}
    onclick={open}>···</button
>
<div
    class="block-context-menu text-options-menu"
    popover="auto"
    role="menu"
    aria-label="Text options"
    tabindex="-1"
    bind:this={popup}
    style:left="{x}px"
    style:top="{y}px"
    onkeydown={(event) => navigateMenu(event, popup)}
    ontoggle={(event) => {
        opened = event.newState === 'open';
    }}
>
    {#each groups as [label, ids]}
        <span class="context-menu-label">{label}</span>
        {#each ids as id}
            {@const action = getAction(id)}
            <button
                type="button"
                role="menuitem"
                disabled={locked || (transaction >= 0 && !canRunAction(editor, id))}
                onclick={() => choose(id)}>{action.label}<span>{action.glyph}</span></button
            >
        {/each}
    {/each}
</div>
