import { moveBlock } from './block-actions.js';

// Geometry uses the rendered root blocks, so a table/list moves as one unit.
export function dropBoundary(rects, y) {
    const index = rects.findIndex((rect) => y < (rect.top + rect.bottom) / 2);
    return index < 0 ? rects.length : index;
}

export class BlockDrag {
    constructor(editor, host, update, announce) {
        Object.assign(this, { editor, host, update, announce });
        this.move = (event) => {
            if (event.pointerId !== this.pointerId) return;
            this.x = event.clientX;
            this.y = event.clientY;
            if (!this.started && Math.hypot(this.x - this.startX, this.y - this.startY) < 6) return;
            event.preventDefault();
            if (!this.started) this.begin();
            this.paint();
        };
        this.up = (event) => {
            if (event.pointerId === this.pointerId) this.finish(true);
        };
        this.cancel = () => this.finish(false);
        this.key = (event) => {
            if (event.key === 'Escape') {
                event.preventDefault();
                this.finish(false);
                return;
            }
            if (!this.keyboard) return;
            if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
                event.preventDefault();
                this.destination = Math.max(
                    0,
                    Math.min(
                        this.editor.state.doc.childCount - 1,
                        this.destination + (event.key === 'ArrowUp' ? -1 : 1),
                    ),
                );
                this.boundary = this.destination > this.source ? this.destination + 1 : this.destination;
                this.paint();
                const rect = this.rects()[this.destination];
                if (rect?.top < 100) window.scrollBy(0, rect.top - 120);
                else if (rect?.bottom > window.innerHeight - 70)
                    window.scrollBy(0, Math.min(rect.top - 120, rect.bottom - window.innerHeight + 90));
                this.announce(
                    'Position ' +
                        (this.destination + 1) +
                        ' of ' +
                        this.editor.state.doc.childCount +
                        '. Press Space to drop or Escape to cancel.',
                );
            } else if (event.key === ' ' || event.key === 'Enter') {
                event.preventDefault();
                event.stopPropagation();
                this.finish(true);
            }
        };
        this.transaction = ({ transaction }) => {
            if (transaction.docChanged) this.finish(false);
        };
        this.tick = () => {
            if (!this.started || this.keyboard) return;
            const speed =
                this.y < 90
                    ? -Math.ceil((90 - this.y) / 5)
                    : this.y > window.innerHeight - 70
                      ? Math.ceil((this.y - window.innerHeight + 70) / 5)
                      : 0;
            if (speed) {
                window.scrollBy(0, Math.max(-22, Math.min(22, speed)));
                this.paint();
            }
            this.frame = requestAnimationFrame(this.tick);
        };
    }
    rects() {
        const result = [];
        this.editor.state.doc.forEach((_node, pos) =>
            result.push(this.editor.view.nodeDOM(pos).getBoundingClientRect()),
        );
        return result;
    }
    start(event, index, label, keyboard = false) {
        if (!this.editor.isEditable || this.handle || (!keyboard && event.button !== 0)) return;
        event.preventDefault();
        this.handle = event.currentTarget;
        this.suppressClick = false;
        this.source = this.destination = index;
        this.label = label;
        this.keyboard = keyboard;
        this.pointerId = event.pointerId;
        this.startX = this.x = event.clientX;
        this.startY = this.y = event.clientY;
        this.boundary = index;
        window.addEventListener('keydown', this.key, true);
        window.addEventListener('blur', this.cancel);
        this.editor.on('transaction', this.transaction);
        if (keyboard) {
            this.begin();
            this.paint();
        } else {
            this.handle.setPointerCapture(event.pointerId);
            window.addEventListener('pointermove', this.move, { passive: false });
            window.addEventListener('pointerup', this.up);
            window.addEventListener('pointercancel', this.cancel);
        }
    }
    begin() {
        this.started = true;
        document.body.classList.add('is-dragging-block');
        let pos = 0;
        for (let i = 0; i < this.source; i++) pos += this.editor.state.doc.child(i).nodeSize;
        this.element = this.editor.view.nodeDOM(pos);
        this.element.classList.add('block-being-dragged');
        this.announce(
            this.label + ' picked up. Use arrow keys to choose a position, Space to drop, or Escape to cancel.',
        );
        this.frame = requestAnimationFrame(this.tick);
    }
    paint() {
        const rects = this.rects();
        const origin = this.host.getBoundingClientRect();
        const valid = this.keyboard || (this.x >= origin.left - 60 && this.x <= origin.right + 40);
        if (!this.keyboard) this.boundary = dropBoundary(rects, this.y);
        const boundary = this.boundary;
        const before = rects[boundary - 1];
        const after = rects[boundary];
        const y = before && after ? (before.bottom + after.top) / 2 : after ? after.top - 5 : before.bottom + 5;
        this.valid = valid;
        this.update({
            source: this.source,
            top: y - origin.top,
            showLine: valid && boundary !== this.source && boundary !== this.source + 1,
            label: this.label,
            x: this.x,
            y: this.y,
            keyboard: this.keyboard,
        });
    }
    finish(commit) {
        if (!this.handle) return;
        const { source, boundary, started, valid, handle, keyboard } = this;
        this.editor.off('transaction', this.transaction);
        window.removeEventListener('pointermove', this.move);
        window.removeEventListener('pointerup', this.up);
        window.removeEventListener('pointercancel', this.cancel);
        window.removeEventListener('keydown', this.key, true);
        window.removeEventListener('blur', this.cancel);
        cancelAnimationFrame(this.frame);
        if (!keyboard && handle.hasPointerCapture(this.pointerId)) handle.releasePointerCapture(this.pointerId);
        this.element?.classList.remove('block-being-dragged');
        document.body.classList.remove('is-dragging-block');
        this.handle = null;
        this.element = null;
        this.started = false;
        this.update(null);
        // Pointer-generated click follows pointerup, including cancelled drags.
        this.suppressClick = started && !keyboard;
        if (started) {
            const moved =
                commit && valid && this.editor.isEditable && this.editor.commands.command(moveBlock(source, boundary));
            this.announce(
                moved
                    ? 'Block moved to position ' + (boundary > source ? boundary : boundary + 1) + '.'
                    : 'Block move cancelled.',
            );
            if (keyboard)
                this.host
                    .querySelectorAll('.block-grip')
                    [moved ? (boundary > source ? boundary - 1 : boundary) : source]?.focus();
        }
    }
    destroy() {
        this.finish(false);
    }
}
