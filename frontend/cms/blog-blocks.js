// Module-owned block registration. The editor only knows the generic definition API.
const blogPostsBlock = {
    name: 'blog.posts',
    maxInstances: 10,
    pagesOnly: true,
    defaultsForDocument({ document }) {
        let present = false;
        document.descendants((node) => {
            if (node.type.name === 'dynamicBlock' && node.attrs.name === 'blog.posts') present = true;
        });
        return { showPagination: !present };
    },
    validateInstances: (instances) => instances.filter((settings) => settings.showPagination !== false).length <= 1,
    help: 'One feed can show pagination. Turn it off on the others to show a fixed selection.',
    label: 'Blog posts',
    glyph: '▦',
    description: 'A live list or grid of published posts',
    keywords: 'blog posts feed query grid cards articles list',
    defaults: {
        layout: 'grid',
        cardLayout: 'theme',
        columns: 3,
        pageSize: 9,
        showPagination: true,
        showImage: true,
        showExcerpt: true,
        showDate: true,
    },
    fields: [
        {
            key: 'layout',
            label: 'Layout',
            type: 'select',
            options: [
                { value: 'grid', label: 'Grid' },
                { value: 'list', label: 'List' },
            ],
        },
        {
            key: 'cardLayout',
            label: 'Card layout',
            type: 'select',
            options: [
                { value: 'theme', label: 'Theme default' },
                { value: 'equal', label: 'Equal cards' },
            ],
        },
        {
            key: 'columns',
            label: 'Columns',
            type: 'select',
            options: [
                { value: 2, label: 'Two' },
                { value: 3, label: 'Three' },
            ],
        },
        { key: 'pageSize', label: 'Posts to show', type: 'number', min: 1, max: 24 },
        { key: 'showPagination', label: 'Show pagination', type: 'checkbox' },
        { key: 'showImage', label: 'Show featured images', type: 'checkbox' },
        { key: 'showExcerpt', label: 'Show excerpts', type: 'checkbox' },
        { key: 'showDate', label: 'Show publication dates', type: 'checkbox' },
    ],
    renderPreview({ node, document }) {
        const settings = { ...blogPostsBlock.defaults, ...node.attrs.settings };
        const root = document.createElement('div');
        root.className = 'blog-feed-editor-preview';
        root.dataset.layout = settings.layout;
        root.style.setProperty('--feed-columns', String(settings.columns));
        root.setAttribute('aria-label', 'Example post cards');
        const count =
            settings.layout === 'list' ? Math.min(3, settings.pageSize) : Math.min(settings.columns, settings.pageSize);
        for (let index = 0; index < count; index++) {
            const card = document.createElement('div');
            card.className = 'blog-feed-example-card';
            if (settings.showImage) {
                const image = document.createElement('span');
                image.className = 'blog-feed-example-image';
                image.textContent = '▧';
                image.setAttribute('aria-hidden', 'true');
                card.append(image);
            }
            const body = document.createElement('div');
            if (settings.showDate) {
                const date = document.createElement('span');
                date.className = 'blog-feed-example-date';
                date.textContent = 'Publication date';
                body.append(date);
            }
            const title = document.createElement('strong');
            title.textContent = 'Post title';
            body.append(title);
            if (settings.showExcerpt) {
                const excerpt = document.createElement('span');
                excerpt.className = 'blog-feed-example-excerpt';
                excerpt.textContent = 'A short introduction to the story.';
                body.append(excerpt);
            }
            card.append(body);
            root.append(card);
        }
        const note = document.createElement('p');
        note.className = 'blog-feed-example-note';
        note.textContent = 'Example layout · Preview shows your live published posts.';
        if (settings.cardLayout === 'equal') note.textContent += ' Equal cards; theme styling is shown in Preview.';
        if (!settings.showPagination)
            note.textContent += ` Limited to the latest ${settings.pageSize} ${settings.pageSize === 1 ? 'post' : 'posts'}; pagination is off.`;
        root.append(note);
        return root;
    },
};

export function createBlogPostsBlock(terms = []) {
    return {
        ...blogPostsBlock,
        defaults: { ...blogPostsBlock.defaults, categoryId: null, tagId: null },
        fields: [
            ...blogPostsBlock.fields,
            ...['category', 'tag'].map((type) => ({
                key: type + 'Id',
                label: type === 'category' ? 'Category filter' : 'Tag filter',
                type: 'select',
                options: [
                    { value: null, label: 'All ' + (type === 'category' ? 'categories' : 'tags') },
                    ...terms.filter((term) => term.type === type).map((term) => ({ value: term.id, label: term.name })),
                ],
            })),
        ],
    };
}
