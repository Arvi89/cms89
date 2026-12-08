import { createBlogPostsBlock } from './blog-blocks.js';

// The server owns availability and metadata. Known modules add only local preview behavior.
export function createCustomBlocks(config = {}) {
    const blog = createBlogPostsBlock(config.taxonomyTerms || []);
    const catalog = Array.isArray(config.customBlocks) ? config.customBlocks : [blog];
    // Some blocks, like a blog feed or a contact form, belong only on pages.
    return catalog
        .filter((block) => config.contentType !== 'post' || !block.pagesOnly)
        .map((block) => {
            if (block.name === 'blog.posts') {
                const fields = new Map(blog.fields.map((field) => [field.key, field]));
                for (const field of block.fields || []) fields.set(field.key, field);
                return {
                    ...block,
                    defaults: { ...blog.defaults, ...block.defaults },
                    fields: [...fields.values()],
                    defaultsForDocument: blog.defaultsForDocument,
                    validateInstances: blog.validateInstances,
                    renderPreview: blog.renderPreview,
                };
            }
            return {
                ...block,
                renderPreview: ({ document }) => {
                    const preview = document.createElement('div');
                    const description = document.createElement('p');
                    description.textContent = block.description || 'Live content supplied by an installed plugin.';
                    const note = document.createElement('p');
                    note.className = 'dynamic-block-help';
                    note.textContent = 'Open Preview to see this block on your page.';
                    preview.append(description, note);
                    return preview;
                },
            };
        });
}
