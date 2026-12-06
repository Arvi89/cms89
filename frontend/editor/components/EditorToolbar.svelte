<script>
    import AlignmentMenu from './AlignmentMenu.svelte';
    import FormattingControls from './FormattingControls.svelte';
    import { getAction, canRunAction } from '../core/actions.js';
    let {
        editor,
        transaction,
        locked,
        findOpen,
        onaction,
        oninsert,
        ontools,
        onsymbols,
        imageEnabled = true,
        children,
    } = $props();
    const style = $derived.by(() => {
        transaction;
        return editor?.isActive('heading') ? 'heading' + editor.getAttributes('heading').level : 'paragraph';
    });
    // Blocks such as tables, galleries, quotes and plugin content live in the labelled Insert picker.
    const lists = ['bulletList', 'orderedList', 'taskList'];
</script>

<div class="writing-toolbar rich-writing-toolbar" role="toolbar" aria-label="Editor toolbar">
    <div class="toolbar-main-row">
        <div class="toolbar-group toolbar-history toolbar-wide" role="group" aria-label="History">
            {#each ['undo', 'redo'] as id}
                {@const action = getAction(id)}
                <button
                    type="button"
                    aria-label={action.label}
                    title={action.label}
                    disabled={locked || !editor || (transaction >= 0 && !canRunAction(editor, id))}
                    onpointerdown={(event) => event.preventDefault()}
                    onclick={() => onaction(id)}>{action.glyph}</button
                >
            {/each}
        </div>
        <span class="toolbar-rule"></span>
        <select
            class="text-style-select"
            aria-label="Text style"
            disabled={locked || !editor}
            value={style}
            onchange={(event) => onaction(event.currentTarget.value)}
        >
            {#each ['paragraph', 'heading1', 'heading2', 'heading3', 'heading4'] as id}<option
                    value={id}
                    disabled={transaction >= 0 && (!editor || !canRunAction(editor, id))}>{getAction(id).label}</option
                >{/each}
        </select>
        <span class="toolbar-rule"></span>
        <FormattingControls {editor} {transaction} {locked} {onaction} />
        <span class="toolbar-rule"></span>
        <div class="toolbar-group toolbar-wide" role="group" aria-label="Lists and alignment">
            {#each lists as id}
                {@const action = getAction(id)}
                <button
                    type="button"
                    aria-label={action.label}
                    title={action.label}
                    aria-pressed={transaction >= 0 && !!editor?.isActive(id)}
                    disabled={locked || !editor || (transaction >= 0 && !canRunAction(editor, id))}
                    onpointerdown={(event) => event.preventDefault()}
                    onclick={() => onaction(id)}>{action.glyph}</button
                >
            {/each}
            <AlignmentMenu {editor} {transaction} {locked} {onaction} />
        </div>
        <span class="toolbar-rule"></span>
        <div class="toolbar-group toolbar-insert" role="group" aria-label="Insert">
            <button
                type="button"
                class="toolbar-wide"
                aria-label="Image"
                title="Insert an image"
                disabled={locked || !editor || !imageEnabled || (transaction >= 0 && !canRunAction(editor, 'image'))}
                onpointerdown={(event) => event.preventDefault()}
                onclick={() => onaction('image')}>{getAction('image').glyph}</button
            >
            <button
                type="button"
                class="toolbar-insert-button"
                aria-label="Insert block"
                title="Insert a table, gallery, video, quote, plugin block and more"
                disabled={locked || !editor}
                onpointerdown={(event) => event.preventDefault()}
                onclick={oninsert}><span aria-hidden="true">+</span> Insert</button
            >
        </div>
        <span class="toolbar-spacer"></span>
        <div class="toolbar-group toolbar-wide" role="group" aria-label="Writing tools">
            <button
                type="button"
                aria-label="Special characters"
                title="Special characters and emoji"
                disabled={locked || !editor}
                onpointerdown={(event) => event.preventDefault()}
                onclick={onsymbols}>Ω</button
            >
            <button
                type="button"
                aria-label="Find and replace"
                title="Find and replace"
                aria-pressed={findOpen}
                disabled={locked || !editor}
                onclick={() => onaction('find')}>⌕</button
            >
            {@render children?.()}
        </div>
        <div class="toolbar-compact-actions">
            <button
                type="button"
                aria-label="More editor tools"
                title="More editor tools"
                disabled={locked || !editor}
                onpointerdown={(event) => event.preventDefault()}
                onclick={ontools}>⋯</button
            >
        </div>
    </div>
</div>
