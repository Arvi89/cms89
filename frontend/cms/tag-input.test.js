import { after, afterEach, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { compileModule, createTestDom } from '../tests/helpers/svelte.js';

const tag = (id, name) => ({ id: id.repeat(32), type: 'tag', name, slug: name.toLowerCase().replaceAll(' ', '-') });
const symfony = tag('a', 'Symfony'),
    svelteTag = tag('b', 'Svelte');
const mounted = new Set();
const settle = () => new Promise((resolve) => setTimeout(resolve, 20));
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
let window, mountInput, compiled, dom;

function deferred() {
    let resolve, reject;
    const promise = new Promise((done, fail) => {
        resolve = done;
        reject = fail;
    });
    return { promise, resolve, reject };
}
function create(options = {}) {
    const target = window.document.createElement('div');
    window.document.body.append(target);
    const added = [],
        removed = [];
    let api;
    let values = { terms: [symfony, svelteTag], selectedIds: [], disabled: false, ...options };
    api = mountInput(target, {
        ...values,
        onadd: (term) => {
            added.push(term);
            values = {
                ...values,
                terms: [...new Map([...values.terms, term].map((item) => [item.id, item])).values()],
                selectedIds: [...new Set([...values.selectedIds, term.id])],
            };
            api.configure(values);
        },
        onremove: (id) => {
            removed.push(id);
            values = { ...values, selectedIds: values.selectedIds.filter((value) => value !== id) };
            api.configure(values);
        },
    });
    const handle = { target, api };
    mounted.add(handle);
    return {
        target,
        added,
        removed,
        handle,
        get input() {
            return target.querySelector('[role=combobox]');
        },
        configure(props) {
            values = { ...values, ...props };
            api.configure(values);
        },
    };
}
async function destroy(handle) {
    await handle.api.destroy();
    mounted.delete(handle);
    handle.target.remove();
}
async function type(handle, value) {
    handle.input.focus();
    handle.input.value = value;
    handle.input.dispatchEvent(new window.Event('input', { bubbles: true }));
    await settle();
}
function key(handle, value, options = {}) {
    const event = new window.KeyboardEvent('keydown', { key: value, bubbles: true, cancelable: true, ...options });
    handle.input.dispatchEvent(event);
    return event;
}
const optionText = (handle) => [...handle.target.querySelectorAll('[role=option]')].map((item) => item.textContent);

before(async () => {
    const harness = resolve('frontend/cms/__tag-input-test.svelte');
    const component = pathToFileURL(resolve('frontend/cms/TagInput.svelte')).pathname;
    compiled = await compileModule({
        source: [
            "import { mount, unmount, flushSync } from 'svelte';",
            'import Harness from ' + JSON.stringify(harness) + ';',
            'export function mountInput(target,props){const component=mount(Harness,{target});flushSync();component.configure(props);flushSync();return{configure:props=>{component.configure(props);flushSync();},destroy:()=>unmount(component)};}',
        ].join('\n'),
        plugins: [
            {
                name: 'tag-input-test-harness',
                resolveId: (id) => (id === harness ? harness : null),
                load: (id) =>
                    id === harness
                        ? '<script>import TagInput from ' +
                          JSON.stringify(component) +
                          ';let values=$state({});export function configure(props){values={...values,...props};}</script><TagInput {...values}/>'
                        : null,
            },
        ],
    });
    dom = createTestDom('https://cms.test/admin/editor/posts/new');
    window = dom.window;
    ({ mountInput } = await compiled.load());
});
afterEach(async () => {
    for (const handle of [...mounted]) await destroy(handle);
});
after(async () => {
    try {
        await dom?.cleanup();
    } finally {
        await compiled?.cleanup();
    }
});

test('existing tags are searchable and keyboard-selected while selected chips follow assignment order', async () => {
    const category = { id: 'c'.repeat(32), type: 'category', name: 'Guides' };
    const handle = create({ terms: [symfony, category, svelteTag], selectedIds: [category.id, svelteTag.id] });
    assert.deepEqual(
        [...handle.target.querySelectorAll('.tag-input-chip span')].map((item) => item.textContent),
        ['Svelte'],
    );
    await type(handle, '  sYmF  ');
    assert.deepEqual(optionText(handle), ['Symfony']);
    assert.equal(handle.input.getAttribute('aria-expanded'), 'true');
    assert.ok(handle.input.getAttribute('aria-activedescendant'));
    assert.equal(key(handle, 'Enter').defaultPrevented, true);
    await settle();
    assert.deepEqual(handle.added, [symfony]);
    assert.deepEqual(
        [...handle.target.querySelectorAll('.tag-input-chip span')].map((item) => item.textContent),
        ['Svelte', 'Symfony'],
    );
    assert.equal(handle.input.value, '');
    handle.target.querySelector('[aria-label="Remove tag Svelte"]').click();
    await settle();
    assert.deepEqual(handle.removed, [svelteTag.id]);
    assert.deepEqual(
        [...handle.target.querySelectorAll('.tag-input-chip span')].map((item) => item.textContent),
        ['Symfony'],
    );
});

test('creating a normalized tag is deliberate and a pending request cannot be submitted twice', async () => {
    const pending = deferred(),
        calls = [];
    const handle = create({
        oncreate: (value, options) => {
            calls.push({ value, signal: options.signal });
            return pending.promise;
        },
    });
    await type(handle, '  New   ideas, together  ');
    assert.match(optionText(handle).join(' '), /Create tag “New ideas, together”/);
    handle.input.dispatchEvent(new window.FocusEvent('focusout', { bubbles: true, relatedTarget: null }));
    await settle();
    assert.equal(calls.length, 0, 'blur never creates a tag');
    handle.input.focus();
    handle.input.dispatchEvent(new window.FocusEvent('focus', { bubbles: false }));
    await settle();
    key(handle, 'Enter');
    await settle();
    assert.equal(calls.length, 1);
    assert.equal(calls[0].value, 'New ideas, together');
    assert.equal(handle.input.readOnly, true);
    key(handle, 'Enter');
    await settle();
    assert.equal(calls.length, 1);
    const created = tag('d', 'New ideas, together');
    pending.resolve(created);
    await settle();
    assert.deepEqual(handle.added, [created]);
    assert.equal(handle.input.value, '');
    assert.equal(handle.input.readOnly, false);
});

test('creation errors retain the typed name and can be retried without leaving the editor', async () => {
    let count = 0;
    const created = tag('e', 'Fresh topic');
    const handle = create({
        oncreate: async () => {
            if (++count === 1) throw new Error('Connection lost. Retry.');
            return created;
        },
    });
    await type(handle, 'Fresh topic');
    key(handle, 'Enter');
    await settle();
    assert.match(handle.target.querySelector('[role=alert]').textContent, /Connection lost/);
    assert.equal(handle.input.value, 'Fresh topic');
    key(handle, 'Enter');
    await settle();
    assert.equal(count, 2);
    assert.deepEqual(handle.added, [created]);
    assert.equal(handle.target.querySelector('[role=alert]'), null);
});

test('remote results ignore stale queries, keep local matches immediate and reuse existing choices', async () => {
    const calls = [];
    const handle = create({
        onsearch: (value, options) => {
            const request = deferred();
            calls.push({ value, signal: options.signal, ...request });
            return request.promise;
        },
        oncreate: async () => {
            throw new Error('Unexpected creation');
        },
    });
    await type(handle, 'Sym');
    assert.ok(optionText(handle).includes('Symfony'));
    assert.ok(!optionText(handle).some((text) => text.includes('Create tag')));
    await delay(220);
    await type(handle, 'Other');
    await delay(220);
    assert.equal(calls.length, 2);
    assert.equal(calls[0].signal.aborted, true);
    calls[0].resolve([tag('f', 'Old result')]);
    await settle();
    assert.ok(!optionText(handle).includes('Old result'));
    const existing = tag('9', 'Other');
    calls[1].resolve([existing]);
    await settle();
    assert.deepEqual(optionText(handle), ['Other']);
    key(handle, 'Enter');
    await settle();
    assert.deepEqual(handle.added, [existing]);
});

test('Escape preserves input and modifier/composition keys never add a tag', async () => {
    const handle = create({ oncreate: async () => tag('e', 'Fresh') });
    await type(handle, 'Fresh');
    for (const options of [
        { isComposing: true },
        { ctrlKey: true },
        { metaKey: true },
        { altKey: true },
        { shiftKey: true },
    ])
        assert.equal(key(handle, 'Enter', options).defaultPrevented, false);
    assert.equal(handle.added.length, 0);
    assert.equal(key(handle, 'Escape').defaultPrevented, true);
    await settle();
    assert.equal(handle.input.value, 'Fresh');
    assert.equal(handle.input.getAttribute('aria-expanded'), 'false');
    await type(handle, 'Fresh');
    key(handle, 'ArrowDown');
    await settle();
    assert.ok(handle.input.getAttribute('aria-activedescendant'));
});

test('the combined topic cap blocks additions while leaving selected tags removable', async () => {
    const categories = Array.from({ length: 49 }, (_, i) => (i + 100).toString(16).padStart(32, '0'));
    const handle = create({ selectedIds: [...categories, symfony.id], oncreate: async () => tag('e', 'Fresh') });
    assert.equal(handle.input.disabled, true);
    assert.equal(handle.target.querySelector('[aria-label="Remove tag Symfony"]').disabled, false);
    handle.target.querySelector('[aria-label="Remove tag Symfony"]').click();
    await settle();
    assert.equal(handle.input.disabled, false);
    await type(handle, 'Svelte');
    key(handle, 'Enter');
    await settle();
    assert.deepEqual(handle.added, [svelteTag]);
    assert.equal(handle.input.disabled, true);
});

test('parent locking and unmount cancel requests and late results cannot add tags', async () => {
    const createRequest = deferred();
    let createSignal;
    const handle = create({
        oncreate: (_value, { signal }) => {
            createSignal = signal;
            return createRequest.promise;
        },
    });
    await type(handle, 'Fresh');
    key(handle, 'Enter');
    await settle();
    handle.configure({ disabled: true });
    await settle();
    assert.equal(createSignal.aborted, true);
    createRequest.resolve(tag('e', 'Fresh'));
    await settle();
    assert.equal(handle.added.length, 0);
    assert.equal(handle.input.value, 'Fresh');
    handle.configure({ disabled: false });
    const searchRequest = deferred();
    let searchSignal;
    handle.configure({
        onsearch: (_value, { signal }) => {
            searchSignal = signal;
            return searchRequest.promise;
        },
    });
    await type(handle, 'Another');
    await delay(220);
    await destroy(handle.handle);
    assert.equal(searchSignal.aborted, true);
    searchRequest.resolve([tag('f', 'Another')]);
    await settle();
    assert.equal(handle.added.length, 0);
});

test('an already selected exact name cannot create a duplicate tag', async () => {
    let creates = 0;
    const handle = create({
        selectedIds: [symfony.id],
        oncreate: async () => {
            creates++;
            return symfony;
        },
    });
    await type(handle, '  SYMFONY  ');
    assert.deepEqual(optionText(handle), []);
    assert.match(handle.target.querySelector('[role=status]').textContent, /already selected/);
    key(handle, 'Enter');
    await settle();
    assert.equal(creates, 0);
    assert.equal(handle.added.length, 0);
});
