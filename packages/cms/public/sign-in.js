const visibilityButton = document.querySelector('[data-password-visibility]');
if (visibilityButton) {
    const password = document.getElementById(visibilityButton.getAttribute('aria-controls'));
    const label = visibilityButton.querySelector('span');
    visibilityButton.hidden = false;
    visibilityButton.addEventListener('click', () => {
        const reveal = password.type === 'password';
        password.type = reveal ? 'text' : 'password';
        label.textContent = reveal
            ? visibilityButton.dataset.revealLabel || 'Hide'
            : visibilityButton.dataset.maskLabel || 'Show';
    });
}
