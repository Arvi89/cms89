import { Node } from '@tiptap/core';
import { Plugin } from '@tiptap/pm/state';
import { closeHistory } from '@tiptap/pm/history';
import { insertBlocksAtSelection } from './block-insertion.js';

const validName = (name) => typeof name === 'string' && /^[a-z][a-z0-9_.-]{0,79}$/.test(name);
const validKey = (key) => typeof key === 'string' && /^[a-z][a-zA-Z0-9_]{0,39}$/.test(key);
const selectValue = (value) => (value === null ? '' : String(value));
export function safeBlockSettings(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
    return Object.fromEntries(
        Object.entries(value)
            .slice(0, 20)
            .filter(
                ([key, item]) =>
                    validKey(key) &&
                    (item === null ||
                        typeof item === 'boolean' ||
                        (typeof item === 'string' && item.length <= 500) ||
                        (typeof item === 'number' && Number.isFinite(item))),
            ),
    );
}
function definitions(values) {
    const names = new Set();
    return values.map((value) => {
        if (!validName(value?.name) || !value.label || names.has(value.name))
            throw new Error('Custom blocks need unique names and labels.');
        names.add(value.name);
        return {
            ...value,
            maxInstances: Number.isInteger(value.maxInstances) ? Math.max(1, Math.min(10, value.maxInstances)) : 10,
            defaults: safeBlockSettings(value.defaults),
            fields: (value.fields || []).filter(
                (field) =>
                    validKey(field.key) && ['select', 'number', 'checkbox', 'text', 'textarea'].includes(field.type),
            ),
        };
    });
}
export const customBlockDefinitions = (editor) => editor?.storage.dynamicBlock?.definitions || [];
export const customBlockDefinition = (editor, name) =>
    customBlockDefinitions(editor).find((value) => value.name === name);
function instanceSettings(document, definition) {
    const settings = [];
    document.descendants((node) => {
        if (node.type.name === 'dynamicBlock' && node.attrs.name === definition.name)
            settings.push({ ...definition.defaults, ...node.attrs.settings });
    });
    return settings;
}
function insertionSettings(definition, document, settings = {}) {
    return {
        ...definition.defaults,
        ...safeBlockSettings(definition.defaultsForDocument?.({ document })),
        ...safeBlockSettings(settings),
    };
}
function validInstances(document, definition) {
    const instances = instanceSettings(document, definition);
    let total = 0;
    document.descendants((node) => {
        if (node.type.name === 'dynamicBlock') total++;
    });
    return (
        total <= 10 &&
        instances.length <= definition.maxInstances &&
        (!definition.validateInstances || definition.validateInstances(instances))
    );
}
export function canInsertDynamicBlock(editor, name, document = editor?.state.doc) {
    const definition = customBlockDefinition(editor, name);
    if (!definition || !document) return false;
    const instances = instanceSettings(document, definition);
    let total = 0;
    document.descendants((node) => {
        if (node.type.name === 'dynamicBlock') total++;
    });
    return (
        total < 10 &&
        instances.length < definition.maxInstances &&
        (!definition.validateInstances ||
            definition.validateInstances([...instances, insertionSettings(definition, document)]))
    );
}
export const dynamicBlockLabel = (editor, node) =>
    customBlockDefinition(editor, node.attrs.name)?.label || 'Unavailable block';

export function insertDynamicBlock(name, settings = {}) {
    return ({ editor, state, tr, dispatch }) => {
        const definition = customBlockDefinition(editor, name);
        if (
            !editor?.isEditable ||
            !definition ||
            !state.schema.nodes.dynamicBlock ||
            !canInsertDynamicBlock(editor, name, tr.doc)
        )
            return false;
        const node = state.schema.nodes.dynamicBlock.create({
            name,
            settings: insertionSettings(definition, tr.doc, settings),
        });
        const after = state.schema.nodes.paragraph.create();
        if (!insertBlocksAtSelection(tr, [node, after]) || !validInstances(tr.doc, definition)) return false;
        if (dispatch) dispatch(closeHistory(tr.scrollIntoView()));
        return true;
    };
}
export function updateDynamicBlock(position, values) {
    return ({ editor, state, tr, dispatch }) => {
        if (
            !editor?.isEditable ||
            !Number.isInteger(position) ||
            position < 0 ||
            position >= state.doc.content.size ||
            !['doc', 'section', 'column'].includes(state.doc.resolve(position).parent.type.name)
        )
            return false;
        const node = state.doc.nodeAt(position);
        if (node?.type.name !== 'dynamicBlock' || !customBlockDefinition(editor, node.attrs.name)) return false;
        const settings = { ...node.attrs.settings, ...safeBlockSettings(values) };
        if (JSON.stringify(settings) === JSON.stringify(node.attrs.settings)) return false;
        tr.setNodeMarkup(position, null, { ...node.attrs, settings });
        if (!validInstances(tr.doc, customBlockDefinition(editor, node.attrs.name))) return false;
        if (dispatch) dispatch(closeHistory(tr));
        return true;
    };
}

