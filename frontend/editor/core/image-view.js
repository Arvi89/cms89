import {
    imageAdjustment,
    imagePresentation,
    imageResizeWidth,
    normalizeImageAdjustments,
    validImageDimensions,
} from './image-adjustments.js';

function attributes(element, values, previous = {}) {
    for (const key of Object.keys(previous)) if (!(key in values)) element.removeAttribute(key);
    for (const [key, value] of Object.entries(values)) {
        if (value === null || value === undefined) element.removeAttribute(key);
        else if (element.getAttribute(key) !== String(value)) element.setAttribute(key, String(value));
    }
    return values;
}

export class ImageView {
    constructor({ node, editor, view, getPos, isImageSource }) {
        Object.assign(this, { node, editor, view, getPos, isImageSource });
        this.dom = document.createElement('figure');
        this.dom.contentEditable = 'false';
        this.frame = document.createElement('div');
        this.image = document.createElement('img');
        this.caption = document.createElement('figcaption');
        this.frame.append(this.image);
        this.dom.append(this.frame, this.caption);
        this.toolbar = document.createElement('div');
        this.toolbar.className = 'image-tools image-ui';
        this.toolbar.setAttribute('role', 'toolbar');
        this.toolbar.setAttribute('aria-label', 'Image adjustments');
        this.dom.append(this.toolbar);
        this.buttons = [];
        for (const [action, label, glyph] of [
            ['rotateLeft', 'Rotate image left', '↶'],
            ['rotateRight', 'Rotate image right', '↷'],
            ['flipX', 'Flip image horizontally', '⇆'],
            ['flipY', 'Flip image vertically', '⇅'],
            ['reset', 'Reset image adjustments', '⟲'],
        ]) {
            const button = document.createElement('button');
            button.type = 'button';
            button.textContent = glyph;
            button.title = label;
            button.setAttribute('aria-label', label);
            button.addEventListener('pointerdown', (event) => event.preventDefault());
            button.addEventListener('click', () => this.adjust(action));
            this.toolbar.append(button);
            this.buttons.push({ button, action });
        }
        this.alignmentButtons = [];
        const alignment = document.createElement('div');
        alignment.className = 'image-alignment-tools';
        alignment.setAttribute('role', 'group');
        alignment.setAttribute('aria-label', 'Image alignment');
        for (const align of ['left', 'center', 'right']) {
            const button = document.createElement('button');
            button.type = 'button';
            button.title = 'Align image ' + align;
            button.setAttribute('aria-label', button.title);
            const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
            for (const [name, value] of Object.entries({
                viewBox: '0 0 24 24',
                width: '18',
                height: '18',
                fill: 'none',
                stroke: 'currentColor',
                'stroke-width': '1.7',
                'aria-hidden': 'true',
            }))
                svg.setAttribute(name, value);
            const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            const x = align === 'left' ? 3 : align === 'center' ? 7 : 11;
            path.setAttribute('d', 'M3 4h18 M' + x + ' 8h10v8H' + x + 'z M3 20h18');
            svg.append(path);
            button.append(svg);
            button.addEventListener('pointerdown', (event) => event.preventDefault());
            button.addEventListener('click', () => this.adjust('align', { imageAlign: align }));
            alignment.append(button);
            this.alignmentButtons.push({ button, align });
        }
        this.toolbar.append(alignment);
        this.captionButton = document.createElement('button');
        this.captionButton.type = 'button';
        this.captionButton.className = 'image-caption-toggle';
        this.captionButton.addEventListener('pointerdown', (event) => event.preventDefault());
        this.captionButton.addEventListener('click', () => this.editCaption());
        this.toolbar.append(this.captionButton);
        this.captionEditor = document.createElement('div');
        this.captionEditor.className = 'image-caption-editor image-ui';
        this.captionEditor.hidden = true;
        const label = document.createElement('label');
        label.textContent = 'Image caption';
        this.captionInput = document.createElement('textarea');
        this.captionInput.rows = 2;
        this.captionInput.maxLength = 2000;
        this.captionInput.placeholder = 'Write a caption…';
        label.append(this.captionInput);
        const actions = document.createElement('div');
        actions.className = 'image-caption-actions';
        this.captionSave = document.createElement('button');
        this.captionSave.type = 'button';
        this.captionSave.textContent = 'Save caption';
        this.captionSave.title = 'Save caption · Ctrl/⌘+Enter';
        this.captionSave.addEventListener('click', () => this.finishCaption(true, true));
        this.captionCancel = document.createElement('button');
        this.captionCancel.type = 'button';
        this.captionCancel.textContent = 'Cancel';
        this.captionCancel.addEventListener('click', () => this.finishCaption(false, true));
        actions.append(this.captionSave, this.captionCancel);
        this.captionEditor.append(label, actions);
        this.dom.append(this.captionEditor);
        const limitCaption = () => {
            const points = [...this.captionInput.value];
            if (points.length > 1000) this.captionInput.value = points.slice(0, 1000).join('');
        };
        this.captionInput.addEventListener('input', (event) => {
            if (!event.isComposing) limitCaption();
        });
        this.captionInput.addEventListener('compositionend', limitCaption);
        this.captionInput.addEventListener('keydown', (event) => {
            if (event.isComposing || event.keyCode === 229) return;
            if (event.key === 'Escape') {
                event.preventDefault();
                event.stopPropagation();
                this.finishCaption(false, true);
            }
            if (event.key === 'Enter' && !event.isComposing && (event.ctrlKey || event.metaKey)) {
                event.preventDefault();
                this.finishCaption(true, true);
            }
            if (event.key.toLowerCase() === 's' && (event.ctrlKey || event.metaKey)) this.finishCaption(true, false);
        });
        this.captionEditor.addEventListener('focusout', (event) => {
            if (this.editingCaption && !this.captionEditor.contains(event.relatedTarget))
                this.finishCaption(true, false);
        });
        this.caption.classList.add('image-caption-display');
        this.caption.addEventListener('click', () => this.editCaption());
        this.caption.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                this.editCaption();
            }
        });
        this.widthLabel = document.createElement('span');
        this.widthLabel.className = 'image-width-label';
        this.toolbar.append(this.widthLabel);
        this.status = document.createElement('span');
        this.status.className = 'sr-only';
        this.status.setAttribute('role', 'status');
        this.dom.append(this.status);
        this.handles = [];
        for (const side of ['left', 'right']) {
            const handle = document.createElement('button');
            handle.type = 'button';
            handle.className = 'image-resize-handle image-resize-' + side + ' image-ui';
            handle.setAttribute('aria-label', 'Resize image from ' + side);
            handle.title = 'Drag to resize · Left/Right arrows adjust width · Shift changes by 10%';
            handle.addEventListener('pointerdown', (event) => this.startResize(event, side));
            handle.addEventListener('keydown', (event) => {
                if (!this.editor.isEditable || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
                event.preventDefault();
                event.stopPropagation();
                const current = this.percent();
                const width =
                    event.key === 'Home'
                        ? 10
                        : event.key === 'End'
                          ? 100
                          : Math.max(
                                10,
                                Math.min(
                                    100,
                                    current + (event.key === 'ArrowRight' ? 1 : -1) * (event.shiftKey ? 10 : 1),
                                ),
                            );
                this.adjust('resize', { width });
            });
            this.dom.append(handle);
            this.handles.push({ handle, side });
        }
        this.onLoad = () => {
            if (validImageDimensions(this.image.naturalWidth, this.image.naturalHeight)) {
                this.dimensions = { naturalWidth: this.image.naturalWidth, naturalHeight: this.image.naturalHeight };
                this.paint();
            }
        };
        this.onError = () => {
            this.dimensions = null;
            this.paint();
        };
        this.image.addEventListener('load', this.onLoad);
        this.image.addEventListener('error', this.onError);
        this.onTransaction = ({ transaction }) => {
            if (this.resizing && transaction.docChanged) this.finishResize(false);
            this.controls();
        };
        editor.on('transaction', this.onTransaction);
        this.observer = new ResizeObserver(() => this.controls());
        this.observer.observe(this.frame);
        this.frameId = requestAnimationFrame(() => {
            if (this.dom.parentElement) this.observer.observe(this.dom.parentElement);
            this.controls();
        });
        this.paint();
    }
    percent() {
        const attrs = normalizeImageAdjustments(this.node.attrs);
        return attrs.width ?? { small: 45, medium: 70, full: 100 }[this.node.attrs.size] ?? 100;
    }
    knownDimensions() {
        const attrs = normalizeImageAdjustments(this.node.attrs);
        return (
            this.dimensions ||
            (attrs.naturalWidth ? { naturalWidth: attrs.naturalWidth, naturalHeight: attrs.naturalHeight } : null)
        );
    }
    availableWidth() {
        const parent = this.dom.parentElement;
        if (!parent) return 0;
        const style = getComputedStyle(parent);
        return Math.max(
            0,
            parent.clientWidth - (parseFloat(style.paddingLeft) || 0) - (parseFloat(style.paddingRight) || 0),
        );
    }
    controls() {
        const editable = this.editor.isEditable;
        this.dom.classList.toggle('image-is-readonly', !editable);
        for (const { button, action } of this.buttons) {
            const rotation = (this.node.attrs.rotation || 0) + (action === 'rotateLeft' ? 270 : 90);
            button.disabled =
                !editable ||
                (action.startsWith('rotate') && [90, 270].includes(rotation % 360) && !this.knownDimensions());
            if (action === 'flipX' || action === 'flipY')
                button.setAttribute('aria-pressed', String(this.node.attrs[action] === true));
        }
        for (const { button, align } of this.alignmentButtons) {
            button.disabled = !editable;
            button.setAttribute('aria-pressed', String((this.node.attrs.imageAlign || 'center') === align));
            button.title =
                'Align image ' + align + (this.percent() === 100 ? ' · Reduce image width to see its position' : '');
        }
        this.captionButton.disabled = !editable;
        this.captionButton.textContent = this.node.attrs.caption ? 'Caption' : 'Add caption';
        this.captionButton.setAttribute(
            'aria-label',
            this.node.attrs.caption ? 'Edit image caption' : 'Add image caption',
        );
        this.captionButton.setAttribute('aria-expanded', String(!!this.editingCaption));
        this.captionInput.disabled = !editable;
        this.captionSave.disabled = !editable;
        this.caption.tabIndex = editable ? 0 : -1;
        this.caption.setAttribute('role', editable ? 'button' : 'note');
        this.caption.setAttribute(
            'aria-label',
            editable ? 'Edit image caption: ' + (this.node.attrs.caption || '') : 'Image caption',
        );
        for (const { handle } of this.handles) {
            handle.disabled = !editable;
            handle.style.top = Math.max(0, (this.frame.getBoundingClientRect().height - 32) / 2) + 'px';
        }
        this.widthLabel.textContent = (this.resizing?.width ?? this.percent()) + '%';
        const max = this.availableWidth();
        if (max) this.toolbar.style.maxWidth = max + 'px';
    }
    paint() {
        const attrs = { ...this.node.attrs, ...(this.knownDimensions() || {}) };
        const presentation = imagePresentation(attrs, this.isImageSource);
        this.figureAttrs = attributes(this.dom, presentation.figureAttrs, this.figureAttrs);
        this.dom.contentEditable = 'false';
        this.dom.classList.toggle('ProseMirror-selectednode', !!this.selected);
        this.dom.classList.toggle('image-is-resizing', !!this.resizing);
        this.dom.classList.toggle('image-is-captioning', !!this.editingCaption);
        this.frameAttrs = attributes(this.frame, presentation.frameAttrs, this.frameAttrs);
        const sourceChanged = this.image.getAttribute('src') !== presentation.imageAttrs.src;
        if (sourceChanged) this.dimensions = null;
        this.imageAttrs = attributes(this.image, presentation.imageAttrs, this.imageAttrs);
        this.caption.textContent = this.node.attrs.caption || '';
        this.caption.hidden = !this.node.attrs.caption || !!this.editingCaption;
        this.captionEditor.hidden = !this.editingCaption;
        if (this.resizing) this.dom.style.setProperty('--image-width', this.resizing.width + '%');
        this.controls();
    }
    editCaption() {
        if (!this.editor.isEditable || this.editingCaption) return;
        const pos = this.getPos();
        if (typeof pos !== 'number') return;
        this.editor.commands.setNodeSelection(pos);
        this.editingCaption = true;
        this.captionOriginal = this.node.attrs.caption || '';
        this.captionInput.value = this.captionOriginal;
        this.paint();
        this.captionInput.focus();
        this.captionInput.setSelectionRange(this.captionInput.value.length, this.captionInput.value.length);
    }
    finishCaption(commit, focus) {
        if (!this.editingCaption) return;
        const value = this.captionInput.value;
        this.editingCaption = false;
        if (commit && this.editor.isEditable && value !== this.captionOriginal)
            this.adjust('caption', { caption: value }, { focus: false });
        this.paint();
        if (focus) this.view.focus();
    }
    adjust(action, values = {}, { focus = true } = {}) {
        if (!this.editor.isEditable) return false;
        const pos = this.getPos();
        if (typeof pos !== 'number') return false;
        const focused =
            this.dom.contains(document.activeElement) && document.activeElement.closest?.('.image-ui')
                ? document.activeElement
                : null;
        const payload = { ...(this.knownDimensions() || {}), ...values };
        const changed = this.editor.commands.command(imageAdjustment(pos, action, payload));
        if (changed) {
            if (focus) {
                if (focused?.isConnected) focused.focus();
                else this.view.focus();
            }
            this.status.textContent =
                action === 'resize' ? 'Image width ' + values.width + ' percent.' : 'Image updated.';
        }
        return changed;
    }
    startResize(event, side) {
        if (!this.editor.isEditable || event.button !== 0 || this.resizing) return;
        event.preventDefault();
        event.stopPropagation();
        const containerWidth = this.availableWidth();
        if (!containerWidth) return;
        this.resizing = {
            pointerId: event.pointerId,
            handle: event.currentTarget,
            startX: event.clientX,
            startWidth: this.percent(),
            containerWidth,
            side,
            align: this.node.attrs.imageAlign || 'center',
            width: this.percent(),
        };
        this.resizing.handle.setPointerCapture(event.pointerId);
        this.dom.classList.add('image-is-resizing');
        this.move = (move) => {
            if (!this.resizing || move.pointerId !== this.resizing.pointerId) return;
            move.preventDefault();
            const drag = this.resizing;
            drag.width = imageResizeWidth(
                drag.startWidth,
                move.clientX - drag.startX,
                drag.containerWidth,
                drag.side,
                drag.align,
            );
            this.dom.style.setProperty('--image-width', drag.width + '%');
            this.widthLabel.textContent = drag.width + '%';
        };
        this.up = (up) => {
            if (this.resizing && up.pointerId === this.resizing.pointerId) this.finishResize(true);
        };
        this.cancel = () => this.finishResize(false);
        this.key = (key) => {
            if (key.key === 'Escape') {
                key.preventDefault();
                key.stopPropagation();
                this.finishResize(false);
            } else if (key.key === 'Tab') this.finishResize(false);
        };
        window.addEventListener('pointermove', this.move, { passive: false });
        window.addEventListener('pointerup', this.up);
        window.addEventListener('pointercancel', this.cancel);
        window.addEventListener('keydown', this.key, true);
        window.addEventListener('blur', this.cancel);
    }
    finishResize(commit) {
        if (!this.resizing) return;
        const drag = this.resizing;
        this.resizing = null;
        window.removeEventListener('pointermove', this.move);
        window.removeEventListener('pointerup', this.up);
        window.removeEventListener('pointercancel', this.cancel);
        window.removeEventListener('keydown', this.key, true);
        window.removeEventListener('blur', this.cancel);
        if (drag.handle.hasPointerCapture(drag.pointerId)) drag.handle.releasePointerCapture(drag.pointerId);
        this.paint();
        if (commit && drag.width !== drag.startWidth && this.editor.isEditable)
            this.adjust('resize', { width: drag.width });
        else this.status.textContent = 'Image resize cancelled.';
    }
    update(node) {
        if (node.type !== this.node.type) return false;
        if (node.attrs.src !== this.node.attrs.src) this.dimensions = null;
        if (
            this.editingCaption &&
            (node.attrs.src !== this.node.attrs.src || node.attrs.caption !== this.captionOriginal)
        )
            this.editingCaption = false;
        this.node = node;
        this.paint();
        return true;
    }
    selectNode() {
        this.selected = true;
        this.dom.classList.add('ProseMirror-selectednode');
    }
    deselectNode() {
        this.selected = false;
        this.dom.classList.remove('ProseMirror-selectednode');
    }
    stopEvent(event) {
        return !!event.target.closest?.('.image-ui, .image-caption-display');
    }
    ignoreMutation(mutation) {
        return mutation.type !== 'selection';
    }
    destroy() {
        this.editingCaption = false;
        this.finishResize(false);
        cancelAnimationFrame(this.frameId);
        this.observer.disconnect();
        this.editor.off('transaction', this.onTransaction);
        this.image.removeEventListener('load', this.onLoad);
        this.image.removeEventListener('error', this.onError);
    }
}
