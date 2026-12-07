/* Progressive enhancement: the server-rendered arrow buttons remain available. */
(() => {
    const assignmentForm = document.querySelector('.sidebar-assignment-form');
    const status = document.querySelector('.sidebar-publish-status');
    const title = status?.querySelector('strong');
    const help = status?.querySelector('p');
    const dot = status?.querySelector('.sidebar-state-dot');
    let savedTitle = title?.textContent,
        savedHelp = help?.textContent;
    let savedPending = dot?.classList.contains('is-pending');
    const selects = [...(assignmentForm?.querySelectorAll('select') || [])];
    const originalChoices = JSON.stringify(
        selects.map(
            (select) => [...select.options].find((option) => option.defaultSelected)?.value ?? select.options[0]?.value,
        ),
    );
    const dirty = () => assignmentForm && JSON.stringify(selects.map((select) => select.value)) !== originalChoices;
    let submitting = false;
    function publicationStatus() {
        if (title) title.textContent = dirty() ? 'Unsaved assignment changes' : savedTitle;
        if (help)
            help.textContent = dirty()
                ? 'Publish sidebars saves these choices too. Save assignments keeps them as a draft.'
                : savedHelp;
        dot?.classList.toggle('is-pending', Boolean(dirty() || savedPending));
    }
    if (assignmentForm) {
        assignmentForm.addEventListener('change', publicationStatus);
        assignmentForm.addEventListener('submit', () => {
            submitting = true;
        });
        window.addEventListener('beforeunload', (event) => {
            if (!submitting && dirty()) {
                event.preventDefault();
                event.returnValue = '';
            }
        });
        publicationStatus();
    }
    for (const list of document.querySelectorAll('[data-theme-area-list]')) {
        let dragged = null,
            pending = false,
            original = [];
        const error = list.closest('[data-theme-area]').querySelector('[data-area-error]');
        const rows = () => [...list.querySelectorAll('[data-area-block]')];
        function clear() {
            for (const row of rows()) row.classList.remove('is-dragging', 'is-drop-target');
            dragged = null;
        }
        list.addEventListener('dragstart', (event) => {
            const handle = event.target.closest('[data-area-drag]');
            if (!handle || pending) {
                event.preventDefault();
                return;
            }
            dragged = handle.closest('[data-area-block]');
            original = rows();
            dragged.classList.add('is-dragging');
            if (event.dataTransfer) {
                event.dataTransfer.effectAllowed = 'move';
                event.dataTransfer.setData('text/plain', dragged.dataset.areaBlock);
            }
            error.hidden = true;
        });
        list.addEventListener('dragover', (event) => {
            if (!dragged || pending) return;
            event.preventDefault();
            if (event.dataTransfer) event.dataTransfer.dropEffect = 'move';
            const target = event.target.closest('[data-area-block]');
            for (const row of rows()) row.classList.remove('is-drop-target');
            if (target && target !== dragged) target.classList.add('is-drop-target');
        });
        list.addEventListener('drop', async (event) => {
            if (!dragged || pending) return;
            event.preventDefault();
            const target = event.target.closest('[data-area-block]');
            if (!target || target === dragged) {
                clear();
                return;
            }
            const rect = target.getBoundingClientRect();
            list.insertBefore(dragged, event.clientY < rect.top + rect.height / 2 ? target : target.nextSibling);
            const order = rows().map((row) => row.dataset.areaBlock);
            clear();
            if (order.every((id, index) => id === original[index].dataset.areaBlock)) return;
            pending = true;
            list.setAttribute('aria-busy', 'true');
            const controller = new AbortController();
            const timer = setTimeout(() => controller.abort(), 10000);
            try {
                const response = await fetch(list.dataset.reorderUrl, {
                    method: 'POST',
                    credentials: 'same-origin',
                    signal: controller.signal,
                    headers: {
                        'Content-Type': 'application/json',
                        Accept: 'application/json',
                        'X-CSRF-Token': list.dataset.csrf,
                    },
                    body: JSON.stringify({ version: Number(list.dataset.version), order }),
                });
                const body = await response.json().catch(() => ({}));
                if (!response.ok || response.redirected)
                    throw new Error(
                        body?.message || body?.detail || 'Could not save the order. Reload the page and try again.',
                    );
                if (!assignmentForm) {
                    window.location.reload();
                } else {
                    if (!Number.isInteger(body?.version) || body.version <= Number(list.dataset.version))
                        throw new Error('The saved order could not be confirmed. Reload the page before publishing.');
                    // Keep local assignment choices intact; all actions use the new optimistic version.
                    for (const field of document.querySelectorAll('input[type=hidden][name$="[version]"]'))
                        field.value = String(body.version);
                    for (const areaList of document.querySelectorAll('[data-theme-area-list]'))
                        areaList.dataset.version = String(body.version);
                    const ordered = rows();
                    ordered.forEach((row, index) => {
                        const up = row.querySelector('button[title="Move up"]');
                        const down = row.querySelector('button[title="Move down"]');
                        if (up) up.disabled = index === 0;
                        if (down) down.disabled = index === ordered.length - 1;
                    });
                    savedTitle = 'Draft changes ready';
                    savedHelp = 'Publish the default blocks, reusable sidebars and assignments together.';
                    savedPending = true;
                    publicationStatus();
                    let notice = list.parentElement.querySelector('[data-area-saved]');
                    if (!notice) {
                        notice = document.createElement('p');
                        notice.className = 'microcopy';
                        notice.dataset.areaSaved = '';
                        notice.setAttribute('role', 'status');
                        list.after(notice);
                    }
                    notice.textContent = 'Block order saved as a draft.';
                }
            } catch (failure) {
                for (const row of original) list.append(row);
                error.textContent =
                    failure.name === 'AbortError'
                        ? 'Saving the order took too long. Reload the page before trying again.'
                        : failure.message || 'Could not save the order. Try again.';
                error.hidden = false;
            } finally {
                clearTimeout(timer);
                pending = false;
                list.removeAttribute('aria-busy');
            }
        });
        list.addEventListener('dragend', clear);
    }
})();
