export function enhanceSeriesOrder(list) {
    const field = document.getElementById(list.dataset.orderField);
    const announcement = list.parentElement.querySelector('[data-order-announcement]');
    let dragged = null;
    const rows = () => [...list.children].filter((x) => x.matches('[data-post-id]'));
    const sync = () => {
        const items = rows();
        field.value = items.map((x) => x.dataset.postId).join(',');
        for (const [i, row] of items.entries()) {
            row.querySelector('[data-direction="-1"]').disabled = i === 0;
            row.querySelector('[data-direction="1"]').disabled = i === items.length - 1;
        }
    };
    const announce = (row) => {
        if (announcement)
            announcement.textContent =
                'Moved ' + row.querySelector('strong').textContent + ' to position ' + (rows().indexOf(row) + 1) + '.';
    };
    list.addEventListener('click', (event) => {
        const button = event.target.closest('[data-direction]');
        if (!button) return;
        const row = button.closest('[data-post-id]'),
            offset = Number(button.dataset.direction),
            items = rows(),
            target = items[items.indexOf(row) + offset];
        if (!target) return;
        offset < 0 ? list.insertBefore(row, target) : list.insertBefore(target, row);
        sync();
        announce(row);
        button.focus();
    });
    list.addEventListener('dragstart', (event) => {
        const handle = event.target.closest('.series-grip');
        if (!handle) return;
        dragged = handle.closest('[data-post-id]');
        event.dataTransfer.effectAllowed = 'move';
        event.dataTransfer.setData('text/plain', dragged.dataset.postId);
    });
    list.addEventListener('dragover', (event) => {
        if (dragged) event.preventDefault();
    });
    list.addEventListener('drop', (event) => {
        event.preventDefault();
        const target = event.target.closest('[data-post-id]');
        if (dragged && target && dragged !== target) {
            const box = target.getBoundingClientRect();
            list.insertBefore(dragged, event.clientY > box.top + box.height / 2 ? target.nextSibling : target);
            sync();
            announce(dragged);
        }
        dragged = null;
    });
    list.addEventListener('dragend', () => {
        dragged = null;
    });
    sync();
}
if (typeof document !== 'undefined')
    for (const list of document.querySelectorAll('[data-series-order]')) enhanceSeriesOrder(list);
