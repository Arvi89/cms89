<script>
    let { url = $bindable(''), name = $bindable(''), busy = false, onsave } = $props();
    const id = $props.id();
    let field;
    export function focus() {
        field?.focus();
    }
</script>

<div class="media-upload-panel media-video-link">
    <div class="media-upload-heading"
        ><span aria-hidden="true">▷</span><h3>Add a video link</h3><p
            >Paste a YouTube or Vimeo link. Save it once, then reuse the video across your site.</p
        ></div
    >
    <label for={id + '-url'}>Video link</label>
    <input
        bind:this={field}
        id={id + '-url'}
        type="url"
        bind:value={url}
        disabled={busy}
        placeholder="https://www.youtube.com/watch?v=…"
        onkeydown={(event) => {
            if (event.key === 'Enter') {
                event.preventDefault();
                if (url.trim() && !busy) onsave();
            }
        }}
    />
    <p class="microcopy">Use the video's page or share link. No embed code or file upload needed.</p>
    <label for={id + '-name'}>Library name <span class="muted">(optional)</span></label>
    <input
        id={id + '-name'}
        type="text"
        maxlength="200"
        bind:value={name}
        disabled={busy}
        placeholder="A memorable name for this video"
        onkeydown={(event) => {
            if (event.key === 'Enter') {
                event.preventDefault();
                if (url.trim() && !busy) onsave();
            }
        }}
    />
    <button type="button" class="button media-upload-button" disabled={busy || !url.trim()} onclick={onsave}
        >{busy ? 'Saving video…' : 'Save video to library'}</button
    >
</div>
