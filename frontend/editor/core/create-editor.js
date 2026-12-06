import { Editor } from '@tiptap/core';
import Placeholder from '@tiptap/extension-placeholder';
import { contentExtensions } from './extensions.js';

export const emptyDocument = () => ({ version: 1, type: 'doc', content: [{ type: 'paragraph' }] });

// A normal Tiptap instance, with this editor's supported schema and defaults.
// Persistence, uploads, authentication and page routes belong to the embedding app.
export function createEditor({
    document = emptyDocument(),
    isImageSource,
    isFileSource,
    resolveGallery,
    customBlocks = [],
    mediaDetailsKinds = [],
    placeholder = 'Write something, / for blocks, : for emoji…',
    ...options
} = {}) {
    return new Editor({
        ...options,
        content: document,
        extensions: [
            ...contentExtensions({ isImageSource, isFileSource, resolveGallery, customBlocks, mediaDetailsKinds }),
            Placeholder.configure({ placeholder }),
        ],
    });
}

export function serializeDocument(editor) {
    return { ...editor.getJSON(), version: 1 };
}

export function documentStats(editor) {
    const outline = [];
    editor.state.doc.descendants((node, pos) => {
        if (node.type.name === 'heading')
            outline.push({ title: node.textContent || 'Untitled heading', level: node.attrs.level, pos });
    });
    return { words: editor.getText().trim().match(/\S+/gu)?.length ?? 0, outline };
}
