import { mount } from 'svelte';
import PageEditor from './PageEditor.svelte';
import InlineDocumentField from './InlineDocumentField.svelte';
import MediaWorkspace from './MediaWorkspace.svelte';
import SiteNavigation from './SiteNavigation.svelte';
import SiteImageField from './SiteImageField.svelte';
import SiteLinksField from './SiteLinksField.svelte';
import { createMediaClient } from './media-client.js';
import '../editor/styles.js';
import './page-editor.css';
import './media-library.css';
import './site-navigation.css';

const pageTarget = document.querySelector('[data-editor-config]');
if (pageTarget) {
    const config = JSON.parse(pageTarget.dataset.editorConfig);
    pageTarget.replaceChildren();
    mount(PageEditor,{target:pageTarget,props:{config}});
}

const mediaTarget = document.querySelector('[data-media-config]');
if (mediaTarget) {
    const config = JSON.parse(mediaTarget.dataset.mediaConfig);
    mediaTarget.replaceChildren();
    mount(MediaWorkspace,{target:mediaTarget,props:{config,media:createMediaClient(config)}});
}

const navigationTarget = document.querySelector('[data-navigation-config]');
if (navigationTarget) {
    const config = JSON.parse(navigationTarget.dataset.navigationConfig);
    navigationTarget.replaceChildren();
    mount(SiteNavigation,{target:navigationTarget,props:{config}});
}

for (const target of document.querySelectorAll('[data-document-field]')) {
    const field = document.getElementById(target.dataset.documentField);
    if (!field) continue;
    const config = JSON.parse(target.dataset.documentConfig);
    target.replaceChildren();
    mount(InlineDocumentField,{target,props:{field,config}});
}

for (const target of document.querySelectorAll('[data-site-image-field]')) {
    const field=document.getElementById(target.dataset.siteImageField);
    if (!field) continue;
    const config=JSON.parse(target.dataset.siteImageConfig);
    const label=target.dataset.siteImageLabel;
    target.replaceChildren();
    mount(SiteImageField,{target,props:{field,config,label}});
}
for (const target of document.querySelectorAll('[data-site-links-field]')) {
    const field=document.getElementById(target.dataset.siteLinksField);
    if (!field) continue;
    target.replaceChildren();
    mount(SiteLinksField,{target,props:{field}});
}
