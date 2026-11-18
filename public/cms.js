/* Progressive enhancements only: Symfony forms remain the source of truth. */
'use strict';

document.querySelectorAll('.js-only').forEach(element => { element.hidden = false; });

// One small enhancement serves every non-paginated workspace library.
document.querySelectorAll('[data-library]:not([data-server-library])').forEach(library => {
    const rows = Array.from(library.querySelectorAll('[data-library-row]'));
    const search = library.querySelector('[data-library-search]');
    const filters = Array.from(library.querySelectorAll('[data-library-filter]'));
    const count = library.querySelector('[data-result-count]');
    const empty = library.querySelector('[data-no-results]');
    const table = library.querySelector('.table-wrap');
    let status = 'all';

    const applyFilters = () => {
        const query = search?.value.trim().toLocaleLowerCase() ?? '';
        let visible = 0;
        rows.forEach(row => {
            const match = (status === 'all' || row.dataset.libraryStatus === status)
                && row.dataset.librarySearchText.toLocaleLowerCase().includes(query);
            row.hidden = !match;
            if (match) visible++;
        });
        filters.forEach(button => {
            const active = button.dataset.libraryFilter === status;
            button.classList.toggle('active', active);
            button.setAttribute('aria-pressed', String(active));
        });
        if (empty) empty.hidden = visible !== 0 || rows.length === 0;
        if (table) table.hidden = visible === 0 && rows.length > 0;
        if (count) {
            const label = rows.length === 1 ? library.dataset.librarySingular : library.dataset.libraryPlural;
            count.textContent = (query || status !== 'all' ? visible + ' of ' : '') + rows.length + ' ' + label;
        }
    };
    search?.addEventListener('input', applyFilters);
    filters.forEach(button => button.addEventListener('click', () => {
        status = button.dataset.libraryFilter;
        applyFilters();
    }));
    library.querySelector('[data-clear-filters]')?.addEventListener('click', () => {
        if (search) search.value = '';
        status = 'all';
        applyFilters();
        search?.focus();
    });
    // Restored search input values should immediately agree with the visible rows.
    applyFilters();
});

// Search across the complete library while keeping the input and keyboard focus in place.
document.querySelectorAll('[data-server-library]').forEach(library => {
    const form = library.querySelector('[data-library-query]');
    const search = form.querySelector('[data-library-search]');
    let timer;
    let active;
    async function refresh() {
        const controller = new AbortController();
        active = controller;
        const url = new URL(form.action, window.location.href);
        url.search = new URLSearchParams(new FormData(form)).toString();
        try {
            const response = await fetch(url, {
                signal: controller.signal,
                credentials: 'same-origin',
                headers: {'X-Requested-With': 'XMLHttpRequest'},
            });
            if (!response.ok || response.redirected) throw new Error('Search needs a page refresh.');
            const updated = new DOMParser().parseFromString(await response.text(), 'text/html').querySelector('[data-server-library]');
            if (!updated || controller.signal.aborted) return;
            for (const selector of ['[data-library-status-links]', '[data-library-results]']) {
                library.querySelector(selector).replaceWith(updated.querySelector(selector));
            }
            history.replaceState(history.state, '', url);
        } catch {
            if (!controller.signal.aborted) library.querySelector('[data-result-count]').textContent = 'Search could not refresh. Select Search to retry.';
        }
    }
    search.addEventListener('input', () => {
        clearTimeout(timer);
        active?.abort();
        timer = setTimeout(refresh, 250);
    });
    library.addEventListener('click', event => {
        const filter = event.target.closest('a[data-library-filter]');
        if (!filter) return;
        const destination = new URL(filter.href);
        if (search.value.trim()) destination.searchParams.set('q', search.value.trim());
        else destination.searchParams.delete('q');
        filter.href = destination.href;
    });
    form.addEventListener('submit', () => { clearTimeout(timer); active?.abort(); });
    window.addEventListener('pagehide', () => { clearTimeout(timer); active?.abort(); });
});

