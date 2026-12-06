import { closeHistory } from '@tiptap/pm/history';
import { NodeSelection, TextSelection } from '@tiptap/pm/state';
import { composerNames, updateComposer, unwrapComposer, addComposerParagraph } from './composer.js';
import { normalizeEmbedSource } from './embed-policy.js';

const fields = {
    section: [
        [
            'tone',
            'Background',
            [
                ['default', 'Default'],
                ['subtle', 'Subtle'],
                ['accent', 'Accent'],
            ],
        ],
        [
            'width',
            'Width',
            [
                ['content', 'Content'],
                ['wide', 'Wide'],
            ],
        ],
        [
            'spacing',
            'Spacing',
            [
                ['compact', 'Compact'],
                ['normal', 'Normal'],
                ['spacious', 'Spacious'],
            ],
        ],
    ],
    columns: [
        [
            'layout',
            'Layout',
            [
                ['two', 'Two equal columns'],
                ['left-wide', 'Wide left column'],
                ['right-wide', 'Wide right column'],
                ['three', 'Three equal columns'],
            ],
        ],
    ],
    button: [
        ['label', 'Button text', 120],
        ['href', 'Link', 2000],
        [
            'variant',
            'Style',
            [
                ['primary', 'Primary'],
                ['secondary', 'Secondary'],
            ],
        ],
        [
            'align',
            'Alignment',
            [
                ['left', 'Left'],
                ['center', 'Center'],
                ['right', 'Right'],
            ],
        ],
    ],
    linkCard: [
        ['title', 'Title', 160],
        ['description', 'Description', 500],
        ['href', 'Link', 2000],
    ],
    embed: [
        ['title', 'Accessible title', 160],
        ['url', 'Provider link or embed code', 8000],
    ],
};
export class ComposerView {
    constructor({ node, editor, view, getPos, mediaDetailsKinds = [] }) {
        Object.assign(this, { node, editor, view, getPos, mediaDetailsKinds });
        this.document = view.dom.ownerDocument;
        this.dom = this.document.createElement(node.type.name === 'section' ? 'section' : 'div');
        this.dom.className =
            'composer-' + (node.type.name === 'linkCard' ? 'link-card' : node.type.name) + ' editor-composer-node';
        this.container = ['section', 'columns', 'column'].includes(node.type.name);
        this.inputs = [];
        if (node.type.name !== 'column') this.createControls();
        if (this.container) {
            this.contentDOM = this.document.createElement('div');
            this.contentDOM.className =
                node.type.name === 'section'
                    ? 'composer-section-inner'
                    : node.type.name === 'columns'
                      ? 'composer-columns-content'
                      : 'composer-column-content';
            this.dom.append(this.contentDOM);
            if (node.type.name === 'column' || node.type.name === 'section') {
                const add = this.document.createElement('button');
                add.className = 'composer-add-content';
                add.type = 'button';
                add.contentEditable = 'false';
                add.textContent = '+ Add content';
                add.addEventListener('click', () => {
                    if (this.editor.commands.command(addComposerParagraph(this.position())))
                        this.editor.commands.focus();
                });
                this.dom.append(add);
                this.addButton = add;
                this.mediaButton = this.document.createElement('button');
                this.mediaButton.type = 'button';
                this.mediaButton.contentEditable = 'false';
                this.mediaButton.className = 'composer-media-details';
                this.mediaButton.hidden = true;
                this.mediaButton.addEventListener('pointerdown', (event) => event.preventDefault());
                this.mediaButton.addEventListener('click', () => {
                    const selection = this.editor.state.selection;
                    if (this.editor.isEditable && this.mediaDetailsKinds.includes(selection.node?.type.name))
                        this.editor.emit('mediaDetailsRequested', {
                            kind: selection.node.type.name,
                            position: selection.from,
                        });
                });
                this.dom.append(this.mediaButton);
            }
        } else {
            this.dom.contentEditable = 'false';
            this.preview = this.document.createElement('div');
            this.preview.className = 'composer-block-preview';
            this.preview.addEventListener('click', () => {
                if (!this.editor.isEditable) return;
                this.options.open = true;
                this.inputs[0]?.input.focus();
            });
            this.dom.prepend(this.preview);
        }
        this.render();
        this.onEditable = () => this.refreshControls();
        editor.on('transaction', this.onEditable);
        editor.on('update', this.onEditable);
    }
    position() {
        try {
            return this.getPos();
        } catch {
            return null;
        }
    }
    createControls() {
        this.options = this.document.createElement('details');
        this.options.className = 'composer-local-controls';
        this.options.contentEditable = 'false';
        const summary = this.document.createElement('summary');
        summary.textContent = composerNames[this.node.type.name] + ' settings';
        this.options.append(summary);
        const panel = this.document.createElement('div');
        panel.className = 'composer-settings-panel';
        for (const [key, text, options] of fields[this.node.type.name] || []) {
            const label = this.document.createElement('label');
            const caption = this.document.createElement('span');
            caption.textContent = text;
            const input = this.document.createElement(
                Array.isArray(options) ? 'select' : key === 'description' ? 'textarea' : 'input',
            );
            input.dataset.composerSetting = key;
            if (Array.isArray(options))
                for (const [value, title] of options) {
                    const item = this.document.createElement('option');
                    item.value = value;
                    item.textContent = title;
                    input.append(item);
                }
            else {
                input.maxLength = options;
                if (key === 'href' || key === 'url')
                    input.placeholder = key === 'url' ? 'Paste a provider link or iframe code' : 'https://… or /page';
            }
            input.addEventListener('change', () => {
                if (!this.editor.isEditable) {
                    this.refreshControls();
                    return;
                }
                let value = input.value;
                if (key === 'url' && value.trim().startsWith('<')) {
                    // Template content stays detached and inert. Only the validated URL is stored.
                    const template = this.document.createElement('template');
                    template.innerHTML = value;
                    const frames = template.content.querySelectorAll('iframe');
                    if (frames.length === 1 && frames[0].getAttribute('src')) value = frames[0].getAttribute('src');
                }
                if (key === 'url' && value.trim()) {
                    const normalized = normalizeEmbedSource(value);
                    if (normalized) value = normalized.sourceUrl;
                }
                const unchanged = this.node.attrs[key] === value;
                const ok = this.editor.commands.command(updateComposer(this.position(), { [key]: value }));
                this.error.textContent =
                    ok || unchanged
                        ? ''
                        : key === 'url'
                          ? 'Paste a supported Google Calendar, HelloAsso, OpenStreetMap or Mailchimp link or embed code.'
                          : 'Enter valid text and an http, https, mailto, /path or #anchor link.';
                input.setAttribute('aria-invalid', String(!ok && !unchanged));
            });
            label.append(caption, input);
            panel.append(label);
            this.inputs.push({ key, input });
        }
        this.error = this.document.createElement('p');
        this.error.className = 'composer-setting-error';
        this.error.setAttribute('role', 'status');
        panel.append(this.error);
        const actions = this.document.createElement('div');
        actions.className = 'composer-local-actions';
        if (this.container) {
            const unwrap = this.document.createElement('button');
            unwrap.type = 'button';
            unwrap.textContent = this.node.type.name === 'columns' ? 'Stack content' : 'Ungroup section';
            unwrap.addEventListener('click', () => this.editor.commands.command(unwrapComposer(this.position())));
            actions.append(unwrap);
        } else {
            const duplicate = this.document.createElement('button');
            duplicate.type = 'button';
            duplicate.textContent = 'Duplicate';
            duplicate.addEventListener('click', () => this.duplicate());
            actions.append(duplicate);
            const remove = this.document.createElement('button');
            remove.type = 'button';
            remove.textContent = 'Remove';
            remove.className = 'danger-text';
            remove.addEventListener('click', () => this.remove());
            actions.append(remove);
        }
        const done = this.document.createElement('button');
        done.type = 'button';
        done.textContent = 'Done';
        done.addEventListener('click', () => {
            this.options.open = false;
            this.editor.commands.focus();
        });
        actions.append(done);
        panel.append(actions);
        this.options.append(panel);
        this.dom.append(this.options);
        if (
            !this.container &&
            (this.node.attrs.label === 'Button' ||
                this.node.attrs.title === 'Useful link' ||
                this.node.attrs.url === '')
        )
            this.options.open = true;
    }
    duplicate() {
        const pos = this.position();
        if (!this.editor.isEditable || pos === null) return;
        const tr = this.editor.state.tr.insert(pos + this.node.nodeSize, this.node);
        tr.setSelection(NodeSelection.create(tr.doc, pos + this.node.nodeSize));
        this.view.dispatch(closeHistory(tr));
    }
    remove() {
        const pos = this.position();
        if (!this.editor.isEditable || pos === null) return;
        const tr = this.editor.state.tr,
            anchor = tr.doc.resolve(pos),
            parent = anchor.parent;
        const only = parent.childCount === 1;
        if (only) tr.replaceWith(pos, pos + this.node.nodeSize, this.editor.schema.nodes.paragraph.create());
        else tr.delete(pos, pos + this.node.nodeSize);
        tr.setSelection(TextSelection.near(tr.doc.resolve(Math.min(pos, tr.doc.content.size))));
        this.view.dispatch(closeHistory(tr));
    }
    refreshControls() {
        const editable = this.editor.isEditable;
        for (const { key, input } of this.inputs) {
            input.disabled = !editable;
            if (this.document.activeElement !== input) input.value = String(this.node.attrs[key] ?? '');
        }
        for (const button of this.options?.querySelectorAll('button') || []) button.disabled = !editable;
        if (this.addButton) this.addButton.hidden = !editable;
        if (this.mediaButton) {
            const selection = this.editor.state.selection;
            const direct =
                selection.node &&
                selection.$from.parent.type === this.node.type &&
                selection.$from.start(selection.$from.depth) - 1 === this.position();
            const kind = selection.node?.type.name;
            this.mediaButton.hidden = !editable || !direct || !this.mediaDetailsKinds.includes(kind);
            this.mediaButton.textContent = 'Edit ' + (kind === 'file' ? 'file' : kind || 'media') + ' details';
        }

        if (this.options) this.options.hidden = !editable;
    }
    render() {
        const { attrs, type } = this.node;
        for (const key of ['tone', 'width', 'spacing', 'layout', 'align'])
            if (attrs[key] !== undefined) this.dom.dataset[key] = attrs[key];
        if (this.preview) {
            this.preview.replaceChildren();
            const title = this.document.createElement('strong');
            const description = this.document.createElement('span');
            if (type.name === 'button') {
                title.className = 'composer-button-link';
                title.dataset.variant = attrs.variant;
                title.textContent = attrs.label;
                description.textContent = attrs.href;
            } else if (type.name === 'linkCard') {
                title.className = 'composer-link-card-title';
                title.textContent = attrs.title;
                description.className = 'composer-link-card-description';
                description.textContent = attrs.description || attrs.href;
            } else {
                const source = normalizeEmbedSource(attrs.url);
                title.textContent = attrs.title || 'Embedded content';
                description.textContent = source
                    ? source.provider + ' · ' + source.sourceUrl
                    : 'Paste a Google Calendar, HelloAsso, OpenStreetMap or Mailchimp URL in Embed settings.';
            }
            this.preview.append(title, description);
        }
        this.refreshControls();
    }
    update(next) {
        if (next.type !== this.node.type) return false;
        this.node = next;
        this.render();
        return true;
    }
    stopEvent(event) {
        return (
            !!this.options?.contains(event.target) ||
            event.target === this.addButton ||
            event.target === this.mediaButton ||
            !!this.preview?.contains(event.target)
        );
    }
    ignoreMutation(mutation) {
        return !this.contentDOM || !this.contentDOM.contains(mutation.target);
    }
    destroy() {
        this.editor.off('transaction', this.onEditable);
        this.editor.off('update', this.onEditable);
    }
}
