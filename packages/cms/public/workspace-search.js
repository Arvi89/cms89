/* Workspace search uses ordinary links so the editor's leave-page guard still applies. */
'use strict';

const workspaceSearch = document.querySelector('[data-workspace-search]');
const workspaceSearchTrigger = document.querySelector('[data-workspace-search-open]');

if (workspaceSearchTrigger && typeof workspaceSearch?.showModal === 'function') {
    const input = workspaceSearch.querySelector('[data-workspace-search-query]');
    const content = workspaceSearch.querySelector('[data-workspace-search-content]');
    const items = workspaceSearch.querySelector('[data-workspace-search-items]');
    const actions = workspaceSearch.querySelector('[data-workspace-search-actions]');
    const commands = [...actions.querySelectorAll('[data-workspace-search-action]')];
    const status = workspaceSearch.querySelector('[data-workspace-search-status]');
    const shortcut = workspaceSearchTrigger.querySelector('[data-workspace-search-shortcut]');
    let previousFocus;
    let timer;
    let request;
    let loading = false;

    if (/mac/i.test(window.navigator.userAgentData?.platform ?? window.navigator.platform))
        shortcut.textContent = '⌘ K';
    workspaceSearchTrigger.hidden = false;

    function announce(message, quiet = false) {
        status.textContent = message;
        status.classList.toggle('sr-only', quiet);
    }

    function stopSearch() {
        window.clearTimeout(timer);
        request?.abort();
        loading = false;
    }

    function addItem(item) {
        const destination = new window.URL(item.url, window.location.href);
        if (destination.origin !== window.location.origin) return;

        const row = document.createElement('li');
        const link = document.createElement('a');
        link.className = 'workspace-search-result workspace-search-match';
        link.href = destination.href;
        const label = document.createElement('span');
        label.textContent = item.label;
        link.append(label);
        if (item.detail) {
            const detail = document.createElement('small');
            detail.textContent = item.detail;
            link.append(detail);
        }
        row.append(link);
        items.append(row);
    }

    async function load(query, hasActions, controller) {
        try {
            const url = new window.URL(workspaceSearch.dataset.url, window.location.href);
            url.searchParams.set('q', query);
            const response = await window.fetch(url, {
                signal: controller.signal,
                credentials: 'same-origin',
                headers: { Accept: 'application/json' },
            });
            if (response.redirected || !response.ok) throw new Error('Search response failed');
            const data = await response.json();
            if (controller.signal.aborted || !workspaceSearch.open) return;
            if (!Array.isArray(data.items) || !Array.isArray(data.more)) throw new Error('Invalid search response');
            for (const item of [...data.items, ...data.more]) addItem(item);
            content.hidden = items.childElementCount === 0;
            if (!content.hidden) {
                announce(data.items.length + (data.items.length === 1 ? ' match' : ' matches'), true);
            } else {
                announce(hasActions ? 'Matching shortcuts below.' : 'No matches. Try a name, title or task.');
            }
        } catch {
            if (!controller.signal.aborted && workspaceSearch.open) {
                items.replaceChildren();
                content.hidden = true;
                announce('Search is unavailable. Shortcuts are still available.');
            }
        } finally {
            if (request === controller) loading = false;
        }
    }

    function update() {
        stopSearch();
        content.hidden = true;
        items.replaceChildren();
        const query = input.value.trim();
        const terms = query.toLocaleLowerCase().split(/\s+/);
        commands.forEach((row, index) => {
            row.hidden = query ? !terms.every((term) => row.dataset.workspaceSearchAction.includes(term)) : index >= 7;
        });
        actions.hidden = commands.every((row) => row.hidden);
        if (!query) {
            announce('');
            return;
        }

        announce('Searching workspace…');
        loading = true;
        const controller = new window.AbortController();
        request = controller;
        timer = window.setTimeout(() => load(query, !actions.hidden, controller), 200);
    }

    function openSearch() {
        if (!workspaceSearch.open) {
            previousFocus = document.activeElement;
            input.value = '';
            update();
            workspaceSearch.showModal();
        }
        input.focus();
    }

    workspaceSearchTrigger.addEventListener('click', openSearch);
    workspaceSearch.addEventListener('click', (event) => {
        if (
            event.defaultPrevented ||
            event.button !== 0 ||
            event.altKey ||
            event.ctrlKey ||
            event.metaKey ||
            event.shiftKey
        )
            return;
        const link = event.target.closest?.('a[href]');
        if (!link || link.target || link.hasAttribute('download')) return;
        const destination = new window.URL(link.href);
        const current = window.location;
        if (
            !destination.hash ||
            destination.origin !== current.origin ||
            destination.pathname !== current.pathname ||
            destination.search !== current.search
        )
            return;
        previousFocus = document.getElementById(destination.hash.slice(1)) ?? previousFocus;
        workspaceSearch.close();
    });
    workspaceSearch.addEventListener('close', () => {
        stopSearch();
        if (previousFocus && previousFocus !== document.body && previousFocus.isConnected) {
            previousFocus.focus();
            if (document.activeElement === previousFocus) return;
        }
        workspaceSearchTrigger.focus();
    });
    input.addEventListener('input', update);
    workspaceSearch.addEventListener('keydown', (event) => {
        if (
            event.defaultPrevented ||
            event.isComposing ||
            event.keyCode === 229 ||
            event.altKey ||
            event.ctrlKey ||
            event.metaKey ||
            event.shiftKey
        )
            return;
        if (event.key === 'Escape' && workspaceSearch.open) {
            event.preventDefault();
            workspaceSearch.close();
            return;
        }
        const links = [...workspaceSearch.querySelectorAll('.workspace-search-result')].filter(
            (link) => !link.closest('[hidden]'),
        );
        if (event.key === 'Enter' && event.target === input) {
            event.preventDefault();
            if (!loading) links[0]?.click();
        }
        if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
        const current = links.indexOf(document.activeElement);
        if (event.target !== input && current < 0) return;

        event.preventDefault();
        const next = event.key === 'ArrowDown' ? current + 1 : current < 0 ? links.length - 1 : current - 1;
        (links[next] ?? input).focus();
    });
    document.addEventListener('keydown', (event) => {
        if (
            event.defaultPrevented ||
            event.isComposing ||
            event.keyCode === 229 ||
            event.repeat ||
            event.altKey ||
            event.shiftKey ||
            (!event.ctrlKey && !event.metaKey) ||
            event.key.toLowerCase() !== 'k'
        )
            return;
        if (!workspaceSearch.open && document.querySelector('dialog[open]')) return;

        event.preventDefault();
        openSearch();
    });
}
