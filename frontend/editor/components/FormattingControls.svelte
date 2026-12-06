<script>
    import ColorMenu from './ColorMenu.svelte';
    import TextOptionsMenu from './TextOptionsMenu.svelte';
    import { getAction, canRunAction } from '../core/actions.js';
    let { editor, transaction, locked, onaction } = $props();
    const primary = ['bold', 'italic', 'underline', 'strike', 'code', 'link'];
</script>

<div class="toolbar-group shared-formatting">
    {#each primary as id}
        {@const action = getAction(id)}
        <button
            type="button"
            class:format-bold={id === 'bold'}
            class:format-italic={id === 'italic'}
            class:format-underline={id === 'underline'}
            class:format-strike={id === 'strike'}
            class:format-code={id === 'code'}
            aria-label={action.label}
            title={action.label}
            aria-pressed={id !== 'link' ? transaction >= 0 && !!editor?.isActive(id) : undefined}
            disabled={locked || !editor || (transaction >= 0 && !canRunAction(editor, id))}
            onpointerdown={(event) => event.preventDefault()}
            onclick={() => onaction(id)}>{action.glyph}</button
        >
    {/each}
    <ColorMenu {editor} {transaction} {locked} {onaction} />
    <ColorMenu {editor} {transaction} {locked} {onaction} highlight />
    <TextOptionsMenu {editor} {transaction} {locked} {onaction} />
</div>
