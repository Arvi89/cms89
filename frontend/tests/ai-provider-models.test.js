import { test } from 'node:test';
import assert from 'node:assert/strict';
import { setImmediate } from 'node:timers/promises';
import { readFileSync } from 'node:fs';
import { Window } from 'happy-dom';

const source = readFileSync(new URL('../../packages/cms/public/cms.js', import.meta.url), 'utf8');

// As ProviderChoiceType sends them in data-ai-model-messages.
const english = {
    missing: 'Save an API key for this provider to load its models.',
    denied: 'This API key could not list models. Check its permissions or save a replacement key.',
    ready: 'Choose from models available to the saved API key.',
    empty: 'This account lists no compatible models.',
    refresh: 'Models for this provider load from its saved API key.',
    unavailable: 'The model list could not be loaded. Use Refresh models to try again.',
    loading: 'Loading models for %provider%…',
    refreshing: 'Refreshing models for %provider%…',
    refreshed: 'Models refreshed. %help%',
    refreshFailed: 'Models could not be refreshed. Your choices are still here. Try Refresh models again.',
    savedAbsent: 'The saved model %model% is absent from the returned list.',
    replace: 'Models refreshed. Choose a replacement for %model%.',
    saved: '%model% (saved)',
};

function setupPicker(t, states = {}, messages = english) {
    const window = new Window({ url: 'https://cms.test/admin/plugins/editorial-review' });
    t.after(() => window.close());
    const { document } = window;
    const requests = [];
    window.fetch = (url, options) =>
        new Promise((resolve) => {
            requests.push({ url, options, resolve });
        });
    document.body.innerHTML = `<form>
        <textarea name="rules">Original rules</textarea>
        <input name="processing" value="request">
        <select data-ai-provider>
            <option value="openai" data-ai-model-help="Choose from models available to the saved API key." data-ai-model-state="${states.openai ?? 'ready'}">OpenAI</option>
            <option value="anthropic" data-ai-model-help="Save an API key for this provider to load its models." data-ai-model-state="${states.anthropic ?? 'missing'}">Anthropic</option>
            <option value="mistral" data-ai-model-help="${states.mistral === 'refresh' ? 'Models for this provider load from its saved API key.' : 'Choose from models available to the saved API key.'}" data-ai-model-state="${states.mistral ?? 'ready'}" selected>Mistral</option>
        </select>
        <select data-ai-model name="model">
            <option value="">Choose a model</option>
            <optgroup label="OpenAI"><option value="gpt-4o-mini">gpt-4o-mini</option></optgroup>
            <optgroup label="Mistral">
                <option value="mistral-small-latest">mistral-small-latest</option>
                <option value="mistral-large-latest" selected>mistral-large-latest</option>
            </optgroup>
        </select>
        <p data-ai-model-status></p>
        <a href="/admin/ai?provider=mistral&amp;refresh=1" data-ai-model-refresh>Refresh models</a>
    </form>`;
    const provider = document.querySelector('[data-ai-provider]');
    const model = document.querySelector('[data-ai-model]');
    const status = document.querySelector('[data-ai-model-status]');
    const refresh = document.querySelector('[data-ai-model-refresh]');
    model.dataset.aiModelMessages = JSON.stringify(messages);
    provider.value = 'mistral';
    model.value = 'mistral-large-latest';
    new Function('window', 'document', source)(window, document);

    const modelIds = () => Array.from(model.options, (option) => option.value);
    const change = (field, event = 'change') => field.dispatchEvent(new window.Event(event, { bubbles: true }));
    const choose = (field, value, event) => {
        field.value = value;
        change(field, event);
    };

    const clickRefresh = () =>
        refresh.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }));
    const respond = async (index, account) => {
        requests[index].resolve({ ok: true, redirected: false, json: async () => account });
        await setImmediate();
    };
    return {
        provider,
        model,
        status,
        refresh,
        modelIds,
        change,
        choose,
        requests,
        clickRefresh,
        respond,
    };
}

