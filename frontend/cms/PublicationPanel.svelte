<script>
    import { onMount, untrack } from 'svelte';
    let { load, submit, prepare, timezone='UTC', version=0, disabled=false, draftBlocked=false, refresh=0, onbusy=()=>{}, onstate=()=>{} }=$props();
    const id=$props.id();
    let state=$state.raw({schedule:null,preview:null});
    let at=$state('');
    let days=$state(7);
    let busy=$state(false);
    let message=$state('');
    let error=$state('');
    let latestRead = 0;
    function local(value) {
        if(!value)return '';
        const parts=new Intl.DateTimeFormat('en-CA',{timeZone:timezone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date(value));
        const values=Object.fromEntries(parts.map(part=>[part.type,part.value]));
        return values.year+'-'+values.month+'-'+values.day+'T'+values.hour+':'+values.minute;
    }
    function display(value) { return new Intl.DateTimeFormat(undefined,{timeZone:timezone,dateStyle:'medium',timeStyle:'short'}).format(new Date(value)); }
    function accept(value) {state=value;at=local(value.schedule?.at);onstate(value);}
    onMount(() => { onstate(state); });
    $effect(() => {
        refresh;
        const read = ++latestRead;
        untrack(load).then(value => {
            if (read === latestRead) accept(value);
        }).catch(reason => {
            if (read === latestRead) error = reason.message;
        });
        return () => { ++latestRead; };
    });
    async function act(action) {
        const capturesDraft = action === 'schedule' || action === 'share';
        if (busy || disabled || (capturesDraft && draftBlocked)) return;
        busy=true;error='';message='';onbusy(true);
        try {
            const payload = capturesDraft
                ? {action, version: await prepare(), at, days: Number(days)}
                : {action, version};
            const updated = await submit(payload);
            ++latestRead;
            accept(updated);
            message={schedule:'This saved version is scheduled.',cancel:'Schedule cancelled. Your draft is kept.',share:'Preview link is ready. Anyone with this link can read this saved version.',revoke:'The preview link has been revoked.'}[action];
        } catch(e){error=e.message;}
        finally{busy=false;onbusy(false);}
    }
</script>
<section class="settings-section publication-panel" aria-label="Publication" tabindex="-1">
    <details>
    <summary><span>Publication</span>{#if state.schedule}<small>{state.schedule.status === 'scheduled' ? 'Scheduled' : 'Needs attention'}</small>{:else if state.preview}<small>Preview link active</small>{/if}</summary>
    {#if error}<p class="form-alert" role="alert">{error}</p>{/if}
    {#if message}<p class="settings-note" role="status">{message}</p>{/if}
    {#if state.schedule}
        <p class="publication-summary"><strong>{state.schedule.status === 'scheduled' ? 'Scheduled' : state.schedule.status === 'paused' ? 'Paused after restore' : 'Needs attention'}</strong><br>{display(state.schedule.at)} · {timezone}</p>
        {#if state.schedule.error}<p class="danger-text">{state.schedule.error}</p>{/if}
        {#if version !== state.schedule.version}<p class="settings-note">The scheduled version is kept separately. Update the schedule to include your latest saved edits.</p>{/if}
    {/if}
    <label for={id+'-at'}>Publish date and time</label>
    <input id={id+'-at'} type="datetime-local" bind:value={at} disabled={disabled||busy||draftBlocked}>
    <p class="microcopy">Times use {timezone}. Change it in Site settings.</p>
    <div class="publication-actions">
        <button type="button" class="button button-secondary button-small" disabled={disabled||busy||draftBlocked||!at} onclick={()=>act('schedule')}>{state.schedule ? 'Update schedule' : 'Schedule publication'}</button>
        {#if state.schedule}<button type="button" class="text-link" disabled={disabled||busy} onclick={()=>act('cancel')}>Cancel schedule</button>{/if}
    </div>
    <div class="publication-sharing">
        <h3>Share a draft preview</h3>
        <p class="microcopy">A read-only snapshot. Updating the link replaces it and revokes the previous link. Forms are disabled.</p>
        <label for={id+'-days'}>Link expires after</label>
        <select id={id+'-days'} bind:value={days} disabled={disabled||busy||draftBlocked}><option value={1}>1 day</option><option value={7}>7 days</option><option value={30}>30 days</option></select>
        <div class="publication-actions"><button type="button" class="button button-secondary button-small" disabled={disabled||busy||draftBlocked} onclick={()=>act('share')}>{state.preview ? 'Update preview link' : 'Create preview link'}</button>{#if state.preview}<button type="button" class="text-link" disabled={disabled||busy} onclick={()=>act('revoke')}>Revoke link</button>{/if}</div>
        {#if state.preview}
            <label for={id+'-link'}>Preview link</label><input id={id+'-link'} type="url" readonly value={state.preview.url} onclick={event=>event.currentTarget.select()}>
            <p class="microcopy">Select and copy the link. Expires {display(state.preview.expiresAt)}.</p>
            <a class="text-link" href={state.preview.url} target="_blank" rel="noopener noreferrer">Open shared preview ↗</a>
        {/if}
    </div>
    </details>
</section>
<style>
    .publication-panel summary{display:flex;align-items:center;gap:10px;cursor:pointer;font-size:.82rem;font-weight:650;list-style:revert}
    .publication-panel summary::before{content:"›";font-size:1.1rem;transition:transform .12s}
    .publication-panel details[open]>summary::before{transform:rotate(90deg)}
    .publication-panel summary small{font-size:.7rem;color:var(--muted);font-weight:400}
    .publication-panel details[open]>summary{margin-bottom:16px}
    .publication-panel h3{font-size:.92rem;margin:0 0 10px}
    .publication-panel label{font-size:.8rem;margin-bottom:7px}
    .publication-panel input,.publication-panel select{max-width:100%;font:inherit}
    .publication-actions{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:12px 0}
    .publication-sharing{margin-top:20px;padding-top:18px;border-top:1px solid var(--line)}
    .publication-summary{line-height:1.6;margin:0 0 14px}
</style>
