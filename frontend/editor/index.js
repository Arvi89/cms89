import { mount, unmount, flushSync } from 'svelte';
import RichTextEditor from './components/RichTextEditor.svelte';
import { serializeDocument } from './core/create-editor.js';
import './styles.js';

export { RichTextEditor };
export * from './headless.js';

// Explicit mounting keeps imports inert and allows several independent editors.
export function mountEditor(target, options = {}) {
    let editor;
    const component = mount(RichTextEditor, {
        target,
        props: {
            ...options,
            onReady: (instance) => {
                editor = instance;
                options.onReady?.(instance);
            },
        },
    });
    flushSync();
    let destroyed = false;
    const active = () => {
        if (destroyed) throw new Error('This editor has been destroyed.');
        if (!editor) throw new Error('The editor has not mounted yet.');
        return editor;
    };
    return {
        getDocument: () => serializeDocument(active()),
        setDocument: (document) => active().commands.setContent(document),
        setEditable: (editable) => {
            active();
            component.setEditable(editable);
            flushSync();
        },
        focus: () => active().commands.focus(),
        destroy: () => {
            if (destroyed) return;
            destroyed = true;
            return unmount(component);
        },
    };
}
