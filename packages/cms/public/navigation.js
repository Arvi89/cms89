// Native disclosures remain usable without this small dismissal enhancement.
const instances = new WeakMap();

export function enhanceNavigation(nav) {
    if (instances.has(nav)) return instances.get(nav);
    const document = nav.ownerDocument;
    const selector = 'details.site-menu-disclosure';
    const window = document.defaultView;
    const menuToggle =
        nav.hasAttribute('data-collapsible-navigation') && nav.id
            ? [...document.querySelectorAll('button[data-navigation-toggle]')].find(
                  (button) => button.getAttribute('aria-controls') === nav.id,
              )
            : null;
    const menuOpen = () => menuToggle?.getAttribute('aria-expanded') === 'true';
    const setMenuOpen = (open) => {
        if (!menuToggle) return;
        nav.dataset.navigationOpen = String(open);
        menuToggle.setAttribute('aria-expanded', String(open));
    };
    let disposed = false;
    const branches = () => [...nav.querySelectorAll(selector)];
    const closeChildren = (branch) => {
        for (const child of branch.querySelectorAll(selector)) child.open = false;
    };
    const close = (branch) => {
        closeChildren(branch);
        branch.open = false;
    };
    const closeAll = () => {
        for (const branch of branches()) branch.open = false;
    };
    const dismiss = () => {
        closeAll();
        setMenuOpen(false);
    };
    const withinNavigation = (target) => nav.contains(target) || menuToggle?.contains(target);
    const menuClick = () => {
        if (menuOpen()) dismiss();
        else setMenuOpen(true);
    };
    if (menuToggle) {
        nav.dataset.navigationEnhanced = 'true';
        setMenuOpen(false);
        menuToggle.hidden = false;
    }
    const summary = (branch) => [...branch.children].find((child) => child.tagName === 'SUMMARY');

    const position = (branch) => {
        if (branch.closest('.site-submenu')) return;
        branch.classList.remove('align-end');
        const panel = [...branch.children].find((child) => child.matches('.site-submenu'));
        if (
            panel &&
            window.getComputedStyle(panel).position !== 'static' &&
            panel.getBoundingClientRect().right > window.innerWidth - 16
        )
            branch.classList.add('align-end');
    };
    const resize = () => {
        for (const branch of branches()) if (branch.open) position(branch);
    };
    const toggle = (event) => {
        const branch = event.target;
        if (!branch.matches?.(selector)) return;
        if (!branch.open) {
            closeChildren(branch);
            return;
        }
        position(branch);
        const item = branch.parentElement;
        const list = item?.parentElement;
        if (!list) return;
        for (const sibling of list.children) {
            if (sibling === item) continue;
            const disclosure = [...sibling.children].find((child) => child.matches(selector));
            if (disclosure) close(disclosure);
        }
    };
    const outside = (event) => {
        if (!withinNavigation(event.target)) dismiss();
    };
    const keyboard = (event) => {
        if (event.key !== 'Escape' || event.isComposing || event.keyCode === 229) return;
        const branch =
            event.target.closest?.(selector + '[open]') ||
            branches()
                .filter((item) => item.open)
                .at(-1);
        if (branch && nav.contains(branch)) {
            event.preventDefault();
            event.stopPropagation();
            close(branch);
            summary(branch)?.focus();
        } else if (menuOpen()) {
            event.preventDefault();
            event.stopPropagation();
            dismiss();
            menuToggle.focus();
        }
    };
    const leave = (event) => {
        if (event.relatedTarget) {
            if (!withinNavigation(event.relatedTarget)) dismiss();
        } else {
            queueMicrotask(() => {
                if (!disposed && !withinNavigation(document.activeElement)) dismiss();
            });
        }
    };
    const destination = (event) => {
        const link = event.target.closest?.('a[href]');
        if (link && nav.contains(link)) dismiss();
    };

    nav.addEventListener('toggle', toggle, true);
    nav.addEventListener('keydown', keyboard);
    nav.addEventListener('focusout', leave);
    nav.addEventListener('click', destination);
    menuToggle?.addEventListener('click', menuClick);
    menuToggle?.addEventListener('keydown', keyboard);
    menuToggle?.addEventListener('focusout', leave);
    document.addEventListener('pointerdown', outside, true);
    window.addEventListener('resize', resize);
    const destroy = () => {
        if (disposed) return;
        disposed = true;
        nav.removeEventListener('toggle', toggle, true);
        nav.removeEventListener('keydown', keyboard);
        nav.removeEventListener('focusout', leave);
        nav.removeEventListener('click', destination);
        menuToggle?.removeEventListener('click', menuClick);
        menuToggle?.removeEventListener('keydown', keyboard);
        menuToggle?.removeEventListener('focusout', leave);
        if (menuToggle) {
            menuToggle.hidden = true;
            menuToggle.setAttribute('aria-expanded', 'false');
            delete nav.dataset.navigationEnhanced;
            delete nav.dataset.navigationOpen;
        }
        document.removeEventListener('pointerdown', outside, true);
        window.removeEventListener('resize', resize);
        instances.delete(nav);
    };
    instances.set(nav, destroy);
    return destroy;
}

if (typeof document !== 'undefined') {
    document.querySelectorAll('[data-site-navigation]').forEach(enhanceNavigation);
}
