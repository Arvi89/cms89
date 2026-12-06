import { after, afterEach, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { compileModule, createTestDom } from './helpers/svelte.js';
import { insertBlock, insertChoices } from './helpers/editor.js';

let compiled, dom, window, api;
const handles = new Set();
const settle = () => new Promise((resolve) => setTimeout(resolve, 25));
const empty = () => ({ type: 'doc', version: 1, content: [{ type: 'paragraph' }] });
const file = { src: '/media/files/' + 'a'.repeat(64) + '.pdf', name: 'guide.pdf', title: 'The guide', size: 4200 };
const video = {
    src: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    mediaId: 'b'.repeat(64) + '.vid',
    title: 'A film',
    caption: 'A caption',
};
function mount(options = {}) {
    const target = window.document.createElement('div');
    window.document.body.append(target);
    let engine;
    const handle = api.mountEditor(target, {
        initialDocument: empty(),
        onReady: (value) => {
            engine = value;
        },
        ...options,
    });
    const result = { target, engine, handle };
    handles.add(result);
    return result;
}
before(async () => {
    compiled = await compileModule({ entry: 'frontend/editor/index.js' });
    dom = createTestDom('https://embedding.test/write');
    window = dom.window;
    api = await compiled.load();
});
afterEach(async () => {
    for (const item of handles) {
        await item.handle.destroy();
        item.target.remove();
    }
    handles.clear();
    await settle();
});
after(async () => {
    try {
        await dom?.cleanup();
    } finally {
        await compiled?.cleanup();
    }
});

test('media insertion stays host-owned and the legacy image callback retains precedence', async () => {
    const standalone = mount();
    standalone.target.querySelector('button[aria-label="Insert block"]').click();
    await settle();
    const offered = insertChoices(standalone.target).map((button) => button.querySelector('strong').textContent);
    assert.ok(offered.includes('Table'));
    assert.equal(offered.includes('File'), false);
    assert.equal(offered.includes('Video'), false);
    const requests = [],
        images = [];
    const editor = mount({
        onRequestMedia: (request) => requests.push(request),
        onRequestImage: (request) => images.push(request),
    });
    const before = editor.handle.getDocument();
    await insertBlock(editor.target, 'File', settle);
    await settle();
    assert.equal(requests[0].kind, 'file');
    assert.equal(requests[0].index, null);
    assert.deepEqual(editor.handle.getDocument(), before, 'opening/cancelling the picker leaves writing intact');
    assert.equal(editor.engine.commands.command(api.insertMedia('file', file, requests[0].range)), true);
    await settle();
    assert.equal(editor.handle.getDocument().content[0].type, 'file');
    assert.equal(editor.target.querySelector('.content-file .media-card-copy strong').textContent, 'The guide');
    editor.target.querySelector('button[aria-label="Image"]').click();
    assert.equal(images.length, 1);
    assert.equal(requests.length, 1);
});
test('slash video insertion consumes its prompt only on commit and has no live iframe in the writing canvas', async () => {
    const requests = [];
    const editor = mount({ onRequestMedia: (request) => requests.push(request) });
    editor.engine.commands.focus();
    editor.engine.commands.insertContent('/video');
    await settle();
    const choice = [...editor.target.querySelectorAll('.action-picker button')].find((button) =>
        button.textContent.includes('Video'),
    );
    assert.ok(choice);
    choice.click();
    await settle();
    assert.equal(requests[0].kind, 'video');
    assert.equal(editor.handle.getDocument().content[0].content[0].text, '/video');
    assert.equal(editor.engine.commands.command(api.insertMedia('video', video, requests[0].range)), true);
    await settle();
    assert.equal(editor.handle.getDocument().content[0].type, 'video');
    assert.equal(editor.handle.getDocument().content[1].type, 'paragraph');
    assert.equal(editor.target.querySelector('iframe'), null);
    assert.equal(editor.target.querySelector('.content-video strong').textContent, 'A film');
    assert.match(editor.target.querySelector('.content-video small').textContent, /YouTube/);
    editor.engine.commands.undo();
    assert.equal(editor.handle.getDocument().content[0].content[0].text, '/video');
});
test('pasting a supported video on an empty root paragraph opens a reusable-media request without changing content', async () => {
    const requests = [];
    const editor = mount({ onRequestMedia: (request) => requests.push(request) });
    const before = editor.handle.getDocument();
    const paste = (text) =>
        !!editor.engine.view.someProp('handlePaste', (handler) =>
            handler(editor.engine.view, { clipboardData: { getData: (type) => (type === 'text/plain' ? text : '') } }),
        );
    assert.equal(paste('https://player.vimeo.com/video/123456789?h=ABCDEF1234'), true);
    assert.equal(requests[0].sourceUrl, 'https://vimeo.com/123456789/abcdef1234');
    assert.deepEqual(editor.handle.getDocument(), before);
    assert.equal(paste('https://evil.test/watch?v=dQw4w9WgXcQ'), false);
    editor.engine.commands.insertContent('Existing words');
    assert.equal(paste('https://youtu.be/dQw4w9WgXcQ'), false);
    assert.equal(requests.length, 1);
});
test('safe generated file/video clipboard markup round-trips while arbitrary iframes are ignored', async () => {
    const policy = (src) => /^\/media\/files\/[a-f0-9]{64}\.pdf$/.test(src);
    const source = mount({
        isFileSource: policy,
        initialDocument: {
            type: 'doc',
            version: 1,
            content: [
                { type: 'file', attrs: file },
                { type: 'video', attrs: video },
            ],
        },
    });
    const html = source.engine.getHTML();
    const target = mount({ isFileSource: policy });
    target.engine.commands.setContent(html);
    const copied = target.handle.getDocument();
    assert.equal(copied.content[0].attrs.src, file.src);
    assert.equal(copied.content[1].attrs.mediaId, video.mediaId);
    assert.equal(copied.content[1].attrs.caption, 'A caption');
    assert.equal(target.target.querySelector('iframe'), null);
    target.engine.commands.setContent('<iframe src="https://evil.test/embed/123"></iframe>');
    assert.ok(target.handle.getDocument().content.every((node) => node.type !== 'video'));
});
