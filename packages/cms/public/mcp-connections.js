for (const button of document.querySelectorAll('[data-mcp-copy]')) {
    button.addEventListener('click', async () => {
        const source = document.getElementById(button.dataset.mcpCopy);
        const status = button.parentElement.querySelector('[role=status]');
        const field = source instanceof HTMLInputElement;
        try {
            if (!navigator.clipboard) throw new Error('Clipboard unavailable');
            await navigator.clipboard.writeText(field ? source.value : source.textContent);
            status.textContent = 'Copied.';
        } catch {
            if (field) {
                source.select();
            } else {
                const range = document.createRange();
                range.selectNodeContents(source);
                const selection = window.getSelection();
                selection.removeAllRanges();
                selection.addRange(range);
            }
            status.textContent = 'Selected. Copy it with your usual keyboard or browser command.';
        }
    });
}
