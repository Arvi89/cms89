for (const button of document.querySelectorAll('[data-mcp-copy]')) {
    button.addEventListener('click', async () => {
        const code = document.getElementById(button.dataset.mcpCopy);
        const status = button.parentElement.querySelector('[role=status]');
        try {
            if (!navigator.clipboard) throw new Error('Clipboard unavailable');
            await navigator.clipboard.writeText(code.textContent);
            status.textContent = 'Copied.';
        } catch {
            const range = document.createRange();
            range.selectNodeContents(code);
            const selection = window.getSelection();
            selection.removeAllRanges();
            selection.addRange(range);
            status.textContent = 'Selected. Copy it with your usual keyboard or browser command.';
        }
    });
}
