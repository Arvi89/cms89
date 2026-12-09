import { after, afterEach, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { connectCaptcha, initializeCaptchas } from '../../packages/captcha/public/turnstile.js';
import { createTestDom } from './helpers/svelte.js';

let dom, window;
const settle = () => new Promise((resolve) => setTimeout(resolve, 0));
const markup = (widget = 'data-action="comment"') =>
    `<form><textarea name="body">A carefully written comment</textarea><div data-cms89-captcha><input data-captcha-token value="spent-token"><div data-captcha-widget data-site-key="public-key" ${widget}></div><p data-captcha-status role="status"></p><button type="button" data-captcha-retry hidden>Retry verification</button></div><button type="submit">Post comment</button></form>`;
function setup(widget) {
    window.document.body.innerHTML = markup(widget);
    return window.document.querySelector('[data-cms89-captcha]');
}
function provider() {
    const calls = { renders: [], resets: [], removes: [] };
    return {
        calls,
        render: (target, options) => {
            calls.renders.push({ target, options });
            return 'widget-' + calls.renders.length;
        },
        reset: (id) => calls.resets.push(id),
        remove: (id) => calls.removes.push(id),
    };
}
before(() => {
    dom = createTestDom('https://site.test/blog/post');
    window = dom.window;
    window.happyDOM.settings.disableJavaScriptFileLoading = true;
});
afterEach(() => {
    window.document.body.replaceChildren();
    window.document.head.replaceChildren();
});
after(async () => {
    await dom.cleanup();
});

test('a protected form gets an explicit widget scoped to its own action and no spent token is reused', () => {
    const container = setup(),
        api = provider();
    Object.defineProperty(container, 'clientWidth', { value: 260 });
    connectCaptcha(container, api);
    connectCaptcha(container, api);
    assert.equal(api.calls.renders.length, 1, 'initialization does not duplicate widgets');
    const { options } = api.calls.renders[0];
    assert.equal(options.action, 'comment');
    assert.equal(options.sitekey, 'public-key');
    assert.equal('language' in options, false, 'Without a page language, Turnstile follows the browser.');
    assert.equal(options.size, 'compact');
    assert.equal(options['response-field'], false);
    const input = container.querySelector('[data-captcha-token]'),
        form = container.closest('form');
    assert.equal(input.value, '');
    const empty = new window.Event('submit', { bubbles: true, cancelable: true });
    form.dispatchEvent(empty);
    assert.equal(empty.defaultPrevented, true);
    assert.equal(window.document.activeElement, container.querySelector('[data-captcha-retry]'));
    assert.equal(form.querySelector('textarea').value, 'A carefully written comment');
    options.callback('fresh-token');
    assert.equal(input.value, 'fresh-token');
    const ready = new window.Event('submit', { bubbles: true, cancelable: true });
    form.dispatchEvent(ready);
    assert.equal(ready.defaultPrevented, false);
    assert.match(container.querySelector('[role=status]').textContent, /Verification complete/);
});

test('the widget speaks the page language, with English for any message the page leaves out', () => {
    const messages = JSON.stringify({
        checking: 'Vérification en cours…',
        complete: 'Vérification terminée.',
        expired: 42,
    });
    const container = setup(`data-action="register" data-language="fr" data-messages='${messages}'`),
        api = provider();
    connectCaptcha(container, api);
    const { options } = api.calls.renders[0],
        status = container.querySelector('[role=status]');
    assert.equal(options.action, 'register');
    assert.equal(options.language, 'fr');
    assert.equal(status.textContent, 'Vérification en cours…');
    options.callback('fresh-token');
    assert.equal(status.textContent, 'Vérification terminée.');
    options['expired-callback']();
    assert.equal(status.textContent, 'Verification expired. Please complete it again.');
});

test('unreadable page messages fall back to English', () => {
    const container = setup(`data-action="contact" data-messages="not json"`),
        api = provider();
    connectCaptcha(container, api);
    api.calls.renders[0].options.callback('fresh-token');
    assert.equal(container.querySelector('[role=status]').textContent, 'Verification complete. You can send the form.');
});

test('widget appearance follows the host color scheme while unspecified themes keep provider auto mode', () => {
    for (const [scheme, expected] of [
        ['dark', 'dark'],
        ['light', 'light'],
        ['normal', 'auto'],
    ]) {
        const container = setup(),
            api = provider();
        container.style.colorScheme = scheme;
        connectCaptcha(container, api);
        assert.equal(api.calls.renders[0].options.theme, expected);
    }
});

test('expired, failed and timed-out challenges clear the token, preserve writing and can be retried', () => {
    const container = setup(),
        api = provider();
    connectCaptcha(container, api);
    const { options } = api.calls.renders[0],
        input = container.querySelector('[data-captcha-token]'),
        retry = container.querySelector('[data-captcha-retry]');
    for (const callback of ['expired-callback', 'error-callback', 'timeout-callback']) {
        options.callback('fresh-token');
        options[callback]();
        assert.equal(input.value, '');
        assert.equal(retry.hidden, false);
        assert.equal(container.closest('form').querySelector('textarea').value, 'A carefully written comment');
        retry.click();
        assert.equal(retry.hidden, true);
    }
    assert.deepEqual(api.calls.resets, ['widget-1', 'widget-1', 'widget-1']);
});

test('restoring a page from browser history refreshes a possibly spent token and recovers a disposed widget', () => {
    const container = setup(),
        api = provider();
    connectCaptcha(container, api);
    api.calls.renders[0].options.callback('token-before-navigation');
    api.reset = () => {
        throw new Error('Widget was disposed');
    };
    const event = new window.Event('pageshow');
    Object.defineProperty(event, 'persisted', { value: true });
    window.dispatchEvent(event);
    assert.equal(container.querySelector('[data-captcha-token]').value, '');
    assert.deepEqual(api.calls.removes, ['widget-1']);
    assert.equal(api.calls.renders.length, 2);
    assert.equal(container.closest('form').querySelector('textarea').value, 'A carefully written comment');
});

test('disabled or unavailable forms do not request the provider script', async () => {
    const api = provider();
    window.document.body.innerHTML = '<form><textarea>Text</textarea></form>';
    initializeCaptchas(window.document, { turnstile: api });
    window.document.body.innerHTML = '<div data-cms89-captcha data-unavailable="true"></div>';
    initializeCaptchas(window.document, { turnstile: api });
    await settle();
    assert.equal(window.document.querySelector('script'), null);
    assert.equal(api.calls.renders.length, 0);
});

test('blocked provider loading and loading timeouts offer retry without losing form text', async () => {
    const container = setup(),
        api = provider();
    let timeout;
    const browser = {
        setTimeout: (callback) => {
            timeout = callback;
            return 1;
        },
        clearTimeout: () => {},
    };
    const scripts = [];
    const append = window.document.head.append;
    window.document.head.append = (...nodes) => scripts.push(...nodes);
    initializeCaptchas(window.document, browser);
    let script = scripts.at(-1);
    assert.equal(script.src, 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit');
    script.dispatchEvent(new window.Event('error'));
    await settle();
    const retry = container.querySelector('[data-captcha-retry]');
    assert.equal(retry.hidden, false);
    assert.match(container.querySelector('[role=status]').textContent, /could not load/);
    retry.click();
    await settle();
    timeout();
    await settle();
    assert.equal(retry.hidden, false);
    assert.equal(container.closest('form').querySelector('textarea').value, 'A carefully written comment');
    retry.click();
    await settle();
    browser.turnstile = api;
    script = scripts.at(-1);
    script.dispatchEvent(new window.Event('load'));
    await settle();
    assert.equal(api.calls.renders.length, 1);
    api.calls.renders[0].options.callback('verified-after-retry');
    assert.equal(container.querySelector('[data-captcha-token]').value, 'verified-after-retry');
    window.document.head.append = append;
});