test('provider switches preserve selections and refresh the selected provider', (t) => {
    const { provider, model, status, refresh, modelIds, choose } = setupPicker(t);

    assert.deepEqual(modelIds(), ['', 'mistral-small-latest', 'mistral-large-latest']);
    assert.equal(model.value, 'mistral-large-latest');
    assert.equal(status.textContent, 'Choose from models available to the saved API key.');

    choose(provider, 'openai');
    assert.deepEqual(modelIds(), ['', 'gpt-4o-mini']);
    assert.equal(model.value, '');
    assert.equal(new URL(refresh.href).searchParams.get('provider'), 'openai');
    assert.equal(new URL(refresh.href).searchParams.get('refresh'), '1');
    choose(model, 'gpt-4o-mini');

    choose(provider, 'anthropic');
    assert.deepEqual(modelIds(), ['']);
    assert.equal(model.value, '');
    assert.equal(status.textContent, 'Save an API key for this provider to load its models.');

    choose(provider, 'mistral');
    assert.equal(model.value, 'mistral-large-latest');
    choose(provider, 'openai');
    assert.equal(model.value, 'gpt-4o-mini');
});

test('refresh updates the compatible list without replacing fields or a still-compatible selection', async (t) => {
    const { model, status, refresh, modelIds, choose, requests, clickRefresh, respond } = setupPicker(t);
    const rules = model.form.elements.namedItem('rules');
    const processing = model.form.elements.namedItem('processing');
    choose(rules, 'An unsaved rule to keep', 'input');
    choose(processing, 'background');
    const navigationAllowed = clickRefresh();

    assert.equal(navigationAllowed, false);
    assert.match(status.textContent, /^Refreshing models for Mistral/);
    assert.equal(refresh.getAttribute('aria-disabled'), 'true');
    clickRefresh();
    assert.equal(requests.length, 1);
    assert.equal(new URL(requests[0].url).searchParams.get('provider'), 'mistral');
    assert.equal(requests[0].options.headers.Accept, 'application/json');

    choose(model, 'mistral-small-latest');
    await respond(0, { status: 'ready', models: ['mistral-small-latest', 'mistral-medium-latest'] });

    assert.deepEqual(modelIds(), ['', 'mistral-small-latest', 'mistral-medium-latest']);
    assert.equal(model.value, 'mistral-small-latest');
    assert.equal(model.form.elements.namedItem('rules'), rules);
    assert.equal(rules.value, 'An unsaved rule to keep');
    assert.equal(processing.value, 'background');
    assert.match(status.textContent, /^Models refreshed/);
    assert.equal(refresh.hasAttribute('aria-disabled'), false);
});

test('refresh failures retain the last list for retry and report a model removed by a successful refresh', async (t) => {
    const { model, status, modelIds, clickRefresh, respond } = setupPicker(t);

    clickRefresh();
    await respond(0, { status: 'unavailable', models: [] });
    assert.deepEqual(modelIds(), ['', 'mistral-small-latest', 'mistral-large-latest']);
    assert.equal(model.value, 'mistral-large-latest');
    assert.match(status.textContent, /Try Refresh models again/);

    clickRefresh();
    await respond(1, { status: 'ready', models: ['mistral-small-latest'] });
    assert.deepEqual(modelIds(), ['', 'mistral-small-latest', 'mistral-large-latest']);
    assert.equal(model.value, 'mistral-large-latest');
    assert.match(status.textContent, /saved model mistral-large-latest is absent/);
});

test('a rejected saved key keeps only the configured choice and explains how to recover', async (t) => {
    const { model, status, modelIds, clickRefresh, respond } = setupPicker(t);

    clickRefresh();
    await respond(0, { status: 'denied', models: [] });

    assert.deepEqual(modelIds(), ['', 'mistral-large-latest']);
    assert.equal(model.value, 'mistral-large-latest');
    assert.match(status.textContent, /Check its permissions or save a replacement key/);
});

test('switching providers during a refresh ignores the earlier response', async (t) => {
    const { provider, status, modelIds, choose, requests, clickRefresh, respond } = setupPicker(t);

    clickRefresh();
    choose(provider, 'openai');
    assert.equal(requests[0].options.signal.aborted, true);
    clickRefresh();
    await respond(1, { status: 'ready', models: ['gpt-4.1-mini'] });
    await respond(0, { status: 'ready', models: ['mistral-medium-latest'] });

    assert.deepEqual(modelIds(), ['', 'gpt-4.1-mini']);
    assert.match(status.textContent, /^Models refreshed/);
    choose(provider, 'mistral');
    assert.deepEqual(modelIds(), ['', 'mistral-small-latest', 'mistral-large-latest']);
});