class DynamicBlockView {
    constructor({ node, editor, getPos, storage, view }) {
        Object.assign(this, { node, editor, getPos, storage, view });
        const document = view.dom.ownerDocument;
        this.document = document;
        this.dom = document.createElement('section');
        this.dom.className = 'dynamic-block-node';
        this.dom.contentEditable = 'false';
        this.dom.dataset.type = 'dynamicBlock';
        const heading = document.createElement('div');
        heading.className = 'dynamic-block-heading';
        this.label = document.createElement('strong');
        const badge = document.createElement('span');
        badge.className = 'dynamic-block-badge';
        badge.textContent = 'Live content';
        heading.append(this.label, badge);
        this.preview = document.createElement('div');
        this.preview.className = 'dynamic-block-preview';
        this.options = document.createElement('details');
        this.options.className = 'dynamic-block-settings';
        const summary = document.createElement('summary');
        summary.textContent = 'Block settings';
        this.controls = document.createElement('div');
        this.controls.className = 'dynamic-block-fields';
        this.options.append(summary, this.controls);
        const help = this.definition()?.help;
        if (help) {
            const note = document.createElement('p');
            note.textContent = help;
            note.className = 'dynamic-block-help';
            this.options.append(note);
        }
        this.dom.append(heading, this.preview, this.options);
        this.fields = [];
        this.renderFields();
        this.refresh();
        storage.views.add(this);
    }
    definition() {
        return customBlockDefinition(this.editor, this.node.attrs.name);
    }
    renderFields() {
        const definition = this.definition();
        for (const field of definition?.fields || []) {
            const label = this.document.createElement('label');
            const text = this.document.createElement('span');
            text.textContent = field.label;
            const input = this.document.createElement(
                field.type === 'select' ? 'select' : field.type === 'textarea' ? 'textarea' : 'input',
            );
            if (field.type === 'select')
                for (const option of field.options || []) {
                    const element = this.document.createElement('option');
                    element.value = selectValue(option.value);
                    element.textContent = option.label;
                    input.append(element);
                }
            else {
                if (field.type !== 'textarea') input.type = field.type;
                if (field.type === 'text' || field.type === 'textarea') {
                    input.maxLength = Number.isInteger(field.maxLength)
                        ? Math.max(1, Math.min(500, field.maxLength))
                        : 500;
                    if (field.type === 'textarea') input.rows = 3;
                }
                if (field.type === 'number') {
                    if (field.min !== undefined) input.min = String(field.min);
                    if (field.max !== undefined) input.max = String(field.max);
                    input.step = String(field.step || 1);
                }
            }
            input.dataset.setting = field.key;
            input.addEventListener('change', () => {
                if (!this.editor.isEditable) {
                    this.refreshControls();
                    return;
                }
                let value = field.type === 'checkbox' ? input.checked : input.value;
                if ((field.type === 'text' || field.type === 'textarea') && value.length > input.maxLength) {
                    this.refreshControls();
                    return;
                }
                if (field.type === 'number') {
                    value = Number(value);
                    if (!Number.isFinite(value) || !Number.isInteger(value)) {
                        this.refreshControls();
                        return;
                    }
                    if (field.min !== undefined) value = Math.max(field.min, value);
                    if (field.max !== undefined) value = Math.min(field.max, value);
                }
                if (field.type === 'select') {
                    const selected = (field.options || []).find((option) => selectValue(option.value) === value);
                    if (!selected) return;
                    value = selected.value;
                }
                const pos = this.getPos();
                if (typeof pos === 'number')
                    this.editor.commands.command(updateDynamicBlock(pos, { [field.key]: value }));
                this.refreshControls();
            });
            label.append(text, input);
            this.controls.append(label);
            this.fields.push({ field, input });
        }
        this.options.hidden = !this.fields.length;
    }
    refreshControls() {
        for (const { field, input } of this.fields) {
            const value = Object.hasOwn(this.node.attrs.settings, field.key)
                ? this.node.attrs.settings[field.key]
                : this.definition()?.defaults[field.key];
            input.disabled = !(this.editor.options.editable && this.view.editable);
            if (field.type === 'checkbox') input.checked = value === true;
            else input.value = String(value ?? '');
        }
    }
    refresh() {
        const definition = this.definition();
        this.dom.dataset.blockName = this.node.attrs.name;
        this.label.textContent = definition?.label || 'Unavailable block: ' + this.node.attrs.name;
        this.preview.replaceChildren();
        const content = definition?.renderPreview?.({ node: this.node, document: this.document });
        if (content && content.ownerDocument === this.document && typeof content.nodeType === 'number')
            this.preview.append(content);
        else {
            const notice = this.document.createElement('p');
            notice.textContent = definition
                ? 'Live content appears here when you preview or publish.'
                : 'This block is preserved. Its plugin or editor extension is unavailable. Re-enable it to edit this block.';
            this.preview.append(notice);
        }
        this.refreshControls();
    }
    update(node) {
        if (node.type.name !== 'dynamicBlock' || node.attrs.name !== this.node.attrs.name) return false;
        const changed = JSON.stringify(node.attrs) !== JSON.stringify(this.node.attrs);
        this.node = node;
        if (changed) this.refresh();
        else this.refreshControls();
        return true;
    }
    selectNode() {
        this.dom.classList.add('ProseMirror-selectednode');
    }
    deselectNode() {
        this.dom.classList.remove('ProseMirror-selectednode');
    }
    stopEvent(event) {
        return !!event.target.closest?.('.dynamic-block-settings');
    }
    ignoreMutation() {
        return true;
    }
    destroy() {
        this.storage.views.delete(this);
    }
}

