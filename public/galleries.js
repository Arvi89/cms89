(() => {
    let lightbox;
    let active;
    let previousOverflow = '';
    function button(text, label, action) {
        const element = document.createElement('button');
        element.type = 'button';
        element.textContent = text;
        element.setAttribute('aria-label', label);
        element.addEventListener('click', action);
        return element;
    }
    function imageData(item) {
        const link = item.querySelector('a[href]'),
            img = item.querySelector('img');
        if (!link || !img) return null;
        let url;
        try {
            url = new URL(link.href, window.location.href);
        } catch {
            return null;
        }
        if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) return null;
        return {
            source: url.href,
            alt: img.alt || '',
            caption: item.querySelector('figcaption')?.textContent || '',
            link,
        };
    }
    function createLightbox() {
        const dialog = document.createElement('dialog');
        dialog.className = 'gallery-lightbox';
        dialog.setAttribute('aria-label', 'Image viewer');
        const header = document.createElement('div');
        header.className = 'gallery-lightbox-header';
        const title = document.createElement('strong');
        title.setAttribute('aria-live', 'polite');
        const close = button('Close ×', 'Close image viewer', () => dialog.close());
        const image = document.createElement('img');
        image.className = 'gallery-lightbox-image';
        image.decoding = 'async';
        const caption = document.createElement('p');
        caption.className = 'gallery-lightbox-caption';
        const controls = document.createElement('div');
        controls.className = 'gallery-controls';
        const previous = button('← Previous', 'Previous image', () => showLightbox(active.index - 1));
        const next = button('Next →', 'Next image', () => showLightbox(active.index + 1));
        header.append(title, close);
        controls.append(previous, next);
        dialog.append(header, image, caption, controls);
        dialog.addEventListener('click', (event) => {
            if (event.target === dialog) dialog.close();
        });
        dialog.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') {
                event.preventDefault();
                dialog.close();
                return;
            }
            if (event.altKey || event.ctrlKey || event.metaKey) return;
            if (event.key === 'ArrowLeft') {
                event.preventDefault();
                showLightbox(active.index - 1);
            }
            if (event.key === 'ArrowRight') {
                event.preventDefault();
                showLightbox(active.index + 1);
            }
            if (event.key === 'Home') {
                event.preventDefault();
                showLightbox(0);
            }
            if (event.key === 'End') {
                event.preventDefault();
                showLightbox(active.images.length - 1);
            }
        });
        dialog.addEventListener('close', () => {
            document.documentElement.style.overflow = previousOverflow;
            image.removeAttribute('src');
            const trigger = active?.trigger;
            active = null;
            if (trigger?.isConnected) trigger.focus();
        });
        document.body.append(dialog);
        return { dialog, title, close, image, caption, previous, next };
    }
    function showLightbox(index) {
        if (!active || !lightbox) return;
        active.index = (index + active.images.length) % active.images.length;
        const data = active.images[active.index];
        lightbox.image.src = data.source;
        lightbox.image.alt = data.alt;
        lightbox.caption.textContent = data.caption;
        lightbox.caption.hidden = !data.caption;
        lightbox.title.textContent = 'Image ' + (active.index + 1) + ' of ' + active.images.length;
        lightbox.previous.disabled = active.images.length < 2;
        lightbox.next.disabled = active.images.length < 2;
    }
    function openLightbox(images, index, trigger) {
        lightbox ||= createLightbox();
        active = { images, index, trigger };
        previousOverflow = document.documentElement.style.overflow;
        showLightbox(index);
        lightbox.dialog.showModal();
        document.documentElement.style.overflow = 'hidden';
        lightbox.close.focus();
    }
    for (const gallery of document.querySelectorAll('.content-gallery')) {
        if (gallery.dataset.galleryEnhanced) continue;
        gallery.dataset.galleryEnhanced = 'true';
        const items = Array.from(gallery.querySelectorAll('.gallery-items>.gallery-item'));
        if (!items.length) continue;
        const images = items.map(imageData);
        if (
            gallery.dataset.galleryLightbox !== 'false' &&
            typeof HTMLDialogElement !== 'undefined' &&
            typeof HTMLDialogElement.prototype.showModal === 'function' &&
            images.every(Boolean)
        ) {
            images.forEach((data, index) =>
                data.link.addEventListener('click', (event) => {
                    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
                    event.preventDefault();
                    openLightbox(images, index, data.link);
                }),
            );
        }
        if (gallery.dataset.galleryLayout !== 'slideshow' || items.length < 2) continue;
        gallery.classList.add('is-gallery-slideshow');
        gallery.setAttribute('role', 'region');
        gallery.setAttribute('aria-roledescription', 'carousel');
        gallery.setAttribute('aria-label', 'Image slideshow');
        let current = 0;
        const controls = document.createElement('div');
        controls.className = 'gallery-controls';
        const count = document.createElement('span');
        count.setAttribute('aria-live', 'polite');
        count.setAttribute('aria-atomic', 'true');
        function show(index) {
            const focusInSlide = items.some((item) => item.contains(document.activeElement));
            current = (index + items.length) % items.length;
            items.forEach((item, position) => {
                item.hidden = position !== current;
            });
            count.textContent = 'Image ' + (current + 1) + ' of ' + items.length;
            if (focusInSlide) items[current].querySelector('a')?.focus({ preventScroll: true });
        }
        const previous = button('←', 'Previous slide', () => show(current - 1));
        const next = button('→', 'Next slide', () => show(current + 1));
        controls.append(previous, count, next);
        gallery.append(controls);
        show(0);
        gallery.addEventListener('keydown', (event) => {
            if (event.altKey || event.ctrlKey || event.metaKey) return;
            if (event.key === 'ArrowLeft') {
                event.preventDefault();
                show(current - 1);
            }
            if (event.key === 'ArrowRight') {
                event.preventDefault();
                show(current + 1);
            }
        });
    }
})();
