<script>
    import FormattingControls from './FormattingControls.svelte';
    import { getAction, canRunAction, customBlockActions, actionReason } from '../core/actions.js';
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
        mediaEnabled = false,
        patternsEnabled = false,
        children,
    } = $props();
    const style = $derived.by(() => {
        transaction;
        return editor?.isActive('heading') ? 'heading' + editor.getAttributes('heading').level : 'paragraph';
    });
    const structure = ['bulletList', 'orderedList', 'taskList', 'blockquote', 'callout', 'codeBlock', 'horizontalRule'];
    const custom = $derived((transaction, customBlockActions(editor)));
    const alignment = ['left', 'center', 'right', 'justify'];
</script>

<div class="writing-toolbar rich-writing-toolbar" role="toolbar" aria-label="Editor toolbar">
    <div class="toolbar-main-row">
        <div class="toolbar-group toolbar-history" role="group" aria-label="History">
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
        <div class="toolbar-compact-actions">
            <button
                type="button"
                aria-label="Insert block"
                title="Insert block"
                disabled={locked || !editor}
                onpointerdown={(event) => event.preventDefault()}
                onclick={oninsert}>+</button
            >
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
    <div class="toolbar-main-row toolbar-structure-row">
        <div class="toolbar-group" role="group" aria-label="Lists and blocks">
            {#each structure as id}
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
        </div>
        <span class="toolbar-rule"></span>
        <div class="toolbar-group" role="group" aria-label="Text alignment">
            {#each alignment as value}
                {@const action = getAction('align:' + value)}
                <button
                    type="button"
                    aria-label={action.label}
                    title={action.label}
                    aria-pressed={transaction >= 0 &&
                        !!editor?.isActive({ textAlign: value === 'left' ? null : value })}
                    disabled={locked || !editor || (transaction >= 0 && !canRunAction(editor, action.id))}
                    onpointerdown={(event) => event.preventDefault()}
                    onclick={() => onaction(action.id)}
                    ><span class="alignment-icon align-{value}" aria-hidden="true"><i></i><i></i><i></i><i></i></span
                    ></button
                >
            {/each}
        </div>
        <span class="toolbar-rule"></span>
        <div class="toolbar-group" role="group" aria-label="Insert">
            {#each ['table', 'image', ...(mediaEnabled ? ['gallery', 'file', 'video'] : [])] as id}
                {@const action = getAction(id)}
                <button
                    type="button"
                    aria-label={action.label}
                    title={action.label}
                    disabled={locked ||
                        !editor ||
                        (id === 'image' && !imageEnabled) ||
                        (transaction >= 0 && !canRunAction(editor, id))}
                    onpointerdown={(event) => event.preventDefault()}
                    onclick={() => onaction(id)}>{action.glyph}</button
                >
            {/each}
            {#if patternsEnabled}<button
                    type="button"
                    aria-label="Patterns"
                    title="Insert reusable blocks"
                    disabled={locked || !editor}
                    onpointerdown={(event) => event.preventDefault()}
                    onclick={() => onaction('patterns')}>▣</button
                >{/if}
            {#each custom as action}
                <button
                    type="button"
                    aria-label={action.label}
                    title={editor && !canRunAction(editor, action.id) ? actionReason(editor, action.id) : action.label}
                    disabled={locked || !editor || (transaction >= 0 && !canRunAction(editor, action.id))}
                    onpointerdown={(event) => event.preventDefault()}
                    onclick={() => onaction(action.id)}>{action.glyph}</button
                >
            {/each}
            <button
                type="button"
                aria-label="Special characters"
                title="Special characters and emoji"
                disabled={locked || !editor}
                onpointerdown={(event) => event.preventDefault()}
                onclick={onsymbols}>Ω</button
            >
        </div>
        <span class="toolbar-spacer"></span>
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
</div>