test('a provider whose models are not loaded yet loads them by itself', async (t) => {
    const { provider, model, status, refresh, modelIds, choose, requests, respond } = setupPicker(t, {
        mistral: 'refresh',
    });

    assert.equal(requests.length, 1);
    assert.equal(new URL(requests[0].url).searchParams.get('provider'), 'mistral');
    assert.match(status.textContent, /^Loading models for Mistral/);
    await respond(0, {
        status: 'ready',
        models: ['mistral-small-latest', 'mistral-medium-latest', 'mistral-large-latest'],
    });

    assert.deepEqual(modelIds(), ['', 'mistral-small-latest', 'mistral-medium-latest', 'mistral-large-latest']);
    assert.equal(model.value, 'mistral-large-latest');
    assert.equal(status.textContent, 'Choose from models available to the saved API key.');
    assert.equal(provider.options[provider.selectedIndex].dataset.aiModelState, 'ready');

    choose(provider, 'anthropic');
    assert.equal(refresh.hidden, true, 'Nothing to refresh without a key.');
    choose(provider, 'openai');
    choose(provider, 'mistral');
    assert.equal(requests.length, 1, 'Loaded lists are not fetched again.');
});

test('a failed automatic load explains itself and leaves retries to Refresh models', async (t) => {
    const { provider, status, refresh, choose, requests, respond, clickRefresh } = setupPicker(t, {
        mistral: 'refresh',
    });

    await respond(0, { status: 'unavailable', models: [] });
    assert.equal(status.textContent, 'The model list could not be loaded. Use Refresh models to try again.');
    assert.equal(refresh.hidden, false);

    choose(provider, 'openai');
    choose(provider, 'mistral');
    assert.equal(requests.length, 1);
    assert.match(status.textContent, /could not be loaded/);

    clickRefresh();
    assert.equal(requests.length, 2);
    assert.match(status.textContent, /^Refreshing models for Mistral/);
});

test('the picker says what it is doing in the language the server sends', async (t) => {
    const french = {
        ...english,
        ready: 'Choisissez parmi les modèles disponibles avec la clé API enregistrée.',
        loading: 'Chargement des modèles de %provider%…',
        refreshing: 'Actualisation des modèles de %provider%…',
        refreshed: 'Modèles actualisés. %help%',
        savedAbsent: 'Le modèle enregistré %model% ne figure pas dans la liste reçue.',
        saved: '%model% (enregistré)',
    };
    const { model, status, respond, clickRefresh } = setupPicker(t, { mistral: 'refresh' }, french);

    assert.equal(status.textContent, 'Chargement des modèles de Mistral…');
    await respond(0, { status: 'ready', models: ['mistral-large-latest'] });
    assert.equal(status.textContent, french.ready);
    clickRefresh();
    assert.equal(status.textContent, 'Actualisation des modèles de Mistral…');
    await respond(1, { status: 'ready', models: ['mistral-small-latest'] });
    assert.equal(
        status.textContent,
        'Modèles actualisés. ' +
            french.ready +
            ' Le modèle enregistré mistral-large-latest ne figure pas dans la liste reçue.',
    );
    assert.equal(model.selectedOptions[0].textContent, 'mistral-large-latest (enregistré)');
});

test('Remove saved key is offered only for a provider whose key is saved', (t) => {
    const window = new Window({ url: 'https://cms.test/admin/ai' });
    t.after(() => window.close());
    const { document } = window;
    document.body.innerHTML = `<form data-ai-key-form>
        <select data-ai-key-provider>
            <option value="openai">OpenAI</option>
            <option value="mistral" data-ai-key-saved selected>Mistral</option>
        </select>
        <button data-ai-key-remove>Remove saved key</button>
    </form>`;
    const provider = document.querySelector('[data-ai-key-provider]');
    const remove = document.querySelector('[data-ai-key-remove]');
    provider.value = 'mistral';
    new Function('window', 'document', source)(window, document);

    assert.equal(remove.hidden, false);
    provider.value = 'openai';
    provider.dispatchEvent(new window.Event('change', { bubbles: true }));
    assert.equal(remove.hidden, true);
});
