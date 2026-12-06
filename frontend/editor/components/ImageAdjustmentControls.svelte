<script>
    let {
        value = $bindable({ width: null, rotation: 0, flipX: false, flipY: false, imageAlign: 'center' }),
        size = $bindable('full'),
        disabled = false,
        canRotate = false,
    } = $props();
    const instanceId = $props.id();
    const widthId = instanceId + '-image-width';
    const percent = $derived(value.width ?? ({ small: 45, medium: 70, full: 100 }[size] || 100));
    function widthChanged(event) {
        const width = event.currentTarget.valueAsNumber;
        if (Number.isFinite(width) && width >= 10 && width <= 100) value = { ...value, width: Math.round(width) };
    }
    function widthCommitted(event) {
        const width = event.currentTarget.valueAsNumber;
        if (Number.isFinite(width)) value = { ...value, width: Math.max(10, Math.min(100, Math.round(width))) };
        event.currentTarget.value = String(value.width ?? percent);
    }
    function rotate(direction) {
        if (!disabled && canRotate) value = { ...value, rotation: (value.rotation + direction + 360) % 360 };
    }
    function reset() {
        value = { width: null, rotation: 0, flipX: false, flipY: false, imageAlign: 'center' };
        size = 'full';
    }
</script>

<fieldset class="image-adjustments" {disabled}>
    <legend>Image adjustments</legend>
    <label class="image-width-heading" for={widthId}>Width <span>{percent}%</span></label>
    <div class="image-width-controls">
        <input
            id={widthId}
            type="range"
            min="10"
            max="100"
            step="1"
            value={percent}
            oninput={widthChanged}
            aria-label="Image width"
        />
        <div class="image-width-number"
            ><input
                type="number"
                min="10"
                max="100"
                step="1"
                value={percent}
                oninput={widthChanged}
                onchange={widthCommitted}
                aria-label="Image width percent"
            /><span aria-hidden="true">%</span></div
        >
    </div>
    <span class="image-adjustment-label">Orientation <small>{value.rotation}°</small></span>
    <div class="image-orientation-controls">
        <button
            type="button"
            disabled={disabled || !canRotate}
            title="Rotate 90° counterclockwise"
            aria-label="Rotate image left"
            onclick={() => rotate(-90)}><span aria-hidden="true">↶</span> Rotate left</button
        >
        <button
            type="button"
            disabled={disabled || !canRotate}
            title="Rotate 90° clockwise"
            aria-label="Rotate image right"
            onclick={() => rotate(90)}><span aria-hidden="true">↷</span> Rotate right</button
        >
        <button
            type="button"
            aria-pressed={value.flipX}
            aria-label="Flip image horizontally"
            onclick={() => {
                value = { ...value, flipX: !value.flipX };
            }}><span aria-hidden="true">↔</span> Flip horizontal</button
        >
        <button
            type="button"
            aria-pressed={value.flipY}
            aria-label="Flip image vertically"
            onclick={() => {
                value = { ...value, flipY: !value.flipY };
            }}><span aria-hidden="true">↕</span> Flip vertical</button
        >
    </div>
    {#if !canRotate}<p class="image-adjustment-hint">Rotation is available when the image finishes loading.</p>{/if}
    <span class="image-adjustment-label">Position</span>
    <div class="image-position-controls" role="group" aria-label="Image position">
        {#each ['left', 'center', 'right'] as align}
            <button
                type="button"
                aria-label={'Align image ' + align}
                aria-pressed={value.imageAlign === align}
                onclick={() => {
                    value = { ...value, imageAlign: align };
                }}>{align[0].toUpperCase() + align.slice(1)}</button
            >
        {/each}
    </div>
    <button type="button" class="image-reset-adjustments" onclick={reset}>Reset adjustments</button>
</fieldset>

<style>
    .image-adjustments {
        min-width: 0;
        padding: 14px 0 0;
        margin: 17px 0 0;
        border: 0;
        border-top: 1px solid #e3eadb;
    }
    .image-adjustments legend {
        float: left;
        width: 100%;
        padding: 0;
        margin: 0 0 11px;
        color: #6d835e;
        font:
            600 0.71rem/1.5 'Segoe UI',
            system-ui,
            -apple-system,
            sans-serif;
    }
    .image-adjustments .image-width-heading {
        clear: both;
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin: 0;
        font:
            0.67rem/1.5 'Segoe UI',
            system-ui,
            -apple-system,
            sans-serif;
        color: #7c8e6d;
    }
    .image-width-heading span {
        font-size: 0.63rem;
        color: #8c9b7e;
    }
    .image-width-controls {
        display: flex;
        gap: 10px;
        align-items: center;
        margin-top: 6px;
    }
    .image-width-controls input[type='range'] {
        width: 100%;
        min-width: 0;
        min-height: 24px;
        height: 24px;
        margin: 0;
        padding: 0;
        accent-color: #648352;
    }
    .image-width-number {
        flex: 0 0 64px;
        position: relative;
    }
    .image-width-controls input[type='number'] {
        width: 100%;
        height: 30px;
        min-height: 30px;
        margin: 0;
        padding: 4px 16px 4px 5px;
        border: 1px solid #dce5d3;
        border-radius: 4px;
        font-size: 0.68rem;
        appearance: textfield;
    }
    .image-width-number span {
        position: absolute;
        right: 6px;
        top: 8px;
        color: #9ba78e;
        font-size: 0.61rem;
        pointer-events: none;
    }
    .image-adjustment-label {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin: 15px 0 7px;
        font:
            0.67rem/1.5 'Segoe UI',
            system-ui,
            -apple-system,
            sans-serif;
        color: #7c8e6d;
    }
    .image-adjustment-label small {
        color: #9baa8d;
        font-size: 0.62rem;
    }
    .image-orientation-controls {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 5px;
    }
    .image-orientation-controls button,
    .image-position-controls button {
        min-height: 31px;
        border: 1px solid #dce5d3;
        border-radius: 4px;
        background: white;
        color: #6b825b;
        padding: 5px 4px;
        font:
            0.61rem/1.4 'Segoe UI',
            system-ui,
            -apple-system,
            sans-serif;
    }
    .image-orientation-controls button span {
        font-size: 0.85rem;
        display: inline-block;
        margin-right: 3px;
    }
    .image-orientation-controls button:hover:not(:disabled),
    .image-position-controls button:hover:not(:disabled) {
        border-color: #9eb48c;
    }
    .image-orientation-controls button[aria-pressed='true'],
    .image-position-controls button[aria-pressed='true'] {
        border-color: #8ca779;
        background: #edf4e6;
        color: #426139;
    }
    .image-orientation-controls button:disabled {
        opacity: 0.45;
        cursor: default;
    }
    .image-adjustment-hint {
        margin: 7px 0 0;
        font:
            0.6rem/1.5 'Segoe UI',
            system-ui,
            -apple-system,
            sans-serif;
        color: #9aa98b;
    }
    .image-position-controls {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 5px;
    }
    .image-reset-adjustments {
        margin: 12px 0 0;
        background: transparent;
        border: 0;
        color: #6d875c;
        padding: 4px 0;
        font:
            0.63rem/1.5 'Segoe UI',
            system-ui,
            -apple-system,
            sans-serif;
        text-decoration: underline;
        text-underline-offset: 3px;
    }
    .image-reset-adjustments:disabled {
        opacity: 0.45;
    }
</style>