const editor = document.querySelector('[data-page-editor]');
if (editor) {
    const title = editor.querySelector('[name="page[title]"]');
    const slug = editor.querySelector('[name="page[slug]"]');
    const content = editor.querySelector('[name="page[content]"]');
    const wordCount = document.querySelector('[data-word-count]');
    const saveState = document.querySelector('[data-save-state]');
    const showTitle = editor.querySelector('[name="page[showTitle]"]');
    const showDate = editor.querySelector('[name="page[showDate]"]');
    const initial = () => JSON.stringify([title.value, slug.value, content.value, showTitle.checked, showDate.checked]);
    const original = initial();
    const returnedUnsaved = editor.dataset.unsaved === 'true';
    const isDirty = () => returnedUnsaved || initial() !== original;
    let submitting = false;
    // Never replace an existing or manually entered URL.
    let suggestSlug = editor.dataset.newPage === 'true' && slug.value === '';
    const update = () => {
        const words = content.value.trim().match(/\S+/gu)?.length ?? 0;
        wordCount.textContent = words + (words === 1 ? ' word' : ' words');
        const dirty = isDirty();
        saveState.textContent = dirty ? 'Unsaved changes' : 'No unsaved changes';
        saveState.dataset.dirty = String(dirty);
        document.querySelector('[data-slug-preview]').textContent = slug.value || 'your-page-title';
    };
    title.addEventListener('input', () => {
        if (suggestSlug) {
            slug.value = title.value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
                .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 160).replace(/-$/g, '');
        }
        update();
    });
    slug.addEventListener('input', () => { suggestSlug = false; update(); });
    content.addEventListener('input', update);
    showTitle.addEventListener('change', update);
    showDate.addEventListener('change', update);
    window.addEventListener('beforeunload', event => {
        if (!submitting && isDirty()) {
            event.preventDefault();
            event.returnValue = '';
        }
    });
    editor.addEventListener('submit', () => { submitting = true; });
    // Keep the leave-page warning for publish/unpublish while edits are unsaved.
    document.querySelectorAll('[data-leave-editor]').forEach(form => {
        form.addEventListener('submit', event => {
            if (isDirty()) {
                event.preventDefault();
                saveState.textContent = 'Save your changes before changing publication status.';
                editor.querySelector('button[type="submit"]').focus();
            } else {
                submitting = true;
            }
        });
    });
    const dialog = document.querySelector('[data-preview-dialog]');
    const openPreview = document.querySelector('[data-preview-open]');
    if (typeof dialog?.showModal === 'function') {
        openPreview.addEventListener('click', () => {
            // Treat every character as text. Preview never inserts user HTML.
            dialog.querySelector('[data-preview-title]').hidden = !showTitle.checked;
            dialog.querySelector('[data-preview-date]').hidden = !showDate.checked;
            dialog.querySelector('[data-preview-title]').textContent = title.value.trim() || 'Untitled page';
            dialog.querySelector('[data-preview-content]').textContent = content.value || 'Your story will appear here.';
            dialog.showModal();
        });
        document.querySelector('[data-preview-close]').addEventListener('click', () => dialog.close());
        dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
    } else {
        openPreview.hidden = true;
    }
    update();
}


// Native details work without JavaScript; Escape/outside clicks close the review panel.
document.querySelectorAll('[data-review-menu]').forEach(menu => {
    const summary = menu.querySelector('summary');
    const panel = menu.querySelector('.attention-menu-panel');
    const fitPanel = () => {
        if (!menu.open) return;
        const bounds = summary.getBoundingClientRect();
        const below = window.innerHeight - bounds.bottom - 26;
        const above = bounds.top - 26;
        const opensUp = below < 220 && above > below;
        menu.classList.toggle('attention-menu-up', opensUp);
        panel.style.maxHeight = Math.max(80, Math.min(560, opensUp ? above : below)) + 'px';
    };
    menu.addEventListener('toggle', fitPanel);
    window.addEventListener('resize', fitPanel);
    document.addEventListener('pointerdown', event => {
        if (menu.open && !menu.contains(event.target)) menu.open = false;
    });
    menu.addEventListener('keydown', event => {
        if (event.key === 'Escape' && menu.open) {
            menu.open = false;
            summary.focus();
        }
    });
});

// Keep mobile navigation compact; the full navigation remains available without JavaScript.
document.querySelectorAll('[data-sidebar-toggle]').forEach(toggle => {
    const sidebar = toggle.closest('.sidebar');
    if (!sidebar) return;
    const mobile = window.matchMedia('(max-width: 720px)');
    const setExpanded = expanded => {
        sidebar.classList.toggle('is-expanded', expanded);
        toggle.setAttribute('aria-expanded', String(expanded));
    };
    sidebar.classList.add('is-collapsible');
    toggle.hidden = false;
    setExpanded(false);
    toggle.addEventListener('click', () => setExpanded(!sidebar.classList.contains('is-expanded')));
    sidebar.addEventListener('keydown', event => {
        if (event.key === 'Escape' && mobile.matches && sidebar.classList.contains('is-expanded')) {
            event.preventDefault();
            setExpanded(false);
            toggle.focus();
        }
    });
    mobile.addEventListener('change', () => setExpanded(false));
});
