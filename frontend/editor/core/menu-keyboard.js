export function navigateMenu(event, container, columns = 1) {
    const items = [...container.querySelectorAll('button:not(:disabled)')];
    const index = items.indexOf(document.activeElement);
    const delta = { ArrowDown: columns, ArrowUp: -columns, ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (delta !== undefined) {
        event.preventDefault();
        items[(index + delta + items.length) % items.length]?.focus();
    } else if (event.key === 'Home' || event.key === 'End') {
        event.preventDefault();
        items[event.key === 'Home' ? 0 : items.length - 1]?.focus();
    }
}
