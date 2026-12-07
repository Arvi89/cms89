import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Window } from 'happy-dom';

const read = (path) => readFileSync(new URL('../../' + path, import.meta.url), 'utf8');
const themes = {
    evergreen: ['', 'reading', ''],
    editorial: ['', 'reading', ''],
    atlas: ['atlas-site', 'atlas-document', ''],
    mosaic: ['mosaic-shell mosaic-site', 'mosaic-post', ''],
    folio: ['folio-site', 'folio-post', 'folio-post-image'],
};

function presentation(t, name, width) {
    const window = new Window({ width, height: 900 });
    t.after(() => window.close());
    const { document } = window;
    const manifest = JSON.parse(read('packages/cms/themes/' + name + '/theme.json'));
    const styles = [
        'packages/cms/public/foundation.css',
        'packages/cms/public/site.css',
        'packages/cms/public/document.css',
        ...manifest.styles.map((path) => 'packages/cms/themes/' + name + '/' + path),
    ];
    document.head.innerHTML = styles.map((path) => '<style>' + read(path) + '</style>').join('');
    document.body.className = 'public-layout theme-' + name;
    const [shell, article, featured] = themes[name];
    document.body.innerHTML =
        '<main class="' +
        shell +
        '"><article class="' +
        article +
        '">' +
        '<div class="' +
        featured +
        '"><figure class="blog-featured-image">' +
        '<img src="/portrait.jpg" width="1200" height="2400" alt="Portrait">' +
        '<figcaption>A caption outside the crop</figcaption></figure></div>' +
        '<div class="page-content rich-document"><figure class="content-image" data-rotation="90" style="--image-width:50%">' +
        '<div class="image-frame has-dimensions" style="--image-aspect:1/2;--image-ratio:.5">' +
        '<img src="/inline.jpg" width="1200" height="2400" alt="Rotated inline image"></div>' +
        '<figcaption>An inline caption</figcaption></figure></div></article></main>';
    return (selector) => window.getComputedStyle(document.querySelector(selector));
}

for (const name of Object.keys(themes)) {
    for (const [width, cap] of [
        [1440, '420px'],
        [390, '260px'],
    ]) {
        test(name + ' keeps portrait featured headers cropped and bounded at ' + width + 'px', (t) => {
            const style = presentation(t, name, width);
            assert.equal(style('.blog-featured-image>img').objectFit, 'cover');
            assert.equal(style('.blog-featured-image>img').maxHeight, cap);
            assert.notEqual(style('.blog-featured-image>figcaption').display, 'none');
            assert.equal(style('.blog-featured-image>figcaption').maxHeight, '');
            // Presentation of a featured header must not alter saved content-image placements.
            assert.equal(style('.content-image').width, '50%');
            assert.equal(style('.content-image img').height, 'auto');
            assert.equal(style('.content-image img').maxHeight, '');
            assert.match(style('.content-image img').transform, /rotate\(90deg\)/);
        });
    }
}
