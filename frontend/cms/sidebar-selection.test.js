import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
    normalizeSidebar,
    sidebarSelectionKey,
    sidebarForRegion,
    updateSidebarRegion,
    unavailableSidebarAreas,
} from './sidebar-selection.js';
test('sidebar preference normalization preserves valid unavailable references without caller mutation', () => {
    const choice = { variationId: 'a'.repeat(32), area: 'mainSidebar', theme: 'editorial', mode: 'variation' };
    assert.deepEqual(normalizeSidebar(choice), {
        mode: 'variation',
        theme: 'editorial',
        area: 'mainSidebar',
        variationId: 'a'.repeat(32),
    });
    const result = normalizeSidebar(choice);
    result.area = 'another';
    assert.equal(choice.area, 'mainSidebar');
    assert.deepEqual(normalizeSidebar({ mode: 'default' }), []);
    for (const invalid of [
        null,
        'none',
        { mode: 'none' },
        { mode: 'variation', theme: '../x', area: 'mainSidebar', variationId: 'a'.repeat(32) },
        { mode: 'none', theme: 'editorial', area: 'mainSidebar', unexpected: true },
    ])
        assert.deepEqual(normalizeSidebar(invalid), []);
});
test('sidebar selector only maps currently allowed theme choices', () => {
    const none = { mode: 'none', theme: 'editorial', area: 'mainSidebar' };
    const variation = { ...none, mode: 'variation', variationId: 'a'.repeat(32) };
    const options = {
        supported: true,
        theme: 'editorial',
        area: 'mainSidebar',
        allowNone: true,
        allowVariations: true,
        variations: [{ id: variation.variationId }],
    };
    assert.equal(sidebarSelectionKey([], options), 'default');
    assert.equal(sidebarSelectionKey(none, options), 'none');
    assert.equal(sidebarSelectionKey(variation, options), variation.variationId);
    assert.equal(sidebarSelectionKey(none, { ...options, allowNone: false }), 'unavailable');
    assert.equal(sidebarSelectionKey(variation, { ...options, theme: 'another' }), 'unavailable');
    assert.equal(sidebarSelectionKey(variation, { ...options, variations: [] }), 'unavailable');
    assert.equal(
        sidebarSelectionKey({ ...variation, area: 'postSidebar' }, { ...options, aliases: ['postSidebar'] }),
        variation.variationId,
    );
});

test('multi-region normalization is stable and rejects malformed envelopes without mutating callers', () => {
    const left = { mode: 'none', theme: 'mosaic', area: 'navigationRail' };
    const right = { mode: 'variation', theme: 'mosaic', area: 'discoveryRail', variationId: 'b'.repeat(32) };
    const original = { areas: { navigationRail: left, discoveryRail: right } };
    const normalized = normalizeSidebar(original);
    assert.deepEqual(Object.keys(normalized.areas), ['discoveryRail', 'navigationRail']);
    normalized.areas.navigationRail.theme = 'changed';
    assert.equal(original.areas.navigationRail.theme, 'mosaic');
    assert.deepEqual(normalizeSidebar({ areas: {} }), []);
    for (const invalid of [
        { areas: [], extra: true },
        { areas: { left: { ...left, area: 'wrong' } } },
        { areas: { navigationRail: { areas: { navigationRail: left } } } },
        { areas: Object.fromEntries(Array.from({ length: 9 }, (_, i) => ['area' + i, { ...left, area: 'area' + i }])) },
    ])
        assert.deepEqual(normalizeSidebar(invalid), []);
});
test('updating or resetting one region preserves the other region and unavailable saved areas', () => {
    const left = { area: 'navigationRail', aliases: ['oldNavigation'] };
    const right = { mode: 'variation', theme: 'mosaic', area: 'discoveryRail', variationId: 'b'.repeat(32) };
    const stale = { mode: 'none', theme: 'old-theme', area: 'retiredRail' };
    const stored = { areas: { discoveryRail: right, retiredRail: stale } };
    const changed = updateSidebarRegion(stored, left, { mode: 'none', theme: 'mosaic', area: 'navigationRail' }, true);
    assert.deepEqual(changed.areas.discoveryRail, right);
    assert.deepEqual(changed.areas.retiredRail, stale);
    assert.deepEqual(unavailableSidebarAreas(changed, [left, { area: 'discoveryRail' }]), ['retiredRail']);
    const reset = updateSidebarRegion(changed, left, [], true);
    assert.deepEqual(reset, stored);
    const alias = { mode: 'none', theme: 'mosaic', area: 'oldNavigation' };
    assert.deepEqual(sidebarForRegion({ areas: { oldNavigation: alias } }, left), alias);
    assert.deepEqual(updateSidebarRegion({ areas: { oldNavigation: alias } }, left, [], true), []);
});
test('legacy flat choices bind to their matching region and become maps only when another region changes', () => {
    const right = { mode: 'none', theme: 'mosaic', area: 'discoveryRail' };
    const regions = [{ area: 'discoveryRail' }, { area: 'navigationRail' }];
    assert.deepEqual(sidebarForRegion(right, regions[0]), right);
    assert.deepEqual(sidebarForRegion(right, regions[1]), []);
    const left = { mode: 'none', theme: 'mosaic', area: 'navigationRail' };
    assert.deepEqual(updateSidebarRegion(right, regions[1], left, true), {
        areas: { discoveryRail: right, navigationRail: left },
    });
    assert.deepEqual(updateSidebarRegion(right, regions[0], [], false), []);
});

test('adding a ninth region rejects the change instead of resetting existing exceptions', () => {
    const stored = {
        areas: Object.fromEntries(
            Array.from({ length: 8 }, (_, index) => {
                const area = 'retired' + index;
                return [area, { mode: 'none', theme: 'previous', area }];
            }),
        ),
    };
    const before = JSON.stringify(stored);
    assert.throws(
        () =>
            updateSidebarRegion(
                stored,
                { area: 'navigationRail' },
                { mode: 'none', theme: 'mosaic', area: 'navigationRail' },
                true,
            ),
        { name: 'RangeError', message: 'Remove unavailable overrides before adding another sidebar exception.' },
    );
    assert.equal(JSON.stringify(stored), before);
    assert.equal(Object.keys(normalizeSidebar(stored).areas).length, 8);
});
