import { after, afterEach, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { compileComponent, createTestDom } from '../tests/helpers/svelte.js';

const document={version:1,type:'doc',content:[{type:'paragraph',content:[{type:'text',text:'Saved block'}]}]};
const mounted=new Set();
const settle=()=>new Promise(resolve=>setTimeout(resolve,20));
let window, mountDialog, compiled, dom;

function deferred() {
    let resolve;
    const promise=new Promise(done=>{resolve=done;});
    return {promise,resolve};
}
function response(body) {
    return {ok:true,redirected:false,json:async()=>body};
}
function create(mode='insert') {
    const target=window.document.createElement('div');
    window.document.body.append(target);
    const pending=deferred();
    let signal, reads=0, closed=0;
    installFetch((url,options)=>{
        if (String(url).includes('/patterns?')) return Promise.resolve(response({items:[{id:'a'.repeat(32),name:'Reusable intro',blocks:1}],total:1}));
        signal=options.signal;
        return pending.promise;
    });
    const dispose=mountDialog(target,{
        config:{patternsUrl:'/patterns',patternsAdminUrl:'/manage-patterns',csrf:'csrf-token'},
        editor:{get isEditable(){reads++;return false;}},
        request:{mode,document},
        onclose:()=>{closed++;},
    });
    const handle={target,dispose};
    mounted.add(handle);
    return {target,pending,get signal(){return signal;},get reads(){return reads;},get closed(){return closed;},handle};
}
function installFetch(fetch) {
    globalThis.fetch=fetch;
    window.fetch=fetch;
}
async function destroy(handle) {
    await handle.dispose();
    mounted.delete(handle);
    handle.target.remove();
}

before(async()=>{
    compiled=await compileComponent('frontend/cms/PatternDialog.svelte');
    dom=createTestDom('https://cms.test/admin/editor/new');
    window=dom.window;
    const {mountComponent}=await compiled.load();
    mountDialog=mountComponent;
});

afterEach(async()=>{
    for (const handle of [...mounted]) await destroy(handle);
});
after(async()=>{
    try { await dom?.cleanup(); }
    finally { await compiled?.cleanup(); }
});

test('Escape can cancel a pending insertion and a late response never touches the editor',async()=>{
    const dialog=create();
    await settle();
    dialog.target.querySelector('.pattern-choice').click();
    await settle();
    assert.equal(dialog.signal.aborted,false);
    assert.equal(dialog.target.querySelector('[aria-label="Close patterns"]').disabled,false);
    dialog.target.querySelector('dialog').dispatchEvent(new window.Event('cancel',{cancelable:true}));
    await settle();
    assert.equal(dialog.signal.aborted,true);
    assert.equal(dialog.target.querySelector('dialog').open,false);
    assert.equal(dialog.closed,1);
    // A response can race with abort, so the lifecycle guard must also reject it.
    dialog.pending.resolve(response({document}));
    await settle();
    assert.equal(dialog.reads,0);
    assert.equal(dialog.target.querySelector('[role="alert"]'),null);
});

test('unmount aborts an insertion and discards its late response',async()=>{
    const dialog=create();
    await settle();
    dialog.target.querySelector('.pattern-choice').click();
    await settle();
    await destroy(dialog.handle);
    assert.equal(dialog.signal.aborted,true);
    dialog.pending.resolve(response({document}));
    await settle();
    assert.equal(dialog.reads,0);
    assert.equal(dialog.closed,0);
});

test('a pending pattern save can be cancelled without waiting for the server',async()=>{
    const dialog=create('save');
    const input=dialog.target.querySelector('#pattern-name');
    input.value='Saved intro';
    input.dispatchEvent(new window.Event('input',{bubbles:true}));
    await settle();
    dialog.target.querySelector('form').dispatchEvent(new window.Event('submit',{bubbles:true,cancelable:true}));
    await settle();
    assert.equal(dialog.signal.aborted,false);
    const cancel=[...dialog.target.querySelectorAll('button')].find(button=>button.textContent.trim() === 'Cancel');
    assert.equal(cancel.disabled,false);
    cancel.click();
    await settle();
    assert.equal(dialog.signal.aborted,true);
    assert.equal(dialog.closed,1);
    dialog.pending.resolve(response({id:'a'.repeat(32)}));
    await settle();
    assert.equal(dialog.closed,1);
});
