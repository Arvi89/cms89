import { mount } from 'svelte';
import { createMediaClient } from './media-client.js';
import '../editor/styles.js';
import './page-editor.css';
import './media-library.css';
import './site-navigation.css';

async function mountWidget(target, component, props) {
    try {
        const { default: Widget } = await component;
        target.replaceChildren();
        mount(Widget, { target, props });
    } catch (error) {
        const notice = document.createElement('p');
        notice.setAttribute('role', 'alert');
        notice.textContent = 'This control could not load. Reload the page to try again.';
        target.append(notice);
        console.error(error);
    }
}

const pageTarget = document.querySelector('[data-editor-config]');
if (pageTarget) {
    const config = JSON.parse(pageTarget.dataset.editorConfig);
    mountWidget(pageTarget, import('./PageEditor.svelte'), { config });
}

const mediaTarget = document.querySelector('[data-media-config]');
if (mediaTarget) {
    const config = JSON.parse(mediaTarget.dataset.mediaConfig);
    mountWidget(mediaTarget, import('./MediaWorkspace.svelte'), { config, media: createMediaClient(config) });
}

const navigationTarget = document.querySelector('[data-navigation-config]');
if (navigationTarget) {
    const config = JSON.parse(navigationTarget.dataset.navigationConfig);
    mountWidget(navigationTarget, import('./SiteNavigation.svelte'), { config });
}

for (const target of document.querySelectorAll('[data-document-field]')) {
    const field = document.getElementById(target.dataset.documentField);
    if (!field) continue;
    const config = JSON.parse(target.dataset.documentConfig);
    mountWidget(target, import('./InlineDocumentField.svelte'), { field, config });
}

for (const target of document.querySelectorAll('[data-site-image-field]')) {
    const field = document.getElementById(target.dataset.siteImageField);
    if (!field) continue;
    const config = JSON.parse(target.dataset.siteImageConfig);
    const label = target.dataset.siteImageLabel;
    mountWidget(target, import('./SiteImageField.svelte'), { field, config, label });
}
for (const target of document.querySelectorAll('[data-site-links-field]')) {
    const field = document.getElementById(target.dataset.siteLinksField);
    if (!field) continue;
    mountWidget(target, import('./SiteLinksField.svelte'), { field });
}