export const DynamicBlock = Node.create({
    name: 'dynamicBlock',
    group: 'rootBlock',
    atom: true,
    selectable: true,
    draggable: true,
    addOptions() {
        return { customBlocks: [] };
    },
    addStorage() {
        return { definitions: definitions(this.options.customBlocks), views: new Set() };
    },
    addAttributes() {
        return { name: { default: '' }, settings: { default: {} } };
    },
    parseHTML() {
        return [
            {
                tag: 'section[data-type="dynamicBlock"]',
                getAttrs: (element) => {
                    if (!validName(element.dataset.blockName)) return false;
                    try {
                        return {
                            name: element.dataset.blockName,
                            settings: safeBlockSettings(JSON.parse(element.dataset.blockSettings || '{}')),
                        };
                    } catch {
                        return false;
                    }
                },
            },
        ];
    },
    renderHTML({ node }) {
        return [
            'section',
            {
                'data-type': 'dynamicBlock',
                'data-block-name': node.attrs.name,
                'data-block-settings': JSON.stringify(safeBlockSettings(node.attrs.settings)),
            },
            'Live content: ' + node.attrs.name,
        ];
    },
    addNodeView() {
        return (props) => new DynamicBlockView({ ...props, storage: this.storage });
    },
    addProseMirrorPlugins() {
        const storage = this.storage;
        return [
            new Plugin({
                filterTransaction: (tr, state) => {
                    if (!tr.docChanged) return true;
                    let total = 0;
                    tr.doc.descendants((node) => {
                        if (node.type.name === 'dynamicBlock') total++;
                    });
                    if (total > 10) return false;
                    return storage.definitions.every((definition) => {
                        const next = instanceSettings(tr.doc, definition);
                        const before = instanceSettings(state.doc, definition);
                        return (
                            (next.length <= definition.maxInstances || next.length <= before.length) &&
                            (!definition.validateInstances || definition.validateInstances(next))
                        );
                    });
                },
                view: () => ({
                    update: () => {
                        for (const view of storage.views) view.refreshControls();
                    },
                }),
            }),
        ];
    },
});
