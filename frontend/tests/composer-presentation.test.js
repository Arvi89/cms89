import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Window } from 'happy-dom';

function presentation(t, width, editing) {
    const window = new Window({ width, height: 900 });
    t.after(() => window.close());
    const styles = editing
        ? ['frontend/editor/styles/document.css', 'frontend/editor/styles/composer.css']
        : [
              'packages/cms/public/foundation.css',
              'packages/cms/public/site.css',
              'frontend/editor/styles/document.css',
              ...JSON.parse(
                  readFileSync(new URL('../../packages/cms/themes/editorial/theme.json', import.meta.url), 'utf8'),
              ).styles.map((path) => 'packages/cms/themes/editorial/' + path),
          ];
    window.document.head.innerHTML = styles
        .map((path) => '<style>' + readFileSync(new URL('../../' + path, import.meta.url), 'utf8') + '</style>')
        .join('');
    window.document.body.className = 'theme-editorial editorial-site';
    const grid = (layout) =>
        '<div class="composer-columns" data-layout="' +
        layout +
        '">' +
        (editing ? '<div class="composer-columns-content">' : '') +
        '<div class="composer-column">News</div><div class="composer-column">Links</div>' +
        (layout === 'three' ? '<div class="composer-column">Agenda</div>' : '') +
        (editing ? '</div>' : '') +
        '</div>';
    window.document.body.innerHTML =
        '<div class="' +
        (editing ? 'ProseMirror writing-document' : 'rich-document') +
        '">' +
        ['two', 'three', 'left-wide', 'right-wide'].map(grid).join('') +
        '</div>';
    return (layout) =>
        window.getComputedStyle(
            window.document.querySelector(
                '[data-layout="' + layout + '"]' + (editing ? ' > .composer-columns-content' : ''),
            ),
        );
}
function columnWeights(style) {
    const tracks = style.gridTemplateColumns;
    const weights = Array.from(tracks.matchAll(/([\d.]+)fr\b/g), (match) => Number(match[1]));
    const repeat = tracks.match(/^repeat\((\d+),/);
    return repeat ? Array(Number(repeat[1])).fill(weights).flat() : weights;
}

for (const editing of [false, true]) {
    test((editing ? 'editor' : 'published') + ' composer keeps equal and weighted columns on wide screens', (t) => {
        const style = presentation(t, 1200, editing);
        for (const [layout, count] of [
            ['two', 2],
            ['three', 3],
        ]) {
            const weights = columnWeights(style(layout));
            assert.equal(weights.length, count);
            assert.equal(new Set(weights).size, 1, layout);
        }
        const leftWide = columnWeights(style('left-wide'));
        const rightWide = columnWeights(style('right-wide'));
        assert.equal(leftWide.length, 2);
        assert.equal(rightWide.length, 2);
        assert.ok(leftWide[0] > leftWide[1], 'left column should be wider');
        assert.ok(rightWide[1] > rightWide[0], 'right column should be wider');
    });
    test((editing ? 'editor' : 'published') + ' composer stacks every column layout on phones', (t) => {
        const style = presentation(t, 390, editing);
        for (const layout of ['two', 'three', 'left-wide', 'right-wide']) {
            assert.equal(columnWeights(style(layout)).length, 1, layout);
        }
    });
}
