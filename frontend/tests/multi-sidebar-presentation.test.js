import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Window } from 'happy-dom';

function layout(t, width) {
    const window = new Window({ width, height: 900 });
    t.after(() => window.close());
    const { document } = window;
    document.head.innerHTML = [
        'packages/cms/public/foundation.css',
        'packages/cms/public/site.css',
        'packages/cms/themes/mosaic/assets/theme.css',
    ]
        .map((path) => '<style>' + readFileSync(new URL('../../' + path, import.meta.url), 'utf8') + '</style>')
        .join('');
    document.body.className = 'public-layout theme-mosaic';
    document.body.innerHTML =
        '<div class="mosaic-shell"><main class="mosaic-main has-navigation has-discovery">' +
        '<div class="mosaic-main-column">Article</div>' +
        '<aside class="mosaic-sidebar mosaic-navigation-rail"><div class="theme-area"><section>Topics</section></div></aside>' +
        '<aside class="mosaic-sidebar mosaic-discovery"><div class="theme-area"><section>Recent posts</section></div></aside>' +
        '</main></div>';
    return (selector) => window.getComputedStyle(document.querySelector(selector));
}
const columns = (style) => (style.gridTemplateColumns.match(/minmax\([^)]+\)|[0-9.]+(?:px|fr|%)/g) || []).length;

test('Mosaic places independent sidebars around the reading column on a wide screen', (t) => {
    const style = layout(t, 1440);
    assert.equal(style('.mosaic-main').display, 'grid');
    assert.equal(columns(style('.mosaic-main')), 3);
    assert.equal(style('.mosaic-navigation-rail').gridColumn, '1');
    assert.equal(style('.mosaic-main-column').gridColumn, '2');
    assert.equal(style('.mosaic-discovery').gridColumn, '3');
});
test('Mosaic preserves reading width by moving navigation below the article on intermediate screens', (t) => {
    const style = layout(t, 1000);
    assert.equal(style('.mosaic-main').display, 'grid');
    assert.equal(columns(style('.mosaic-main')), 2);
    assert.equal(style('.mosaic-main-column').gridColumn, '1');
    assert.equal(style('.mosaic-discovery').gridColumn, '2');
    assert.equal(style('.mosaic-navigation-rail').gridColumn.replace(/\s/g, ''), '1/-1');
    assert.equal(style('.mosaic-navigation-rail').gridRow, '2');
});
test('Mosaic stacks both sidebars and their widgets into normal document flow on phones', (t) => {
    const style = layout(t, 390);
    assert.equal(style('.mosaic-main').display, 'block');
    assert.equal(style('.mosaic-navigation-rail').borderRightWidth, '0px');
    assert.equal(style('.mosaic-discovery').borderLeftWidth, '0px');
    for (const area of ['.mosaic-navigation-rail>.theme-area', '.mosaic-discovery>.theme-area']) {
        assert.equal(columns(style(area)), 1);
    }
});
